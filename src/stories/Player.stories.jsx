import { useState } from 'react';
import { Gallery, Specimen } from './Specimen';
import { ControlButton, Counter, ExerciseProgress, NextExercise, PlayerControls, PlayerMedia, PlayerSkeleton, ProgressSegment, TechniqueHint } from '../components/Player';
import { FeedbackCard, LoadChoice } from '../components/Feedback';
import { plans } from '../data';

const body = plans['body-20'];

export default { title: 'Компоненты/Плеер и обратная связь' };

export const Player = {
  name: 'Плеер · все части',
  render: () => <>
    <Gallery title="Прогресс" columns={3}>
      <Specimen label="Плеер / Сегмент" note="выполнен · текущий · впереди" surface="white" width={300}>
        <div style={{ display: 'flex', gap: 4, width: 240 }}><ProgressSegment state="done" /><ProgressSegment state="current" value={0.5} /><ProgressSegment /></div>
      </Specimen>
      <Specimen label="Плеер / Прогресс упражнений" note="2 из 5" surface="white" width={360}><div style={{ width: 320 }}><ExerciseProgress total={5} current={1} value={0.4} /></div></Specimen>
    </Gallery>
    <Gallery title="Счётчик" columns={3}>
      <Specimen label="Повторы" surface="white"><Counter type="reps" value={8} unit="раз" label="2 подхода" /></Specimen>
      <Specimen label="Таймер" surface="white"><Counter type="timer" value={14} unit="сек" progress={0.3} /></Specimen>
      <Specimen label="Отдых" surface="white"><Counter type="rest" value={30} unit="сек" progress={0.6} label="Отдых" /></Specimen>
    </Gallery>
    <Gallery title="Управление" columns={4}>
      <Specimen label="Кнопка управления" note="обычная / основная" surface="white"><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><ControlButton icon="next" label="Дальше" /><ControlButton primary icon="pause" label="Пауза" /></div></Specimen>
      <Specimen label="Панель · идёт" surface="white" width={300}><PlayerControls state="playing" onPrev={() => {}} /></Specimen>
      <Specimen label="Панель · пауза" surface="white" width={300}><PlayerControls state="paused" onPrev={() => {}} /></Specimen>
      <Specimen label="Панель · последнее" surface="white" width={300}><div style={{ width: '100%' }}><PlayerControls state="last" /></div></Specimen>
    </Gallery>
    <Gallery title="Подсказки" columns={2}>
      <Specimen label="Плеер / Следующее упражнение" surface="white" width={361}><div style={{ width: '100%' }}><NextExercise image={body.moves[1].poster} title={body.moves[1].name} dose={body.moves[1].dose} /></div></Specimen>
      <Specimen label="Плеер / Подсказка техники" surface="white" width={361}><div style={{ width: '100%' }}><TechniqueHint>Как выполнять</TechniqueHint></div></Specimen>
    </Gallery>
    <Gallery title="Медиа" columns={4}>
      <Specimen label="Готово" surface="none" width={240}><PlayerMedia image={body.moves[0].poster} gif={body.moves[0].gif} /></Specimen>
      <Specimen label="Загрузка" surface="none" width={240}><PlayerMedia state="loading" /></Specimen>
      <Specimen label="Ошибка" surface="none" width={240}><PlayerMedia state="error" onRetry={() => {}} /></Specimen>
      <Specimen label="Плеер / Лист · скелетон" surface="white" width={240}><div style={{ width: '100%' }}><PlayerSkeleton /></div></Specimen>
    </Gallery>
  </>,
};

export const Feedback = {
  name: 'Обратная связь',
  render: () => {
    const [load, setLoad] = useState('ok');
    const [reasons, setReasons] = useState(['Непонятная техника']);
    return <Gallery title="Обратная связь" columns={3}>
      <Specimen label="Обратная связь / Нагрузка" surface="white" width={361}><div style={{ width: '100%' }}><LoadChoice value={load} onChange={setLoad} /></div></Specimen>
      <Specimen label="Карточка · вопрос" surface="none" width={361}><div style={{ width: '100%' }}><FeedbackCard onSkip={() => {}} /></div></Specimen>
      <Specimen label="Карточка · уточнение" surface="none" width={361}><div style={{ width: '100%' }}><FeedbackCard state="details" load="hard" reasons={reasons}
        onReason={r => setReasons(rs => rs.includes(r) ? rs.filter(x => x !== r) : [...rs, r])} /></div></Specimen>
      <Specimen label="Карточка · спасибо" surface="none" width={361}><div style={{ width: '100%' }}><FeedbackCard state="thanks" /></div></Specimen>
    </Gallery>;
  },
};
