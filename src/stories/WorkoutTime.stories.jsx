import { WorkoutTimeFields, useWorkoutTiming } from '../components/WorkoutTimeFields';
import { Gallery, Specimen } from './Specimen';

export default {
  title: 'Компоненты/Время занятия',
  parameters: { docs: { description: { component: '[Компонент в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1566-1049)' } } },
};

function TimingExample({ time, off = false }) {
  const timing = useWorkoutTiming('2026-12-20', off, time);
  return <WorkoutTimeFields timing={timing} />;
}

export const Selection = {
  name: 'Выбор времени и напоминания',
  render: () => <Gallery columns={2}>
    <Specimen label="Без времени" width={360} surface="white"><div style={{ width: '100%' }}><TimingExample /></div></Specimen>
    <Specimen label="Выбрано 19:00" width={360} surface="white"><div style={{ width: '100%' }}><TimingExample time="19:00" /></div></Specimen>
    <Specimen label="Другое время" width={360} surface="white"><div style={{ width: '100%' }}><TimingExample time="17:45" /></div></Specimen>
    <Specimen label="Напоминания выключены" width={360} surface="white"><div style={{ width: '100%' }}><TimingExample time="19:00" off /></div></Specimen>
  </Gallery>,
};

export const ExactTime = {
  name: 'Точное время на барабанах',
  render: () => <Specimen label="Точное время" width={360} surface="white">
    <div style={{ width: '100%' }}><TimingExample time="17:45" /></div>
  </Specimen>,
};
