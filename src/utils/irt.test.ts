import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULI } from '../data/questions';
import { calculateIRTResult, isAnswerCorrect } from './irt';
import type { AnswerMap } from '../types/cbt';

test('IRT score anchors at 200 for all blank and 800 for all correct', () => {
  const blankResult = calculateIRTResult(QUESTIONS, STIMULI, {});
  assert.equal(blankResult.score, 200);
  assert.equal(blankResult.correct, 0);
  assert.equal(blankResult.unanswered, 20);
  assert.equal(blankResult.accuracy, 0);

  const allRight: AnswerMap = {};
  QUESTIONS.forEach((q) => {
    allRight[q.id] = q.correctAnswer;
  });
  const perfectResult = calculateIRTResult(QUESTIONS, STIMULI, allRight);
  assert.equal(perfectResult.score, 800);
  assert.equal(perfectResult.correct, 20);
  assert.equal(perfectResult.wrong, 0);
  assert.equal(perfectResult.accuracy, 100);
});

test('IRT 2PL rewards answering harder high-discrimination items over easier items', () => {
  // Pick 5 easiest vs 5 hardest items
  const sortedByDifficulty = [...QUESTIONS].sort((x, y) => x.irt.b - y.irt.b);
  const easyAns: AnswerMap = {};
  sortedByDifficulty.slice(0, 5).forEach((q) => {
    easyAns[q.id] = q.correctAnswer;
  });
  const hardAns: AnswerMap = {};
  sortedByDifficulty.slice(-5).forEach((q) => {
    hardAns[q.id] = q.correctAnswer;
  });

  const easyResult = calculateIRTResult(QUESTIONS, STIMULI, easyAns);
  const hardResult = calculateIRTResult(QUESTIONS, STIMULI, hardAns);

  assert.equal(easyResult.correct, 5);
  assert.equal(hardResult.correct, 5);
  assert.ok(
    hardResult.score > easyResult.score,
    `Expected harder items (${hardResult.score}) > easier items (${easyResult.score})`
  );
  assert.ok(easyResult.score > 200 && hardResult.score < 800);
});

test('short-answer grading handles whitespace and formatting cleanly', () => {
  const q7 = QUESTIONS.find((q) => q.id === 7)!;
  assert.equal(isAnswerCorrect(q7, '36'), true);
  assert.equal(isAnswerCorrect(q7, '  36  '), true);
  assert.equal(isAnswerCorrect(q7, '36 km/jam'), true);
  assert.equal(isAnswerCorrect(q7, '35'), false);
  assert.equal(isAnswerCorrect(q7, ''), false);
});
