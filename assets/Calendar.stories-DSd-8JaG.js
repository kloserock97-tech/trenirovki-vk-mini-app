import{j as u}from"./jsx-runtime-u17CrQMm.js";import{S as L,C as z,b as W,m as O,a as F,p as H,c as _}from"./Cards-CDnA-WnA.js";import{I as A}from"./Button-CWapNu7e.js";import{r as d}from"./iframe-V7kRmsZi.js";import{G as x,S as n}from"./Icon-CtgJXVn3.js";import{D as G,a as p,C as T,b as P,M as J,c as N,W as E}from"./Calendar-Dz-LqeuA.js";import{c as b,p as M}from"./data-Bb56S4C9.js";import"./LoadingImage-K83uM1Cn.js";import"./use-transform-CXMv-MbP.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./Popup-Tc_IO6Kk.js";const o=_("2026-12-03"),m={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},R=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],Y=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],a4={title:"Компоненты/Календарь",component:G},B={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:R.map(e=>e[0])},accent:{control:"select",options:Y.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},S={name:"Чип даты · все состояния",render:()=>u.jsx(x,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:R.flatMap(([e,t])=>Y.map(([a,r])=>u.jsx(n,{label:t,note:r,surface:"white",children:u.jsx(G,{weekday:"чт",date:3,status:e,accent:a})},e+a)))})},f={name:"Неделя",render:()=>{const[e,t]=d.useState(0),[a,r]=d.useState(0),D=F(m,o,e),[l,i]=d.useState(null),[y,c]=d.useState(!1),h=D.find(s=>s.key===l)?.date??D[3].date;return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(E,{period:H(D.map(s=>s.date)),days:D,selected:l,onSelect:s=>i(s.key),direction:a,onPage:s=>{r(s),t(I=>I+s)},expanded:y,onExpand:()=>c(!0),showToday:e!==0||l!=null&&l!=="2026-12-03",onToday:()=>{r(-Math.sign(e)),t(0),i(null)}}),y&&u.jsxs(u.Fragment,{children:[u.jsx(N,{title:O[h.getMonth()]+" "+h.getFullYear(),weeks:W(m,o,h.getFullYear(),h.getMonth()),selected:l??"2026-12-03",onSelect:s=>i(s.key)}),u.jsx("div",{style:{display:"grid",justifyItems:"center"},children:u.jsx(T,{expanded:!0,onClick:()=>c(!1)})})]})]})}},k={name:"Неделя · варианты",render:()=>u.jsxs(x,{title:"Календарь / Неделя",description:"Кнопка «Сегодня» появляется рядом с заголовком. Ручка остаётся по центру под датами.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(E,{period:"Ноябрь — декабрь",days:F({},o)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(E,{period:"Ноябрь — декабрь",days:F(m,o)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(E,{period:"Ноябрь — декабрь",days:F(m,o),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(E,{period:"Ноябрь",days:F(m,o,-1),showToday:!0})})]})},C={name:"Месяц",render:()=>{const[e,t]=d.useState("2026-12-03"),[a,r]=d.useState(0),[D,l]=d.useState(0),i=new Date(o.getFullYear(),o.getMonth()+a,1),y=c=>{l(c),r(h=>h+c)};return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(N,{title:O[i.getMonth()]+" "+i.getFullYear(),weeks:W(m,o,i.getFullYear(),i.getMonth()),selected:e,direction:D,onSelect:c=>t(c.key),onPrev:()=>y(-1),onNext:()=>y(1)})})}},g={name:"Док дня · варианты",parameters:{docs:{description:{story:"[Просмотр даты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=936-2)"}}},render:()=>u.jsxs(x,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsx(p,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:b.thumb,onOpen:()=>{},onStart:()=>{},onAdd:()=>{}})}),u.jsx(n,{label:"Частично выполнено",surface:"none",width:360,children:u.jsx(p,{variant:"partial",dateLabel:"Выполнено 3 из 4 · сегодня",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",image:M["balance-15"].thumb,onOpen:()=>{},onResume:()=>{},onAdd:()=>{}})}),u.jsx(n,{label:"Два занятия и отдельный блок отмены",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(p,{variant:"double",dateLabel:"Чт, 3 декабря",iconActions:!0,onAdd:()=>{},children:u.jsxs("div",{className:"wk-session-stack",children:[u.jsx(L,{image:b.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{},action:u.jsxs("div",{className:"wk-session-actions",children:[u.jsx(A,{icon:"play",size:40,corner:"rounded",label:"Начать тренировку"}),u.jsx(A,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})]})}),u.jsx(L,{image:M["balance-15"].thumb,overline:"Сегодня · вечером, в 19:00",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{},action:u.jsx(A,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})})]})}),u.jsx(z,{items:[{id:"one",image:M["body-10"].thumb,title:"Занятие на всё тело",caption:"10 мин",onRestore:()=>{},onDelete:()=>{}}]})]})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(p,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"До составления расписания",surface:"none",width:360,children:u.jsx(p,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Сначала составьте расписание",caption:"После этого можно добавить разовое занятие.",setupLabel:"Составить расписание",onSetup:()=>{}})}),u.jsx(n,{label:"Пропущено · только перенос",surface:"none",width:360,children:u.jsx(p,{variant:"missed",dateLabel:"Пропущено · чт, 10 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:b.thumb,onMove:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(p,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:b.thumb,onOpen:()=>{}})})]})},w={name:"Легенда и баннер режима",render:()=>u.jsxs(x,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(P,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(J,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},v={name:"Раскрытие и сворачивание календаря",render:()=>{const[e,t]=d.useState(!1);return u.jsx(x,{columns:1,children:u.jsx(n,{label:e?"Месяц":"Неделя",surface:"white",children:u.jsx(T,{expanded:e,onClick:()=>t(a=>!a)})})})}},j={name:"Месяц · дата переноса",render:()=>{const[e,t]=d.useState("2026-12-06"),a=W({...m,moved:{"2026-12-03":"2026-12-06"}},o,2026,11);return u.jsx("div",{className:"wk-root",style:{maxWidth:393,padding:12},children:u.jsx(N,{title:"Декабрь 2026",weeks:a,selected:e,onSelect:r=>t(r.key),attention:e==="2026-12-06"?{day:e,text:"Перенесли с 3 декабря на 6 декабря"}:null})})}},s4=["Chip","ChipMatrix","Week","WeekStates","Month","Dock","Misc","GestureHint","MovedDay"];B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Неделя',
  render: () => {
    const [offset, setOffset] = useState(0);
    const [dir, setDir] = useState(0);
    const days = buildWeek(planState, today, offset);
    const [selected, setSelected] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const month = days.find(day => day.key === selected)?.date ?? days[3].date;
    return <div className="wk-root" style={{
      maxWidth: 393,
      background: 'var(--wk-bg-screen)',
      paddingBottom: 24
    }}>
      <WeekStrip period={periodTitle(days.map(d => d.date))} days={days} selected={selected} onSelect={d => setSelected(d.key)} direction={dir} onPage={d => {
        setDir(d);
        setOffset(o => o + d);
      }} expanded={expanded} onExpand={() => setExpanded(true)} showToday={offset !== 0 || selected != null && selected !== '2026-12-03'} onToday={() => {
        setDir(-Math.sign(offset));
        setOffset(0);
        setSelected(null);
      }} />
      {expanded && <>
        <MonthCalendar title={monthNominative[month.getMonth()] + ' ' + month.getFullYear()} weeks={buildMonth(planState, today, month.getFullYear(), month.getMonth())} selected={selected ?? '2026-12-03'} onSelect={day => setSelected(day.key)} />
        <div style={{
          display: 'grid',
          justifyItems: 'center'
        }}><CalendarHandle expanded onClick={() => setExpanded(false)} /></div>
      </>}
    </div>;
  }
}`,...f.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Неделя · варианты',
  render: () => <Gallery title="Календарь / Неделя" description="Кнопка «Сегодня» появляется рядом с заголовком. Ручка остаётся по центру под датами." columns={2}>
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
}`,...k.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Месяц',
  render: () => {
    const [selected, setSelected] = useState('2026-12-03');
    const [offset, setOffset] = useState(0);
    const [direction, setDirection] = useState(0);
    const date = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const page = delta => {
      setDirection(delta);
      setOffset(value => value + delta);
    };
    return <div className="wk-root" style={{
      maxWidth: 393,
      display: 'grid',
      gap: 12
    }}>
      <MonthCalendar title={monthNominative[date.getMonth()] + ' ' + date.getFullYear()} weeks={buildMonth(planState, today, date.getFullYear(), date.getMonth())} selected={selected} direction={direction} onSelect={d => setSelected(d.key)} onPrev={() => page(-1)} onNext={() => page(1)} />
    </div>;
  }
}`,...C.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Док дня · варианты',
  parameters: {
    docs: {
      description: {
        story: '[Просмотр даты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=936-2)'
      }
    }
  },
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
    <Specimen label="Пропущено · только перенос" surface="none" width={360}><DayDock variant="missed" dateLabel="Пропущено · чт, 10 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.thumb} onMove={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
  </Gallery>
}`,...g.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  }
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};export{B as Chip,S as ChipMatrix,g as Dock,v as GestureHint,w as Misc,C as Month,j as MovedDay,f as Week,k as WeekStates,s4 as __namedExportsOrder,a4 as default};
