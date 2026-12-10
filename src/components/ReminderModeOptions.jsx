import { useId } from 'react';
import { OptionRow } from './Sheet';
import { reminderModes } from '../reminders';

export function ReminderModeOptions({ selected, onSelect, detailed }) {
  const id = useId();
  return <div className="wk-sheet-choices" role="radiogroup" aria-label="Когда напоминать">
    {reminderModes.map(mode => <OptionRow key={mode.id} name={id} value={mode.id} title={mode.label}
      caption={detailed ? mode.caption : undefined} mark={!detailed}
      selected={selected === mode.id} onSelect={() => onSelect(mode.id)} />)}
  </div>;
}
