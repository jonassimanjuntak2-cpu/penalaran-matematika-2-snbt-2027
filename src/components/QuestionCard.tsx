import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Lock,
  XCircle,
  Zap,
} from 'lucide-react';
import type { OptionKey, QuestionItem, SpeechLang } from '../types/cbt';
import { isAnswerCorrect } from '../utils/irt';
import type { NarratorStatus } from '../utils/speech';
import { EnergyBorder } from './EnergyBorder';
import { MathText } from './MathText';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuestionItem;
  mode: 'latihan' | 'tryout' | 'review';
  answer: string;
  tfSelection: Array<'B' | 'S' | ''>;
  flagged: boolean;
  onSelectAnswer: (value: string) => void;
  onSelectTF: (rowIndex: number, value: 'B' | 'S') => void;
  onToggleFlag: () => void;
  narratorActiveId: string | null;
  narratorStatus: NarratorStatus;
  narratorLang: SpeechLang;
  onNarratorPlay: (id: string, text: string) => void;
  onNarratorPause: () => void;
  onNarratorStop: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mode,
  answer,
  tfSelection,
  flagged,
  onSelectAnswer,
  onSelectTF,
  onToggleFlag,
  narratorActiveId,
  narratorStatus,
  narratorLang,
  onNarratorPlay,
  onNarratorPause,
  onNarratorStop,
}) => {
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [explanationTab, setExplanationTab] = useState<'formal' | 'kilat'>('formal');

  const isLocked = mode === 'tryout';
  const showGrading = mode === 'review' || (mode === 'latihan' && explanationOpen);
  const isCorrect = isAnswerCorrect(question, answer);

  const borderVariant = showGrading
    ? answer
      ? isCorrect
        ? 'correct'
        : 'wrong'
      : 'default'
    : 'default';

  const handleTFClick = (rowIdx: number, val: 'B' | 'S') => {
    onSelectTF(rowIdx, val);
    // Sync matching A-E option if all 3 rows selected
    const updated = [...(tfSelection.length === 3 ? tfSelection : ['', '', ''])];
    updated[rowIdx] = val;
    if (updated.every((v) => v === 'B' || v === 'S') && question.choices) {
      const code = updated.join('');
      const matched = question.choices.find((c) => c.label.toUpperCase() === code);
      if (matched) {
        onSelectAnswer(matched.key);
      }
    }
  };

  const handleChoiceSelect = (key: OptionKey, label: string) => {
    onSelectAnswer(key);
    // Reverse-sync table rows for true-false-table format
    if (question.format === 'true-false-table' && label.length === 3 && /^[BS]{3}$/i.test(label)) {
      label
        .toUpperCase()
        .split('')
        .forEach((ch, idx) => {
          onSelectTF(idx, ch as 'B' | 'S');
        });
    }
  };

  const questionSpeechFull = [
    question.speechPrompt,
    ...(question.statements ? question.statements.map((s, i) => `Pernyataan ${i + 1}: ${s.text}.`) : []),
  ].join(' ');

  return (
    <article id={`soal-${question.id}`} className="scroll-mt-24">
      <EnergyBorder variant={borderVariant} innerClassName="p-5 sm:p-6">
        {/* Question Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center justify-center min-w-[2.25rem] h-9 px-2.5 rounded-xl bg-blue-600 text-white font-display font-bold text-sm tabular-nums">
              {question.id}
            </span>
            <div className="inline-flex flex-wrap items-center gap-x-1.5 text-xs sm:text-[13px] text-slate-500 font-medium">
              <span className="text-slate-800 font-semibold">Soal {question.id}</span>
              <span aria-hidden="true">·</span>
              <span>{question.competency}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'tryout' && (
              <button
                type="button"
                onClick={onToggleFlag}
                aria-pressed={flagged}
                aria-label={`Tandai ragu-ragu soal ${question.id}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  flagged
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-amber-50 hover:border-amber-300'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flagged ? 'Ragu-Ragu' : 'Tandai Ragu'}</span>
              </button>
            )}

            <NarratorBar
              id={`q-${question.id}`}
              label="Soal"
              activeId={narratorActiveId}
              status={narratorStatus}
              lang={narratorLang}
              onPlay={() => onNarratorPlay(`q-${question.id}`, questionSpeechFull)}
              onPause={onNarratorPause}
              onStop={onNarratorStop}
              compact
            />
          </div>
        </div>

        {/* Question Prompt */}
        <div className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-800">
          <MathText text={question.prompt} />
        </div>

        {/* True-False Table (for Soal 1, 8, 10, 15) */}
        {question.format === 'true-false-table' && question.statements && (
          <div className="mt-4 rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="overflow-x-auto table-scroll">
              <table className="w-full min-w-[460px] text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold">
                    <th className="py-2.5 px-4 border-b border-slate-200">Pernyataan</th>
                    <th className="py-2.5 px-3 border-b border-slate-200 text-center w-24">Benar</th>
                    <th className="py-2.5 px-3 border-b border-slate-200 text-center w-24">Salah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {question.statements.map((st, idx) => {
                    const selected = tfSelection[idx] ?? '';
                    const isRowCorrect = showGrading && selected === st.answer;
                    return (
                      <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                        <td className="py-3 px-4 text-slate-800 leading-snug">
                          <MathText text={st.text} />
                          {showGrading && (
                            <span
                              className={`block mt-1 text-xs font-semibold ${
                                isRowCorrect ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              Kunci: {st.answer === 'B' ? 'Benar' : 'Salah'}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            disabled={mode === 'review'}
                            onClick={() => handleTFClick(idx, 'B')}
                            aria-label={`Pernyataan ${idx + 1} soal ${question.id}: Benar`}
                            aria-pressed={selected === 'B'}
                            className={`w-10 h-10 rounded-xl font-bold text-xs border transition-all ${
                              selected === 'B'
                                ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                : 'bg-white border-slate-300 text-slate-600 hover:border-blue-400 hover:bg-blue-50'
                            } ${mode === 'review' ? 'cursor-default' : ''}`}
                          >
                            B
                          </button>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            disabled={mode === 'review'}
                            onClick={() => handleTFClick(idx, 'S')}
                            aria-label={`Pernyataan ${idx + 1} soal ${question.id}: Salah`}
                            aria-pressed={selected === 'S'}
                            className={`w-10 h-10 rounded-xl font-bold text-xs border transition-all ${
                              selected === 'S'
                                ? 'bg-amber-500 border-amber-500 text-white shadow-xs'
                                : 'bg-white border-slate-300 text-slate-600 hover:border-amber-400 hover:bg-amber-50'
                            } ${mode === 'review' ? 'cursor-default' : ''}`}
                          >
                            S
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Numbered Statements (for Soal 3) */}
        {question.format === 'statements-choice' && question.numberedStatements && (
          <ol className="mt-4 space-y-2 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-[15px] text-slate-800">
            {question.numberedStatements.map((st, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-snug">
                <span className="shrink-0 font-mono font-bold text-blue-700 tabular-nums">({idx + 1})</span>
                <MathText text={st} />
              </li>
            ))}
          </ol>
        )}

        {/* Multiple-choice options */}
        {question.choices && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {question.choices.map((choice) => {
              const isSelected = answer === choice.key;
              const isKeyChoice = choice.key === question.correctAnswer;

              let btnClass =
                'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
              if (showGrading) {
                if (isKeyChoice) {
                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-400';
                } else if (isSelected && !isKeyChoice) {
                  btnClass = 'border-red-500 bg-red-50 text-red-900 ring-1 ring-red-400';
                }
              } else if (isSelected) {
                btnClass = 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-500';
              }

              return (
                <button
                  key={choice.key}
                  type="button"
                  disabled={mode === 'review'}
                  onClick={() => handleChoiceSelect(choice.key, choice.label)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${btnClass} ${
                    mode === 'review' ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg font-display font-bold text-xs ${
                      showGrading && isKeyChoice
                        ? 'bg-emerald-600 text-white'
                        : showGrading && isSelected && !isKeyChoice
                          ? 'bg-red-600 text-white'
                          : isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {choice.key}
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium tabular-nums">
                    <MathText text={choice.label} />
                  </span>
                  {showGrading && isKeyChoice && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 ml-auto shrink-0" />
                  )}
                  {showGrading && isSelected && !isKeyChoice && (
                    <XCircle className="w-4 h-4 text-red-600 ml-auto shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Short-answer numeric input (Soal 7 & 20) */}
        {question.format === 'short-answer' && (
          <div className="mt-4 max-w-sm">
            <label
              htmlFor={`input-q-${question.id}`}
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Jawaban Anda (bilangan cacah)
            </label>
            <div className="flex items-center gap-2">
              <input
                id={`input-q-${question.id}`}
                type="text"
                inputMode="numeric"
                disabled={mode === 'review'}
                value={answer}
                onChange={(e) => onSelectAnswer(e.target.value)}
                placeholder={question.placeholder ?? 'Masukkan angka'}
                className={`w-full px-4 py-2.5 rounded-xl border font-mono text-base tabular-nums focus:outline-none focus:ring-2 transition-colors ${
                  showGrading
                    ? isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 focus:ring-emerald-200'
                      : 'border-red-500 bg-red-50 text-red-900 focus:ring-red-200'
                    : 'border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {question.unit && (
                <span className="shrink-0 text-sm font-semibold text-slate-600 whitespace-nowrap">
                  {question.unit}
                </span>
              )}
            </div>
            {showGrading && (
              <p className="mt-2 text-sm font-semibold text-emerald-700">
                Kunci Jawaban: {question.correctAnswer} {question.unit ?? ''}
              </p>
            )}
          </div>
        )}

        {/* Status feedback when graded */}
        {showGrading && (
          <div
            className={`mt-4 flex items-center gap-2 text-sm font-semibold px-3.5 py-2.5 rounded-xl ${
              !answer
                ? 'bg-slate-100 text-slate-700'
                : isCorrect
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {!answer ? (
              <span>Belum dijawab · Kunci: {question.correctAnswer}</span>
            ) : isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Jawaban tepat!</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>Kurang tepat · Kunci yang benar: {question.correctAnswer}</span>
              </>
            )}
          </div>
        )}

        {/* Explanation Button / Locked state */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          {isLocked ? (
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100 px-3.5 py-2 rounded-xl">
              <Lock className="w-3.5 h-3.5" />
              <span>Pembahasan terkunci selama Try Out berlangsung</span>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setExplanationOpen((prev) => !prev)}
                aria-expanded={explanationOpen}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-blue-700 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>{explanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
                {explanationOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {explanationOpen && (
                <div className="mt-4 rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  {/* Tabs: Formal vs Kilat */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
                    <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70">
                      <button
                        type="button"
                        onClick={() => setExplanationTab('formal')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                          explanationTab === 'formal'
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Pembahasan Formal</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setExplanationTab('kilat')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                          explanationTab === 'kilat'
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Pembahasan Kilat</span>
                      </button>
                    </div>

                    <NarratorBar
                      id={`exp-${question.id}-${explanationTab}`}
                      label={explanationTab === 'formal' ? 'Narator Formal' : 'Narator Kilat'}
                      activeId={narratorActiveId}
                      status={narratorStatus}
                      lang={narratorLang}
                      onPlay={() =>
                        onNarratorPlay(
                          `exp-${question.id}-${explanationTab}`,
                          explanationTab === 'formal'
                            ? question.formalExplanation.speechText
                            : question.quickExplanation.speechText
                        )
                      }
                      onPause={onNarratorPause}
                      onStop={onNarratorStop}
                      compact
                    />
                  </div>

                  {/* Explanation Content with distinct harmonious backgrounds */}
                  <div
                    className={`p-4 sm:p-5 space-y-2.5 text-sm sm:text-[15px] leading-relaxed ${
                      explanationTab === 'formal'
                        ? 'bg-sky-50/70 text-slate-800'
                        : 'bg-amber-50/75 text-slate-800'
                    }`}
                  >
                    {(explanationTab === 'formal'
                      ? question.formalExplanation.steps
                      : question.quickExplanation.steps
                    ).map((step, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span
                          className={`shrink-0 mt-1 w-5 h-5 rounded-md inline-flex items-center justify-center text-[11px] font-bold ${
                            explanationTab === 'formal'
                              ? 'bg-sky-600/15 text-sky-800'
                              : 'bg-amber-500/20 text-amber-900'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <MathText text={step} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </EnergyBorder>
    </article>
  );
};
