import { useRef } from 'react';
import minus from '../assets/measurements/minus.svg';
import plus from '../assets/measurements/plus.svg';
import rulerDots from '../assets/measurements/ruler-dots.svg';
import rulerIndicator from '../assets/measurements/ruler-indicator.svg';
import { Button } from './Button';
import { Sheet, SheetFooter } from './Sheet';

const minimum = 1;
const maximum = 99999;
const formatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2, useGrouping: false });
const steps = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 };

export function MeasurementSheet({ name, unit, value, step, onChange, onClose, onConfirm, onClear }) {
  const drag = useRef(null);
  const formatted = formatter.format(value / 100);
  const select = next => onChange(Math.max(minimum, Math.min(maximum, next)));

  return <Sheet title={name} onClose={onClose} divider={false}
    footer={<SheetFooter divider={false} primary="Готово" onPrimary={onConfirm} />}>
    <div className="wk-measurement-picker">
      <div className="wk-measurement-picker__readout">
        <Button variant="secondary" corner="rounded" className="wk-measurement-picker__step"
          aria-label="Уменьшить" disabled={value <= minimum} onClick={() => select(value - step)}>
          <img src={minus} alt="" />
        </Button>
        <p><strong data-long={formatted.length > 4 || undefined}>{formatted}</strong><span>{unit}</span></p>
        <Button variant="secondary" corner="rounded" className="wk-measurement-picker__step"
          aria-label="Увеличить" disabled={value >= maximum} onClick={() => select(value + step)}>
          <img src={plus} alt="" />
        </Button>
      </div>
      <div className="wk-measurement-picker__ruler" role="slider" tabIndex={0}
        aria-label={name + ', ' + unit} aria-valuemin={minimum / 100} aria-valuemax={maximum / 100}
        aria-valuenow={value / 100} aria-valuetext={formatted + ' ' + unit}
        style={{ '--wk-ruler-shift': -(value / step % 4) * 3 + 'px' }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          drag.current = { id: event.pointerId, x: event.clientX, value };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (drag.current?.id !== event.pointerId) return;
          const distance = drag.current.x - event.clientX;
          const travel = Math.abs(distance);
          const ticks = Math.floor(travel / 6 + Math.max(0, travel - 48) ** 2 / 450);
          select(drag.current.value + Math.sign(distance) * ticks * step);
        }}
        onLostPointerCapture={event => { if (drag.current?.id === event.pointerId) drag.current = null; }}
        onKeyDown={event => {
          const direction = steps[event.key];
          if (direction === undefined && event.key !== 'Home' && event.key !== 'End') return;
          event.preventDefault();
          select(event.key === 'Home' ? minimum : event.key === 'End' ? maximum : value + direction * step);
        }}>
        <img src={rulerDots} alt="" />
        <img src={rulerIndicator} alt="" />
      </div>
      {onClear && <Button variant="tertiary" onClick={onClear}>Удалить значение</Button>}
    </div>
  </Sheet>;
}
