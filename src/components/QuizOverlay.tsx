import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Star } from 'lucide-react';
import { sfxSnapFail, sfxWin } from '../audio/soundEngine';
import type { QuizQuestion } from '../types/game';

interface QuizOverlayProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  studentName: string;
  onShowFeedback: (ok: boolean, message: string) => void;
  onOutcomeComplete: (ok: boolean, earnedStars: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const MAX_STARS = 30;
const COUNTDOWN_DURATION_MS = 30000;

export default function QuizOverlay({
  question,
  questionIndex,
  totalQuestions,
  studentName,
  onShowFeedback,
  onOutcomeComplete,
}: QuizOverlayProps) {
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);
  const [starsLeft, setStarsLeft] = useState<number>(MAX_STARS);

  const barRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const starsLeftRef = useRef<number>(MAX_STARS);

  // Reset state & start 30-star countdown whenever a new question opens
  useEffect(() => {
    setChosenIdx(null);
    setStarsLeft(MAX_STARS);
    starsLeftRef.current = MAX_STARS;
    if (barRef.current) {
      barRef.current.style.width = '100%';
    }

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const remainingMs = Math.max(0, COUNTDOWN_DURATION_MS - elapsed);
      const pct = (remainingMs / COUNTDOWN_DURATION_MS) * 100;

      if (barRef.current) {
        barRef.current.style.width = `${pct}%`;
      }

      const nextStars = Math.max(0, Math.ceil(remainingMs / 1000));
      if (nextStars !== starsLeftRef.current) {
        starsLeftRef.current = nextStars;
        setStarsLeft(nextStars);
      }

      if (remainingMs > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [questionIndex, question]);

  const handleSelect = (idx: number) => {
    if (chosenIdx !== null) return;

    // Freeze star countdown immediately on answer
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const capturedStars = starsLeftRef.current;
    setChosenIdx(idx);

    const isCorrect = idx === question.ans;
    if (isCorrect) {
      sfxWin();
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
      onShowFeedback(
        true,
        capturedStars > 0
          ? `Chính xác! ${studentName} giải cứu thành công (+${capturedStars} ★)!`
          : `Chính xác! ${studentName} giải cứu thành công!`,
      );
      timerRef.current = window.setTimeout(() => {
        onOutcomeComplete(true, capturedStars);
      }, 850);
    } else {
      sfxSnapFail();
      onShowFeedback(false, 'Chưa đúng rồi! Dây thừng bị đứt...');
      timerRef.current = window.setTimeout(() => {
        onOutcomeComplete(false, 0);
      }, 1050);
    }
  };

  const locked = chosenIdx !== null;

  const barColorClass =
    starsLeft > 15
      ? 'bg-gradient-to-r from-amber-400 to-yellow-300'
      : starsLeft > 5
        ? 'bg-gradient-to-r from-orange-500 to-amber-400'
        : 'bg-gradient-to-r from-red-600 to-rose-400';

  return (
    <div className="absolute top-14 left-0 right-0 z-30 flex justify-center px-4 pointer-events-none">
      <div className="mil-panel rounded-2xl p-4 sm:p-5 w-full max-w-3xl pointer-events-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-red-700 text-yellow-200 text-xs font-bold border border-yellow-400/50 tabular-nums whitespace-nowrap">
              CÂU {questionIndex + 1}/{totalQuestions}
            </span>
            <span className="text-xs sm:text-sm text-emerald-200 font-semibold">
              Chiến sĩ: <strong className="text-yellow-300">{studentName}</strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-yellow-500/45 tabular-nums whitespace-nowrap">
            <Star
              className={`w-4 h-4 shrink-0 ${
                starsLeft > 0
                  ? 'text-yellow-300 fill-yellow-300'
                  : 'text-slate-400'
              }`}
            />
            <span className="text-xs sm:text-sm font-bold text-yellow-200">
              {starsLeft}/{MAX_STARS} sao
            </span>
          </div>
        </div>

        {/* 30-Star Countdown Bar */}
        <div className="mb-3 pb-2.5 border-b border-white/10">
          <div className="w-full h-2.5 rounded-md bg-black/65 border border-white/15 overflow-hidden">
            <div
              ref={barRef}
              className={`h-full rounded-md transition-colors duration-300 ${barColorClass}`}
            />
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] text-slate-300">
            <span>Trả lời càng nhanh, nhận tối đa 30 sao</span>
            <span>
              {starsLeft === 0
                ? 'Hết giờ thưởng sao · Vẫn có thể giải cứu đồng đội'
                : `Đang đếm ngược: ${starsLeft}s`}
            </span>
          </div>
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
