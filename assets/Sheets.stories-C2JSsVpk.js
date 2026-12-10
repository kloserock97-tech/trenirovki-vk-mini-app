import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-CTGl23E7.js";import{G as w,S as e}from"./Icon-CK87Z3lb.js";import{S,W as v,a as B,b as c,c as E,d as p,O as y,A as x,e as A,C as b,D as d,f as C}from"./Sheet-tHFN5iJ3.js";import"./Account-Dr-yjS24.js";import{c as r}from"./data-B_KBzNPE.js";import{R as g,r as k}from"./ReminderModeOptions-1fU7Me9k.js";import{w as N,d as R}from"./calendar-DjPQBABd.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./LoadingImage-CBLfRNkx.js";import"./use-transform-fvxhLyLF.js";import"./use-reduced-motion-CrCn9i99.js";import"./Button-C4hVsl4E.js";import"./Popup-ChFxZlRo.js";import"./use-drag-controls-UT_ALiG9.js";import"./index-D5fjDd-E.js";import"./Cards-v0yTsYGy.js";import"./Screen-QneDlNPo.js";const Z={title:"Компоненты/Шторки"},a={name:"Шторка · сборка",parameters:{docs:{description:{story:"[Вложенные шторки и подтверждение в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-19067)"}}},render:()=>{const[n,f]=m.useState([3]),[D,F]=m.useState("both"),[i,l]=m.useState(!1);return u.jsx("div",{className:"wk-root",style:{width:393,background:"#3a3a3a",paddingTop:80,borderRadius:32,overflow:"hidden"},children:u.jsx(S,{inline:!0,title:i?"Напоминания":"Расписание",onBack:i?()=>l(!1):void 0,onClose:i?()=>l(!1):void 0,footer:!i&&u.jsx(E,{primary:"Сохранить расписание",disabled:!n.length}),children:i?u.jsx(g,{detailed:!0,selected:D,onSelect:t=>{F(t),l(!1)}}):u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"wk-sheet-section",children:[u.jsx("h3",{children:"В какие дни занимаемся?"}),u.jsx("p",{className:"wk-secondary-sm",children:"Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними."})]}),u.jsxs("div",{className:"wk-weekday-block",children:[u.jsx("div",{className:"wk-weekdays",children:N.map((t,s)=>u.jsx(v,{label:t,fullLabel:R[s],selected:n.includes(s),onToggle:()=>f(h=>h.includes(s)?h.filter(j=>j!==s):[...h,s])},t))}),u.jsx(B,{active:n.length===1&&n[0]===3,column:3})]}),u.jsxs("div",{children:[u.jsx(c,{label:"Комплекс",value:"Занятие на всё тело · 20 мин",image:r.body}),u.jsx(c,{label:"Напоминания",value:k.find(t=>t.id===D).label,icon:"profile-bell",onClick:()=>l(!0),divider:!1})]})]})})})}},o={name:"Части шторки",render:()=>u.jsxs(u.Fragment,{children:[u.jsxs(w,{title:"Заголовок и футер",columns:2,children:[u.jsx(e,{label:"Шторка v2 / Заголовок",note:"с разделителем",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(p,{title:"Техника упражнения",onClose:()=>{}})})}),u.jsx(e,{label:"Шторка v2 / Заголовок",note:"без разделителя",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(p,{title:"Подобрать комплекс",onClose:()=>{},divider:!1})})}),u.jsx(e,{label:"Шторка v2 / Вложенный заголовок",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(p,{title:"Напоминания",onBack:()=>{},onClose:()=>{}})})}),u.jsx(e,{label:"Шторка v2 / Футер",note:"одна кнопка",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(E,{primary:"Понятно"})})}),u.jsx(e,{label:"Шторка v2 / Футер",note:"без разделителя",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(E,{primary:"Перенести занятие",divider:!1})})})]}),u.jsxs(w,{title:"Строки",columns:2,children:[u.jsx(e,{label:"Шторка v2 / Опция",note:"обычная",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(y,{title:"Подвижность и баланс",caption:"Суставы, равновесие",name:"a"})})}),u.jsx(e,{label:"Шторка v2 / Опция",note:"выбрана, с обложкой",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(y,{title:"Занятие на всё тело",caption:"Основные группы мышц",image:r.body,selected:!0,name:"b"})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"иконка + шеврон",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(c,{label:"Расписание",value:"Чт, Пт"})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"обложка + шеврон",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(c,{label:"Комплекс",value:"Занятие на всё тело · 20 мин",image:r.body})})}),u.jsx(e,{label:"Шторка v2 / Действие",note:"обычное и опасное",surface:"white",width:360,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(x,{icon:"calendar",title:"Перенести на другой день",caption:"Покажем свободные дни рядом"}),u.jsx(x,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0})]})}),u.jsx(e,{label:"Шторка v2 / Занятие",note:"сводка в шторках переноса и управления",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(A,{image:r.thumb,overline:"Чт, 3 декабря",title:"Занятие на всё тело",caption:"Запланировано · 20 мин"})})})]}),u.jsxs(w,{title:"Выбор",columns:4,children:[u.jsx(e,{label:"День недели",note:"обычный / выбран",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(v,{label:"Ср"}),u.jsx(v,{label:"Чт",selected:!0})]})}),u.jsx(e,{label:"Чип выбора",note:"обычный / выбран",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(b,{children:"10 минут"}),u.jsx(b,{selected:!0,children:"20 минут"})]})}),u.jsx(e,{label:"Дата",note:"занята / свободна / выбрана / другой",surface:"white",width:360,children:u.jsxs("div",{className:"wk-date-options",style:{width:"100%"},children:[u.jsx(d,{weekday:"Пт",date:4,state:"busy"}),u.jsx(d,{weekday:"Сб",date:5}),u.jsx(d,{weekday:"Вс",date:6,state:"selected"}),u.jsx(d,{state:"other"})]})}),u.jsx(e,{label:"Подсказка выбора",note:"со стрелкой",surface:"white",width:340,children:u.jsx(C,{children:"Начнём с сегодня — добавьте ещё день"})})]})]})},$=["Anatomy","Parts"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Шторка · сборка',
  parameters: {
    docs: {
      description: {
        story: '[Вложенные шторки и подтверждение в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-19067)'
      }
    }
  },
  render: () => {
    const [days, setDays] = useState([3]);
    const [rem, setRem] = useState('both');
    const [nested, setNested] = useState(false);
    return <div className="wk-root" style={{
      width: 393,
      background: '#3a3a3a',
      paddingTop: 80,
      borderRadius: 32,
      overflow: 'hidden'
    }}>
      <Sheet inline title={nested ? 'Напоминания' : 'Расписание'} onBack={nested ? () => setNested(false) : undefined} onClose={nested ? () => setNested(false) : undefined} footer={!nested && <SheetFooter primary="Сохранить расписание" disabled={!days.length} />}>
        {nested ? <ReminderModeOptions detailed selected={rem} onSelect={id => {
          setRem(id);
          setNested(false);
        }} /> : <>
        <div className="wk-sheet-section"><h3>В какие дни занимаемся?</h3><p className="wk-secondary-sm">Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними.</p></div>
        <div className="wk-weekday-block">
          <div className="wk-weekdays">{weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)} onToggle={() => setDays(ds => ds.includes(i) ? ds.filter(x => x !== i) : [...ds, i])} />)}</div>
          <ScheduleTip active={days.length === 1 && days[0] === 3} column={3} />
        </div>
        <div>
          <SettingRow label="Комплекс" value="Занятие на всё тело · 20 мин" image={covers.body} />
          <SettingRow label="Напоминания" value={reminderModes.find(mode => mode.id === rem).label} icon="profile-bell" onClick={() => setNested(true)} divider={false} />
        </div>
        </>}
      </Sheet>
    </div>;
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Части шторки',
  render: () => <>
    <Gallery title="Заголовок и футер" columns={2}>
      <Specimen label="Шторка v2 / Заголовок" note="с разделителем" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetHeader title="Техника упражнения" onClose={() => {}} /></div></Specimen>
      <Specimen label="Шторка v2 / Заголовок" note="без разделителя" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetHeader title="Подобрать комплекс" onClose={() => {}} divider={false} /></div></Specimen>
      <Specimen label="Шторка v2 / Вложенный заголовок" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetHeader title="Напоминания" onBack={() => {}} onClose={() => {}} /></div></Specimen>
      <Specimen label="Шторка v2 / Футер" note="одна кнопка" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetFooter primary="Понятно" /></div></Specimen>
      <Specimen label="Шторка v2 / Футер" note="без разделителя" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetFooter primary="Перенести занятие" divider={false} /></div></Specimen>
    </Gallery>
    <Gallery title="Строки" columns={2}>
      <Specimen label="Шторка v2 / Опция" note="обычная" surface="white" width={360}><div style={{
          width: '100%'
        }}><OptionRow title="Подвижность и баланс" caption="Суставы, равновесие" name="a" /></div></Specimen>
      <Specimen label="Шторка v2 / Опция" note="выбрана, с обложкой" surface="white" width={360}><div style={{
          width: '100%'
        }}><OptionRow title="Занятие на всё тело" caption="Основные группы мышц" image={covers.body} selected name="b" /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="иконка + шеврон" surface="white" width={360}><div style={{
          width: '100%'
        }}><SettingRow label="Расписание" value="Чт, Пт" /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="обложка + шеврон" surface="white" width={360}><div style={{
          width: '100%'
        }}><SettingRow label="Комплекс" value="Занятие на всё тело · 20 мин" image={covers.body} /></div></Specimen>
      <Specimen label="Шторка v2 / Действие" note="обычное и опасное" surface="white" width={360}><div style={{
          width: '100%'
        }}>
        <ActionRow icon="calendar" title="Перенести на другой день" caption="Покажем свободные дни рядом" />
        <ActionRow icon="trash" title="Отменить занятие" caption="Остальные дни плана не изменятся" destructive /></div></Specimen>
      <Specimen label="Шторка v2 / Занятие" note="сводка в шторках переноса и управления" surface="white" width={360}><div style={{
          width: '100%'
        }}>
        <SessionSummary image={covers.thumb} overline="Чт, 3 декабря" title="Занятие на всё тело" caption="Запланировано · 20 мин" /></div></Specimen>
    </Gallery>
    <Gallery title="Выбор" columns={4}>
      <Specimen label="День недели" note="обычный / выбран" surface="white"><div style={{
          display: 'flex',
          gap: 8
        }}><WeekdayToggle label="Ср" /><WeekdayToggle label="Чт" selected /></div></Specimen>
      <Specimen label="Чип выбора" note="обычный / выбран" surface="white"><div style={{
          display: 'flex',
          gap: 8
        }}><ChoiceChip>10 минут</ChoiceChip><ChoiceChip selected>20 минут</ChoiceChip></div></Specimen>
      <Specimen label="Дата" note="занята / свободна / выбрана / другой" surface="white" width={360}><div className="wk-date-options" style={{
          width: '100%'
        }}><DateOption weekday="Пт" date={4} state="busy" /><DateOption weekday="Сб" date={5} /><DateOption weekday="Вс" date={6} state="selected" /><DateOption state="other" /></div></Specimen>
      <Specimen label="Подсказка выбора" note="со стрелкой" surface="white" width={340}><SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip></Specimen>
    </Gallery>
  </>
}`,...o.parameters?.docs?.source}}};export{a as Anatomy,o as Parts,$ as __namedExportsOrder,Z as default};
