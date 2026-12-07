import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as c}from"./iframe-Ds7XhV_I.js";import{G as i,S as n}from"./Icon-BtDmaIfO.js";import{D as w,a as m,C as v,b as W,M,c as G,W as r}from"./Calendar-C2v6DZk3.js";import{b as O,a as d,p as T,c as L}from"./calendar-C0_g4wGt.js";import{c as f}from"./data-D4pAwzC1.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-DuKnbxsc.js";import"./index-ConxJyX6.js";const o=L("2026-12-03"),l={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},g=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],j=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],K={title:"Компоненты/Календарь",component:w},D={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:g.map(e=>e[0])},accent:{control:"select",options:j.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},y={name:"Чип даты · все состояния",render:()=>u.jsx(i,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:g.flatMap(([e,a])=>j.map(([t,p])=>u.jsx(n,{label:a,note:p,surface:"white",children:u.jsx(w,{weekday:"чт",date:3,status:e,accent:t})},e+t)))})},E={name:"Неделя",render:()=>{const[e,a]=c.useState(0),[t,p]=c.useState(0),k=d(l,o,e),[b,C]=c.useState(null);return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(r,{period:T(k.map(s=>s.date)),days:k,selected:b,onSelect:s=>C(s.key),direction:t,onPage:s=>{p(s),a(A=>A+s)},onExpand:()=>{},showToday:e!==0||b!=null&&b!=="2026-12-03",onToday:()=>{p(-Math.sign(e)),a(0),C(null)}}),u.jsx("p",{className:"wk-caption",style:{padding:"12px 16px"},children:"Свайп влево/вправо листает недели, потяните ручку вниз — откроется месяц."})]})}},x={name:"Неделя · варианты",render:()=>u.jsxs(i,{title:"Календарь / Неделя",description:"Ручка всегда по центру: кнопка «Сегодня» занимает правую колонку и не сдвигает композицию.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь — декабрь",days:d({},o)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь — декабрь",days:d(l,o)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь — декабрь",days:d(l,o),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(r,{period:"Ноябрь",days:d(l,o,-1),showToday:!0})})]})},B={name:"Месяц",render:()=>{const[e,a]=c.useState("2026-12-03");return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(G,{title:"Декабрь 2026",weeks:O(l,o,2026,11),selected:e,onSelect:t=>a(t.key),onPrev:()=>{},onNext:()=>{}})})}},F={name:"Док дня · варианты",render:()=>u.jsxs(i,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsx(m,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:f.body,onOpen:()=>{},onStart:()=>{}})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(m,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"Пропущено",surface:"none",width:360,children:u.jsx(m,{variant:"missed",dateLabel:"Пт, 27 ноября",title:"Занятие на всё тело",caption:"Пропущено · 20 мин",image:f.body,onOpen:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(m,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:f.body,onOpen:()=>{}})})]})},S={name:"Легенда и баннер режима",render:()=>u.jsxs(i,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(W,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(M,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},h={name:"Раскрытие и сворачивание календаря",render:()=>{const[e,a]=c.useState(!1);return u.jsx(i,{columns:1,children:u.jsx(n,{label:e?"Месяц":"Неделя",surface:"white",children:u.jsx(v,{expanded:e,onClick:()=>a(t=>!t)})})})}},Q=["Chip","ChipMatrix","Week","WeekStates","Month","Dock","Misc","GestureHint"];D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...y.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Док дня · варианты',
  render: () => <Gallery title="Календарь / Док дня" columns={2}>
    <Specimen label="Запланировано" surface="none" width={360}><DayDock variant="planned" dateLabel="Чт, 3 декабря · сегодня" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.body} onOpen={() => {}} onStart={() => {}} /></Specimen>
    <Specimen label="Свободный день" surface="none" width={360}><DayDock variant="free" dateLabel="Сб, 5 декабря" title="Нет занятия" caption="День отдыха" /></Specimen>
    <Specimen label="Пропущено" surface="none" width={360}><DayDock variant="missed" dateLabel="Пт, 27 ноября" title="Занятие на всё тело" caption="Пропущено · 20 мин" image={covers.body} onOpen={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.body} onOpen={() => {}} /></Specimen>
  </Gallery>
}`,...F.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...S.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  }
}`,...h.parameters?.docs?.source}}};export{D as Chip,y as ChipMatrix,F as Dock,h as GestureHint,S as Misc,B as Month,E as Week,x as WeekStates,Q as __namedExportsOrder,K as default};
