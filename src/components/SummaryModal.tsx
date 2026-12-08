import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Home, Medal, RotateCcw, Star, Trophy } from 'lucide-react';
import type { StudentScoreRecord } from '../types/game';

interface SummaryModalProps {
  rescuedCount: number;
  correctCount: number;
  totalQuestions: number;
  missedCount: number;
  totalStars: number;
  leaderboard: StudentScoreRecord[];
  onPlayAgain: () => void;
  onReturnHome: () => void;
}

export default function SummaryModal({
  rescuedCount,
  correctCount,
  totalQuestions,
  missedCount,
  totalStars,
  leaderboard,
  onPlayAgain,
  onReturnHome,
}: SummaryModalProps) {
  useEffect(() => {
    if (rescuedCount > 0) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.55 } });
    }
  }, [rescuedCount]);

  return (
    <div className="absolute inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="mil-panel rounded-2xl p-5 sm:p-6 w-full max-w-2xl max-h-[92vh] flex flex-col text-center">
        <div className="w-14 h-14 mx-auto mb-2.5 rounded-2xl bg-red-700 border-2 border-yellow-400 flex items-center justify-center shadow-lg shrink-0">
          <Medal className="w-7 h-7 text-yellow-300" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-yellow-300 mb-0.5">
          HOÀN THÀNH CHIẾN DỊCH
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mb-4">
          Báo cáo kết quả giải cứu & bảng xếp hạng chiến sĩ xuất sắc
        </p>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4 shrink-0">
          <div className="mil-card rounded-xl p-2.5">
            <div className="text-xs text-slate-300 mb-0.5">Đã giải cứu</div>
            <div className="text-xl sm:text-2xl font-bold text-yellow-300 tabular-nums">
              {rescuedCount}
            </div>
          </div>
          <div className="mil-card rounded-xl p-2.5">
            <div className="text-xs text-slate-300 mb-0.5">Trả lời đúng</div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-400 tabular-nums">
              {correctCount}/{totalQuestions}
            </div>
          </div>
          <div className="mil-card rounded-xl p-2.5">
            <div className="text-xs text-slate-300 mb-0.5">Tổng sao đạt</div>
            <div className="text-xl sm:text-2xl font-bold text-amber-300 tabular-nums flex items-center justify-center gap-1">
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300 shrink-0" />
              <span>{totalStars}</span>
            </div>
          </div>
          <div className="mil-card rounded-xl p-2.5">
            <div className="text-xs text-slate-300 mb-0.5">Chưa cứu được</div>
            <div className="text-xl sm:text-2xl font-bold text-rose-400 tabular-nums">
              {missedCount}
            </div>
          </div>
        </div>

        {/* Top Student Leaderboard */}
        <div className="mil-card rounded-xl p-3 sm:p-4 mb-5 flex-1 min-h-0 flex flex-col text-left">
          <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2 text-yellow-300 font-bold text-sm">
              <Trophy className="w-4 h-4 shrink-0" />
              <span>BẢNG XẾP HẠNG TOP HỌC SINH</span>
            </div>
            <span className="text-xs text-slate-300 tabular-nums">
              {leaderboard.length} học sinh tham gia
            </span>
          </div>

          {leaderboard.length === 0 ? (
            <div className="py-6 text-center text-sm text-slate-400">
              Chưa có dữ liệu điểm học sinh trong lượt chơi này.
            </div>
          ) : (
            <div className="overflow-y-auto thin-scroll pr-1 flex flex-col gap-1.5 max-h-56">
              {leaderboard.map((item, idx) => {
                const rank = idx + 1;
                const rankStyle =
                  rank === 1
                    ? 'bg-yellow-500/20 border-yellow-400/70 text-yellow-200'
                    : rank === 2
                      ? 'bg-slate-400/15 border-slate-300/60 text-slate-100'
                      : rank === 3
                        ? 'bg-amber-700/25 border-amber-500/60 text-amber-200'
                        : 'bg-black/35 border-white/10 text-slate-200';

                const badgeStyle =
                  rank === 1
                    ? 'bg-yellow-400 text-stone-950'
                    : rank === 2
                      ? 'bg-slate-200 text-stone-900'
                      : rank === 3
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-white/10 text-slate-200';

                return (
                  <div
                    key={item.name}
                    className={`px-3 py-2 rounded-lg border flex items-center justify-between gap-2 ${rankStyle}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-md text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${badgeStyle}`}
                      >
                        {rank}
                      </span>
                      <span className="font-bold text-sm truncate">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-xs sm:text-sm tabular-nums">
                      <span className="text-emerald-300 font-semibold">
                        {item.correct}/{item.answered} đúng
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/45 border border-yellow-400/40 text-yellow-300 font-bold">
                        <Star className="w-3.5 h-3.5 fill-yellow-300 shrink-0" />
                        <span>{item.stars}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center shrink-0">
          <button
            type="button"
            onClick={onPlayAgain}
            className="btn-gold px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Chơi lại nhiệm vụ</span>
          </button>
          <button
            type="button"
            onClick={onReturnHome}
            className="btn-olive px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Về trang chủ</span>
          </button>
        </div>
      </div>
    </div>
  );
}
