import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as p}from"./iframe-CfBIrCo5.js";import{ProfileRow as a,ReminderRow as d}from"./Account-RZK2_V7l.js";import{p as f}from"./data-B_KBzNPE.js";import{s as D,G as l,S as e}from"./Icon-CxLzsfGP.js";/* empty css            */import{R as x}from"./ReminderModeOptions-nSfoC-vY.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-COYhUS5Z.js";import"./Cards-DgLQNtGx.js";import"./LoadingImage-DT3Lm6kB.js";import"./calendar-D8uorf86.js";import"./index-azUg2NSo.js";import"./Sheet-DjKMfAbI.js";import"./use-reduced-motion-gjIhqkHF.js";import"./index-CXHAiFMv.js";import"./Popup-sga_ixa_.js";import"./use-drag-controls-CcCviSqL.js";import"./Screen-BK3Jr4r7.js";const O={title:"Компоненты/Профиль и напоминания",decorators:[D]},n={name:"Строка профиля",render:()=>u.jsxs(l,{columns:1,children:[u.jsx(e,{label:"Настройка тренировок",children:u.jsx(a,{icon:"profile-bell",title:"Напоминания",caption:"За день и в день тренировки",onClick:()=>{}})}),u.jsx(e,{label:"Расписание",children:u.jsx(a,{icon:"reminder-calendar",title:"Расписание",caption:"Чт и пт · всё тело, 20 мин",onClick:()=>{}})}),u.jsx(e,{label:"Здоровье",children:u.jsx(a,{icon:"profile-info",title:"Физические ограничения",caption:"Не указаны",onClick:()=>{}})})]})},s={type:"workout",day:"2026-12-03",time:"09:00",offset:0,plan:f["body-20"]},S=[["Сегодня · непрочитано",{...s,unread:!0}],["Завтра · прочитано",{...s,day:"2026-12-04",offset:1}],["Перенос",{type:"moved",from:"2026-12-03",created:"2026-12-03",to:"2026-12-06",unread:!0}],["Отмена",{type:"cancelled",from:"2026-12-03",created:"2026-12-03",unread:!0}]],i={name:"Уведомления о занятиях",render:()=>u.jsx(l,{columns:1,children:S.map(([r,o])=>u.jsx(e,{label:r,children:u.jsx(d,{item:o,onClick:()=>{},onStart:o.offset===0?()=>{}:void 0,onMove:()=>{}})},r))})};function c({detailed:r}){const[o,m]=p.useState("both");return u.jsx(x,{selected:o,onSelect:m,detailed:r})}const t={name:"Выбор режима напоминаний",render:()=>u.jsxs(l,{columns:1,children:[u.jsx(e,{label:"Настройки",children:u.jsx(c,{})}),u.jsx(e,{label:"Шторка с пояснениями",children:u.jsx(c,{detailed:!0})})]})},V=["ProfileRows","ReminderRows","ReminderModes"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
  name: 'Выбор режима напоминаний',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройки"><InteractiveModes /></Specimen>
    <Specimen label="Шторка с пояснениями"><InteractiveModes detailed /></Specimen>
  </Gallery>
}`,...t.parameters?.docs?.source}}};export{n as ProfileRows,t as ReminderModes,i as ReminderRows,V as __namedExportsOrder,O as default};
