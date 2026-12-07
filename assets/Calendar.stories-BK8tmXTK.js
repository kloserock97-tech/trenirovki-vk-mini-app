import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as S}from"./iframe-D6ed7AKI.js";import{G as b,S as n}from"./Icon-xVD9aPXw.js";import{D as C,a as i,C as A,M as v,b as W,W as r}from"./Calendar-Br6jT2cS.js";import{b as M,a as d,p as O,c as T}from"./calendar-C0_g4wGt.js";import{c as x}from"./data-D4pAwzC1.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C9ToT-Aa.js";import"./index-DHQDhS3v.js";const o=T("2026-12-03"),c={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},w=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],g=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],I={title:"Компоненты/Календарь",component:C},p={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:w.map(e=>e[0])},accent:{control:"select",options:g.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},m={name:"Чип даты · все состояния",render:()=>u.jsx(b,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:w.flatMap(([e,a])=>g.map(([t,l])=>u.jsx(n,{label:a,note:l,surface:"white",children:u.jsx(C,{weekday:"чт",date:3,status:e,accent:t})},e+t)))})},D={name:"Неделя",render:()=>{const[e,a]=S.useState(0),[t,l]=S.useState(0),f=d(c,o,e),[h,k]=S.useState(null);return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(r,{period:O(f.map(s=>s.date)),days:f,selected:h,onSelect:s=>k(s.key),direction:t,onPage:s=>{l(s),a(j=>j+s)},onExpand:()=>{},showToday:e!==0||h!=null&&h!=="2026-12-03",onToday:()=>{l(-Math.sign(e)),a(0),k(null)}}),u.jsx("p",{className:"wk-caption",style:{padding:"12px 16px"},children:"Свайп влево/вправо листает недели, потяните ручку вниз — откроется месяц."})]})}},y={name:"Неделя · варианты",render:()=>u.jsxs(b,{title:"Календарь / Неделя",description:"Ручка всегда по центру: кнопка «Сегодня» занимает правую колонку и не сдвигает композицию.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь — декабрь",days:d({},o)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь — декабрь",days:d(c,o)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь — декабрь",days:d(c,o),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь",days:d(c,o,-1),showToday:!0})})]})},E={name:"Месяц",render:()=>{const[e,a]=S.useState("2026-12-03");return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(W,{title:"Декабрь 2026",weeks:M(c,o,2026,11),selected:e,onSelect:t=>a(t.key),onPrev:()=>{},onNext:()=>{}})})}},B={name:"Док дня · варианты",render:()=>u.jsxs(b,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsx(i,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:x.body,onOpen:()=>{},onStart:()=>{}})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(i,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"Пропущено",surface:"none",width:360,children:u.jsx(i,{variant:"missed",dateLabel:"Пт, 27 ноября",title:"Занятие на всё тело",caption:"Пропущено · 20 мин",image:x.body,onOpen:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(i,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:x.body,onOpen:()=>{}})})]})},F={name:"Легенда и баннер режима",render:()=>u.jsxs(b,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(A,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(v,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},J=["Chip","ChipMatrix","Week","WeekStates","Month","Dock","Misc"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты',
  args: {
    weekday: 'чт',
    date: 3,
    status: 'planned',
    accent: 'none',
    kind: 'body'
  },
  argTypes: {
    status: {
      control: 'select',
      options: statuses.map(s => s[0])
    },
    accent: {
      control: 'select',
      options: accents.map(a => a[0])
    },
    kind: {
      control: 'inline-radio',
      options: ['body', 'balance']
    }
  },
  decorators: [Story => <div className="wk-root" style={{
    background: '#fff',
    padding: 24,
    borderRadius: 20,
    display: 'inline-block'
  }}><Story /></div>]
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...m.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Неделя',
  render: () => {
    const [offset, setOffset] = useState(0);
    const [dir, setDir] = useState(0);
    const days = buildWeek(planState, today, offset);
    const [selected, setSelected] = useState(null);
    return <div className="wk-root" style={{
      maxWidth: 393,
      background: 'var(--wk-bg-screen)',
      paddingBottom: 24
    }}>
      <WeekStrip period={periodTitle(days.map(d => d.date))} days={days} selected={selected} onSelect={d => setSelected(d.key)} direction={dir} onPage={d => {
        setDir(d);
        setOffset(o => o + d);
      }} onExpand={() => {}} showToday={offset !== 0 || selected != null && selected !== '2026-12-03'} onToday={() => {
        setDir(-Math.sign(offset));
        setOffset(0);
        setSelected(null);
      }} />
      <p className="wk-caption" style={{
        padding: '12px 16px'
      }}>Свайп влево/вправо листает недели, потяните ручку вниз — откроется месяц.</p>
    </div>;
  }
}`,...D.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Неделя · варианты',
  render: () => <Gallery title="Календарь / Неделя" description="Ручка всегда по центру: кнопка «Сегодня» занимает правую колонку и не сдвигает композицию." columns={2}>
    <Specimen label="До настройки" note="только сегодняшний день" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek({}, today)} />
    </Specimen>
    <Specimen label="План Чт + Пт" note="прошлое и будущее" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek(planState, today)} />
    </Specimen>
    <Specimen label="Выбран другой день" note="кнопка «Сегодня» справа" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek(planState, today)} selected="2026-12-04" showToday />
    </Specimen>
    <Specimen label="Прошлая неделя" note="выполнено и частично" surface="none" width={393}>
      <WeekStrip period="Ноябрь" days={buildWeek(planState, today, -1)} showToday />
    </Specimen>
  </Gallery>
}`,...y.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Месяц',
  render: () => {
    const [selected, setSelected] = useState('2026-12-03');
    return <div className="wk-root" style={{
      maxWidth: 393,
      display: 'grid',
      gap: 12
    }}>
      <MonthCalendar title="Декабрь 2026" weeks={buildMonth(planState, today, 2026, 11)} selected={selected} onSelect={d => setSelected(d.key)} onPrev={() => {}} onNext={() => {}} />
    </div>;
  }
}`,...E.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Док дня · варианты',
  render: () => <Gallery title="Календарь / Док дня" columns={2}>
    <Specimen label="Запланировано" surface="none" width={360}><DayDock variant="planned" dateLabel="Чт, 3 декабря · сегодня" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.body} onOpen={() => {}} onStart={() => {}} /></Specimen>
    <Specimen label="Свободный день" surface="none" width={360}><DayDock variant="free" dateLabel="Сб, 5 декабря" title="Нет занятия" caption="День отдыха" /></Specimen>
    <Specimen label="Пропущено" surface="none" width={360}><DayDock variant="missed" dateLabel="Пт, 27 ноября" title="Занятие на всё тело" caption="Пропущено · 20 мин" image={covers.body} onOpen={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.body} onOpen={() => {}} /></Specimen>
  </Gallery>
}`,...B.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...F.parameters?.docs?.source}}};export{p as Chip,m as ChipMatrix,B as Dock,F as Misc,E as Month,D as Week,y as WeekStates,J as __namedExportsOrder,I as default};
