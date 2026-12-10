import{j as i}from"./jsx-runtime-u17CrQMm.js";import{W as i0}from"./WorkoutsApp-BWe4KhDU.js";import{p as o0}from"./Icon-BzeixLE-.js";import"./iframe-CmMw5Rds.js";import"./preload-helper-PPVm8Dsz.js";import"./LoadingImage-C5L1Bzye.js";import"./index-CXHAiFMv.js";/* empty css            */import"./Calendar-BiHzovUi.js";import"./Cards-Bp_wW-Sf.js";import"./use-transform-NVpH-DUp.js";import"./CatalogFilter-BQveD1JY.js";import"./Feedback-CkH4wKB9.js";import"./Sheet-BJscTCNE.js";import"./use-reduced-motion-BS5bKGNc.js";import"./Player-vQ4GR1LV.js";import"./Account-1OoJcUxR.js";import"./data-9nK6z3Yx.js";import"./Logo-jP5C0CZJ.js";const t="2026-12-03",a={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},Y4={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},c0={...a,history:[]},Z4={...a,history:[{day:t,key:"body-20",completed:5,total:5},...a.history]},u0={key:"body-20",day:t,sessionId:"schedule:"+t},o={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},c={...a,addedSessions:{[t]:[o]}},l0={reminderUpdates:[{id:"streak-example",type:"streak",created:t,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:a.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},r={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:t,sessionId:u0.sessionId,paused:!1,loading:!1},X4=u=>({...r,completed:u,finished:!0,paused:!0}),k0={title:"Сценарии/Мини-приложение",component:i0,decorators:[o0],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:t,persist:!1,insets:{top:47,bottom:34}}},e=u=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+u+")"}}}),f={name:"Первый вход",args:{initialScreen:"welcome"},parameters:{...e("1402-25907"),fitPhone:!0}},C={name:"1.2 · Главная до настройки",args:{initialState:{}}},b={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},m={name:"1.4 · Сегодня и завтра",args:{initialState:a},parameters:e("229-362")},A={name:"1.8 · Виджет «План составлен»",args:{initialState:c0,initialPlanNotice:"docked"},parameters:e("230-5867")},R={name:"1.8 · Сохранение плана · отскок",args:{initialState:{},initialSheet:"schedule"},parameters:{fitPhone:!0,docs:{description:{story:"Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета."}}}},v={name:"1.9 · Месяц",args:{initialState:a,initialScreen:"month"}},P={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},k={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:a},parameters:e("230-7038")},d={name:"2.1 · Комплекс",args:{initialState:a,initialScreen:"complex",initialView:u0},parameters:e("849-15315")},T={name:"2.11 · Комплекс · прокрутка до упражнений",args:d.args,parameters:e("849-15430"),play:({canvasElement:u})=>{const n=u.querySelector(".wk-complex__scroll");n&&(n.scrollTop=n.scrollHeight)}},p={name:"2.2 · Упражнение на повторы",args:{initialState:a,initialScreen:"player",initialRun:r}},M={name:"2.3 · Отдых между упражнениями",args:{initialState:a,initialScreen:"player",initialRun:{...r,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},W={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:a,initialRun:{...r,step:1,elapsed:151,completed:["1689"]}},parameters:e("858-15747")},q={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:a,initialRun:{...r,step:2,elapsed:340,completed:["1689","3132"]}},parameters:e("858-15810")},I={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:a,initialRun:{...r,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:e("858-15874")},O={name:"2.7 · Упражнение на время",args:{initialState:a,initialScreen:"player",initialRun:{...r,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},L={name:"2.18 · Пауза",args:{initialState:a,initialScreen:"player",initialSheet:"pause",initialRun:{...r,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},V={name:"2.13 · Загрузка иллюстрации упражнения",args:{initialState:a,initialScreen:"player",initialRun:r,mediaState:"loading"},parameters:e("229-1488")},N={name:"2.12 · Тренировка не загрузилась",args:{initialState:a,initialScreen:"player",initialRun:r,mediaState:"error"}},j={name:"2.8 · Результат и оценка",args:{initialState:Z4,initialScreen:"result",initialRun:X4(["1689","3132","0659","1373","1407"])}},U={name:"2.9 · Занятие выполнено",args:{initialState:Z4}},_={name:"2.14 · Занятие без выполнения",args:{initialState:{...a,history:[{day:t,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:X4([])}},H={name:"2.15 · Частично выполнено",args:{initialState:{...a,history:[{day:t,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:X4(["1689","3132"])}},K={name:"3.2 · Свободный день",args:{initialState:a,initialScreen:"month",initialSelected:"2026-12-07"},parameters:e("846-14190")},$={name:"3.13 · Выбран свободный день",args:{initialState:a,initialSelected:"2026-12-05"}},z={name:"3.11 · Следующая неделя",args:{initialState:a,initialSelected:"2026-12-10"}},J={name:"4.1 · Управление занятием",args:{initialState:a,initialSheet:"manage"}},S={name:"4.2 · Перенос занятия",args:{initialState:a,initialSheet:"move"}},y={name:"6.3 · Техника упражнения",args:{initialState:a,initialScreen:"complex",initialView:u0,initialSheet:"technique:1689"},parameters:{...e("230-7284"),hideStatus:!0}},G={name:"6.13 · Техника · Растяжка плеча",args:{...y.args,initialView:{key:"balance-15"},initialSheet:"technique:0669"},parameters:{...e("230-8190"),fitPhone:!0}},Q={name:"Безопасные отступы VK",args:{initialState:a,insets:{top:44,bottom:34}}},X={name:"Широкое окно",parameters:{phone:!1},decorators:[u=>i.jsx("div",{style:{height:"100vh"},children:i.jsx(u,{})})],args:{initialState:a,wide:!0,insets:{top:0,bottom:0}}},g={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:a},parameters:e("230-9759")},Y={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:Y4}},Z={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},u4={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},e4={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:Y4}},a4={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},n4={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},E={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},t4={name:"9.8 · Ошибка в поле измерения",args:E.args,play:async({canvas:u,userEvent:n})=>{const l=await u.findByRole("textbox",{name:"Рост, см"});await n.type(l,"0");const r0=await u.findByText("Введите число больше нуля, до двух знаков после запятой."),s0=u.getByRole("button",{name:"Сохранить измерения"});if(l.getAttribute("aria-describedby")!==r0.id||!s0.disabled)throw new Error("Ошибка измерения не связана с полем или сохранение доступно.")}},r4={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:Y4}},D={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:l0},parameters:e("230-5320")},s4={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:a},parameters:{...e("230-5373"),fitPhone:!0}},i4={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...c,reminderMode:"off"}}},o4={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},c4={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:a}},l4={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...a,moved:{[t]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:t,to:"2026-12-06",created:t}]}}},m4={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...a,cancelled:[t],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:t,to:null,created:t}]}}},d4={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{...a,history:[{day:t,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},p4={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[u=>i.jsx("div",{style:{height:560,maxWidth:360},children:i.jsx(u,{})})],args:{...p.args,insets:{top:0,bottom:16}}},S4={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:a,initialSheet:"add"},parameters:e("997-17653")},y4={name:"1.19 · Два занятия сегодня",args:{initialState:c},parameters:e("998-17994")},g4={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:c,initialScreen:"month"},parameters:e("1003-18848")},E4={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...c,history:Z4.history},initialScreen:"result",initialRun:X4(["1689","3132","0659","1373","1407"])},parameters:e("998-18257")},D4={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:a,initialSelected:"2026-12-05",initialSheet:"add"},parameters:e("997-17799")},B4={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{...a,addedSessions:{"2026-12-05":[{...o,key:"body-20",reminder:"09:00"}]}}},parameters:e("998-18362")},h4={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{...a,addedSessions:{"2026-12-10":[o]}}},parameters:e("998-18534")},F4={name:"4.6 · Перенос на день с другим занятием",args:S.args,parameters:e("229-1867"),play:async({canvas:u,userEvent:n})=>{const l=await u.findByRole("button",{name:"Пт 4 1 занятие"});await n.click(l),l.blur()}},x4={name:"4.8 · Подтверждение отмены занятия",args:{...m.args,initialSheet:"confirm-cancel"},parameters:e("229-2669")},s={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:a},parameters:{...e("230-8721"),fitPhone:!0}},B={name:"6.15 · Подборки · до 10 минут",args:{...s.args,initialFilter:10},parameters:e("230-9515")},w4={name:"6.15 · Подборки · 15–20 минут",args:{...s.args,initialFilter:"long"}},f4={name:"6.16 · Подборки · баланс",args:{...s.args,initialFilter:"balance"},parameters:e("230-9611")},C4={name:"6.16 · Баланс до 10 минут",args:B.args,parameters:{fitPhone:!0},play:async({canvas:u,userEvent:n})=>{await n.click((await u.findByRole("radio",{name:"Баланс"})).closest("label")),await u.findByRole("heading",{name:"1 комплекс"})}},b4={name:"6.18 · Сортировка подборок",args:{...s.args,initialSheet:"sort"},parameters:{...e("996-17708"),fitPhone:!0}},A4={name:"8.5 · Все уведомления прочитаны",args:D.args,parameters:e("1002-18873"),play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"Отметить все прочитанными"})),await u.findByText("Все уведомления прочитаны")}},R4={name:"9.10 · Расписание из профиля",args:g.args,parameters:e("999-18599"),play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:/^Расписание(?: |$)/})),await u.findByRole("dialog",{name:"Расписание"}),await u.findByRole("button",{name:"Сохранить изменения",exact:!0})}},h={name:"1.6 · Месяц до составления расписания",args:{initialState:{},initialScreen:"month",initialSelected:"2026-12-05"},parameters:e("1118-26710"),play:async({canvas:u})=>{if(await u.findByRole("button",{name:"Составить расписание"}),u.queryByRole("button",{name:/Добавить .*занятие/}))throw new Error("Без расписания доступно разовое занятие.")}},v4={name:"1.6 · Месяц после окончания плана",args:{...h.args,initialState:{...a,schedule:{...a.schedule,endDate:"2026-12-02"}}},parameters:e("1118-26879"),play:async({canvas:u})=>{if(await u.findByRole("button",{name:"Составить новое расписание"}),u.queryByRole("button",{name:/Добавить .*занятие/}))throw new Error("После окончания плана доступно разовое занятие.")}},P4={name:"1.7 · Ранее сохранённое разовое занятие",args:{initialState:{addedSessions:{[t]:[{...o,key:"body-20",reminder:"09:00"}]}}},parameters:e("230-8361")},F={name:"4.9 · Занятие отменено · отдельный блок",args:{initialState:{...a,cancelled:[t]}},parameters:e("230-45")},k4={name:"6.17 · Как выбрать комплекс",args:{...s.args,initialSheet:"collection-help"},parameters:{...e("230-9707"),fitPhone:!0}},T4={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{...a,saved:["body-20","balance-10"]}},parameters:e("230-5182")},M4={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:e("230-5287")},W4={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{...a,saved:["body-20"]}},parameters:e("230-5251"),play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await u.findByText("Пока ничего не сохранено")}},Q4={parameters:{phone:!1},decorators:[u=>i.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:i.jsx(u,{})})]},a0="2026-12-08",m0={day:a0,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},n0={today:a0,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[m0]}},q4={name:"2.17 · Месяц · продолжить или добавить",args:n0,parameters:e("859-16672")},I4={...Q4,name:"2.17 · Месяц · частичное занятие на компактном экране",args:n0},e0={...c,addedSessions:{[t]:[o,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},O4={name:"1.20 · Три занятия · статистика над списком",args:{initialState:e0},parameters:e("1040-78")},L4={...Q4,name:"1.20 · Три занятия · прокрутка календаря и списка",args:{initialScreen:"month",initialState:e0,insets:{top:42,bottom:34}}},V4={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"Составить расписание"})),await n.click(await u.findByRole("button",{name:"Сохранить расписание"})),await u.findByText("План составлен",{selector:".wk-plan-saved strong"}),await n.click(await u.findByRole("button",{name:"Добавить ещё занятие"})),await u.findByRole("dialog",{name:"Ещё одно занятие"})}},t0={...e0,history:[{day:t,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},N4={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:t0},parameters:e("1040-78"),play:async({canvas:u,canvasElement:n})=>{if(await u.findByRole("button",{name:"Начать тренировку",exact:!0}),await u.findByRole("button",{name:"Продолжить тренировку",exact:!0}),n.querySelectorAll(".wk-section--sessions .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!n.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},j4={...Q4,name:"1.20 · Несколько занятий · компактные действия",args:{initialScreen:"month",initialState:t0,insets:{top:42,bottom:34}},parameters:{...Q4.parameters,...e("1053-19243")},play:async({canvas:u,canvasElement:n})=>{if(await u.findByRole("button",{name:"Начать тренировку: Занятие на всё тело",exact:!0}),await u.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),n.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются компактные действия")}},U4={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{...a,limits:"Без прыжков"}},parameters:e("1057-20355"),play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"Начать тренировку",exact:!0})),await u.findByRole("dialog",{name:"Учтите ограничения"})}},_4={name:"1.3 · Недельный план · дата уже заполнена",args:{initialSheet:"schedule",initialState:{...a,addedSessions:{"2026-12-05":[o,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"суббота",exact:!0})),await u.findByText(/Уже есть 3 занятия 5 декабря/)}},H4={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...c,cancelledSessions:{[t]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:e("1057-19767"),play:async({canvas:u})=>{await u.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},K4={name:"4.9.2 · Отменённое занятие удалено",args:F.args,play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"Удалить отменённое занятие: Занятие на всё тело"})),await u.findByText("Отменённое занятие удалено")}},$4={name:"4.13 · Заменить комплекс на день",args:{initialState:a,initialSelected:"2026-12-04",initialSheet:"replace"},parameters:e("1105-20818")},z4={name:"4.14 · Комплекс заменён на одну дату",args:{initialSelected:"2026-12-04",initialState:{...a,swapped:{"schedule:2026-12-04":"balance-15"}}},parameters:e("1105-20886")},x={name:"6.19 · Комплекс из подборки",args:{initialState:a,initialScreen:"complex",initialView:{key:"balance-15",source:"catalog"}},parameters:e("1107-21856")},w={name:"6.20 · Добавить в календарь",args:{...x.args,initialSheet:"place"},parameters:e("1105-20919")},J4={name:"6.20.1 · Выбрать дату в календаре",args:w.args,parameters:e("1105-20984"),play:async({canvas:u,userEvent:n})=>{await n.click(await u.findByRole("button",{name:"Другой",exact:!0})),await u.findByRole("dialog",{name:"Календарь на месяц"})}},G4={name:"6.21 · Комплекс из подборки добавлен",args:{initialSelected:"2026-12-05",initialState:{...a,addedSessions:{"2026-12-05":[{id:"one-off:catalog",key:"balance-15",oneOff:!0,reminder:"09:00"}]}}},parameters:e("1105-21031")},T0=["Welcome","FirstVisit","Schedule","Today","PlanReady","PlanSaveFlow","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","ShoulderTechnique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsInvalid","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreLong","ExploreBalance","ExploreCombined","ExploreSort","RemindersRead","ProfileSchedule","MonthWithoutSchedule","MonthExpiredSchedule","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay","CancelledDeleted","ReplaceWorkoutForDate","ReplacedWorkoutForDate","CatalogComplex","CatalogPlace","CatalogPlaceMonth","CatalogPlaced"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: {
    ...layout('1402-25907'),
    fitPhone: true
  }
}`,...f.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  }
}`,...C.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  }
}`,...b.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...m.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Виджет «План составлен»',
  args: {
    initialState: newPlan,
    initialPlanNotice: 'docked'
  },
  parameters: layout('230-5867')
}`,...A.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...v.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...P.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...k.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...d.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...T.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...p.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
  }
}`,...M.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
  }
}`,...O.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
  }
}`,...L.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Загрузка иллюстрации упражнения',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  },
  parameters: layout('229-1488')
}`,...V.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...N.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...j.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...U.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
  }
}`,..._.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
  }
}`,...H.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...K.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...$.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,...z.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,...J.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...S.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...Q.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...g.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...Y.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...Z.parameters?.docs?.source}}};u4.parameters={...u4.parameters,docs:{...u4.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...u4.parameters?.docs?.source}}};e4.parameters={...e4.parameters,docs:{...e4.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...e4.parameters?.docs?.source}}};a4.parameters={...a4.parameters,docs:{...a4.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...a4.parameters?.docs?.source}}};n4.parameters={...n4.parameters,docs:{...n4.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...n4.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...E.parameters?.docs?.source}}};t4.parameters={...t4.parameters,docs:{...t4.parameters?.docs,source:{originalSource:`{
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
}`,...t4.parameters?.docs?.source}}};r4.parameters={...r4.parameters,docs:{...r4.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...r4.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...D.parameters?.docs?.source}}};s4.parameters={...s4.parameters,docs:{...s4.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: {
    ...layout('230-5373'),
    fitPhone: true
  }
}`,...s4.parameters?.docs?.source}}};i4.parameters={...i4.parameters,docs:{...i4.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания о плане и разовых выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...doubleToday,
      reminderMode: 'off'
    }
  }
}`,...i4.parameters?.docs?.source}}};o4.parameters={...o4.parameters,docs:{...o4.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...o4.parameters?.docs?.source}}};c4.parameters={...c4.parameters,docs:{...c4.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...c4.parameters?.docs?.source}}};l4.parameters={...l4.parameters,docs:{...l4.parameters?.docs,source:{originalSource:`{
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
  }
}`,...l4.parameters?.docs?.source}}};m4.parameters={...m4.parameters,docs:{...m4.parameters?.docs,source:{originalSource:`{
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
  }
}`,...m4.parameters?.docs?.source}}};d4.parameters={...d4.parameters,docs:{...d4.parameters?.docs,source:{originalSource:`{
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
  }
}`,...d4.parameters?.docs?.source}}};p4.parameters={...p4.parameters,docs:{...p4.parameters?.docs,source:{originalSource:`{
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
}`,...p4.parameters?.docs?.source}}};S4.parameters={...S4.parameters,docs:{...S4.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...S4.parameters?.docs?.source}}};y4.parameters={...y4.parameters,docs:{...y4.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...y4.parameters?.docs?.source}}};g4.parameters={...g4.parameters,docs:{...g4.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...g4.parameters?.docs?.source}}};E4.parameters={...E4.parameters,docs:{...E4.parameters?.docs,source:{originalSource:`{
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
}`,...E4.parameters?.docs?.source}}};D4.parameters={...D4.parameters,docs:{...D4.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...D4.parameters?.docs?.source}}};B4.parameters={...B4.parameters,docs:{...B4.parameters?.docs,source:{originalSource:`{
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
}`,...B4.parameters?.docs?.source}}};h4.parameters={...h4.parameters,docs:{...h4.parameters?.docs,source:{originalSource:`{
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
}`,...h4.parameters?.docs?.source}}};F4.parameters={...F4.parameters,docs:{...F4.parameters?.docs,source:{originalSource:`{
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
}`,...F4.parameters?.docs?.source}}};x4.parameters={...x4.parameters,docs:{...x4.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...x4.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: {
    ...layout('230-8721'),
    fitPhone: true
  }
}`,...s.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...B.parameters?.docs?.source}}};w4.parameters={...w4.parameters,docs:{...w4.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · 15–20 минут',
  args: {
    ...Explore.args,
    initialFilter: 'long'
  }
}`,...w4.parameters?.docs?.source}}};f4.parameters={...f4.parameters,docs:{...f4.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...f4.parameters?.docs?.source}}};C4.parameters={...C4.parameters,docs:{...C4.parameters?.docs,source:{originalSource:`{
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
}`,...C4.parameters?.docs?.source}}};b4.parameters={...b4.parameters,docs:{...b4.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: {
    ...layout('996-17708'),
    fitPhone: true
  }
}`,...b4.parameters?.docs?.source}}};A4.parameters={...A4.parameters,docs:{...A4.parameters?.docs,source:{originalSource:`{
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
}`,...A4.parameters?.docs?.source}}};R4.parameters={...R4.parameters,docs:{...R4.parameters?.docs,source:{originalSource:`{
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
}`,...R4.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Месяц до составления расписания',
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
}`,...h.parameters?.docs?.source}}};v4.parameters={...v4.parameters,docs:{...v4.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Месяц после окончания плана',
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
}`,...v4.parameters?.docs?.source}}};P4.parameters={...P4.parameters,docs:{...P4.parameters?.docs,source:{originalSource:`{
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
}`,...P4.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено · отдельный блок',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today]
    }
  },
  parameters: layout('230-45')
}`,...F.parameters?.docs?.source}}};k4.parameters={...k4.parameters,docs:{...k4.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: {
    ...layout('230-9707'),
    fitPhone: true
  }
}`,...k4.parameters?.docs?.source}}};T4.parameters={...T4.parameters,docs:{...T4.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...T4.parameters?.docs?.source}}};M4.parameters={...M4.parameters,docs:{...M4.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...M4.parameters?.docs?.source}}};W4.parameters={...W4.parameters,docs:{...W4.parameters?.docs,source:{originalSource:`{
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
    await canvas.findByText('Пока ничего не сохранено');
  }
}`,...W4.parameters?.docs?.source}}};q4.parameters={...q4.parameters,docs:{...q4.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...q4.parameters?.docs?.source}}};I4.parameters={...I4.parameters,docs:{...I4.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...I4.parameters?.docs?.source}}};O4.parameters={...O4.parameters,docs:{...O4.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,...O4.parameters?.docs?.source}}};L4.parameters={...L4.parameters,docs:{...L4.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '1.20 · Три занятия · прокрутка календаря и списка',
  args: {
    initialScreen: 'month',
    initialState: triple,
    insets: {
      top: 42,
      bottom: 34
    }
  }
}`,...L4.parameters?.docs?.source}}};V4.parameters={...V4.parameters,docs:{...V4.parameters?.docs,source:{originalSource:`{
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
      name: 'Добавить ещё занятие'
    }));
    await canvas.findByRole('dialog', {
      name: 'Ещё одно занятие'
    });
  }
}`,...V4.parameters?.docs?.source}}};N4.parameters={...N4.parameters,docs:{...N4.parameters?.docs,source:{originalSource:`{
  name: '1.19.1 · Главное действие и вторичное продолжение',
  args: {
    initialState: mixedReview
  },
  parameters: layout('1040-78'),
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
    if (canvasElement.querySelectorAll('.wk-section--sessions .wk-button--primary').length !== 1) {
      throw new Error('На главной должно быть одно главное действие');
    }
    if (!canvasElement.querySelector('.wk-resume-panel .wk-button--secondary')) throw new Error('Продолжение должно быть вторичным');
  }
}`,...N4.parameters?.docs?.source}}};j4.parameters={...j4.parameters,docs:{...j4.parameters?.docs,source:{originalSource:`{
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
}`,...j4.parameters?.docs?.source}}};U4.parameters={...U4.parameters,docs:{...U4.parameters?.docs,source:{originalSource:`{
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
}`,...U4.parameters?.docs?.source}}};_4.parameters={..._4.parameters,docs:{..._4.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Недельный план · дата уже заполнена',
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
}`,..._4.parameters?.docs?.source}}};H4.parameters={...H4.parameters,docs:{...H4.parameters?.docs,source:{originalSource:`{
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
}`,...H4.parameters?.docs?.source}}};K4.parameters={...K4.parameters,docs:{...K4.parameters?.docs,source:{originalSource:`{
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
}`,...K4.parameters?.docs?.source}}};$4.parameters={...$4.parameters,docs:{...$4.parameters?.docs,source:{originalSource:`{
  name: '4.13 · Заменить комплекс на день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-04',
    initialSheet: 'replace'
  },
  parameters: layout('1105-20818')
}`,...$4.parameters?.docs?.source}}};z4.parameters={...z4.parameters,docs:{...z4.parameters?.docs,source:{originalSource:`{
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
}`,...z4.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '6.20 · Добавить в календарь',
  args: {
    ...CatalogComplex.args,
    initialSheet: 'place'
  },
  parameters: layout('1105-20919')
}`,...w.parameters?.docs?.source}}};J4.parameters={...J4.parameters,docs:{...J4.parameters?.docs,source:{originalSource:`{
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
}`,...J4.parameters?.docs?.source}}};G4.parameters={...G4.parameters,docs:{...G4.parameters?.docs,source:{originalSource:`{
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
}`,...G4.parameters?.docs?.source}}};export{V4 as AddAfterSchedule,D4 as AddFuture,S4 as AddToday,B4 as AddedFuture,I as CalfRaises,x4 as CancelWorkout,F as CancelledDay,K4 as CancelledDeleted,x as CatalogComplex,w as CatalogPlace,J4 as CatalogPlaceMonth,G4 as CatalogPlaced,d as Complex,T as ComplexExercises,h4 as DoubleMissed,g4 as DoubleMonth,y4 as DoubleToday,p4 as ExerciseElastic,s as Explore,f4 as ExploreBalance,C4 as ExploreCombined,k4 as ExploreHelp,w4 as ExploreLong,B as ExploreShort,b4 as ExploreSort,P4 as FirstOneOffAdded,C as FirstVisit,$ as FreeDay,U4 as LimitsBeforeStart,u4 as LimitsEdit,Z as LimitsEmpty,a4 as LimitsNone,e4 as LimitsSaved,J as Manage,E as MeasurementsEdit,n4 as MeasurementsEmpty,t4 as MeasurementsInvalid,r4 as MeasurementsSaved,v as Month,v4 as MonthExpiredSchedule,q4 as MonthPartial,I4 as MonthPartialCompact,h as MonthWithoutSchedule,j4 as MonthWorkoutIcons,S as Move,F4 as MoveOccupied,z as NextWeek,_ as None,H as Partial,L as Pause,P as Pick,A as PlanReady,R as PlanSaveFlow,p as Player,N as PlayerError,V as PlayerLoading,g as Profile,Y as ProfileSaved,R4 as ProfileSchedule,m4 as ReminderCancelled,c4 as ReminderMode,l4 as ReminderMoved,s4 as ReminderSettings,D as Reminders,o4 as RemindersEmpty,i4 as RemindersOff,A4 as RemindersRead,$4 as ReplaceWorkoutForDate,z4 as ReplacedWorkoutForDate,M as Rest,K as RestDay,H4 as RestoreInBusyDay,j as Result,E4 as ResultNext,T4 as Saved,M4 as SavedEmpty,W4 as SavedRemoved,b as Schedule,_4 as ScheduleCapacityConflict,k as SchedulePicker,G as ShoulderTechnique,W as Squat,y as Technique,O as Timer,m as Today,U as TodayDone,d4 as TodayPartial,L4 as TripleMonthCompact,O4 as TripleToday,Q as VkInsets,q as WallPushUp,f as Welcome,X as Wide,N4 as WorkoutActionPriority,T0 as __namedExportsOrder,k0 as default};
