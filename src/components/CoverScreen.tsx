import React from 'react';
import { BookOpen, Clock, Maximize2, Minimize2, Play, RotateCcw, Trophy } from 'lucide-react';
import { COVER_QUOTES } from '../data/questions';

interface CoverScreenProps {
  latihanAnsweredCount: number;
  totalQuestions: number;
  tryoutHasProgress: boolean;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  onStartLatihan: () => void;
  onStartTryout: () => void;
  onViewResults: () => void;
  onToggleFullscreen: () => void;
  onOpenReset: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  latihanAnsweredCount,
  totalQuestions,
  tryoutHasProgress,
  tryoutSubmitted,
  isFullscreen,
  onStartLatihan,
  onStartTryout,
  onViewResults,
  onToggleFullscreen,
  onOpenReset,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Motivational Header */}
      <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-snug truncate">
            {COVER_QUOTES.header}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero */}
      <main className="flex-1 relative overflow-hidden">
        {/* Clean geometric electric-blue accent field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-gradient-to-b from-blue-50/90 via-sky-50/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6rem] w-96 h-96 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7">
              <div className="text-sm font-semibold text-blue-700 tracking-tight mb-3">
                Persiapan CBT · SNBT 2027 · Penalaran Matematika
              </div>

              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.08] tracking-tight text-slate-950 text-balance">
                Penalaran Matematika{' '}
                <span className="text-blue-600">Gacor</span> Mister Jonas 2
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                Latihan dan simulasi try out berstandar SNBT 2027 dengan 20 soal terstruktur dalam 5 kelompok stimulus asli, pembahasan formal dan kilat, narator audio multibahasa, serta estimasi skor IRT 2PL rentang 200–800.
              </p>

              {/* Primary Actions */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartLatihan}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all whitespace-nowrap"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>MULAI LATIHAN</span>
                </button>

                <button
                  type="button"
                  onClick={onStartTryout}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-500 text-slate-950 font-display font-bold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 transition-all whitespace-nowrap"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>MULAI TRY OUT</span>
                </button>
              </div>

              {/* Secondary Utility Links */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {tryoutSubmitted && (
                  <button
                    type="button"
                    onClick={onViewResults}
                    className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>Lihat Hasil Try Out Terakhir</span>
                  </button>
                )}
                {(latihanAnsweredCount > 0 || tryoutHasProgress) && (
                  <button
                    type="button"
                    onClick={onOpenReset}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-red-600 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Progres</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Architectural Summary Card */}
            <div className="lg:col-span-5">
              <div className="energy-border-wrapper energy-border-wrapper--stimulus">
                <div className="energy-border-inner p-6 sm:p-7">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <span className="font-display font-bold text-slate-900">Struktur Paket Soal</span>
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      SNBT 2027
                    </span>
                  </div>

                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-600">Jumlah Soal</dt>
                      <dd className="font-mono font-bold text-slate-900 tabular-nums">{totalQuestions} butir</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-600">Kelompok Stimulus</dt>
                      <dd className="font-mono font-bold text-slate-900 tabular-nums">5 teks (utuh)</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-600 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        Waktu Try Out
                      </dt>
                      <dd className="font-mono font-bold text-slate-900 tabular-nums">42,5 menit</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-600">Model Penilaian</dt>
                      <dd className="font-semibold text-slate-900">IRT 2PL (200–800)</dd>
                    </div>
                  </dl>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
                      <span>Progres Mode Latihan</span>
                      <span className="font-mono text-blue-700 tabular-nums">
                        {latihanAnsweredCount}/{totalQuestions}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-300"
                        style={{ width: `${Math.round((latihanAnsweredCount / totalQuestions) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Topic Preview Strip */}
          <section className="mt-9 sm:mt-11 pt-6 border-t border-slate-200">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Cakupan 5 Kelompok Stimulus</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { code: 'TEKS 1', title: 'Diskon Ganda Dua Toko', range: 'Soal 1–4' },
                { code: 'TEKS 2', title: 'Perjalanan & Kecepatan', range: 'Soal 5–8' },
                { code: 'TEKS 3', title: 'Kap Lampu Limas Terpancung', range: 'Soal 9–12' },
                { code: 'TEKS 4', title: 'Diagram Alir Kedelai', range: 'Soal 13–16' },
                { code: 'TEKS 5', title: 'Eksponen Tumpahan Minyak', range: 'Soal 17–20' },
              ].map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono font-bold text-blue-700">{item.code}</div>
                    <div className="mt-1 text-sm font-semibold text-slate-900 leading-snug">
                      {item.title}
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-slate-500 font-medium tabular-nums">{item.range}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Motivational Footer */}
      <footer className="w-full border-t border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-slate-600 font-medium">{COVER_QUOTES.footer}</p>
          <span className="text-xs text-slate-400 whitespace-nowrap">
            Penalaran Matematika Gacor Mister Jonas 2 · SNBT 2027
          </span>
        </div>
      </footer>
    </div>
  );
};
