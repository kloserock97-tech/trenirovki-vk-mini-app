import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as D}from"./iframe-DKsc1OTN.js";import{G as p,S as e}from"./Icon-DxdrAr25.js";import{S as T,W as v,a as N,b as a,c as x,A as i,d as B,O as j,e as y,f as R,T as A,C as F,D as o,g as f}from"./Sheet-Zm7nTcsV.js";import{B as t,I as S}from"./Button-C13RHCZV.js";import{E as O}from"./Player-C9SGR7KG.js";import"./Account-oUCkYiAg.js";import{c as w}from"./data-B_KBzNPE.js";import{R as G,r as H}from"./ReminderModeOptions-NqbZF2KU.js";import{w as I,d as P}from"./Cards-CW-INYLz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./LoadingImage-W4T2WSWS.js";import"./use-transform-gZ2sTraK.js";import"./use-reduced-motion-ehtj4a7s.js";import"./Popup-d-XUNUHl.js";import"./use-drag-controls-CHFHrKDF.js";import"./index-CtgYCf7E.js";import"./workoutProgress-C-SEy5Hc.js";import"./Screen-DFnSb5eL.js";const s4={title:"Компоненты/Шторки"},c={name:"Шторка · сборка",parameters:{docs:{description:{story:"[Вложенные шторки и подтверждение в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-19067)"}}},render:()=>{const[d,C]=D.useState([3]),[b,g]=D.useState("both"),[s,r]=D.useState(!1);return u.jsx("div",{className:"wk-root",style:{width:393,background:"#3a3a3a",paddingTop:80,borderRadius:32,overflow:"hidden"},children:u.jsx(T,{inline:!0,title:s?"Напоминания":"Расписание",onBack:s?()=>r(!1):void 0,onClose:s?()=>r(!1):void 0,footer:!s&&u.jsx(x,{primary:"Сохранить расписание",disabled:!d.length}),children:s?u.jsx(G,{detailed:!0,selected:b,onSelect:n=>{g(n),r(!1)}}):u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"wk-sheet-section",children:[u.jsx("h3",{children:"В какие дни занимаемся?"}),u.jsx("p",{className:"wk-secondary-sm",children:"Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними."})]}),u.jsxs("div",{className:"wk-weekday-block",children:[u.jsx("div",{className:"wk-weekdays",children:I.map((n,l)=>u.jsx(v,{label:n,fullLabel:P[l],selected:d.includes(l),onToggle:()=>C(E=>E.includes(l)?E.filter(k=>k!==l):[...E,l])},n))}),u.jsx(N,{active:d.length===1&&d[0]===3,column:3})]}),u.jsxs("div",{children:[u.jsx(a,{label:"Комплекс",value:"Занятие на всё тело · 20 мин",image:w.body}),u.jsx(a,{label:"Напоминания",value:H.find(n=>n.id===b).label,icon:"profile-bell",onClick:()=>r(!0),divider:!1})]})]})})})}},h={name:"Части шторки",render:()=>u.jsxs(u.Fragment,{children:[u.jsxs(p,{title:"Заголовок и футер",columns:2,children:[u.jsx(e,{label:"Шторка v2 / Заголовок",note:"с разделителем",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(B,{title:"Техника упражнения",onClose:()=>{}})})}),u.jsx(e,{label:"Шторка v2 / Заголовок",note:"без разделителя",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(B,{title:"Подобрать комплекс",onClose:()=>{},divider:!1})})}),u.jsx(e,{label:"Шторка v2 / Вложенный заголовок",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(B,{title:"Напоминания",onBack:()=>{},onClose:()=>{}})})}),u.jsx(e,{label:"Шторка v2 / Футер",note:"одна кнопка",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(x,{primary:"Понятно"})})}),u.jsx(e,{label:"Шторка v2 / Футер",note:"две кнопки, без разделителя",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(x,{primary:"Сохранить",secondary:"Сбросить",divider:!1})})})]}),u.jsxs(p,{title:"Строки",columns:2,children:[u.jsx(e,{label:"Шторка v2 / Опция",note:"обычная",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(j,{title:"Подвижность и баланс",caption:"Суставы, равновесие",name:"a"})})}),u.jsx(e,{label:"Шторка v2 / Опция",note:"выбрана, с обложкой",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(j,{title:"Занятие на всё тело",caption:"Основные группы мышц",image:w.body,selected:!0,name:"b"})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"иконка + шеврон",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(a,{label:"Расписание",value:"Чт, Пт"})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"обложка + шеврон",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(a,{label:"Комплекс",value:"Занятие на всё тело · 20 мин",image:w.body})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"иконка + тумблер",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(a,{label:"Напоминания",value:"Утром в день занятия",icon:"bell",trailing:"toggle",checked:!0})})}),u.jsx(e,{label:"Шторка v2 / Действие",note:"обычное и опасное",surface:"white",width:360,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(y,{icon:"calendar",title:"Перенести на другой день",caption:"Покажем свободные дни рядом"}),u.jsx(y,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0})]})}),u.jsx(e,{label:"Шторка v2 / Занятие",note:"сводка в шторках переноса и управления",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(R,{image:w.thumb,overline:"Чт, 3 декабря",title:"Занятие на всё тело",caption:"Запланировано · 20 мин"})})})]}),u.jsxs(p,{title:"Выбор",columns:4,children:[u.jsx(e,{label:"День недели",note:"обычный / выбран",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(v,{label:"Ср"}),u.jsx(v,{label:"Чт",selected:!0})]})}),u.jsx(e,{label:"Тумблер",note:"вкл / выкл",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:12},children:[u.jsx(A,{checked:!0,label:"Вкл"}),u.jsx(A,{checked:!1,label:"Выкл"})]})}),u.jsx(e,{label:"Чип выбора",note:"обычный / выбран",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(F,{children:"10 минут"}),u.jsx(F,{selected:!0,children:"20 минут"})]})}),u.jsx(e,{label:"Дата",note:"занята / свободна / выбрана / другой",surface:"white",width:360,children:u.jsxs("div",{className:"wk-date-options",style:{width:"100%"},children:[u.jsx(o,{weekday:"Пт",date:4,state:"busy"}),u.jsx(o,{weekday:"Сб",date:5}),u.jsx(o,{weekday:"Вс",date:6,state:"selected"}),u.jsx(o,{state:"other"})]})}),u.jsx(e,{label:"Подсказка выбора",note:"со стрелкой",surface:"white",width:340,children:u.jsx(f,{children:"Начнём с сегодня — добавьте ещё день"})}),u.jsx(e,{label:"Подсказка выбора",note:"без стрелки",surface:"white",width:340,children:u.jsx(f,{arrow:!1,children:"Можно выбрать несколько дней"})})]})]})},m={name:"Нижние панели действий",parameters:{docs:{description:{story:"[Варианты панели в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=237-13103)"}}},render:()=>u.jsxs(p,{title:"Панели для экрана и шторки",children:[u.jsx(e,{label:"Одно действие",surface:"none",width:393,children:u.jsx(i,{children:u.jsx(t,{block:!0,children:"Продолжить"})})}),u.jsx(e,{label:"Действие справа",surface:"none",width:393,children:u.jsx(i,{mode:"end",children:u.jsx(t,{children:"Готово"})})}),u.jsx(e,{label:"Шаг с прогрессом",surface:"none",width:393,children:u.jsxs(i,{mode:"between",progress:u.jsx(O,{total:3,current:0,value:.5}),children:[u.jsx(t,{variant:"tertiary",children:"Назад"}),u.jsx(t,{children:"Продолжить"})]})}),u.jsx(e,{label:"Два действия",surface:"none",width:393,children:u.jsxs(i,{mode:"pair",divider:!0,children:[u.jsx(t,{variant:"secondary",children:"Отменить"}),u.jsx(t,{children:"Сохранить"})]})}),u.jsx(e,{label:"Пояснение и два действия",surface:"none",width:393,children:u.jsxs(i,{mode:"pair",message:"Изменится только это занятие.",children:[u.jsx(t,{variant:"secondary",children:"Отменить"}),u.jsx(t,{children:"Подтвердить"})]})}),u.jsx(e,{label:"Сводка тренировки",surface:"none",width:393,children:u.jsxs(i,{mode:"pair",children:[u.jsx(t,{variant:"secondary",children:"К тренировкам"}),u.jsx(t,{children:"Посмотреть"})]})}),u.jsx(e,{label:"Компактная панель комплекса",surface:"none",width:393,children:u.jsxs(i,{inset:!0,children:[u.jsx(t,{block:!0,children:"Начать тренировку"}),u.jsx(S,{icon:"more",label:"Действия с тренировкой"})]})}),u.jsx(e,{label:"Комплекс с напоминанием",surface:"none",width:393,children:u.jsxs(i,{inset:!0,message:"Сегодня в 19:00",children:[u.jsx(t,{block:!0,children:"Начать тренировку"}),u.jsx(S,{icon:"bell",label:"Настроить напоминание"})]})})]})},l4=["Anatomy","Parts","BottomActions"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
      <Specimen label="Шторка v2 / Футер" note="две кнопки, без разделителя" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetFooter primary="Сохранить" secondary="Сбросить" divider={false} /></div></Specimen>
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
      <Specimen label="Шторка v2 / Настройка" note="иконка + тумблер" surface="white" width={360}><div style={{
          width: '100%'
        }}><SettingRow label="Напоминания" value="Утром в день занятия" icon="bell" trailing="toggle" checked /></div></Specimen>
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
      <Specimen label="Тумблер" note="вкл / выкл" surface="white"><div style={{
          display: 'flex',
          gap: 12
        }}><Toggle checked label="Вкл" /><Toggle checked={false} label="Выкл" /></div></Specimen>
      <Specimen label="Чип выбора" note="обычный / выбран" surface="white"><div style={{
          display: 'flex',
          gap: 8
        }}><ChoiceChip>10 минут</ChoiceChip><ChoiceChip selected>20 минут</ChoiceChip></div></Specimen>
      <Specimen label="Дата" note="занята / свободна / выбрана / другой" surface="white" width={360}><div className="wk-date-options" style={{
          width: '100%'
        }}><DateOption weekday="Пт" date={4} state="busy" /><DateOption weekday="Сб" date={5} /><DateOption weekday="Вс" date={6} state="selected" /><DateOption state="other" /></div></Specimen>
      <Specimen label="Подсказка выбора" note="со стрелкой" surface="white" width={340}><SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip></Specimen>
      <Specimen label="Подсказка выбора" note="без стрелки" surface="white" width={340}><SelectionTip arrow={false}>Можно выбрать несколько дней</SelectionTip></Specimen>
    </Gallery>
  </>
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Нижние панели действий',
  parameters: {
    docs: {
      description: {
        story: '[Варианты панели в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=237-13103)'
      }
    }
  },
  render: () => <Gallery title="Панели для экрана и шторки">
    <Specimen label="Одно действие" surface="none" width={393}><ActionBar><Button block>Продолжить</Button></ActionBar></Specimen>
    <Specimen label="Действие справа" surface="none" width={393}><ActionBar mode="end"><Button>Готово</Button></ActionBar></Specimen>
    <Specimen label="Шаг с прогрессом" surface="none" width={393}><ActionBar mode="between" progress={<ExerciseProgress total={3} current={0} value={.5} />}>
      <Button variant="tertiary">Назад</Button><Button>Продолжить</Button>
    </ActionBar></Specimen>
    <Specimen label="Два действия" surface="none" width={393}><ActionBar mode="pair" divider>
      <Button variant="secondary">Отменить</Button><Button>Сохранить</Button>
    </ActionBar></Specimen>
    <Specimen label="Пояснение и два действия" surface="none" width={393}><ActionBar mode="pair" message="Изменится только это занятие.">
      <Button variant="secondary">Отменить</Button><Button>Подтвердить</Button>
    </ActionBar></Specimen>
    <Specimen label="Сводка тренировки" surface="none" width={393}><ActionBar mode="pair">
      <Button variant="secondary">К тренировкам</Button><Button>Посмотреть</Button>
    </ActionBar></Specimen>
    <Specimen label="Компактная панель комплекса" surface="none" width={393}><ActionBar inset>
      <Button block>Начать тренировку</Button><IconButton icon="more" label="Действия с тренировкой" />
    </ActionBar></Specimen>
    <Specimen label="Комплекс с напоминанием" surface="none" width={393}><ActionBar inset message="Сегодня в 19:00">
      <Button block>Начать тренировку</Button><IconButton icon="bell" label="Настроить напоминание" />
    </ActionBar></Specimen>
  </Gallery>
}`,...m.parameters?.docs?.source}}};export{c as Anatomy,m as BottomActions,h as Parts,l4 as __namedExportsOrder,s4 as default};
