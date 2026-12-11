import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-NMIdLTO-.js";import{B as p}from"./Button-a2ZlnjsZ.js";import{T as x,a as c}from"./Popup-D-u6HTTg.js";import{a as h}from"./Sheet-B8U8EeLC.js";import{G as i,S as r}from"./Icon-B78S-Ra6.js";import{A as y}from"./index-B8WvLdkD.js";import"./preload-helper-PPVm8Dsz.js";import"./LoadingImage-yM1FguJ1.js";import"./use-transform-CLjmZlly.js";import"./use-reduced-motion-CaI5Hrop.js";import"./index-CXHAiFMv.js";import"./use-drag-controls-DgdX0VNA.js";const f={title:"Компоненты/Попап-элементы"},n={name:"Тултип",render:()=>u.jsxs(i,{title:"Тултип",children:[u.jsx(r,{label:"Обучение",width:300,children:u.jsx(c,{children:"Начнём с сегодня — добавьте ещё день"})}),u.jsx(r,{label:"Перенос",width:300,children:u.jsx(c,{placement:"above",style:{"--wk-tooltip-arrow":"90%"},children:"Перенесли с 3 декабря на 6 декабря"})})]})},a={name:"Тултип расписания · 4 секунды",render:()=>{const[e,t]=m.useState(0);return u.jsx(i,{children:u.jsx(r,{label:"Подсказка в расписании",width:350,children:u.jsxs("div",{className:"wk-stack-4",children:[u.jsx(p,{variant:"secondary",size:"medium",onClick:()=>t(s=>s+1),children:"Повторить"}),u.jsx(h,{active:!0,column:3},e)]})})})}},o={name:"Тост",render:()=>{const[e,t]=m.useState(null),s=()=>t(null),d=[{id:"status",label:"Статус",text:"Все уведомления прочитаны",tone:"success"},{id:"action",label:"С действием",text:"Занятие перенесено на 6 декабря",action:{label:"Вернуть",run:s}}];return u.jsx(i,{children:u.jsx(r,{label:"Тост появляется внизу",width:393,children:u.jsxs("div",{className:"wk-toast-preview",children:[u.jsx("div",{className:"wk-button-line",children:d.map(l=>u.jsx(p,{variant:"secondary",size:"small",onClick:()=>t(l),children:l.label},l.id))}),u.jsx(y,{children:e&&u.jsx(x,{toast:e,onClose:s},e.id)})]})})})}},G=["Tooltips","TimedTooltip","Toasts"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Тултип',
  render: () => <Gallery title="Тултип">
    <Specimen label="Обучение" width={300}><Tooltip>Начнём с сегодня — добавьте ещё день</Tooltip></Specimen>
    <Specimen label="Перенос" width={300}><Tooltip placement="above" style={{
        '--wk-tooltip-arrow': '90%'
      }}>Перенесли с 3 декабря на 6 декабря</Tooltip></Specimen>
  </Gallery>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Тултип расписания · 4 секунды',
  render: () => {
    const [replay, setReplay] = useState(0);
    return <Gallery><Specimen label="Подсказка в расписании" width={350}>
      <div className="wk-stack-4">
        <Button variant="secondary" size="medium" onClick={() => setReplay(count => count + 1)}>Повторить</Button>
        <ScheduleTip key={replay} active column={3} />
      </div>
    </Specimen></Gallery>;
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Тост',
  render: () => {
    const [toast, setToast] = useState(null);
    const close = () => setToast(null);
    const examples = [{
      id: 'status',
      label: 'Статус',
      text: 'Все уведомления прочитаны',
      tone: 'success'
    }, {
      id: 'action',
      label: 'С действием',
      text: 'Занятие перенесено на 6 декабря',
      action: {
        label: 'Вернуть',
        run: close
      }
    }];
    return <Gallery>
      <Specimen label="Тост появляется внизу" width={393}>
        <div className="wk-toast-preview">
          <div className="wk-button-line">{examples.map(example => <Button key={example.id} variant="secondary" size="small" onClick={() => setToast(example)}>{example.label}</Button>)}</div>
          <AnimatePresence>{toast && <Toast key={toast.id} toast={toast} onClose={close} />}</AnimatePresence>
        </div>
      </Specimen>
    </Gallery>;
  }
}`,...o.parameters?.docs?.source}}};export{a as TimedTooltip,o as Toasts,n as Tooltips,G as __namedExportsOrder,f as default};
