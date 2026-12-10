import { useId } from 'react';

const durations = [[null, 'Любая'], [10, 'До 10 мин'], ['long', '15–20 мин']];
const workoutTypes = [[null, 'Любой'], ['body', 'Всё тело'], ['balance', 'Баланс']];

export function CatalogFilter({ kind, value, onChange }) {
  const name = useId();
  const isDuration = kind === 'duration';
  const label = isDuration ? 'Длительность' : 'Тип тренировки';
  const options = isDuration ? durations : workoutTypes;
  return <fieldset className="wk-catalog-filter">
    <legend>{label}</legend>
    <div>{options.map(([id, text]) => <label key={id ?? 'all'} className="wk-explore-filter">
      <input className="wk-sr-only" type="radio" name={name} checked={value === id} onChange={() => onChange(id)} />
      {text}
    </label>)}</div>
  </fieldset>;
}
