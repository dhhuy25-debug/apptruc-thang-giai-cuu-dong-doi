import { useCallback, useEffect, useRef, useState } from 'react';
import { ClipboardCheck, Radio, RefreshCw } from 'lucide-react';
import { sfxSelect, sfxTick } from '../audio/soundEngine';

interface NameRollOverlayProps {
  allStudents: string[];
  availableStudents: string[];
  noRepeat: boolean;
  onConfirmStudent: (studentName: string) => void;
}

const TOTAL_ITEMS = 30;
const TARGET_IDX = 24;
const ITEM_FULL_WIDTH = 226; // 210px + 16px horizontal margin
const ROLL_DURATION_MS = 2600;

export default function NameRollOverlay({
  allStudents,
  availableStudents,
  noRepeat,
  onConfirmStudent,
}: NameRollOverlayProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animIdRef = useRef<number | null>(null);

  const [rollItems, setRollItems] = useState<string[]>([]);
  const [winnerName, setWinnerName] = useState<string>('');
  const [finished, setFinished] = useState<boolean>(false);
  const [rollGeneration, setRollGeneration] = useState<number>(0);

  const pool =
    noRepeat && availableStudents.length > 0 ? availableStudents : allStudents;

  const startRoll = useCallback(() => {
    if (allStudents.length === 0) return;

    const activePool =
      noRepeat && availableStudents.length > 0 ? availableStudents : allStudents;
    const picked =
      activePool[Math.floor(Math.random() * activePool.length)] ?? allStudents[0];

    const items: string[] = [];
    for (let i = 0; i < TOTAL_ITEMS; i++) {
      items.push(
        i === TARGET_IDX
          ? picked
          : allStudents[Math.floor(Math.random() * allStudents.length)],
      );
    }

    setWinnerName(picked);
    setRollItems(items);
    setFinished(false);
    setRollGeneration((g) => g + 1);
  }, [allStudents, availableStudents, noRepeat]);

  // Trigger initial roll on mount
  useEffect(() => {
    startRoll();
    return () => {
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
      }
    };
  }, [startRoll]);

  // Run smooth 60fps cubic ease-out ticker animation whenever rollItems updates
  useEffect(() => {
    if (rollItems.length === 0 || rollGeneration === 0) return;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    if (animIdRef.current !== null) {
      cancelAnimationFrame(animIdRef.current);
    }

    const vpWidth = viewport.clientWidth || 560;
    const targetTranslateX =
      vpWidth / 2 - (TARGET_IDX * ITEM_FULL_WIDTH + ITEM_FULL_WIDTH / 2);

    track.style.transform = 'translateX(0px)';
    const startTime = performance.now();
    let lastTickStep = -1;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / ROLL_DURATION_MS);
      const ease = 1 - Math.pow(1 - t, 3);
      const curX = targetTranslateX * ease;

      track.style.transform = `translateX(${curX}px)`;

      const step = Math.floor(Math.abs(curX) / ITEM_FULL_WIDTH);
      if (step !== lastTickStep) {
        lastTickStep = step;
        sfxTick();
      }

      if (t < 1) {
        animIdRef.current = requestAnimationFrame(animate);
      } else {
        animIdRef.current = null;
        sfxSelect();
        setFinished(true);
      }
    };

    animIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
        animIdRef.current = null;
      }
    };
  }, [rollItems, rollGeneration]);

  return (
    <div className="absolute top-14 left-0 right-0 z-30 flex justify-center px-4 pointer-events-none">
      <div className="mil-panel rounded-2xl p-4 w-full max-w-2xl pointer-events-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-yellow-300 font-bold text-sm">
            <Radio className="w-4 h-4 shrink-0" />
            <span>
              {finished
                ? 'ĐÃ XÁC ĐỊNH CHIẾN SĨ!'
                : 'ĐANG TRIỆU TẬP CHIẾN SĨ THỰC HIỆN NHIỆM VỤ...'}
            </span>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-lg bg-emerald-900/80 border border-emerald-500/40 text-emerald-200 font-semibold tabular-nums whitespace-nowrap">
            {noRepeat
              ? `Còn ${pool.length}/${allStudents.length} chưa gọi`
              : `Tổng: ${allStudents.length} HS`}
          </span>
        </div>

        {/* Horizontal Ticker Box */}
        <div
          ref={viewportRef}
          className="ticker-viewport rounded-xl h-20 flex items-center relative mb-3"
        >
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-yellow-400/85 z-20 pointer-events-none shadow-[0_0_12px_#facc15]" />
          <div className="absolute left-1/2 top-1 -translate-x-1/2 z-20 pointer-events-none">
            <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-yellow-400" />
          </div>
          <div className="ticker-fade-left absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" />
          <div className="ticker-fade-right absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" />
          <div ref={trackRef} className="ticker-track">
            {rollItems.map((name, idx) => (
              <div
                key={`${rollGeneration}-${idx}`}
                className={`ticker-item ${
                  finished && idx === TARGET_IDX ? 'ticker-item-winner' : ''
                }`}
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Student + Teacher Action Buttons */}
        {finished && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-xs text-slate-300 shrink-0">
                Chiến sĩ được chọn:
              </span>
              <span className="text-lg font-bold text-yellow-300 px-3 py-1 rounded-lg bg-yellow-500/15 border border-yellow-400/50 truncate">
                {winnerName}
              </span>
            </div>
            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
              <button
                type="button"
                onClick={startRoll}
                className="btn-olive px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-4 h-4 shrink-0" />
                <span>Gọi tên người khác</span>
              </button>
              <button
                type="button"
                onClick={() => onConfirmStudent(winnerName)}
                className="btn-gold px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" />
                <span>Trả lời câu hỏi</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
