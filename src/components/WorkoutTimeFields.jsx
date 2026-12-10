import { useId, useLayoutEffect, useRef, useState } from 'react';
import { haptic } from '../motion';
import { canScheduleWorkoutAt, earliestWorkoutTime, workoutTimePresets } from '../workoutTiming';
import { Icon } from './Icon';
import { ChoiceChip, Toggle } from './Sheet';

const wheelRowHeight = 44;
const timePart = value => String(value).padStart(2, '0');
const wheelSteps = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 };

function TimeWheelColumn({ label, min, max, value, onChange }) {
  const wheel = useRef(null);
  const last = useRef(null);
  const clamp = next => Math.max(min, Math.min(max, next));

  useLayoutEffect(() => {
    if (last.current?.value === value && last.current.min === min) return;
    last.current = { min, value };
    wheel.current.scrollTop = (value - min) * wheelRowHeight;
  }, [min, value]);

  function choose(next) {
    const selected = clamp(next);
    last.current = { min, value: selected };
    wheel.current.scrollTop = (selected - min) * wheelRowHeight;
    onChange(selected);
  }

  return <div className="wk-time-wheel__column" ref={wheel} data-contained-scroll=""
    role="spinbutton" tabIndex={0} aria-label={label} aria-valuemin={min} aria-valuemax={max}
    aria-valuenow={value} aria-valuetext={timePart(value)} onScroll={event => {
      const selected = clamp(min + Math.round(event.currentTarget.scrollTop / wheelRowHeight));
      if (last.current?.value === selected && last.current.min === min) return;
      last.current = { min, value: selected };
      onChange(selected);
    }} onKeyDown={event => {
      const step = wheelSteps[event.key];
      if (step === undefined && event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      choose(event.key === 'Home' ? min : event.key === 'End' ? max : value + step);
    }}>
    {Array.from({ length: max - min + 1 }, (_, index) => {
      const option = min + index;
      return <span key={option} className="wk-time-wheel__option" data-selected={option === value || undefined}
        aria-hidden="true" onClick={() => choose(option)}>{timePart(option)}</span>;
    })}
  </div>;
}

function WorkoutTimeWheel({ time, min, onChange, errorId }) {
  const [firstHour, firstMinute] = (min || '00:00').split(':').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const minuteMin = hour === firstHour ? firstMinute : 0;
  const select = (h, m) => onChange(timePart(h) + ':' + timePart(m));

  return <div role="group" aria-label="Точное время" className="wk-time-wheel"
    aria-invalid={errorId ? true : undefined} aria-describedby={errorId}
    style={{ '--wk-time-wheel-row': wheelRowHeight + 'px' }}>
    <div className="wk-time-wheel__labels" aria-hidden="true"><span>Часы</span><span>Минуты</span></div>
    <div className="wk-time-wheel__face">
      <TimeWheelColumn label="Часы" min={firstHour} max={23} value={hour}
        onChange={next => select(next, next === firstHour ? Math.max(minute, firstMinute) : minute)} />
      <span className="wk-time-wheel__separator" aria-hidden="true">:</span>
      <TimeWheelColumn label="Минуты" min={minuteMin} max={59} value={minute}
        onChange={next => select(hour, next)} />
    </div>
  </div>;
}

export function useWorkoutTiming(day, remindersOff, initialTime = '') {
  const [time, setTime] = useState(initialTime);
  const [remind, setRemind] = useState(!remindersOff);
  const min = earliestWorkoutTime(day);
  return { time, setTime, remind, setRemind, remindersOff, min, valid: canScheduleWorkoutAt(time, min) };
}

export function WorkoutTimeFields({ timing }) {
  const { time, setTime, remind, setRemind, remindersOff, min, valid } = timing;
  const [custom, setCustom] = useState(() => Boolean(time && !workoutTimePresets.includes(time)));
  const titleId = useId();
  const errorId = useId();
  const available = workoutTimePresets.filter(value => value >= min);
  const customTime = time && !workoutTimePresets.includes(time);
  const wheelTime = (valid && time) || min || '12:00';

  function toggleCustom() {
    if (!custom && wheelTime !== time) setTime(wheelTime);
    setCustom(!custom);
  }

  return <section className="wk-workout-time" aria-labelledby={titleId}>
    <div className="wk-workout-time__header">
      <h3 id={titleId}><Icon name="clock" size={20} />Время занятия</h3>
      {time ? <button type="button" className="wk-link" onClick={() => { setTime(''); setCustom(false); }}>Без времени</button>
        : <span className="wk-caption">По желанию</span>}
    </div>
    <div className="wk-workout-time__choices" role="group" aria-label="Выбрать время занятия">
      {available.map(value => <ChoiceChip key={value} selected={!custom && time === value}
        onClick={() => { setCustom(false); setTime(value); }}>{value}</ChoiceChip>)}
      <ChoiceChip selected={custom || Boolean(customTime)} onClick={toggleCustom}>{customTime && !custom ? time : 'Другое'}</ChoiceChip>
    </div>
    {custom && <WorkoutTimeWheel time={wheelTime} min={min} onChange={setTime} errorId={!valid ? errorId : undefined} />}
    {!valid && <p className="wk-workout-time__error" id={errorId}>Выберите время позже или добавьте занятие без времени.</p>}
    {time && valid && <div className="wk-workout-time__reminder">
      <Icon name="profile-bell" size={20} />
      <div>
        <strong>{remindersOff ? 'Включить напоминания' : 'Напомнить о занятии'}</strong>
        <p className="wk-caption">{remindersOff
          ? 'Для разовых занятий и тренировок в расписании.'
          : 'В уведомлениях приложения в ' + time + '.'}</p>
      </div>
      <Toggle label={remindersOff ? 'Включить напоминания для всех занятий' : 'Напомнить о занятии'}
        checked={remind} onChange={value => { haptic.select(); setRemind(value); }} />
    </div>}
  </section>;
}
