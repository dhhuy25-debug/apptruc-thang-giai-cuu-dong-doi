import {
  BookOpen,
  CheckCircle2,
  Play,
  Settings,
  Users,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { AppData } from '../types/game';

interface HomeScreenProps {
  data: AppData;
  soundEnabled: boolean;
  onSelectClass: (id: string) => void;
  onSelectQuiz: (id: string) => void;
  onToggleSound: () => void;
  onOpenSettings: () => void;
  onStartGame: () => void;
}

export default function HomeScreen({
  data,
  soundEnabled,
  onSelectClass,
  onSelectQuiz,
  onToggleSound,
  onOpenSettings,
  onStartGame,
}: HomeScreenProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden">
      {/* Background Image + Atmospheric Scrim */}
      <img
        src="/images/home_bg.jpg"
        alt="Núi rừng Việt Nam"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-emerald-950/45 to-black/80" />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between px-5 pt-4 gap-3">
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-black/55 border border-yellow-500/45 backdrop-blur-sm">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-red-700 border border-yellow-400 shrink-0">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-yellow-300">
              <polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" />
            </svg>
          </span>
          <span className="text-xs sm:text-sm font-semibold text-yellow-200 tracking-wide">
            CHIẾN DỊCH GIẢI CỨU TRI THỨC
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className="btn-olive px-3 py-2 rounded-xl flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0"
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-300 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Âm thanh' : 'Đã tắt'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="btn-olive px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-bold whitespace-nowrap shrink-0"
          >
            <Settings className="w-4 h-4 text-yellow-300 shrink-0" />
            <span>Cài đặt</span>
          </button>
        </div>
      </header>

      {/* Center Hero + Mission Setup */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-2">
        <div className="text-center mb-5 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] leading-tight">
            <span className="text-yellow-300">TRỰC THĂNG</span> GIẢI CỨU ĐỒNG ĐỘI
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-100 max-w-xl mx-auto drop-shadow">
            Bay qua núi rừng, sa mạc, đồng cỏ — gọi tên chiến sĩ, vượt thử thách
            trắc nghiệm để đưa đồng đội trở về an toàn!
          </p>
        </div>

        <div className="mil-panel rounded-2xl p-5 sm:p-6 w-full max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label
                htmlFor="homeClassSelect"
                className="flex items-center gap-1.5 text-xs font-bold text-yellow-300 uppercase mb-1.5"
              >
                <Users className="w-4 h-4 shrink-0" />
                <span>Chọn bộ lớp</span>
              </label>
              <select
                id="homeClassSelect"
                value={data.selectedClassId}
                onChange={(e) => onSelectClass(e.target.value)}
                className="w-full rounded-xl bg-black/55 border border-emerald-600/60 text-white px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-yellow-400"
              >
                {data.classSets.map((c) => (
                  <option key={c.id} value={c.id} className="bg-stone-900">
                    {c.name} ({c.students.length} HS)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="homeQuizSelect"
                className="flex items-center gap-1.5 text-xs font-bold text-yellow-300 uppercase mb-1.5"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Chọn bộ câu hỏi</span>
              </label>
              <select
                id="homeQuizSelect"
                value={data.selectedQuizId}
                onChange={(e) => onSelectQuiz(e.target.value)}
                className="w-full rounded-xl bg-black/55 border border-emerald-600/60 text-white px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-yellow-400"
              >
                {data.quizSets.map((q) => (
                  <option key={q.id} value={q.id} className="bg-stone-900">
                    {q.name} ({q.questions.length} câu)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100">
              {data.noRepeat ? (
                <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span>
                Gọi tên tránh trùng lặp:{' '}
                <strong
                  className={data.noRepeat ? 'text-yellow-300' : 'text-slate-300'}
                >
                  {data.noRepeat ? 'Đang bật' : 'Đang tắt'}
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={onStartGame}
              className="btn-gold w-full sm:w-auto px-8 py-3 rounded-xl text-base sm:text-lg font-bold flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0"
            >
              <Play className="w-5 h-5 fill-current shrink-0" />
              <span>BẮT ĐẦU GIẢI CỨU</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Strip */}
      <footer className="relative z-10 px-5 pb-3 flex items-center justify-between text-xs text-slate-300/85">
        <span>Sẵn sàng cất cánh · Đa địa hình ngẫu nhiên</span>
        <span className="hidden sm:inline">
          Rừng núi · Sa mạc · Thảo nguyên · Đồi thông
        </span>
      </footer>
    </div>
  );
}
