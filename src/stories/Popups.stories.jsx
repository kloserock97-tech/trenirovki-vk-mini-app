import { useId, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { Hint, Toast, Tooltip } from '../components/Popup';
import { ScheduleTip } from '../components/Sheet';
import { Gallery, Specimen } from './Specimen';

export default { title: 'Компоненты/Попап-элементы' };

export const Tooltips = {
  name: 'Тултип',
  render: () => {
    const [help, setHelp] = useState(true);
    return <Gallery title="Тултип">
      <Specimen label="Обучение" width={300}><Tooltip>Начнём с сегодня — добавьте ещё день</Tooltip></Specimen>
      <Specimen label="Перенос" width={300}><Tooltip placement="above" style={{ '--wk-tooltip-arrow': '90%' }}>Перенесли с 3 декабря на 6 декабря</Tooltip></Specimen>
      <Specimen label="Справка" width={300}>{help ?
        <Tooltip title="Напоминания" onClose={() => setHelp(false)}>Напомним за день и в день тренировки</Tooltip> :
        <Button variant="tertiary" onClick={() => setHelp(true)}>Показать справку</Button>}</Specimen>
    </Gallery>;
  },
};

export const TimedTooltip = {
  name: 'Тултип расписания · 4 секунды',
  render: () => {
    const [replay, setReplay] = useState(0);
    return <Gallery><Specimen label="Подсказка в расписании" width={350}>
      <div className="wk-stack-4">
        <Button variant="secondary" size="medium" onClick={() => setReplay(count => count + 1)}>Повторить</Button>
        <ScheduleTip key={replay} active column={3} />
      </div>
    </Specimen></Gallery>;
  },
};

export const Hints = {
  name: 'Хинт',
  render: () => {
    const id = useId();
    return <Gallery><Specimen label="Подпись к иконке"><Hint id={id}>Уведомления</Hint></Specimen></Gallery>;
  },
};

export const Toasts = {
  name: 'Тост',
  render: () => {
    const [toast, setToast] = useState(null);
    const close = () => setToast(null);
    const examples = [
      { id: 'status', label: 'Статус', text: 'Все уведомления прочитаны' },
      { id: 'action', label: 'С действием', text: 'Занятие перенесено на 6 декабря', action: { label: 'Отменить', run: close } },
      { id: 'error', label: 'Ошибка', text: 'Календарь не обновился', tone: 'error', action: { label: 'Повторить', run: close } },
    ];
    return <Gallery>
      <Specimen label="Тост появляется внизу" width={393}>
        <div className="wk-toast-preview">
          <div className="wk-button-line">{examples.map(example => <Button key={example.id} variant="secondary" size="small" onClick={() => setToast(example)}>{example.label}</Button>)}</div>
          <AnimatePresence>{toast && <Toast key={toast.id} toast={toast} onClose={close} />}</AnimatePresence>
        </div>
      </Specimen>
    </Gallery>;
  },
};
