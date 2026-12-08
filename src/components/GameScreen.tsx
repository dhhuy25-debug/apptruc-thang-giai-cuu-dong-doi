import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  HelpCircle,
  Home,
  MapPin,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  setHeliAudioMode,
  startHeliAudio,
  stopHeliAudio,
} from '../audio/soundEngine';
import {
  drawBiomeBackground,
  drawEmotionBubble,
  drawHeliFrame,
  drawRope,
  drawSoldierFrame,
  drawSoldierShadow,
} from '../canvas/renderer';
import { BIOMES, pickRandomBiome, shuffleArray } from '../data/defaultData';
import type {
  Biome,
  ClassSet,
  FeedbackBannerState,
  GamePhase,
  QuizQuestion,
  QuizSet,
  StudentScoreRecord,
} from '../types/game';
import NameRollOverlay from './NameRollOverlay';
import QuizOverlay from './QuizOverlay';
import SummaryModal from './SummaryModal';

interface GameScreenProps {
  classSet: ClassSet;
  quizSet: QuizSet;
  noRepeat: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReturnHome: () => void;
}

interface MutableEngineState {
  phase: GamePhase;
  biome: Biome;
  sceneSoldiersTotal: number;
  sceneSoldiersDone: number;
  soldierSlotX: number;
  scrollX: number;
  heliX: number;
  heliY: number;
  heliFrame: number;
  heliTimer: number;
  ropeLen: number;
  ropeSnapFallOffset: number;
  soldierClimbProgress: number;
  soldierPose: number;
  phaseTimer: number;
  emotionType: '' | 'happy' | 'sad';
  questionsQueue: QuizQuestion[];
  currentQIdx: number;
  rescuedCount: number;
  correctCount: number;
  missedCount: number;
  totalStars: number;
  studentScores: Record<string, StudentScoreRecord>;
  allStudents: string[];
  availableStudents: string[];
  currentStudent: string;
}

function sortLeaderboard(
  scores: Record<string, StudentScoreRecord>,
): StudentScoreRecord[] {
  return Object.values(scores).sort((a, b) => {
    if (b.stars !== a.stars) return b.stars - a.stars;
    if (b.correct !== a.correct) return b.correct - a.correct;
    return a.name.localeCompare(b.name, 'vi');
  });
}

export default function GameScreen({
  classSet,
  quizSet,
  noRepeat,
  soundEnabled,
  onToggleSound,
  onReturnHome,
}: GameScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<MutableEngineState | null>(null);

  const [uiPhase, setUiPhase] = useState<GamePhase>('FLY_IN');
  const [biomeName, setBiomeName] = useState<string>(BIOMES[0].name);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [totalQuestions, setTotalQuestions] = useState<number>(
    quizSet.questions.length,
  );
  const [rescuedCount, setRescuedCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [missedCount, setMissedCount] = useState<number>(0);
  const [totalStars, setTotalStars] = useState<number>(0);
  const [leaderboard, setLeaderboard] = useState<StudentScoreRecord[]>([]);
  const [currentStudent, setCurrentStudent] = useState<string>('');
  const [availableSnapshot, setAvailableSnapshot] = useState<string[]>(
    classSet.students,
  );
  const [questionsSnapshot, setQuestionsSnapshot] = useState<QuizQuestion[]>(
    [],
  );
  const [feedback, setFeedback] = useState<FeedbackBannerState | null>(null);
  const [missionRunId, setMissionRunId] = useState<number>(0);

  const syncHudFromEngine = useCallback((eng: MutableEngineState) => {
    setUiPhase(eng.phase);
    setBiomeName(eng.biome.name);
    setQuestionIndex(eng.currentQIdx);
    setTotalQuestions(eng.questionsQueue.length);
    setRescuedCount(eng.rescuedCount);
    setCorrectCount(eng.correctCount);
    setMissedCount(eng.missedCount);
    setTotalStars(eng.totalStars);
    setLeaderboard(sortLeaderboard(eng.studentScores));
    setCurrentStudent(eng.currentStudent);
    setAvailableSnapshot([...eng.availableStudents]);

    if (eng.phase === 'GAME_OVER') {
      stopHeliAudio();
    } else if (eng.phase === 'FLY_IN' || eng.phase === 'FLY_OUT') {
      setHeliAudioMode('fly');
    } else {
      setHeliAudioMode('hover');
    }
  }, []);

  const setupNextSoldierInScene = useCallback(
    (eng: MutableEngineState, fromLeftEdge: boolean) => {
      const H = window.innerHeight;
      eng.phase = 'FLY_IN';
      eng.heliX = fromLeftEdge ? -140 : eng.heliX;
      eng.heliY = H * 0.24;

      if (eng.sceneSoldiersTotal === 2 && eng.sceneSoldiersDone === 0) {
        eng.soldierSlotX = 0.44;
      } else if (eng.sceneSoldiersTotal === 2 && eng.sceneSoldiersDone === 1) {
        eng.soldierSlotX = 0.76;
      } else {
        eng.soldierSlotX = 0.62;
      }

      eng.ropeLen = 0;
      eng.ropeSnapFallOffset = 0;
      eng.soldierClimbProgress = 0;
      eng.soldierPose = 0;
      eng.emotionType = '';
      eng.phaseTimer = 0;
      setFeedback(null);
      syncHudFromEngine(eng);
    },
    [syncHudFromEngine],
  );

  const setupNewScene = useCallback(
    (eng: MutableEngineState, isFirst: boolean) => {
      eng.biome = isFirst ? BIOMES[0] : pickRandomBiome(eng.biome.id);
      const remainingQs = eng.questionsQueue.length - eng.currentQIdx;
      eng.sceneSoldiersTotal =
        remainingQs >= 2 ? (Math.random() < 0.55 ? 2 : 1) : 1;
      eng.sceneSoldiersDone = 0;
      setupNextSoldierInScene(eng, true);
    },
    [setupNextSoldierInScene],
  );

  const initMission = useCallback(() => {
    const qQueue = shuffleArray(quizSet.questions);
    const students = [...classSet.students];
    const initialEngine: MutableEngineState = {
      phase: 'FLY_IN',
      biome: BIOMES[0],
      sceneSoldiersTotal: 1,
      sceneSoldiersDone: 0,
      soldierSlotX: 0.62,
      scrollX: 0,
      heliX: -140,
      heliY: window.innerHeight * 0.24,
      heliFrame: 0,
      heliTimer: 0,
      ropeLen: 0,
      ropeSnapFallOffset: 0,
      soldierClimbProgress: 0,
      soldierPose: 0,
      phaseTimer: 0,
      emotionType: '',
      questionsQueue: qQueue,
      currentQIdx: 0,
      rescuedCount: 0,
      correctCount: 0,
      missedCount: 0,
      totalStars: 0,
      studentScores: {},
      allStudents: students,
      availableStudents: [...students],
      currentStudent: '',
    };

    engineRef.current = initialEngine;
    setQuestionsSnapshot(qQueue);
    startHeliAudio('fly');
    setupNewScene(initialEngine, true);
    setMissionRunId((id) => id + 1);
  }, [classSet.students, quizSet.questions, setupNewScene]);

  // Initialize mission on mount & clean up helicopter audio on unmount
  useEffect(() => {
    initMission();
    return () => {
      stopHeliAudio();
    };
  }, [initMission]);

  // Main Canvas Resize + Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    let lastTime = performance.now();
    let rafId = 0;

    const advanceAfterOutcome = (eng: MutableEngineState) => {
      setFeedback(null);
      if (eng.currentQIdx >= eng.questionsQueue.length) {
        eng.phase = 'GAME_OVER';
        syncHudFromEngine(eng);
        return;
      }
      eng.sceneSoldiersDone++;
      if (eng.sceneSoldiersDone < eng.sceneSoldiersTotal) {
        setupNextSoldierInScene(eng, false);
      } else {
        eng.phase = 'FLY_OUT';
        eng.phaseTimer = 0;
        syncHudFromEngine(eng);
      }
    };

    const updateGame = (dt: number) => {
      const eng = engineRef.current;
      if (!eng) return;

      const W = canvas.width;
      const H = canvas.height;
      const groundY = H * 0.78;
      const targetX = W * eng.soldierSlotX;
      const heliH = Math.min(180, W * 0.22);
      const soldierH = Math.min(130, H * 0.19);
      const ropeTopY = eng.heliY + heliH * 0.28;
      const fullRopeLen = Math.max(60, groundY - soldierH * 0.55 - ropeTopY);

      eng.heliTimer += dt;
      if (eng.heliTimer > 0.08) {
        eng.heliTimer = 0;
        if (eng.phase === 'FLY_IN' || eng.phase === 'FLY_OUT') {
          eng.heliFrame = eng.heliFrame === 2 ? 1 : 2;
        } else {
          eng.heliFrame = 3;
        }
      }

      if (eng.phase === 'FLY_IN') {
        const speed = Math.max(220, W * 0.28);
        eng.scrollX += speed * 0.35 * dt;
        eng.heliX += speed * dt;
        eng.heliY = H * 0.24 + Math.sin(performance.now() * 0.004) * 6;
        if (eng.heliX >= targetX) {
          eng.heliX = targetX;
          eng.phase = 'HOVER_WAIT';
          eng.phaseTimer = 0;
          setHeliAudioMode('hover');
        }
      } else if (eng.phase === 'HOVER_WAIT') {
        eng.heliY = H * 0.24 + Math.sin(performance.now() * 0.005) * 5;
        eng.phaseTimer += dt;
        if (eng.phaseTimer >= 0.45) {
          if (noRepeat && eng.availableStudents.length === 0) {
            eng.availableStudents = [...eng.allStudents];
          }
          eng.phase = 'NAME_ROLL';
          syncHudFromEngine(eng);
        }
      } else if (eng.phase === 'NAME_ROLL') {
        eng.heliY = H * 0.24 + Math.sin(performance.now() * 0.005) * 5;
      } else if (eng.phase === 'QUIZ') {
        eng.heliY = H * 0.24 + Math.sin(performance.now() * 0.005) * 5;
        eng.ropeLen = Math.min(fullRopeLen, eng.ropeLen + 420 * dt);
      } else if (eng.phase === 'RESCUE_SUCCESS') {
        eng.phaseTimer += dt;
        eng.heliY = H * 0.24 + Math.sin(performance.now() * 0.006) * 4;
        eng.soldierClimbProgress = Math.min(1, eng.phaseTimer / 1.9);
        eng.soldierPose = Math.floor(eng.phaseTimer * 8) % 2 === 0 ? 1 : 2;
        eng.ropeLen = fullRopeLen * (1 - eng.soldierClimbProgress);
        if (eng.phaseTimer >= 2.35) {
          advanceAfterOutcome(eng);
        }
      } else if (eng.phase === 'RESCUE_FAIL') {
        eng.phaseTimer += dt;
        eng.heliY = H * 0.24 + Math.sin(performance.now() * 0.005) * 5;
        eng.ropeSnapFallOffset = Math.min(50, eng.ropeSnapFallOffset + 120 * dt);
        eng.soldierPose = 4;
        if (eng.phaseTimer >= 2.2) {
          advanceAfterOutcome(eng);
        }
      } else if (eng.phase === 'FLY_OUT') {
        const speed = Math.max(300, W * 0.36);
        eng.scrollX += speed * 0.5 * dt;
        eng.heliX += speed * dt;
        if (eng.heliX > W + 180) {
          setupNewScene(eng, false);
        }
      }
    };

    const renderGame = () => {
      const eng = engineRef.current;
      if (!eng) return;

      const W = canvas.width;
      const H = canvas.height;
      const groundY = H * 0.78;
      const heliW = Math.min(250, W * 0.26);
      const heliH = heliW * (400 / 540);
      const soldierH = Math.min(135, H * 0.2);

      ctx.clearRect(0, 0, W, H);
      drawBiomeBackground(ctx, W, H, eng.biome, eng.scrollX);

      if (eng.phase !== 'FLY_OUT' && eng.phase !== 'GAME_OVER') {
        const activeX = W * eng.soldierSlotX;

        if (eng.sceneSoldiersTotal === 2 && eng.sceneSoldiersDone === 0) {
          const secondX = W * 0.76;
          drawSoldierShadow(ctx, secondX, groundY);
          drawSoldierFrame(ctx, 0, secondX, groundY + 10, soldierH);
        }

        const ropeTopY = eng.heliY + heliH * 0.22;
        if (eng.phase === 'QUIZ' || eng.phase === 'RESCUE_SUCCESS') {
          drawRope(ctx, eng.heliX, ropeTopY, ropeTopY + eng.ropeLen);
        } else if (eng.phase === 'RESCUE_FAIL') {
          const midY = ropeTopY + eng.ropeLen * 0.42;
          drawRope(ctx, eng.heliX, ropeTopY, midY - 8);
          drawRope(
            ctx,
            eng.heliX + 6,
            midY + 14 + eng.ropeSnapFallOffset,
            ropeTopY + eng.ropeLen + eng.ropeSnapFallOffset * 0.4,
          );
        }

        let sY = groundY + 10;
        if (eng.phase === 'RESCUE_SUCCESS') {
          const topTargetY = ropeTopY + soldierH * 0.65;
          sY =
            (groundY + 10) * (1 - eng.soldierClimbProgress) +
            topTargetY * eng.soldierClimbProgress;
        }

        if (eng.phase !== 'RESCUE_SUCCESS' || eng.soldierClimbProgress < 0.92) {
          if (eng.phase !== 'RESCUE_SUCCESS') {
            drawSoldierShadow(ctx, activeX, groundY);
          }
          drawSoldierFrame(ctx, eng.soldierPose, activeX, sY, soldierH);
        }

        if (eng.emotionType === 'happy') {
          drawEmotionBubble(
            ctx,
            W,
            eng.heliX,
            eng.heliY - heliH * 0.55,
            '★ ĐÃ CỨU ĐỒNG ĐỘI!',
            '#15803d',
            '#fde047',
          );
        } else if (eng.emotionType === 'sad') {
          drawEmotionBubble(
            ctx,
            W,
            activeX,
            groundY - soldierH - 18,
            'Tiếc quá! Dây đứt rồi...',
            '#991b1b',
            '#fecaca',
          );
        }
      }

      drawHeliFrame(ctx, eng.heliFrame, eng.heliX, eng.heliY, heliW);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      updateGame(dt);
      renderGame();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [missionRunId, noRepeat, setupNewScene, setupNextSoldierInScene, syncHudFromEngine]);

  const handleConfirmStudent = useCallback(
    (studentName: string) => {
      const eng = engineRef.current;
      if (!eng) return;

      eng.currentStudent = studentName;
      if (noRepeat) {
        const idx = eng.availableStudents.indexOf(studentName);
        if (idx !== -1) {
          eng.availableStudents.splice(idx, 1);
        }
      }
      eng.phase = 'QUIZ';
      syncHudFromEngine(eng);
    },
    [noRepeat, syncHudFromEngine],
  );

  const handleShowFeedback = useCallback((ok: boolean, message: string) => {
    setFeedback({ ok, message });
  }, []);

  const handleQuizOutcome = useCallback(
    (ok: boolean, earnedStars: number) => {
      const eng = engineRef.current;
      if (!eng) return;

      const sName = eng.currentStudent || 'Chiến sĩ';
      const prevRecord = eng.studentScores[sName] ?? {
        name: sName,
        stars: 0,
        correct: 0,
        answered: 0,
      };
      eng.studentScores[sName] = {
        name: sName,
        stars: prevRecord.stars + (ok ? earnedStars : 0),
        correct: prevRecord.correct + (ok ? 1 : 0),
        answered: prevRecord.answered + 1,
      };

      if (ok) {
        eng.phase = 'RESCUE_SUCCESS';
        eng.phaseTimer = 0;
        eng.soldierClimbProgress = 0;
        eng.rescuedCount++;
        eng.correctCount++;
        eng.totalStars += earnedStars;
        eng.currentQIdx++;
        eng.emotionType = 'happy';
      } else {
        eng.phase = 'RESCUE_FAIL';
        eng.phaseTimer = 0;
        eng.ropeSnapFallOffset = 0;
        eng.soldierPose = 4;
        eng.missedCount++;
        eng.currentQIdx++;
        eng.emotionType = 'sad';
      }

      syncHudFromEngine(eng);
    },
    [syncHudFromEngine],
  );

  const currentQuestion = questionsSnapshot[questionIndex] ?? null;
  const displayQNum =
    totalQuestions > 0 ? Math.min(questionIndex + 1, totalQuestions) : 0;

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-900">
      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 z-20 p-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={onReturnHome}
            className="btn-olive px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Trang chủ</span>
          </button>

          <div className="px-3.5 py-1.5 rounded-xl bg-black/65 border border-yellow-500/45 backdrop-blur-sm flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap">
            <MapPin className="w-4 h-4 text-yellow-400 shrink-0" />
            <span className="font-bold text-yellow-200">{biomeName}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="px-3 py-1.5 rounded-xl bg-black/65 border border-emerald-500/45 backdrop-blur-sm text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap tabular-nums">
            <HelpCircle className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>
              Câu: <span className="text-white">{displayQNum}/{totalQuestions}</span>
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/65 border border-yellow-500/60 backdrop-blur-sm text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap tabular-nums">
            <Award className="w-4 h-4 text-yellow-400 shrink-0" />
            <span>
              Đã cứu: <span className="text-yellow-300">{rescuedCount}</span>
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/65 border border-amber-400/60 backdrop-blur-sm text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap tabular-nums">
            <Star className="w-4 h-4 text-yellow-300 fill-yellow-300 shrink-0" />
            <span>
              Sao: <span className="text-yellow-300">{totalStars}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="btn-olive px-2.5 py-1.5 rounded-xl flex items-center shrink-0"
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-300" />
            )}
          </button>
        </div>
      </div>

      {/* Phase: Movie-style Name Roll */}
      {uiPhase === 'NAME_ROLL' && (
        <NameRollOverlay
          allStudents={classSet.students}
          availableStudents={availableSnapshot}
          noRepeat={noRepeat}
          onConfirmStudent={handleConfirmStudent}
        />
      )}

      {/* Phase: Quiz Overlay */}
      {uiPhase === 'QUIZ' && currentQuestion && (
        <QuizOverlay
          question={currentQuestion}
          questionIndex={questionIndex}
          totalQuestions={totalQuestions}
          studentName={currentStudent}
          onShowFeedback={handleShowFeedback}
          onOutcomeComplete={handleQuizOutcome}
        />
      )}

      {/* Phase: Compact Feedback Banner */}
      {feedback && (
        <div
          className={`absolute top-16 left-1/2 -translate-x-1/2 z-30 px-5 py-2.5 rounded-2xl shadow-2xl border-2 flex items-center gap-3 max-w-[92vw] ${
            feedback.ok
              ? 'bg-emerald-900/95 border-yellow-400 text-yellow-200'
              : 'bg-red-950/95 border-rose-400 text-rose-200'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="w-5 h-5 text-yellow-300 shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0" />
          )}
          <span className="font-bold text-sm sm:text-base">{feedback.message}</span>
        </div>
      )}

      {/* Phase: End Game Summary Modal */}
      {uiPhase === 'GAME_OVER' && (
        <SummaryModal
          rescuedCount={rescuedCount}
          correctCount={correctCount}
          totalQuestions={totalQuestions}
          missedCount={missedCount}
          totalStars={totalStars}
          leaderboard={leaderboard}
          onPlayAgain={initMission}
          onReturnHome={onReturnHome}
        />
      )}
    </div>
  );
}
