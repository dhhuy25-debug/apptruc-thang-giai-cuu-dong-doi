import { useEffect, useState } from 'react';
import {
  BookOpen,
  Plus,
  Save,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import type { AppData, QuizQuestion } from '../types/game';

interface SettingsModalProps {
  data: AppData;
  onUpdateData: (updater: (prev: AppData) => AppData) => void;
  onShowToast: (message: string) => void;
  onClose: () => void;
}

type SettingsTab = 'classes' | 'quizzes';
const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SettingsModal({
  data,
  onUpdateData,
  onShowToast,
  onClose,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('classes');
  const [editingClassId, setEditingClassId] = useState<string>(
    data.selectedClassId || data.classSets[0]?.id || '',
  );
  const [editingQuizId, setEditingQuizId] = useState<string>(
    data.selectedQuizId || data.quizSets[0]?.id || '',
  );

  const currentClass =
    data.classSets.find((c) => c.id === editingClassId) ?? data.classSets[0];
  const currentQuiz =
    data.quizSets.find((q) => q.id === editingQuizId) ?? data.quizSets[0];

  const [classNameDraft, setClassNameDraft] = useState<string>(
    currentClass?.name ?? '',
  );
  const [studentsDraft, setStudentsDraft] = useState<string>(
    currentClass?.students.join('\n') ?? '',
  );
  const [quizNameDraft, setQuizNameDraft] = useState<string>(
    currentQuiz?.name ?? '',
  );

  // Question editor form state
  const [editingQuestionIdx, setEditingQuestionIdx] = useState<number>(-1);
  const [qText, setQText] = useState<string>('');
  const [qOpts, setQOpts] = useState<[string, string, string, string]>([
    '',
    '',
    '',
    '',
  ]);
  const [qAns, setQAns] = useState<number>(0);

  // Sync drafts whenever selected class/quiz changes
  useEffect(() => {
    if (currentClass) {
      setClassNameDraft(currentClass.name);
      setStudentsDraft(currentClass.students.join('\n'));
    }
  }, [currentClass?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (currentQuiz) {
      setQuizNameDraft(currentQuiz.name);
    }
  }, [currentQuiz?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const resetQuestionForm = () => {
    setEditingQuestionIdx(-1);
    setQText('');
    setQOpts(['', '', '', '']);
    setQAns(0);
  };

  const handleSelectClass = (id: string) => {
    setEditingClassId(id);
    const found = data.classSets.find((c) => c.id === id);
    if (found) {
      setClassNameDraft(found.name);
      setStudentsDraft(found.students.join('\n'));
    }
  };

  const handleClassNameChange = (val: string) => {
    setClassNameDraft(val);
    if (!currentClass) return;
    onUpdateData((prev) => ({
      ...prev,
      classSets: prev.classSets.map((c) =>
        c.id === currentClass.id
          ? { ...c, name: val.trim() || 'Lớp chưa đặt tên' }
          : c,
      ),
    }));
  };

  const handleStudentsChange = (val: string) => {
    setStudentsDraft(val);
    if (!currentClass) return;
    const parsed = val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    onUpdateData((prev) => ({
      ...prev,
      classSets: prev.classSets.map((c) =>
        c.id === currentClass.id ? { ...c, students: parsed } : c,
      ),
    }));
  };

  const handleAddClass = () => {
    const newId = `cls_${Date.now()}`;
    onUpdateData((prev) => ({
      ...prev,
      classSets: [
        ...prev.classSets,
        { id: newId, name: 'Lớp mới', students: ['Học sinh 1', 'Học sinh 2'] },
      ],
    }));
    setEditingClassId(newId);
    setClassNameDraft('Lớp mới');
    setStudentsDraft('Học sinh 1\nHọc sinh 2');
  };

  const handleDeleteClass = () => {
    if (data.classSets.length <= 1) {
      onShowToast('Cần giữ lại ít nhất 1 bộ lớp!');
      return;
    }
    if (!currentClass) return;
    const remaining = data.classSets.filter((c) => c.id !== currentClass.id);
    const nextClass = remaining[0];
    onUpdateData((prev) => ({
      ...prev,
      classSets: remaining,
      selectedClassId:
        prev.selectedClassId === currentClass.id
          ? nextClass.id
          : prev.selectedClassId,
    }));
    setEditingClassId(nextClass.id);
    setClassNameDraft(nextClass.name);
    setStudentsDraft(nextClass.students.join('\n'));
  };

  const handleSelectQuiz = (id: string) => {
    setEditingQuizId(id);
    resetQuestionForm();
    const found = data.quizSets.find((q) => q.id === id);
    if (found) {
      setQuizNameDraft(found.name);
    }
  };

  const handleQuizNameChange = (val: string) => {
    setQuizNameDraft(val);
    if (!currentQuiz) return;
    onUpdateData((prev) => ({
      ...prev,
      quizSets: prev.quizSets.map((q) =>
        q.id === currentQuiz.id
          ? { ...q, name: val.trim() || 'Bộ câu hỏi mới' }
          : q,
      ),
    }));
  };

  const handleAddQuiz = () => {
    const newId = `quiz_${Date.now()}`;
    const starterQuestion: QuizQuestion = {
      q: 'Thủ đô của nước Việt Nam là thành phố nào?',
      opts: ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh', 'Huế'],
      ans: 0,
    };
    onUpdateData((prev) => ({
      ...prev,
      quizSets: [
        ...prev.quizSets,
        { id: newId, name: 'Bộ câu hỏi mới', questions: [starterQuestion] },
      ],
    }));
    setEditingQuizId(newId);
    setQuizNameDraft('Bộ câu hỏi mới');
    resetQuestionForm();
  };

  const handleDeleteQuiz = () => {
    if (data.quizSets.length <= 1) {
      onShowToast('Cần giữ lại ít nhất 1 bộ câu hỏi!');
      return;
    }
    if (!currentQuiz) return;
    const remaining = data.quizSets.filter((q) => q.id !== currentQuiz.id);
    const nextQuiz = remaining[0];
    onUpdateData((prev) => ({
      ...prev,
      quizSets: remaining,
      selectedQuizId:
        prev.selectedQuizId === currentQuiz.id
          ? nextQuiz.id
          : prev.selectedQuizId,
    }));
    setEditingQuizId(nextQuiz.id);
    setQuizNameDraft(nextQuiz.name);
    resetQuestionForm();
  };

  const handleLoadQuestionToForm = (idx: number) => {
    if (!currentQuiz) return;
    const item = currentQuiz.questions[idx];
    if (!item) return;
    setEditingQuestionIdx(idx);
    setQText(item.q);
    setQOpts([
      item.opts[0] ?? '',
      item.opts[1] ?? '',
      item.opts[2] ?? '',
      item.opts[3] ?? '',
    ]);
    setQAns(item.ans);
  };

  const handleDeleteQuestion = (idx: number) => {
    if (!currentQuiz) return;
    onUpdateData((prev) => ({
      ...prev,
      quizSets: prev.quizSets.map((q) =>
        q.id === currentQuiz.id
          ? { ...q, questions: q.questions.filter((_, i) => i !== idx) }
          : q,
      ),
    }));
    resetQuestionForm();
  };

  const handleSaveQuestion = () => {
    if (!currentQuiz) return;
    const trimmedQ = qText.trim();
    const trimmedOpts = qOpts.map((o) => o.trim()) as [
      string,
      string,
      string,
      string,
    ];
    if (!trimmedQ || trimmedOpts.some((o) => !o)) {
      onShowToast('Vui lòng nhập đầy đủ câu hỏi và cả 4 đáp án!');
      return;
    }
    const newItem: QuizQuestion = {
      q: trimmedQ,
      opts: trimmedOpts,
      ans: qAns,
    };

    onUpdateData((prev) => ({
      ...prev,
      quizSets: prev.quizSets.map((q) => {
        if (q.id !== currentQuiz.id) return q;
        const nextQuestions = [...q.questions];
        if (editingQuestionIdx >= 0 && editingQuestionIdx < nextQuestions.length) {
          nextQuestions[editingQuestionIdx] = newItem;
        } else {
          nextQuestions.push(newItem);
        }
        return { ...q, questions: nextQuestions };
      }),
    }));

    resetQuestionForm();
    onShowToast('Đã lưu câu hỏi!');
  };

  const handleSaveAndClose = () => {
    onShowToast('Đã lưu toàn bộ cài đặt!');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settingsModalTitle"
    >
      <div className="mil-panel rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/15 bg-black/25">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-yellow-400 shrink-0" />
            <h2
              id="settingsModalTitle"
              className="text-lg sm:text-xl font-bold text-yellow-300"
            >
              CÀI ĐẶT BỘ LỚP & CÂU HỎI
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs & No-Repeat Switch */}
        <div className="px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-black/15">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('classes')}
              className={`px-4 py-1.5 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                activeTab === 'classes'
                  ? 'bg-yellow-500 text-stone-900'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>1. Bộ lớp (Học sinh)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quizzes')}
              className={`px-4 py-1.5 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                activeTab === 'quizzes'
                  ? 'bg-yellow-500 text-stone-900'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>2. Bộ câu hỏi</span>
            </button>
          </div>

          <label className="flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-yellow-500/40 hover:border-yellow-400">
            <input
              type="checkbox"
              checked={data.noRepeat}
              onChange={(e) =>
                onUpdateData((prev) => ({
                  ...prev,
                  noRepeat: e.target.checked,
                }))
              }
              className="w-4 h-4 accent-yellow-400 rounded cursor-pointer"
            />
            <span className="text-xs sm:text-sm font-bold text-yellow-200 whitespace-nowrap">
              Gọi tên tránh trùng lặp
            </span>
          </label>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto thin-scroll p-5">
          {activeTab === 'classes' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-yellow-300">
                    Danh sách bộ lớp
                  </span>
                  <button
                    type="button"
                    onClick={handleAddClass}
                    className="btn-olive px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm lớp</span>
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 max-h-72 overflow-y-auto thin-scroll pr-1">
                  {data.classSets.map((c) => {
                    const active = c.id === currentClass?.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectClass(c.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition flex items-center justify-between ${
                          active
                            ? 'bg-yellow-500/20 border-yellow-400 text-yellow-200'
                            : 'bg-black/30 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <span className="truncate">{c.name}</span>
                        <span className="text-xs opacity-75 ml-2 shrink-0 tabular-nums">
                          {c.students.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {currentClass && (
                <div className="md:col-span-8 mil-card rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex items-end justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor="editClassNameInput"
                        className="block text-xs font-bold text-slate-300 mb-1"
                      >
                        Tên bộ lớp
                      </label>
                      <input
                        id="editClassNameInput"
                        type="text"
                        value={classNameDraft}
                        onChange={(e) => handleClassNameChange(e.target.value)}
                        className="w-full rounded-lg bg-black/50 border border-white/20 px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:border-yellow-400"
                        placeholder="Ví dụ: Lớp 6A1"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleDeleteClass}
                      className="btn-red px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa lớp</span>
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="editClassStudentsTextarea"
                        className="text-xs font-bold text-slate-300"
                      >
                        Danh sách học sinh (mỗi tên 1 dòng)
                      </label>
                      <span className="text-xs font-bold text-yellow-300 tabular-nums">
                        {currentClass.students.length} học sinh
                      </span>
                    </div>
                    <textarea
                      id="editClassStudentsTextarea"
                      rows={9}
                      value={studentsDraft}
                      onChange={(e) => handleStudentsChange(e.target.value)}
                      className="w-full rounded-xl bg-black/50 border border-white/20 p-3 text-sm text-white leading-relaxed focus:outline-none focus:border-yellow-400 thin-scroll"
                      placeholder={'Nguyễn Văn An\nTrần Thị Bình\nLê Hoàng Cường'}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'quizzes' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-yellow-300">
                    Danh sách bộ câu hỏi
                  </span>
                  <button
                    type="button"
                    onClick={handleAddQuiz}
                    className="btn-olive px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm bộ</span>
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 max-h-80 overflow-y-auto thin-scroll pr-1">
                  {data.quizSets.map((q) => {
                    const active = q.id === currentQuiz?.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleSelectQuiz(q.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition flex items-center justify-between ${
                          active
                            ? 'bg-yellow-500/20 border-yellow-400 text-yellow-200'
                            : 'bg-black/30 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <span className="truncate">{q.name}</span>
                        <span className="text-xs opacity-75 ml-2 shrink-0 tabular-nums">
                          {q.questions.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {currentQuiz && (
                <div className="md:col-span-8 mil-card rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex items-end justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor="editQuizNameInput"
                        className="block text-xs font-bold text-slate-300 mb-1"
                      >
                        Tên bộ câu hỏi
                      </label>
                      <input
                        id="editQuizNameInput"
                        type="text"
                        value={quizNameDraft}
                        onChange={(e) => handleQuizNameChange(e.target.value)}
                        className="w-full rounded-lg bg-black/50 border border-white/20 px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleDeleteQuiz}
                      className="btn-red px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa bộ</span>
                    </button>
                  </div>

                  {/* Add / Edit Question Form */}
                  <div className="p-3 rounded-xl bg-black/35 border border-yellow-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-yellow-300 uppercase">
                        {editingQuestionIdx >= 0
                          ? `Đang sửa câu ${editingQuestionIdx + 1}`
                          : 'Thêm câu hỏi mới'}
                      </span>
                      {editingQuestionIdx >= 0 && (
                        <button
                          type="button"
                          onClick={resetQuestionForm}
                          className="text-xs text-slate-300 hover:text-white underline"
                        >
                          Hủy sửa
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      value={qText}
                      onChange={(e) => setQText(e.target.value)}
                      className="w-full rounded-lg bg-black/50 border border-white/20 px-3 py-1.5 text-sm text-white mb-2 focus:outline-none focus:border-yellow-400"
                      placeholder="Nhập nội dung câu hỏi..."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                      {LETTERS.map((letter, idx) => (
                        <input
                          key={letter}
                          type="text"
                          value={qOpts[idx]}
                          onChange={(e) => {
                            const next: [string, string, string, string] = [
                              ...qOpts,
                            ] as [string, string, string, string];
                            next[idx] = e.target.value;
                            setQOpts(next);
                          }}
                          className="rounded-lg bg-black/50 border border-white/20 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-yellow-400"
                          placeholder={`Đáp án ${letter}`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <label
                          htmlFor="qCorrectSelect"
                          className="text-slate-300 font-semibold"
                        >
                          Đáp án đúng:
                        </label>
                        <select
                          id="qCorrectSelect"
                          value={qAns}
                          onChange={(e) =>
                            setQAns(parseInt(e.target.value, 10) || 0)
                          }
                          className="rounded-lg bg-black/60 border border-yellow-500/40 px-2.5 py-1 text-yellow-300 font-bold"
                        >
                          {LETTERS.map((letter, idx) => (
                            <option key={letter} value={idx}>
                              {letter}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={handleSaveQuestion}
                        className="btn-gold px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Lưu câu hỏi</span>
                      </button>
                    </div>
                  </div>

                  {/* Question List */}
                  <div>
                    <div className="text-xs font-bold text-slate-300 mb-1.5 tabular-nums">
                      Các câu hỏi trong bộ ({currentQuiz.questions.length})
                    </div>
                    <div className="flex flex-col gap-2 max-h-48 overflow-y-auto thin-scroll pr-1">
                      {currentQuiz.questions.map((item, idx) => (
                        <div
                          key={`${idx}-${item.q}`}
                          className="p-2.5 rounded-lg bg-black/40 border border-white/10 flex items-start justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-bold text-white truncate">
                              Câu {idx + 1}: {item.q}
                            </div>
                            <div className="text-emerald-300 mt-0.5">
                              Đáp án:{' '}
                              <strong>{LETTERS[item.ans] ?? 'A'}</strong> (
                              {item.opts[item.ans] ?? ''})
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleLoadQuestionToForm(idx)}
                              className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-yellow-300 font-semibold"
                            >
                              Sửa
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteQuestion(idx)}
                              className="px-2 py-1 rounded bg-red-900/60 hover:bg-red-700 text-rose-200 font-semibold"
                            >
                              Xóa
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-white/15 bg-black/25 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-300">
            Dữ liệu tự động lưu trên trình duyệt của bạn
          </span>
          <button
            type="button"
            onClick={handleSaveAndClose}
            className="btn-gold px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0"
          >
            Xong & Lưu cài đặt
          </button>
        </div>
      </div>
    </div>
  );
}
