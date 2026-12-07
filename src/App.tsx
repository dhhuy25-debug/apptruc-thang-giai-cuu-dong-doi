import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ensureAudio,
  getSoundEnabled,
  setSoundEnabled as applySoundEnabled,
} from './audio/soundEngine';
import GameScreen from './components/GameScreen';
import HomeScreen from './components/HomeScreen';
import SettingsModal from './components/SettingsModal';
import { loadData, saveData } from './data/defaultData';
import type { AppData } from './types/game';

export default function App() {
  const [appData, setAppData] = useState<AppData>(() => loadData());
  const [screen, setScreen] = useState<'home' | 'game'>('home');
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    getSoundEnabled(),
  );
  const [toastMsg, setToastMsg] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const updateData = useCallback((updater: (prev: AppData) => AppData) => {
    setAppData((prev) => {
      const next = updater(prev);
      saveData(next);
      return next;
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      applySoundEnabled(next);
      return next;
    });
  }, []);

  const selectedClass =
    appData.classSets.find((c) => c.id === appData.selectedClassId) ??
    appData.classSets[0];
  const selectedQuiz =
    appData.quizSets.find((q) => q.id === appData.selectedQuizId) ??
    appData.quizSets[0];

  const handleStartGame = useCallback(() => {
    if (!selectedClass || selectedClass.students.length === 0) {
      showToast('Bộ lớp đang trống! Vui lòng thêm tên học sinh trong Cài đặt.');
      return;
    }
    if (!selectedQuiz || selectedQuiz.questions.length === 0) {
      showToast('Bộ câu hỏi đang trống! Vui lòng thêm câu hỏi trong Cài đặt.');
      return;
    }
    ensureAudio();
    setScreen('game');
  }, [selectedClass, selectedQuiz, showToast]);

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none">
      {screen === 'home' ? (
        <HomeScreen
          data={appData}
          soundEnabled={soundEnabled}
          onSelectClass={(id) =>
            updateData((prev) => ({ ...prev, selectedClassId: id }))
          }
          onSelectQuiz={(id) =>
            updateData((prev) => ({ ...prev, selectedQuizId: id }))
          }
          onToggleSound={handleToggleSound}
          onOpenSettings={() => setSettingsOpen(true)}
          onStartGame={handleStartGame}
        />
      ) : (
        selectedClass &&
        selectedQuiz && (
          <GameScreen
            classSet={selectedClass}
            quizSet={selectedQuiz}
            noRepeat={appData.noRepeat}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onReturnHome={() => setScreen('home')}
          />
        )
      )}

      {settingsOpen && (
        <SettingsModal
          data={appData}
          onUpdateData={updateData}
          onShowToast={showToast}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-xl bg-stone-900 border border-yellow-400 text-yellow-200 text-sm font-semibold shadow-xl max-w-[90vw] text-center"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
