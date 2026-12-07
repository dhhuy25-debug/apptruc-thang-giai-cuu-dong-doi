import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Home, Medal, RotateCcw } from 'lucide-react';

interface SummaryModalProps {
  rescuedCount: number;
  correctCount: number;
  totalQuestions: number;
  missedCount: number;
  onPlayAgain: () => void;
  onReturnHome: () => void;
}

export default function SummaryModal({
  rescuedCount,
  correctCount,
  totalQuestions,
  missedCount,
  onPlayAgain,
  onReturnHome,
}: SummaryModalProps) {
  useEffect(() => {
    if (rescuedCount > 0) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.55 } });
    }
  }, [rescuedCount]);

  return (
    <div className="absolute inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="mil-panel rounded-2xl p-6 w-full max-w-lg text-center">
        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-red-700 border-2 border-yellow-400 flex items-center justify-center shadow-lg">
          <Medal className="w-8 h-8 text-yellow-300" />
        </div>
        <h2 className="text-2xl font-bold text-yellow-300 mb-1">
          HOÀN THÀNH CHIẾN DỊCH
        </h2>
        <p className="text-sm text-slate-300 mb-5">
          Báo cáo kết quả giải cứu đồng đội
        </p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="mil-card rounded-xl p-3">
            <div className="text-xs text-slate-300 mb-1">Đã giải cứu</div>
            <div className="text-2xl font-bold text-yellow-300 tabular-nums">
              {rescuedCount}
            </div>
          </div>
          <div className="mil-card rounded-xl p-3">
            <div className="text-xs text-slate-300 mb-1">Trả lời đúng</div>
            <div className="text-2xl font-bold text-emerald-400 tabular-nums">
              {correctCount}/{totalQuestions}
            </div>
          </div>
          <div className="mil-card rounded-xl p-3">
            <div className="text-xs text-slate-300 mb-1">Chưa cứu được</div>
            <div className="text-2xl font-bold text-rose-400 tabular-nums">
              {missedCount}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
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
