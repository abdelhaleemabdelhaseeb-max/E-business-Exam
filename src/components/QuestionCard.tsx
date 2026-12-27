import { AlertCircle, Bookmark, CheckCircle2, XCircle } from 'lucide-react';
import type { AnswerKey, Question } from '../types';
import {
  formatCorrectAnswer,
  formatSourceLabel,
  getOrderedOptions,
} from '../utils/quiz';

interface QuestionCardProps {
  question: Question;
  displayIndex: number;
  selectedAnswer: AnswerKey | undefined;
  isGraded: boolean;
  isBookmarked: boolean;
  shuffleOptions: boolean;
  shuffleSeed: number;
  showWeekLabel: boolean;
  onSelect: (questionId: string, answer: AnswerKey) => void;
  onToggleBookmark: (questionId: string) => void;
}

export function QuestionCard({
  question,
  displayIndex,
  selectedAnswer,
  isGraded,
  isBookmarked,
  shuffleOptions,
  shuffleSeed,
  showWeekLabel,
  onSelect,
  onToggleBookmark,
}: QuestionCardProps) {
  const isCorrect = isGraded && selectedAnswer === question.correct;
  const isWrong = isGraded && selectedAnswer !== undefined && selectedAnswer !== question.correct;
  const isMissed = isGraded && selectedAnswer === undefined;

  let containerClass =
    'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';
  if (isCorrect) {
    containerClass =
      'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20';
  } else if (isWrong || isMissed) {
    containerClass =
      'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20';
  }

  const orderedMcqOptions =
    question.part === 'MCQ'
      ? getOrderedOptions(question, shuffleOptions, shuffleSeed)
      : [];

  const tfChoices: { value: 'T' | 'F'; label: string }[] = [
    { value: 'T', label: 'True' },
    { value: 'F', label: 'False' },
  ];

  return (
    <article
      className={`rounded-xl border p-5 sm:p-6 transition-colors ${containerClass}`}
    >
      {/* Top quiet unboxed metadata row (Arabic RTL UI) */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium tabular-nums text-slate-700 dark:text-slate-300">
            سؤال {displayIndex}
          </span>
          {showWeekLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">الأسبوع {question.week}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{formatSourceLabel(question)}</span>
          <span aria-hidden="true">·</span>
          <span>{question.part === 'TF' ? 'صواب / خطأ' : 'اختيار من متعدد'}</span>
          {isCorrect && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                إجابة صحيحة
              </span>
            </>
          )}
          {isWrong && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-rose-700 dark:text-rose-400">
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                إجابة خاطئة
              </span>
            </>
          )}
          {isMissed && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-rose-700 dark:text-rose-400">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                لم يُجب
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(question.id)}
          className={`p-2 -m-2 rounded-lg transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
            isBookmarked
              ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50'
              : 'text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
          aria-pressed={isBookmarked}
          aria-label={isBookmarked ? 'إزالة العلامة المرجعية' : 'تعليم السؤال للمراجعة'}
          title={isBookmarked ? 'إزالة العلامة' : 'تعليم للمراجعة'}
        >
          <Bookmark
            className="w-4 h-4"
            fill={isBookmarked ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Question text (strictly English LTR) */}
      <p
        dir="ltr"
        lang="en"
        className="font-english mt-3 text-left text-[15px] sm:text-base leading-relaxed font-medium text-slate-900 dark:text-slate-100"
      >
        {question.text}
      </p>

      {/* Answer choices (strictly English LTR) */}
      {question.part === 'TF' ? (
        <div
          dir="ltr"
          lang="en"
          className="font-english mt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5"
          role="radiogroup"
          aria-label={`خيارات الإجابة للسؤال ${displayIndex}`}
        >
          {tfChoices.map((choice) => {
            const isSelected = selectedAnswer === choice.value;
            const isAnswerKey = question.correct === choice.value;

            let optionClass =
              'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800';

            if (isGraded) {
              if (isAnswerKey) {
                optionClass =
                  'border-emerald-500 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
              } else if (isSelected && !isAnswerKey) {
                optionClass =
                  'border-rose-500 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 font-semibold';
              } else {
                optionClass =
                  'border-slate-200/70 dark:border-slate-800 bg-transparent text-slate-500 dark:text-slate-400';
              }
            } else if (isSelected) {
              optionClass =
                'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 font-semibold';
            }

            return (
              <button
                key={choice.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(question.id, choice.value)}
                className={`min-h-[42px] px-5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-center gap-2 sm:min-w-[132px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${optionClass}`}
              >
                <span>{choice.label}</span>
                {isGraded && isAnswerKey && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {isGraded && isSelected && !isAnswerKey && (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div
          dir="ltr"
          lang="en"
          className="font-english mt-4 grid grid-cols-1 gap-2"
          role="radiogroup"
          aria-label={`خيارات الإجابة للسؤال ${displayIndex}`}
        >
          {orderedMcqOptions.map((opt) => {
            const isSelected = selectedAnswer === opt.originalKey;
            const isAnswerKey = question.correct === opt.originalKey;

            let optionClass =
              'border-slate-200 dark:border-slate-700/90 bg-slate-50/60 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-100/80 dark:hover:bg-slate-800';

            let letterClass =
              'text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';

            if (isGraded) {
              if (isAnswerKey) {
                optionClass =
                  'border-emerald-500 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                letterClass =
                  'text-emerald-800 dark:text-emerald-200 border-emerald-400 dark:border-emerald-600 bg-emerald-100 dark:bg-emerald-900/60';
              } else if (isSelected && !isAnswerKey) {
                optionClass =
                  'border-rose-500 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                letterClass =
                  'text-rose-800 dark:text-rose-200 border-rose-400 dark:border-rose-600 bg-rose-100 dark:bg-rose-900/60';
              } else {
                optionClass =
                  'border-slate-200/70 dark:border-slate-800 bg-transparent text-slate-500 dark:text-slate-400';
              }
            } else if (isSelected) {
              optionClass =
                'border-sky-600 dark:border-sky-400 bg-sky-50 dark:bg-sky-950/45 text-sky-950 dark:text-sky-100';
              letterClass =
                'text-white border-sky-600 dark:border-sky-500 bg-sky-600 dark:bg-sky-500';
            }

            return (
              <button
                key={opt.originalKey}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(question.id, opt.originalKey)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-left text-sm leading-snug transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${optionClass}`}
              >
                <span
                  className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md border text-xs font-mono font-medium shrink-0 ${letterClass}`}
                >
                  {opt.displayLetter}
                </span>
                <span className="flex-1 pt-0.5">{opt.text}</span>
                {isGraded && isAnswerKey && (
                  <CheckCircle2 className="mt-0.5 w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {isGraded && isSelected && !isAnswerKey && (
                  <XCircle className="mt-0.5 w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Explicit answer reveal when wrong or missed */}
      {isGraded && (isWrong || isMissed) && (
        <p className="mt-3.5 pt-3 border-t border-rose-200/80 dark:border-rose-900/60 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            الإجابة الصحيحة:{' '}
          </span>
          <span dir="ltr" lang="en" className="font-english text-left inline-block">
            {formatCorrectAnswer(question, shuffleOptions, shuffleSeed)}
          </span>
        </p>
      )}
    </article>
  );
}
