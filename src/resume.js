import { plans, stepsFor } from './data';

export function workoutCheckpoint(run) {
  const plan = plans[run.key];
  if (!plan || run.completed.length >= plan.moves.length) return null;
  const step = stepsFor(plan)[run.step];
  const seconds = step?.move.seconds;
  const startedTimer = run.phase === 'work' && seconds &&
    (step.sideIndex > 0 || (run.left != null && run.left < seconds)) && !run.completed.includes(step.move.id);
  if (!run.completed.length && !startedTimer) return null;
  return { step: run.step, phase: run.phase, left: run.left, reps: run.reps, elapsed: run.elapsed, completed: run.completed };
}

export function resumeWorkout(entry) {
  const plan = plans[entry?.key];
  if (!plan || entry.completed >= entry.total || (!entry.checkpoint && entry.completed <= 0)) return null;
  const saved = entry.checkpoint;
  // Older history entries have only a count. Those sessions can resume from the first remaining exercise.
  const completed = saved?.completed ?? plan.moves.slice(0, entry.completed).map(move => move.id);
  const steps = stepsFor(plan);
  const first = steps.findIndex(step => !completed.includes(step.move.id));
  if (first < 0) return null;
  const preserveStep = saved?.phase === 'work' && steps[saved.step]?.move.id === steps[first].move.id;
  return {
    step: preserveStep ? saved.step : first,
    left: preserveStep ? saved.left : null,
    reps: preserveStep ? saved.reps : null,
    elapsed: saved?.elapsed ?? 0,
    completed,
  };
}

export function nextWorkIndex(steps, completed, after) {
  return steps.findIndex((step, index) => index > after && !completed.includes(step.move.id));
}
