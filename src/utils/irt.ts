import type { AnswerMap, IRTResult, QuestionItem, StimulusGroup, TopicBreakdown } from '../types/cbt';

/**
 * Checks whether a student's raw answer matches the exact key.
 * For short-answer questions, normalizes whitespace, commas, and leading zeros.
 */
export function isAnswerCorrect(question: QuestionItem, rawAnswer: string | undefined): boolean {
  if (!rawAnswer || !rawAnswer.trim()) return false;
  const cleaned = rawAnswer.trim();

  if (question.format === 'short-answer') {
    const normalizedInput = cleaned.replace(',', '.').replace(/[^0-9.\-]/g, '');
    if (!normalizedInput) return false;
    const inputNum = Number(normalizedInput);
    const keyNum = Number(question.correctAnswer.replace(',', '.'));
    if (!Number.isFinite(inputNum) || !Number.isFinite(keyNum)) return false;
    return Math.abs(inputNum - keyNum) < 1e-6;
  }

  return cleaned.toUpperCase() === question.correctAnswer.toUpperCase();
}

/**
 * 2-Parameter Logistic (2PL) IRT item response function:
 * P(correct | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function prob2PL(theta: number, a: number, b: number): number {
  const z = Math.max(-20, Math.min(20, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Expected A Posteriori (EAP) estimation of latent ability (theta) under 2PL IRT
 * using a standard normal prior N(0, 1) and 81-point numerical quadrature over [-4, 4].
 * Returns theta, posterior standard error, and scaled SNBT-like score in [200, 800].
 */
export function estimateThetaEAP(
  responses: Array<{ a: number; b: number; correct: boolean }>
): { theta: number; standardError: number } {
  const nodes = 81;
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const step = (maxTheta - minTheta) / (nodes - 1);

  const logPosterior = new Array<number>(nodes);
  let maxLogP = -Infinity;

  for (let i = 0; i < nodes; i++) {
    const theta = minTheta + i * step;
    // Standard normal prior log-density (ignoring constant)
    let lp = -0.5 * theta * theta;

    for (const r of responses) {
      const p = prob2PL(theta, r.a, r.b);
      const clamped = Math.max(1e-9, Math.min(1 - 1e-9, p));
      lp += r.correct ? Math.log(clamped) : Math.log(1 - clamped);
    }

    logPosterior[i] = lp;
    if (lp > maxLogP) maxLogP = lp;
  }

  let weightSum = 0;
  let weightedThetaSum = 0;
  const weights = new Array<number>(nodes);

  for (let i = 0; i < nodes; i++) {
    const w = Math.exp(logPosterior[i] - maxLogP);
    weights[i] = w;
    weightSum += w;
    weightedThetaSum += w * (minTheta + i * step);
  }

  const theta = weightSum > 0 ? weightedThetaSum / weightSum : 0;

  let varSum = 0;
  for (let i = 0; i < nodes; i++) {
    const t = minTheta + i * step;
    varSum += weights[i] * (t - theta) * (t - theta);
  }
  const standardError = weightSum > 0 ? Math.sqrt(varSum / weightSum) : 1;

  return { theta, standardError };
}

/**
 * Maps estimated theta to the SNBT 200–800 score scale monotonically.
 * Using logistic-adjusted linear mapping centered at 500 (theta = 0 -> ~500)
 * anchored cleanly so 0 correct -> 200 and all correct -> 800.
 */
export function thetaToSnbtScore(
  theta: number,
  allCorrect: boolean,
  allWrongOrBlank: boolean
): number {
  if (allWrongOrBlank) return 200;
  if (allCorrect) return 800;

  // EAP with N(0,1) prior typically lands in [-2.6, +2.6] for 20 items
  const scaled = 500 + theta * 112;
  return Math.round(Math.max(200, Math.min(800, scaled)));
}

export function calculateIRTResult(
  questions: QuestionItem[],
  stimuli: StimulusGroup[],
  answers: AnswerMap
): IRTResult {
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  const responses = questions.map((q) => {
    const raw = answers[q.id];
    const hasAnswer = Boolean(raw && raw.trim().length > 0);
    const right = hasAnswer && isAnswerCorrect(q, raw);

    if (!hasAnswer) {
      unanswered++;
    } else if (right) {
      correct++;
    } else {
      wrong++;
    }

    return { a: q.irt.a, b: q.irt.b, correct: right };
  });

  const allCorrect = correct === questions.length && questions.length > 0;
  const allWrongOrBlank = correct === 0;

  const { theta, standardError } = estimateThetaEAP(responses);
  const score = thetaToSnbtScore(theta, allCorrect, allWrongOrBlank);
  const accuracy = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;

  const topicBreakdown: TopicBreakdown[] = stimuli.map((s) => {
    const groupQuestions = questions.filter((q) => q.stimulusId === s.id);
    const groupCorrect = groupQuestions.filter((q) => isAnswerCorrect(q, answers[q.id])).length;
    const total = groupQuestions.length;
    const topicAcc = total > 0 ? Math.round((groupCorrect / total) * 100) : 0;
    const status: TopicBreakdown['status'] =
      topicAcc >= 75 ? 'Kuat' : topicAcc >= 50 ? 'Cukup' : 'Perlu Latihan';
    return {
      stimulusId: s.id,
      code: s.code,
      topic: s.topic,
      correct: groupCorrect,
      total,
      accuracy: topicAcc,
      status,
    };
  });

  const weakest = [...topicBreakdown].sort((x, y) => x.accuracy - y.accuracy);
  const strongest = [...topicBreakdown].sort((x, y) => y.accuracy - x.accuracy);

  let tierLabel = 'Fondasi Awal';
  if (score >= 700) tierLabel = 'Sangat Kompetitif';
  else if (score >= 620) tierLabel = 'Siap Bersaing PTN Favorit';
  else if (score >= 520) tierLabel = 'Berkembang Stabil';
  else if (score >= 420) tierLabel = 'Perlu Penguatan Konsep';

  let recommendation = '';
  if (allCorrect) {
    recommendation =
      'Sempurna! Semua 20 soal dijawab tepat. Pertahankan ritme pengerjaan di bawah 2 menit per soal dan coba ulangi dengan simulasi tanpa coretan berlebih.';
  } else if (correct === 0) {
    recommendation =
      'Mulailah dari Mode Latihan untuk membedah pola setiap teks satu per satu. Manfaatkan Pembahasan Formal agar konsep dasar kokoh, lalu latih Pembahasan Kilat.';
  } else {
    const focusTopics = weakest
      .filter((t) => t.accuracy < 75)
      .slice(0, 2)
      .map((t) => `${t.code} (${t.topic})`)
      .join(' dan ');
    const strengthTopic = `${strongest[0].code} (${strongest[0].topic})`;
    recommendation = focusTopics
      ? `Modal kuatmu terlihat pada ${strengthTopic}. Prioritaskan latihan ulang pada ${focusTopics}—pelajari kembali jebakan pada soal bertipe tabel Benar/Salah dan pemodelan matematis.`
      : `Performa sangat merata di seluruh topik, dipimpin oleh ${strengthTopic}. Tingkatkan ketelitian perhitungan akhir agar seluruh soal sulit ikut teramankan.`;
  }

  return {
    score,
    theta: Number(theta.toFixed(2)),
    standardError: Number(standardError.toFixed(2)),
    correct,
    wrong,
    unanswered,
    total: questions.length,
    accuracy,
    topicBreakdown,
    recommendation,
    tierLabel,
  };
}
