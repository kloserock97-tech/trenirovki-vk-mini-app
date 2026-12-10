import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as o}from"./iframe-BFn-hqe5.js";import{s as A,B as F}from"./Button-Dfjut0he.js";import{O as i,W as N}from"./WorkoutsApp-BhxsroGL.js";import{p as P,P as E}from"./Icon-C31eD2wN.js";import"./preload-helper-PPVm8Dsz.js";/* empty css            */import"./Calendar-CO-rxdb8.js";import"./Cards-DgYgBUny.js";import"./LoadingImage-BJxg2bPF.js";import"./use-transform-DlH2MBtE.js";import"./Popup-xV1rrgXV.js";import"./CatalogFilter-Cf6Kq8_U.js";import"./Feedback-DYgbs2H5.js";import"./Sheet-DujCRtsy.js";import"./use-reduced-motion-CKKtij1G.js";import"./index-CXHAiFMv.js";import"./Player-CM8GJXO9.js";import"./Account-CUNSG5iN.js";import"./data-Bb56S4C9.js";import"./Logo-DNV61KOZ.js";const x=new Date(2026,11,10),t=r=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+r+")"}}}),C=(r,s)=>s.parameters.phone===!1?e.jsx(r,{}):e.jsx("div",{className:"wk-root wk-app",style:{"--wk-safe-top":"47px","--wk-safe-bottom":"34px"},children:e.jsx("div",{className:"wk-app__frame",children:e.jsx(r,{})})}),se={title:"Сценарии/Онбординг",component:i,decorators:[C,P],args:{insets:{top:47,bottom:34}},parameters:{layout:"fullscreen",fitPhone:!0}},p={parameters:t("1402-25907"),name:"0.1 · Первый экран",render:()=>e.jsx(i,{today:x,onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},d={parameters:t("1402-25923"),name:"0.2 · Цель",render:()=>e.jsx(i,{today:x,initial:{step:1},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},m={parameters:t("1402-25939"),name:"0.3 · Расписание",render:()=>e.jsx(i,{today:x,initial:{step:2,goal:"body"},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},c={parameters:t("1402-25955"),name:"0.4 · Напоминания",render:()=>e.jsx(i,{today:x,initial:{step:3,goal:"body",days:[3,4],count:2},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},W=new Intl.NumberFormat("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2});function R({method:r,params:s}){return r==="VKWebAppTapticSelectionChanged"?"Выбор":r==="VKWebAppTapticNotificationOccurred"?"Успех":s.style==="medium"?"Средний удар":"Лёгкий удар"}function f({insets:r,initialOnboarding:s,...D}){const[O,_]=o.useState(0),[n,k]=o.useState([]),y=n.at(-1),u=o.useRef(null);o.useEffect(()=>A(a=>k(S=>[...S,a])),[]),o.useEffect(()=>{u.current&&(u.current.scrollTop=u.current.scrollHeight)},[n.length]);const B=()=>{k([]),_(a=>a+1)};return e.jsxs("div",{className:"wk-root wk-onboarding-preview",children:[e.jsx("div",{className:"wk-onboarding-preview__phone",children:e.jsx(E,{insets:r,fitViewport:!0,children:e.jsx(N,{...D,insets:r,initialOnboarding:s,persist:!1,showWelcome:!0},O)})}),e.jsxs("div",{className:"wk-onboarding-preview__toolbar",children:[e.jsx(F,{variant:"secondary",size:"medium",icon:"refresh",onClick:B,children:"Повторить"}),e.jsxs("div",{className:"wk-onboarding-preview__latest",children:[e.jsx("span",{className:"wk-onboarding-preview__led","data-pulse":y?!0:void 0,"aria-hidden":"true"},n.length),e.jsx("span",{children:y?.label??"Ожидание импульса"})]})]}),e.jsxs("section",{className:"wk-onboarding-preview__events","aria-labelledby":"onboarding-feedback-title",children:[e.jsx("h2",{id:"onboarding-feedback-title",children:"Виброотклик"}),e.jsx("p",{children:"Запись показывает сигналы приложения. Вибрация зависит от устройства и браузера. Время отсчитывается от первого сигнала."}),n.length?e.jsx("ol",{className:"wk-onboarding-preview__timeline",ref:u,children:n.map((a,S)=>e.jsxs("li",{children:[e.jsxs("span",{className:"wk-onboarding-preview__elapsed",children:[W.format((a.time-n[0].time)/1e3)," с"]}),e.jsxs("div",{children:[e.jsx("strong",{children:a.label}),e.jsx("span",{children:R(a)})]})]},S))}):e.jsx("p",{className:"wk-onboarding-preview__empty",children:"Сигналы появятся при сборке плана и в анимации на главной."})]})]})}const v=r=>({...t(r),phone:!1}),h={initialState:{},today:"2026-12-10"},j={step:3,goal:"body",days:[3,5]},l={name:"0.5 · Собираем план",parameters:v("1402-25971"),args:{...h,initialOnboarding:{...j,step:4}},render:r=>e.jsx(f,{...r})},g={name:"0.6 · Праздник на главной",parameters:v("1424-26491"),args:{...h,initialOnboarding:j},render:r=>e.jsx(f,{...r})},b={name:"0.6 · Первая тренировка позже",parameters:v("1424-26491"),args:{...h,initialOnboarding:{...j,days:[4,6]}},render:r=>e.jsx(f,{...r})},w={name:"0.0 · Первый запуск → праздник на главной",parameters:v("1402-25907"),args:h,render:r=>e.jsx(f,{...r})},oe=["Hero","Goal","Schedule","Reminder","Building","Celebration","LaterWorkout","AppOnboarding"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25907'),
  name: '0.1 · Первый экран',
  render: () => <Onboarding today={today} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25923'),
  name: '0.2 · Цель',
  render: () => <Onboarding today={today} initial={{
    step: 1
  }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25939'),
  name: '0.3 · Расписание',
  render: () => <Onboarding today={today} initial={{
    step: 2,
    goal: 'body'
  }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25955'),
  name: '0.4 · Напоминания',
  render: () => <Onboarding today={today} initial={{
    step: 3,
    goal: 'body',
    days: [3, 4],
    count: 2
  }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '0.5 · Собираем план',
  parameters: fullPreview('1402-25971'),
  args: {
    ...previewArgs,
    initialOnboarding: {
      ...reminderStep,
      step: 4
    }
  },
  render: args => <OnboardingPreview {...args} />
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '0.6 · Праздник на главной',
  parameters: fullPreview('1424-26491'),
  args: {
    ...previewArgs,
    initialOnboarding: reminderStep
  },
  render: args => <OnboardingPreview {...args} />
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '0.6 · Первая тренировка позже',
  parameters: fullPreview('1424-26491'),
  args: {
    ...previewArgs,
    initialOnboarding: {
      ...reminderStep,
      days: [4, 6]
    }
  },
  render: args => <OnboardingPreview {...args} />
}`,...b.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '0.0 · Первый запуск → праздник на главной',
  parameters: fullPreview('1402-25907'),
  args: previewArgs,
  render: args => <OnboardingPreview {...args} />
}`,...w.parameters?.docs?.source}}};export{w as AppOnboarding,l as Building,g as Celebration,d as Goal,p as Hero,b as LaterWorkout,c as Reminder,m as Schedule,oe as __namedExportsOrder,se as default};
