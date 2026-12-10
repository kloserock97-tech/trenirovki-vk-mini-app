import{j as u}from"./jsx-runtime-u17CrQMm.js";import{G as t,S as e}from"./Icon-BSxj6Ny7.js";import{S as r,L as n}from"./LoadingImage-DmCfhltc.js";import{d as s}from"./Player-CccUyz73.js";import"./iframe-B_NB7Bzn.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./Button-Dzdta980.js";import"./workoutProgress-C-SEy5Hc.js";import"./index-CZFiw7iu.js";const x={title:"Компоненты/Загрузка иллюстраций",parameters:{docs:{description:{component:"Скелетон занимает место изображения, пока оно загружается. Текст и действия карточки доступны сразу. При уменьшенном движении заглушка статична."}}}},a={name:"Обложки и миниатюры",render:()=>u.jsxs(t,{columns:3,children:[u.jsx(e,{label:"Миниатюра занятия",surface:"white",children:u.jsx(r,{style:{width:64,height:64,borderRadius:12}})}),u.jsx(e,{label:"Подборка тренировок",surface:"white",children:u.jsx(r,{style:{width:112,height:136,borderRadius:18}})}),u.jsx(e,{label:"Выбор комплекса",surface:"white",width:300,children:u.jsx(r,{style:{width:"100%",aspectRatio:2,borderRadius:18}})}),u.jsx(e,{label:"Обложка комплекса",surface:"white",width:300,children:u.jsx(r,{style:{width:"100%",aspectRatio:1}})}),u.jsx(e,{label:"Техника упражнения",surface:"white",width:300,children:u.jsx(r,{style:{width:"100%",aspectRatio:"346 / 224",borderRadius:"var(--wk-radius-button-small)"}})}),u.jsx(e,{label:"Ошибка загрузки иллюстрации",surface:"white",children:u.jsx(n,{style:{width:180,height:180},alt:"Иллюстрация упражнения"})})]})},i={name:"Медиа упражнения",render:()=>u.jsxs(t,{columns:2,children:[u.jsx(e,{label:"Загрузка",surface:"none",width:240,children:u.jsx(s,{state:"loading"})}),u.jsx(e,{label:"Ошибка",surface:"none",width:240,children:u.jsx(s,{state:"error"})})]})},y=["ImagePlaceholders","PlayerLoading"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Медиа упражнения',
  render: () => <Gallery columns={2}>
    <Specimen label="Загрузка" surface="none" width={240}><PlayerMedia state="loading" /></Specimen>
    <Specimen label="Ошибка" surface="none" width={240}><PlayerMedia state="error" /></Specimen>
  </Gallery>
}`,...i.parameters?.docs?.source}}};export{a as ImagePlaceholders,i as PlayerLoading,y as __namedExportsOrder,x as default};
