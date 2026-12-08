import { plans, stepsFor } from './data';

export function workoutCheckpoint(run) {
  const plan = plans[run.key];
  if (!plan || run.completed.length >= plan.moves.length) return null;
  const step = stepsFor(plan)[run.step];
  const seconds = step?.move.seconds;
  const startedTimer = run.phase === 'work' && seconds &&
    (run.timedStarted || (run.left != null && run.left < seconds)) && !run.completed.includes(step.move.id);
  if (!run.completed.length && !run.completedSides?.length && !startedTimer) return null;
  return { step: run.step, phase: run.phase, left: run.left, reps: run.reps, elapsed: run.elapsed, completed: run.completed, completedSides: run.completedSides, timedStarted: run.timedStarted };
}

export function resumeWorkout(entry) {
  const plan = plans[entry?.key];
  if (!plan || entry.completed >= entry.total || (!entry.checkpoint && entry.completed <= 0)) return null;
  const saved = entry.checkpoint;
  // Older history entries have only a count. Those sessions can resume from the first remaining exercise.
  const completed = saved?.completed ?? plan.moves.slice(0, entry.completed).map(move => move.id);
  const steps = stepsFor(plan);
  const completedSides = saved?.completedSides ?? [];
  const unfinished = (step, index) => !completed.includes(step.move.id) && !completedSides.includes(index);
  const savedStep = steps[saved?.step];
  const preserveStep = saved?.phase === 'work' && savedStep && unfinished(savedStep, saved.step);
  const next = saved?.phase === 'rest' ? steps.findIndex((step, index) => index > saved.step && unfinished(step, index)) : -1;
  const first = preserveStep ? saved.step : next >= 0 ? next : steps.findIndex(unfinished);
  if (first < 0) return null;
  return {
    step: first,
    left: preserveStep ? saved.left : null,
    reps: preserveStep ? saved.reps : null,
    elapsed: saved?.elapsed ?? 0,
    completed,
    completedSides,
    timedStarted: Boolean(preserveStep && saved.timedStarted),
  };
}

export function nextWorkIndex(steps, completed, after, completedSides = []) {
  return steps.findIndex((step, index) => index > after && !completed.includes(step.move.id) && !completedSides.includes(index));
}
