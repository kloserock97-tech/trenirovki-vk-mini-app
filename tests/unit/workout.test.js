import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceWorkout, goToStep, REST_SECONDS, tickWorkout } from '../../src/workoutProgress.js';

const warmup = { id: 'warmup' };
const balance = { id: 'balance', seconds: 10 };
const stretch = { id: 'stretch', seconds: 20 };
const steps = [warmup, balance, balance, stretch].map(move => ({ move }));
const start = { step: 0, phase: 'work', left: null, reps: null, elapsed: 0, completed: [], completedSides: [], paused: false };

test('starts rest when moving between exercises and starts the next exercise when rest expires', () => {
  const rest = advanceWorkout(start, steps, true);
  assert.deepEqual(rest.completed, ['warmup']);
  assert.equal(rest.phase, 'rest');
  assert.equal(rest.left, REST_SECONDS);
  const work = tickWorkout({ ...rest, left: 1 }, steps);
  assert.equal(work.phase, 'work');
  assert.equal(work.step, 1);
  assert.equal(work.left, null);
  assert.equal(work.elapsed, 1);
});

test('a timed exercise with two sides is complete only after the second side', () => {
  const firstSide = { ...goToStep(start, 1), left: 1 };
  const secondSide = tickWorkout(firstSide, steps);
  assert.equal(secondSide.step, 2);
  assert.equal(secondSide.phase, 'work');
  assert.deepEqual(secondSide.completed, []);
  assert.deepEqual(secondSide.completedSides, [1]);
  const rest = tickWorkout({ ...secondSide, left: 1 }, steps);
  assert.equal(rest.phase, 'rest');
  assert.deepEqual(rest.completed, ['balance']);
});

test('skipping the final exercise finishes without recording it as complete', () => {
  const last = goToStep(start, 3);
  assert.deepEqual(advanceWorkout(last, steps, false), { ...last, done: true });
  const complete = tickWorkout({ ...last, left: 1 }, steps);
  assert.equal(complete.done, true);
  assert.deepEqual(complete.completed, ['stretch']);
});

test('updates elapsed time without mutating progress and ignores a queued tick after pause or finish', () => {
  assert.equal(tickWorkout({ ...start, reps: 12 }, steps).elapsed, 1);
  assert.equal(start.elapsed, 0);
  for (const key of ['paused', 'finished', 'done']) {
    const halted = { ...start, [key]: true };
    assert.equal(tickWorkout(halted, steps), halted);
  }
});

test('catches up after a delayed browser callback and gives the next side a fresh timer', () => {
  const timed = goToStep(start, 1);
  const delayed = tickWorkout(timed, steps, 4);
  assert.equal(delayed.left, 6);
  assert.equal(delayed.elapsed, 4);
  const nextSide = tickWorkout(delayed, steps, 8);
  assert.equal(nextSide.elapsed, 10);
  assert.equal(nextSide.step, 2);
  assert.equal(nextSide.left, null);
  assert.deepEqual(nextSide.completedSides, [1]);
});
