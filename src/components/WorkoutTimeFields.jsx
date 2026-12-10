import { useId, useState } from 'react';
import { haptic } from '../motion';
import { canScheduleWorkoutAt, earliestWorkoutTime, workoutTimePresets } from '../workoutTiming';
import { Icon } from './Icon';
import { ChoiceChip, Toggle } from './Sheet';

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

  return <section className="wk-workout-time" aria-labelledby={titleId}>
    <div className="wk-workout-time__header">
      <h3 id={titleId}><Icon name="clock" size={20} />Время занятия</h3>
      {time ? <button type="button" className="wk-link" onClick={() => { setTime(''); setCustom(false); }}>Без времени</button>
        : <span className="wk-caption">По желанию</span>}
    </div>
    <div className="wk-workout-time__choices" role="group" aria-label="Выбрать время занятия">
      {available.map(value => <ChoiceChip key={value} selected={!custom && time === value}
        onClick={() => { setCustom(false); setTime(value); }}>{value}</ChoiceChip>)}
      <ChoiceChip selected={custom || Boolean(customTime)} onClick={() => setCustom(value => !value)}>{customTime && !custom ? time : 'Другое'}</ChoiceChip>
    </div>
    {custom && <label className="wk-workout-time__input">
      <span>Точное время</span>
      <input type="time" lang="ru" min={min || undefined} value={time} onChange={event => setTime(event.target.value)}
        aria-invalid={!valid || undefined} aria-describedby={!valid ? errorId : undefined} />
    </label>}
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
