import { Icon } from './Icon';
import { Button } from './Button';
import { ChoiceChip } from './Sheet';

const loads = [
  { id: 'easy', label: 'Легко', bars: 1 },
  { id: 'ok', label: 'В самый раз', bars: 2 },
  { id: 'hard', label: 'Тяжело', bars: 3 },
];

/** Обратная связь / Нагрузка — three-level load choice. */
export function LoadChoice({ value, onChange, name = 'load' }) {
  return <fieldset className="wk-load">
    <legend className="wk-sr-only">Как нагрузка?</legend>
    {loads.map(item => <label key={item.id} className="wk-load__item" data-selected={value === item.id || undefined}>
      <input type="radio" className="wk-sr-only" name={name} value={item.id} checked={value === item.id} onChange={() => onChange?.(item.id)} />
      <span className="wk-load__bars" aria-hidden="true">{[1, 2, 3].map(b => <i key={b} data-on={b <= item.bars || undefined} style={{ height: 6 + b * 5 }} />)}</span>
      <span>{item.label}</span>
    </label>)}
  </fieldset>;
}

const reasons = ['Сложное упражнение', 'Непонятная техника', 'Не хватило времени', 'Другое'];

/** Обратная связь / Карточка — state: question | details | thanks */
export function FeedbackCard({ state = 'question', load, onLoad, reasons: picked = [], onReason, onSubmit, onSkip }) {
  if (state === 'thanks') return <section className="wk-card wk-feedback" data-state="thanks" role="status">
    <span className="wk-feedback__done"><Icon name="check" size={20} stroke={2.4} /></span>
    <div><h3 className="wk-title-sm">Спасибо, учтём</h3><p className="wk-secondary-sm">Подстроим следующий комплекс под ваш ответ</p></div>
  </section>;
  return <section className="wk-card wk-feedback" data-state={state}>
    <div className="wk-feedback__head">
      <h3 className="wk-title-sm">Как нагрузка?</h3>
      {onSkip && <button type="button" className="wk-link" onClick={onSkip}>Пропустить</button>}
    </div>
    <LoadChoice value={load} onChange={onLoad} />
    {state === 'details' && <>
      <p className="wk-secondary-sm">Что было сложно? Можно выбрать несколько</p>
      <div className="wk-chip-row">{reasons.map(r => <ChoiceChip key={r} selected={picked.includes(r)} onClick={() => onReason?.(r)}>{r}</ChoiceChip>)}</div>
    </>}
    {(state === 'details' || load) && <Button block onClick={onSubmit} disabled={!load}>Отправить</Button>}
  </section>;
}
