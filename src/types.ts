export type OptionKey = 'A' | 'B' | 'C' | 'D';
export type TFKey = 'T' | 'F';
export type AnswerKey = OptionKey | TFKey;
export type QuestionPart = 'MCQ' | 'TF';
export type SourceType = 'TB' | 'WTB';

export interface Question {
  id: string;
  week: number;
  sourceType: SourceType;
  sourceLabel: string;
  part: QuestionPart;
  num: number;
  text: string;
  options?: Record<OptionKey, string>;
  correct: AnswerKey;
}

export type ActiveWeek = number | 'ALL';
export type TypeFilter = 'ALL' | 'TF' | 'MCQ' | 'WRONG' | 'UNANSWERED' | 'FLAGGED';
export type SourceFilter = 'ALL' | 'TB' | 'WTB';
export type AppView = 'study' | 'breakdown' | 'review';

export interface ExamState {
  activeWeek: ActiveWeek;
  typeFilter: TypeFilter;
  sourceFilter: SourceFilter;
  answers: Record<string, AnswerKey>;
  gradedWeeks: Record<number, boolean>;
  globalGraded: boolean;
  bookmarks: Record<string, boolean>;
  shuffleOptions: boolean;
  shuffleSeed: number;
  instantFeedback: boolean;
}

export interface StatsSummary {
  total: number;
  answered: number;
  unanswered: number;
  graded: number;
  correct: number;
  wrong: number;
  missed: number;
}
