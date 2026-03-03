import React, { useState } from 'react';

interface Props {
  onSetup: (adungi: string, badungi: string, correctedDays?: number) => void;
}

export default function SetupScreen({ onSetup }: Props) {
  const [adungi, setAdungi] = useState('2026-04-09');
  const [badungi, setBadungi] = useState('2026-04-09');
  const [premature, setPremature] = useState(false);
  const [weeksEarly, setWeeksEarly] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctedDays = premature ? weeksEarly * 7 : undefined;
    onSetup(adungi, badungi, correctedDays);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">💉</div>
          <h1 className="text-2xl font-bold text-gray-800">아둥이 바둥이 예방접종</h1>
          <p className="text-gray-500 mt-2 text-sm">
            쌍둥이 예방접종 스케줄 관리기
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🐣 아둥이 출생일
            </label>
            <input
              type="date"
              value={adungi}
              onChange={e => setAdungi(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🐥 바둥이 출생일
            </label>
            <input
              type="date"
              value={badungi}
              onChange={e => setBadungi(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={premature}
                onChange={e => setPremature(e.target.checked)}
                className="w-4 h-4 text-sky-500"
              />
              <span className="text-sm font-medium text-gray-700">
                조산 (교정 월령 적용)
              </span>
            </label>
            {premature && (
              <div className="mt-3 ml-7">
                <label className="block text-xs text-gray-500 mb-1">
                  예정일보다 몇 주 일찍 태어났나요?
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={weeksEarly}
                    onChange={e => setWeeksEarly(Number(e.target.value))}
                    className="w-20 border border-gray-300 rounded-lg px-3 py-2 text-center text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                  <span className="text-sm text-gray-600">주 일찍</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  교정 월령 = 실제 나이 - {weeksEarly}주
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
          >
            시작하기 →
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          KDCA 표준 예방접종 일정 기준 · 데이터는 기기에만 저장됩니다
        </p>
      </div>
    </div>
  );
}
