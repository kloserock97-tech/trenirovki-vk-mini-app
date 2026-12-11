import{j as n}from"./jsx-runtime-u17CrQMm.js";import{S as p}from"./ScreenLoading-9RDwFTI2.js";import{p as i}from"./Icon-CZqAJ3Mc.js";/* empty css            */import"./iframe-BsoIh6tL.js";import"./preload-helper-PPVm8Dsz.js";import"./LoadingImage-C5_PH-jp.js";import"./Screen-CVBlUFxL.js";import"./Button-DNGR7r22.js";import"./use-drag-controls-ClsZHmCG.js";import"./index-CXHAiFMv.js";const B={title:"Компоненты/Загрузка экранов",component:p,decorators:[i],parameters:{layout:"fullscreen",fitPhone:!0,docs:{description:{component:"Заглушка повторяет структуру экрана, пока загружается его код. В приложении шиммеры появляются на открытом экране после 400 мс ожидания. При системной настройке уменьшенного движения блоки остаются статичными."}}},args:{insets:{top:47,bottom:34}},render:({route:c,insets:m})=>n.jsx("div",{className:"wk-root wk-app",style:{"--wk-safe-top":m.top+"px","--wk-safe-bottom":m.bottom+"px"},children:n.jsx("div",{className:"wk-app__frame",children:n.jsx(p,{app:{back:()=>{},dir:0},route:c,preview:!0})})})},e={name:"Профиль",args:{route:"profile"}},r={name:"Уведомления",args:{route:"reminders"}},u={name:"Подборки тренировок",args:{route:"explore"}},a={name:"Комплекс",args:{route:"complex"}},o={name:"Плеер",args:{route:"player"}},s={name:"Результат тренировки",args:{route:"result"}},t={name:"Измерения тела",args:{route:"edit-measurements"}},F=["Profile","Reminders","Catalog","Complex","Player","Result","Measurements"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Профиль',
  args: {
    route: 'profile'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Уведомления',
  args: {
    route: 'reminders'
  }
}`,...r.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Подборки тренировок',
  args: {
    route: 'explore'
  }
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Комплекс',
  args: {
    route: 'complex'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Плеер',
  args: {
    route: 'player'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Результат тренировки',
  args: {
    route: 'result'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Измерения тела',
  args: {
    route: 'edit-measurements'
  }
}`,...t.parameters?.docs?.source}}};export{u as Catalog,a as Complex,t as Measurements,o as Player,e as Profile,r as Reminders,s as Result,F as __namedExportsOrder,B as default};
