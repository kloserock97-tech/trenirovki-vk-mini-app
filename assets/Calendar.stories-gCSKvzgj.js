import{j as u}from"./jsx-runtime-u17CrQMm.js";import{S as g,b as v,a as i,p as N,c as O}from"./Cards-BVPl0Vno.js";import{r as l}from"./iframe-C_oSOKRA.js";import{G as m,S as n}from"./Icon-BOZ7iAyO.js";import{D as A,a as d,C as T,b as R,M as H,c as W,W as p}from"./Calendar-DPEGBC2l.js";import{c as D,p as j}from"./data-QfM9WYtp.js";import"./Button-DmhfSnGZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-6T5sm3-N.js";const s=O("2026-12-03"),c={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},M=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],G=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],V={title:"Компоненты/Календарь",component:A},y={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:M.map(e=>e[0])},accent:{control:"select",options:G.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},E={name:"Чип даты · все состояния",render:()=>u.jsx(m,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:M.flatMap(([e,a])=>G.map(([t,o])=>u.jsx(n,{label:a,note:o,surface:"white",children:u.jsx(A,{weekday:"чт",date:3,status:e,accent:t})},e+t)))})},h={name:"Неделя",render:()=>{const[e,a]=l.useState(0),[t,o]=l.useState(0),C=i(c,s,e),[f,w]=l.useState(null);return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(p,{period:N(C.map(r=>r.date)),days:C,selected:f,onSelect:r=>w(r.key),direction:t,onPage:r=>{o(r),a(L=>L+r)},onExpand:()=>{},showToday:e!==0||f!=null&&f!=="2026-12-03",onToday:()=>{o(-Math.sign(e)),a(0),w(null)}}),u.jsx("p",{className:"wk-caption",style:{padding:"12px 16px"},children:"Свайп влево/вправо листает недели, потяните ручку вниз — откроется месяц."})]})}},F={name:"Неделя · варианты",render:()=>u.jsxs(m,{title:"Календарь / Неделя",description:"Ручка всегда по центру: кнопка «Сегодня» занимает правую колонку и не сдвигает композицию.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь — декабрь",days:i({},s)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь — декабрь",days:i(c,s)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь — декабрь",days:i(c,s),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь",days:i(c,s,-1),showToday:!0})})]})},x={name:"Месяц",render:()=>{const[e,a]=l.useState("2026-12-03");return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(W,{title:"Декабрь 2026",weeks:v(c,s,2026,11),selected:e,onSelect:t=>a(t.key),onPrev:()=>{},onNext:()=>{}})})}},S={name:"Док дня · варианты",render:()=>u.jsxs(m,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsx(d,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:D.thumb,onOpen:()=>{},onStart:()=>{},onAdd:()=>{}})}),u.jsx(n,{label:"Частично выполнено",surface:"none",width:360,children:u.jsx(d,{variant:"partial",dateLabel:"Выполнено 3 из 4 · сегодня",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",image:j["balance-15"].thumb,onOpen:()=>{},onResume:()=>{},onAdd:()=>{}})}),u.jsx(n,{label:"Два занятия",surface:"none",width:360,children:u.jsx(d,{variant:"double",dateLabel:"Чт, 3 декабря",onAdd:()=>{},children:u.jsxs("div",{className:"wk-session-stack",children:[u.jsx(g,{image:D.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{}}),u.jsx(g,{image:j["balance-15"].thumb,overline:"Сегодня · вечером, в 19:00",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{}})]})})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(d,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"Пропущено",surface:"none",width:360,children:u.jsx(d,{variant:"missed",dateLabel:"Пт, 27 ноября",title:"Занятие на всё тело",caption:"Пропущено · 20 мин",image:D.thumb,onOpen:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(d,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:D.thumb,onOpen:()=>{}})})]})},b={name:"Легенда и баннер режима",render:()=>u.jsxs(m,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(R,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(H,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},B={name:"Раскрытие и сворачивание календаря",render:()=>{const[e,a]=l.useState(!1);return u.jsx(m,{columns:1,children:u.jsx(n,{label:e?"Месяц":"Неделя",surface:"white",children:u.jsx(T,{expanded:e,onClick:()=>a(t=>!t)})})})}},k={name:"Месяц · дата переноса",render:()=>{const[e,a]=l.useState("2026-12-06"),t=v({...c,moved:{"2026-12-03":"2026-12-06"}},s,2026,11);return u.jsx("div",{className:"wk-root",style:{maxWidth:393,padding:12},children:u.jsx(W,{title:"Декабрь 2026",weeks:t,selected:e,onSelect:o=>a(o.key),attention:e==="2026-12-06"?{day:e,text:"Перенесли с 3 декабря на 6 декабря"}:null})})}},X=["Chip","ChipMatrix","Week","WeekStates","Month","Dock","Misc","GestureHint","MovedDay"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...E.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Док дня · варианты',
  render: () => <Gallery title="Календарь / Док дня" columns={2}>
    <Specimen label="Запланировано" surface="none" width={360}><DayDock variant="planned" dateLabel="Чт, 3 декабря · сегодня" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.thumb} onOpen={() => {}} onStart={() => {}} onAdd={() => {}} /></Specimen>
    <Specimen label="Частично выполнено" surface="none" width={360}>
      <DayDock variant="partial" dateLabel="Выполнено 3 из 4 · сегодня" title="Подвижность и баланс" caption="15 мин · 4 упражнения" image={plans['balance-15'].thumb} onOpen={() => {}} onResume={() => {}} onAdd={() => {}} />
    </Specimen>
    <Specimen label="Два занятия" surface="none" width={360}>
      <DayDock variant="double" dateLabel="Чт, 3 декабря" onAdd={() => {}}>
        <div className="wk-session-stack"><SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onClick={() => {}} />
        <SessionRow image={plans['balance-15'].thumb} overline="Сегодня · вечером, в 19:00" title="Подвижность и баланс" caption="15 мин · 4 упражнения" onClick={() => {}} /></div>
      </DayDock>
    </Specimen>
    <Specimen label="Свободный день" surface="none" width={360}><DayDock variant="free" dateLabel="Сб, 5 декабря" title="Нет занятия" caption="День отдыха" /></Specimen>
    <Specimen label="Пропущено" surface="none" width={360}><DayDock variant="missed" dateLabel="Пт, 27 ноября" title="Занятие на всё тело" caption="Пропущено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
  </Gallery>
}`,...S.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...b.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  }
}`,...B.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Месяц · дата переноса',
  render: () => {
    const [selected, setSelected] = useState('2026-12-06');
    const weeks = buildMonth({
      ...planState,
      moved: {
        '2026-12-03': '2026-12-06'
      }
    }, today, 2026, 11);
    return <div className="wk-root" style={{
      maxWidth: 393,
      padding: 12
    }}>
      <MonthCalendar title="Декабрь 2026" weeks={weeks} selected={selected} onSelect={day => setSelected(day.key)} attention={selected === '2026-12-06' ? {
        day: selected,
        text: 'Перенесли с 3 декабря на 6 декабря'
      } : null} />
    </div>;
  }
}`,...k.parameters?.docs?.source}}};export{y as Chip,E as ChipMatrix,S as Dock,B as GestureHint,b as Misc,x as Month,k as MovedDay,h as Week,F as WeekStates,X as __namedExportsOrder,V as default};
