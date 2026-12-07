export interface ClassSet {
  id: string;
  name: string;
  students: string[];
}

export interface QuizQuestion {
  q: string;
  opts: [string, string, string, string];
  ans: number; // 0..3
}

export interface QuizSet {
  id: string;
  name: string;
  questions: QuizQuestion[];
}

export interface AppData {
  noRepeat: boolean;
  selectedClassId: string;
  selectedQuizId: string;
  classSets: ClassSet[];
  quizSets: QuizSet[];
}

export type BiomePropType = 'jungle' | 'desert' | 'meadow' | 'pine';

export interface Biome {
  id: string;
  name: string;
  skyTop: string;
  skyBot: string;
  sunColor: string;
  farMount: string;
  nearMount: string;
  groundTop: string;
  groundBot: string;
  propType: BiomePropType;
}

export type GamePhase =
  | 'IDLE'
  | 'FLY_IN'
  | 'HOVER_WAIT'
  | 'NAME_ROLL'
  | 'QUIZ'
  | 'RESCUE_SUCCESS'
  | 'RESCUE_FAIL'
  | 'FLY_OUT'
  | 'GAME_OVER';

export interface FeedbackBannerState {
  ok: boolean;
  message: string;
}

export interface GameHudState {
  phase: GamePhase;
  biomeName: string;
  questionIndex: number;
  totalQuestions: number;
  rescuedCount: number;
  correctCount: number;
  missedCount: number;
  currentStudent: string;
  currentQuestion: QuizQuestion | null;
  remainingPoolCount: number;
  totalStudentsCount: number;
}
