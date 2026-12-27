import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Moon,
  RotateCcw,
  Search,
  Shuffle,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { BreakdownView } from './components/BreakdownView';
import { ConfirmModal } from './components/ConfirmModal';
import { QuestionCard } from './components/QuestionCard';
import { QUESTIONS, WEEK_NUMBERS, WEEK_TITLES } from './data/questions';
import type {
  ActiveWeek,
  AnswerKey,
  AppView,
  ExamState,
  SourceFilter,
  TypeFilter,
} from './types';
import {
  formatSourceLabel,
  getStats,
  getWeekHasTestBank,
  isQuestionGraded,
} from './utils/quiz';

const STORAGE_KEY = 'eb_exam_bank_350_v1';
const THEME_KEY = 'eb_exam_bank_theme_v1';

const DEFAULT_STATE: ExamState = {
  activeWeek: 1,
  typeFilter: 'ALL',
  sourceFilter: 'ALL',
  answers: {},
  gradedWeeks: {},
  globalGraded: false,
  bookmarks: {},
  shuffleOptions: false,
  shuffleSeed: 1,
  instantFeedback: false,
};

function loadInitialState(): ExamState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const p = JSON.parse(raw) as Partial<ExamState>;
    const activeWeek: ActiveWeek =
      p.activeWeek === 'ALL'
        ? 'ALL'
        : Number(p.activeWeek) >= 1 && Number(p.activeWeek) <= 10
          ? Number(p.activeWeek)
          : 1;
    const validTypes: TypeFilter[] = [
      'ALL',
      'TF',
      'MCQ',
      'WRONG',
      'UNANSWERED',
      'FLAGGED',
    ];
    const validSources: SourceFilter[] = ['ALL', 'TB', 'WTB'];

    return {
      activeWeek,
      typeFilter: validTypes.includes(p.typeFilter as TypeFilter)
        ? (p.typeFilter as TypeFilter)
        : 'ALL',
      sourceFilter: validSources.includes(p.sourceFilter as SourceFilter)
        ? (p.sourceFilter as SourceFilter)
        : 'ALL',
      answers: p.answers && typeof p.answers === 'object' ? p.answers : {},
      gradedWeeks:
        p.gradedWeeks && typeof p.gradedWeeks === 'object' ? p.gradedWeeks : {},
      globalGraded: Boolean(p.globalGraded),
      bookmarks:
        p.bookmarks && typeof p.bookmarks === 'object' ? p.bookmarks : {},
      shuffleOptions: Boolean(p.shuffleOptions),
      shuffleSeed:
        typeof p.shuffleSeed === 'number' && Number.isFinite(p.shuffleSeed)
          ? p.shuffleSeed
          : 1,
      instantFeedback: Boolean(p.instantFeedback),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

interface ConfirmRequest {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}

export default function App() {
  const [examState, setExamState] = useState<ExamState>(loadInitialState);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [view, setView] = useState<AppView>('study');
  const [reviewTab, setReviewTab] = useState<'WRONG' | 'FLAGGED'>('WRONG');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReq, setConfirmReq] = useState<ConfirmRequest | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const toastTimerRef = useRef<number | null>(null);

  // Persist exam state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(examState));
    } catch {
      // ignore storage quota errors
    }
  }, [examState]);

  // Apply and persist theme
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Scroll listener for Back to Top button
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Derived stats
  const globalStats = useMemo(() => getStats(QUESTIONS, examState), [examState]);

  const activeWeekQuestions = useMemo(() => {
    if (examState.activeWeek === 'ALL') return QUESTIONS;
    return QUESTIONS.filter((q) => q.week === examState.activeWeek);
  }, [examState.activeWeek]);

  const activeWeekStats = useMemo(
    () => getStats(activeWeekQuestions, examState),
    [activeWeekQuestions, examState]
  );

  const showSourceFilter =
    examState.activeWeek === 'ALL' || getWeekHasTestBank(examState.activeWeek);

  const activeWeekIsGraded =
    examState.activeWeek === 'ALL'
      ? examState.globalGraded
      : Boolean(examState.globalGraded || examState.gradedWeeks[examState.activeWeek]);

  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return activeWeekQuestions.filter((q) => {
      if (showSourceFilter && examState.sourceFilter !== 'ALL') {
        if (q.sourceType !== examState.sourceFilter) return false;
      }

      if (examState.typeFilter === 'TF' && q.part !== 'TF') return false;
      if (examState.typeFilter === 'MCQ' && q.part !== 'MCQ') return false;
      if (
        examState.typeFilter === 'UNANSWERED' &&
        examState.answers[q.id] !== undefined
      ) {
        return false;
      }
      if (examState.typeFilter === 'FLAGGED' && !examState.bookmarks[q.id]) {
        return false;
      }
      if (examState.typeFilter === 'WRONG') {
        if (!isQuestionGraded(q, examState)) return false;
        if (examState.answers[q.id] === q.correct) return false;
      }

      if (query) {
        const inText = q.text.toLowerCase().includes(query);
        const inOptions = q.options
          ? Object.values(q.options).some((val) =>
              val.toLowerCase().includes(query)
            )
          : false;
        const inSource =
          q.sourceLabel.toLowerCase().includes(query) ||
          formatSourceLabel(q).toLowerCase().includes(query);
        if (!inText && !inOptions && !inSource) return false;
      }

      return true;
    });
  }, [activeWeekQuestions, examState, showSourceFilter, searchQuery]);

  const wrongQuestionsGlobal = useMemo(
    () =>
      QUESTIONS.filter(
        (q) => isQuestionGraded(q, examState) && examState.answers[q.id] !== q.correct
      ),
    [examState]
  );

  const flaggedQuestionsGlobal = useMemo(
    () => QUESTIONS.filter((q) => Boolean(examState.bookmarks[q.id])),
    [examState.bookmarks]
  );

  const activeWeekWrongCount = useMemo(
    () =>
      activeWeekQuestions.filter(
        (q) => isQuestionGraded(q, examState) && examState.answers[q.id] !== q.correct
      ).length,
    [activeWeekQuestions, examState]
  );

  const activeWeekFlaggedCount = useMemo(
    () => activeWeekQuestions.filter((q) => Boolean(examState.bookmarks[q.id])).length,
    [activeWeekQuestions, examState.bookmarks]
  );

  // Handlers
  const handleSelectAnswer = (questionId: string, answer: AnswerKey) => {
    setExamState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answer },
    }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setExamState((prev) => {
      const next = { ...prev.bookmarks };
      if (next[questionId]) {
        delete next[questionId];
      } else {
        next[questionId] = true;
      }
      return { ...prev, bookmarks: next };
    });
  };

  const handleSelectWeek = (week: ActiveWeek) => {
    setExamState((prev) => {
      const nextSource =
        week !== 'ALL' && !getWeekHasTestBank(week) ? 'ALL' : prev.sourceFilter;
      return { ...prev, activeWeek: week, sourceFilter: nextSource };
    });
    setView('study');
  };

  const handleGradeWeek = () => {
    if (examState.activeWeek === 'ALL') {
      handleGradeAll();
      return;
    }
    const w = examState.activeWeek;
    const nextState: ExamState = {
      ...examState,
      gradedWeeks: { ...examState.gradedWeeks, [w]: true },
    };
    setExamState(nextState);
    const ws = getStats(
      QUESTIONS.filter((q) => q.week === w),
      nextState
    );
    const pct = ws.total > 0 ? ((ws.correct / ws.total) * 100).toFixed(1) : '0.0';
    showToast(`تم تصحيح الأسبوع ${w}: ${ws.correct} / ${ws.total} (${pct}%)`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGradeAll = () => {
    const allGradedWeeks: Record<number, boolean> = {};
    for (const w of WEEK_NUMBERS) allGradedWeeks[w] = true;
    const nextState: ExamState = {
      ...examState,
      globalGraded: true,
      gradedWeeks: allGradedWeeks,
    };
    setExamState(nextState);
    const all = getStats(QUESTIONS, nextState);
    const pct = ((all.correct / all.total) * 100).toFixed(1);
    showToast(`تم تصحيح الأسابيع العشرة: ${all.correct} / ${all.total} (${pct}%)`);
    setView('breakdown');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestResetWeek = () => {
    if (examState.activeWeek === 'ALL') {
      handleRequestResetAll();
      return;
    }
    const w = examState.activeWeek;
    setConfirmReq({
      title: `إعادة تعيين الأسبوع ${w}؟`,
      message: `سيؤدي هذا إلى مسح جميع الإجابات المحفوظة وحالة التصحيح للأسبوع ${w} (${WEEK_TITLES[w]}). لا يمكن التراجع عن هذا الإجراء.`,
      confirmLabel: `إعادة تعيين الأسبوع ${w}`,
      onConfirm: () => {
        setExamState((prev) => {
          const nextAnswers = { ...prev.answers };
          for (const q of QUESTIONS) {
            if (q.week === w) delete nextAnswers[q.id];
          }
          const nextGraded = { ...prev.gradedWeeks };
          delete nextGraded[w];
          return {
            ...prev,
            answers: nextAnswers,
            gradedWeeks: nextGraded,
            globalGraded: false,
            typeFilter: prev.typeFilter === 'WRONG' ? 'ALL' : prev.typeFilter,
          };
        });
        setConfirmReq(null);
        showToast(`تم مسح إجابات الأسبوع ${w}.`);
      },
    });
  };

  const handleRequestResetAll = () => {
    setConfirmReq({
      title: 'إعادة تعيين جميع الأسابيع العشرة؟',
      message:
        'سيؤدي هذا إلى مسح جميع الإجابات المحفوظة (350 سؤالاً) ونتائج التصحيح لجميع الأسابيع. سيتم الاحتفاظ بالأسئلة المُعلَّمة وتفضيل المظهر.',
      confirmLabel: 'إعادة تعيين كل التقدم',
      onConfirm: () => {
        setExamState((prev) => ({
          ...prev,
          answers: {},
          gradedWeeks: {},
          globalGraded: false,
          typeFilter: 'ALL',
          sourceFilter: 'ALL',
        }));
        setConfirmReq(null);
        showToast('تم مسح جميع الإجابات والدرجات المحفوظة.');
      },
    });
  };

  const handleToggleShuffle = () => {
    setExamState((prev) => ({
      ...prev,
      shuffleOptions: !prev.shuffleOptions,
    }));
  };

  const handleReshuffle = () => {
    setExamState((prev) => ({
      ...prev,
      shuffleOptions: true,
      shuffleSeed: prev.shuffleSeed + 1,
    }));
    showToast('تمت إعادة خلط خيارات الإجابة.');
  };

  const overallAnsweredPct = Math.round(
    (globalStats.answered / globalStats.total) * 100
  );
  const showShuffleTip =
    !examState.shuffleOptions &&
    (examState.activeWeek === 'ALL' || examState.activeWeek >= 6);

  const typeFilterOptions: { key: TypeFilter; label: string; count?: number; disabled?: boolean }[] = [
    { key: 'ALL', label: 'الكل', count: activeWeekQuestions.length },
    {
      key: 'TF',
      label: 'صواب / خطأ',
      count: activeWeekQuestions.filter((q) => q.part === 'TF').length,
    },
    {
      key: 'MCQ',
      label: 'اختيار من متعدد',
      count: activeWeekQuestions.filter((q) => q.part === 'MCQ').length,
    },
    {
      key: 'WRONG',
      label: 'خاطئ',
      count: activeWeekWrongCount,
      disabled: activeWeekStats.graded === 0,
    },
    {
      key: 'UNANSWERED',
      label: 'غير مُجاب',
      count: activeWeekStats.unanswered,
    },
    {
      key: 'FLAGGED',
      label: 'مُعلَّم',
      count: activeWeekFlaggedCount,
    },
  ];

  const reviewQuestions =
    reviewTab === 'WRONG' ? wrongQuestionsGlobal : flaggedQuestionsGlobal;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      {/* Strict 3-zone top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Wordmark */}
          <button
            type="button"
            onClick={() => setView('study')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            بنك أسئلة الأعمال الإلكترونية
          </button>

          {/* Zone 2: Clean nav links */}
          <nav
            className="flex items-center gap-4 sm:gap-6 text-sm font-medium"
            aria-label="التنقل الرئيسي"
          >
            <button
              type="button"
              onClick={() => setView('study')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                view === 'study'
                  ? 'border-sky-700 dark:border-sky-400 text-slate-900 dark:text-slate-100'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              المذاكرة
            </button>
            <button
              type="button"
              onClick={() => setView('breakdown')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                view === 'breakdown'
                  ? 'border-sky-700 dark:border-sky-400 text-slate-900 dark:text-slate-100'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              التفصيل
            </button>
            <button
              type="button"
              onClick={() => setView('review')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                view === 'review'
                  ? 'border-sky-700 dark:border-sky-400 text-slate-900 dark:text-slate-100'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              المراجعة
            </button>
          </nav>

          {/* Zone 3: Primary action */}
          <button
            type="button"
            onClick={handleGradeAll}
            className="px-4 py-2 min-h-[38px] rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            تصحيح الكل
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Compact study status & utility toolbar */}
        <section
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4"
          aria-label="تقدم المذاكرة وأدوات التحكم"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium tabular-nums text-slate-900 dark:text-slate-100">
                  <span dir="ltr" className="font-mono inline-block">
                    {globalStats.answered} / {globalStats.total}
                  </span>{' '}
                  تمت الإجابة ({overallAnsweredPct}%)
                </span>
                {globalStats.graded > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                      النتيجة:{' '}
                      <span dir="ltr" className="font-mono inline-block">
                        {globalStats.correct} / {globalStats.graded} (
                        {((globalStats.correct / globalStats.graded) * 100).toFixed(1)}%)
                      </span>
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {flaggedQuestionsGlobal.length} مُعلَّم
                </span>
              </div>
              <div className="h-1.5 w-full max-w-md rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sky-600 dark:bg-sky-400 transition-all duration-300"
                  style={{ width: `${overallAnsweredPct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleShuffle}
                aria-pressed={examState.shuffleOptions}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  examState.shuffleOptions
                    ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                خلط الخيارات
              </button>

              {examState.shuffleOptions && (
                <button
                  type="button"
                  onClick={handleReshuffle}
                  className="inline-flex items-center justify-center p-2 min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  aria-label="إعادة خلط الخيارات"
                  title="إعادة خلط الترتيب"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setExamState((prev) => ({
                    ...prev,
                    instantFeedback: !prev.instantFeedback,
                  }))
                }
                aria-pressed={examState.instantFeedback}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  examState.instantFeedback
                    ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                التصحيح الفوري
              </button>

              <button
                type="button"
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                className="inline-flex items-center justify-center p-2 min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                aria-label={
                  theme === 'dark' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'
                }
                title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {view === 'study' && (
            <div
              className="week-tabs-scroll flex items-center gap-1.5 overflow-x-auto pt-3 border-t border-slate-100 dark:border-slate-800 pb-1"
              role="tablist"
              aria-label="اختر الأسبوع"
            >
              {WEEK_NUMBERS.map((w) => {
                const wqs = QUESTIONS.filter((q) => q.week === w);
                const ws = getStats(wqs, examState);
                const isActive = examState.activeWeek === w;
                const isGraded = Boolean(
                  examState.globalGraded || examState.gradedWeeks[w]
                );
                return (
                  <button
                    key={w}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectWeek(w)}
                    className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      isActive
                        ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                        : 'bg-slate-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="font-semibold">أسبوع {w}</span>
                    <span
                      dir="ltr"
                      className={`font-mono tabular-nums text-[11px] inline-block ${
                        isActive
                          ? 'text-slate-300 dark:text-slate-600'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {ws.answered}/{ws.total}
                    </span>
                    {isGraded && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive
                            ? 'text-emerald-400 dark:text-emerald-600'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                        aria-label="تم التصحيح"
                      />
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                role="tab"
                aria-selected={examState.activeWeek === 'ALL'}
                onClick={() => handleSelectWeek('ALL')}
                className={`px-3.5 py-1.5 min-h-[38px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  examState.activeWeek === 'ALL'
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'bg-slate-100/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-800'
                }`}
              >
                <span>كل الأسابيع</span>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    examState.activeWeek === 'ALL'
                      ? 'text-slate-300 dark:text-slate-600'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  350
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Active View */}
        {view === 'breakdown' && (
          <BreakdownView
            state={examState}
            onSelectWeek={(w) => handleSelectWeek(w)}
            onGradeAll={handleGradeAll}
          />
        )}

        {view === 'review' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  قائمة المراجعة
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  ركّز على الأسئلة التي أخطأت فيها أو علّمتها للمراجعة عبر الأسابيع العشرة.
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setReviewTab('WRONG')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    reviewTab === 'WRONG'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  خاطئة ومتروكة ({wrongQuestionsGlobal.length})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewTab('FLAGGED')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    reviewTab === 'FLAGGED'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  مُعلَّمة ({flaggedQuestionsGlobal.length})
                </button>
              </div>
            </div>

            {reviewQuestions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/40 px-6 py-12 text-center space-y-2">
                <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {reviewTab === 'WRONG'
                    ? 'لا توجد أسئلة خاطئة أو متروكة بعد'
                    : 'لا توجد أسئلة مُعلَّمة بعد'}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  {reviewTab === 'WRONG'
                    ? 'صحّح أحد الأسابيع أو فعّل التصحيح الفوري لتتبع الإجابات الخاطئة هنا.'
                    : 'اضغط على أيقونة العلامة المرجعية في أي سؤال لحفظه للمراجعة لاحقاً.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviewQuestions.map((q, idx) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    displayIndex={idx + 1}
                    selectedAnswer={examState.answers[q.id]}
                    isGraded={isQuestionGraded(q, examState)}
                    isBookmarked={Boolean(examState.bookmarks[q.id])}
                    shuffleOptions={examState.shuffleOptions}
                    shuffleSeed={examState.shuffleSeed}
                    showWeekLabel
                    onSelect={handleSelectAnswer}
                    onToggleBookmark={handleToggleBookmark}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {view === 'study' && (
          <section className="space-y-5">
            {/* Active Week Heading & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium tabular-nums">
                    {examState.activeWeek === 'ALL'
                      ? 'الأسابيع 1–10'
                      : `الأسبوع ${examState.activeWeek} من 10`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    <span dir="ltr" className="font-mono inline-block">
                      {activeWeekStats.answered} / {activeWeekStats.total}
                    </span>{' '}
                    مُجاب
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {showSourceFilter
                      ? 'بنك الاختبار وبنك أسئلة الأسبوع'
                      : 'بنك أسئلة الأسبوع'}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {examState.activeWeek === 'ALL'
                    ? 'جميع فصول الأعمال الإلكترونية'
                    : WEEK_TITLES[examState.activeWeek]}
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleGradeWeek}
                  className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  {examState.activeWeek === 'ALL'
                    ? 'تصحيح جميع الأسابيع'
                    : `تصحيح الأسبوع ${examState.activeWeek}`}
                </button>
                <button
                  type="button"
                  onClick={handleRequestResetWeek}
                  className="px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
                >
                  إعادة تعيين
                </button>
              </div>
            </div>

            {/* Quiet graded summary banner */}
            {activeWeekIsGraded && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {examState.activeWeek === 'ALL'
                      ? 'تم تصحيح جميع الأسابيع العشرة'
                      : `تم تصحيح الأسبوع ${examState.activeWeek}`}
                    {' — '}
                    <span
                      dir="ltr"
                      className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400 inline-block"
                    >
                      {activeWeekStats.correct} / {activeWeekStats.total} (
                      {((activeWeekStats.correct / activeWeekStats.total) * 100).toFixed(1)}%)
                    </span>
                  </p>
                  <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {activeWeekStats.correct} صحيحة · {activeWeekStats.wrong} خاطئة ·{' '}
                    {activeWeekStats.missed} غير مُجاب عنها
                  </p>
                </div>
                {activeWeekWrongCount > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExamState((prev) => ({
                        ...prev,
                        typeFilter: prev.typeFilter === 'WRONG' ? 'ALL' : 'WRONG',
                      }))
                    }
                    className="self-start sm:self-auto px-3.5 py-2 min-h-[36px] rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    {examState.typeFilter === 'WRONG'
                      ? 'عرض جميع الأسئلة'
                      : `مراجعة ${activeWeekWrongCount} خطأ / متروك`}
                  </button>
                )}
              </div>
            )}

            {/* Helpful note for Weeks 6-10 where original bank puts A first */}
            {showShuffleTip && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  ملاحظة: في الأسابيع 6–10، يضع مفتاح الإجابة الأصلي لأسئلة الاختيار من متعدد الخيار A أولاً. فعّل خلط الخيارات لتدريب أكثر واقعية.
                </span>
                <button
                  type="button"
                  onClick={handleToggleShuffle}
                  className="font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                >
                  اخلط الآن
                </button>
              </div>
            )}

            {/* Filter & Search bar */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                {/* Question type segmented control */}
                <div
                  className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80"
                  role="group"
                  aria-label="تصفية حسب نوع السؤال أو حالته"
                >
                  {typeFilterOptions.map((opt) => {
                    const active = examState.typeFilter === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={opt.disabled}
                        onClick={() =>
                          setExamState((prev) => ({ ...prev, typeFilter: opt.key }))
                        }
                        className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
                          active
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {opt.label}
                        {opt.count !== undefined && (
                          <span className="ms-1.5 font-mono tabular-nums text-[11px] opacity-70">
                            {opt.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Search input */}
                <div className="relative w-full lg:w-72 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    dir="auto"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث في الأسئلة..."
                    aria-label="ابحث في الأسئلة"
                    className="w-full min-h-[40px] ps-9 pe-8 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="مسح البحث"
                      className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Source filter (Weeks 1-5 & All) */}
              {showSourceFilter && (
                <div
                  className="flex flex-wrap items-center gap-2 text-xs"
                  role="group"
                  aria-label="تصفية حسب المصدر"
                >
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    المصدر:
                  </span>
                  {(
                    [
                      { key: 'ALL', label: 'جميع المصادر' },
                      { key: 'TB', label: 'بنك الاختبار' },
                      { key: 'WTB', label: 'بنك أسئلة الأسبوع' },
                    ] as const
                  ).map((s) => {
                    const active = examState.sourceFilter === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() =>
                          setExamState((prev) => ({ ...prev, sourceFilter: s.key }))
                        }
                        className={`px-2.5 py-1 min-h-[30px] rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 font-medium'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Question List */}
            {filteredQuestions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/40 px-6 py-12 text-center space-y-2">
                <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  لا توجد أسئلة مطابقة للتصفية
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  جرّب مسح عبارة البحث أو التبديل إلى عرض جميع الأسئلة.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setExamState((prev) => ({
                      ...prev,
                      typeFilter: 'ALL',
                      sourceFilter: 'ALL',
                    }));
                  }}
                  className="mt-2 inline-flex px-4 py-2 min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  مسح عوامل التصفية
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map((q, idx) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    displayIndex={idx + 1}
                    selectedAnswer={examState.answers[q.id]}
                    isGraded={isQuestionGraded(q, examState)}
                    isBookmarked={Boolean(examState.bookmarks[q.id])}
                    shuffleOptions={examState.shuffleOptions}
                    shuffleSeed={examState.shuffleSeed}
                    showWeekLabel={examState.activeWeek === 'ALL'}
                    onSelect={handleSelectAnswer}
                    onToggleBookmark={handleToggleBookmark}
                  />
                ))}
              </div>
            )}

            {/* Quiet end-of-week actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleRequestResetAll}
                className="text-xs font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
              >
                إعادة تعيين الأسابيع العشرة
              </button>

              <div className="flex items-center gap-2.5">
                {typeof examState.activeWeek === 'number' && examState.activeWeek < 10 && (
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectWeek((examState.activeWeek as number) + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-2 min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    التالي: الأسبوع {examState.activeWeek + 1}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleGradeWeek}
                  className="px-4 py-2 min-h-[40px] rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {examState.activeWeek === 'ALL'
                    ? 'تصحيح جميع الأسابيع'
                    : `تصحيح الأسبوع ${examState.activeWeek}`}
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Confirmation Modal */}
      <ConfirmModal
        open={confirmReq !== null}
        title={confirmReq?.title ?? ''}
        message={confirmReq?.message ?? ''}
        confirmLabel={confirmReq?.confirmLabel}
        onCancel={() => setConfirmReq(null)}
        onConfirm={() => confirmReq?.onConfirm()}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 start-5 z-40 max-w-sm rounded-lg border border-slate-700 dark:border-slate-700 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2.5 text-sm font-medium shadow-lg"
        >
          {toast}
        </div>
      )}

      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 end-5 z-40 inline-flex items-center justify-center w-11 h-11 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          aria-label="العودة إلى الأعلى"
          title="العودة إلى الأعلى"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
