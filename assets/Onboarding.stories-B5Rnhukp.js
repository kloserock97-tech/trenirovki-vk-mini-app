import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as i}from"./iframe-Da_uP8JK.js";import{s as E,B as _}from"./Button-BYkjdTT0.js";import{O as t,W as N,a as C}from"./WorkoutsApp-DxG-uSJL.js";import{p as W,P as R,G as H,S as G}from"./Icon-CIxHZegw.js";import"./preload-helper-PPVm8Dsz.js";/* empty css            */import"./Cards-C61jLY1d.js";import"./LoadingImage-BnRT-ZAa.js";import"./calendar-D8uorf86.js";import"./index-B3UygxQR.js";import"./Sheet-91ZS42LF.js";import"./use-reduced-motion-BUWZqr7i.js";import"./index-CXHAiFMv.js";import"./Popup-CvwtfUXR.js";import"./use-drag-controls-DfbrJSrd.js";import"./Logo-C5xcVSec.js";import"./ReminderModeOptions-G85tJeyV.js";import"./data-B_KBzNPE.js";import"./WorkoutTimeFields-CUbeYIgK.js";import"./Screen-CPXxn-GD.js";import"./state-BOU5lfzu.js";import"./Calendar-DidLcTmB.js";import"./ScreenLoading-BnFqqCNv.js";import"./workoutProgress-C-SEy5Hc.js";const y=new Date(2026,11,10),u=r=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+r+")"}}}),T=(r,a)=>a.parameters.phone===!1?e.jsx(r,{}):e.jsx("div",{className:"wk-root wk-app",style:{"--wk-safe-top":"47px","--wk-safe-bottom":"34px"},children:e.jsx("div",{className:"wk-app__frame",children:e.jsx(r,{})})}),ge={title:"Сценарии/Онбординг",component:t,decorators:[T,W],args:{insets:{top:47,bottom:34}},parameters:{layout:"fullscreen",fitPhone:!0}},l={parameters:u("1402-25907"),name:"0.1 · Первый экран",render:()=>e.jsx(t,{today:y,onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},g={parameters:u("1402-25923"),name:"0.2 · Цель",render:()=>e.jsx(t,{today:y,initial:{step:1},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},b={parameters:u("1402-25939"),name:"0.3 · Расписание",render:()=>e.jsx(t,{today:y,initial:{step:2,goal:"body"},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})},w={parameters:u("1402-25955"),name:"0.4 · Напоминания",render:()=>e.jsx(t,{today:y,initial:{step:3,goal:"body",days:[3,4],count:2},onSave:()=>{},onDone:()=>{},onSkip:()=>{}})};function K(){const[r,a]=i.useState(1);return e.jsx(H,{columns:1,children:e.jsx(G,{label:"Три шага",width:360,children:e.jsx(C,{step:r,label:r===3?"Собрать план":"Продолжить",onBack:()=>a(s=>Math.max(1,s-1)),onNext:()=>a(s=>s===3?1:s+1)})})})}const x={name:"Кнопки и прогресс онбординга",parameters:{phone:!1},render:()=>e.jsx(K,{})},V=new Intl.NumberFormat("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2});function z({method:r,params:a}){return r==="VKWebAppTapticSelectionChanged"?"Выбор":r==="VKWebAppTapticNotificationOccurred"?"Успех":a.style==="medium"?"Средний удар":"Лёгкий удар"}function d({insets:r,initialOnboarding:a,...s}){const[B,O]=i.useState(0),[o,A]=i.useState([]),P=o.at(-1),c=i.useRef(null);i.useEffect(()=>E(n=>A(k=>[...k,n])),[]),i.useEffect(()=>{c.current&&(c.current.scrollTop=c.current.scrollHeight)},[o.length]);const F=()=>{A([]),O(n=>n+1)};return e.jsxs("div",{className:"wk-root wk-onboarding-preview",children:[e.jsx("div",{className:"wk-onboarding-preview__phone",children:e.jsx(R,{insets:r,fitViewport:!0,children:e.jsx(N,{...s,insets:r,initialOnboarding:a,persist:!1,showWelcome:!0},B)})}),e.jsxs("div",{className:"wk-onboarding-preview__toolbar",children:[e.jsx(_,{variant:"secondary",size:"medium",icon:"refresh",onClick:F,children:"Повторить"}),e.jsxs("div",{className:"wk-onboarding-preview__latest",children:[e.jsx("span",{className:"wk-onboarding-preview__led","data-pulse":P?!0:void 0,"aria-hidden":"true"},o.length),e.jsx("span",{children:P?.label??"Ожидание импульса"})]})]}),e.jsxs("section",{className:"wk-onboarding-preview__events","aria-labelledby":"onboarding-feedback-title",children:[e.jsx("h2",{id:"onboarding-feedback-title",children:"Виброотклик"}),e.jsx("p",{children:"Запись показывает сигналы приложения. Вибрация зависит от устройства и браузера. Время отсчитывается от первого сигнала."}),o.length?e.jsx("ol",{className:"wk-onboarding-preview__timeline",ref:c,children:o.map((n,k)=>e.jsxs("li",{children:[e.jsxs("span",{className:"wk-onboarding-preview__elapsed",children:[V.format((n.time-o[0].time)/1e3)," с"]}),e.jsxs("div",{children:[e.jsx("strong",{children:n.label}),e.jsx("span",{children:z(n)})]})]},k))}):e.jsx("p",{className:"wk-onboarding-preview__empty",children:"Сигналы появятся при сборке плана и в анимации на главной."})]})]})}const p=r=>({...u(r),phone:!1}),m={initialState:{},today:"2026-12-10"},D={step:3,goal:"body",days:[3,5]},f={name:"0.5 · Собираем план",parameters:p("1402-25971"),args:{...m,initialOnboarding:{...D,step:4}},render:r=>e.jsx(d,{...r})},v={name:"0.6 · Праздник на главной",parameters:p("1424-26491"),args:{...m,initialOnboarding:D},render:r=>e.jsx(d,{...r})},h={name:"0.6 · Появление блоков после календаря",parameters:p("1424-26491"),args:{...m,initialState:{schedule:{days:[3,5],key:"body-20"},welcomed:!0},initialPlanNotice:"onboarding",initialCelebration:"blue"},render:r=>e.jsx(d,{...r})},S={name:"0.6 · Первая тренировка позже",parameters:p("1424-26491"),args:{...m,initialOnboarding:{...D,days:[4,6]}},render:r=>e.jsx(d,{...r})},j={name:"0.0 · Первый запуск → праздник на главной",parameters:p("1402-25907"),args:m,render:r=>e.jsx(d,{...r})},be=["Hero","Goal","Schedule","Reminder","ProgressActions","Building","Celebration","AfterCalendar","LaterWorkout","AppOnboarding"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25907'),
  name: '0.1 · Первый экран',
  render: () => <Onboarding today={today} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25923'),
  name: '0.2 · Цель',
  render: () => <Onboarding today={today} initial={{
    step: 1
  }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25939'),
  name: '0.3 · Расписание',
  render: () => <Onboarding today={today} initial={{
    step: 2,
    goal: 'body'
  }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...b.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: figma('1402-25955'),
  name: '0.4 · Напоминания',
  render: () => <Onboarding today={today} initial={{
    step: 3,
    goal: 'body',
    days: [3, 4],
    count: 2
  }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} />
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки и прогресс онбординга',
  parameters: {
    phone: false
  },
  render: () => <ProgressPreview />
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '0.6 · Праздник на главной',
  parameters: fullPreview('1424-26491'),
  args: {
    ...previewArgs,
    initialOnboarding: reminderStep
  },
  render: args => <OnboardingPreview {...args} />
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '0.6 · Появление блоков после календаря',
  parameters: fullPreview('1424-26491'),
  args: {
    ...previewArgs,
    initialState: {
      schedule: {
        days: [3, 5],
        key: 'body-20'
      },
      welcomed: true
    },
    initialPlanNotice: 'onboarding',
    initialCelebration: 'blue'
  },
  render: args => <OnboardingPreview {...args} />
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '0.0 · Первый запуск → праздник на главной',
  parameters: fullPreview('1402-25907'),
  args: previewArgs,
  render: args => <OnboardingPreview {...args} />
}`,...j.parameters?.docs?.source}}};export{h as AfterCalendar,j as AppOnboarding,f as Building,v as Celebration,g as Goal,l as Hero,S as LaterWorkout,x as ProgressActions,w as Reminder,b as Schedule,be as __namedExportsOrder,ge as default};
