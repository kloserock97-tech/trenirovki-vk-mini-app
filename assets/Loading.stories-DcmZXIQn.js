import{j as u}from"./jsx-runtime-u17CrQMm.js";import{G as t,S as e}from"./Icon-CqTX79uC.js";import{S as a,L as n}from"./LoadingImage-DB2bRL20.js";import{d as s}from"./Player--TMvL8ao.js";import"./iframe-C0cq-Tgw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./Button-Bnz3ZC8l.js";const S={title:"Компоненты/Загрузка иллюстраций",parameters:{docs:{description:{component:"Скелетон занимает место изображения, пока оно загружается. Текст и действия карточки доступны сразу. При уменьшенном движении заглушка статична."}}}},r={name:"Обложки и миниатюры",render:()=>u.jsxs(t,{columns:3,children:[u.jsx(e,{label:"Миниатюра занятия",surface:"white",children:u.jsx(a,{style:{width:64,height:64,borderRadius:12}})}),u.jsx(e,{label:"Подборка тренировок",surface:"white",children:u.jsx(a,{style:{width:112,height:136,borderRadius:18}})}),u.jsx(e,{label:"Выбор комплекса",surface:"white",width:300,children:u.jsx(a,{style:{width:"100%",aspectRatio:2,borderRadius:18}})}),u.jsx(e,{label:"Обложка комплекса",surface:"white",width:300,children:u.jsx(a,{style:{width:"100%",aspectRatio:1}})}),u.jsx(e,{label:"Техника упражнения",surface:"white",width:300,children:u.jsx(a,{style:{width:"100%",aspectRatio:"346 / 224",borderRadius:"var(--wk-radius-button-small)"}})}),u.jsx(e,{label:"Ошибка загрузки иллюстрации",surface:"white",children:u.jsx(n,{style:{width:180,height:180},alt:"Иллюстрация упражнения"})})]})},i={name:"Медиа упражнения",render:()=>u.jsxs(t,{columns:2,children:[u.jsx(e,{label:"Загрузка",surface:"none",width:240,children:u.jsx(s,{state:"loading"})}),u.jsx(e,{label:"Ошибка",surface:"none",width:240,children:u.jsx(s,{state:"error"})})]})},b=["ImagePlaceholders","PlayerLoading"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Обложки и миниатюры',
  render: () => <Gallery columns={3}>
    <Specimen label="Миниатюра занятия" surface="white"><Shimmer style={{
        width: 64,
        height: 64,
        borderRadius: 12
      }} /></Specimen>
    <Specimen label="Подборка тренировок" surface="white"><Shimmer style={{
        width: 112,
        height: 136,
        borderRadius: 18
      }} /></Specimen>
    <Specimen label="Выбор комплекса" surface="white" width={300}><Shimmer style={{
        width: '100%',
        aspectRatio: 2,
        borderRadius: 18
      }} /></Specimen>
    <Specimen label="Обложка комплекса" surface="white" width={300}><Shimmer style={{
        width: '100%',
        aspectRatio: 1
      }} /></Specimen>
    <Specimen label="Техника упражнения" surface="white" width={300}><Shimmer style={{
        width: '100%',
        aspectRatio: '346 / 224',
        borderRadius: 'var(--wk-radius-button-small)'
      }} /></Specimen>
    <Specimen label="Ошибка загрузки иллюстрации" surface="white">
      <LoadingImage style={{
        width: 180,
        height: 180
      }} alt="Иллюстрация упражнения" />
    </Specimen>
  </Gallery>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Медиа упражнения',
  render: () => <Gallery columns={2}>
    <Specimen label="Загрузка" surface="none" width={240}><PlayerMedia state="loading" /></Specimen>
    <Specimen label="Ошибка" surface="none" width={240}><PlayerMedia state="error" /></Specimen>
  </Gallery>
}`,...i.parameters?.docs?.source}}};export{r as ImagePlaceholders,i as PlayerLoading,b as __namedExportsOrder,S as default};
