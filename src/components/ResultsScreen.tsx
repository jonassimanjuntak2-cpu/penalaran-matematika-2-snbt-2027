import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Home,
  RotateCcw,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { IRTResult } from '../types/cbt';
import { RESULTS_QUOTES } from '../data/questions';
import { EnergyBorder } from './EnergyBorder';

interface ResultsScreenProps {
  result: IRTResult;
  onReviewExplanations: () => void;
  onRetakeTryout: () => void;
  onBackHome: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  result,
  onReviewExplanations,
  onRetakeTryout,
  onBackHome,
}) => {
  const scorePercent = Math.max(0, Math.min(100, ((result.score - 200) / 600) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header Motivation */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-snug">
            {RESULTS_QUOTES.header}
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Beranda</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Hero Score Card */}
        <EnergyBorder innerClassName="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 mb-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Hasil Simulasi Try Out · SNBT 2027</span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
                Estimasi Skor IRT: {result.tierLabel}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
                Skor dihitung menggunakan model estimasi <strong>IRT 2PL (Expected A Posteriori)</strong> dengan parameter kesulitan &amp; daya pembeda simulasi latihan. Nilai ini merupakan estimasi belajar, bukan skor resmi SNPMB.
              </p>
            </div>

            <div className="shrink-0 text-left md:text-right">
              <div className="text-xs font-semibold text-slate-500">Skor SNBT (200–800)</div>
              <div className="font-display font-extrabold text-5xl sm:text-6xl text-blue-600 tabular-nums leading-none mt-1">
                {result.score}
              </div>
              <div className="mt-1.5 text-xs font-mono text-slate-500 tabular-nums">
                θ = {result.theta >= 0 ? `+${result.theta}` : result.theta} · SE = {result.standardError}
              </div>
            </div>
          </div>

          {/* 200-800 Scale Bar */}
          <div className="mt-6">
            <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-sky-500 to-blue-600 transition-all duration-500"
                style={{ width: `${scorePercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
              <span>200</span>
              <span>350</span>
              <span>500</span>
              <span>650</span>
              <span>800</span>
            </div>
          </div>

          {/* Key Numeric Stats */}
          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
              <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Benar
              </div>
              <div className="mt-1 font-display font-bold text-2xl text-emerald-900 tabular-nums">
                {result.correct}
              </div>
            </div>
            <div className="rounded-xl bg-red-50/70 border border-red-200 p-3.5">
              <div className="text-xs font-semibold text-red-700 flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5" />
                Salah
              </div>
              <div className="mt-1 font-display font-bold text-2xl text-red-900 tabular-nums">
                {result.wrong}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100/80 border border-slate-200 p-3.5">
              <div className="text-xs font-semibold text-slate-600">Kosong</div>
              <div className="mt-1 font-display font-bold text-2xl text-slate-800 tabular-nums">
                {result.unanswered}
              </div>
            </div>
            <div className="rounded-xl bg-blue-50/80 border border-blue-200 p-3.5">
              <div className="text-xs font-semibold text-blue-700 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                Akurasi
              </div>
              <div className="mt-1 font-display font-bold text-2xl text-blue-900 tabular-nums">
                {result.accuracy}%
              </div>
            </div>
          </div>

          {/* Primary Result Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReviewExplanations}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-display font-bold text-sm hover:bg-blue-700 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>Lihat Review &amp; Pembahasan Lengkap</span>
            </button>
            <button
              type="button"
              onClick={onRetakeTryout}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Try Out</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Cover</span>
            </button>
          </div>
        </EnergyBorder>

        {/* Competency Breakdown & Recommendation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6">
            <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
              Analisis Kemampuan per Kelompok Stimulus
            </h2>
            <div className="space-y-4">
              {result.topicBreakdown.map((t) => (
                <div key={t.stimulusId}>
                  <div className="flex items-center justify-between gap-2 text-sm mb-1.5">
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-blue-700 mr-2">{t.code}</span>
                      <span className="font-semibold text-slate-800">{t.topic}</span>
                    </div>
                    <div className="shrink-0 font-mono text-xs font-semibold tabular-nums text-slate-700">
                      {t.correct}/{t.total} ({t.accuracy}%) ·{' '}
                      <span
                        className={
                          t.status === 'Kuat'
                            ? 'text-emerald-700'
                            : t.status === 'Cukup'
                              ? 'text-amber-700'
                              : 'text-red-700'
                        }
                      >
                        {t.status}
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        t.status === 'Kuat'
                          ? 'bg-emerald-500'
                          : t.status === 'Cukup'
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                      }`}
                      style={{ width: `${t.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-2xl bg-sky-50/80 border border-sky-200 p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900 mb-3">
                Rekomendasi Peningkatan Belajar
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">{result.recommendation}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-sky-200 text-xs text-slate-600 leading-relaxed">
              Tips: Pada Mode Latihan, buka tab <strong>Pembahasan Formal</strong> untuk memperkuat konsep lalu latih <strong>Pembahasan Kilat</strong> agar waktu rata-rata per soal turun di bawah 2 menit.
            </div>
          </section>
        </div>
      </main>

      {/* Footer Motivation */}
      <footer className="w-full bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-slate-600 font-medium">{RESULTS_QUOTES.footer}</p>
        </div>
      </footer>
    </div>
  );
};
