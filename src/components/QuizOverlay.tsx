import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { sfxSnapFail, sfxWin } from '../audio/soundEngine';
import type { QuizQuestion } from '../types/game';

interface QuizOverlayProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  studentName: string;
  onShowFeedback: (ok: boolean, message: string) => void;
  onOutcomeComplete: (ok: boolean) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function QuizOverlay({
  question,
  questionIndex,
  totalQuestions,
  studentName,
  onShowFeedback,
  onOutcomeComplete,
}: QuizOverlayProps) {
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setChosenIdx(null);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [questionIndex, question]);

  const handleSelect = (idx: number) => {
    if (chosenIdx !== null) return;
    setChosenIdx(idx);

    const isCorrect = idx === question.ans;
    if (isCorrect) {
      sfxWin();
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
      onShowFeedback(true, `Chính xác! ${studentName} đang giải cứu đồng đội!`);
      timerRef.current = window.setTimeout(() => {
        onOutcomeComplete(true);
      }, 850);
    } else {
      sfxSnapFail();
      onShowFeedback(false, 'Chưa đúng rồi! Dây thừng bị đứt...');
      timerRef.current = window.setTimeout(() => {
        onOutcomeComplete(false);
      }, 1050);
    }
  };

  const locked = chosenIdx !== null;

  return (
    <div className="absolute top-14 left-0 right-0 z-30 flex justify-center px-4 pointer-events-none">
      <div className="mil-panel rounded-2xl p-4 sm:p-5 w-full max-w-3xl pointer-events-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-red-700 text-yellow-200 text-xs font-bold border border-yellow-400/50 tabular-nums whitespace-nowrap">
              CÂU {questionIndex + 1}/{totalQuestions}
            </span>
            <span className="text-xs sm:text-sm text-emerald-200 font-semibold">
              Chiến sĩ: <strong className="text-yellow-300">{studentName}</strong>
            </span>
          </div>
          <span className="text-xs text-slate-300">
            Chọn đáp án đúng để kéo đồng đội lên!
          </span>
        </div>

        <h2 className="text-base sm:text-lg font-bold text-white leading-snug mb-3.5">
          {question.q}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {question.opts.map((optText, idx) => {
            let stateClass =
              'mil-card hover:border-yellow-400 hover:bg-emerald-900/70';

            if (locked) {
              if (idx === chosenIdx && idx === question.ans) {
                stateClass = '!bg-emerald-700 !border-yellow-300';
              } else if (idx === chosenIdx && idx !== question.ans) {
                stateClass = '!bg-red-800 !border-red-300';
              } else if (idx === question.ans && chosenIdx !== question.ans) {
                stateClass = '!bg-emerald-800/80 !border-emerald-300';
              } else {
                stateClass = 'mil-card opacity-65';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={locked}
                onClick={() => handleSelect(idx)}
                className={`${stateClass} rounded-xl px-4 py-2.5 text-left flex items-center gap-3 transition`}
              >
                <span className="w-7 h-7 rounded-lg bg-yellow-500/20 border border-yellow-400/60 text-yellow-300 font-bold text-sm flex items-center justify-center shrink-0">
                  {LETTERS[idx]}
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  {optText}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
