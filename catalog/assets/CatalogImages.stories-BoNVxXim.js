import{j as s}from"./jsx-runtime-u17CrQMm.js";import{t as o,c as n}from"./stories-DKLwQAun.js";const l=[...new Map(n.flatMap(e=>e.moves).map(e=>[e.id,e])).values()],p={title:"Сценарии/Подборки тренировок",parameters:{layout:"fullscreen"}},t={name:"Каталог изображений",render:()=>s.jsxs("main",{className:"wk-root wk-asset-gallery",children:[s.jsx("h1",{className:"wk-title-lg",children:"Каталог изображений"}),s.jsx(i,{title:"Темы",kind:"topics",items:o.map(e=>({...e,image:e.cover}))}),s.jsx(i,{title:"Комплексы",kind:"workouts",items:n.map(e=>({id:e.key,title:e.title,caption:e.minutes+" мин",image:e.cover}))}),s.jsx(i,{title:"Упражнения",kind:"exercises",items:l.map(e=>({id:e.id,title:e.name,caption:e.muscles,image:e.poster}))})]})};function i({title:e,kind:u,items:c}){return s.jsxs("section",{className:"wk-asset-gallery__section","data-kind":u,children:[s.jsx("h2",{className:"wk-title-md",children:e}),s.jsx("div",{children:c.map(a=>s.jsxs("figure",{children:[s.jsx("img",{src:a.image,alt:"",loading:"lazy"}),s.jsxs("figcaption",{children:[s.jsx("strong",{children:a.title}),a.caption&&s.jsx("span",{className:"wk-caption",children:a.caption})]})]},a.id))})]})}const d=["Images"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Каталог изображений',
  render: () => <main className="wk-root wk-asset-gallery">
    <h1 className="wk-title-lg">Каталог изображений</h1>
    <ImageSection title="Темы" kind="topics" items={topics.map(topic => ({
      ...topic,
      image: topic.cover
    }))} />
    <ImageSection title="Комплексы" kind="workouts" items={catalogPlans.map(plan => ({
      id: plan.key,
      title: plan.title,
      caption: plan.minutes + ' мин',
      image: plan.cover
    }))} />
    <ImageSection title="Упражнения" kind="exercises" items={exercises.map(move => ({
      id: move.id,
      title: move.name,
      caption: move.muscles,
      image: move.poster
    }))} />
  </main>
}`,...t.parameters?.docs?.source}}};export{t as Images,d as __namedExportsOrder,p as default};
