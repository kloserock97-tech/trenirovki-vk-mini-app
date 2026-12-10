import{j as e}from"./jsx-runtime-u17CrQMm.js";import{l as n,I as s,G as c,S as l,s as u}from"./Icon-BpuhNN7R.js";import"./iframe-NFM-Rlj3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";const g={title:"Компоненты/Иконки",component:s,excludeStories:["IconPairs"],decorators:[(r,i)=>i.parameters.iconGallery?e.jsx(r,{}):u(r)],args:{name:"calendar",size:24,variant:"outline"},argTypes:{name:{control:"select",options:n},size:{control:"select",options:[16,20,24,32]},variant:{control:"inline-radio",options:["outline","fill"]}}},a={name:"Иконка"};function t(){return e.jsx(c,{title:"Phosphor · контур и заливка",description:"Слева контур, справа заливка.",children:n.map(r=>e.jsx(l,{label:r,children:e.jsxs("div",{style:{display:"flex",gap:16},children:[e.jsx(s,{name:r,variant:"outline",title:r+" · контур"}),e.jsx(s,{name:r,variant:"fill",title:r+" · заливка"})]})},r))})}const o={name:"Библиотека Figma",parameters:{iconGallery:!0},render:()=>e.jsx(t,{})};t.__docgenInfo={description:"",methods:[],displayName:"IconPairs"};const I=["Playground","IconPairs","Library"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Иконка'
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Библиотека Figma',
  parameters: {
    iconGallery: true
  },
  render: () => <IconPairs />
}`,...o.parameters?.docs?.source}}};export{t as IconPairs,o as Library,a as Playground,I as __namedExportsOrder,g as default};
