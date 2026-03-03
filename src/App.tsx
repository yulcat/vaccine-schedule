import { useState } from 'react';
import SetupScreen from './components/SetupScreen';
import ScheduleList from './components/ScheduleList';
import { computeSchedule } from './utils/schedule';
import { useLocalStorage } from './hooks/useStorage';

interface AppState {
  adungiBirth?: string;
  badungiBirth?: string;
  correctedDays?: number;
}

interface DoneRecord {
  done: boolean;
  doneDate?: string;
}

export default function App() {
  const [appState, setAppState] = useLocalStorage<AppState>('vs-state', {});
  const [adungiDone, setAdungiDone] = useLocalStorage<Record<string, DoneRecord>>('vs-adungi-done', {});
  const [badungiDone, setBadungiDone] = useLocalStorage<Record<string, DoneRecord>>('vs-badungi-done', {});
  const [activeTab, setActiveTab] = useState<'adungi' | 'badungi'>('adungi');

  const isSetup = !!(appState.adungiBirth && appState.badungiBirth);

  const handleSetup = (adungi: string, badungi: string, correctedDays?: number) => {
    setAppState({ adungiBirth: adungi, badungiBirth: badungi, correctedDays });
  };

  const handleReset = () => {
    if (confirm('설정을 초기화하시겠습니까? 모든 접종 기록이 삭제됩니다.')) {
      setAppState({});
      setAdungiDone({});
      setBadungiDone({});
    }
  };

  if (!isSetup) {
    return <SetupScreen onSetup={handleSetup} />;
  }

  const parseBirth = (dateStr: string, correctedDays?: number): Date => {
    const d = new Date(dateStr + 'T00:00:00');
    if (correctedDays) {
      // 교정 출생일 = 실제 출생일 + correctedDays
      d.setDate(d.getDate() + correctedDays);
    }
    return d;
  };

  const adungiBirth = parseBirth(appState.adungiBirth!, appState.correctedDays);
  const badungiBirth = parseBirth(appState.badungiBirth!, appState.correctedDays);

  const adungiItems = computeSchedule(adungiBirth, adungiDone);
  const badungiItems = computeSchedule(badungiBirth, badungiDone);

  const handleToggleAdungi = (id: string, doneDate?: string) => {
    setAdungiDone(prev => ({
      ...prev,
      [id]: { done: !prev[id]?.done, doneDate: !prev[id]?.done ? doneDate : undefined },
    }));
  };

  const handleToggleBadungi = (id: string, doneDate?: string) => {
    setBadungiDone(prev => ({
      ...prev,
      [id]: { done: !prev[id]?.done, doneDate: !prev[id]?.done ? doneDate : undefined },
    }));
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const adungiDue = adungiItems.filter(i => {
    const d = new Date(adungiBirth);
    d.setHours(0, 0, 0, 0);
    const diffDays = (i.targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return !i.done && diffDays <= 14;
  }).length;

  const badungiDue = badungiItems.filter(i => {
    const diffDays = (i.targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return !i.done && diffDays <= 14;
  }).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50">
      {/* 상단 앱바 */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">💉</span>
            <h1 className="font-bold text-gray-800">예방접종 스케줄</h1>
            {appState.correctedDays && (
              <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">
                교정 {appState.correctedDays}일
              </span>
            )}
          </div>
          <button
            onClick={handleReset}
            className="text-xs text-gray-400 hover:text-red-400 transition-colors"
          >
            ⚙️ 초기화
          </button>
        </div>

        {/* 탭 */}
        <div className="max-w-2xl mx-auto px-4 pb-3">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('adungi')}
              className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-colors relative ${
                activeTab === 'adungi'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🐣 아둥이
              {adungiDue > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {adungiDue}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('badungi')}
              className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-colors relative ${
                activeTab === 'badungi'
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🐥 바둥이
              {badungiDue > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {badungiDue}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === 'adungi' ? (
          <ScheduleList
            babyName="아둥이"
            babyEmoji="🐣"
            accentColor="bg-sky-500"
            items={adungiItems}
            onToggleDone={handleToggleAdungi}
          />
        ) : (
          <ScheduleList
            babyName="바둥이"
            babyEmoji="🐥"
            accentColor="bg-indigo-500"
            items={badungiItems}
            onToggleDone={handleToggleBadungi}
          />
        )}
      </main>

      {/* 푸터 */}
      <footer className="text-center text-xs text-gray-400 pb-8 pt-4">
        KDCA 표준예방접종 일정 기준 | 정확한 일정은 담당 의사와 상담하세요<br />
        모든 데이터는 이 기기에만 저장됩니다 🔒
      </footer>
    </div>
  );
}
