import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as i}from"./iframe-DKsc1OTN.js";import{B as p}from"./Button-C13RHCZV.js";import{H as h,T as D,a as m}from"./Popup-d-XUNUHl.js";import{a as F}from"./Sheet-Zm7nTcsV.js";import{G as c,S as n}from"./Icon-DxdrAr25.js";import{A as E}from"./index-CtgYCf7E.js";import"./preload-helper-PPVm8Dsz.js";import"./LoadingImage-W4T2WSWS.js";import"./use-transform-gZ2sTraK.js";import"./use-reduced-motion-ehtj4a7s.js";import"./index-CXHAiFMv.js";import"./use-drag-controls-CHFHrKDF.js";const H={title:"Компоненты/Попап-элементы"},s={name:"Тултип",render:()=>{const[e,t]=i.useState(!0);return u.jsxs(c,{title:"Тултип",children:[u.jsx(n,{label:"Обучение",width:300,children:u.jsx(m,{children:"Начнём с сегодня — добавьте ещё день"})}),u.jsx(n,{label:"Перенос",width:300,children:u.jsx(m,{placement:"above",style:{"--wk-tooltip-arrow":"90%"},children:"Перенесли с 3 декабря на 6 декабря"})}),u.jsx(n,{label:"Справка",width:300,children:e?u.jsx(m,{title:"Напоминания",onClose:()=>t(!1),children:"Напомним за день и в день тренировки"}):u.jsx(p,{variant:"tertiary",onClick:()=>t(!0),children:"Показать справку"})})]})}},a={name:"Тултип расписания · 4 секунды",render:()=>{const[e,t]=i.useState(0);return u.jsx(c,{children:u.jsx(n,{label:"Подсказка в расписании",width:350,children:u.jsxs("div",{className:"wk-stack-4",children:[u.jsx(p,{variant:"secondary",size:"medium",onClick:()=>t(r=>r+1),children:"Повторить"}),u.jsx(F,{active:!0,column:3},e)]})})})}},l={name:"Хинт",render:()=>{const e=i.useId();return u.jsx(c,{children:u.jsx(n,{label:"Подпись к иконке",children:u.jsx(h,{id:e,children:"Уведомления"})})})}},o={name:"Тост",render:()=>{const[e,t]=i.useState(null),r=()=>t(null),x=[{id:"status",label:"Статус",text:"Все уведомления прочитаны"},{id:"action",label:"С действием",text:"Занятие перенесено на 6 декабря",action:{label:"Отменить",run:r}},{id:"error",label:"Ошибка",text:"Календарь не обновился",tone:"error",action:{label:"Повторить",run:r}}];return u.jsx(c,{children:u.jsx(n,{label:"Тост появляется внизу",width:393,children:u.jsxs("div",{className:"wk-toast-preview",children:[u.jsx("div",{className:"wk-button-line",children:x.map(d=>u.jsx(p,{variant:"secondary",size:"small",onClick:()=>t(d),children:d.label},d.id))}),u.jsx(E,{children:e&&u.jsx(D,{toast:e,onClose:r},e.id)})]})})})}},N=["Tooltips","TimedTooltip","Hints","Toasts"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Тултип',
  render: () => {
    const [help, setHelp] = useState(true);
    return <Gallery title="Тултип">
      <Specimen label="Обучение" width={300}><Tooltip>Начнём с сегодня — добавьте ещё день</Tooltip></Specimen>
      <Specimen label="Перенос" width={300}><Tooltip placement="above" style={{
          '--wk-tooltip-arrow': '90%'
        }}>Перенесли с 3 декабря на 6 декабря</Tooltip></Specimen>
      <Specimen label="Справка" width={300}>{help ? <Tooltip title="Напоминания" onClose={() => setHelp(false)}>Напомним за день и в день тренировки</Tooltip> : <Button variant="tertiary" onClick={() => setHelp(true)}>Показать справку</Button>}</Specimen>
    </Gallery>;
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Хинт',
  render: () => {
    const id = useId();
    return <Gallery><Specimen label="Подпись к иконке"><Hint id={id}>Уведомления</Hint></Specimen></Gallery>;
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Тост',
  render: () => {
    const [toast, setToast] = useState(null);
    const close = () => setToast(null);
    const examples = [{
      id: 'status',
      label: 'Статус',
      text: 'Все уведомления прочитаны'
    }, {
      id: 'action',
      label: 'С действием',
      text: 'Занятие перенесено на 6 декабря',
      action: {
        label: 'Отменить',
        run: close
      }
    }, {
      id: 'error',
      label: 'Ошибка',
      text: 'Календарь не обновился',
      tone: 'error',
      action: {
        label: 'Повторить',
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
}`,...o.parameters?.docs?.source}}};export{l as Hints,a as TimedTooltip,o as Toasts,s as Tooltips,N as __namedExportsOrder,H as default};
