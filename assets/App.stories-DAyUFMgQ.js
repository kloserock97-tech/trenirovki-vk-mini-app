import{j as D}from"./jsx-runtime-u17CrQMm.js";import{W as Wu}from"./WorkoutsApp-8ZfJJMWH.js";import{p as qu}from"./Icon-Cobdhyqe.js";import"./iframe-Bn7HC_GN.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-CdXDekKZ.js";/* empty css            */import"./Calendar-Ds7BAwwi.js";import"./Cards-q4BEWOCj.js";import"./LoadingImage-DmaUMZ9U.js";import"./use-transform-BSoFnJHj.js";import"./Popup-D_l2kbBO.js";import"./CatalogFilter-3Ox4HGgg.js";import"./Feedback-B3hnxEW-.js";import"./Sheet-7bQJh5o-.js";import"./use-reduced-motion-CYEqgFOB.js";import"./index-CXHAiFMv.js";import"./Player-TPT0D4CK.js";import"./Account-zQ84zGKW.js";import"./data-Bb56S4C9.js";import"./Logo-BwrYO3Wm.js";const r="2026-12-03",a={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},hu={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},N={...a,history:[]},V={...a,history:[{day:r,key:"body-20",completed:5,total:5},...a.history]},xu={key:"body-20",day:r,sessionId:"schedule:"+r},d={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},y={...a,addedSessions:{[r]:[d]}},Ou={reminderUpdates:[{id:"streak-example",type:"streak",created:r,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:a.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},m={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:r,sessionId:xu.sessionId,paused:!1,loading:!1},Cu=e=>({...m,completed:e,finished:!0,paused:!0}),te={title:"Сценарии/Мини-приложение",component:Wu,decorators:[qu],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:r,persist:!1,insets:{top:47,bottom:34}}},u=e=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),L={name:"Первый вход",args:{initialScreen:"welcome"},parameters:{...u("1402-25907"),fitPhone:!0}},_={name:"1.2 · Главная до настройки",args:{initialState:{}},parameters:u("229-45")},H={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"},parameters:u("229-172")},F={name:"1.4 · Сегодня · занятие в плане",args:{initialState:a},parameters:u("229-362")},U={name:"1.8 · Виджет «План составлен»",args:{initialState:N,initialPlanNotice:"docked"},parameters:u("230-5867")},j={name:"1.8 · Сохранение плана · отскок",args:{initialState:{},initialSheet:"schedule"},parameters:{fitPhone:!0,docs:{description:{story:"Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета."}}}},J={name:"1.9 · Месяц",args:{initialState:a,initialScreen:"month"},parameters:u("859-24102")},K={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"},parameters:u("230-6810")},$={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:a},parameters:u("230-7038")},h={name:"2.1 · Комплекс",args:{initialState:a,initialScreen:"complex",initialView:xu},parameters:u("849-15315")},z={name:"2.11 · Комплекс · прокрутка до упражнений",args:h.args,parameters:u("849-15430"),play:({canvasElement:e})=>{const n=e.querySelector(".wk-complex__scroll");n&&(n.scrollTop=n.scrollHeight)}},x={name:"2.2 · Упражнение на повторы",args:{initialState:a,initialScreen:"player",initialRun:m},parameters:u("850-15493")},G={name:"2.3 · Отдых между упражнениями",args:{initialState:a,initialScreen:"player",initialRun:{...m,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}},parameters:u("850-15662")},Q={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:a,initialRun:{...m,step:1,elapsed:151,completed:["1689"]}},parameters:u("858-15747")},X={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:a,initialRun:{...m,step:2,elapsed:340,completed:["1689","3132"]}},parameters:u("858-15810")},Y={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:a,initialRun:{...m,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:u("858-15874")},Z={name:"2.7 · Упражнение на время",args:{initialState:a,initialScreen:"player",initialRun:{...m,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}},parameters:u("850-15580")},u4={name:"2.18 · Пауза",args:{initialState:a,initialScreen:"player",initialSheet:"pause",initialRun:{...m,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}},parameters:u("851-15674")},e4={name:"2.13 · Загрузка иллюстрации упражнения",args:{initialState:a,initialScreen:"player",initialRun:m,mediaState:"loading"},parameters:u("229-1488")},a4={name:"2.12 · Тренировка не загрузилась",args:{initialState:a,initialScreen:"player",initialRun:m,mediaState:"error"},parameters:u("229-1453")},g={name:"2.8 · Результат и оценка",args:{initialState:V,initialScreen:"result",initialRun:Cu(["1689","3132","0659","1373","1407"])},parameters:u("228-386")},C={name:"2.9 · Занятие выполнено",args:{initialState:V},parameters:u("229-575")},n4={name:"2.14 · Занятие без выполнения",args:{initialState:{...a,history:[{day:r,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:Cu([])},parameters:u("229-1412")},r4={name:"2.15 · Частично выполнено",args:{initialState:{...a,history:[{day:r,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:Cu(["1689","3132"])},parameters:u("229-975")},t4={name:"3.2 · Свободный день",args:{initialState:a,initialScreen:"month",initialSelected:"2026-12-07"},parameters:u("846-14190")},s4={name:"3.13 · Выбран свободный день",args:{initialState:a,initialSelected:"2026-12-05"},parameters:u("230-3957")},o4={name:"3.11 · Следующая неделя",args:{initialState:a,initialSelected:"2026-12-10"},parameters:u("230-4363")},i4={name:"4.1 · Управление занятием",args:{initialState:a,initialSheet:"manage"},parameters:u("229-1541")},w={name:"4.2 · Перенос занятия",args:{initialState:a,initialSheet:"move"},parameters:u("229-1697")},f={name:"6.3 · Техника упражнения",args:{initialState:a,initialScreen:"complex",initialView:xu,initialSheet:"technique:1689"},parameters:{...u("230-7284"),hideStatus:!0}},c4={name:"6.13 · Техника · Растяжка плеча",args:{...f.args,initialView:{key:"balance-15"},initialSheet:"technique:0669"},parameters:{...u("230-8190"),fitPhone:!0}},m4={name:"Безопасные отступы VK",args:{initialState:a,insets:{top:44,bottom:34}}},l4={name:"Широкое окно",parameters:{phone:!1},decorators:[e=>D.jsx("div",{style:{height:"100vh"},children:D.jsx(e,{})})],args:{initialState:a,wide:!0,insets:{top:0,bottom:0}}},A={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:a},parameters:u("230-9759")},d4={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:hu}},p4={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"},parameters:u("230-9821")},v={name:"9.3 · Ввод физических ограничений",args:{initialScreen:"edit-limit"},parameters:u("230-9854")},y4={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:hu},parameters:u("230-9934")},S4={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}},parameters:u("230-9967")},g4={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"},parameters:u("230-10090")},b={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"},parameters:u("230-10121")},B4={name:"9.8 · Ошибка в поле измерения",args:b.args,play:async({canvas:e,userEvent:n})=>{const S=await e.findByRole("textbox",{name:"Рост, см"});await n.type(S,"0");const wu=await e.findByText("Введите число больше нуля, до двух знаков после запятой."),Tu=e.getByRole("button",{name:"Сохранить измерения"});if(S.getAttribute("aria-describedby")!==wu.id||!Tu.disabled)throw new Error("Ошибка измерения не связана с полем или сохранение доступно.")}},D4={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:hu},parameters:u("230-10191")},P={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:Ou},parameters:u("230-5320")},E4={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:a},parameters:{...u("230-5373"),fitPhone:!0}},F4={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...y,reminderMode:"off"}},parameters:u("230-5436")},h4={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"},parameters:u("230-9726")},k={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:a},parameters:u("230-6666")},x4={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...a,moved:{[r]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:r,to:"2026-12-06",created:r}]}},parameters:u("229-2606")},C4={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...a,cancelled:[r],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:r,to:null,created:r}]}},parameters:u("230-434")},w4={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{...a,history:[{day:r,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}},parameters:u("229-1028")},f4={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[e=>D.jsx("div",{style:{height:560,maxWidth:360},children:D.jsx(e,{})})],args:{...x.args,insets:{top:0,bottom:16}}},A4={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:a,initialSheet:"add"},parameters:u("997-17653")},v4={name:"1.19 · Два занятия сегодня",args:{initialState:y},parameters:u("998-17994")},b4={name:"Сегодня · одно занятие выполнено, второе ещё в плане",args:{initialState:{...y,history:V.history}}},P4={name:"Сегодня · все занятия выполнены",args:{initialState:{...y,history:[{...xu,completed:5,total:5},{day:r,key:d.key,sessionId:d.id,completed:4,total:4},...a.history]}}},k4={name:"1.20.2 · Месяц · два занятия",args:{initialState:y,initialScreen:"month"},parameters:u("1510-26992")},R4={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...y,history:V.history},initialScreen:"result",initialRun:Cu(["1689","3132","0659","1373","1407"])},parameters:u("998-18257")},M4={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:a,initialSelected:"2026-12-05",initialSheet:"add"},parameters:u("997-17799")},T4={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{...a,addedSessions:{"2026-12-05":[{...d,key:"body-20",reminder:"09:00"}]}}},parameters:u("998-18362")},W4={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{...a,addedSessions:{"2026-12-10":[d]}}},parameters:u("998-18534")},q4={name:"4.6 · Перенос на день с другим занятием",args:w.args,parameters:u("229-1867"),play:async({canvas:e,userEvent:n})=>{const S=await e.findByRole("button",{name:"Пт 4 1 занятие"});await n.click(S),S.blur()}},O4={name:"4.8 · Подтверждение отмены занятия",args:{...F.args,initialSheet:"confirm-cancel"},parameters:u("229-2669")},c={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:a},parameters:{...u("230-8721"),fitPhone:!0}},R={name:"6.15 · Подборки · до 10 минут",args:{...c.args,initialFilter:10},parameters:u("230-9515")},I4={name:"6.15 · Подборки · 15–20 минут",args:{...c.args,initialFilter:"long"}},N4={name:"6.16 · Подборки · баланс",args:{...c.args,initialFilter:"balance"},parameters:u("230-9611")},V4={name:"6.16 · Баланс до 10 минут",args:R.args,parameters:{fitPhone:!0},play:async({canvas:e,userEvent:n})=>{await n.click((await e.findByRole("radio",{name:"Баланс"})).closest("label")),await e.findByRole("heading",{name:"1 комплекс"})}},L4={name:"6.18 · Сортировка подборок",args:{...c.args,initialSheet:"sort"},parameters:{...u("996-17708"),fitPhone:!0}},_4={name:"8.5 · Все уведомления прочитаны",args:P.args,parameters:u("1002-18873"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Отметить все прочитанными"})),await e.findByText("Все уведомления прочитаны")}},H4={name:"9.10 · Расписание из профиля",args:A.args,parameters:u("999-18599"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:/^Расписание(?: |$)/})),await e.findByRole("dialog",{name:"Расписание"}),await e.findByRole("button",{name:"Сохранить изменения",exact:!0})}},M={name:"1.5.1 · Месяц · выбран день без расписания",args:{initialState:{},initialScreen:"month",initialSelected:"2026-12-05"},parameters:u("1118-26710"),play:async({canvas:e})=>{if(await e.findByRole("button",{name:"Составить расписание"}),e.queryByRole("button",{name:/Добавить .*занятие/}))throw new Error("Без расписания доступно разовое занятие.")}},U4={name:"1.7.2 · Месяц · выбран день после окончания плана",args:{...M.args,initialState:{...a,schedule:{...a.schedule,endDate:"2026-12-02"}}},parameters:u("1118-26879"),play:async({canvas:e})=>{if(await e.findByRole("button",{name:"Составить новое расписание"}),e.queryByRole("button",{name:/Добавить .*занятие/}))throw new Error("После окончания плана доступно разовое занятие.")}},j4={name:"1.7 · Ранее сохранённое разовое занятие",args:{initialState:{addedSessions:{[r]:[{...d,key:"body-20",reminder:"09:00"}]}}},parameters:u("230-8361")},T={name:"4.9 · Занятие отменено · отдельный блок",args:{initialState:{...a,cancelled:[r]}},parameters:u("230-45")},J4={name:"6.17 · Как выбрать комплекс",args:{...c.args,initialSheet:"collection-help"},parameters:{...u("230-9707"),fitPhone:!0}},K4={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{...a,saved:["body-20","balance-10"]}},parameters:u("230-5182")},$4={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:u("230-5287")},z4={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{...a,saved:["body-20"]}},parameters:u("230-5251"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await e.findByText("Сохранённых комплексов пока нет")}},Fu={parameters:{phone:!1},decorators:[e=>D.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:D.jsx(e,{})})]},Pu="2026-12-08",Iu={day:Pu,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},ku={today:Pu,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[Iu]}},G4={name:"2.17 · Месяц · продолжить или добавить",args:ku,parameters:u("859-16672")},Q4={...Fu,name:"2.17 · Месяц · частичное занятие на компактном экране",args:ku},fu={...y,addedSessions:{[r]:[d,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},X4={name:"1.19.1 · Три занятия · статистика над списком",args:{initialState:fu},parameters:u("1040-78")},Y4={...Fu,name:"1.20.1 · Три занятия · прокрутка календаря и списка",args:{initialScreen:"month",initialState:fu,insets:{top:42,bottom:34}}},Z4={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Составить расписание"})),await n.click(await e.findByRole("button",{name:"Сохранить расписание"})),await e.findByText("План составлен",{selector:".wk-plan-saved strong"}),await n.click(await e.findByRole("button",{name:"Добавить тренировку"})),await e.findByRole("dialog",{name:"Ещё одно занятие"})}},Ru={...fu,history:[{day:r,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},u0={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:Ru},parameters:u("1023-18935"),play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку",exact:!0}),n.querySelectorAll(".wk-home__day .wk-schedule-section > .wk-schedule-section__content .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!n.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},e0={...Fu,name:"1.20 · Несколько занятий · компактные действия",args:{initialScreen:"month",initialState:Ru,insets:{top:42,bottom:34}},parameters:{...Fu.parameters,...u("1053-19243")},play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку: Занятие на всё тело",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),n.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются компактные действия")}},a0={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{...a,limits:"Без прыжков"}},parameters:u("1057-20355"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Начать тренировку",exact:!0})),await e.findByRole("dialog",{name:"Учтите ограничения"})}},n0={name:"1.3.1 · Недельный план · дата уже заполнена",parameters:u("1061-20422"),args:{initialSheet:"schedule",initialState:{...a,addedSessions:{"2026-12-05":[d,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"суббота",exact:!0})),await e.findByText(/Уже есть 3 занятия 5 декабря/)}},r0={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...y,cancelledSessions:{[r]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:u("1057-19767"),play:async({canvas:e})=>{await e.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},t0={name:"4.9.2 · Отменённое занятие удалено",args:T.args,play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Удалить отменённое занятие: Занятие на всё тело"})),await e.findByText("Отменённое занятие удалено")}},s0={name:"4.13 · Заменить комплекс на день",args:{initialState:a,initialSelected:"2026-12-04",initialSheet:"replace"},parameters:u("1105-20818")},o0={name:"4.14 · Комплекс заменён на одну дату",args:{initialSelected:"2026-12-04",initialState:{...a,swapped:{"schedule:2026-12-04":"balance-15"}}},parameters:u("1105-20886")},W={name:"6.19 · Комплекс из подборки",args:{initialState:a,initialScreen:"complex",initialView:{key:"balance-15",source:"catalog"}},parameters:u("1107-21856")},q={name:"6.20 · Добавить в календарь",args:{...W.args,initialSheet:"place"},parameters:u("1105-20919")},i0={name:"6.20.1 · Выбрать дату в календаре",args:q.args,parameters:u("1105-20984"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Другой",exact:!0})),await e.findByRole("dialog",{name:"Календарь на месяц"})}},c0={name:"6.21 · Комплекс из подборки добавлен",args:{initialSelected:"2026-12-05",initialState:{...a,addedSessions:{"2026-12-05":[{id:"one-off:catalog",key:"balance-15",oneOff:!0,reminder:"09:00"}]}}},parameters:u("1105-21031")},s="2026-12-04",E="2026-12-05",t="2026-12-06",Au={...a,schedule:{days:[1,3],key:"body-20",endDate:"2026-12-02"},history:[{day:"2026-12-01",key:"body-20",completed:5,total:5}]},Mu={...a,schedule:{...a.schedule,startDate:"2026-11-19"},history:[]},vu=e=>({...a,cancelled:[e]}),p=(e,n)=>({...a,hiddenSessions:["schedule:"+e],addedSessions:{[n]:[{id:"schedule:"+e,key:"body-20",movedFrom:e}]}}),bu={...a,addedSessions:{[E]:[{...d,id:"one-off-saturday"}]}},o=(e,n=a)=>({initialScreen:"month",initialSelected:e,initialState:n}),l=(e,n,S=a,wu)=>({initialSelected:e,initialSheet:n,initialState:S,initialTarget:{day:e},initialActionDate:wu}),i=(e,n)=>({initialScreen:"complex",initialState:a,initialView:{key:e,source:"catalog"},...n?{initialSheet:"technique:"+n}:{}}),m0={name:"1.5 · Месяц · До настройки",args:o(r,{}),parameters:u("859-25556")},l0={name:"1.6 · Главная · период тренировок завершён",args:{initialState:Au},parameters:u("1118-26757")},d0={name:"1.7 · Месяц · период тренировок завершён",args:o(r,Au),parameters:u("1118-26785")},p0={name:"1.7.1 · Месяц · занятие из завершённого периода",args:o("2026-12-01",Au),parameters:u("1118-26832")},y0={name:"1.10 · Напоминания выключены",args:{initialState:{...a,reminderMode:"off"}},parameters:u("230-6304")},S0={name:"1.11 · Месяц · Напоминания выключены",args:o(r,{...a,reminderMode:"off"}),parameters:u("859-24829")},g0={name:"1.3.2 · Паттерн · Варианты напоминаний",args:k.args,parameters:u("999-18521")},B0={name:"1.14 · Предпросмотр · самостоятельный подбор",args:i("balance-15"),parameters:u("943-47145")},D0={name:"1.15 · Из подборки · Комплекс выбран",args:{initialState:{...a,schedule:{days:[3,4],key:"balance-15"}},initialSheet:"schedule"},parameters:u("230-7378")},E0={name:"1.16 · Календарь · Выбранный комплекс",args:o(r,{...a,schedule:{days:[3,4],key:"balance-15"}}),parameters:u("943-47249")},F0={name:"1.8.1 · Сохраняем план",args:{initialState:N,initialPlanNotice:"progress"},parameters:u("1079-20486")},h0={name:"1.8.2 · План составлен · подтверждение",args:{initialState:N,initialPlanNotice:"success"},parameters:u("1079-20537")},x0={name:"2.10 · Месяц · Выполнено",args:o(r,V),parameters:u("859-15918")},O={name:"2.8.1 · Оценка · что было тяжело",args:g.args,parameters:u("904-16799"),play:async({canvas:e,userEvent:n})=>{await n.click((await e.findByRole("radio",{name:"Тяжело"})).closest("label")),await e.findByText("Что было тяжело?")}},C0={name:"2.8.2 · Оценка учтена",args:g.args,parameters:u("904-16843"),play:async({canvas:e,userEvent:n})=>{await O.play({canvas:e,userEvent:n}),await n.click(await e.findByRole("button",{name:"Темп",exact:!0})),await n.click(await e.findByRole("button",{name:"Боль или дискомфорт",exact:!0})),await n.click(await e.findByRole("button",{name:"Готово",exact:!0})),await e.findByText("Оценка сохранена")}},w0={name:"3.1 · Календарь · занятие сегодня",args:{initialState:a,initialSelected:r},parameters:u("846-13695")},f0={name:"3.3 · Разовое занятие · 5 декабря",args:l(E,"add"),parameters:u("230-3177")},A0={name:"3.4 · Разовое занятие добавлено · 5 декабря",args:{initialState:bu,initialSelected:E},parameters:u("230-3328")},v0={name:"3.5 · Отмена разового занятия · 5 декабря",args:l(E,"confirm-cancel",bu),parameters:u("230-3450")},b0={name:"3.6 · Календарь · выполненный день",args:{initialState:a,initialSelected:"2026-11-26"},parameters:u("846-15171")},P0={name:"3.7 · Месяц · Свободный день",args:o(E),parameters:u("859-21898")},k0={name:"3.8 · Следующий месяц · январь",args:o("2027-01-01"),parameters:u("859-21083")},R0={name:"3.9 · Первая неделя января",args:{initialState:a,initialSelected:"2027-01-04"},parameters:u("230-3849")},M0={name:"3.10 · Предыдущий месяц · ноябрь",args:o("2026-11-26"),parameters:u("859-22630")},T0={name:"3.12 · Предыдущая неделя · ноябрь",args:{initialState:a,initialSelected:"2026-11-26"},parameters:u("230-4718")},W0={name:"3.14 · Календарь · ближайшие дни",args:{initialState:a,initialSelected:s},parameters:u("230-2380")},q0={name:"3.14.1 · Дата ближайшего занятия",args:{...C.args,initialSelected:s},parameters:u("1507-26899")},B={name:"3.16 · Пропущенное занятие",args:{today:"2026-12-11",initialState:Mu,initialSelected:"2026-12-10"},parameters:u("230-5469")},O0={name:"3.17 · Месяц · Пропущенное занятие",args:{...o("2026-12-10",Mu),today:B.args.today},parameters:u("859-23376")},I0={name:"Пропущенное занятие · карточка комплекса",args:{...B.args,initialScreen:"complex",initialView:{key:"body-20",day:"2026-12-10",sessionId:"schedule:2026-12-10"}}},N0={name:"4.3 · 6 декабря выбрано · перенос с 3 декабря",args:l(r,"move",a,t),parameters:u("229-2037")},V0={name:"4.4 · Тренировка перенесена",args:{initialState:p(r,t),initialSelected:t},parameters:u("229-2207")},L0={name:"4.5 · Месяц · перенос с 3 декабря",args:o(t,p(r,t)),parameters:u("859-17415")},_0={name:"4.10 · Месяц · отмена 3 декабря",args:o(r,vu(r)),parameters:u("859-18146")},H0={name:"4.12 · Календарь · перенос занятия",args:{...o(r),initialMoving:{day:r,ids:["schedule:"+r]}},parameters:u("846-14674")},U0={name:"4.5.1 · Месяц · из уведомления о переносе",args:{...o(t,p(r,t)),initialMovedHint:{day:t,from:r}},parameters:u("1183-24010")},j0={name:"4.6.1 · Перенос на 4 декабря · два занятия",args:{initialState:p(r,s),initialSelected:s},parameters:u("1264-25142")},J0={name:"5.1 · Управление занятием",args:l(s,"manage"),parameters:u("230-497")},K0={name:"5.2 · Перенести занятие с 4 декабря",args:l(s,"move"),parameters:u("230-654")},$0={name:"5.6 · Перенос 4 декабря · конфликт",args:l(s,"move",{...bu},E),parameters:u("230-825")},z0={name:"5.3 · 6 декабря выбрано · перенос с 4 декабря",args:l(s,"move",a,t),parameters:u("230-996")},G0={name:"5.4 · Занятие перенесено с 4 на 6 декабря",args:{initialState:p(s,t),initialSelected:t},parameters:u("230-1167")},Q0={name:"5.5 · Месяц · перенос с 4 декабря",args:o(t,p(s,t)),parameters:u("859-18881")},X0={name:"5.6.1 · Перенос на 3 декабря · два занятия",args:{initialState:p(s,r),initialSelected:r},parameters:u("1264-25335")},Y0={name:"5.7 · Отмена занятия · 4 декабря",args:l(s,"confirm-cancel"),parameters:u("230-1564")},Z0={name:"5.8 · 4 декабря · занятие отменено",args:{initialState:vu(s),initialSelected:s},parameters:u("230-1725")},uu={name:"5.9 · Месяц · отмена 4 декабря",args:o(s,vu(s)),parameters:u("859-19612")},eu={name:"5.10 · Управление занятием · 6 декабря",args:l(t,"manage",p(s,t)),parameters:u("230-2446")},au={name:"5.11 · Подтверждение отмены",args:l(t,"confirm-cancel",p(s,t)),parameters:u("230-2601")},I={name:"5.12 · 6 декабря · занятие отменено",args:{initialSelected:t,initialState:{...a,cancelledSessions:{[t]:[{sessionId:"schedule:"+s,key:"body-20"}]},hiddenSessions:["schedule:"+s]}},parameters:u("230-2762")},nu={name:"5.13 · Месяц · отмена 6 декабря",args:{...I.args,initialScreen:"month"},parameters:u("859-20345")},ru={name:"6.1 · Explore · Есть расписание",args:c.args,parameters:u("230-5080")},tu={name:"6.2 · Занятие на всё тело · 20 мин",args:i("body-20"),parameters:u("230-7120")},su={name:"6.4 · Приседания с опорой руками",args:i("body-20","3132"),parameters:u("230-7308")},ou={name:"6.5 · Отжимания от стены",args:i("body-20","0659"),parameters:u("230-7331")},iu={name:"6.6 · Подъём на носки стоя без отягощения",args:i("body-20","1373"),parameters:u("230-7896")},cu={name:"6.7 · Растяжка икроножной мышцы с носком у стены",args:i("body-20","1407"),parameters:u("230-7355")},mu={name:"6.8 · Комплекс · учтите ограничения",args:{...i("body-20"),initialState:{...a,...hu}},parameters:u("230-10001")},lu={name:"6.9 · Подвижность и баланс · 15 мин",args:i("balance-15"),parameters:u("230-7723")},du={name:"6.10 · Техника · Движения стопой",args:i("balance-15","1368"),parameters:u("230-7873")},pu={name:"6.11 · Занятие на всё тело · 10 мин",args:i("body-10"),parameters:u("230-7918")},yu={name:"6.12 · Подвижность и баланс · 10 мин",args:i("balance-10"),parameters:u("230-8054")},Su={name:"6.19.1 · Комплекс из подборки · без активного расписания",args:{...i("balance-15"),initialState:{}},parameters:u("1120-24016")},gu={name:"6.20.2 · Подтвердить дату разового занятия",args:{...i("balance-15"),initialSheet:"place-confirm",initialTarget:{day:t}},parameters:u("1266-24583")},Bu={name:"9.4 · Ограничения · черновик записи",args:v.args,parameters:u("230-9896"),play:async({canvas:e,userEvent:n})=>{await n.type(await e.findByRole("textbox",{name:"Описание ограничения"}),"Без прыжков")}},Du={name:"0.7 · Главная · карточка занятия и тряска кнопки",args:{initialState:N,initialPlanNotice:"onboarding",initialCelebration:"shake"},parameters:u("1424-26531")},Eu={name:"0.8 · Главная · всё остальное",args:{initialState:N,initialPlanNotice:"onboarding",initialCelebration:"rest"},parameters:u("1424-26571")},se=["Welcome","FirstVisit","Schedule","Today","PlanReady","PlanSaveFlow","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","ShoulderTechnique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsInvalid","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","TodayStillInProgress","TodayAllDone","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreLong","ExploreBalance","ExploreCombined","ExploreSort","RemindersRead","ProfileSchedule","MonthWithoutSchedule","MonthExpiredSchedule","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay","CancelledDeleted","ReplaceWorkoutForDate","ReplacedWorkoutForDate","CatalogComplex","CatalogPlace","CatalogPlaceMonth","CatalogPlaced","BeforePlanMonth","ExpiredPlanHome","ExpiredPlanMonth","ExpiredPlanPastSession","HomeRemindersOff","MonthRemindersOff","ReminderVariants","PickPreview","ScheduleComplexChosen","MonthComplexChosen","PlanSavingProgress","PlanSavingConfirmation","CompletedMonth","FeedbackDetailed","FeedbackSaved","CalendarToday","OneOffSaturday","OneOffSaturdayAdded","CancelSaturday","CompletedSelectedDay","FreeMonthDay","NextMonth","JanuaryWeek","PreviousMonth","PreviousWeek","CalendarNearDays","UpcomingTrainingDate","MissedSelectedDay","MissedMonth","MissedComplex","MoveThursdayChosen","MovedThursday","MovedThursdayMonth","ThursdayCancelledMonth","MoveThursdayCalendar","MovedFromReminder","MovedThursdayToFriday","ManageFriday","MoveFriday","MoveFridayConflict","MoveFridayChosen","MovedFriday","MovedFridayMonth","MovedFridayToThursday","CancelFriday","CancelledFriday","CancelledFridayMonth","ManageSunday","CancelSunday","CancelledSunday","CancelledSundayMonth","CatalogWithSchedule","FullBodyComplex","SquatTechnique","WallPushTechnique","CalfRaiseTechnique","CalfStretchTechnique","LimitedComplex","BalanceComplex","FootTechnique","ShortBodyComplex","ShortBalanceComplex","CatalogWithoutSchedule","CatalogConfirmDate","RestrictionsDraft","OnboardingWorkoutCard","OnboardingSettled"];L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: {
    ...layout('1402-25907'),
    fitPhone: true
  }
}`,...L.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  },
  parameters: layout('229-45')
}`,..._.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  },
  parameters: layout('229-172')
}`,...H.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня · занятие в плане',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...F.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Виджет «План составлен»',
  args: {
    initialState: newPlan,
    initialPlanNotice: 'docked'
  },
  parameters: layout('230-5867')
}`,...U.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  },
  parameters: layout('859-24102')
}`,...J.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  },
  parameters: layout('230-6810')
}`,...K.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...$.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...h.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...z.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  },
  parameters: layout('850-15493')
}`,...x.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}};u4.parameters={...u4.parameters,docs:{...u4.parameters?.docs,source:{originalSource:`{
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
}`,...u4.parameters?.docs?.source}}};e4.parameters={...e4.parameters,docs:{...e4.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Загрузка иллюстрации упражнения',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  },
  parameters: layout('229-1488')
}`,...e4.parameters?.docs?.source}}};a4.parameters={...a4.parameters,docs:{...a4.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  },
  parameters: layout('229-1453')
}`,...a4.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  },
  parameters: layout('228-386')
}`,...g.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  },
  parameters: layout('229-575')
}`,...C.parameters?.docs?.source}}};n4.parameters={...n4.parameters,docs:{...n4.parameters?.docs,source:{originalSource:`{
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
}`,...n4.parameters?.docs?.source}}};r4.parameters={...r4.parameters,docs:{...r4.parameters?.docs,source:{originalSource:`{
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
}`,...r4.parameters?.docs?.source}}};t4.parameters={...t4.parameters,docs:{...t4.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...t4.parameters?.docs?.source}}};s4.parameters={...s4.parameters,docs:{...s4.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  },
  parameters: layout('230-3957')
}`,...s4.parameters?.docs?.source}}};o4.parameters={...o4.parameters,docs:{...o4.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  },
  parameters: layout('230-4363')
}`,...o4.parameters?.docs?.source}}};i4.parameters={...i4.parameters,docs:{...i4.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  },
  parameters: layout('229-1541')
}`,...i4.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  },
  parameters: layout('229-1697')
}`,...w.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};c4.parameters={...c4.parameters,docs:{...c4.parameters?.docs,source:{originalSource:`{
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
}`,...c4.parameters?.docs?.source}}};m4.parameters={...m4.parameters,docs:{...m4.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...m4.parameters?.docs?.source}}};l4.parameters={...l4.parameters,docs:{...l4.parameters?.docs,source:{originalSource:`{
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
}`,...l4.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...A.parameters?.docs?.source}}};d4.parameters={...d4.parameters,docs:{...d4.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...d4.parameters?.docs?.source}}};p4.parameters={...p4.parameters,docs:{...p4.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  },
  parameters: layout('230-9821')
}`,...p4.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '9.3 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  },
  parameters: layout('230-9854')
}`,...v.parameters?.docs?.source}}};y4.parameters={...y4.parameters,docs:{...y4.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  },
  parameters: layout('230-9934')
}`,...y4.parameters?.docs?.source}}};S4.parameters={...S4.parameters,docs:{...S4.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  },
  parameters: layout('230-9967')
}`,...S4.parameters?.docs?.source}}};g4.parameters={...g4.parameters,docs:{...g4.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  },
  parameters: layout('230-10090')
}`,...g4.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  },
  parameters: layout('230-10121')
}`,...b.parameters?.docs?.source}}};B4.parameters={...B4.parameters,docs:{...B4.parameters?.docs,source:{originalSource:`{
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
}`,...B4.parameters?.docs?.source}}};D4.parameters={...D4.parameters,docs:{...D4.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  },
  parameters: layout('230-10191')
}`,...D4.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...P.parameters?.docs?.source}}};E4.parameters={...E4.parameters,docs:{...E4.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: {
    ...layout('230-5373'),
    fitPhone: true
  }
}`,...E4.parameters?.docs?.source}}};F4.parameters={...F4.parameters,docs:{...F4.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания о плане и разовых выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...doubleToday,
      reminderMode: 'off'
    }
  },
  parameters: layout('230-5436')
}`,...F4.parameters?.docs?.source}}};h4.parameters={...h4.parameters,docs:{...h4.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  },
  parameters: layout('230-9726')
}`,...h4.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  },
  parameters: layout('230-6666')
}`,...k.parameters?.docs?.source}}};x4.parameters={...x4.parameters,docs:{...x4.parameters?.docs,source:{originalSource:`{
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
}`,...x4.parameters?.docs?.source}}};C4.parameters={...C4.parameters,docs:{...C4.parameters?.docs,source:{originalSource:`{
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
}`,...C4.parameters?.docs?.source}}};w4.parameters={...w4.parameters,docs:{...w4.parameters?.docs,source:{originalSource:`{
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
}`,...w4.parameters?.docs?.source}}};f4.parameters={...f4.parameters,docs:{...f4.parameters?.docs,source:{originalSource:`{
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
}`,...f4.parameters?.docs?.source}}};A4.parameters={...A4.parameters,docs:{...A4.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...A4.parameters?.docs?.source}}};v4.parameters={...v4.parameters,docs:{...v4.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...v4.parameters?.docs?.source}}};b4.parameters={...b4.parameters,docs:{...b4.parameters?.docs,source:{originalSource:`{
  name: 'Сегодня · одно занятие выполнено, второе ещё в плане',
  args: {
    initialState: {
      ...doubleToday,
      history: doneToday.history
    }
  }
}`,...b4.parameters?.docs?.source}}};P4.parameters={...P4.parameters,docs:{...P4.parameters?.docs,source:{originalSource:`{
  name: 'Сегодня · все занятия выполнены',
  args: {
    initialState: {
      ...doubleToday,
      history: [{
        ...scheduled,
        completed: 5,
        total: 5
      }, {
        day: today,
        key: extra.key,
        sessionId: extra.id,
        completed: 4,
        total: 4
      }, ...withPlan.history]
    }
  }
}`,...P4.parameters?.docs?.source}}};k4.parameters={...k4.parameters,docs:{...k4.parameters?.docs,source:{originalSource:`{
  name: '1.20.2 · Месяц · два занятия',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1510-26992')
}`,...k4.parameters?.docs?.source}}};R4.parameters={...R4.parameters,docs:{...R4.parameters?.docs,source:{originalSource:`{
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
}`,...R4.parameters?.docs?.source}}};M4.parameters={...M4.parameters,docs:{...M4.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...M4.parameters?.docs?.source}}};T4.parameters={...T4.parameters,docs:{...T4.parameters?.docs,source:{originalSource:`{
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
}`,...T4.parameters?.docs?.source}}};W4.parameters={...W4.parameters,docs:{...W4.parameters?.docs,source:{originalSource:`{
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
}`,...W4.parameters?.docs?.source}}};q4.parameters={...q4.parameters,docs:{...q4.parameters?.docs,source:{originalSource:`{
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
}`,...q4.parameters?.docs?.source}}};O4.parameters={...O4.parameters,docs:{...O4.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...O4.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: {
    ...layout('230-8721'),
    fitPhone: true
  }
}`,...c.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...R.parameters?.docs?.source}}};I4.parameters={...I4.parameters,docs:{...I4.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · 15–20 минут',
  args: {
    ...Explore.args,
    initialFilter: 'long'
  }
}`,...I4.parameters?.docs?.source}}};N4.parameters={...N4.parameters,docs:{...N4.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...N4.parameters?.docs?.source}}};V4.parameters={...V4.parameters,docs:{...V4.parameters?.docs,source:{originalSource:`{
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
}`,...V4.parameters?.docs?.source}}};L4.parameters={...L4.parameters,docs:{...L4.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: {
    ...layout('996-17708'),
    fitPhone: true
  }
}`,...L4.parameters?.docs?.source}}};_4.parameters={..._4.parameters,docs:{..._4.parameters?.docs,source:{originalSource:`{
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
}`,..._4.parameters?.docs?.source}}};H4.parameters={...H4.parameters,docs:{...H4.parameters?.docs,source:{originalSource:`{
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
}`,...H4.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}};U4.parameters={...U4.parameters,docs:{...U4.parameters?.docs,source:{originalSource:`{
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
}`,...U4.parameters?.docs?.source}}};j4.parameters={...j4.parameters,docs:{...j4.parameters?.docs,source:{originalSource:`{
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
}`,...j4.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено · отдельный блок',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today]
    }
  },
  parameters: layout('230-45')
}`,...T.parameters?.docs?.source}}};J4.parameters={...J4.parameters,docs:{...J4.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: {
    ...layout('230-9707'),
    fitPhone: true
  }
}`,...J4.parameters?.docs?.source}}};K4.parameters={...K4.parameters,docs:{...K4.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...K4.parameters?.docs?.source}}};$4.parameters={...$4.parameters,docs:{...$4.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...$4.parameters?.docs?.source}}};z4.parameters={...z4.parameters,docs:{...z4.parameters?.docs,source:{originalSource:`{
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
}`,...z4.parameters?.docs?.source}}};G4.parameters={...G4.parameters,docs:{...G4.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...G4.parameters?.docs?.source}}};Q4.parameters={...Q4.parameters,docs:{...Q4.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...Q4.parameters?.docs?.source}}};X4.parameters={...X4.parameters,docs:{...X4.parameters?.docs,source:{originalSource:`{
  name: '1.19.1 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,...X4.parameters?.docs?.source}}};Y4.parameters={...Y4.parameters,docs:{...Y4.parameters?.docs,source:{originalSource:`{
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
}`,...Y4.parameters?.docs?.source}}};Z4.parameters={...Z4.parameters,docs:{...Z4.parameters?.docs,source:{originalSource:`{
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
}`,...Z4.parameters?.docs?.source}}};u0.parameters={...u0.parameters,docs:{...u0.parameters?.docs,source:{originalSource:`{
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
}`,...u0.parameters?.docs?.source}}};e0.parameters={...e0.parameters,docs:{...e0.parameters?.docs,source:{originalSource:`{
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
}`,...e0.parameters?.docs?.source}}};a0.parameters={...a0.parameters,docs:{...a0.parameters?.docs,source:{originalSource:`{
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
}`,...a0.parameters?.docs?.source}}};n0.parameters={...n0.parameters,docs:{...n0.parameters?.docs,source:{originalSource:`{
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
}`,...n0.parameters?.docs?.source}}};r0.parameters={...r0.parameters,docs:{...r0.parameters?.docs,source:{originalSource:`{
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
}`,...r0.parameters?.docs?.source}}};t0.parameters={...t0.parameters,docs:{...t0.parameters?.docs,source:{originalSource:`{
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
}`,...t0.parameters?.docs?.source}}};s0.parameters={...s0.parameters,docs:{...s0.parameters?.docs,source:{originalSource:`{
  name: '4.13 · Заменить комплекс на день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-04',
    initialSheet: 'replace'
  },
  parameters: layout('1105-20818')
}`,...s0.parameters?.docs?.source}}};o0.parameters={...o0.parameters,docs:{...o0.parameters?.docs,source:{originalSource:`{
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
}`,...o0.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '6.20 · Добавить в календарь',
  args: {
    ...CatalogComplex.args,
    initialSheet: 'place'
  },
  parameters: layout('1105-20919')
}`,...q.parameters?.docs?.source}}};i0.parameters={...i0.parameters,docs:{...i0.parameters?.docs,source:{originalSource:`{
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
}`,...i0.parameters?.docs?.source}}};c0.parameters={...c0.parameters,docs:{...c0.parameters?.docs,source:{originalSource:`{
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
}`,...c0.parameters?.docs?.source}}};m0.parameters={...m0.parameters,docs:{...m0.parameters?.docs,source:{originalSource:`{
  name: "1.5 · Месяц · До настройки",
  args: monthAt(today, {}),
  parameters: layout('859-25556')
}`,...m0.parameters?.docs?.source}}};l0.parameters={...l0.parameters,docs:{...l0.parameters?.docs,source:{originalSource:`{
  name: "1.6 · Главная · период тренировок завершён",
  args: {
    initialState: expiredPlan
  },
  parameters: layout('1118-26757')
}`,...l0.parameters?.docs?.source}}};d0.parameters={...d0.parameters,docs:{...d0.parameters?.docs,source:{originalSource:`{
  name: "1.7 · Месяц · период тренировок завершён",
  args: monthAt(today, expiredPlan),
  parameters: layout('1118-26785')
}`,...d0.parameters?.docs?.source}}};p0.parameters={...p0.parameters,docs:{...p0.parameters?.docs,source:{originalSource:`{
  name: "1.7.1 · Месяц · занятие из завершённого периода",
  args: monthAt('2026-12-01', expiredPlan),
  parameters: layout('1118-26832')
}`,...p0.parameters?.docs?.source}}};y0.parameters={...y0.parameters,docs:{...y0.parameters?.docs,source:{originalSource:`{
  name: "1.10 · Напоминания выключены",
  args: {
    initialState: {
      ...withPlan,
      reminderMode: 'off'
    }
  },
  parameters: layout('230-6304')
}`,...y0.parameters?.docs?.source}}};S0.parameters={...S0.parameters,docs:{...S0.parameters?.docs,source:{originalSource:`{
  name: "1.11 · Месяц · Напоминания выключены",
  args: monthAt(today, {
    ...withPlan,
    reminderMode: 'off'
  }),
  parameters: layout('859-24829')
}`,...S0.parameters?.docs?.source}}};g0.parameters={...g0.parameters,docs:{...g0.parameters?.docs,source:{originalSource:`{
  name: "1.3.2 · Паттерн · Варианты напоминаний",
  args: ReminderMode.args,
  parameters: layout('999-18521')
}`,...g0.parameters?.docs?.source}}};B0.parameters={...B0.parameters,docs:{...B0.parameters?.docs,source:{originalSource:`{
  name: "1.14 · Предпросмотр · самостоятельный подбор",
  args: previewPlan('balance-15'),
  parameters: layout('943-47145')
}`,...B0.parameters?.docs?.source}}};D0.parameters={...D0.parameters,docs:{...D0.parameters?.docs,source:{originalSource:`{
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
}`,...D0.parameters?.docs?.source}}};E0.parameters={...E0.parameters,docs:{...E0.parameters?.docs,source:{originalSource:`{
  name: "1.16 · Календарь · Выбранный комплекс",
  args: monthAt(today, {
    ...withPlan,
    schedule: {
      days: [3, 4],
      key: 'balance-15'
    }
  }),
  parameters: layout('943-47249')
}`,...E0.parameters?.docs?.source}}};F0.parameters={...F0.parameters,docs:{...F0.parameters?.docs,source:{originalSource:`{
  name: "1.8.1 · Сохраняем план",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'progress'
  },
  parameters: layout('1079-20486')
}`,...F0.parameters?.docs?.source}}};h0.parameters={...h0.parameters,docs:{...h0.parameters?.docs,source:{originalSource:`{
  name: "1.8.2 · План составлен · подтверждение",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'success'
  },
  parameters: layout('1079-20537')
}`,...h0.parameters?.docs?.source}}};x0.parameters={...x0.parameters,docs:{...x0.parameters?.docs,source:{originalSource:`{
  name: "2.10 · Месяц · Выполнено",
  args: monthAt(today, doneToday),
  parameters: layout('859-15918')
}`,...x0.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}};C0.parameters={...C0.parameters,docs:{...C0.parameters?.docs,source:{originalSource:`{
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
}`,...C0.parameters?.docs?.source}}};w0.parameters={...w0.parameters,docs:{...w0.parameters?.docs,source:{originalSource:`{
  name: "3.1 · Календарь · занятие сегодня",
  args: {
    initialState: withPlan,
    initialSelected: today
  },
  parameters: layout('846-13695')
}`,...w0.parameters?.docs?.source}}};f0.parameters={...f0.parameters,docs:{...f0.parameters?.docs,source:{originalSource:`{
  name: "3.3 · Разовое занятие · 5 декабря",
  args: manageAt(saturday, 'add'),
  parameters: layout('230-3177')
}`,...f0.parameters?.docs?.source}}};A0.parameters={...A0.parameters,docs:{...A0.parameters?.docs,source:{originalSource:`{
  name: "3.4 · Разовое занятие добавлено · 5 декабря",
  args: {
    initialState: oneOffSaturday,
    initialSelected: saturday
  },
  parameters: layout('230-3328')
}`,...A0.parameters?.docs?.source}}};v0.parameters={...v0.parameters,docs:{...v0.parameters?.docs,source:{originalSource:`{
  name: "3.5 · Отмена разового занятия · 5 декабря",
  args: manageAt(saturday, 'confirm-cancel', oneOffSaturday),
  parameters: layout('230-3450')
}`,...v0.parameters?.docs?.source}}};b0.parameters={...b0.parameters,docs:{...b0.parameters?.docs,source:{originalSource:`{
  name: "3.6 · Календарь · выполненный день",
  args: {
    initialState: withPlan,
    initialSelected: '2026-11-26'
  },
  parameters: layout('846-15171')
}`,...b0.parameters?.docs?.source}}};P0.parameters={...P0.parameters,docs:{...P0.parameters?.docs,source:{originalSource:`{
  name: "3.7 · Месяц · Свободный день",
  args: monthAt(saturday),
  parameters: layout('859-21898')
}`,...P0.parameters?.docs?.source}}};k0.parameters={...k0.parameters,docs:{...k0.parameters?.docs,source:{originalSource:`{
  name: "3.8 · Следующий месяц · январь",
  args: monthAt('2027-01-01'),
  parameters: layout('859-21083')
}`,...k0.parameters?.docs?.source}}};R0.parameters={...R0.parameters,docs:{...R0.parameters?.docs,source:{originalSource:`{
  name: "3.9 · Первая неделя января",
  args: {
    initialState: withPlan,
    initialSelected: '2027-01-04'
  },
  parameters: layout('230-3849')
}`,...R0.parameters?.docs?.source}}};M0.parameters={...M0.parameters,docs:{...M0.parameters?.docs,source:{originalSource:`{
  name: "3.10 · Предыдущий месяц · ноябрь",
  args: monthAt('2026-11-26'),
  parameters: layout('859-22630')
}`,...M0.parameters?.docs?.source}}};T0.parameters={...T0.parameters,docs:{...T0.parameters?.docs,source:{originalSource:`{
  name: "3.12 · Предыдущая неделя · ноябрь",
  args: {
    initialState: withPlan,
    initialSelected: '2026-11-26'
  },
  parameters: layout('230-4718')
}`,...T0.parameters?.docs?.source}}};W0.parameters={...W0.parameters,docs:{...W0.parameters?.docs,source:{originalSource:`{
  name: "3.14 · Календарь · ближайшие дни",
  args: {
    initialState: withPlan,
    initialSelected: friday
  },
  parameters: layout('230-2380')
}`,...W0.parameters?.docs?.source}}};q0.parameters={...q0.parameters,docs:{...q0.parameters?.docs,source:{originalSource:`{
  name: '3.14.1 · Дата ближайшего занятия',
  args: {
    ...TodayDone.args,
    initialSelected: friday
  },
  parameters: layout('1507-26899')
}`,...q0.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "3.16 · Пропущенное занятие",
  args: {
    today: '2026-12-11',
    initialState: earlierPlan,
    initialSelected: '2026-12-10'
  },
  parameters: layout('230-5469')
}`,...B.parameters?.docs?.source}}};O0.parameters={...O0.parameters,docs:{...O0.parameters?.docs,source:{originalSource:`{
  name: "3.17 · Месяц · Пропущенное занятие",
  args: {
    ...monthAt('2026-12-10', earlierPlan),
    today: MissedSelectedDay.args.today
  },
  parameters: layout('859-23376')
}`,...O0.parameters?.docs?.source}}};I0.parameters={...I0.parameters,docs:{...I0.parameters?.docs,source:{originalSource:`{
  name: 'Пропущенное занятие · карточка комплекса',
  args: {
    ...MissedSelectedDay.args,
    initialScreen: 'complex',
    initialView: {
      key: 'body-20',
      day: '2026-12-10',
      sessionId: 'schedule:2026-12-10'
    }
  }
}`,...I0.parameters?.docs?.source}}};N0.parameters={...N0.parameters,docs:{...N0.parameters?.docs,source:{originalSource:`{
  name: "4.3 · 6 декабря выбрано · перенос с 3 декабря",
  args: manageAt(today, 'move', withPlan, sunday),
  parameters: layout('229-2037')
}`,...N0.parameters?.docs?.source}}};V0.parameters={...V0.parameters,docs:{...V0.parameters?.docs,source:{originalSource:`{
  name: "4.4 · Тренировка перенесена",
  args: {
    initialState: moveState(today, sunday),
    initialSelected: sunday
  },
  parameters: layout('229-2207')
}`,...V0.parameters?.docs?.source}}};L0.parameters={...L0.parameters,docs:{...L0.parameters?.docs,source:{originalSource:`{
  name: "4.5 · Месяц · перенос с 3 декабря",
  args: monthAt(sunday, moveState(today, sunday)),
  parameters: layout('859-17415')
}`,...L0.parameters?.docs?.source}}};_0.parameters={..._0.parameters,docs:{..._0.parameters?.docs,source:{originalSource:`{
  name: "4.10 · Месяц · отмена 3 декабря",
  args: monthAt(today, cancelled(today)),
  parameters: layout('859-18146')
}`,..._0.parameters?.docs?.source}}};H0.parameters={...H0.parameters,docs:{...H0.parameters?.docs,source:{originalSource:`{
  name: "4.12 · Календарь · перенос занятия",
  args: {
    ...monthAt(today),
    initialMoving: {
      day: today,
      ids: ['schedule:' + today]
    }
  },
  parameters: layout('846-14674')
}`,...H0.parameters?.docs?.source}}};U0.parameters={...U0.parameters,docs:{...U0.parameters?.docs,source:{originalSource:`{
  name: "4.5.1 · Месяц · из уведомления о переносе",
  args: {
    ...monthAt(sunday, moveState(today, sunday)),
    initialMovedHint: {
      day: sunday,
      from: today
    }
  },
  parameters: layout('1183-24010')
}`,...U0.parameters?.docs?.source}}};j0.parameters={...j0.parameters,docs:{...j0.parameters?.docs,source:{originalSource:`{
  name: "4.6.1 · Перенос на 4 декабря · два занятия",
  args: {
    initialState: moveState(today, friday),
    initialSelected: friday
  },
  parameters: layout('1264-25142')
}`,...j0.parameters?.docs?.source}}};J0.parameters={...J0.parameters,docs:{...J0.parameters?.docs,source:{originalSource:`{
  name: "5.1 · Управление занятием",
  args: manageAt(friday, 'manage'),
  parameters: layout('230-497')
}`,...J0.parameters?.docs?.source}}};K0.parameters={...K0.parameters,docs:{...K0.parameters?.docs,source:{originalSource:`{
  name: "5.2 · Перенести занятие с 4 декабря",
  args: manageAt(friday, 'move'),
  parameters: layout('230-654')
}`,...K0.parameters?.docs?.source}}};$0.parameters={...$0.parameters,docs:{...$0.parameters?.docs,source:{originalSource:`{
  name: "5.6 · Перенос 4 декабря · конфликт",
  args: manageAt(friday, 'move', {
    ...oneOffSaturday
  }, saturday),
  parameters: layout('230-825')
}`,...$0.parameters?.docs?.source}}};z0.parameters={...z0.parameters,docs:{...z0.parameters?.docs,source:{originalSource:`{
  name: "5.3 · 6 декабря выбрано · перенос с 4 декабря",
  args: manageAt(friday, 'move', withPlan, sunday),
  parameters: layout('230-996')
}`,...z0.parameters?.docs?.source}}};G0.parameters={...G0.parameters,docs:{...G0.parameters?.docs,source:{originalSource:`{
  name: "5.4 · Занятие перенесено с 4 на 6 декабря",
  args: {
    initialState: moveState(friday, sunday),
    initialSelected: sunday
  },
  parameters: layout('230-1167')
}`,...G0.parameters?.docs?.source}}};Q0.parameters={...Q0.parameters,docs:{...Q0.parameters?.docs,source:{originalSource:`{
  name: "5.5 · Месяц · перенос с 4 декабря",
  args: monthAt(sunday, moveState(friday, sunday)),
  parameters: layout('859-18881')
}`,...Q0.parameters?.docs?.source}}};X0.parameters={...X0.parameters,docs:{...X0.parameters?.docs,source:{originalSource:`{
  name: "5.6.1 · Перенос на 3 декабря · два занятия",
  args: {
    initialState: moveState(friday, today),
    initialSelected: today
  },
  parameters: layout('1264-25335')
}`,...X0.parameters?.docs?.source}}};Y0.parameters={...Y0.parameters,docs:{...Y0.parameters?.docs,source:{originalSource:`{
  name: "5.7 · Отмена занятия · 4 декабря",
  args: manageAt(friday, 'confirm-cancel'),
  parameters: layout('230-1564')
}`,...Y0.parameters?.docs?.source}}};Z0.parameters={...Z0.parameters,docs:{...Z0.parameters?.docs,source:{originalSource:`{
  name: "5.8 · 4 декабря · занятие отменено",
  args: {
    initialState: cancelled(friday),
    initialSelected: friday
  },
  parameters: layout('230-1725')
}`,...Z0.parameters?.docs?.source}}};uu.parameters={...uu.parameters,docs:{...uu.parameters?.docs,source:{originalSource:`{
  name: "5.9 · Месяц · отмена 4 декабря",
  args: monthAt(friday, cancelled(friday)),
  parameters: layout('859-19612')
}`,...uu.parameters?.docs?.source}}};eu.parameters={...eu.parameters,docs:{...eu.parameters?.docs,source:{originalSource:`{
  name: "5.10 · Управление занятием · 6 декабря",
  args: manageAt(sunday, 'manage', moveState(friday, sunday)),
  parameters: layout('230-2446')
}`,...eu.parameters?.docs?.source}}};au.parameters={...au.parameters,docs:{...au.parameters?.docs,source:{originalSource:`{
  name: "5.11 · Подтверждение отмены",
  args: manageAt(sunday, 'confirm-cancel', moveState(friday, sunday)),
  parameters: layout('230-2601')
}`,...au.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}};nu.parameters={...nu.parameters,docs:{...nu.parameters?.docs,source:{originalSource:`{
  name: "5.13 · Месяц · отмена 6 декабря",
  args: {
    ...CancelledSunday.args,
    initialScreen: 'month'
  },
  parameters: layout('859-20345')
}`,...nu.parameters?.docs?.source}}};ru.parameters={...ru.parameters,docs:{...ru.parameters?.docs,source:{originalSource:`{
  name: "6.1 · Explore · Есть расписание",
  args: Explore.args,
  parameters: layout('230-5080')
}`,...ru.parameters?.docs?.source}}};tu.parameters={...tu.parameters,docs:{...tu.parameters?.docs,source:{originalSource:`{
  name: "6.2 · Занятие на всё тело · 20 мин",
  args: previewPlan('body-20'),
  parameters: layout('230-7120')
}`,...tu.parameters?.docs?.source}}};su.parameters={...su.parameters,docs:{...su.parameters?.docs,source:{originalSource:`{
  name: "6.4 · Приседания с опорой руками",
  args: previewPlan('body-20', '3132'),
  parameters: layout('230-7308')
}`,...su.parameters?.docs?.source}}};ou.parameters={...ou.parameters,docs:{...ou.parameters?.docs,source:{originalSource:`{
  name: "6.5 · Отжимания от стены",
  args: previewPlan('body-20', '0659'),
  parameters: layout('230-7331')
}`,...ou.parameters?.docs?.source}}};iu.parameters={...iu.parameters,docs:{...iu.parameters?.docs,source:{originalSource:`{
  name: "6.6 · Подъём на носки стоя без отягощения",
  args: previewPlan('body-20', '1373'),
  parameters: layout('230-7896')
}`,...iu.parameters?.docs?.source}}};cu.parameters={...cu.parameters,docs:{...cu.parameters?.docs,source:{originalSource:`{
  name: "6.7 · Растяжка икроножной мышцы с носком у стены",
  args: previewPlan('body-20', '1407'),
  parameters: layout('230-7355')
}`,...cu.parameters?.docs?.source}}};mu.parameters={...mu.parameters,docs:{...mu.parameters?.docs,source:{originalSource:`{
  name: "6.8 · Комплекс · учтите ограничения",
  args: {
    ...previewPlan('body-20'),
    initialState: {
      ...withPlan,
      ...health
    }
  },
  parameters: layout('230-10001')
}`,...mu.parameters?.docs?.source}}};lu.parameters={...lu.parameters,docs:{...lu.parameters?.docs,source:{originalSource:`{
  name: "6.9 · Подвижность и баланс · 15 мин",
  args: previewPlan('balance-15'),
  parameters: layout('230-7723')
}`,...lu.parameters?.docs?.source}}};du.parameters={...du.parameters,docs:{...du.parameters?.docs,source:{originalSource:`{
  name: "6.10 · Техника · Движения стопой",
  args: previewPlan('balance-15', '1368'),
  parameters: layout('230-7873')
}`,...du.parameters?.docs?.source}}};pu.parameters={...pu.parameters,docs:{...pu.parameters?.docs,source:{originalSource:`{
  name: "6.11 · Занятие на всё тело · 10 мин",
  args: previewPlan('body-10'),
  parameters: layout('230-7918')
}`,...pu.parameters?.docs?.source}}};yu.parameters={...yu.parameters,docs:{...yu.parameters?.docs,source:{originalSource:`{
  name: "6.12 · Подвижность и баланс · 10 мин",
  args: previewPlan('balance-10'),
  parameters: layout('230-8054')
}`,...yu.parameters?.docs?.source}}};Su.parameters={...Su.parameters,docs:{...Su.parameters?.docs,source:{originalSource:`{
  name: "6.19.1 · Комплекс из подборки · без активного расписания",
  args: {
    ...previewPlan('balance-15'),
    initialState: {}
  },
  parameters: layout('1120-24016')
}`,...Su.parameters?.docs?.source}}};gu.parameters={...gu.parameters,docs:{...gu.parameters?.docs,source:{originalSource:`{
  name: "6.20.2 · Подтвердить дату разового занятия",
  args: {
    ...previewPlan('balance-15'),
    initialSheet: 'place-confirm',
    initialTarget: {
      day: sunday
    }
  },
  parameters: layout('1266-24583')
}`,...gu.parameters?.docs?.source}}};Bu.parameters={...Bu.parameters,docs:{...Bu.parameters?.docs,source:{originalSource:`{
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
}`,...Bu.parameters?.docs?.source}}};Du.parameters={...Du.parameters,docs:{...Du.parameters?.docs,source:{originalSource:`{
  name: "0.7 · Главная · карточка занятия и тряска кнопки",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'onboarding',
    initialCelebration: 'shake'
  },
  parameters: layout('1424-26531')
}`,...Du.parameters?.docs?.source}}};Eu.parameters={...Eu.parameters,docs:{...Eu.parameters?.docs,source:{originalSource:`{
  name: "0.8 · Главная · всё остальное",
  args: {
    initialState: newPlan,
    initialPlanNotice: 'onboarding',
    initialCelebration: 'rest'
  },
  parameters: layout('1424-26571')
}`,...Eu.parameters?.docs?.source}}};export{Z4 as AddAfterSchedule,M4 as AddFuture,A4 as AddToday,T4 as AddedFuture,lu as BalanceComplex,m0 as BeforePlanMonth,W0 as CalendarNearDays,w0 as CalendarToday,iu as CalfRaiseTechnique,Y as CalfRaises,cu as CalfStretchTechnique,Y0 as CancelFriday,v0 as CancelSaturday,au as CancelSunday,O4 as CancelWorkout,T as CancelledDay,t0 as CancelledDeleted,Z0 as CancelledFriday,uu as CancelledFridayMonth,I as CancelledSunday,nu as CancelledSundayMonth,W as CatalogComplex,gu as CatalogConfirmDate,q as CatalogPlace,i0 as CatalogPlaceMonth,c0 as CatalogPlaced,ru as CatalogWithSchedule,Su as CatalogWithoutSchedule,x0 as CompletedMonth,b0 as CompletedSelectedDay,h as Complex,z as ComplexExercises,W4 as DoubleMissed,k4 as DoubleMonth,v4 as DoubleToday,f4 as ExerciseElastic,l0 as ExpiredPlanHome,d0 as ExpiredPlanMonth,p0 as ExpiredPlanPastSession,c as Explore,N4 as ExploreBalance,V4 as ExploreCombined,J4 as ExploreHelp,I4 as ExploreLong,R as ExploreShort,L4 as ExploreSort,O as FeedbackDetailed,C0 as FeedbackSaved,j4 as FirstOneOffAdded,_ as FirstVisit,du as FootTechnique,s4 as FreeDay,P0 as FreeMonthDay,tu as FullBodyComplex,y0 as HomeRemindersOff,R0 as JanuaryWeek,mu as LimitedComplex,a0 as LimitsBeforeStart,v as LimitsEdit,p4 as LimitsEmpty,S4 as LimitsNone,y4 as LimitsSaved,i4 as Manage,J0 as ManageFriday,eu as ManageSunday,b as MeasurementsEdit,g4 as MeasurementsEmpty,B4 as MeasurementsInvalid,D4 as MeasurementsSaved,I0 as MissedComplex,O0 as MissedMonth,B as MissedSelectedDay,J as Month,E0 as MonthComplexChosen,U4 as MonthExpiredSchedule,G4 as MonthPartial,Q4 as MonthPartialCompact,S0 as MonthRemindersOff,M as MonthWithoutSchedule,e0 as MonthWorkoutIcons,w as Move,K0 as MoveFriday,z0 as MoveFridayChosen,$0 as MoveFridayConflict,q4 as MoveOccupied,H0 as MoveThursdayCalendar,N0 as MoveThursdayChosen,G0 as MovedFriday,Q0 as MovedFridayMonth,X0 as MovedFridayToThursday,U0 as MovedFromReminder,V0 as MovedThursday,L0 as MovedThursdayMonth,j0 as MovedThursdayToFriday,k0 as NextMonth,o4 as NextWeek,n4 as None,Eu as OnboardingSettled,Du as OnboardingWorkoutCard,f0 as OneOffSaturday,A0 as OneOffSaturdayAdded,r4 as Partial,u4 as Pause,K as Pick,B0 as PickPreview,U as PlanReady,j as PlanSaveFlow,h0 as PlanSavingConfirmation,F0 as PlanSavingProgress,x as Player,a4 as PlayerError,e4 as PlayerLoading,M0 as PreviousMonth,T0 as PreviousWeek,A as Profile,d4 as ProfileSaved,H4 as ProfileSchedule,C4 as ReminderCancelled,k as ReminderMode,x4 as ReminderMoved,E4 as ReminderSettings,g0 as ReminderVariants,P as Reminders,h4 as RemindersEmpty,F4 as RemindersOff,_4 as RemindersRead,s0 as ReplaceWorkoutForDate,o0 as ReplacedWorkoutForDate,G as Rest,t4 as RestDay,r0 as RestoreInBusyDay,Bu as RestrictionsDraft,g as Result,R4 as ResultNext,K4 as Saved,$4 as SavedEmpty,z4 as SavedRemoved,H as Schedule,n0 as ScheduleCapacityConflict,D0 as ScheduleComplexChosen,$ as SchedulePicker,yu as ShortBalanceComplex,pu as ShortBodyComplex,c4 as ShoulderTechnique,Q as Squat,su as SquatTechnique,f as Technique,_0 as ThursdayCancelledMonth,Z as Timer,F as Today,P4 as TodayAllDone,C as TodayDone,w4 as TodayPartial,b4 as TodayStillInProgress,Y4 as TripleMonthCompact,X4 as TripleToday,q0 as UpcomingTrainingDate,m4 as VkInsets,ou as WallPushTechnique,X as WallPushUp,L as Welcome,l4 as Wide,u0 as WorkoutActionPriority,se as __namedExportsOrder,te as default};
