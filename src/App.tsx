import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Trophy,
} from 'lucide-react';
import { QUESTIONS, STIMULI } from './data/questions';
import type { AppMode, PersistedState, SpeechLang } from './types/cbt';
import { calculateIRTResult, isAnswerCorrect } from './utils/irt';
import {
  type NarratorStatus,
  pauseNarration,
  resumeNarration,
  stopNarration,
  speakMultilingual,
} from './utils/speech';
import {
  clearPersistedState,
  createInitialPersistedState,
  loadPersistedState,
  savePersistedState,
  TRYOUT_DURATION_SECONDS,
} from './utils/storage';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverScreen } from './components/CoverScreen';
import { EnergyBorder } from './components/EnergyBorder';
import { MathText } from './components/MathText';
import { NarratorBar } from './components/NarratorBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';
import { StimulusVisuals } from './components/StimulusVisuals';

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadPersistedState());
  const [mode, setMode] = useState<AppMode>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'latihan';
    }
    return 'cover';
  });
  const [reviewingTryout, setReviewingTryout] = useState(false);

  // Modals
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  // Fullscreen state & fallback feedback
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Narrator state
  const [narratorActiveId, setNarratorActiveId] = useState<string | null>(null);
  const [narratorStatus, setNarratorStatus] = useState<NarratorStatus>('idle');
  const [narratorLang, setNarratorLang] = useState<SpeechLang>('id-ID');

  const noticeTimerRef = useRef<number | null>(null);

  const showNotice = useCallback((msg: string) => {
    setNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(null), 4000);
  }, []);

  // Auto-save to localStorage whenever persisted state changes
  useEffect(() => {
    savePersistedState(persisted);
  }, [persisted]);

  // Listen for Fullscreen API changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Stop speech when leaving slide or mode
  const handleNarratorStop = useCallback(() => {
    stopNarration();
    setNarratorActiveId(null);
    setNarratorStatus('idle');
  }, []);

  useEffect(() => {
    return () => {
      stopNarration();
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // Countdown timer for active Try Out mode
  useEffect(() => {
    if (mode !== 'tryout' || persisted.tryoutSubmitted) return;
    const interval = window.setInterval(() => {
      setPersisted((prev) => {
        if (prev.tryoutSubmitted) return prev;
        if (prev.tryoutRemainingSeconds <= 1) {
          return {
            ...prev,
            tryoutRemainingSeconds: 0,
            tryoutSubmitted: true,
            tryoutCompletedAt: new Date().toISOString(),
          };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [mode, persisted.tryoutSubmitted]);

  // Automatically navigate to Results if timer hits zero during Try Out
  useEffect(() => {
    if (mode === 'tryout' && persisted.tryoutSubmitted && !reviewingTryout) {
      handleNarratorStop();
      setMode('results');
    }
  }, [mode, persisted.tryoutSubmitted, reviewingTryout, handleNarratorStop]);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        } else {
          showNotice('Browser ini tidak mendukung mode layar penuh otomatis.');
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      showNotice('Mode layar penuh diblokir oleh pengaturan browser atau iframe.');
    }
  };

  const handleNarratorPlay = useCallback(
    (id: string, text: string) => {
      if (narratorActiveId === id && narratorStatus === 'paused') {
        resumeNarration();
        setNarratorStatus('playing');
        return;
      }
      setNarratorActiveId(id);
      setNarratorStatus('playing');
      speakMultilingual(
        text,
        narratorLang,
        () => {
          setNarratorActiveId(null);
          setNarratorStatus('idle');
        },
        (err) => showNotice(err)
      );
    },
    [narratorActiveId, narratorStatus, narratorLang, showNotice]
  );

  const handleNarratorPause = useCallback(() => {
    pauseNarration();
    setNarratorStatus('paused');
  }, []);

  const activeSlideIndex =
    mode === 'latihan' ? persisted.latihanSlideIndex : persisted.tryoutSlideIndex;
  const clampedSlideIndex = Math.max(0, Math.min(STIMULI.length - 1, activeSlideIndex));
  const currentStimulus = STIMULI[clampedSlideIndex];
  const currentQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.stimulusId === currentStimulus.id),
    [currentStimulus.id]
  );

  const isTryoutReview = mode === 'tryout' && reviewingTryout;
  const currentAnswers =
    mode === 'latihan' ? persisted.latihanAnswers : persisted.tryoutAnswers;
  const currentTF = mode === 'latihan' ? persisted.latihanTF : persisted.tryoutTF;

  const answeredCount = useMemo(
    () =>
      QUESTIONS.filter((q) => Boolean(currentAnswers[q.id] && currentAnswers[q.id].trim().length > 0))
        .length,
    [currentAnswers]
  );

  const latihanAnsweredCount = useMemo(
    () =>
      QUESTIONS.filter((q) =>
        Boolean(persisted.latihanAnswers[q.id] && persisted.latihanAnswers[q.id].trim().length > 0)
      ).length,
    [persisted.latihanAnswers]
  );

  const tryoutResult = useMemo(
    () => calculateIRTResult(QUESTIONS, STIMULI, persisted.tryoutAnswers),
    [persisted.tryoutAnswers]
  );

  const setSlide = (idx: number) => {
    handleNarratorStop();
    const safeIdx = Math.max(0, Math.min(STIMULI.length - 1, idx));
    setPersisted((prev) =>
      mode === 'latihan'
        ? { ...prev, latihanSlideIndex: safeIdx }
        : { ...prev, tryoutSlideIndex: safeIdx }
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToQuestion = (questionId: number) => {
    const targetQ = QUESTIONS.find((q) => q.id === questionId);
    if (!targetQ) return;
    const targetSlideIdx = STIMULI.findIndex((s) => s.id === targetQ.stimulusId);
    if (targetSlideIdx !== -1 && targetSlideIdx !== clampedSlideIndex) {
      handleNarratorStop();
      setPersisted((prev) =>
        mode === 'latihan'
          ? { ...prev, latihanSlideIndex: targetSlideIdx }
          : { ...prev, tryoutSlideIndex: targetSlideIdx }
      );
      window.setTimeout(() => {
        document.getElementById(`soal-${questionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(`soal-${questionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectAnswer = (questionId: number, value: string) => {
    if (isTryoutReview) return;
    setPersisted((prev) =>
      mode === 'latihan'
        ? { ...prev, latihanAnswers: { ...prev.latihanAnswers, [questionId]: value } }
        : { ...prev, tryoutAnswers: { ...prev.tryoutAnswers, [questionId]: value } }
    );
  };

  const handleSelectTF = (questionId: number, rowIdx: number, val: 'B' | 'S') => {
    if (isTryoutReview) return;
    setPersisted((prev) => {
      const targetMap = mode === 'latihan' ? prev.latihanTF : prev.tryoutTF;
      const existing = targetMap[questionId] ?? ['', '', ''];
      const updated = [...existing];
      updated[rowIdx] = val;
      return mode === 'latihan'
        ? { ...prev, latihanTF: { ...prev.latihanTF, [questionId]: updated } }
        : { ...prev, tryoutTF: { ...prev.tryoutTF, [questionId]: updated } };
    });
  };

  const handleToggleFlag = (questionId: number) => {
    setPersisted((prev) => {
      const exists = prev.tryoutFlags.includes(questionId);
      return {
        ...prev,
        tryoutFlags: exists
          ? prev.tryoutFlags.filter((id) => id !== questionId)
          : [...prev.tryoutFlags, questionId],
      };
    });
  };

  const handleStartLatihan = () => {
    handleNarratorStop();
    setReviewingTryout(false);
    setMode('latihan');
    window.scrollTo({ top: 0 });
  };

  const handleStartTryout = () => {
    handleNarratorStop();
    setReviewingTryout(false);
    if (persisted.tryoutSubmitted) {
      // Fresh retake
      setPersisted((prev) => ({
        ...prev,
        tryoutAnswers: {},
        tryoutTF: {},
        tryoutFlags: [],
        tryoutSlideIndex: 0,
        tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
        tryoutSubmitted: false,
        tryoutCompletedAt: null,
      }));
    }
    setMode('tryout');
    window.scrollTo({ top: 0 });
  };

  const handleRetakeTryout = () => {
    handleNarratorStop();
    setReviewingTryout(false);
    setPersisted((prev) => ({
      ...prev,
      tryoutAnswers: {},
      tryoutTF: {},
      tryoutFlags: [],
      tryoutSlideIndex: 0,
      tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
      tryoutSubmitted: false,
      tryoutCompletedAt: null,
    }));
    setMode('tryout');
    window.scrollTo({ top: 0 });
  };

  const handleSubmitTryout = () => {
    setSubmitModalOpen(false);
    handleNarratorStop();
    setPersisted((prev) => ({
      ...prev,
      tryoutSubmitted: true,
      tryoutCompletedAt: new Date().toISOString(),
    }));
    setReviewingTryout(false);
    setMode('results');
    window.scrollTo({ top: 0 });
  };

  const handleConfirmReset = () => {
    handleNarratorStop();
    clearPersistedState();
    setPersisted(createInitialPersistedState());
    setResetModalOpen(false);
    setReviewingTryout(false);
    setMode('cover');
    showNotice('Seluruh progres berhasil direset.');
  };

  const tryoutHasProgress =
    Object.keys(persisted.tryoutAnswers).length > 0 ||
    persisted.tryoutRemainingSeconds < TRYOUT_DURATION_SECONDS ||
    persisted.tryoutSubmitted;

  // Render Cover
  if (mode === 'cover') {
    return (
      <>
        <CoverScreen
          latihanAnsweredCount={latihanAnsweredCount}
          totalQuestions={QUESTIONS.length}
          tryoutHasProgress={tryoutHasProgress}
          tryoutSubmitted={persisted.tryoutSubmitted}
          isFullscreen={isFullscreen}
          onStartLatihan={handleStartLatihan}
          onStartTryout={handleStartTryout}
          onViewResults={() => setMode('results')}
          onToggleFullscreen={handleToggleFullscreen}
          onOpenReset={() => setResetModalOpen(true)}
        />
        <ConfirmModal
          open={resetModalOpen}
          title="Reset Seluruh Progres?"
          description="Semua jawaban Mode Latihan, riwayat Try Out, penanda ragu-ragu, dan timer akan dihapus dari penyimpanan lokal browser ini."
          confirmLabel="Ya, Reset Progres"
          danger
          onConfirm={handleConfirmReset}
          onCancel={() => setResetModalOpen(false)}
        />
        {notice && (
          <div
            role="status"
            className="fixed bottom-4 right-4 z-50 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 shadow-lg"
          >
            {notice}
          </div>
        )}
      </>
    );
  }

  // Render Results
  if (mode === 'results') {
    return (
      <>
        <ResultsScreen
          result={tryoutResult}
          onReviewExplanations={() => {
            setReviewingTryout(true);
            setPersisted((prev) => ({ ...prev, tryoutSlideIndex: 0 }));
            setMode('tryout');
            window.scrollTo({ top: 0 });
          }}
          onRetakeTryout={handleRetakeTryout}
          onBackHome={() => {
            handleNarratorStop();
            setMode('cover');
          }}
        />
        {notice && (
          <div
            role="status"
            className="fixed bottom-4 right-4 z-50 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 shadow-lg"
          >
            {notice}
          </div>
        )}
      </>
    );
  }

  const isLowTime = mode === 'tryout' && !isTryoutReview && persisted.tryoutRemainingSeconds <= 300;
  const progressPct = Math.round((answeredCount / QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Motivational Quote + Compact Utility Controls */}
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
          {/* Motivational quote line */}
          <div className="hidden sm:block text-xs text-slate-500 font-medium pb-1.5 border-b border-slate-100 truncate">
            {currentStimulus.headerQuote}
          </div>

          <div className="pt-1 sm:pt-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  handleNarratorStop();
                  setMode('cover');
                }}
                aria-label="Kembali ke beranda"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Cover</span>
              </button>

              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base text-slate-900 truncate">
                  {mode === 'latihan'
                    ? 'Mode Latihan'
                    : isTryoutReview
                      ? 'Review Pembahasan Try Out'
                      : 'Mode Try Out SNBT 2027'}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-500 truncate">
                  {currentStimulus.code} · {currentStimulus.title} · {answeredCount}/{QUESTIONS.length} terjawab
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {mode === 'tryout' && !isTryoutReview && (
                <div
                  aria-label={`Sisa waktu ${formatTimer(persisted.tryoutRemainingSeconds)}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-bold tabular-nums border ${
                    isLowTime
                      ? 'bg-red-50 border-red-300 text-red-700'
                      : 'bg-blue-50 border-blue-200 text-blue-700'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{formatTimer(persisted.tryoutRemainingSeconds)}</span>
                </div>
              )}

              {isTryoutReview && (
                <button
                  type="button"
                  onClick={() => setMode('results')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Skor IRT</span>
                </button>
              )}

              {mode === 'tryout' && !isTryoutReview && (
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition-colors whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>SELESAI</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setResetModalOpen(true)}
                aria-label="Reset progres"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:text-red-600 hover:border-red-200 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Reset Progres</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7">
        {/* Mobile motivational quote */}
        <p className="sm:hidden text-xs text-slate-600 italic mb-4 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5">
          {currentStimulus.headerQuote}
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Primary Column: Stimulus + All Linked Questions */}
          <div className="xl:col-span-9 space-y-6">
            {/* Stimulus Slide Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200">
              {STIMULI.map((st, idx) => {
                const isActive = idx === clampedSlideIndex;
                const groupAnswered = st.questionIds.filter((qid) =>
                  Boolean(currentAnswers[qid] && currentAnswers[qid].trim().length > 0)
                ).length;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSlide(idx)}
                    className={`flex-1 min-w-[96px] px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>{st.code}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {groupAnswered}/{st.questionIds.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* STIMULUS CARD (Kept intact with all linked questions on same slide) */}
            <section aria-labelledby={`stimulus-heading-${currentStimulus.id}`}>
              <EnergyBorder variant="stimulus" innerClassName="p-5 sm:p-6 bg-white">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="text-xs font-mono font-bold text-blue-700">
                      {currentStimulus.code} · Soal {currentStimulus.questionIds[0]}–
                      {currentStimulus.questionIds[currentStimulus.questionIds.length - 1]}
                    </div>
                    <h2
                      id={`stimulus-heading-${currentStimulus.id}`}
                      className="mt-1 font-display font-bold text-xl sm:text-2xl text-slate-950"
                    >
                      {currentStimulus.title}
                    </h2>
                    <div className="mt-0.5 text-xs sm:text-sm text-slate-500">
                      {currentStimulus.topic}
                    </div>
                  </div>

                  <NarratorBar
                    id={`stim-${currentStimulus.id}`}
                    label="Narator Stimulus"
                    activeId={narratorActiveId}
                    status={narratorStatus}
                    lang={narratorLang}
                    onLangChange={setNarratorLang}
                    showLangSwitch
                    onPlay={() =>
                      handleNarratorPlay(`stim-${currentStimulus.id}`, currentStimulus.speechText)
                    }
                    onPause={handleNarratorPause}
                    onStop={handleNarratorStop}
                  />
                </div>

                {/* Stimulus Text Paragraphs */}
                <div className="mt-4 space-y-3 text-[15px] sm:text-base leading-relaxed text-slate-800">
                  {currentStimulus.paragraphs.map((p, idx) => (
                    <p key={idx}>
                      <MathText text={p} />
                    </p>
                  ))}
                </div>

                {/* Faithful Visual Stimulus (Table / Lampshade SVG / Pie+Flowchart / Oil Spill Schematic) */}
                <StimulusVisuals stimulus={currentStimulus} />

                {/* Optional footer paragraphs after diagram/chart */}
                {currentStimulus.footerParagraphs && (
                  <div className="mt-4 space-y-3 text-[15px] sm:text-base leading-relaxed text-slate-800">
                    {currentStimulus.footerParagraphs.map((p, idx) => (
                      <p key={idx}>
                        <MathText text={p} />
                      </p>
                    ))}
                  </div>
                )}
              </EnergyBorder>
            </section>

            {/* All Questions Linked to This Stimulus */}
            <div className="space-y-6">
              {currentQuestions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  mode={isTryoutReview ? 'review' : mode}
                  answer={currentAnswers[q.id] ?? ''}
                  tfSelection={currentTF[q.id] ?? ['', '', '']}
                  flagged={persisted.tryoutFlags.includes(q.id)}
                  onSelectAnswer={(val) => handleSelectAnswer(q.id, val)}
                  onSelectTF={(rowIdx, val) => handleSelectTF(q.id, rowIdx, val)}
                  onToggleFlag={() => handleToggleFlag(q.id)}
                  narratorActiveId={narratorActiveId}
                  narratorStatus={narratorStatus}
                  narratorLang={narratorLang}
                  onNarratorPlay={handleNarratorPlay}
                  onNarratorPause={handleNarratorPause}
                  onNarratorStop={handleNarratorStop}
                />
              ))}
            </div>

            {/* Slide Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={clampedSlideIndex === 0}
                onClick={() => setSlide(clampedSlideIndex - 1)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border transition-colors ${
                  clampedSlideIndex === 0
                    ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Stimulus Sebelumnya</span>
              </button>

              {clampedSlideIndex < STIMULI.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setSlide(clampedSlideIndex + 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  <span>Stimulus Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : mode === 'tryout' && !isTryoutReview ? (
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>SELESAI &amp; KUMPULKAN</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => (isTryoutReview ? setMode('results') : setMode('cover'))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isTryoutReview ? 'Kembali ke Skor IRT' : 'Selesai Latihan'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar: Question Number Navigator & Progress */}
          <aside className="xl:col-span-3 xl:sticky xl:top-28 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-sm text-slate-900">Navigasi Nomor Soal</h3>
                <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {progressPct}%
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden mb-4">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="grid grid-cols-5 gap-2">
                {QUESTIONS.map((q) => {
                  const hasAns = Boolean(currentAnswers[q.id] && currentAnswers[q.id].trim().length > 0);
                  const isFlagged = mode === 'tryout' && !isTryoutReview && persisted.tryoutFlags.includes(q.id);
                  const isRight = isTryoutReview && isAnswerCorrect(q, currentAnswers[q.id]);
                  const isInCurrentSlide = q.stimulusId === currentStimulus.id;

                  let tileClass = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400';
                  if (isTryoutReview) {
                    tileClass = hasAns
                      ? isRight
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : 'border-red-500 bg-red-600 text-white'
                      : 'border-slate-200 bg-slate-100 text-slate-500';
                  } else if (isFlagged) {
                    tileClass = 'border-amber-500 bg-amber-500 text-white';
                  } else if (hasAns) {
                    tileClass = 'border-blue-600 bg-blue-600 text-white';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => jumpToQuestion(q.id)}
                      aria-label={`Lompat ke soal ${q.id}`}
                      className={`h-10 rounded-xl border font-mono text-xs font-bold tabular-nums transition-all ${tileClass} ${
                        isInCurrentSlide ? 'ring-2 ring-offset-1 ring-blue-300' : ''
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>

              {/* Compact Legend */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-slate-600">
                {isTryoutReview ? (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" /> Benar
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-red-600" /> Salah
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-slate-200" /> Kosong
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" /> Dijawab
                    </span>
                    {mode === 'tryout' && (
                      <span className="inline-flex items-center gap-1">
                        <Flag className="w-2.5 h-2.5 text-amber-500 fill-amber-500" /> Ragu-ragu
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-sm bg-slate-200" /> Belum
                    </span>
                  </>
                )}
              </div>

              {/* Mobile-visible Reset button inside sidebar */}
              <button
                type="button"
                onClick={() => setResetModalOpen(true)}
                className="sm:hidden mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-red-600 hover:border-red-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progres</span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Motivational Footer */}
      <footer className="w-full bg-white border-t border-slate-200 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-slate-600 font-medium">{currentStimulus.footerQuote}</p>
          <span className="text-xs text-slate-400 whitespace-nowrap">
            {currentStimulus.code} dari {STIMULI.length} · SNBT 2027
          </span>
        </div>
      </footer>

      {/* Modals */}
      <ConfirmModal
        open={submitModalOpen}
        title="Kumpulkan Jawaban Try Out?"
        description={`Kamu sudah menjawab ${answeredCount} dari ${QUESTIONS.length} soal${
          persisted.tryoutFlags.length > 0 ? ` dengan ${persisted.tryoutFlags.length} soal ditandai ragu-ragu` : ''
        }. Setelah dikumpulkan, pembahasan lengkap dan estimasi skor IRT 200–800 akan langsung ditampilkan.`}
        confirmLabel="Ya, Kumpulkan"
        onConfirm={handleSubmitTryout}
        onCancel={() => setSubmitModalOpen(false)}
      />

      <ConfirmModal
        open={resetModalOpen}
        title="Reset Seluruh Progres?"
        description="Tindakan ini akan menghapus seluruh jawaban Mode Latihan, riwayat Try Out, penanda ragu-ragu, dan mengembalikan aplikasi ke kondisi awal."
        confirmLabel="Ya, Reset Progres"
        danger
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />

      {notice && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 shadow-lg"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
