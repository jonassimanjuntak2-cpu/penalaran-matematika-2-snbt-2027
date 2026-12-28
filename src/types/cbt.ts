export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type QuestionFormat =
  | 'multiple-choice'
  | 'true-false-table'
  | 'statements-choice'
  | 'short-answer';

export type AppMode = 'cover' | 'latihan' | 'tryout' | 'results';

export type SpeechLang = 'id-ID' | 'en-US';

export interface TrueFalseStatement {
  text: string;
  answer: 'B' | 'S';
}

export interface QuestionChoice {
  key: OptionKey;
  label: string;
}

export interface ExplanationBlock {
  steps: string[];
  speechText: string;
}

export interface IRTParams {
  /** Daya pembeda (discrimination parameter a) */
  a: number;
  /** Tingkat kesulitan (difficulty parameter b, range ~ -2.5 to +2.5) */
  b: number;
}

export interface QuestionItem {
  id: number;
  stimulusId: number;
  format: QuestionFormat;
  prompt: string;
  /** Optional introductory bilingual or English sentence/quote to demonstrate multilingual narrator */
  secondaryNote?: string;
  /** For true-false-table format */
  statements?: TrueFalseStatement[];
  /** For statements-choice format (1)-(4) */
  numberedStatements?: string[];
  /** For multiple-choice, true-false-table, and statements-choice */
  choices?: QuestionChoice[];
  /** For short-answer questions */
  unit?: string;
  placeholder?: string;
  /** Exact correct answer: 'A'|'B'|'C'|'D'|'E' or exact numeric string for short-answer */
  correctAnswer: string;
  formalExplanation: ExplanationBlock;
  quickExplanation: ExplanationBlock;
  speechPrompt: string;
  competency: string;
  irt: IRTParams;
}

export interface StimulusTableRow {
  item: string;
  price: string;
  storeA: string;
  storeB: string;
}

export interface StimulusGroup {
  id: number;
  code: string; // e.g., "TEKS 1"
  title: string;
  topic: string;
  visualType: 'discount-table' | 'travel-story' | 'lampshade-geometry' | 'soybean-charts' | 'oil-spill';
  paragraphs: string[];
  footerParagraphs?: string[];
  tableData?: {
    columns: [string, string, string, string];
    rows: StimulusTableRow[];
  };
  headerQuote: string;
  footerQuote: string;
  speechText: string;
  questionIds: number[];
}

export interface AnswerMap {
  [questionId: number]: string;
}

export interface TrueFalseSelections {
  [questionId: number]: Array<'B' | 'S' | ''>;
}

export interface PersistedState {
  latihanAnswers: AnswerMap;
  latihanTF: TrueFalseSelections;
  latihanSlideIndex: number;
  tryoutAnswers: AnswerMap;
  tryoutTF: TrueFalseSelections;
  tryoutFlags: number[];
  tryoutSlideIndex: number;
  tryoutRemainingSeconds: number;
  tryoutSubmitted: boolean;
  tryoutCompletedAt: string | null;
}

export interface TopicBreakdown {
  stimulusId: number;
  code: string;
  topic: string;
  correct: number;
  total: number;
  accuracy: number;
  status: 'Kuat' | 'Cukup' | 'Perlu Latihan';
}

export interface IRTResult {
  score: number; // 200 to 800
  theta: number; // estimated latent ability [-3.5, +3.5]
  standardError: number;
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  accuracy: number; // 0..100
  topicBreakdown: TopicBreakdown[];
  recommendation: string;
  tierLabel: string;
}
