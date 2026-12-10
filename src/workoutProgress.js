export const REST_SECONDS = 20;

export const clock = s => Math.floor(Math.max(0, s) / 60) + ':' + String(Math.max(0, Math.floor(s)) % 60).padStart(2, '0');
export const clock2 = seconds => clock(seconds).padStart(5, '0');

export function nextWorkIndex(steps, completed, after, completedSides = []) {
  return steps.findIndex((step, index) => index > after && !completed.includes(step.move.id) && !completedSides.includes(index));
}

export function goToStep(run, step) {
  return { ...run, step, phase: 'work', left: null, reps: null, restTotal: null, paused: false, timedStarted: false };
}

export function advanceWorkout(run, steps, done) {
  const step = steps[run.step];
  const completedSides = done ? [...new Set([...run.completedSides, run.step])] : run.completedSides;
  const allSidesDone = done && steps.every((item, index) => item.move.id !== step.move.id || completedSides.includes(index));
  const completed = allSidesDone ? [...new Set([...run.completed, step.move.id])] : run.completed;
  const nextIndex = nextWorkIndex(steps, completed, run.step, completedSides);
  const next = steps[nextIndex];
  const progress = { ...run, completed, completedSides, timedStarted: false };
  if (!next) return { ...progress, done: true };
  if (next.move.id === step.move.id) return goToStep(progress, nextIndex);
  return { ...progress, phase: 'rest', left: REST_SECONDS, restTotal: REST_SECONDS, reps: null };
}

/** Apply elapsed time through the end of the current step. The next step gets its own clock. */
export function tickWorkout(run, steps, seconds = 1) {
  if (run.done || run.finished || run.paused || seconds < 1) return run;
  const resting = run.phase === 'rest';
  const duration = resting ? REST_SECONDS : steps[run.step]?.move.seconds;
  if (!duration) return { ...run, elapsed: run.elapsed + seconds };

  const remaining = run.left ?? duration;
  const spent = Math.min(remaining, seconds);
  const next = { ...run, elapsed: run.elapsed + spent, left: remaining - spent };
  if (next.left > 0) return resting ? next : { ...next, timedStarted: true };
  if (!resting) return advanceWorkout(next, steps, true);
  const index = nextWorkIndex(steps, run.completed, run.step, run.completedSides);
  return index >= 0 ? goToStep(next, index) : { ...next, done: true };
}
