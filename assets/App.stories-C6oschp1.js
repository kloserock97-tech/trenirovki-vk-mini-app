import{j as g}from"./jsx-runtime-u17CrQMm.js";import{W as Ru}from"./WorkoutsApp-CVwjsyBj.js";import{p as ku}from"./Icon-BftlUGML.js";import"./iframe-BLVZCjuF.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-DZg-ZCun.js";import"./index-CXHAiFMv.js";/* empty css            */import"./Calendar-DSLjnUTs.js";import"./Cards-CeTA6bt-.js";import"./LoadingImage-CoP-igNj.js";import"./use-transform-CyL95L7i.js";import"./Popup-DmRdkjV4.js";import"./CatalogFilter-CdOf9hXO.js";import"./Feedback-DOKScv3i.js";import"./Sheet-DnBuJo-N.js";import"./use-reduced-motion-BkjuHuhc.js";import"./Player-BKAXjmuG.js";import"./Account-1Vrj1-W-.js";import"./data-9nK6z3Yx.js";import"./Logo-CPGtgf0r.js";const n="2026-12-03",a={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},gu={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},O={...a,history:[]},Bu={...a,history:[{day:n,key:"body-20",completed:5,total:5},...a.history]},hu={key:"body-20",day:n,sessionId:"schedule:"+n},y={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},B={...a,addedSessions:{[n]:[y]}},Mu={reminderUpdates:[{id:"streak-example",type:"streak",created:n,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:a.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},m={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:n,sessionId:hu.sessionId,paused:!1,loading:!1},Du=e=>({...m,completed:e,finished:!0,paused:!0}),ee={title:"Сценарии/Мини-приложение",component:Ru,decorators:[ku],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:n,persist:!1,insets:{top:47,bottom:34}}},u=e=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),N={name:"Первый вход",args:{initialScreen:"welcome"},parameters:{...u("1402-25907"),fitPhone:!0}},I={name:"1.2 · Главная до настройки",args:{initialState:{}},parameters:u("229-45")},L={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"},parameters:u("229-172")},E={name:"1.4 · Сегодня и завтра",args:{initialState:a},parameters:u("229-362")},V={name:"1.8 · Виджет «План составлен»",args:{initialState:O,initialPlanNotice:"docked"},parameters:u("230-5867")},_={name:"1.8 · Сохранение плана · отскок",args:{initialState:{},initialSheet:"schedule"},parameters:{fitPhone:!0,docs:{description:{story:"Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета."}}}},H={name:"1.9 · Месяц",args:{initialState:a,initialScreen:"month"},parameters:u("859-24102")},j={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"},parameters:u("230-6810")},U={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:a},parameters:u("230-7038")},h={name:"2.1 · Комплекс",args:{initialState:a,initialScreen:"complex",initialView:hu},parameters:u("849-15315")},J={name:"2.11 · Комплекс · прокрутка до упражнений",args:h.args,parameters:u("849-15430"),play:({canvasElement:e})=>{const r=e.querySelector(".wk-complex__scroll");r&&(r.scrollTop=r.scrollHeight)}},F={name:"2.2 · Упражнение на повторы",args:{initialState:a,initialScreen:"player",initialRun:m},parameters:u("850-15493")},K={name:"2.3 · Отдых между упражнениями",args:{initialState:a,initialScreen:"player",initialRun:{...m,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}},parameters:u("850-15662")},$={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:a,initialRun:{...m,step:1,elapsed:151,completed:["1689"]}},parameters:u("858-15747")},z={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:a,initialRun:{...m,step:2,elapsed:340,completed:["1689","3132"]}},parameters:u("858-15810")},G={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:a,initialRun:{...m,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:u("858-15874")},Q={name:"2.7 · Упражнение на время",args:{initialState:a,initialScreen:"player",initialRun:{...m,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}},parameters:u("850-15580")},X={name:"2.18 · Пауза",args:{initialState:a,initialScreen:"player",initialSheet:"pause",initialRun:{...m,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}},parameters:u("851-15674")},Y={name:"2.13 · Загрузка иллюстрации упражнения",args:{initialState:a,initialScreen:"player",initialRun:m,mediaState:"loading"},parameters:u("229-1488")},Z={name:"2.12 · Тренировка не загрузилась",args:{initialState:a,initialScreen:"player",initialRun:m,mediaState:"error"},parameters:u("229-1453")},S={name:"2.8 · Результат и оценка",args:{initialState:Bu,initialScreen:"result",initialRun:Du(["1689","3132","0659","1373","1407"])},parameters:u("228-386")},u4={name:"2.9 · Занятие выполнено",args:{initialState:Bu},parameters:u("229-575")},e4={name:"2.14 · Занятие без выполнения",args:{initialState:{...a,history:[{day:n,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:Du([])},parameters:u("229-1412")},a4={name:"2.15 · Частично выполнено",args:{initialState:{...a,history:[{day:n,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:Du(["1689","3132"])},parameters:u("229-975")},r4={name:"3.2 · Свободный день",args:{initialState:a,initialScreen:"month",initialSelected:"2026-12-07"},parameters:u("846-14190")},n4={name:"3.13 · Выбран свободный день",args:{initialState:a,initialSelected:"2026-12-05"},parameters:u("230-3957")},t4={name:"3.11 · Следующая неделя",args:{initialState:a,initialSelected:"2026-12-10"},parameters:u("230-4363")},s4={name:"4.1 · Управление занятием",args:{initialState:a,initialSheet:"manage"},parameters:u("229-1541")},x={name:"4.2 · Перенос занятия",args:{initialState:a,initialSheet:"move"},parameters:u("229-1697")},C={name:"6.3 · Техника упражнения",args:{initialState:a,initialScreen:"complex",initialView:hu,initialSheet:"technique:1689"},parameters:{...u("230-7284"),hideStatus:!0}},i4={name:"6.13 · Техника · Растяжка плеча",args:{...C.args,initialView:{key:"balance-15"},initialSheet:"technique:0669"},parameters:{...u("230-8190"),fitPhone:!0}},o4={name:"Безопасные отступы VK",args:{initialState:a,insets:{top:44,bottom:34}}},c4={name:"Широкое окно",parameters:{phone:!1},decorators:[e=>g.jsx("div",{style:{height:"100vh"},children:g.jsx(e,{})})],args:{initialState:a,wide:!0,insets:{top:0,bottom:0}}},w={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:a},parameters:u("230-9759")},m4={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:gu}},l4={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"},parameters:u("230-9821")},f={name:"9.3 · Ввод физических ограничений",args:{initialScreen:"edit-limit"},parameters:u("230-9854")},d4={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:gu},parameters:u("230-9934")},p4={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}},parameters:u("230-9967")},y4={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"},parameters:u("230-10090")},A={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"},parameters:u("230-10121")},S4={name:"9.8 · Ошибка в поле измерения",args:A.args,play:async({canvas:e,userEvent:r})=>{const p=await e.findByRole("textbox",{name:"Рост, см"});await r.type(p,"0");const Eu=await e.findByText("Введите число больше нуля, до двух знаков после запятой."),Pu=e.getByRole("button",{name:"Сохранить измерения"});if(p.getAttribute("aria-describedby")!==Eu.id||!Pu.disabled)throw new Error("Ошибка измерения не связана с полем или сохранение доступно.")}},g4={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:gu},parameters:u("230-10191")},v={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:Mu},parameters:u("230-5320")},B4={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:a},parameters:{...u("230-5373"),fitPhone:!0}},D4={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...B,reminderMode:"off"}},parameters:u("230-5436")},E4={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"},parameters:u("230-9726")},b={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:a},parameters:u("230-6666")},h4={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...a,moved:{[n]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:n,to:"2026-12-06",created:n}]}},parameters:u("229-2606")},F4={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...a,cancelled:[n],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:n,to:null,created:n}]}},parameters:u("230-434")},x4={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{...a,history:[{day:n,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}},parameters:u("229-1028")},C4={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[e=>g.jsx("div",{style:{height:560,maxWidth:360},children:g.jsx(e,{})})],args:{...F.args,insets:{top:0,bottom:16}}},w4={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:a,initialSheet:"add"},parameters:u("997-17653")},f4={name:"1.19 · Два занятия сегодня",args:{initialState:B},parameters:u("998-17994")},A4={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:B,initialScreen:"month"},parameters:u("1003-18848")},v4={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...B,history:Bu.history},initialScreen:"result",initialRun:Du(["1689","3132","0659","1373","1407"])},parameters:u("998-18257")},b4={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:a,initialSelected:"2026-12-05",initialSheet:"add"},parameters:u("997-17799")},P4={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{...a,addedSessions:{"2026-12-05":[{...y,key:"body-20",reminder:"09:00"}]}}},parameters:u("998-18362")},R4={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{...a,addedSessions:{"2026-12-10":[y]}}},parameters:u("998-18534")},k4={name:"4.6 · Перенос на день с другим занятием",args:x.args,parameters:u("229-1867"),play:async({canvas:e,userEvent:r})=>{const p=await e.findByRole("button",{name:"Пт 4 1 занятие"});await r.click(p),p.blur()}},M4={name:"4.8 · Подтверждение отмены занятия",args:{...E.args,initialSheet:"confirm-cancel"},parameters:u("229-2669")},c={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:a},parameters:{...u("230-8721"),fitPhone:!0}},P={name:"6.15 · Подборки · до 10 минут",args:{...c.args,initialFilter:10},parameters:u("230-9515")},T4={name:"6.15 · Подборки · 15–20 минут",args:{...c.args,initialFilter:"long"}},W4={name:"6.16 · Подборки · баланс",args:{...c.args,initialFilter:"balance"},parameters:u("230-9611")},q4={name:"6.16 · Баланс до 10 минут",args:P.args,parameters:{fitPhone:!0},play:async({canvas:e,userEvent:r})=>{await r.click((await e.findByRole("radio",{name:"Баланс"})).closest("label")),await e.findByRole("heading",{name:"1 комплекс"})}},O4={name:"6.18 · Сортировка подборок",args:{...c.args,initialSheet:"sort"},parameters:{...u("996-17708"),fitPhone:!0}},N4={name:"8.5 · Все уведомления прочитаны",args:v.args,parameters:u("1002-18873"),play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"Отметить все прочитанными"})),await e.findByText("Все уведомления прочитаны")}},I4={name:"9.10 · Расписание из профиля",args:w.args,parameters:u("999-18599"),play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:/^Расписание(?: |$)/})),await e.findByRole("dialog",{name:"Расписание"}),await e.findByRole("button",{name:"Сохранить изменения",exact:!0})}},R={name:"1.5.1 · Месяц · выбран день без расписания",args:{initialState:{},initialScreen:"month",initialSelected:"2026-12-05"},parameters:u("1118-26710"),play:async({canvas:e})=>{if(await e.findByRole("button",{name:"Составить расписание"}),e.queryByRole("button",{name:/Добавить .*занятие/}))throw new Error("Без расписания доступно разовое занятие.")}},L4={name:"1.7.2 · Месяц · выбран день после окончания плана",args:{...R.args,initialState:{...a,schedule:{...a.schedule,endDate:"2026-12-02"}}},parameters:u("1118-26879"),play:async({canvas:e})=>{if(await e.findByRole("button",{name:"Составить новое расписание"}),e.queryByRole("button",{name:/Добавить .*занятие/}))throw new Error("После окончания плана доступно разовое занятие.")}},V4={name:"1.7 · Ранее сохранённое разовое занятие",args:{initialState:{addedSessions:{[n]:[{...y,key:"body-20",reminder:"09:00"}]}}},parameters:u("230-8361")},k={name:"4.9 · Занятие отменено · отдельный блок",args:{initialState:{...a,cancelled:[n]}},parameters:u("230-45")},_4={name:"6.17 · Как выбрать комплекс",args:{...c.args,initialSheet:"collection-help"},parameters:{...u("230-9707"),fitPhone:!0}},H4={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{...a,saved:["body-20","balance-10"]}},parameters:u("230-5182")},j4={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:u("230-5287")},U4={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{...a,saved:["body-20"]}},parameters:u("230-5251"),play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await e.findByText("Сохранённых комплексов пока нет")}},Su={parameters:{phone:!1},decorators:[e=>g.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:g.jsx(e,{})})]},fu="2026-12-08",Tu={day:fu,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},Au={today:fu,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[Tu]}},J4={name:"2.17 · Месяц · продолжить или добавить",args:Au,parameters:u("859-16672")},K4={...Su,name:"2.17 · Месяц · частичное занятие на компактном экране",args:Au},Fu={...B,addedSessions:{[n]:[y,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},$4={name:"1.19.1 · Три занятия · статистика над списком",args:{initialState:Fu},parameters:u("1040-78")},z4={...Su,name:"1.20.1 · Три занятия · прокрутка календаря и списка",args:{initialScreen:"month",initialState:Fu,insets:{top:42,bottom:34}}},G4={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"Составить расписание"})),await r.click(await e.findByRole("button",{name:"Сохранить расписание"})),await e.findByText("План составлен",{selector:".wk-plan-saved strong"}),await r.click(await e.findByRole("button",{name:"Добавить тренировку"})),await e.findByRole("dialog",{name:"Ещё одно занятие"})}},vu={...Fu,history:[{day:n,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},Q4={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:vu},parameters:u("1023-18935"),play:async({canvas:e,canvasElement:r})=>{if(await e.findByRole("button",{name:"Начать тренировку",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку",exact:!0}),r.querySelectorAll(".wk-home__day .wk-schedule-section > .wk-schedule-section__content .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!r.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},X4={...Su,name:"1.20 · Несколько занятий · компактные действия",args:{initialScreen:"month",initialState:vu,insets:{top:42,bottom:34}},parameters:{...Su.parameters,...u("1053-19243")},play:async({canvas:e,canvasElement:r})=>{if(await e.findByRole("button",{name:"Начать тренировку: Занятие на всё тело",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),r.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются компактные действия")}},Y4={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{...a,limits:"Без прыжков"}},parameters:u("1057-20355"),play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"Начать тренировку",exact:!0})),await e.findByRole("dialog",{name:"Учтите ограничения"})}},Z4={name:"1.3.1 · Недельный план · дата уже заполнена",parameters:u("1061-20422"),args:{initialSheet:"schedule",initialState:{...a,addedSessions:{"2026-12-05":[y,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"суббота",exact:!0})),await e.findByText(/Уже есть 3 занятия 5 декабря/)}},u0={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...B,cancelledSessions:{[n]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:u("1057-19767"),play:async({canvas:e})=>{await e.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},e0={name:"4.9.2 · Отменённое занятие удалено",args:k.args,play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"Удалить отменённое занятие: Занятие на всё тело"})),await e.findByText("Отменённое занятие удалено")}},a0={name:"4.13 · Заменить комплекс на день",args:{initialState:a,initialSelected:"2026-12-04",initialSheet:"replace"},parameters:u("1105-20818")},r0={name:"4.14 · Комплекс заменён на одну дату",args:{initialSelected:"2026-12-04",initialState:{...a,swapped:{"schedule:2026-12-04":"balance-15"}}},parameters:u("1105-20886")},M={name:"6.19 · Комплекс из подборки",args:{initialState:a,initialScreen:"complex",initialView:{key:"balance-15",source:"catalog"}},parameters:u("1107-21856")},T={name:"6.20 · Добавить в календарь",args:{...M.args,initialSheet:"place"},parameters:u("1105-20919")},n0={name:"6.20.1 · Выбрать дату в календаре",args:T.args,parameters:u("1105-20984"),play:async({canvas:e,userEvent:r})=>{await r.click(await e.findByRole("button",{name:"Другой",exact:!0})),await e.findByRole("dialog",{name:"Календарь на месяц"})}},t0={name:"6.21 · Комплекс из подборки добавлен",args:{initialSelected:"2026-12-05",initialState:{...a,addedSessions:{"2026-12-05":[{id:"one-off:catalog",key:"balance-15",oneOff:!0,reminder:"09:00"}]}}},parameters:u("1105-21031")},s="2026-12-04",D="2026-12-05",t="2026-12-06",xu={...a,schedule:{days:[1,3],key:"body-20",endDate:"2026-12-02"},history:[{day:"2026-12-01",key:"body-20",completed:5,total:5}]},bu={...a,schedule:{...a.schedule,startDate:"2026-11-19"},history:[]},Cu=e=>({...a,cancelled:[e]}),d=(e,r)=>({...a,hiddenSessions:["schedule:"+e],addedSessions:{[r]:[{id:"schedule:"+e,key:"body-20",movedFrom:e}]}}),wu={...a,addedSessions:{[D]:[{...y,id:"one-off-saturday"}]}},i=(e,r=a)=>({initialScreen:"month",initialSelected:e,initialState:r}),l=(e,r,p=a,Eu)=>({initialSelected:e,initialSheet:r,initialState:p,initialTarget:{day:e},initialActionDate:Eu}),o=(e,r)=>({initialScreen:"complex",initialState:a,initialView:{key:e,source:"catalog"},...r?{initialSheet:"technique:"+r}:{}}),s0={name:"1.5 · Месяц · До настройки",args:i(n,{}),parameters:u("859-25556")},i0={name:"1.6 · Главная · период тренировок завершён",args:{initialState:xu},parameters:u("1118-26757")},o0={name:"1.7 · Месяц · период тренировок завершён",args:i(n,xu),parameters:u("1118-26785")},c0={name:"1.7.1 · Месяц · занятие из завершённого периода",args:i("2026-12-01",xu),parameters:u("1118-26832")},m0={name:"1.10 · Напоминания выключены",args:{initialState:{...a,reminderMode:"off"}},parameters:u("230-6304")},l0={name:"1.11 · Месяц · Напоминания выключены",args:i(n,{...a,reminderMode:"off"}),parameters:u("859-24829")},d0={name:"1.3.2 · Паттерн · Варианты напоминаний",args:b.args,parameters:u("999-18521")},p0={name:"1.14 · Предпросмотр · самостоятельный подбор",args:o("balance-15"),parameters:u("943-47145")},y0={name:"1.15 · Из подборки · Комплекс выбран",args:{initialState:{...a,schedule:{days:[3,4],key:"balance-15"}},initialSheet:"schedule"},parameters:u("230-7378")},S0={name:"1.16 · Календарь · Выбранный комплекс",args:i(n,{...a,schedule:{days:[3,4],key:"balance-15"}}),parameters:u("943-47249")},g0={name:"1.8.1 · Сохраняем план",args:{initialState:O,initialPlanNotice:"progress"},parameters:u("1079-20486")},B0={name:"1.8.2 · План составлен · подтверждение",args:{initialState:O,initialPlanNotice:"success"},parameters:u("1079-20537")},D0={name:"2.10 · Месяц · Выполнено",args:i(n,Bu),parameters:u("859-15918")},W={name:"2.8.1 · Оценка · что было тяжело",args:S.args,parameters:u("904-16799"),play:async({canvas:e,userEvent:r})=>{await r.click((await e.findByRole("radio",{name:"Тяжело"})).closest("label")),await e.findByText("Что было тяжело?")}},E0={name:"2.8.2 · Оценка учтена",args:S.args,parameters:u("904-16843"),play:async({canvas:e,userEvent:r})=>{await W.play({canvas:e,userEvent:r}),await r.click(await e.findByRole("button",{name:"Темп",exact:!0})),await r.click(await e.findByRole("button",{name:"Боль или дискомфорт",exact:!0})),await r.click(await e.findByRole("button",{name:"Готово",exact:!0})),await e.findByText("Оценка сохранена")}},h0={name:"3.1 · Календарь · занятие сегодня",args:{initialState:a,initialSelected:n},parameters:u("846-13695")},F0={name:"3.3 · Разовое занятие · 5 декабря",args:l(D,"add"),parameters:u("230-3177")},x0={name:"3.4 · Разовое занятие добавлено · 5 декабря",args:{initialState:wu,initialSelected:D},parameters:u("230-3328")},C0={name:"3.5 · Отмена разового занятия · 5 декабря",args:l(D,"confirm-cancel",wu),parameters:u("230-3450")},w0={name:"3.6 · Календарь · выполненный день",args:{initialState:a,initialSelected:"2026-11-26"},parameters:u("846-15171")},f0={name:"3.7 · Месяц · Свободный день",args:i(D),parameters:u("859-21898")},A0={name:"3.8 · Следующий месяц · январь",args:i("2027-01-01"),parameters:u("859-21083")},v0={name:"3.9 · Первая неделя января",args:{initialState:a,initialSelected:"2027-01-04"},parameters:u("230-3849")},b0={name:"3.10 · Предыдущий месяц · ноябрь",args:i("2026-11-26"),parameters:u("859-22630")},P0={name:"3.12 · Предыдущая неделя · ноябрь",args:{initialState:a,initialSelected:"2026-11-26"},parameters:u("230-4718")},R0={name:"3.14 · Календарь · ближайшие дни",args:{initialState:a,initialSelected:s},parameters:u("230-2380")},k0={name:"3.16 · Пропущенное занятие",args:{initialState:bu,initialSelected:"2026-11-26"},parameters:u("230-5469")},M0={name:"3.17 · Месяц · Пропущенное занятие",args:i("2026-11-26",bu),parameters:u("859-23376")},T0={name:"4.3 · 6 декабря выбрано · перенос с 3 декабря",args:l(n,"move",a,t),parameters:u("229-2037")},W0={name:"4.4 · Тренировка перенесена",args:{initialState:d(n,t),initialSelected:t},parameters:u("229-2207")},q0={name:"4.5 · Месяц · перенос с 3 декабря",args:i(t,d(n,t)),parameters:u("859-17415")},O0={name:"4.10 · Месяц · отмена 3 декабря",args:i(n,Cu(n)),parameters:u("859-18146")},N0={name:"4.12 · Календарь · перенос занятия",args:{...i(n),initialMoving:{day:n,ids:["schedule:"+n]}},parameters:u("846-14674")},I0={name:"4.5.1 · Месяц · из уведомления о переносе",args:{...i(t,d(n,t)),initialMovedHint:{day:t,from:n}},parameters:u("1183-24010")},L0={name:"4.6.1 · Перенос на 4 декабря · два занятия",args:{initialState:d(n,s),initialSelected:s},parameters:u("1264-25142")},V0={name:"5.1 · Управление занятием",args:l(s,"manage"),parameters:u("230-497")},_0={name:"5.2 · Перенести занятие с 4 декабря",args:l(s,"move"),parameters:u("230-654")},H0={name:"5.6 · Перенос 4 декабря · конфликт",args:l(s,"move",{...wu},D),parameters:u("230-825")},j0={name:"5.3 · 6 декабря выбрано · перенос с 4 декабря",args:l(s,"move",a,t),parameters:u("230-996")},U0={name:"5.4 · Занятие перенесено с 4 на 6 декабря",args:{initialState:d(s,t),initialSelected:t},parameters:u("230-1167")},J0={name:"5.5 · Месяц · перенос с 4 декабря",args:i(t,d(s,t)),parameters:u("859-18881")},K0={name:"5.6.1 · Перенос на 3 декабря · два занятия",args:{initialState:d(s,n),initialSelected:n},parameters:u("1264-25335")},$0={name:"5.7 · Отмена занятия · 4 декабря",args:l(s,"confirm-cancel"),parameters:u("230-1564")},z0={name:"5.8 · 4 декабря · занятие отменено",args:{initialState:Cu(s),initialSelected:s},parameters:u("230-1725")},G0={name:"5.9 · Месяц · отмена 4 декабря",args:i(s,Cu(s)),parameters:u("859-19612")},Q0={name:"5.10 · Управление занятием · 6 декабря",args:l(t,"manage",d(s,t)),parameters:u("230-2446")},X0={name:"5.11 · Подтверждение отмены",args:l(t,"confirm-cancel",d(s,t)),parameters:u("230-2601")},q={name:"5.12 · 6 декабря · занятие отменено",args:{initialSelected:t,initialState:{...a,cancelledSessions:{[t]:[{sessionId:"schedule:"+s,key:"body-20"}]},hiddenSessions:["schedule:"+s]}},parameters:u("230-2762")},Y0={name:"5.13 · Месяц · отмена 6 декабря",args:{...q.args,initialScreen:"month"},parameters:u("859-20345")},Z0={name:"6.1 · Explore · Есть расписание",args:c.args,parameters:u("230-5080")},uu={name:"6.2 · Занятие на всё тело · 20 мин",args:o("body-20"),parameters:u("230-7120")},eu={name:"6.4 · Приседания с опорой руками",args:o("body-20","3132"),parameters:u("230-7308")},au={name:"6.5 · Отжимания от стены",args:o("body-20","0659"),parameters:u("230-7331")},ru={name:"6.6 · Подъём на носки стоя без отягощения",args:o("body-20","1373"),parameters:u("230-7896")},nu={name:"6.7 · Растяжка икроножной мышцы с носком у стены",args:o("body-20","1407"),parameters:u("230-7355")},tu={name:"6.8 · Комплекс · учтите ограничения",args:{...o("body-20"),initialState:{...a,...gu}},parameters:u("230-10001")},su={name:"6.9 · Подвижность и баланс · 15 мин",args:o("balance-15"),parameters:u("230-7723")},iu={name:"6.10 · Техника · Движения стопой",args:o("balance-15","1368"),parameters:u("230-7873")},ou={name:"6.11 · Занятие на всё тело · 10 мин",args:o("body-10"),parameters:u("230-7918")},cu={name:"6.12 · Подвижность и баланс · 10 мин",args:o("balance-10"),parameters:u("230-8054")},mu={name:"6.19.1 · Комплекс из подборки · без активного расписания",args:{...o("balance-15"),initialState:{}},parameters:u("1120-24016")},lu={name:"6.20.2 · Подтвердить дату разового занятия",args:{...o("balance-15"),initialSheet:"place-confirm",initialTarget:{day:t}},parameters:u("1266-24583")},du={name:"9.4 · Ограничения · черновик записи",args:f.args,parameters:u("230-9896"),play:async({canvas:e,userEvent:r})=>{await r.type(await e.findByRole("textbox",{name:"Описание ограничения"}),"Без прыжков")}},pu={name:"0.7 · Главная · карточка занятия и тряска кнопки",args:{initialState:O,initialPlanNotice:"onboarding",initialCelebration:"shake"},parameters:u("1424-26531")},yu={name:"0.8 · Главная · всё остальное",args:{initialState:O,initialPlanNotice:"onboarding",initialCelebration:"rest"},parameters:u("1424-26571")},ae=["Welcome","FirstVisit","Schedule","Today","PlanReady","PlanSaveFlow","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","ShoulderTechnique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsInvalid","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreLong","ExploreBalance","ExploreCombined","ExploreSort","RemindersRead","ProfileSchedule","MonthWithoutSchedule","MonthExpiredSchedule","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay","CancelledDeleted","ReplaceWorkoutForDate","ReplacedWorkoutForDate","CatalogComplex","CatalogPlace","CatalogPlaceMonth","CatalogPlaced","BeforePlanMonth","ExpiredPlanHome","ExpiredPlanMonth","ExpiredPlanPastSession","HomeRemindersOff","MonthRemindersOff","ReminderVariants","PickPreview","ScheduleComplexChosen","MonthComplexChosen","PlanSavingProgress","PlanSavingConfirmation","CompletedMonth","FeedbackDetailed","FeedbackSaved","CalendarToday","OneOffSaturday","OneOffSaturdayAdded","CancelSaturday","CompletedSelectedDay","FreeMonthDay","NextMonth","JanuaryWeek","PreviousMonth","PreviousWeek","CalendarNearDays","MissedSelectedDay","MissedMonth","MoveThursdayChosen","MovedThursday","MovedThursdayMonth","ThursdayCancelledMonth","MoveThursdayCalendar","MovedFromReminder","MovedThursdayToFriday","ManageFriday","MoveFriday","MoveFridayConflict","MoveFridayChosen","MovedFriday","MovedFridayMonth","MovedFridayToThursday","CancelFriday","CancelledFriday","CancelledFridayMonth","ManageSunday","CancelSunday","CancelledSunday","CancelledSundayMonth","CatalogWithSchedule","FullBodyComplex","SquatTechnique","WallPushTechnique","CalfRaiseTechnique","CalfStretchTechnique","LimitedComplex","BalanceComplex","FootTechnique","ShortBodyComplex","ShortBalanceComplex","CatalogWithoutSchedule","CatalogConfirmDate","RestrictionsDraft","OnboardingWorkoutCard","OnboardingSettled"];N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: {
    ...layout('1402-25907'),
    fitPhone: true
  }
}`,...N.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  },
  parameters: layout('229-45')
}`,...I.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  },
  parameters: layout('229-172')
}`,...L.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...E.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Виджет «План составлен»',
  args: {
    initialState: newPlan,
    initialPlanNotice: 'docked'
  },
  parameters: layout('230-5867')
}`,...V.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Сохранение плана · отскок',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  },
  parameters: {
    fitPhone: true,
    docs: {
      description: {
        story: 'Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета.'
      }
    }
  }
}`,..._.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  },
  parameters: layout('859-24102')
}`,...H.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  },
  parameters: layout('230-6810')
}`,...j.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...U.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...h.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...J.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  },
  parameters: layout('850-15493')
}`,...F.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: '2.3 · Отдых между упражнениями',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: {
      ...run,
      phase: 'rest',
      left: 20,
      restTotal: 20,
      completed: ['1689'],
      elapsed: 118
    }
  },
  parameters: layout('850-15662')
}`,...K.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: '2.4 · Приседания с опорой руками',
  args: {
    initialScreen: 'player',
    initialState: withPlan,
    initialRun: {
      ...run,
      step: 1,
      elapsed: 151,
      completed: ['1689']
    }
  },
  parameters: layout('858-15747')
}`,...$.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: '2.5 · Отжимания от стены',
  args: {
    initialScreen: 'player',
    initialState: withPlan,
    initialRun: {
      ...run,
      step: 2,
      elapsed: 340,
      completed: ['1689', '3132']
    }
  },
  parameters: layout('858-15810')
}`,...z.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: '2.6 · Подъём на носки',
  args: {
    initialScreen: 'player',
    initialState: withPlan,
    initialRun: {
      ...run,
      step: 3,
      elapsed: 552,
      completed: ['1689', '3132', '0659']
    }
  },
  parameters: layout('858-15874')
}`,...G.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: '2.7 · Упражнение на время',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: {
      ...run,
      step: 4,
      left: 14,
      elapsed: 1025,
      completed: ['1689', '3132', '0659', '1373']
    }
  },
  parameters: layout('850-15580')
}`,...Q.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: '2.18 · Пауза',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialSheet: 'pause',
    initialRun: {
      ...run,
      step: 4,
      left: 14,
      elapsed: 1025,
      completed: ['1689', '3132', '0659', '1373']
    }
  },
  parameters: layout('851-15674')
}`,...X.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Загрузка иллюстрации упражнения',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  },
  parameters: layout('229-1488')
}`,...Y.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  },
  parameters: layout('229-1453')
}`,...Z.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  },
  parameters: layout('228-386')
}`,...S.parameters?.docs?.source}}};u4.parameters={...u4.parameters,docs:{...u4.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  },
  parameters: layout('229-575')
}`,...u4.parameters?.docs?.source}}};e4.parameters={...e4.parameters,docs:{...e4.parameters?.docs,source:{originalSource:`{
  name: '2.14 · Занятие без выполнения',
  args: {
    initialState: {
      ...withPlan,
      history: [{
        day: today,
        key: 'body-20',
        completed: 0,
        total: 5
      }]
    },
    initialScreen: 'result',
    initialRun: finished([])
  },
  parameters: layout('229-1412')
}`,...e4.parameters?.docs?.source}}};a4.parameters={...a4.parameters,docs:{...a4.parameters?.docs,source:{originalSource:`{
  name: '2.15 · Частично выполнено',
  args: {
    initialState: {
      ...withPlan,
      history: [{
        day: today,
        key: 'body-20',
        completed: 2,
        total: 5
      }]
    },
    initialScreen: 'result',
    initialRun: finished(['1689', '3132'])
  },
  parameters: layout('229-975')
}`,...a4.parameters?.docs?.source}}};r4.parameters={...r4.parameters,docs:{...r4.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...r4.parameters?.docs?.source}}};n4.parameters={...n4.parameters,docs:{...n4.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  },
  parameters: layout('230-3957')
}`,...n4.parameters?.docs?.source}}};t4.parameters={...t4.parameters,docs:{...t4.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  },
  parameters: layout('230-4363')
}`,...t4.parameters?.docs?.source}}};s4.parameters={...s4.parameters,docs:{...s4.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  },
  parameters: layout('229-1541')
}`,...s4.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  },
  parameters: layout('229-1697')
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '6.3 · Техника упражнения',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled,
    initialSheet: 'technique:1689'
  },
  parameters: {
    ...layout('230-7284'),
    hideStatus: true
  }
}`,...C.parameters?.docs?.source}}};i4.parameters={...i4.parameters,docs:{...i4.parameters?.docs,source:{originalSource:`{
  name: '6.13 · Техника · Растяжка плеча',
  args: {
    ...Technique.args,
    initialView: {
      key: 'balance-15'
    },
    initialSheet: 'technique:0669'
  },
  parameters: {
    ...layout('230-8190'),
    fitPhone: true
  }
}`,...i4.parameters?.docs?.source}}};o4.parameters={...o4.parameters,docs:{...o4.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...o4.parameters?.docs?.source}}};c4.parameters={...c4.parameters,docs:{...c4.parameters?.docs,source:{originalSource:`{
  name: 'Широкое окно',
  parameters: {
    phone: false
  },
  decorators: [Story => <div style={{
    height: '100vh'
  }}><Story /></div>],
  args: {
    initialState: withPlan,
    wide: true,
    insets: {
      top: 0,
      bottom: 0
    }
  }
}`,...c4.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...w.parameters?.docs?.source}}};m4.parameters={...m4.parameters,docs:{...m4.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...m4.parameters?.docs?.source}}};l4.parameters={...l4.parameters,docs:{...l4.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  },
  parameters: layout('230-9821')
}`,...l4.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '9.3 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  },
  parameters: layout('230-9854')
}`,...f.parameters?.docs?.source}}};d4.parameters={...d4.parameters,docs:{...d4.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  },
  parameters: layout('230-9934')
}`,...d4.parameters?.docs?.source}}};p4.parameters={...p4.parameters,docs:{...p4.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  },
  parameters: layout('230-9967')
}`,...p4.parameters?.docs?.source}}};y4.parameters={...y4.parameters,docs:{...y4.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  },
  parameters: layout('230-10090')
}`,...y4.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  },
  parameters: layout('230-10121')
}`,...A.parameters?.docs?.source}}};S4.parameters={...S4.parameters,docs:{...S4.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Ошибка в поле измерения',
  args: MeasurementsEdit.args,
  play: async ({
    canvas,
    userEvent
  }) => {
    const input = await canvas.findByRole('textbox', {
      name: 'Рост, см'
    });
    await userEvent.type(input, '0');
    const error = await canvas.findByText('Введите число больше нуля, до двух знаков после запятой.');
    const save = canvas.getByRole('button', {
      name: 'Сохранить измерения'
    });
    if (input.getAttribute('aria-describedby') !== error.id || !save.disabled) throw new Error('Ошибка измерения не связана с полем или сохранение доступно.');
  }
}`,...S4.parameters?.docs?.source}}};g4.parameters={...g4.parameters,docs:{...g4.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  },
  parameters: layout('230-10191')
}`,...g4.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...v.parameters?.docs?.source}}};B4.parameters={...B4.parameters,docs:{...B4.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: {
    ...layout('230-5373'),
    fitPhone: true
  }
}`,...B4.parameters?.docs?.source}}};D4.parameters={...D4.parameters,docs:{...D4.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания о плане и разовых выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...doubleToday,
      reminderMode: 'off'
    }
  },
  parameters: layout('230-5436')
}`,...D4.parameters?.docs?.source}}};E4.parameters={...E4.parameters,docs:{...E4.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  },
  parameters: layout('230-9726')
}`,...E4.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  },
  parameters: layout('230-6666')
}`,...b.parameters?.docs?.source}}};h4.parameters={...h4.parameters,docs:{...h4.parameters?.docs,source:{originalSource:`{
  name: '4.7 · Напоминание о переносе',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...withPlan,
      moved: {
        [today]: '2026-12-06'
      },
      reminderUpdates: [{
        id: 'move-demo',
        type: 'moved',
        from: today,
        to: '2026-12-06',
        created: today
      }]
    }
  },
  parameters: layout('229-2606')
}`,...h4.parameters?.docs?.source}}};F4.parameters={...F4.parameters,docs:{...F4.parameters?.docs,source:{originalSource:`{
  name: '4.11 · Напоминание об отмене',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...withPlan,
      cancelled: [today],
      reminderUpdates: [{
        id: 'cancel-demo',
        type: 'cancelled',
        from: today,
        to: null,
        created: today
      }]
    }
  },
  parameters: layout('230-434')
}`,...F4.parameters?.docs?.source}}};x4.parameters={...x4.parameters,docs:{...x4.parameters?.docs,source:{originalSource:`{
  name: '2.16 · Продолжение частично выполненной тренировки',
  args: {
    initialState: {
      ...withPlan,
      history: [{
        day: today,
        key: 'body-20',
        completed: 2,
        total: 5,
        checkpoint: {
          step: 2,
          phase: 'work',
          left: null,
          reps: 6,
          elapsed: 232,
          completed: ['1689', '3132']
        }
      }]
    }
  },
  parameters: layout('229-1028')
}`,...x4.parameters?.docs?.source}}};C4.parameters={...C4.parameters,docs:{...C4.parameters?.docs,source:{originalSource:`{
  name: 'Плеер на компактном экране · нижняя граница прокрутки',
  parameters: {
    phone: false
  },
  decorators: [Story => <div style={{
    height: 560,
    maxWidth: 360
  }}><Story /></div>],
  args: {
    ...Player.args,
    insets: {
      top: 0,
      bottom: 16
    }
  }
}`,...C4.parameters?.docs?.source}}};w4.parameters={...w4.parameters,docs:{...w4.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...w4.parameters?.docs?.source}}};f4.parameters={...f4.parameters,docs:{...f4.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...f4.parameters?.docs?.source}}};A4.parameters={...A4.parameters,docs:{...A4.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...A4.parameters?.docs?.source}}};v4.parameters={...v4.parameters,docs:{...v4.parameters?.docs,source:{originalSource:`{
  name: '2.8.3 · Результат и следующее занятие',
  args: {
    initialState: {
      ...doubleToday,
      history: doneToday.history
    },
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  },
  parameters: layout('998-18257')
}`,...v4.parameters?.docs?.source}}};b4.parameters={...b4.parameters,docs:{...b4.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...b4.parameters?.docs?.source}}};P4.parameters={...P4.parameters,docs:{...P4.parameters?.docs,source:{originalSource:`{
  name: '3.19 · Разовое занятие добавлено',
  args: {
    initialSelected: '2026-12-05',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-05': [{
          ...extra,
          key: 'body-20',
          reminder: '09:00'
        }]
      }
    }
  },
  parameters: layout('998-18362')
}`,...P4.parameters?.docs?.source}}};R4.parameters={...R4.parameters,docs:{...R4.parameters?.docs,source:{originalSource:`{
  name: '3.20 · Два пропущенных занятия',
  args: {
    today: '2026-12-11',
    initialSelected: '2026-12-10',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-10': [extra]
      }
    }
  },
  parameters: layout('998-18534')
}`,...R4.parameters?.docs?.source}}};k4.parameters={...k4.parameters,docs:{...k4.parameters?.docs,source:{originalSource:`{
  name: '4.6 · Перенос на день с другим занятием',
  args: Move.args,
  parameters: layout('229-1867'),
  play: async ({
    canvas,
    userEvent
  }) => {
    const date = await canvas.findByRole('button', {
      name: 'Пт 4 1 занятие'
    });
    await userEvent.click(date);
    date.blur();
  }
}`,...k4.parameters?.docs?.source}}};M4.parameters={...M4.parameters,docs:{...M4.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...M4.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: {
    ...layout('230-8721'),
    fitPhone: true
  }
}`,...c.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...P.parameters?.docs?.source}}};T4.parameters={...T4.parameters,docs:{...T4.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · 15–20 минут',
  args: {
    ...Explore.args,
    initialFilter: 'long'
  }
}`,...T4.parameters?.docs?.source}}};W4.parameters={...W4.parameters,docs:{...W4.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...W4.parameters?.docs?.source}}};q4.parameters={...q4.parameters,docs:{...q4.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Баланс до 10 минут',
  args: ExploreShort.args,
  parameters: {
    fitPhone: true
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click((await canvas.findByRole('radio', {
      name: 'Баланс'
    })).closest('label'));
    await canvas.findByRole('heading', {
      name: '1 комплекс'
    });
  }
}`,...q4.parameters?.docs?.source}}};O4.parameters={...O4.parameters,docs:{...O4.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: {
    ...layout('996-17708'),
    fitPhone: true
  }
}`,...O4.parameters?.docs?.source}}};N4.parameters={...N4.parameters,docs:{...N4.parameters?.docs,source:{originalSource:`{
  name: '8.5 · Все уведомления прочитаны',
  args: Reminders.args,
  parameters: layout('1002-18873'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Отметить все прочитанными'
    }));
    await canvas.findByText('Все уведомления прочитаны');
  }
}`,...N4.parameters?.docs?.source}}};I4.parameters={...I4.parameters,docs:{...I4.parameters?.docs,source:{originalSource:`{
  name: '9.10 · Расписание из профиля',
  args: Profile.args,
  parameters: layout('999-18599'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: /^Расписание(?: |$)/
    }));
    await canvas.findByRole('dialog', {
      name: 'Расписание'
    });
    await canvas.findByRole('button', {
      name: 'Сохранить изменения',
      exact: true
    });
  }
}`,...I4.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '1.5.1 · Месяц · выбран день без расписания',
  args: {
    initialState: {},
    initialScreen: 'month',
    initialSelected: '2026-12-05'
  },
  parameters: layout('1118-26710'),
  play: async ({
    canvas
  }) => {
    await canvas.findByRole('button', {
      name: 'Составить расписание'
    });
    if (canvas.queryByRole('button', {
      name: /Добавить .*занятие/
    })) throw new Error('Без расписания доступно разовое занятие.');
  }
}`,...R.parameters?.docs?.source}}};L4.parameters={...L4.parameters,docs:{...L4.parameters?.docs,source:{originalSource:`{
  name: '1.7.2 · Месяц · выбран день после окончания плана',
  args: {
    ...MonthWithoutSchedule.args,
    initialState: {
      ...withPlan,
      schedule: {
        ...withPlan.schedule,
        endDate: '2026-12-02'
      }
    }
  },
  parameters: layout('1118-26879'),
  play: async ({
    canvas
  }) => {
    await canvas.findByRole('button', {
      name: 'Составить новое расписание'
    });
    if (canvas.queryByRole('button', {
      name: /Добавить .*занятие/
    })) throw new Error('После окончания плана доступно разовое занятие.');
  }
}`,...L4.parameters?.docs?.source}}};V4.parameters={...V4.parameters,docs:{...V4.parameters?.docs,source:{originalSource:`{
  name: '1.7 · Ранее сохранённое разовое занятие',
  args: {
    initialState: {
      addedSessions: {
        [today]: [{
          ...extra,
          key: 'body-20',
          reminder: '09:00'
        }]
      }
    }
  },
  parameters: layout('230-8361')
}`,...V4.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено · отдельный блок',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today]
    }
  },
  parameters: layout('230-45')
}`,...k.parameters?.docs?.source}}};_4.parameters={..._4.parameters,docs:{..._4.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: {
    ...layout('230-9707'),
    fitPhone: true
  }
}`,..._4.parameters?.docs?.source}}};H4.parameters={...H4.parameters,docs:{...H4.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...H4.parameters?.docs?.source}}};j4.parameters={...j4.parameters,docs:{...j4.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...j4.parameters?.docs?.source}}};U4.parameters={...U4.parameters,docs:{...U4.parameters?.docs,source:{originalSource:`{
  name: '7.2 · Последний комплекс убран',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20']
    }
  },
  parameters: layout('230-5251'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Убрать из сохранённых: Занятие на всё тело'
    }));
    await canvas.findByText('Сохранённых комплексов пока нет');
  }
}`,...U4.parameters?.docs?.source}}};J4.parameters={...J4.parameters,docs:{...J4.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...J4.parameters?.docs?.source}}};K4.parameters={...K4.parameters,docs:{...K4.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...K4.parameters?.docs?.source}}};$4.parameters={...$4.parameters,docs:{...$4.parameters?.docs,source:{originalSource:`{
  name: '1.19.1 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,...$4.parameters?.docs?.source}}};z4.parameters={...z4.parameters,docs:{...z4.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '1.20.1 · Три занятия · прокрутка календаря и списка',
  args: {
    initialScreen: 'month',
    initialState: triple,
    insets: {
      top: 42,
      bottom: 34
    }
  }
}`,...z4.parameters?.docs?.source}}};G4.parameters={...G4.parameters,docs:{...G4.parameters?.docs,source:{originalSource:`{
  name: '1.8 → 1.18 · Добавить занятие сразу после сохранения плана',
  args: {
    initialState: {}
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Составить расписание'
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Сохранить расписание'
    }));
    await canvas.findByText('План составлен', {
      selector: '.wk-plan-saved strong'
    });
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Добавить тренировку'
    }));
    await canvas.findByRole('dialog', {
      name: 'Ещё одно занятие'
    });
  }
}`,...G4.parameters?.docs?.source}}};Q4.parameters={...Q4.parameters,docs:{...Q4.parameters?.docs,source:{originalSource:`{
  name: '1.19.1 · Главное действие и вторичное продолжение',
  args: {
    initialState: mixedReview
  },
  parameters: layout('1023-18935'),
  play: async ({
    canvas,
    canvasElement
  }) => {
    await canvas.findByRole('button', {
      name: 'Начать тренировку',
      exact: true
    });
    await canvas.findByRole('button', {
      name: 'Продолжить тренировку',
      exact: true
    });
    if (canvasElement.querySelectorAll('.wk-home__day .wk-schedule-section > .wk-schedule-section__content .wk-button--primary').length !== 1) {
      throw new Error('На главной должно быть одно главное действие');
    }
    if (!canvasElement.querySelector('.wk-resume-panel .wk-button--secondary')) throw new Error('Продолжение должно быть вторичным');
  }
}`,...Q4.parameters?.docs?.source}}};X4.parameters={...X4.parameters,docs:{...X4.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '1.20 · Несколько занятий · компактные действия',
  args: {
    initialScreen: 'month',
    initialState: mixedReview,
    insets: {
      top: 42,
      bottom: 34
    }
  },
  parameters: {
    ...compactPhone.parameters,
    ...layout('1053-19243')
  },
  play: async ({
    canvas,
    canvasElement
  }) => {
    await canvas.findByRole('button', {
      name: 'Начать тренировку: Занятие на всё тело',
      exact: true
    });
    await canvas.findByRole('button', {
      name: 'Продолжить тренировку: Занятие на всё тело',
      exact: true
    });
    if (canvasElement.querySelector('.wk-day-dock .wk-button--primary')) throw new Error('В доке с несколькими занятиями используются компактные действия');
  }
}`,...X4.parameters?.docs?.source}}};Y4.parameters={...Y4.parameters,docs:{...Y4.parameters?.docs,source:{originalSource:`{
  name: '6.8 · Предупреждение перед стартом с главной',
  args: {
    initialState: {
      ...withPlan,
      limits: 'Без прыжков'
    }
  },
  parameters: layout('1057-20355'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Начать тренировку',
      exact: true
    }));
    await canvas.findByRole('dialog', {
      name: 'Учтите ограничения'
    });
  }
}`,...Y4.parameters?.docs?.source}}};Z4.parameters={...Z4.parameters,docs:{...Z4.parameters?.docs,source:{originalSource:`{
  name: '1.3.1 · Недельный план · дата уже заполнена',
  parameters: layout('1061-20422'),
  args: {
    initialSheet: 'schedule',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-05': [extra, {
          id: 'extra-body',
          key: 'body-20'
        }, {
          id: 'extra-short',
          key: 'body-10'
        }]
      }
    }
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'суббота',
      exact: true
    }));
    await canvas.findByText(/Уже есть 3 занятия 5 декабря/);
  }
}`,...Z4.parameters?.docs?.source}}};u0.parameters={...u0.parameters,docs:{...u0.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Отменённое занятие в занятом дне',
  args: {
    initialScreen: 'month',
    initialState: {
      ...doubleToday,
      cancelledSessions: {
        [today]: [{
          sessionId: 'extra-short',
          key: 'body-10',
          oneOff: true
        }]
      }
    }
  },
  parameters: layout('1057-19767'),
  play: async ({
    canvas
  }) => {
    await canvas.findByRole('button', {
      name: 'Вернуть занятие: Занятие на всё тело'
    });
  }
}`,...u0.parameters?.docs?.source}}};e0.parameters={...e0.parameters,docs:{...e0.parameters?.docs,source:{originalSource:`{
  name: '4.9.2 · Отменённое занятие удалено',
  args: CancelledDay.args,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Удалить отменённое занятие: Занятие на всё тело'
    }));
    await canvas.findByText('Отменённое занятие удалено');
  }
}`,...e0.parameters?.docs?.source}}};a0.parameters={...a0.parameters,docs:{...a0.parameters?.docs,source:{originalSource:`{
  name: '4.13 · Заменить комплекс на день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-04',
    initialSheet: 'replace'
  },
  parameters: layout('1105-20818')
}`,...a0.parameters?.docs?.source}}};r0.parameters={...r0.parameters,docs:{...r0.parameters?.docs,source:{originalSource:`{
  name: '4.14 · Комплекс заменён на одну дату',
  args: {
    initialSelected: '2026-12-04',
    initialState: {
      ...withPlan,
      swapped: {
        'schedule:2026-12-04': 'balance-15'
      }
    }
  },
  parameters: layout('1105-20886')
}`,...r0.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '6.19 · Комплекс из подборки',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: {
      key: 'balance-15',
      source: 'catalog'
    }
  },
  parameters: layout('1107-21856')
}`,...M.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '6.20 · Добавить в календарь',
  args: {
    ...CatalogComplex.args,
    initialSheet: 'place'
  },
  parameters: layout('1105-20919')
}`,...T.parameters?.docs?.source}}};n0.parameters={...n0.parameters,docs:{...n0.parameters?.docs,source:{originalSource:`{
  name: '6.20.1 · Выбрать дату в календаре',
  args: CatalogPlace.args,
  parameters: layout('1105-20984'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Другой',
      exact: true
    }));
    await canvas.findByRole('dialog', {
      name: 'Календарь на месяц'
    });
  }
}`,...n0.parameters?.docs?.source}}};t0.parameters={...t0.parameters,docs:{...t0.parameters?.docs,source:{originalSource:`{
  name: '6.21 · Комплекс из подборки добавлен',
  args: {
    initialSelected: '2026-12-05',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-05': [{
          id: 'one-off:catalog',
          key: 'balance-15',
          oneOff: true,
          reminder: '09:00'
        }]
      }
    }
  },
  parameters: layout('1105-21031')
}`,...t0.parameters?.docs?.source}}};s0.parameters={...s0.parameters,docs:{...s0.parameters?.docs,source:{originalSource:`{
  name: "1.5 · Месяц · До настройки",
  args: monthAt(today, {}),
  parameters: layout('859-25556')
}`,...s0.parameters?.docs?.source}}};i0.parameters={...i0.parameters,docs:{...i0.parameters?.docs,source:{originalSource:`{
  name: "1.6 · Главная · период тренировок завершён",
  args: {
    initialState: expiredPlan
  },
  parameters: layout('1118-26757')
}`,...i0.parameters?.docs?.source}}};o0.parameters={...o0.parameters,docs:{...o0.parameters?.docs,source:{originalSource:`{
  name: "1.7 · Месяц · период тренировок завершён",
  args: monthAt(today, expiredPlan),
  parameters: layout('1118-26785')
}`,...o0.parameters?.docs?.source}}};c0.parameters={...c0.parameters,docs:{...c0.parameters?.docs,source:{originalSource:`{
  name: "1.7.1 · Месяц · занятие из завершённого периода",
  args: monthAt('2026-12-01', expiredPlan),
  parameters: layout('1118-26832')
}`,...c0.parameters?.docs?.source}}};m0.parameters={...m0.parameters,docs:{...m0.parameters?.docs,source:{originalSource:`{
  name: "1.10 · Напоминания выключены",
  args: {
    initialState: {
      ...withPlan,
      reminderMode: 'off'
    }
  },
  parameters: layout('230-6304')
}`,...m0.parameters?.docs?.source}}};l0.parameters={...l0.parameters,docs:{...l0.parameters?.docs,source:{originalSource:`{
  name: "1.11 · Месяц · Напоминания выключены",
  args: monthAt(today, {
    ...withPlan,
    reminderMode: 'off'
  }),
  parameters: layout('859-24829')
}`,...l0.parameters?.docs?.source}}};d0.parameters={...d0.parameters,docs:{...d0.parameters?.docs,source:{originalSource:`{
  name: "1.3.2 · Паттерн · Варианты напоминаний",
  args: ReminderMode.args,
  parameters: layout('999-18521')
}`,...d0.parameters?.docs?.source}}};p0.parameters={...p0.parameters,docs:{...p0.parameters?.docs,source:{originalSource:`{
  name: "1.14 · Предпросмотр · самостоятельный подбор",
  args: previewPlan('balance-15'),
  parameters: layout('943-47145')
}`,...p0.parameters?.docs?.source}}};y0.parameters={...y0.parameters,docs:{...y0.parameters?.docs,source:{originalSource:`{
  name: "1.15 · Из подборки · Комплекс выбран",
  args: {
    initialState: {
      ...withPlan,
      schedule: {
        days: [3, 4],
        key: 'balance-15'
      }
    },
    initialSheet: 'schedule'
  },
  parameters: layout('230-7378')
}`,...y0.parameters?.docs?.source}}};S0.parameters={...S0.parameters,docs:{...S0.parameters?.docs,source:{originalSource:`{
  name: "1.16 · Календарь · Выбранный комплекс",
  args: monthAt(today, {
    ...withPlan,
    schedule: {
      days: [3, 4],
      key: 'balance-15'
    }
  }),
  parameters: layout('943-47249')
}`,...S0.parameters?.docs?.source}}};g0.parameters={...g0.parameters,docs:{...g0.parameters?.docs,source:{originalSource:`{
  name: "1.8.1 · Сохраняем план",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'progress'
  },
  parameters: layout('1079-20486')
}`,...g0.parameters?.docs?.source}}};B0.parameters={...B0.parameters,docs:{...B0.parameters?.docs,source:{originalSource:`{
  name: "1.8.2 · План составлен · подтверждение",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'success'
  },
  parameters: layout('1079-20537')
}`,...B0.parameters?.docs?.source}}};D0.parameters={...D0.parameters,docs:{...D0.parameters?.docs,source:{originalSource:`{
  name: "2.10 · Месяц · Выполнено",
  args: monthAt(today, doneToday),
  parameters: layout('859-15918')
}`,...D0.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "2.8.1 · Оценка · что было тяжело",
  args: Result.args,
  parameters: layout('904-16799'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click((await canvas.findByRole('radio', {
      name: 'Тяжело'
    })).closest('label'));
    await canvas.findByText('Что было тяжело?');
  }
}`,...W.parameters?.docs?.source}}};E0.parameters={...E0.parameters,docs:{...E0.parameters?.docs,source:{originalSource:`{
  name: "2.8.2 · Оценка учтена",
  args: Result.args,
  parameters: layout('904-16843'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await FeedbackDetailed.play({
      canvas,
      userEvent
    });
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Темп',
      exact: true
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Боль или дискомфорт',
      exact: true
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Готово',
      exact: true
    }));
    await canvas.findByText('Оценка сохранена');
  }
}`,...E0.parameters?.docs?.source}}};h0.parameters={...h0.parameters,docs:{...h0.parameters?.docs,source:{originalSource:`{
  name: "3.1 · Календарь · занятие сегодня",
  args: {
    initialState: withPlan,
    initialSelected: today
  },
  parameters: layout('846-13695')
}`,...h0.parameters?.docs?.source}}};F0.parameters={...F0.parameters,docs:{...F0.parameters?.docs,source:{originalSource:`{
  name: "3.3 · Разовое занятие · 5 декабря",
  args: manageAt(saturday, 'add'),
  parameters: layout('230-3177')
}`,...F0.parameters?.docs?.source}}};x0.parameters={...x0.parameters,docs:{...x0.parameters?.docs,source:{originalSource:`{
  name: "3.4 · Разовое занятие добавлено · 5 декабря",
  args: {
    initialState: oneOffSaturday,
    initialSelected: saturday
  },
  parameters: layout('230-3328')
}`,...x0.parameters?.docs?.source}}};C0.parameters={...C0.parameters,docs:{...C0.parameters?.docs,source:{originalSource:`{
  name: "3.5 · Отмена разового занятия · 5 декабря",
  args: manageAt(saturday, 'confirm-cancel', oneOffSaturday),
  parameters: layout('230-3450')
}`,...C0.parameters?.docs?.source}}};w0.parameters={...w0.parameters,docs:{...w0.parameters?.docs,source:{originalSource:`{
  name: "3.6 · Календарь · выполненный день",
  args: {
    initialState: withPlan,
    initialSelected: '2026-11-26'
  },
  parameters: layout('846-15171')
}`,...w0.parameters?.docs?.source}}};f0.parameters={...f0.parameters,docs:{...f0.parameters?.docs,source:{originalSource:`{
  name: "3.7 · Месяц · Свободный день",
  args: monthAt(saturday),
  parameters: layout('859-21898')
}`,...f0.parameters?.docs?.source}}};A0.parameters={...A0.parameters,docs:{...A0.parameters?.docs,source:{originalSource:`{
  name: "3.8 · Следующий месяц · январь",
  args: monthAt('2027-01-01'),
  parameters: layout('859-21083')
}`,...A0.parameters?.docs?.source}}};v0.parameters={...v0.parameters,docs:{...v0.parameters?.docs,source:{originalSource:`{
  name: "3.9 · Первая неделя января",
  args: {
    initialState: withPlan,
    initialSelected: '2027-01-04'
  },
  parameters: layout('230-3849')
}`,...v0.parameters?.docs?.source}}};b0.parameters={...b0.parameters,docs:{...b0.parameters?.docs,source:{originalSource:`{
  name: "3.10 · Предыдущий месяц · ноябрь",
  args: monthAt('2026-11-26'),
  parameters: layout('859-22630')
}`,...b0.parameters?.docs?.source}}};P0.parameters={...P0.parameters,docs:{...P0.parameters?.docs,source:{originalSource:`{
  name: "3.12 · Предыдущая неделя · ноябрь",
  args: {
    initialState: withPlan,
    initialSelected: '2026-11-26'
  },
  parameters: layout('230-4718')
}`,...P0.parameters?.docs?.source}}};R0.parameters={...R0.parameters,docs:{...R0.parameters?.docs,source:{originalSource:`{
  name: "3.14 · Календарь · ближайшие дни",
  args: {
    initialState: withPlan,
    initialSelected: friday
  },
  parameters: layout('230-2380')
}`,...R0.parameters?.docs?.source}}};k0.parameters={...k0.parameters,docs:{...k0.parameters?.docs,source:{originalSource:`{
  name: "3.16 · Пропущенное занятие",
  args: {
    initialState: earlierPlan,
    initialSelected: '2026-11-26'
  },
  parameters: layout('230-5469')
}`,...k0.parameters?.docs?.source}}};M0.parameters={...M0.parameters,docs:{...M0.parameters?.docs,source:{originalSource:`{
  name: "3.17 · Месяц · Пропущенное занятие",
  args: monthAt('2026-11-26', earlierPlan),
  parameters: layout('859-23376')
}`,...M0.parameters?.docs?.source}}};T0.parameters={...T0.parameters,docs:{...T0.parameters?.docs,source:{originalSource:`{
  name: "4.3 · 6 декабря выбрано · перенос с 3 декабря",
  args: manageAt(today, 'move', withPlan, sunday),
  parameters: layout('229-2037')
}`,...T0.parameters?.docs?.source}}};W0.parameters={...W0.parameters,docs:{...W0.parameters?.docs,source:{originalSource:`{
  name: "4.4 · Тренировка перенесена",
  args: {
    initialState: moveState(today, sunday),
    initialSelected: sunday
  },
  parameters: layout('229-2207')
}`,...W0.parameters?.docs?.source}}};q0.parameters={...q0.parameters,docs:{...q0.parameters?.docs,source:{originalSource:`{
  name: "4.5 · Месяц · перенос с 3 декабря",
  args: monthAt(sunday, moveState(today, sunday)),
  parameters: layout('859-17415')
}`,...q0.parameters?.docs?.source}}};O0.parameters={...O0.parameters,docs:{...O0.parameters?.docs,source:{originalSource:`{
  name: "4.10 · Месяц · отмена 3 декабря",
  args: monthAt(today, cancelled(today)),
  parameters: layout('859-18146')
}`,...O0.parameters?.docs?.source}}};N0.parameters={...N0.parameters,docs:{...N0.parameters?.docs,source:{originalSource:`{
  name: "4.12 · Календарь · перенос занятия",
  args: {
    ...monthAt(today),
    initialMoving: {
      day: today,
      ids: ['schedule:' + today]
    }
  },
  parameters: layout('846-14674')
}`,...N0.parameters?.docs?.source}}};I0.parameters={...I0.parameters,docs:{...I0.parameters?.docs,source:{originalSource:`{
  name: "4.5.1 · Месяц · из уведомления о переносе",
  args: {
    ...monthAt(sunday, moveState(today, sunday)),
    initialMovedHint: {
      day: sunday,
      from: today
    }
  },
  parameters: layout('1183-24010')
}`,...I0.parameters?.docs?.source}}};L0.parameters={...L0.parameters,docs:{...L0.parameters?.docs,source:{originalSource:`{
  name: "4.6.1 · Перенос на 4 декабря · два занятия",
  args: {
    initialState: moveState(today, friday),
    initialSelected: friday
  },
  parameters: layout('1264-25142')
}`,...L0.parameters?.docs?.source}}};V0.parameters={...V0.parameters,docs:{...V0.parameters?.docs,source:{originalSource:`{
  name: "5.1 · Управление занятием",
  args: manageAt(friday, 'manage'),
  parameters: layout('230-497')
}`,...V0.parameters?.docs?.source}}};_0.parameters={..._0.parameters,docs:{..._0.parameters?.docs,source:{originalSource:`{
  name: "5.2 · Перенести занятие с 4 декабря",
  args: manageAt(friday, 'move'),
  parameters: layout('230-654')
}`,..._0.parameters?.docs?.source}}};H0.parameters={...H0.parameters,docs:{...H0.parameters?.docs,source:{originalSource:`{
  name: "5.6 · Перенос 4 декабря · конфликт",
  args: manageAt(friday, 'move', {
    ...oneOffSaturday
  }, saturday),
  parameters: layout('230-825')
}`,...H0.parameters?.docs?.source}}};j0.parameters={...j0.parameters,docs:{...j0.parameters?.docs,source:{originalSource:`{
  name: "5.3 · 6 декабря выбрано · перенос с 4 декабря",
  args: manageAt(friday, 'move', withPlan, sunday),
  parameters: layout('230-996')
}`,...j0.parameters?.docs?.source}}};U0.parameters={...U0.parameters,docs:{...U0.parameters?.docs,source:{originalSource:`{
  name: "5.4 · Занятие перенесено с 4 на 6 декабря",
  args: {
    initialState: moveState(friday, sunday),
    initialSelected: sunday
  },
  parameters: layout('230-1167')
}`,...U0.parameters?.docs?.source}}};J0.parameters={...J0.parameters,docs:{...J0.parameters?.docs,source:{originalSource:`{
  name: "5.5 · Месяц · перенос с 4 декабря",
  args: monthAt(sunday, moveState(friday, sunday)),
  parameters: layout('859-18881')
}`,...J0.parameters?.docs?.source}}};K0.parameters={...K0.parameters,docs:{...K0.parameters?.docs,source:{originalSource:`{
  name: "5.6.1 · Перенос на 3 декабря · два занятия",
  args: {
    initialState: moveState(friday, today),
    initialSelected: today
  },
  parameters: layout('1264-25335')
}`,...K0.parameters?.docs?.source}}};$0.parameters={...$0.parameters,docs:{...$0.parameters?.docs,source:{originalSource:`{
  name: "5.7 · Отмена занятия · 4 декабря",
  args: manageAt(friday, 'confirm-cancel'),
  parameters: layout('230-1564')
}`,...$0.parameters?.docs?.source}}};z0.parameters={...z0.parameters,docs:{...z0.parameters?.docs,source:{originalSource:`{
  name: "5.8 · 4 декабря · занятие отменено",
  args: {
    initialState: cancelled(friday),
    initialSelected: friday
  },
  parameters: layout('230-1725')
}`,...z0.parameters?.docs?.source}}};G0.parameters={...G0.parameters,docs:{...G0.parameters?.docs,source:{originalSource:`{
  name: "5.9 · Месяц · отмена 4 декабря",
  args: monthAt(friday, cancelled(friday)),
  parameters: layout('859-19612')
}`,...G0.parameters?.docs?.source}}};Q0.parameters={...Q0.parameters,docs:{...Q0.parameters?.docs,source:{originalSource:`{
  name: "5.10 · Управление занятием · 6 декабря",
  args: manageAt(sunday, 'manage', moveState(friday, sunday)),
  parameters: layout('230-2446')
}`,...Q0.parameters?.docs?.source}}};X0.parameters={...X0.parameters,docs:{...X0.parameters?.docs,source:{originalSource:`{
  name: "5.11 · Подтверждение отмены",
  args: manageAt(sunday, 'confirm-cancel', moveState(friday, sunday)),
  parameters: layout('230-2601')
}`,...X0.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "5.12 · 6 декабря · занятие отменено",
  args: {
    initialSelected: sunday,
    initialState: {
      ...withPlan,
      cancelledSessions: {
        [sunday]: [{
          sessionId: 'schedule:' + friday,
          key: 'body-20'
        }]
      },
      hiddenSessions: ['schedule:' + friday]
    }
  },
  parameters: layout('230-2762')
}`,...q.parameters?.docs?.source}}};Y0.parameters={...Y0.parameters,docs:{...Y0.parameters?.docs,source:{originalSource:`{
  name: "5.13 · Месяц · отмена 6 декабря",
  args: {
    ...CancelledSunday.args,
    initialScreen: 'month'
  },
  parameters: layout('859-20345')
}`,...Y0.parameters?.docs?.source}}};Z0.parameters={...Z0.parameters,docs:{...Z0.parameters?.docs,source:{originalSource:`{
  name: "6.1 · Explore · Есть расписание",
  args: Explore.args,
  parameters: layout('230-5080')
}`,...Z0.parameters?.docs?.source}}};uu.parameters={...uu.parameters,docs:{...uu.parameters?.docs,source:{originalSource:`{
  name: "6.2 · Занятие на всё тело · 20 мин",
  args: previewPlan('body-20'),
  parameters: layout('230-7120')
}`,...uu.parameters?.docs?.source}}};eu.parameters={...eu.parameters,docs:{...eu.parameters?.docs,source:{originalSource:`{
  name: "6.4 · Приседания с опорой руками",
  args: previewPlan('body-20', '3132'),
  parameters: layout('230-7308')
}`,...eu.parameters?.docs?.source}}};au.parameters={...au.parameters,docs:{...au.parameters?.docs,source:{originalSource:`{
  name: "6.5 · Отжимания от стены",
  args: previewPlan('body-20', '0659'),
  parameters: layout('230-7331')
}`,...au.parameters?.docs?.source}}};ru.parameters={...ru.parameters,docs:{...ru.parameters?.docs,source:{originalSource:`{
  name: "6.6 · Подъём на носки стоя без отягощения",
  args: previewPlan('body-20', '1373'),
  parameters: layout('230-7896')
}`,...ru.parameters?.docs?.source}}};nu.parameters={...nu.parameters,docs:{...nu.parameters?.docs,source:{originalSource:`{
  name: "6.7 · Растяжка икроножной мышцы с носком у стены",
  args: previewPlan('body-20', '1407'),
  parameters: layout('230-7355')
}`,...nu.parameters?.docs?.source}}};tu.parameters={...tu.parameters,docs:{...tu.parameters?.docs,source:{originalSource:`{
  name: "6.8 · Комплекс · учтите ограничения",
  args: {
    ...previewPlan('body-20'),
    initialState: {
      ...withPlan,
      ...health
    }
  },
  parameters: layout('230-10001')
}`,...tu.parameters?.docs?.source}}};su.parameters={...su.parameters,docs:{...su.parameters?.docs,source:{originalSource:`{
  name: "6.9 · Подвижность и баланс · 15 мин",
  args: previewPlan('balance-15'),
  parameters: layout('230-7723')
}`,...su.parameters?.docs?.source}}};iu.parameters={...iu.parameters,docs:{...iu.parameters?.docs,source:{originalSource:`{
  name: "6.10 · Техника · Движения стопой",
  args: previewPlan('balance-15', '1368'),
  parameters: layout('230-7873')
}`,...iu.parameters?.docs?.source}}};ou.parameters={...ou.parameters,docs:{...ou.parameters?.docs,source:{originalSource:`{
  name: "6.11 · Занятие на всё тело · 10 мин",
  args: previewPlan('body-10'),
  parameters: layout('230-7918')
}`,...ou.parameters?.docs?.source}}};cu.parameters={...cu.parameters,docs:{...cu.parameters?.docs,source:{originalSource:`{
  name: "6.12 · Подвижность и баланс · 10 мин",
  args: previewPlan('balance-10'),
  parameters: layout('230-8054')
}`,...cu.parameters?.docs?.source}}};mu.parameters={...mu.parameters,docs:{...mu.parameters?.docs,source:{originalSource:`{
  name: "6.19.1 · Комплекс из подборки · без активного расписания",
  args: {
    ...previewPlan('balance-15'),
    initialState: {}
  },
  parameters: layout('1120-24016')
}`,...mu.parameters?.docs?.source}}};lu.parameters={...lu.parameters,docs:{...lu.parameters?.docs,source:{originalSource:`{
  name: "6.20.2 · Подтвердить дату разового занятия",
  args: {
    ...previewPlan('balance-15'),
    initialSheet: 'place-confirm',
    initialTarget: {
      day: sunday
    }
  },
  parameters: layout('1266-24583')
}`,...lu.parameters?.docs?.source}}};du.parameters={...du.parameters,docs:{...du.parameters?.docs,source:{originalSource:`{
  name: "9.4 · Ограничения · черновик записи",
  args: LimitsEdit.args,
  parameters: layout('230-9896'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(await canvas.findByRole('textbox', {
      name: 'Описание ограничения'
    }), 'Без прыжков');
  }
}`,...du.parameters?.docs?.source}}};pu.parameters={...pu.parameters,docs:{...pu.parameters?.docs,source:{originalSource:`{
  name: "0.7 · Главная · карточка занятия и тряска кнопки",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'onboarding',
    initialCelebration: 'shake'
  },
  parameters: layout('1424-26531')
}`,...pu.parameters?.docs?.source}}};yu.parameters={...yu.parameters,docs:{...yu.parameters?.docs,source:{originalSource:`{
  name: "0.8 · Главная · всё остальное",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'onboarding',
    initialCelebration: 'rest'
  },
  parameters: layout('1424-26571')
}`,...yu.parameters?.docs?.source}}};export{G4 as AddAfterSchedule,b4 as AddFuture,w4 as AddToday,P4 as AddedFuture,su as BalanceComplex,s0 as BeforePlanMonth,R0 as CalendarNearDays,h0 as CalendarToday,ru as CalfRaiseTechnique,G as CalfRaises,nu as CalfStretchTechnique,$0 as CancelFriday,C0 as CancelSaturday,X0 as CancelSunday,M4 as CancelWorkout,k as CancelledDay,e0 as CancelledDeleted,z0 as CancelledFriday,G0 as CancelledFridayMonth,q as CancelledSunday,Y0 as CancelledSundayMonth,M as CatalogComplex,lu as CatalogConfirmDate,T as CatalogPlace,n0 as CatalogPlaceMonth,t0 as CatalogPlaced,Z0 as CatalogWithSchedule,mu as CatalogWithoutSchedule,D0 as CompletedMonth,w0 as CompletedSelectedDay,h as Complex,J as ComplexExercises,R4 as DoubleMissed,A4 as DoubleMonth,f4 as DoubleToday,C4 as ExerciseElastic,i0 as ExpiredPlanHome,o0 as ExpiredPlanMonth,c0 as ExpiredPlanPastSession,c as Explore,W4 as ExploreBalance,q4 as ExploreCombined,_4 as ExploreHelp,T4 as ExploreLong,P as ExploreShort,O4 as ExploreSort,W as FeedbackDetailed,E0 as FeedbackSaved,V4 as FirstOneOffAdded,I as FirstVisit,iu as FootTechnique,n4 as FreeDay,f0 as FreeMonthDay,uu as FullBodyComplex,m0 as HomeRemindersOff,v0 as JanuaryWeek,tu as LimitedComplex,Y4 as LimitsBeforeStart,f as LimitsEdit,l4 as LimitsEmpty,p4 as LimitsNone,d4 as LimitsSaved,s4 as Manage,V0 as ManageFriday,Q0 as ManageSunday,A as MeasurementsEdit,y4 as MeasurementsEmpty,S4 as MeasurementsInvalid,g4 as MeasurementsSaved,M0 as MissedMonth,k0 as MissedSelectedDay,H as Month,S0 as MonthComplexChosen,L4 as MonthExpiredSchedule,J4 as MonthPartial,K4 as MonthPartialCompact,l0 as MonthRemindersOff,R as MonthWithoutSchedule,X4 as MonthWorkoutIcons,x as Move,_0 as MoveFriday,j0 as MoveFridayChosen,H0 as MoveFridayConflict,k4 as MoveOccupied,N0 as MoveThursdayCalendar,T0 as MoveThursdayChosen,U0 as MovedFriday,J0 as MovedFridayMonth,K0 as MovedFridayToThursday,I0 as MovedFromReminder,W0 as MovedThursday,q0 as MovedThursdayMonth,L0 as MovedThursdayToFriday,A0 as NextMonth,t4 as NextWeek,e4 as None,yu as OnboardingSettled,pu as OnboardingWorkoutCard,F0 as OneOffSaturday,x0 as OneOffSaturdayAdded,a4 as Partial,X as Pause,j as Pick,p0 as PickPreview,V as PlanReady,_ as PlanSaveFlow,B0 as PlanSavingConfirmation,g0 as PlanSavingProgress,F as Player,Z as PlayerError,Y as PlayerLoading,b0 as PreviousMonth,P0 as PreviousWeek,w as Profile,m4 as ProfileSaved,I4 as ProfileSchedule,F4 as ReminderCancelled,b as ReminderMode,h4 as ReminderMoved,B4 as ReminderSettings,d0 as ReminderVariants,v as Reminders,E4 as RemindersEmpty,D4 as RemindersOff,N4 as RemindersRead,a0 as ReplaceWorkoutForDate,r0 as ReplacedWorkoutForDate,K as Rest,r4 as RestDay,u0 as RestoreInBusyDay,du as RestrictionsDraft,S as Result,v4 as ResultNext,H4 as Saved,j4 as SavedEmpty,U4 as SavedRemoved,L as Schedule,Z4 as ScheduleCapacityConflict,y0 as ScheduleComplexChosen,U as SchedulePicker,cu as ShortBalanceComplex,ou as ShortBodyComplex,i4 as ShoulderTechnique,$ as Squat,eu as SquatTechnique,C as Technique,O0 as ThursdayCancelledMonth,Q as Timer,E as Today,u4 as TodayDone,x4 as TodayPartial,z4 as TripleMonthCompact,$4 as TripleToday,o4 as VkInsets,au as WallPushTechnique,z as WallPushUp,N as Welcome,c4 as Wide,Q4 as WorkoutActionPriority,ae as __namedExportsOrder,ee as default};
