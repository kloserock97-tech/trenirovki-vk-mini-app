import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as x}from"./iframe-DKsc1OTN.js";import{ReminderRow as p,ProfileRow as c}from"./Account-oUCkYiAg.js";import{p as D}from"./data-B_KBzNPE.js";import{s as E,G as l,S as r}from"./Icon-DxdrAr25.js";/* empty css            */import{R as S}from"./ReminderModeOptions-NqbZF2KU.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-C13RHCZV.js";import"./Cards-CW-INYLz.js";import"./LoadingImage-W4T2WSWS.js";import"./use-transform-gZ2sTraK.js";import"./index-CtgYCf7E.js";import"./Sheet-Zm7nTcsV.js";import"./use-reduced-motion-ehtj4a7s.js";import"./index-CXHAiFMv.js";import"./Popup-d-XUNUHl.js";import"./use-drag-controls-CHFHrKDF.js";import"./Screen-DFnSb5eL.js";const N={title:"Компоненты/Профиль и напоминания",decorators:[E]},n={name:"Строка профиля",render:()=>u.jsxs(l,{columns:1,children:[u.jsx(r,{label:"Настройка тренировок",children:u.jsx(c,{icon:"profile-bell",title:"Напоминания",caption:"За день и в день тренировки",onClick:()=>{}})}),u.jsx(r,{label:"Расписание",children:u.jsx(c,{icon:"reminder-calendar",title:"Расписание",caption:"Чт и пт · всё тело, 20 мин",onClick:()=>{}})}),u.jsx(r,{label:"Здоровье",children:u.jsx(c,{icon:"profile-info",title:"Физические ограничения",caption:"Не указаны",onClick:()=>{}})})]})},s={type:"workout",day:"2026-12-03",time:"09:00",offset:0,plan:D["body-20"]},d=[["Сегодня · непрочитано",{...s,unread:!0}],["Завтра · прочитано",{...s,day:"2026-12-04",offset:1}],["Перенос",{type:"moved",from:"2026-12-03",created:"2026-12-03",to:"2026-12-06",unread:!0}],["Отмена",{type:"cancelled",from:"2026-12-03",created:"2026-12-03",unread:!0}]],i={name:"Уведомления о занятиях",render:()=>u.jsx(l,{columns:1,children:d.map(([e,o])=>u.jsx(r,{label:e,children:u.jsx(p,{item:o,onClick:()=>{},onStart:o.offset===0?()=>{}:void 0,onMove:()=>{}})},e))})},t={name:"Карточки уведомлений",render:()=>u.jsx(l,{columns:1,children:d.filter(([e])=>e!=="Завтра · прочитано").map(([e,o])=>u.jsx(r,{label:e,children:u.jsx(p,{item:o,compact:!0,onClick:()=>{}})},e))})};function m({detailed:e}){const[o,f]=x.useState("both");return u.jsx(S,{selected:o,onSelect:f,detailed:e})}const a={name:"Выбор режима напоминаний",render:()=>u.jsxs(l,{columns:1,children:[u.jsx(r,{label:"Настройки",children:u.jsx(m,{})}),u.jsx(r,{label:"Шторка с пояснениями",children:u.jsx(m,{detailed:!0})})]})},O=["ProfileRows","ReminderRows","CompactNotifications","ReminderModes"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Строка профиля',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройка тренировок"><ProfileRow icon="profile-bell" title="Напоминания" caption="За день и в день тренировки" onClick={() => {}} /></Specimen>
    <Specimen label="Расписание"><ProfileRow icon="reminder-calendar" title="Расписание" caption="Чт и пт · всё тело, 20 мин" onClick={() => {}} /></Specimen>
    <Specimen label="Здоровье"><ProfileRow icon="profile-info" title="Физические ограничения" caption="Не указаны" onClick={() => {}} /></Specimen>
  </Gallery>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Уведомления о занятиях',
  render: () => <Gallery columns={1}>
    {reminderVariants.map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} onClick={() => {}} onStart={item.offset === 0 ? () => {} : undefined} onMove={() => {}} />
    </Specimen>)}
  </Gallery>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Карточки уведомлений',
  render: () => <Gallery columns={1}>
    {reminderVariants.filter(([label]) => label !== 'Завтра · прочитано').map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} compact onClick={() => {}} />
    </Specimen>)}
  </Gallery>
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Выбор режима напоминаний',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройки"><InteractiveModes /></Specimen>
    <Specimen label="Шторка с пояснениями"><InteractiveModes detailed /></Specimen>
  </Gallery>
}`,...a.parameters?.docs?.source}}};export{t as CompactNotifications,n as ProfileRows,a as ReminderModes,i as ReminderRows,O as __namedExportsOrder,N as default};
