import{j as u}from"./jsx-runtime-u17CrQMm.js";import{S as g,C as O,b as A,a as c,p as T,c as R}from"./Cards-Bp_wW-Sf.js";import{I as f}from"./LoadingImage-C5L1Bzye.js";import{r as i}from"./iframe-CmMw5Rds.js";import{G as m,S as n}from"./Icon-BzeixLE-.js";import{D as W,a as s,C as _,b as z,M as I,c as M,W as p}from"./Calendar-BiHzovUi.js";import{c as D,p as w}from"./data-9nK6z3Yx.js";import"./use-transform-NVpH-DUp.js";import"./index-CXHAiFMv.js";import"./preload-helper-PPVm8Dsz.js";const o=R("2026-12-03"),l={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},L=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],N=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],Z={title:"Компоненты/Календарь",component:W},E={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:L.map(e=>e[0])},accent:{control:"select",options:N.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},F={name:"Чип даты · все состояния",render:()=>u.jsx(m,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:L.flatMap(([e,a])=>N.map(([t,r])=>u.jsx(n,{label:a,note:r,surface:"white",children:u.jsx(W,{weekday:"чт",date:3,status:e,accent:t})},e+t)))})},y={name:"Неделя",render:()=>{const[e,a]=i.useState(0),[t,r]=i.useState(0),j=c(l,o,e),[C,v]=i.useState(null);return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(p,{period:T(j.map(d=>d.date)),days:j,selected:C,onSelect:d=>v(d.key),direction:t,onPage:d=>{r(d),a(G=>G+d)},onExpand:()=>{},showToday:e!==0||C!=null&&C!=="2026-12-03",onToday:()=>{r(-Math.sign(e)),a(0),v(null)}}),u.jsx("p",{className:"wk-caption",style:{padding:"12px 16px"},children:"Свайп влево/вправо листает недели, потяните ручку вниз — откроется месяц."})]})}},h={name:"Неделя · варианты",render:()=>u.jsxs(m,{title:"Календарь / Неделя",description:"Ручка всегда по центру: кнопка «Сегодня» занимает правую колонку и не сдвигает композицию.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь — декабрь",days:c({},o)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь — декабрь",days:c(l,o)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь — декабрь",days:c(l,o),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(p,{period:"Ноябрь",days:c(l,o,-1),showToday:!0})})]})},b={name:"Месяц",render:()=>{const[e,a]=i.useState("2026-12-03");return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(M,{title:"Декабрь 2026",weeks:A(l,o,2026,11),selected:e,onSelect:t=>a(t.key),onPrev:()=>{},onNext:()=>{}})})}},B={name:"Док дня · варианты",render:()=>u.jsxs(m,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsx(s,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:D.thumb,onOpen:()=>{},onStart:()=>{},onAdd:()=>{}})}),u.jsx(n,{label:"Частично выполнено",surface:"none",width:360,children:u.jsx(s,{variant:"partial",dateLabel:"Выполнено 3 из 4 · сегодня",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",image:w["balance-15"].thumb,onOpen:()=>{},onResume:()=>{},onAdd:()=>{}})}),u.jsx(n,{label:"Два занятия и отдельный блок отмены",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(s,{variant:"double",dateLabel:"Чт, 3 декабря",iconActions:!0,onAdd:()=>{},children:u.jsxs("div",{className:"wk-session-stack",children:[u.jsx(g,{image:D.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{},action:u.jsxs("div",{className:"wk-session-actions",children:[u.jsx(f,{icon:"play",size:40,corner:"rounded",label:"Начать тренировку"}),u.jsx(f,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})]})}),u.jsx(g,{image:w["balance-15"].thumb,overline:"Сегодня · вечером, в 19:00",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{},action:u.jsx(f,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})})]})}),u.jsx(O,{items:[{id:"one",image:w["body-10"].thumb,title:"Занятие на всё тело",caption:"10 мин",onRestore:()=>{},onDelete:()=>{}}]})]})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(s,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"До составления расписания",surface:"none",width:360,children:u.jsx(s,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Сначала составьте расписание",caption:"После этого можно добавить разовое занятие.",setupLabel:"Составить расписание",onSetup:()=>{}})}),u.jsx(n,{label:"Пропущено",surface:"none",width:360,children:u.jsx(s,{variant:"missed",dateLabel:"Пт, 27 ноября",title:"Занятие на всё тело",caption:"Пропущено · 20 мин",image:D.thumb,onOpen:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(s,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:D.thumb,onOpen:()=>{}})})]})},x={name:"Легенда и баннер режима",render:()=>u.jsxs(m,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(z,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(I,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},S={name:"Раскрытие и сворачивание календаря",render:()=>{const[e,a]=i.useState(!1);return u.jsx(m,{columns:1,children:u.jsx(n,{label:e?"Месяц":"Неделя",surface:"white",children:u.jsx(_,{expanded:e,onClick:()=>a(t=>!t)})})})}},k={name:"Месяц · дата переноса",render:()=>{const[e,a]=i.useState("2026-12-06"),t=A({...l,moved:{"2026-12-03":"2026-12-06"}},o,2026,11);return u.jsx("div",{className:"wk-root",style:{maxWidth:393,padding:12},children:u.jsx(M,{title:"Декабрь 2026",weeks:t,selected:e,onSelect:r=>a(r.key),attention:e==="2026-12-06"?{day:e,text:"Перенесли с 3 декабря на 6 декабря"}:null})})}},$=["Chip","ChipMatrix","Week","WeekStates","Month","Dock","Misc","GestureHint","MovedDay"];E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...F.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Док дня · варианты',
  render: () => <Gallery title="Календарь / Док дня" columns={2}>
    <Specimen label="Запланировано" surface="none" width={360}><DayDock variant="planned" dateLabel="Чт, 3 декабря · сегодня" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.thumb} onOpen={() => {}} onStart={() => {}} onAdd={() => {}} /></Specimen>
    <Specimen label="Частично выполнено" surface="none" width={360}>
      <DayDock variant="partial" dateLabel="Выполнено 3 из 4 · сегодня" title="Подвижность и баланс" caption="15 мин · 4 упражнения" image={plans['balance-15'].thumb} onOpen={() => {}} onResume={() => {}} onAdd={() => {}} />
    </Specimen>
    <Specimen label="Два занятия и отдельный блок отмены" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{
        width: '100%'
      }}>
        <DayDock variant="double" dateLabel="Чт, 3 декабря" iconActions onAdd={() => {}}>
          <div className="wk-session-stack">
            <SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onClick={() => {}} action={<div className="wk-session-actions">
                <IconButton icon="play" size={40} corner="rounded" label="Начать тренировку" />
                <IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />
              </div>} />
            <SessionRow image={plans['balance-15'].thumb} overline="Сегодня · вечером, в 19:00" title="Подвижность и баланс" caption="15 мин · 4 упражнения" onClick={() => {}} action={<IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />} />
          </div>
        </DayDock>
        <CancelledList items={[{
          id: 'one',
          image: plans['body-10'].thumb,
          title: 'Занятие на всё тело',
          caption: '10 мин',
          onRestore: () => {},
          onDelete: () => {}
        }]} />
      </div>
    </Specimen>
    <Specimen label="Свободный день" surface="none" width={360}><DayDock variant="free" dateLabel="Сб, 5 декабря" title="Нет занятия" caption="День отдыха" /></Specimen>
    <Specimen label="До составления расписания" surface="none" width={360}>
      <DayDock variant="free" dateLabel="Сб, 5 декабря" title="Сначала составьте расписание" caption="После этого можно добавить разовое занятие." setupLabel="Составить расписание" onSetup={() => {}} />
    </Specimen>
    <Specimen label="Пропущено" surface="none" width={360}><DayDock variant="missed" dateLabel="Пт, 27 ноября" title="Занятие на всё тело" caption="Пропущено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
  </Gallery>
}`,...B.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  }
}`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};export{E as Chip,F as ChipMatrix,B as Dock,S as GestureHint,x as Misc,b as Month,k as MovedDay,y as Week,h as WeekStates,$ as __namedExportsOrder,Z as default};
