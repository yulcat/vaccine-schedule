import { useState } from 'react';
import type { ScheduleItem } from '../utils/schedule';
import { getItemStatus, generateICS } from '../utils/schedule';

interface Props {
  babyName: string;
  babyEmoji: string;
  accentColor: string;
  items: ScheduleItem[];
  onToggleDone: (id: string, doneDate?: string) => void;
}

function formatDate(d: Date): string {
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function formatShort(d: Date): string {
  return d.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
}

function getAgeLabel(birthDate: Date, date: Date): string {
  const diffMs = date.getTime() - birthDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 30) return `생후 ${diffDays}일`;
  const months = Math.floor(diffDays / 30.44);
  return `생후 ${months}개월`;
}

interface GroupedItems {
  label: string;
  date: Date;
  items: ScheduleItem[];
}

export default function ScheduleList({ babyName, babyEmoji, accentColor, items, onToggleDone }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'done'>('upcoming');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 필터링
  const filtered = items.filter(item => {
    const status = getItemStatus(item, today);
    if (filter === 'upcoming') return status !== 'done';
    if (filter === 'done') return status === 'done';
    return true;
  });

  // 날짜별 그룹화
  const groups: GroupedItems[] = [];
  const seen = new Set<string>();
  for (const item of filtered) {
    const key = item.group;
    if (!seen.has(key)) {
      seen.add(key);
      groups.push({ label: key, date: item.targetDate, items: [] });
    }
    groups[groups.length - 1].items.push(item);
  }

  // birthDate 추출 (첫 번째 아이템에서 역산 — targetDays=0 인 HepB 첫 접종 기준)
  const hepb0 = items.find(i => i.id === 'hepb-0');
  const birthDate = hepb0 ? hepb0.targetDate : today;

  const dueCount = items.filter(item => {
    const s = getItemStatus(item, today);
    return s === 'due' || s === 'overdue';
  }).length;

  const handleExportICS = () => {
    const ics = generateICS(babyName, items);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${babyName}-예방접종.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const statusColor = (item: ScheduleItem) => {
    const s = getItemStatus(item, today);
    switch (s) {
      case 'done': return 'bg-green-50 border-green-200';
      case 'due': return 'bg-amber-50 border-amber-300';
      case 'overdue': return 'bg-red-50 border-red-300';
      default: return 'bg-white border-gray-200';
    }
  };

  const statusBadge = (item: ScheduleItem) => {
    const s = getItemStatus(item, today);
    switch (s) {
      case 'done': return <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">완료</span>;
      case 'due': return <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full animate-pulse">곧 접종</span>;
      case 'overdue': return <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">기간 확인</span>;
      default: return null;
    }
  };

  return (
    <div>
      {/* 헤더 */}
      <div className={`rounded-xl p-4 mb-4 ${accentColor}`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">
              {babyEmoji} {babyName}
            </h2>
            <p className="text-white/80 text-sm">
              전체 {items.length}건 · 완료 {items.filter(i => i.done).length}건
              {dueCount > 0 && ` · 주의 ${dueCount}건`}
            </p>
          </div>
          <button
            onClick={handleExportICS}
            className="bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
            title="캘린더에 내보내기"
          >
            📅 캘린더 내보내기
          </button>
        </div>
      </div>

      {/* 필터 탭 */}
      <div className="flex gap-2 mb-4">
        {(['upcoming', 'all', 'done'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-sm px-4 py-1.5 rounded-full transition-colors ${
              filter === f
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f === 'upcoming' ? '⏰ 예정' : f === 'done' ? '✅ 완료' : '📋 전체'}
          </button>
        ))}
      </div>

      {/* 그룹별 목록 */}
      <div className="space-y-6">
        {groups.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            {filter === 'done' ? '아직 완료된 접종이 없어요.' : '모든 접종이 완료됐어요! 🎉'}
          </div>
        )}

        {groups.map(group => (
          <div key={group.label}>
            <div className="flex items-center gap-3 mb-2">
              <div className="text-sm font-semibold text-gray-500">
                {formatDate(group.date)}
              </div>
              <div className="text-xs text-gray-400">
                ({getAgeLabel(birthDate, group.date)})
              </div>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            <div className="space-y-2">
              {group.items.map(item => (
                <div
                  key={item.id}
                  className={`border rounded-xl p-3 transition-colors ${statusColor(item)}`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => {
                        if (!item.done) {
                          const today = new Date();
                          const dateStr = today.toISOString().split('T')[0];
                          onToggleDone(item.id, dateStr);
                        } else {
                          onToggleDone(item.id);
                        }
                      }}
                      className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
                        item.done
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {item.done && (
                        <svg className="w-full h-full p-0.5 text-white" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`font-medium text-sm ${item.done ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                          {item.type === 'vaccine' && item.vaccine
                            ? `${item.vaccine.vaccine} ${item.vaccine.doseLabel}`
                            : item.checkup?.name}
                        </span>
                        {statusBadge(item)}
                        {item.type === 'vaccine' && item.vaccine?.category === 'recommended' && (
                          <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">선택</span>
                        )}
                        {item.type === 'checkup' && (
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">건강검진</span>
                        )}
                      </div>

                      <div className="text-xs text-gray-400 mt-0.5">
                        {item.type === 'vaccine' && item.vaccine
                          ? item.vaccine.disease
                          : item.checkup?.description}
                      </div>

                      {/* 접종 완료 날짜 */}
                      {item.done && item.doneDate && (
                        <div className="text-xs text-green-600 mt-1">
                          ✓ {item.doneDate} 접종 완료
                        </div>
                      )}

                      {/* 상세 정보 (클릭 시 펼치기) */}
                      <button
                        onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                        className="text-xs text-gray-400 hover:text-gray-600 mt-1"
                      >
                        {expandedId === item.id ? '▲ 접기' : '▼ 기간 보기'}
                      </button>

                      {expandedId === item.id && (
                        <div className="mt-2 text-xs text-gray-500 bg-white/60 rounded-lg p-2 space-y-1">
                          <div>📅 접종 가능 기간: {formatShort(item.minDate)} ~ {formatShort(item.maxDate)}</div>
                          {item.vaccine?.notes && (
                            <div>ℹ️ {item.vaccine.notes}</div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
