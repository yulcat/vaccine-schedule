import type { VaccineDose, HealthCheckup } from '../data/vaccines';
import { VACCINES, HEALTH_CHECKUPS } from '../data/vaccines';

export interface ScheduleItem {
  id: string;
  type: 'vaccine' | 'checkup';
  vaccine?: VaccineDose;
  checkup?: HealthCheckup;
  // 접종 예정일 (실제 출생일 기준)
  targetDate: Date;
  // 접종 가능 시작일
  minDate: Date;
  // 접종 최대 허용일
  maxDate: Date;
  // 접종 완료 여부
  done: boolean;
  // 실제 접종일
  doneDate?: string;
  // 배치 그룹 (같은 날 맞을 수 있는 것들)
  group: string;
}

export interface BabySchedule {
  id: 'adungi' | 'badungi';
  name: string;
  birthDate: string; // YYYY-MM-DD
  correctedBirthDate?: string; // 교정 출생일 (조산인 경우)
  items: ScheduleItem[];
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatGroupKey(date: Date): string {
  const y = date.getFullYear();
  const mo = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${mo}-${d}`;
}

export function computeSchedule(
  birthDate: Date,
  savedDone: Record<string, { done: boolean; doneDate?: string }>
): ScheduleItem[] {
  const items: ScheduleItem[] = [];

  // 예방접종 항목
  for (const v of VACCINES) {
    const targetDate = addDays(birthDate, v.targetDays);
    const minDate = addDays(birthDate, v.minDays);
    const maxDate = addDays(birthDate, v.maxDays);
    const saved = savedDone[v.id] || { done: false };

    items.push({
      id: v.id,
      type: 'vaccine',
      vaccine: v,
      targetDate,
      minDate,
      maxDate,
      done: saved.done,
      doneDate: saved.doneDate,
      group: formatGroupKey(targetDate),
    });
  }

  // 영유아 건강검진
  for (const c of HEALTH_CHECKUPS) {
    const targetDate = addDays(birthDate, c.targetDays);
    const minDate = addDays(birthDate, c.minDays);
    const maxDate = addDays(birthDate, c.maxDays);
    const saved = savedDone[c.id] || { done: false };

    items.push({
      id: c.id,
      type: 'checkup',
      checkup: c,
      targetDate,
      minDate,
      maxDate,
      done: saved.done,
      doneDate: saved.doneDate,
      group: formatGroupKey(targetDate),
    });
  }

  // 날짜순 정렬
  items.sort((a, b) => a.targetDate.getTime() - b.targetDate.getTime());

  return items;
}

// 상태별 분류
export type ItemStatus = 'done' | 'upcoming' | 'due' | 'overdue';

export function getItemStatus(item: ScheduleItem, today: Date): ItemStatus {
  if (item.done) return 'done';
  const diffMs = item.targetDate.getTime() - today.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  if (today > item.maxDate) return 'overdue';
  if (diffDays <= 14) return 'due'; // 2주 이내
  return 'upcoming';
}

// iCal 생성
export function generateICS(
  babyName: string,
  items: ScheduleItem[]
): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//vaccine-schedule//KR',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:' + babyName + ' 예방접종',
    'X-WR-TIMEZONE:Asia/Seoul',
  ];

  const formatDate = (d: Date): string => {
    const y = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}${mo}${day}`;
  };

  const now = new Date();
  const dtstamp = formatDate(now) + 'T000000Z';

  for (const item of items) {
    if (item.done) continue;

    let summary = '';
    let description = '';

    if (item.type === 'vaccine' && item.vaccine) {
      const v = item.vaccine;
      summary = `💉 [${babyName}] ${v.vaccine} ${v.doseLabel}`;
      description = `${v.disease} 예방접종`;
      if (v.notes) description += `\\n${v.notes}`;
      description += `\\n접종 가능 기간: ${formatDate(item.minDate)} ~ ${formatDate(item.maxDate)}`;
    } else if (item.type === 'checkup' && item.checkup) {
      const c = item.checkup;
      summary = `🏥 [${babyName}] ${c.name}`;
      description = c.description;
      description += `\\n검진 기간: ${formatDate(item.minDate)} ~ ${formatDate(item.maxDate)}`;
    }

    const uid = `${item.id}-${babyName}@vaccine-schedule`;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${formatDate(item.targetDate)}`,
      `DTEND;VALUE=DATE:${formatDate(item.targetDate)}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
