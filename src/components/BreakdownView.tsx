import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { QUESTIONS, WEEK_NUMBERS, WEEK_TITLES } from '../data/questions';
import type { ExamState } from '../types';
import { getStats } from '../utils/quiz';

interface BreakdownViewProps {
  state: ExamState;
  onSelectWeek: (week: number) => void;
  onGradeAll: () => void;
}

export function BreakdownView({
  state,
  onSelectWeek,
  onGradeAll,
}: BreakdownViewProps) {
  const globalStats = getStats(QUESTIONS, state);
  const answeredPct =
    globalStats.total > 0
      ? Math.round((globalStats.answered / globalStats.total) * 100)
      : 0;
  const accuracyPct =
    globalStats.graded > 0
      ? ((globalStats.correct / globalStats.graded) * 100).toFixed(1)
      : null;

  return (
    <section className="space-y-8">
      {/* Header & summary strip */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            تفصيل المقرر
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            تقدمك ودقة إجاباتك عبر جميع الفصول العشرة و350 سؤالاً اختبارياً.
          </p>
        </div>
        {!state.globalGraded && (
          <button
            type="button"
            onClick={onGradeAll}
            className="self-start sm:self-auto px-4 py-2 min-h-[40px] rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            تصحيح الأسابيع العشرة
          </button>
        )}
      </div>

      {/* Key metrics row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            تمت الإجابة
          </p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            <span dir="ltr" className="inline-block">
              {globalStats.answered}
              <span className="text-base font-normal text-slate-400 dark:text-slate-500">
                {' '}
                / {globalStats.total}
              </span>
            </span>
          </p>
          <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {answeredPct}% مكتمل
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            دقة الإجابات المُصححة
          </p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            <span dir="ltr" className="inline-block">
              {accuracyPct !== null ? `${accuracyPct}%` : '—'}
            </span>
          </p>
          <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {globalStats.graded} سؤال مُصحح
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            إجابات صحيحة
          </p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
            {globalStats.correct}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            مطابقة لمفتاح الإجابة
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            خاطئة / متروكة
          </p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-rose-700 dark:text-rose-400">
            {globalStats.wrong + globalStats.missed}
          </p>
          <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {globalStats.wrong} خاطئة · {globalStats.missed} متروكة
          </p>
        </div>
      </div>

      {/* 10-Week grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WEEK_NUMBERS.map((week) => {
          const weekQs = QUESTIONS.filter((q) => q.week === week);
          const ws = getStats(weekQs, state);
          const progressPct = Math.round((ws.answered / ws.total) * 100);
          const isWeekGraded = Boolean(state.globalGraded || state.gradedWeeks[week]);
          const scorePct =
            ws.graded > 0 ? Math.round((ws.correct / ws.graded) * 100) : null;

          return (
            <button
              key={week}
              type="button"
              onClick={() => onSelectWeek(week)}
              className="group text-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-500 p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium tabular-nums">
                      الأسبوع {week}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{ws.total} سؤال</span>
                    {isWeekGraded && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          تم التصحيح
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {WEEK_TITLES[week]}
                  </h3>
                </div>
                <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 group-hover:-translate-x-0.5 transition-transform shrink-0 mt-1" />
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isWeekGraded
                      ? scorePct !== null && scorePct >= 70
                        ? 'bg-emerald-500'
                        : 'bg-rose-500'
                      : 'bg-sky-600 dark:bg-sky-400'
                  }`}
                  style={{ width: `${isWeekGraded && scorePct !== null ? scorePct : progressPct}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs tabular-nums text-slate-500 dark:text-slate-400">
                <span>
                  <span dir="ltr" className="font-mono inline-block">
                    {ws.answered} / {ws.total}
                  </span>{' '}
                  مُجاب
                </span>
                {scorePct !== null ? (
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    النتيجة:{' '}
                    <span dir="ltr" className="font-mono inline-block">
                      {ws.correct} / {ws.graded} ({scorePct}%)
                    </span>
                  </span>
                ) : (
                  <span dir="ltr" className="font-mono inline-block">
                    {progressPct}%
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
