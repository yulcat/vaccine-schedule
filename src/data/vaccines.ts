// 한국 필수/권장 예방접종 스케줄 (KDCA 기준, 2024)
// https://nip.kdca.go.kr

export type VaccineCategory = 'required' | 'recommended' | 'checkup';

export interface VaccineDose {
  id: string;
  vaccine: string;
  shortName: string;
  disease: string;
  doseNumber: number;
  doseLabel: string;
  // 접종 가능 시작 일수 (출생일 기준)
  minDays: number;
  // 권장 접종 일수
  targetDays: number;
  // 최대 허용 일수 (이 이후 접종하면 추가 조치 필요할 수 있음)
  maxDays: number;
  category: VaccineCategory;
  notes?: string;
}

export interface HealthCheckup {
  id: string;
  name: string;
  minDays: number;
  maxDays: number;
  targetDays: number;
  description: string;
}

// 월수 → 일수 변환 헬퍼
const m = (months: number) => Math.floor(months * 30.44);
const d = (days: number) => days;

export const VACCINES: VaccineDose[] = [
  // === 출생 직후 ===
  {
    id: 'hepb-0',
    vaccine: 'B형 간염',
    shortName: 'HepB',
    disease: 'B형 간염',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: 0,
    targetDays: 0,
    maxDays: d(7),
    category: 'required',
    notes: '출생 직후 가능한 빨리 (24시간 이내 권장)',
  },

  // === 1개월 ===
  {
    id: 'bcg',
    vaccine: 'BCG',
    shortName: 'BCG',
    disease: '결핵',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: d(4),
    targetDays: m(1),
    maxDays: m(1),
    category: 'required',
    notes: '생후 4주 이내 권장 (피내접종)',
  },

  // === 1개월 HepB 2차 ===
  {
    id: 'hepb-1',
    vaccine: 'B형 간염',
    shortName: 'HepB',
    disease: 'B형 간염',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(1),
    targetDays: m(1),
    maxDays: m(2),
    category: 'required',
  },

  // === 2개월 ===
  {
    id: 'dtap-1',
    vaccine: 'DTaP',
    shortName: 'DTaP',
    disease: '디프테리아/파상풍/백일해',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(2),
    targetDays: m(2),
    maxDays: m(3),
    category: 'required',
  },
  {
    id: 'ipv-1',
    vaccine: 'IPV',
    shortName: 'IPV',
    disease: '폴리오',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(2),
    targetDays: m(2),
    maxDays: m(3),
    category: 'required',
  },
  {
    id: 'hib-1',
    vaccine: 'Hib',
    shortName: 'Hib',
    disease: 'b형헤모필루스인플루엔자',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(2),
    targetDays: m(2),
    maxDays: m(3),
    category: 'required',
  },
  {
    id: 'pcv-1',
    vaccine: 'PCV',
    shortName: 'PCV',
    disease: '폐렴구균',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(2),
    targetDays: m(2),
    maxDays: m(3),
    category: 'required',
  },
  {
    id: 'rota-1',
    vaccine: '로타바이러스',
    shortName: 'RV',
    disease: '로타바이러스',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(2),
    targetDays: m(2),
    maxDays: m(3),
    category: 'recommended',
    notes: '선택접종 (비용 본인부담)',
  },

  // === 4개월 ===
  {
    id: 'dtap-2',
    vaccine: 'DTaP',
    shortName: 'DTaP',
    disease: '디프테리아/파상풍/백일해',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(4),
    targetDays: m(4),
    maxDays: m(5),
    category: 'required',
  },
  {
    id: 'ipv-2',
    vaccine: 'IPV',
    shortName: 'IPV',
    disease: '폴리오',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(4),
    targetDays: m(4),
    maxDays: m(5),
    category: 'required',
  },
  {
    id: 'hib-2',
    vaccine: 'Hib',
    shortName: 'Hib',
    disease: 'b형헤모필루스인플루엔자',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(4),
    targetDays: m(4),
    maxDays: m(5),
    category: 'required',
  },
  {
    id: 'pcv-2',
    vaccine: 'PCV',
    shortName: 'PCV',
    disease: '폐렴구균',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(4),
    targetDays: m(4),
    maxDays: m(5),
    category: 'required',
  },
  {
    id: 'rota-2',
    vaccine: '로타바이러스',
    shortName: 'RV',
    disease: '로타바이러스',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(4),
    targetDays: m(4),
    maxDays: m(5),
    category: 'recommended',
    notes: '선택접종',
  },

  // === 6개월 ===
  {
    id: 'dtap-3',
    vaccine: 'DTaP',
    shortName: 'DTaP',
    disease: '디프테리아/파상풍/백일해',
    doseNumber: 3,
    doseLabel: '3차',
    minDays: m(6),
    targetDays: m(6),
    maxDays: m(7),
    category: 'required',
  },
  {
    id: 'hepb-2',
    vaccine: 'B형 간염',
    shortName: 'HepB',
    disease: 'B형 간염',
    doseNumber: 3,
    doseLabel: '3차',
    minDays: m(6),
    targetDays: m(6),
    maxDays: m(7),
    category: 'required',
  },
  {
    id: 'hib-3',
    vaccine: 'Hib',
    shortName: 'Hib',
    disease: 'b형헤모필루스인플루엔자',
    doseNumber: 3,
    doseLabel: '3차',
    minDays: m(6),
    targetDays: m(6),
    maxDays: m(7),
    category: 'required',
  },
  {
    id: 'pcv-3',
    vaccine: 'PCV',
    shortName: 'PCV',
    disease: '폐렴구균',
    doseNumber: 3,
    doseLabel: '3차',
    minDays: m(6),
    targetDays: m(6),
    maxDays: m(7),
    category: 'required',
  },
  {
    id: 'rota-3',
    vaccine: '로타바이러스',
    shortName: 'RV',
    disease: '로타바이러스',
    doseNumber: 3,
    doseLabel: '3차',
    minDays: m(6),
    targetDays: m(6),
    maxDays: m(7),
    category: 'recommended',
    notes: '선택접종 (3가 백신만)',
  },
  {
    id: 'flu-1',
    vaccine: '인플루엔자',
    shortName: 'IIV',
    disease: '인플루엔자',
    doseNumber: 1,
    doseLabel: '1차 (매년)',
    minDays: m(6),
    targetDays: m(6),
    maxDays: m(7) + d(30),
    category: 'required',
    notes: '생후 6개월 이상 매년 접종. 첫 해는 1개월 간격 2회.',
  },

  // === 12~15개월 ===
  {
    id: 'mmr-1',
    vaccine: 'MMR',
    shortName: 'MMR',
    disease: '홍역/유행성이하선염/풍진',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(12),
    targetDays: m(13),
    maxDays: m(15),
    category: 'required',
  },
  {
    id: 'var-1',
    vaccine: '수두',
    shortName: 'VAR',
    disease: '수두',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(12),
    targetDays: m(13),
    maxDays: m(15),
    category: 'required',
  },
  {
    id: 'hepa-1',
    vaccine: 'A형 간염',
    shortName: 'HepA',
    disease: 'A형 간염',
    doseNumber: 1,
    doseLabel: '1차',
    minDays: m(12),
    targetDays: m(13),
    maxDays: m(23),
    category: 'required',
  },
  {
    id: 'hib-4',
    vaccine: 'Hib',
    shortName: 'Hib',
    disease: 'b형헤모필루스인플루엔자',
    doseNumber: 4,
    doseLabel: '4차',
    minDays: m(12),
    targetDays: m(13),
    maxDays: m(15),
    category: 'required',
  },
  {
    id: 'pcv-4',
    vaccine: 'PCV',
    shortName: 'PCV',
    disease: '폐렴구균',
    doseNumber: 4,
    doseLabel: '4차',
    minDays: m(12),
    targetDays: m(13),
    maxDays: m(15),
    category: 'required',
  },
  {
    id: 'je-1',
    vaccine: '일본뇌염',
    shortName: 'JEV',
    disease: '일본뇌염',
    doseNumber: 1,
    doseLabel: '1차 (사백신)',
    minDays: m(12),
    targetDays: m(13),
    maxDays: m(23),
    category: 'required',
    notes: '사백신: 1~2주 간격 2회, 12개월 후 3차',
  },
  {
    id: 'je-2',
    vaccine: '일본뇌염',
    shortName: 'JEV',
    disease: '일본뇌염',
    doseNumber: 2,
    doseLabel: '2차 (사백신)',
    minDays: m(12) + d(7),
    targetDays: m(13) + d(14),
    maxDays: m(23),
    category: 'required',
    notes: '1차 접종 후 1~2주 후',
  },

  // === 15~18개월 ===
  {
    id: 'dtap-4',
    vaccine: 'DTaP',
    shortName: 'DTaP',
    disease: '디프테리아/파상풍/백일해',
    doseNumber: 4,
    doseLabel: '4차',
    minDays: m(15),
    targetDays: m(16),
    maxDays: m(18),
    category: 'required',
  },

  // === 18~23개월 ===
  {
    id: 'hepa-2',
    vaccine: 'A형 간염',
    shortName: 'HepA',
    disease: 'A형 간염',
    doseNumber: 2,
    doseLabel: '2차',
    minDays: m(18),
    targetDays: m(19),
    maxDays: m(23),
    category: 'required',
    notes: '1차 접종 후 6~12개월 후',
  },

  // === 24~35개월 ===
  {
    id: 'je-3',
    vaccine: '일본뇌염',
    shortName: 'JEV',
    disease: '일본뇌염',
    doseNumber: 3,
    doseLabel: '3차 (사백신)',
    minDays: m(24),
    targetDays: m(24),
    maxDays: m(36),
    category: 'required',
    notes: '2차 접종 후 12개월 후',
  },
];

export const HEALTH_CHECKUPS: HealthCheckup[] = [
  {
    id: 'checkup-1',
    name: '영유아 건강검진 1차',
    minDays: d(14),
    maxDays: d(35),
    targetDays: d(21),
    description: '생후 14~35일 | 신체계측, 발달상태 확인',
  },
  {
    id: 'checkup-2',
    name: '영유아 건강검진 2차',
    minDays: m(4),
    maxDays: m(6),
    targetDays: m(5),
    description: '4~6개월 | 신체계측, 발달선별, 구강검진',
  },
  {
    id: 'checkup-3',
    name: '영유아 건강검진 3차',
    minDays: m(9),
    maxDays: m(12),
    targetDays: m(10),
    description: '9~12개월 | 신체계측, 발달선별',
  },
  {
    id: 'checkup-4',
    name: '영유아 건강검진 4차',
    minDays: m(18),
    maxDays: m(24),
    targetDays: m(21),
    description: '18~24개월 | 발달선별, 구강검진',
  },
  {
    id: 'checkup-5',
    name: '영유아 건강검진 5차',
    minDays: m(30),
    maxDays: m(36),
    targetDays: m(33),
    description: '30~36개월 | 발달선별, 구강검진',
  },
  {
    id: 'checkup-6',
    name: '영유아 건강검진 6차',
    minDays: m(42),
    maxDays: m(48),
    targetDays: m(45),
    description: '42~48개월 | 발달선별, 구강검진, 시력',
  },
];
