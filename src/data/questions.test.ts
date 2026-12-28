import test from 'node:test';
import assert from 'node:assert/strict';
import { COVER_QUOTES, QUESTIONS, RESULTS_QUOTES, STIMULI } from './questions';

test('structure: exactly 5 stimuli and 20 ordered questions', () => {
  assert.equal(STIMULI.length, 5);
  assert.equal(QUESTIONS.length, 20);
  QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.ok(q.formalExplanation.steps.length >= 2, `Q${q.id} formal explanation too short`);
    assert.ok(q.quickExplanation.steps.length >= 2, `Q${q.id} quick explanation too short`);
    assert.ok(q.irt.a > 0 && q.irt.a <= 3, `Q${q.id} IRT a invalid`);
    assert.ok(q.irt.b >= -3 && q.irt.b <= 3, `Q${q.id} IRT b invalid`);
  });

  // Check exact grouping: 4 questions per TEKS
  assert.deepEqual(STIMULI[0].questionIds, [1, 2, 3, 4]);
  assert.deepEqual(STIMULI[1].questionIds, [5, 6, 7, 8]);
  assert.deepEqual(STIMULI[2].questionIds, [9, 10, 11, 12]);
  assert.deepEqual(STIMULI[3].questionIds, [13, 14, 15, 16]);
  assert.deepEqual(STIMULI[4].questionIds, [17, 18, 19, 20]);
});

test('quotes: every slide header and footer motivational quote is unique', () => {
  const allQuotes = [
    COVER_QUOTES.header,
    COVER_QUOTES.footer,
    RESULTS_QUOTES.header,
    RESULTS_QUOTES.footer,
    ...STIMULI.flatMap((s) => [s.headerQuote, s.footerQuote]),
  ];
  const unique = new Set(allQuotes);
  assert.equal(unique.size, allQuotes.length, 'Duplicate motivational quote detected');
});

test('math verification: TEKS 1 (Soal 1–4)', () => {
  const tasA = 800_000 * 0.7;
  const tasB = 800_000 * 0.8 * 0.85;
  const kemA = 600_000 * 0.55;
  const kemB = 600_000 * 0.7 * 0.8;
  const sepA = 1_200_000 * 0.75 * 0.8;
  const sepB = 1_200_000 * 0.65;
  const jakA = 1_000_000 * 0.55;
  const jakB = 1_000_000 * 0.7 * 0.75;

  // Soal 1: cheapest Tas=ORBIT, Kem=ATLAS, Sep=ATLAS => SSB => C
  assert.ok(tasB < tasA);
  assert.ok(kemA < kemB);
  assert.ok(sepA < sepB);
  assert.equal(QUESTIONS[0].correctAnswer, 'C');

  // Soal 2: cheapest Tas + Kem + Jak
  const cheapestTotal = Math.min(tasA, tasB) + Math.min(kemA, kemB) + Math.min(jakA, jakB);
  assert.equal(cheapestTotal, 1_399_000);
  assert.equal(QUESTIONS[1].correctAnswer, 'D');

  // Soal 3: budget 1.600.000
  const budget = 1_600_000;
  assert.equal(tasB + 2 * jakA <= budget, false);
  assert.equal(jakA + 3 * kemB <= budget, true);
  assert.equal(jakB + 2 * tasA <= budget, false);
  assert.equal(jakB + tasB + kemB <= budget, true);
  assert.equal(QUESTIONS[2].correctAnswer, 'C');

  // Soal 4: Sepatu + Jaket at ATLAS + 10% tax
  const kirana = Math.round((sepA + jakA) * 1.1);
  assert.equal(kirana, 1_397_000);
  assert.equal(QUESTIONS[3].correctAnswer, 'B');
});

test('math verification: TEKS 2 (Soal 5–8)', () => {
  // s/32 - s/48 = 15/60 = 1/4
  const s = (32 * 48) / (48 - 32) * (15 / 60);
  assert.equal(s, 24);
  assert.equal(QUESTIONS[4].correctAnswer, 'D');

  // Arrival time: 06:20 + (24/48)*60 + 10 = 07:00
  const arrivalMinutes = 6 * 60 + 20 + (s / 48) * 60 + 10;
  assert.equal(arrivalMinutes, 7 * 60);
  assert.equal(QUESTIONS[5].correctAnswer, 'C');

  // Exact speed for 40 min
  const vExact = s / (40 / 60);
  assert.equal(vExact, 36);
  assert.equal(QUESTIONS[6].correctAnswer, '36');

  // Soal 8 statements: B, S, B => B
  assert.equal(vExact === 36, true);
  assert.equal((s / 40) * 60 === 34, false); // 36 min => 4 min early, not 6
  assert.equal((s / 30) * 60 - 40 === 8, true); // 48 - 40 = 8 min late
  assert.equal(QUESTIONS[7].correctAnswer, 'B');
});

test('math verification: TEKS 3 (Soal 9–12)', () => {
  const s1 = 9;
  const s2 = 27;
  const edge = 15;
  const halfDiff = (s2 - s1) / 2;
  const tFace = Math.sqrt(edge * edge - halfDiff * halfDiff);
  assert.equal(tFace, 12);
  const tVertSq = tFace * tFace - halfDiff * halfDiff;
  assert.equal(tVertSq, 63); // 9 * 7 => 3*sqrt(7)

  // Volume = (1/3) * 3*sqrt(7) * (s1^2 + s2^2 + s1*s2)
  const volCoeff = s1 * s1 + s2 * s2 + s1 * s2;
  assert.equal(volCoeff, 1053);
  assert.equal(QUESTIONS[8].correctAnswer, 'B');

  // Soal 10: wire, uncovered area, trapezoid type
  assert.equal(4 * (s1 + s2 + edge), 204);
  assert.equal(s1 * s1 + s2 * s2, 810);
  assert.equal(QUESTIONS[9].correctAnswer, 'A');

  // Soal 11: lateral fabric area
  const fabricArea = 4 * ((s1 + s2) / 2) * tFace;
  assert.equal(fabricArea, 864);
  assert.equal(QUESTIONS[10].correctAnswer, 'C');

  // Soal 12: paint cost (Rp25.000 per 48 cm^2)
  const cans = fabricArea / 48;
  assert.equal(cans, 18);
  assert.equal(cans * 25_000, 450_000);
  assert.equal(QUESTIONS[11].correctAnswer, 'C');
});

test('math verification: TEKS 4 (Soal 13–16)', () => {
  const d1 = 1250;
  const d2 = 1500;
  const d3 = 2250;
  const total = d1 + d2 + d3;
  assert.equal(total, 5000);

  // Soal 13: soy milk 3 days
  const milk = total * 0.4 * 0.25 * 12;
  assert.equal(milk, 6000);
  assert.equal(QUESTIONS[12].correctAnswer, 'C');

  // Soal 14: Day 1 tempe revenue (Rp 500 per 50 g => Rp1000/100g)
  const tempeKgD1 = d1 * 0.6;
  const eachKg = tempeKgD1 / 2;
  const rev400 = eachKg * 4 * 0.8 * 4000;
  const rev200 = eachKg * 8 * 0.9 * 2000;
  assert.equal(rev400 + rev200, 10_200_000);
  assert.equal(QUESTIONS[13].correctAnswer, 'C');

  // Soal 15: B, S, B => B
  assert.equal(d2 * 0.6, 900);
  assert.equal(d1 * 0.3 < 0.5 * (d1 * 0.6), false); // 375 === 375
  assert.equal(d3 * 0.1 < (d1 + d2) * 0.1, true); // 225 < 275
  assert.equal(QUESTIONS[14].correctAnswer, 'B');

  // Soal 16: Day 3 tofu revenue at Rp 600/piece
  const tofuRevD3 = d3 * 0.3 * 40 * 600;
  assert.equal(tofuRevD3, 16_200_000);
  assert.equal(QUESTIONS[15].correctAnswer, 'C');
});

test('math verification: TEKS 5 (Soal 17–20)', () => {
  const rA = (t: number) => 8 * Math.pow(2, t / 2);
  const rB = (t: number) => 2 * Math.pow(4, t / 2);

  // Soal 17: equal radii at t=4
  assert.equal(rA(4), rB(4));
  assert.equal(QUESTIONS[16].correctAnswer, 'D');

  // Soal 18: hA / hB after 1 hour when initially 4
  const hFactorA = 1 / Math.pow(rA(1) / rA(0), 2);
  const hFactorB = 1 / Math.pow(rB(1) / rB(0), 2);
  assert.ok(Math.abs((4 * hFactorA) / hFactorB - 8) < 1e-12);
  assert.equal(QUESTIONS[17].correctAnswer, 'D');

  // Soal 19: hA drops to 1/8 in t=3 hours
  assert.ok(Math.abs(Math.pow(rA(0) / rA(3), 2) - 1 / 8) < 1e-12);
  assert.equal(QUESTIONS[18].correctAnswer, 'C');

  // Soal 20: external tangency at d = 192 m => t = 6
  assert.equal(rA(6) + rB(6), 192);
  assert.equal(QUESTIONS[19].correctAnswer, '6');
});
