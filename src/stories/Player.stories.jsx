import { useState } from 'react';
import { Gallery, Specimen } from './Specimen';
import { ExerciseProgress, NextCard, PlayerHeader, PlayerMedia, PlayerNav, ProgressSegment, RepsCounter, TimerRing, TipRow } from '../components/Player';
import { FeedbackCard, LoadChoice, ResultCard } from '../components/Feedback';
import { plans } from '../data';

const body = plans['body-20'];

export default { title: 'Компоненты/Плеер и обратная связь' };

export const Player = {
  name: 'Плеер · все части',
  render: () => {
    const [reps, setReps] = useState(8);
    return <>
      <Gallery title="Шапка и прогресс" columns={2}>
        <Specimen label="Плеер / Шапка" note="время и остаток, закрыть = пауза" surface="none" width={393}>
          <div style={{ position: 'relative', width: '100%', height: 110, background: 'var(--wk-bg-image)', borderRadius: 24, overflow: 'hidden' }}>
            <PlayerHeader title="Упражнение 1 из 5" subtitle="00:42 · осталось ~19 мин" total={5} current={0} value={0.4} onClose={() => {}} onMore={() => {}} />
          </div>
        </Specimen>
        <Specimen label="Плеер / Прогресс упражнений" note="сегмент заполняется пружиной" surface="white" width={360}>
          <div style={{ display: 'grid', gap: 12, width: 320 }}><ExerciseProgress total={5} current={1} value={0.4} />
            <div style={{ display: 'flex', gap: 4 }}><ProgressSegment state="done" /><ProgressSegment state="current" value={0.5} /><ProgressSegment /></div></div>
        </Specimen>
      </Gallery>
      <Gallery title="Счётчики" columns={3}>
        <Specimen label="Плеер / Повторы" note="число прокручивается при −/+" surface="white" width={360}>
          <div style={{ width: '100%' }}><RepsCounter value={reps} label="Один подход · в своём темпе" onMinus={reps > 1 ? () => setReps(r => r - 1) : undefined} onPlus={() => setReps(r => r + 1)} /></div>
        </Specimen>
        <Specimen label="Плеер / Таймер" note="упражнение на время" surface="white"><TimerRing seconds={14} total={20} caption="из 0:20" /></Specimen>
        <Specimen label="Плеер / Таймер" note="отдых" surface="white"><TimerRing seconds={20} total={20} caption="отдых" /></Specimen>
      </Gallery>
      <Gallery title="Подсказки и управление" columns={2}>
        <Specimen label="Плеер / Подсказка" surface="white" width={361}><div style={{ width: '100%' }}><TipRow>{body.moves[0].tip}</TipRow></div></Specimen>
        <Specimen label="Плеер / Далее" note="матовая карточка над картинкой" surface="none" width={361}>
          <div style={{ position: 'relative', width: '100%', height: 120, borderRadius: 24, overflow: 'hidden', background: `center/cover url(${body.moves[0].poster})` }}>
            <NextCard image={body.moves[1].poster} title={body.moves[1].name} dose={body.moves[1].dose} />
          </div>
        </Specimen>
        <Specimen label="Плеер / Навигация" note="повторы" surface="white" width={361}><div style={{ width: '100%' }}><PlayerNav action="Готово" onPrev={() => {}} onNext={() => {}} /></div></Specimen>
        <Specimen label="Плеер / Навигация" note="таймер идёт" surface="white" width={361}><div style={{ width: '100%' }}><PlayerNav action="Пауза" variant="dark" onPrev={() => {}} onNext={() => {}} /></div></Specimen>
      </Gallery>
      <Gallery title="Медиа" columns={3}>
        <Specimen label="Готово" note="фигура «дышит»" surface="none" width={240}><PlayerMedia image={body.moves[0].poster} /></Specimen>
        <Specimen label="Загрузка" surface="none" width={240}><PlayerMedia state="loading" /></Specimen>
        <Specimen label="Ошибка" surface="none" width={240}><PlayerMedia state="error" onRetry={() => {}} /></Specimen>
      </Gallery>
    </>;
  },
};

export const Feedback = {
  name: 'Результат и обратная связь',
  parameters: { docs: { description: { story: '[Правила состояний в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1057-19737)' } } },
  render: () => {
    const [load, setLoad] = useState('ok');
    const [reasons, setReasons] = useState(['Темп', 'Боль или дискомфорт']);
    const [editing, setEditing] = useState(false);
    const metrics = [{ value: 20, label: 'минут' }, { value: '5/5', label: 'упражнений' }, { value: '1 из 2', label: 'за неделю' }];
    return <>
      <Gallery title="Результат" columns={3}>
        <Specimen label="Результат / Карточка" note="выполнено" surface="none" width={361}><div style={{ width: '100%' }}>
          <ResultCard status="done" date="Чт, 3 декабря" plan="Занятие на всё тело" metrics={metrics} note="Тренировка отмечена в календаре." /></div></Specimen>
        <Specimen label="Результат / Карточка" note="частично" surface="none" width={361}><div style={{ width: '100%' }}>
          <ResultCard status="partial" date="Чт, 3 декабря" plan="Занятие на всё тело" metrics={[{ value: '2/5', label: 'упражнений' }, { value: '40%', label: 'комплекса' }, { value: '0 из 2', label: 'за неделю' }]} note="В календаре отмечено частичное выполнение." /></div></Specimen>
        <Specimen label="Результат / Карточка" note="без выполнения" surface="none" width={361}><div style={{ width: '100%' }}>
          <ResultCard status="none" date="Чт, 3 декабря" plan="Занятие на всё тело" completed={0} total={5} note="Можно вернуться к плану и попробовать позже." /></div></Specimen>
      </Gallery>
      <Gallery title="Обратная связь" columns={3}>
        <Specimen label="Обратная связь / Нагрузка" surface="white" width={361}><div style={{ width: '100%' }}><LoadChoice value={load} onChange={setLoad} /></div></Specimen>
        <Specimen label="Карточка · вопрос" surface="none" width={361}><div style={{ width: '100%' }}><FeedbackCard /></div></Specimen>
        <Specimen label="Карточка · что было тяжело" note="2.8.1" surface="none" width={361}><div style={{ width: '100%' }}><FeedbackCard state="details" load="hard" reasons={reasons}
          onReason={r => setReasons(rs => rs.includes(r) ? rs.filter(x => x !== r) : [...rs, r])} /></div></Specimen>
        <Specimen label="Карточка · оценка сохранена" note="2.8.2" surface="none" width={361}><div style={{ width: '100%' }}>
          <FeedbackCard state={editing ? 'question' : 'thanks'} load={load} reasons={reasons} onLoad={value => { setLoad(value); setEditing(false); }}
            onEdit={() => setEditing(true)} next={{ date: 'пт, 4 декабря', title: body.title, meta: body.meta }} />
        </div></Specimen>
      </Gallery>
    </>;
  },
};
