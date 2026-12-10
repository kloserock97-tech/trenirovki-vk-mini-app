import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as s}from"./iframe-DIF1PTBW.js";import{s as A,B as F}from"./Button-BT2BWa_9.js";import{O as i,W as N}from"./WorkoutsApp-Rmofcg9Z.js";import{p as P,P as E}from"./Icon-BdyEmdKZ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css            */import"./Cards-CrTnEQVo.js";import"./LoadingImage-Q5rvyut9.js";import"./calendar-DjPQBABd.js";import"./use-transform-DHDAEs3e.js";import"./index-Bb8vI6IQ.js";import"./Sheet-6297picw.js";import"./use-reduced-motion-ByxvUoub.js";import"./index-CXHAiFMv.js";import"./Popup-DG25Idgy.js";import"./use-drag-controls-CRE38onX.js";import"./Logo-C6kWysU4.js";import"./ReminderModeOptions-CqiCq7Ev.js";import"./data-B_KBzNPE.js";import"./WorkoutTimeFields-B0zdfiX9.js";import"./Screen-BtI_CVyg.js";import"./Calendar-LkH5RN8G.js";import"./ScreenLoading-DPrfUtFc.js";import"./workoutProgress-C-SEy5Hc.js";const x=new Date(2026,11,10),t=r=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+r+")"}}}),C=(r,o)=>o.parameters.phone===!1?e.jsx(r,{}):e.jsx("div",{className:"wk-root wk-app",style:{"--wk-safe-top":"47px","--wk-safe-bottom":"34px"},children:e.jsx("div",{className:"wk-app__frame",children:e.jsx(r,{})})}),ue={title:"Сценарии/Онбординг",component:i,decorators:[C,P],args:{insets:{top:47,bottom:34}},parameters:{layout:"fullscreen",fitPhone:!0}},p={parameters:t("1402-25907"),name:"0.1 · Первый экран",render:()=>e.jsx(i,{today:x,onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},d={parameters:t("1402-25923"),name:"0.2 · Цель",render:()=>e.jsx(i,{today:x,initial:{step:1},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},m={parameters:t("1402-25939"),name:"0.3 · Расписание",render:()=>e.jsx(i,{today:x,initial:{step:2,goal:"body"},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},c={parameters:t("1402-25955"),name:"0.4 · Напоминания",render:()=>e.jsx(i,{today:x,initial:{step:3,goal:"body",days:[3,4],count:2},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},W=new Intl.NumberFormat("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2});function R({method:r,params:o}){return r==="VKWebAppTapticSelectionChanged"?"Выбор":r==="VKWebAppTapticNotificationOccurred"?"Успех":o.style==="medium"?"Средний удар":"Лёгкий удар"}function f({insets:r,initialOnboarding:o,...D}){const[O,_]=s.useState(0),[n,k]=s.useState([]),y=n.at(-1),u=s.useRef(null);s.useEffect(()=>A(a=>k(S=>[...S,a])),[]),s.useEffect(()=>{u.current&&(u.current.scrollTop=u.current.scrollHeight)},[n.length]);const B=()=>{k([]),_(a=>a+1)};return e.jsxs("div",{className:"wk-root wk-onboarding-preview",children:[e.jsx("div",{className:"wk-onboarding-preview__phone",children:e.jsx(E,{insets:r,fitViewport:!0,children:e.jsx(N,{...D,insets:r,initialOnboarding:o,persist:!1,showWelcome:!0},O)})}),e.jsxs("div",{className:"wk-onboarding-preview__toolbar",children:[e.jsx(F,{variant:"secondary",size:"medium",icon:"refresh",onClick:B,children:"Повторить"}),e.jsxs("div",{className:"wk-onboarding-preview__latest",children:[e.jsx("span",{className:"wk-onboarding-preview__led","data-pulse":y?!0:void 0,"aria-hidden":"true"},n.length),e.jsx("span",{children:y?.label??"Ожидание импульса"})]})]}),e.jsxs("section",{className:"wk-onboarding-preview__events","aria-labelledby":"onboarding-feedback-title",children:[e.jsx("h2",{id:"onboarding-feedback-title",children:"Виброотклик"}),e.jsx("p",{children:"Запись показывает сигналы приложения. Вибрация зависит от устройства и браузера. Время отсчитывается от первого сигнала."}),n.length?e.jsx("ol",{className:"wk-onboarding-preview__timeline",ref:u,children:n.map((a,S)=>e.jsxs("li",{children:[e.jsxs("span",{className:"wk-onboarding-preview__elapsed",children:[W.format((a.time-n[0].time)/1e3)," с"]}),e.jsxs("div",{children:[e.jsx("strong",{children:a.label}),e.jsx("span",{children:R(a)})]})]},S))}):e.jsx("p",{className:"wk-onboarding-preview__empty",children:"Сигналы появятся при сборке плана и в анимации на главной."})]})]})}const v=r=>({...t(r),phone:!1}),h={initialState:{},today:"2026-12-10"},j={step:3,goal:"body",days:[3,5]},l={name:"0.5 · Собираем план",parameters:v("1402-25971"),args:{...h,initialOnboarding:{...j,step:4}},render:r=>e.jsx(f,{...r})},g={name:"0.6 · Праздник на главной",parameters:v("1424-26491"),args:{...h,initialOnboarding:j},render:r=>e.jsx(f,{...r})},b={name:"0.6 · Первая тренировка позже",parameters:v("1424-26491"),args:{...h,initialOnboarding:{...j,days:[4,6]}},render:r=>e.jsx(f,{...r})},w={name:"0.0 · Первый запуск → праздник на главной",parameters:v("1402-25907"),args:h,render:r=>e.jsx(f,{...r})},pe=["Hero","Goal","Schedule","Reminder","Building","Celebration","LaterWorkout","AppOnboarding"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};export{w as AppOnboarding,l as Building,g as Celebration,d as Goal,p as Hero,b as LaterWorkout,c as Reminder,m as Schedule,pe as __namedExportsOrder,ue as default};
