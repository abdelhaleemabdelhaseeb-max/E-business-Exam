import type { AnswerKey, ExamState, OptionKey, Question, StatsSummary } from '../types';

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function isQuestionGraded(q: Question, state: ExamState): boolean {
  if (state.globalGraded || state.gradedWeeks[q.week]) {
    return true;
  }
  if (state.instantFeedback && state.answers[q.id] !== undefined) {
    return true;
  }
  return false;
}

export function getStats(list: Question[], state: ExamState): StatsSummary {
  let answered = 0;
  let graded = 0;
  let correct = 0;
  let wrong = 0;
  let missed = 0;

  for (const q of list) {
    const userAns = state.answers[q.id];
    const hasAns = userAns !== undefined;
    if (hasAns) answered++;

    const isGraded = isQuestionGraded(q, state);
    if (isGraded) {
      graded++;
      if (!hasAns) {
        missed++;
      } else if (userAns === q.correct) {
        correct++;
      } else {
        wrong++;
      }
    }
  }

  return {
    total: list.length,
    answered,
    unanswered: list.length - answered,
    graded,
    correct,
    wrong,
    missed,
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface DisplayOption {
  originalKey: OptionKey;
  displayLetter: OptionKey;
  text: string;
}

export function getOrderedOptions(
  q: Question,
  shuffle: boolean,
  shuffleSeed: number
): DisplayOption[] {
  if (!q.options) return [];
  const keys = [...OPTION_KEYS];

  if (shuffle) {
    const rng = mulberry32(hashString(`${q.id}:${shuffleSeed}`));
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
  }

  return keys.map((origKey, idx) => ({
    originalKey: origKey,
    displayLetter: OPTION_KEYS[idx],
    text: q.options![origKey],
  }));
}

export function formatCorrectAnswer(
  q: Question,
  shuffle: boolean,
  shuffleSeed: number
): string {
  if (q.part === 'TF') {
    return q.correct === 'T' ? 'True' : 'False';
  }
  const ordered = getOrderedOptions(q, shuffle, shuffleSeed);
  const match = ordered.find((o) => o.originalKey === q.correct);
  if (!match) return String(q.correct);
  return `${match.displayLetter}. ${match.text}`;
}

export function getWeekHasTestBank(week: number): boolean {
  return week >= 1 && week <= 5;
}

export function formatSourceLabel(q: Question): string {
  if (q.sourceType === 'TB') {
    return `بنك الاختبار ${q.week}`;
  }
  return `بنك أسئلة الأسبوع ${q.week}`;
}

export function getAnswerLabel(ans: AnswerKey | undefined): string {
  if (!ans) return 'غير مُجاب';
  if (ans === 'T') return 'True';
  if (ans === 'F') return 'False';
  return ans;
}
