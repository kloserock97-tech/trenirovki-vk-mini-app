import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as k}from"./iframe-djkcV581.js";import{M as ls,r as _n,g as Rs,n as Ps,o as Ms,v as Bn,i as Rn,q as Fs,w as Xt,x as Re,y as cs,z as Pn,A as Ts,C as Ls,D as Mn,E as us,j as Fn,f as Jt,F as As,G as he,u as Tn,a as ce,m as Y,h as K,s as ae,B as O,c as Ln,I as Nt,H as ds}from"./Button-4n98i-dG.js";import{r as An,b as On,c as Wn,M as In,d as Vn,L as Hn,e as Yn,f as qn,g as Kn,S as Se,w as $t,h as Un,i as ue}from"./app-C_fiQWMx.js";import{p as $n}from"./Icon-D4xX3Bz9.js";import{W as zn,M as Xn,c as Jn,C as Gn,a as Qn}from"./Calendar-BLCfb2RP.js";import{d as Zn,C as ea,N as Os,E as ta,R as Ne,L as xe,D as Gt,b as sa,a as na,W as aa,S as ra,P as ia}from"./Cards-xVYyu2yB.js";import{g as _t,e as ms,P as oa,N as la,f as ca,T as ps,c as ua,b as da,d as ma,R as pa,F as ha}from"./Feedback-C9AmLO8J.js";import{g as fa,h as ya,i as zt,E as pe,C as Qt,S as ve,W as ga,a as xa,b as hs,c as Mt,O as ka,e as Ws,A as fs,D as ys}from"./Sheet-CvAzGaFq.js";import{A as te}from"./index-D1-Fosok.js";import{p as F,s as Ft,a as Tt,f as Sa,c as va}from"./data-D4pAwzC1.js";import{c as I,i as re,a as gs,g as Z,h as ts,f as Is,s as xs,p as wa,b as ja,j as ba,k as me,w as Lt,d as At,m as Ea,e as Da}from"./calendar-CHKKQR_y.js";import"./preload-helper-PPVm8Dsz.js";function Ca({children:t,...s}){const a=k.useContext(ls);s={...a,...s},s.transition=_n(s.transition,a.transition),s.isStatic=Rs(()=>s.isStatic);const r=k.useMemo(()=>s,[JSON.stringify(s.transition),s.transformPagePoint,s.reducedMotion,s.skipAnimations,s.isValidProp]);return e.jsx(ls.Provider,{value:r,children:t})}const Na=50,ks=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),Ss=()=>({time:0,x:ks(),y:ks()}),Ot={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},vs=new WeakMap;function _a(t,s){const a=t===document.scrollingElement,r=a&&document.body||t;let n=vs.get(r);n||vs.set(r,n=getComputedStyle(r));const{writingMode:i,flexDirection:o}=n,u=s==="x"!==/^[vs]/.test(i);return(u?n.direction==="rtl"!=(i==="sideways-lr"):i.endsWith("rl"))!==(!a&&n.display.includes("flex")&&(u!==(o[0]==="c")?o:n.flexWrap).endsWith("reverse"))}function Ba(t,s,a,r){const n=a[s],{length:i,position:o}=Ot[s],u=n.current,l=a.time,d=t[`scroll${o}`];n.current=_a(t,s)?-d||0:d,n.containerLength=t[`client${i}`],n.targetLength=t[`scroll${i}`],n.scrollLength=n.targetLength-n.containerLength,n.offset.length=0,n.offset[0]=0,n.offset[1]=n.scrollLength,n.progress=Ps(0,1,Ms(0,n.scrollLength,n.current));const S=r-l;n.velocity=S>Na?0:Bn(n.current-u,S)}function Ra(t,s,a){for(const r in Ot)Ba(t,r,s,a);s.time=a}const Zt={start:0,center:.5,end:1};function ws(t,s,a=0){let r=0;if(t in Zt&&(t=Zt[t]),typeof t=="string"){const n=parseFloat(t);t.endsWith("px")?r=n:t.endsWith("%")?t=n/100:t.endsWith("vw")?r=n/100*document.documentElement.clientWidth:t.endsWith("vh")?r=n/100*document.documentElement.clientHeight:t=n}return typeof t=="number"&&(r=s*t),a+r}const Pa=[0,0];function Ct(t,s,a,r){let n=Array.isArray(t)?t:Pa,i=0,o=0;return typeof t=="number"?n=[t,t]:typeof t=="string"&&(t=t.trim(),t.includes(" ")?n=t.split(" "):n=[t,Zt[t]?t:"0"]),i=ws(n[0],a,r),o=ws(n[1],s),i-o}const Vs={All:[[0,0],[1,1]]};function Ma(t,s){const a=t.length-1;if(a<1)return 0;const r=t[0]>t[a],n=u=>t[r?a-u:u];if(t[0]===t[1]&&s<n(0))return r?1:0;let i=0;for(;i<a-1&&s>=n(i+1);)i++;const o=(i+Ms(n(i),n(i+1),s))/a;return r?1-o:o}function Fa(t,{offset:s=Vs.All}){for(const a in Ot){const r=t[a];r.offset.length=0;for(let n=0;n<s.length;n++)r.offset[n]=Ct(s[n],r.containerLength,r.targetLength,r.targetOffset);r.progress=Ps(0,1,Ma(r.offset,r.current))}}function Ta(t,s){const a={x:0,y:0};let r=t;for(;r&&r!==s;)if(Rn(r))a.x+=r.offsetLeft,a.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const n=r.getBoundingClientRect();r=r.parentElement;const i=r.getBoundingClientRect();a.x+=n.left-i.left,a.y+=n.top-i.top}else if(r instanceof SVGGraphicsElement){const{x:n,y:i}=r.getBBox();a.x+=n,a.y+=i;let o=null,u=r.parentNode;for(;!o;)u.tagName==="svg"&&(o=u),u=r.parentNode;r=o}else break;return a}function La(t){return"getBBox"in t&&t.tagName!=="svg"?t.getBBox():{width:t.clientWidth,height:t.clientHeight}}function Aa(t,s,a,r={}){const{target:n}=r,i=n||r.offset;return{measure:o=>{if(i){a.time=o.time;for(const u in Ot){const l=u,{offset:d}=a[l];Object.assign(a[l],o[l]),a[l].offset=d}if(n&&n!==t){const u=Ta(n,t),l=La(n);a.x.targetOffset=u.x,a.y.targetOffset=u.y,a.x.targetLength=l.width,a.y.targetLength=l.height}Fa(a,r)}},notify:o=>s(i?a:o)}}const fe=new WeakMap,js=new WeakMap,Pe=new WeakMap,Me=new WeakMap,bs=t=>t===document.scrollingElement?window:t;function Hs(t,{container:s=document.scrollingElement,trackContentSize:a=!1,...r}={}){if(!s)return Fs;let n=Pe.get(s);n||(n=new Set,Pe.set(s,n));const i=Ss(),o=Aa(s,t,i,r);if(n.add(o),!fe.has(s)){const l=Ss(),d=()=>{Ra(s,l,Pn.timestamp);for(const m of n)m.measure(l);Re.preUpdate(S)},S=()=>{for(const m of n)m.notify(l)},h=()=>Re.read(d);fe.set(s,h);const y=bs(s);window.addEventListener("resize",h),s!==document.documentElement&&js.set(s,Xt(s,h)),y.addEventListener("scroll",h),h()}if(a&&!Me.has(s)){const l=fe.get(s),d={width:s.scrollWidth,height:s.scrollHeight},S=()=>{const y=s.scrollWidth,m=s.scrollHeight;(d.width!==y||d.height!==m)&&(l(),d.width=y,d.height=m)},h=Re.read(S,!0);Me.set(s,h)}const u=fe.get(s);return Re.read(u,!1,!0),()=>{cs(u);const l=Pe.get(s);if(!l||(l.delete(o),l.size))return;Pe.delete(s);const d=fe.get(s);fe.delete(s),d&&(bs(s).removeEventListener("scroll",d),js.get(s)?.(),window.removeEventListener("resize",d));const S=Me.get(s);S&&(cs(S),Me.delete(s))}}function Oa(t){return typeof window>"u"?!1:t?Ts():Ls()}const Es=new Map;function Wa({container:t,target:s,axis:a}){let r=Es.get(t);r||(r=new Map,Es.set(t,r));const n=s??"self";let i=r.get(n);return i||(i={},r.set(n,i)),i[a]||(i[a]=s?new ViewTimeline({subject:s,axis:a}):new ScrollTimeline({source:t,axis:a}))}const Ia=t=>{if(/v/u.test(t))return[];const s=Ct(t,0,0,0);return[Ct(t,0,1,0)-s,s-Ct(t,1,0,0),s]},Ds=([t,s,a])=>!a&&(s===0||s===1)&&`${s?"entry":"exit"}-crossing ${t*100}%`;function Ys(t=Vs.All){if(t.length!==2)return;const[s,a]=t.map(Ia),r=[Ds(s),Ds(a)],n=a[0]-s[0],i=s[1]-a[1];if(r[0]&&r[1]&&(n||i))return{points:r,a:n,b:i,cover:!s[0]&&n===1&&i===1}}function Va(t,s){const{target:a,container:r,axis:n}=s,i=a&&Ys(s.offset),o=Oa(a)&&(a?!!i:!s.offset),u=new Map,l=new Set;let d,S=!1;const h=(m,g)=>{const[f,v]=i.points;g.effect.updateTiming({direction:S?m==="normal"?"reverse":"alternate-reverse":m}),Object.assign(g,{rangeStart:S?v:f,rangeEnd:S?f:v}),g.play()},y=[t.attachTimeline({get timeline(){return o?Wa(s):void 0},onAttach:i&&(m=>{const g=m.effect.getTiming().direction;u.set(m,g),h(g,m)}),observe:m=>(m.pause(),l.add(m),d||(d=Hs(g=>{l.forEach(f=>{f.time=f.iterationDuration*g[n].progress})},s)),()=>l.delete(m))})];if(o&&i){const{a:m,b:g}=i,f=n==="y"?"clientHeight":"clientWidth",v=()=>{S!==(S=m*a[f]+g*r[f]<0)&&u.forEach(h)};v(),m*g<0&&y.push(Xt(v),Xt([a,r],v))}return()=>{y.forEach(m=>m()),d?.()}}function qs(t,{axis:s="y",source:a,container:r=document.scrollingElement,...n}={}){if(!r)return Fs;const i={axis:s,container:a||r,...n};if(typeof t=="function"){const o=Mn(t);return us(Hs(u=>o(u[s].progress,u),i))}return us(Va(t,i))}const Ha=()=>({scrollX:he(0),scrollY:he(0),scrollXProgress:he(0),scrollYProgress:he(0),scrollXLength:he(0),scrollYLength:he(0)}),ge=t=>t?!t.current:!1;function Cs(t,s,a,r){return{factory:n=>{let i;const o=()=>{if(ge(a)||ge(r)){Jt.read(o);return}i=qs(n,{...s,axis:t,container:a?.current||void 0,target:r?.current||void 0})};return Jt.read(o),()=>{As(o),i?.()}},times:[0,1],keyframes:[0,1],ease:n=>n,duration:1}}function Ya(t,s){return typeof window>"u"?!1:t?Ts()&&!!Ys(s):Ls()&&!s}function qa({container:t,target:s,...a}={}){const r=Rs(Ha);Ya(s,a.offset)&&(r.scrollXProgress.accelerate=Cs("x",a,t,s),r.scrollYProgress.accelerate=Cs("y",a,t,s));const n=k.useRef(null),i=k.useRef(!1),o=k.useCallback(()=>(n.current=qs((u,{x:l,y:d})=>{r.scrollX.set(l.current),r.scrollXProgress.set(l.progress),r.scrollXLength.set(l.scrollLength),r.scrollY.set(d.current),r.scrollYProgress.set(d.progress),r.scrollYLength.set(d.scrollLength)},{...a,container:t?.current||void 0,target:s?.current||void 0}),()=>{n.current?.()}),[t,s,JSON.stringify(a.offset)]);return Fn(()=>{if(i.current=!1,ge(t)||ge(s)){i.current=!0;return}else return o()},[o]),k.useEffect(()=>{if(!i.current)return;let u;const l=()=>{const d=ge(t),S=ge(s);!d&&!S&&(u=o())};return Jt.read(l),()=>{As(l),u?.()}},[o]),r}const Ka=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,Ua=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,Ns=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,$a=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,_s=84,za=76,Bt=150,Xa=1100,Ja=t=>Bt*(1-Math.exp(-t/(Bt*1.15)));function Ks({progress:t,phase:s}){const a=ya(),r=s==="refreshing",n=ce(t,l=>Math.max(.02,l)),i=ce(t,l=>l*200-90),o=ce(t,[0,.25,.6],[0,.5,1]),u=ce(t,[0,1],[.55,1]);return e.jsxs("div",{className:"wk-ptr",role:"status",children:[e.jsx(Y.span,{className:"wk-ptr__ring","data-phase":s,style:{opacity:r?1:o,scale:r?1:u},children:e.jsx(Y.span,{className:"wk-ptr__pop",initial:s==="armed"?{scale:1}:!1,animate:{scale:s==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:r?e.jsxs(Y.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:a?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):e.jsxs(Y.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:i},children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),e.jsx(Y.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:n}})]},"pull")},s==="armed"?"armed":"rest")}),e.jsx(te,{children:r&&e.jsx(Y.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function Us({onRefresh:t,className:s="",children:a}){const r=k.useRef(null),n=k.useRef(null),i=Tn(0),o=ce(i,[0,_s],[0,1],{clamp:!0}),[u,l]=k.useState("idle"),d=k.useRef({phase:"idle"}),S=k.useRef(t);return S.current=t,k.useEffect(()=>{const h=r.current,y={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let m=!0;const g=j=>{d.current.phase!==j&&(d.current.phase=j,l(j))},f=(j,L)=>{y.moved=!1,d.current.phase!=="refreshing"&&Object.assign(y,{active:!0,pulling:!1,x:j,startY:L,lastY:L,startedAtTop:h.scrollTop<=1})},v=(j,L,N)=>{if(!y.active)return;const P=j-y.x,A=L-y.startY,T=L-y.lastY;if(y.lastY=L,!y.pulling){if(Math.abs(P)>5&&Math.abs(P)>Math.abs(A)){y.active=!1;return}if(h.scrollTop>1){y.startedAtTop=!1;return}const ee=i.get();if(!N.cancelable||Math.abs(A)<4||ee<=.5&&(T<=0||A<0))return;i.stop(),y.position=-Bt*1.15*Math.log1p(-ee/Bt),y.pulling=!0,y.startedAtTop&&(y.position+=A-T)}N.cancelable&&N.preventDefault(),y.moved=!0;const U=Math.max(0,n.current.offsetHeight-h.clientHeight);y.position=Math.max(-U,y.position+T),h.scrollTop=Math.max(0,-y.position);const X=Ja(Math.max(0,y.position));i.set(X),X>=_s?(d.current.phase!=="armed"&&K.press(),g("armed")):g(X>0?"pulling":"idle")},p=async(j=!1)=>{if(y.active&&(y.active=!1,!!y.pulling)){if(y.pulling=!1,j||d.current.phase!=="armed"){g("idle"),i.get()>0&&zt(i,0,ae);return}g("refreshing"),zt(i,za,ae),await Promise.allSettled([Promise.resolve().then(()=>S.current?.()),new Promise(L=>setTimeout(L,Xa))]),m&&(g("idle"),zt(i,0,{...ae,delay:.05}))}},x=()=>p(!0),E=()=>p(),w=j=>{j.touches.length===1?f(j.touches[0].clientX,j.touches[0].clientY):x()},C=j=>{j.touches.length===1&&v(j.touches[0].clientX,j.touches[0].clientY,j)},W=j=>{j.pointerType==="mouse"&&j.button===0&&f(j.clientX,j.clientY)},V=j=>{j.pointerType==="mouse"&&v(j.clientX,j.clientY,j)},D=j=>{j.pointerType==="mouse"&&p()},M=j=>{y.moved&&j.detail!==0&&(j.stopPropagation(),j.preventDefault(),y.moved=!1)};return h.addEventListener("touchstart",w,{passive:!0}),h.addEventListener("touchmove",C,{passive:!1}),h.addEventListener("touchend",E),h.addEventListener("touchcancel",x),h.addEventListener("pointerdown",W),window.addEventListener("pointermove",V),window.addEventListener("pointerup",D),window.addEventListener("blur",x),window.addEventListener("pointercancel",x),h.addEventListener("click",M,!0),()=>{m=!1,i.stop(),window.removeEventListener("blur",x),window.removeEventListener("pointercancel",x),h.removeEventListener("touchstart",w),h.removeEventListener("touchmove",C),h.removeEventListener("touchend",E),h.removeEventListener("touchcancel",x),h.removeEventListener("pointerdown",W),window.removeEventListener("pointermove",V),window.removeEventListener("pointerup",D),h.removeEventListener("click",M,!0)}},[i]),fa(r,n),e.jsxs("div",{ref:r,className:"wk-ptr-scroll "+s,"data-phase":u,children:[e.jsx(Ks,{progress:o,phase:u}),e.jsx(Y.div,{ref:n,className:"wk-ptr-content",style:{y:i},children:a})]})}Ks.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};Us.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function $s(t){const s=F[t.key];if(!s||t.completed.length>=s.moves.length)return null;const a=Ft(s)[t.step],r=a?.move.seconds,n=t.phase==="work"&&r&&(a.sideIndex>0||t.left!=null&&t.left<r)&&!t.completed.includes(a.move.id);return!t.completed.length&&!n?null:{step:t.step,phase:t.phase,left:t.left,reps:t.reps,elapsed:t.elapsed,completed:t.completed}}function ke(t){const s=F[t?.key];if(!s||t.completed>=t.total||!t.checkpoint&&t.completed<=0)return null;const a=t.checkpoint,r=a?.completed??s.moves.slice(0,t.completed).map(u=>u.id),n=Ft(s),i=n.findIndex(u=>!r.includes(u.move.id));if(i<0)return null;const o=a?.phase==="work"&&n[a.step]?.move.id===n[i].move.id;return{step:o?a.step:i,left:o?a.left:null,reps:o?a.reps:null,elapsed:a?.elapsed??0,completed:r}}function ss(t,s,a){return t.findIndex((r,n)=>n>a&&!s.includes(r.move.id))}const es="wk-state-v1",ye={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],fresh:!1,welcomed:!1},de=20,zs=["body-20","balance-15","body-10","balance-10"].map(t=>F[t]),Ga={"body-20":Ua,"body-10":$a,"balance-15":Ns,"balance-10":Ns},Qa={profile:qn,limits:Yn,"edit-limit":Hn,measurements:Vn,"edit-measurements":In,reminders:Wn,"reminder-settings":On};function Za(t,s){const[a,r]=k.useState(()=>{if(t)return{...ye,...t};if(!s)return ye;try{const n=JSON.parse(localStorage.getItem(es));return n?{...ye,welcomed:!0,...n}:ye}catch{return ye}});return k.useEffect(()=>{if(s)try{localStorage.setItem(es,JSON.stringify(a))}catch{}},[a,s]),[a,r]}function Bs(t){const s=t.dose.match(/^(\d+)\s*×\s*(\d+)/);if(s)return{value:Number(s[2]),label:t.label??(s[1]==="1"?"Один подход":s[1]+" подхода")+" · в своём темпе"};const a=t.dose.match(/^(\d+)\s*раз/);return{value:a?Number(a[1]):0,label:t.label??"В своём темпе"}}const Xs=t=>t.length?t.slice().sort().map(s=>Lt[s]).join(", "):"Дни не выбраны",Js=t=>{const s=t.slice().sort().map(a=>At[a]);return s.length>1?s.slice(0,-1).join(", ")+" и "+s.at(-1):s[0]??""},Q=t=>t.getDate()+" "+Ea[t.getMonth()],ie=t=>Lt[me(t)]+", "+Q(t),er=t=>t[0].toUpperCase()+t.slice(1),tr=t=>t+" "+Tt(t,"тренировка","тренировки","тренировок")+" в неделю";function sr(t,s){const a=Math.round((I(re(t))-I(re(s)))/864e5);return a===0?"Сегодня":a===1?"Завтра":a===-1?"Вчера":null}const ns=(t,s)=>{const a=sr(t,s);return a?a+" · "+Da[me(t)]+", "+Q(t):ie(t)},Rt=(t,s)=>Math.round((xs(t)-xs(s))/(7*864e5));function Gs({today:t,initialState:s,initialScreen:a="home",initialSheet:r=null,initialRun:n,initialSelected:i=null,persist:o=!0,wide:u=!1,insets:l,mediaState:d,initialView:S=null,showWelcome:h=!1}){const[y,m]=k.useState(()=>new Date);k.useEffect(()=>{if(t)return;const c=()=>m(R=>{const H=new Date;return re(H)===re(R)?R:H}),b=setInterval(c,6e4);return document.addEventListener("visibilitychange",c),()=>{clearInterval(b),document.removeEventListener("visibilitychange",c)}},[t]);const g=k.useMemo(()=>t?typeof t=="string"?I(t):t:y,[t,y]),f=re(g),v=o&&!s,[p,x]=Za(s,v),E=k.useCallback(async()=>{if(v)try{const c=JSON.parse(localStorage.getItem(es));c&&x({...ye,...c})}catch{}m(new Date)},[v,x]),[w,C]=k.useState(()=>a==="welcome"||h&&!p.welcomed?["welcome"]:a==="home"||a==="month"?["home"]:["home",a]),[W,V]=k.useState(0),D=w.at(-1),M=Qa[D],[j,L]=k.useState(a==="month"),[N,P]=k.useState(r),[A,T]=k.useState(null),[U,X]=k.useState(()=>i??(a==="month"?f:null)),[ee,q]=k.useState(()=>i?Rt(I(i),g):0),[ne,we]=k.useState(0),[Wt,je]=k.useState(0),[It,G]=k.useState(0),[Vt,_]=k.useState(null),[$,le]=k.useState(null);k.useEffect(()=>{if(!$)return;const c=setTimeout(()=>le(null),5e3);return()=>clearTimeout(c)},[$]);const[tn,sn]=k.useState(null),[nn,Ht]=k.useState(S),[_e,Yt]=k.useState(()=>n?{step:0,phase:"work",elapsed:0,completed:[],paused:!1,loading:!1,...n}:null),an=k.useRef(null),rn=k.useRef(null),qt=k.useCallback(c=>{V(1),C(b=>[...b,c])},[]),on=k.useCallback(()=>{V(-1),C(c=>c.length>1?c.slice(0,-1):c)},[]),ln=k.useCallback(()=>{V(-1),C(["home"])},[]),be=k.useCallback((c,b)=>T({id:Date.now(),text:c,action:b}),[]);k.useEffect(()=>{if(!A)return;const c=setTimeout(()=>T(null),A.action?4200:2600);return()=>clearTimeout(c)},[A]);const cn=c=>X(c===f?null:c),Kt=F[p.focus+"-"+p.minutes]??F["body-20"],un=gs(p,g,ee),Ut=gs(p,g,0),dn=Z(p,g),mn=ts(p,g,g),pn=Array.from({length:13},(c,b)=>Is(g,b+1)).filter(c=>Z(p,c)).slice(0,2),hn=Ut.filter(c=>c.plan||c.status!=="rest").length,fn=Ut.filter(c=>c.status==="done").length,is={};for(const c of["top","bottom"])Number.isFinite(l?.[c])&&(is["--wk-safe-"+c]=l[c]+"px");function yn(c,b){Ht({key:c,day:b}),P(null),L(!1),qt("complex")}function os(c=Kt.key,b=f,R=null){const H=b&&b<=f?b:f;Yt({key:c,step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],day:H,paused:!1,loading:!0,...R}),x(Ee=>({...Ee,fresh:!1})),P(null),L(!1),qt("player")}function gn(c){const b=ke(c);b&&os(c.key,c.day,b)}function xn(c,b){Ht({key:c,day:b}),V(-1),C(R=>R.at(-2)==="complex"?R.slice(0,-1):[...R.slice(0,-1),"complex"])}function kn(c){const b=F[c.key];x(R=>({...R,fresh:!1,history:[{day:c.day,key:c.key,completed:c.completed.length,total:b.moves.length,checkpoint:$s(c)},...R.history.filter(H=>H.day!==c.day)]})),Yt({...c,finished:!0,paused:!0}),P(null),V(1),C(["home","result"])}function Sn(){le(null),U||X(f),G(0),je(U?(I(U).getFullYear()-g.getFullYear())*12+I(U).getMonth()-g.getMonth():0),L(!0)}function vn(){L(!1),_(null),le(null);const c=U===f?null:U;X(c);const b=c?Rt(I(c),g):0;we(Math.sign(b-ee)),q(b)}function wn(c,b=null){const R=I(c);V(0),C(["home"]),X(c),le(b?{day:c,from:b.from}:null),G(0),je((R.getFullYear()-g.getFullYear())*12+R.getMonth()-g.getMonth()),L(!0)}function jn(c){const b=p;x(R=>{const H=R.oneOff[c]?{...R,oneOff:Object.fromEntries(Object.entries(R.oneOff).filter(([Ee])=>Ee!==c))}:{...R,cancelled:[...R.cancelled,c]};return $t(H,"cancelled",c,null,f)}),P(null),K.warning(),be("Занятие "+Q(I(c))+" отменено",{label:"Вернуть",run:()=>x(b)})}function bn(c,b){const R=p;x(H=>{if(H.oneOff[c]){const Be={...H.oneOff,[b]:H.oneOff[c]};return delete Be[c],$t({...H,oneOff:Be},"moved",c,b,f)}const Ee=Object.entries(H.moved).find(([,Be])=>Be===c)?.[0]??c;return $t({...H,moved:{...H.moved,[Ee]:b}},"moved",c,b,f)}),K.success(),be("Перенесли на "+ie(I(b)).toLowerCase(),{label:"Вернуть",run:()=>x(R)})}function En(c){x(b=>({...b,oneOff:{...b.oneOff,[c]:Kt.key},cancelled:b.cancelled.filter(R=>R!==c)})),K.success(),be("Занятие добавлено на "+Q(I(c)))}function Dn(c){const b=p.saved.includes(c);x(R=>({...R,saved:b?R.saved.filter(H=>H!==c):[...R.saved,c]})),be(b?"Убрали из сохранённых":"Сохранили — комплекс будет в подборках")}const Cn=An(p,g);function Nn(c){x(b=>b.readReminders.includes(c)?b:{...b,readReminders:[...b.readReminders.slice(-59),c]})}const z={state:p,setState:x,today:g,todayKey:f,plan:Kt,week:un,thisWeek:Ut,todayPlan:dn,todayStatus:mn,upcoming:pn,weekPlanned:hn,weekDone:fn,go:qt,back:on,home:ln,sheet:N,setSheet:P,notify:be,selected:U,setSelected:cn,weekOffset:ee,setWeekOffset:q,weekDir:ne,setWeekDir:we,monthOffset:Wt,setMonthOffset:je,monthDir:It,setMonthDir:G,moving:Vt,setMoving:_,target:tn,setTarget:sn,view:nn,setView:Ht,run:_e,setRun:Yt,startRun:os,resumeRun:gn,finishRun:kn,openComplex:yn,returnToComplex:xn,openMonth:Sn,closeMonth:vn,cancelSession:jn,moveSession:bn,addOneOff:En,toggleSaved:Dn,mediaState:d,screen:D,expanded:j,draft:an,pickerDraft:rn,dir:W,refresh:E,reminders:Cn,readReminder:Nn,showCalendarDay:wn,movedHint:$,setMovedHint:le};return e.jsx(Ca,{reducedMotion:"user",children:e.jsx("div",{className:"wk-root wk-app","data-wide":u||void 0,style:is,children:e.jsxs("div",{className:"wk-app__frame",children:[e.jsxs(te,{initial:!1,custom:W,children:[D==="home"&&e.jsx(ir,{app:z},"home"),D==="welcome"&&e.jsx(nr,{app:z},"welcome"),D==="schedule-picker"&&e.jsx(xr,{app:z},"schedule-picker"),D==="complex"&&e.jsx(dr,{app:z},"complex"),D==="player"&&_e&&e.jsx(mr,{app:z},"player"),D==="result"&&_e&&e.jsx(fr,{app:z},"result"),M&&e.jsx(M,{app:z},D)]}),e.jsx(te,{children:j&&D==="home"&&e.jsx(ur,{app:z},"month")}),e.jsxs(te,{children:[N==="schedule"&&e.jsx(yr,{app:z},"schedule"),N==="reminder-mode"&&e.jsx(Kn,{app:z},"reminder-mode"),N==="pick"&&e.jsx(gr,{app:z},"pick"),N==="manage"&&e.jsx(kr,{app:z},"manage"),N==="move"&&e.jsx(Sr,{app:z},"move"),N==="pause"&&_e&&e.jsx(vr,{app:z},"pause"),N?.startsWith?.("technique:")&&e.jsx(wr,{app:z,id:N.split(":")[1]},N)]}),e.jsx(te,{children:A&&e.jsx(ar,{toast:A,onClose:()=>T(null)},A.id)})]})})})}function nr({app:t}){const s=()=>{t.setState(a=>({...a,welcomed:!0})),t.go("home")};return e.jsxs(Se,{app:t,className:"wk-screen--welcome",children:[e.jsxs(pe,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[e.jsxs("div",{className:"wk-welcome__intro",children:[e.jsx("h1",{children:"Тренировки дома"}),e.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),e.jsxs("ul",{className:"wk-welcome__benefits",children:[e.jsx("li",{children:"10–20 минут"}),e.jsx("li",{children:"Без инвентаря"}),e.jsx("li",{children:"Дома"})]})]}),e.jsx("img",{className:"wk-welcome__image",src:Ka,alt:""})]}),e.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:e.jsx(O,{block:!0,onClick:s,children:"К тренировкам"})})]})}function ar({toast:t,onClose:s}){return e.jsxs(Y.div,{className:"wk-toast",role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:ae,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(a,r)=>{(r.offset.y>30||r.velocity.y>300)&&s()},children:[e.jsx("span",{children:t.text}),t.action&&e.jsx("button",{type:"button",onClick:()=>{K.tap(),t.action.run(),s()},children:t.action.label})]})}function rr({app:t}){return e.jsxs("div",{className:"wk-topbar",children:[e.jsxs("span",{className:"wk-topbar__side",children:[e.jsx(Nt,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>t.go("profile")}),e.jsx(Nt,{icon:"profile-bell",label:"Напоминания",variant:"plain",onClick:()=>t.go("reminders"),"data-unread":t.reminders.some(s=>s.unread)||void 0})]}),e.jsx("h1",{children:"Тренировки"}),e.jsx("span",{className:"wk-topbar__side"})]})}function ir({app:t}){const{state:s,today:a,todayKey:r,week:n,weekOffset:i,setWeekOffset:o,weekDir:u,setWeekDir:l,selected:d,setSelected:S,openMonth:h}=t,y=!!s.schedule?.days?.length,m=d??r,g=!!d||i!==0;return e.jsxs(Se,{app:t,className:"wk-screen--home",children:[e.jsxs("div",{className:"wk-home__head",children:[e.jsx(rr,{app:t}),e.jsx(zn,{period:wa(n.map(f=>f.date)),days:n,selected:m,direction:u,expanded:t.expanded,onSelect:f=>S(f.key),onExpand:h,onPage:f=>{l(f),o(v=>v+f)},showToday:g,onToday:()=>{l(-Math.sign(i)),o(0),S(r)}})]}),e.jsx(Us,{className:"wk-home__scroll",onRefresh:t.refresh,children:e.jsx("div",{className:"wk-screen__content",children:e.jsx(te,{mode:"popLayout",initial:!1,children:e.jsx(Y.div,{className:"wk-home__day",initial:{opacity:0,x:u>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:ae,children:m!==r?e.jsx(cr,{app:t,date:I(m),hasPlan:y}):y?e.jsx(lr,{app:t}):e.jsx(or,{app:t})},m===r?"today":m)})})})]})}function or({app:t}){const{go:s,setSheet:a,setView:r,plan:n,state:i,todayKey:o,resumeRun:u}=t,l=i.history.find(d=>d.day===o);return e.jsxs(e.Fragment,{children:[ke(l)&&e.jsxs("div",{className:"wk-session-progress",children:[e.jsxs("div",{className:"wk-card wk-done-today",children:[e.jsx("span",{className:"wk-status-icon","data-status":"partial",children:"–"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Выполнено частично"}),e.jsx("span",{className:"wk-caption",children:F[l.key].title})]})]}),e.jsx(Ne,{onResume:()=>u(l)})]}),e.jsx(ia,{image:va.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>a("schedule"),onOneOff:()=>{r({key:n.key,day:null}),s("complex")}}),e.jsxs("div",{className:"wk-card wk-group",children:[e.jsx(xe,{icon:"list",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>a("pick")}),e.jsx(xe,{icon:"profile-bell",title:"Напоминания",caption:ue(i).label,onClick:()=>s("reminders")})]})]})}function Qs({app:t}){const{state:s,upcoming:a,setSelected:r,setWeekDir:n,setWeekOffset:i,weekOffset:o,today:u}=t;if(!a.length)return null;const l=a[0];return e.jsxs("section",{className:"wk-section",children:[e.jsx("div",{className:"wk-section__head",children:e.jsx("h2",{children:"Ближайшее занятие"})}),e.jsx("div",{className:"wk-card wk-group",children:e.jsx(xe,{icon:"calendar",title:er(At[me(l)])+", "+Q(l),caption:F[Z(s,l)].title+" · "+F[Z(s,l)].minutes+" мин",onClick:()=>{const d=Rt(l,u);n(Math.sign(d-o)||1),i(d),r(re(l))}})})]})}function lr({app:t}){const{state:s,today:a,todayKey:r,todayPlan:n,todayStatus:i,upcoming:o,weekPlanned:u,weekDone:l,setSheet:d,setTarget:S,startRun:h,openComplex:y,go:m,resumeRun:g}=t,f=n&&F[n],v=s.history.find(p=>p.day===r);if(s.fresh){const p=n?a:o[0],x=p&&F[Z(s,p)];return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-session-progress",children:[e.jsx(na,{days:s.schedule.days,perWeek:tr(s.schedule.days.length),onEdit:()=>d("schedule"),session:x&&{image:x.thumb,overline:ns(p,a),title:x.title,caption:x.meta},onOpen:x?()=>y(x.key,re(p)):void 0,reminder:ue(s).id==="off"?"Напоминания выключены":ue(s).label,onStart:n&&i==="planned"?()=>h(n):void 0}),ke(v)&&e.jsx(Ne,{onResume:()=>g(v)})]}),s.limits!==""&&e.jsx(Os,{title:s.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:s.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>m("limits"),children:s.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."})]})}return e.jsxs(e.Fragment,{children:[e.jsx(aa,{done:l,total:u||1,kind:f?.focus,caption:f&&i==="planned"?(l?"Следующее":"Первое")+` — сегодня, ${f.minutes} минут`:o[0]?"Следующее — "+ie(o[0]).toLowerCase():"На этой неделе всё"}),e.jsxs("section",{className:"wk-section",children:[e.jsxs("div",{className:"wk-section__head",children:[e.jsx("h2",{children:"Сегодня"}),e.jsx("button",{type:"button",className:"wk-link",onClick:()=>d("schedule"),children:"Изменить план"})]}),f&&i==="planned"&&e.jsx(ra,{image:f.cover,title:f.title,caption:f.meta,onOpen:()=>y(f.key,r),onMore:()=>{S(r),d("manage")}}),(i==="done"||i==="partial")&&e.jsxs("div",{className:"wk-session-progress",children:[e.jsxs("div",{className:"wk-card wk-done-today",children:[e.jsx("span",{className:"wk-status-icon","data-status":i,children:e.jsx("span",{children:i==="done"?"✓":"–"})}),e.jsxs("div",{children:[e.jsx("strong",{children:i==="done"?"Тренировка выполнена":"Выполнено частично"}),e.jsx("span",{className:"wk-caption",children:i==="partial"?v.completed+" из "+v.total+" упражнений":"Следующее — "+(o[0]?ie(o[0]).toLowerCase():"по плану")})]})]}),ke(v)&&e.jsx(Ne,{onResume:()=>g(v)})]}),i==="rest"&&e.jsx(Gt,{title:"Сегодня без тренировки",tag:Q(a)+" · день отдыха",caption:"Обычные дни занятий · "+Js(s.schedule.days),children:e.jsx(O,{variant:"secondary",block:!0,onClick:()=>t.addOneOff(r),children:"Добавить занятие"})})]}),e.jsx(Qs,{app:t}),e.jsxs("div",{className:"wk-card wk-group",children:[e.jsx(xe,{icon:"list",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>d("pick")}),e.jsx(xe,{icon:"calendar",title:"Расписание",caption:Xs(s.schedule.days)+" · "+F[s.schedule.key].title,onClick:()=>d("schedule")})]})]})}function cr({app:t,date:s,hasPlan:a}){const{state:r,today:n,todayKey:i,todayPlan:o,todayStatus:u,setSheet:l,setTarget:d,setSelected:S,startRun:h,resumeRun:y,openComplex:m,addOneOff:g}=t,f=re(s),v=ts(r,s,n),p=r.history.find(W=>W.day===f),x=F[p?.key??Z(r,s)],E=f<i,w=o&&u==="planned"&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{className:"wk-divider"}),e.jsx(xe,{icon:"calendar",title:"Тренировка сегодня",caption:F[o].title+" · "+F[o].minutes+" мин",onClick:()=>S(i)})]});let C;if(v==="rest")C=e.jsxs(Gt,{title:Q(s),onEdit:()=>l("schedule"),tag:Q(s)+" · без тренировки",caption:a?"Обычные дни занятий · "+Js(r.schedule.days):"Расписание ещё не составлено",children:[!E&&e.jsx(O,{variant:"secondary",block:!0,onClick:()=>g(f),children:"Добавить занятие"}),w]});else{const W=v==="planned"?At[me(s)]+" · по плану":v==="done"?"Выполнено · "+p.completed+" из "+p.total:v==="partial"?"Частично · "+p.completed+" из "+p.total:"Пропущено";C=e.jsxs(Gt,{title:Q(s),onEdit:()=>l("schedule"),tag:W,children:[x&&e.jsx(sa,{image:x.thumb,overline:ns(s,n),title:x.title,caption:x.meta,onClick:()=>m(x.key,f)}),v==="planned"&&e.jsxs("div",{className:"wk-pair",children:[e.jsx(O,{variant:"secondary",onClick:()=>{d(f),l("move")},children:"Перенести"}),e.jsx(O,{variant:"secondary",onClick:()=>t.cancelSession(f),children:"Отменить"})]}),v==="missed"&&e.jsxs("div",{className:"wk-pair",children:[e.jsx(O,{variant:"secondary",onClick:()=>{d(f),l("move")},children:"Перенести"}),e.jsx(O,{onClick:()=>h(x.key,f),children:"Сделать сейчас"})]}),(v==="done"||v==="partial")&&x&&e.jsx(O,{variant:"secondary",block:!0,onClick:()=>m(x.key,f),children:"Открыть комплекс"}),w]})}return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-session-progress",children:[C,ke(p)&&e.jsx(Ne,{onResume:()=>y(p)})]}),a&&e.jsx(Qs,{app:t})]})}function ur({app:t}){const{state:s,setState:a,today:r,todayKey:n,plan:i,setSheet:o,notify:u,selected:l,setSelected:d,monthOffset:S,setMonthOffset:h,monthDir:y,setMonthDir:m,moving:g,setMoving:f,startRun:v,resumeRun:p,openComplex:x,closeMonth:E,setTarget:w,moveSession:C,addOneOff:W,movedHint:V,setMovedHint:D}=t,M=l??n,j=new Date(r.getFullYear(),r.getMonth()+S,1),L=ja(s,r,j.getFullYear(),j.getMonth()),N=I(M),P=ts(s,N,r),A=s.history.find(q=>q.day===M),T=F[A?.key??Z(s,N)],U=P==="rest"?"free":P,X=q=>{D(null),m(q),h(ne=>ne+q)};function ee(q){if(D(null),g){if(Z(s,q.date)||q.key<n){K.warning(),u("На этот день перенести нельзя");return}C(g,q.key),f(null),d(q.key);return}d(q.key)}return e.jsxs(Y.div,{className:"wk-month-layer",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[e.jsx("div",{className:"wk-month-layer__backdrop",onClick:E,"aria-hidden":"true"}),e.jsxs(Y.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:ae,children:[e.jsx(Nt,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:E}),e.jsx(O,{size:"medium",variant:"secondary",className:"wk-on-surface",onClick:()=>{D(null),m(-Math.sign(S)),h(0),d(n)},children:"Сегодня"})]}),e.jsx(te,{children:g&&e.jsxs(Xn,{onCancel:()=>f(null),children:["Выберите новый день для занятия ",Q(I(g))]},"banner")}),e.jsxs(Y.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:ae,children:[e.jsx(Jn,{title:ba[j.getMonth()]+" "+j.getFullYear(),weeks:L,selected:M,onSelect:ee,direction:y,attention:V&&{day:V.day,text:"Перенесли с "+Q(I(V.from))+" на "+Q(I(V.day))},onPrev:S>-6?()=>X(-1):void 0,onNext:S<12?()=>X(1):void 0}),e.jsx(Y.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(q,ne)=>{(ne.offset.y<-50||ne.velocity.y<-400)&&(K.tap(),E())},children:e.jsx(Gn,{expanded:!0,onClick:E})})]}),e.jsx(pe,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:e.jsx(te,{mode:"wait",children:!g&&e.jsx(Qn,{dayKey:M,variant:U,dateLabel:ie(N)+(M===n?" · сегодня":""),title:T?T.title:"Свободный день",caption:T?(P==="missed"?"Пропущено · ":P==="done"?"Выполнено · ":P==="partial"?"Частично · ":"")+T.meta:"Можно добавить разовое занятие",image:T?.cover,onOpen:T?()=>x(T.key,M):void 0,onStart:M===n||P==="missed"?()=>v(T?.key??i.key,M):void 0,onResume:ke(A)?()=>p(A):void 0,onMove:()=>{w(M),o("move")},onCancel:()=>t.cancelSession(M),onAdd:M>=n?()=>W(M):void 0},"dock")})})]})}function dr({app:t}){const{state:s,today:a,plan:r,back:n,setSheet:i,startRun:o,view:u,toggleSaved:l,notify:d,go:S}=t,h=F[u?.key]??r,y=u?.day?I(u.day):null,m=k.useRef(null),{scrollY:g}=qa({container:m}),f=ce(g,[0,300],[0,90]),v=ce(g,[-120,0,300],[1.15,1,1.04]),p=async()=>{try{if(ds.isEmbedded()){await ds.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:h.title,url:location.href});return}}catch{}d("Поделиться можно из приложения ВКонтакте")};return e.jsxs(Se,{app:t,className:"wk-screen--complex",onBack:n,children:[e.jsxs(pe,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:m,children:[e.jsx(ea,{image:h.cover,title:h.title,onBack:n,onShare:p,liked:s.saved.includes(h.key),onLike:()=>l(h.key),overline:y?ns(y,a):"Разовое занятие",imageStyle:{y:f,scale:v},tags:[{icon:"clock",label:h.minutes+" мин"},{label:h.moves.length+" "+Tt(h.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),e.jsxs("section",{className:"wk-complex__sheet",children:[s.limits&&e.jsx(Os,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>S("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),e.jsxs("div",{className:"wk-complex__head",children:[e.jsx("h2",{children:"Упражнения"}),e.jsxs("span",{className:"wk-caption",children:[h.moves.length," · ",h.minutes," мин"]})]}),h.moves.map((x,E)=>e.jsx(ta,{index:E,image:x.poster,title:x.name,dose:x.dose+" · ~"+x.estimate+" мин",onClick:()=>i("technique:"+x.id)},x.id))]})]}),e.jsx("div",{className:"wk-sticky-cta",children:e.jsx(O,{block:!0,onClick:()=>o(h.key,u?.day??void 0),children:"Начать тренировку"})})]})}function mr({app:t}){const{run:s,setRun:a,finishRun:r,setSheet:n,sheet:i,mediaState:o,plan:u,returnToComplex:l}=t,[d,S]=k.useState(o),[h,y]=k.useState(null),m=F[s.key]??u,g=k.useMemo(()=>Ft(m),[m]),f=g[Math.min(s.step,g.length-1)],v=ss(g,s.completed,s.step),p=g[v],{move:x}=f,E=s.phase==="rest",w=E?p??f:f,C=!!w.move.seconds,W=s.reps??Bs(x).value,V=s.left??(E?de:x.seconds??0),D=d??(s.loading?"loading":h===w.move.poster?"error":"ready"),M=s.paused||!!i||D!=="ready",j=()=>{S(void 0),y(null),a(_=>({..._,loading:!0}))},L=()=>l(m.key,s.day),N=k.useRef(!1);k.useEffect(()=>{if(!s.loading)return;const _=setTimeout(()=>a($=>({...$,loading:!1})),600);return()=>clearTimeout(_)},[s.loading,a]),k.useEffect(()=>{if(M||s.finished)return;const _=setTimeout(()=>a($=>pr($,g)),1e3);return()=>clearTimeout(_)},[s,M,g,a]),k.useEffect(()=>{s.done&&!s.finished&&r({...s,done:void 0})},[s,r]);const P=_=>{K.select(),a($=>hr($,g,_))},A=()=>{K.success(),a(_=>Pt(_,g,!0))},T=()=>a(_=>Pt(_,g,!1)),U=()=>{K.tap(),a(_=>({..._,phase:"work",step:v,left:null,reps:null}))},X=_=>_.reduce(($,le)=>$+le.estimate,0),ee=X(m.moves.slice(f.index+(E?1:0)))/X(m.moves),q=Math.max(1,Math.round(Math.min(m.minutes-s.elapsed/60,m.minutes*ee))),ne=!p||p.move.id===x.id&&f.index===m.moves.length-1,we=m.moves.length+" "+Tt(m.moves.length,"упражнение","упражнения","упражнений")+" · "+m.minutes+" мин",Wt=_t(s.elapsed)+" · "+(ne&&!E?"почти готово":"осталось ~"+q+" мин"),je=E?p?.index??f.index:f.index,It=E?0:C?(f.sideIndex+1-V/x.seconds)/f.sides:s.completed.includes(x.id)?1:.35,G=p,Vt=G&&G.move.id===w.move.id?"Затем":"Далее";return e.jsxs(Se,{app:t,className:"wk-screen--player"+(D==="ready"?"":" wk-screen--player-unavailable"),children:[D==="ready"&&e.jsx("div",{className:"wk-player__artwork",children:e.jsx(ms,{image:w.move.poster,playing:!M,alt:w.move.name,onError:()=>y(w.move.poster)})}),e.jsx(oa,{title:D!=="ready"?m.title:E?"Отдых":`Упражнение ${f.index+1} из ${m.moves.length}`,subtitle:D!=="ready"?we:Wt,total:m.moves.length,current:je,value:It,onClose:D==="ready"?()=>n("pause"):L,onMore:D==="ready"?()=>n("pause"):void 0,closeLabel:D!=="ready"?"Закрыть":void 0}),e.jsxs(pe,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":D==="loading"||void 0,children:[e.jsxs(Y.div,{className:"wk-player__stage",drag:D==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{N.current=!0},onDragEnd:(_,$)=>{setTimeout(()=>{N.current=!1},80),Ln($.offset.x,$.velocity.x,70,500)&&($.offset.x<0?E?U():p?P(v):T():(s.step>0||E)&&P(E?s.step:s.step-1))},onTap:()=>{N.current||D!=="ready"||(K.tap(),n("pause"))},children:[D!=="ready"&&e.jsx(ms,{state:D}),E&&e.jsxs(Y.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",w.index+1," из ",m.moves.length]}),G&&!E&&D==="ready"&&e.jsx(la,{label:Vt,image:G.move.poster,title:G.move.id===w.move.id?G.side:G.move.name,dose:G.move.dose})]}),D==="loading"?e.jsx(ca,{}):D==="error"?e.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[e.jsx("h2",{className:"wk-player__name",children:m.title}),e.jsx("p",{className:"wk-secondary-sm",children:we})]}):e.jsx("section",{className:"wk-player__sheet",children:e.jsx(te,{mode:"wait",initial:!1,children:e.jsx(Y.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:E?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",w.move.dose]}),e.jsx("h2",{className:"wk-player__name",children:w.move.name}),e.jsxs("div",{className:"wk-player__timer",children:[e.jsx(ps,{seconds:V,total:s.restTotal??de,caption:"отдых"}),e.jsxs("div",{className:"wk-player__aside",children:[e.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",w.move.prep?" "+w.move.prep:""]}),e.jsx(O,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>a(_=>({..._,left:(_.left??de)+10,restTotal:(_.restTotal??de)+10})),children:"10 сек"})]})]})]}):e.jsxs(e.Fragment,{children:[f.side&&e.jsx("span",{className:"wk-caption",children:f.side}),e.jsx("h2",{className:"wk-player__name",children:x.name}),C?e.jsxs("div",{className:"wk-player__timer",children:[e.jsx(ps,{seconds:V,total:x.seconds,caption:"из "+_t(x.seconds).replace(/^0/,"")}),e.jsxs("div",{className:"wk-player__aside",children:[e.jsx("p",{className:"wk-secondary-sm",children:x.tip}),e.jsx(O,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>a(_=>({..._,left:(_.left??x.seconds)+10})),children:"10 сек"})]})]}):e.jsxs(e.Fragment,{children:[e.jsx(ua,{onClick:()=>n("technique:"+x.id),children:x.tip}),e.jsx(da,{value:W,unit:"раз",label:Bs(x).label,onMinus:W>1?()=>a(_=>({..._,reps:W-1})):void 0,onPlus:()=>a(_=>({..._,reps:W+1}))})]})]})},s.step+s.phase)})})]}),D==="error"&&e.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[e.jsx(O,{block:!0,onClick:j,children:"Повторить"}),e.jsx(O,{block:!0,variant:"secondary",onClick:L,children:"Вернуться к комплексу"})]}),D==="ready"&&e.jsx("div",{className:"wk-player__footer",children:e.jsx(ma,{action:E?"Начать сейчас":C?s.paused?"Продолжить":"Пауза":ne&&!p?"Завершить":"Готово",variant:!E&&C&&!s.paused?"dark":"primary",onAction:E?U:C?()=>a(_=>({..._,paused:!_.paused})):A,onPrev:s.step>0||E?()=>P(E?s.step:s.step-1):void 0,onNext:E?U:p?()=>P(v):T})})]})}function pr(t,s){const a={...t,elapsed:t.elapsed+1},r=s[t.step];if(t.phase==="rest"){const n=(t.left??de)-1;return n===3&&K.tap(),n<=0?{...a,phase:"work",step:ss(s,t.completed,t.step),left:null,reps:null,restTotal:null}:{...a,left:n}}if(r.move.seconds){const n=(t.left??r.move.seconds)-1;return n<=0?(K.success(),Pt(a,s,!0)):{...a,left:n}}return a}function Pt(t,s,a){const r=s[t.step],n=r.sideIndex===r.sides-1,i=a&&n?[...new Set([...t.completed,r.move.id])]:t.completed,o=ss(s,i,t.step),u=s[o];return u?u.move.id===r.move.id?{...t,completed:i,step:o,phase:"work",left:null,reps:null}:{...t,completed:i,phase:"rest",left:de,restTotal:de,reps:null}:{...t,completed:i,done:!0}}function hr(t,s,a){const r=Math.max(0,Math.min(s.length-1,a));return{...t,step:r,phase:"work",left:null,reps:null,paused:!1}}function fr({app:t}){const{state:s,setState:a,home:r,run:n,resumeRun:i,toggleSaved:o,thisWeek:u,weekPlanned:l}=t,d=F[n.key],[S,h]=k.useState(null),[y,m]=k.useState([]),[g,f]=k.useState(!1),v=d.moves.length,p=n.completed.length,x=$s(n),E={day:n.day,key:n.key,completed:p,total:v,checkpoint:x},w=p===v?"done":x?"partial":"none",C=I(n.day),W=u.filter(N=>N.status==="done").length,V=w==="done"?[{value:d.minutes,label:"минут"},{value:p+"/"+v,label:"упражнений"},{value:W+" из "+(l||1),label:"за неделю"}]:[{value:p+"/"+v,label:"упражнений"},{value:Math.round(p/v*100)+"%",label:"комплекса"},{value:W+" из "+(l||1),label:"за неделю"}],D=S==="hard"&&!g,M=(N=S,P=y)=>{f(!0),K.success(),a(A=>({...A,history:A.history.map(T=>T.day===n.day?{...T,load:N,reasons:P}:T)}))},j=N=>{h(N),N!=="hard"&&setTimeout(()=>M(N,[]),450)},L=e.jsx(O,{block:!0,variant:"tertiary",onClick:()=>o(d.key),children:s.saved.includes(d.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return e.jsxs(Se,{app:t,className:"wk-screen--result",onBack:r,children:[e.jsxs("header",{className:"wk-navbar",children:[e.jsx(Nt,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:r}),e.jsx("h1",{children:"Результат"}),e.jsx("span",{})]}),e.jsxs(pe,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[e.jsxs("div",{className:"wk-screen__content",children:[e.jsx(te,{initial:!1,children:!D&&e.jsxs(Y.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:ae,children:[e.jsx(pa,{status:w,date:ie(C),plan:d.title,metrics:V,completed:p,total:v,note:w==="done"?"Тренировка отмечена в календаре.":w==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),x&&e.jsx(Ne,{onResume:()=>i(E)})]},"card")}),w!=="none"&&e.jsx(ha,{state:g?"thanks":S==="hard"?"details":"question",load:S,onLoad:j,reasons:y,onReason:N=>m(P=>P.includes(N)?P.filter(A=>A!==N):[...P,N])})]}),!D&&w!=="done"&&e.jsx("div",{className:"wk-result__incomplete-actions",children:L})]}),(w==="done"||D)&&e.jsxs("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:[!D&&L,D?e.jsx(O,{block:!0,onClick:()=>M(),children:"Готово"}):e.jsx(O,{block:!0,onClick:r,children:"К тренировкам"})]})]})}function yr({app:t}){const{state:s,setState:a,today:r,setSheet:n,notify:i,draft:o,pickerDraft:u,go:l,setSelected:d,setWeekOffset:S,todayKey:h}=t,y=F[o.current?.planKey??s.schedule?.key]??t.plan,[m,g]=k.useState(o.current?.days??s.schedule?.days??[me(r)]),[f,v]=k.useState(!!(s.schedule||o.current)),p=w=>{v(!0),g(C=>C.includes(w)?C.filter(W=>W!==w):[...C,w])},x=()=>{o.current=null,n(null)},E=()=>{a(w=>({...w,schedule:{days:m.slice().sort(),key:y.key},focus:y.focus,minutes:y.minutes,fresh:!0})),o.current=null,n(null),d(h),S(0),K.success(),i("Расписание сохранено: "+Xs(m))};return e.jsxs(ve,{title:"Расписание",onClose:x,footer:e.jsx(Mt,{primary:"Сохранить расписание",onPrimary:E,disabled:!m.length}),children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"В какие дни занимаемся?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними."})]}),e.jsxs("div",{className:"wk-weekday-block",children:[e.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:Lt.map((w,C)=>e.jsx(ga,{label:w,fullLabel:At[C],selected:m.includes(C),onToggle:()=>p(C)},w))}),e.jsx(xa,{active:!f&&m.length===1,column:me(r)}),f&&e.jsx("p",{className:"wk-caption wk-weekday-note","aria-live":"polite",children:m.length?m.length+" "+Tt(m.length,"день","дня","дней")+" в неделю":"Выберите хотя бы один день"})]}),e.jsxs("div",{children:[e.jsx(hs,{label:"Комплекс",value:y.title+" · "+y.minutes+" мин",image:y.cover,onClick:()=>{o.current={days:m,planKey:y.key},u.current=null,n(null),l("schedule-picker")}}),e.jsx(hs,{label:"Напоминания",value:ue(s).id==="off"?"Выключены":ue(s).id==="before"?"Вечером накануне":"Утром в день занятия",icon:"profile-bell",trailing:"toggle",checked:ue(s).id!=="off",divider:!1,onToggle:w=>a(C=>({...C,reminderMode:w?C.previousReminderMode??"both":"off",previousReminderMode:w?C.previousReminderMode:ue(C).id})),onClick:()=>{o.current={days:m,planKey:y.key},n("reminder-mode")}})]})]})}function gr({app:t}){const{state:s,setSheet:a,openComplex:r}=t,[n,i]=k.useState(s.focus),[o,u]=k.useState(s.minutes),l=zs.find(h=>h.focus===n),d=o===10?10:l.minutes,S=k.useId();return e.jsxs(ve,{title:"Подобрать комплекс",divider:!1,onClose:()=>a(null),footer:e.jsx(Mt,{primary:"Посмотреть комплекс",onPrimary:()=>r(n+"-"+d,null)}),children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Что хотите потренировать?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),e.jsx("div",{children:[...Sa].reverse().map(h=>e.jsx(ka,{name:S,value:h.id,title:h.title,caption:h.caption,selected:n===h.id,onSelect:()=>{K.select(),i(h.id)}},h.id))}),e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Сколько есть времени?"})}),e.jsxs("div",{className:"wk-chip-row",children:[e.jsx(Qt,{selected:d===10,onClick:()=>u(10),children:"10 минут"}),e.jsxs(Qt,{selected:d!==10,onClick:()=>u(l.minutes),children:[l.minutes," минут"]})]})]})}function xr({app:t}){const{back:s,setSheet:a,openComplex:r,draft:n,pickerDraft:i}=t,[o,u]=k.useState(i.current?.key??n.current?.planKey??t.plan.key),[l,d]=k.useState(i.current?.filter??null),S=F[o],h=!l||S.minutes===l,y=k.useId(),m=()=>{s(),a("schedule")},g=p=>{d(p),i.current={key:o,filter:p}},f=p=>{u(p),i.current={key:p,filter:l}},v=()=>{n.current={...n.current,planKey:o},m()};return e.jsxs(Se,{app:t,className:"wk-screen--account",onBack:m,children:[e.jsx(Un,{onBack:m}),e.jsxs(pe,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[e.jsxs("div",{className:"wk-schedule-picker__intro",children:[e.jsx("h1",{children:"Выберите комплекс"}),e.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),e.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(p=>e.jsx(Qt,{selected:l===p,onClick:()=>g(p),children:p?p+" мин":"Все"},p??"all"))}),e.jsx("div",{className:"wk-schedule-picker__list",children:zs.filter(p=>!l||p.minutes===l).map(p=>e.jsx(Zn,{name:y,value:p.key,title:p.title,image:Ga[p.key],minutes:p.minutes,meta:p.meta.split(" · ")[1]+" · "+(p.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:p.key===o,onSelect:()=>f(p.key),onPreview:()=>r(p.key,null)},p.key))})]}),e.jsx("div",{className:"wk-sticky-cta",children:e.jsx(O,{block:!0,disabled:!h,onClick:v,children:h?`Выбрать · ${S.minutes} мин`:"Выберите комплекс"})})]})}function kr({app:t}){const{state:s,today:a,todayKey:r,setSheet:n,target:i,cancelSession:o}=t,u=i??r,l=I(u),d=F[Z(s,l)??s.schedule?.key??"body-20"];return e.jsx(ve,{title:ie(l),onClose:()=>n(null),divider:!1,footer:e.jsxs("div",{className:"wk-action-list wk-manage-actions",children:[e.jsx(fs,{icon:"calendar",title:"Перенести на другой день",caption:"Покажем свободные дни рядом",onClick:()=>n("move")}),e.jsx(fs,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>o(u)})]}),children:e.jsx(Ws,{image:d.thumb,title:d.title,caption:"Запланировано · "+d.minutes+" мин"})})}function Sr({app:t}){const{state:s,today:a,todayKey:r,setSheet:n,target:i,setMoving:o,moveSession:u,openMonth:l,expanded:d,setSelected:S}=t,h=i??r,y=I(h),m=h<r?a:y,g=Array.from({length:3},(E,w)=>Is(m,w+(h<r?0:1))),f=g.every(E=>Rt(E,y)===0),[v,p]=k.useState(null),x=F[Z(s,y)??s.schedule?.key??"body-20"];return e.jsxs(ve,{title:"Перенести занятие",onClose:()=>n(null),divider:!1,footer:e.jsx(Mt,{primary:v?"Перенести на "+ie(I(v)).toLowerCase():"Выберите день",disabled:!v,onPrimary:()=>{u(h,v),n(null),S(v)}}),children:[e.jsx(Ws,{image:x.thumb,overline:ie(y),title:x.title,caption:"Запланировано · "+x.minutes+" мин"}),e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"На какой день?"}),e.jsx("p",{className:"wk-secondary-sm",children:f?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),e.jsxs("div",{className:"wk-date-options",children:[g.map(E=>{const w=re(E),C=!!Z(s,E)&&w!==h;return e.jsx(ys,{weekday:Lt[me(E)],date:E.getDate(),state:C?"busy":v===w?"selected":"free",onClick:()=>p(w)},w)}),e.jsx(ys,{state:"other",onClick:()=>{n(null),o(h),d||l()}})]})]})}function vr({app:t}){const{run:s,setRun:a,setSheet:r,finishRun:n}=t,i=F[s.key],o=Ft(i),u=o[s.step],l=s.left??u.move.seconds,d=()=>{r(null),a(S=>({...S,paused:!1}))};return e.jsx(ve,{onClose:d,label:"Тренировка на паузе",header:e.jsxs("header",{className:"wk-pause-header",children:[e.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),e.jsx("h2",{children:"Тренировка на паузе"}),e.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",u.index+1," из ",i.moves.length," · прошло ",_t(s.elapsed),u.move.seconds&&s.phase==="work"?" · таймер остановлен на "+_t(l).replace(/^0/,""):""]})]}),footer:e.jsxs(pe,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[e.jsx(O,{block:!0,onClick:d,children:"Продолжить"}),e.jsx(O,{block:!0,variant:"secondary",onClick:()=>{r(null),a(S=>({...S,phase:"work",left:null,reps:null,paused:!1}))},children:"Начать упражнение заново"}),e.jsx(O,{block:!0,variant:"secondary",onClick:()=>{r(null),a(S=>({...Pt(S,o,!1),paused:!1}))},children:"Пропустить упражнение"}),e.jsx(O,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>n(s),children:"Завершить тренировку"})]})})}function wr({app:t,id:s}){const{setSheet:a}=t,r=Object.values(F).flatMap(n=>n.moves).find(n=>n.id===s);return e.jsxs(ve,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>a(null),footer:e.jsx(Mt,{primary:"Понятно",onPrimary:()=>a(null)}),children:[e.jsxs("div",{className:"wk-technique__heading",children:[e.jsx("h3",{children:r.name}),e.jsx("p",{className:"wk-secondary-sm",children:r.dose})]}),e.jsx("img",{className:"wk-technique__media",src:r.poster,alt:r.name}),e.jsx("ol",{className:"wk-technique__steps",children:r.steps.map((n,i)=>e.jsx(Y.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...ae,delay:.1+i*.05},children:n},n))})]})}Gs.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const J="2026-12-03",B={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},as={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},jr={...B,history:[],fresh:!0},Zs={...B,history:[{day:J,key:"body-20",completed:5,total:5},...B.history]},en={key:"body-20",day:J},se={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:J,paused:!1,loading:!1},rs=t=>({...se,completed:t,finished:!0,paused:!0}),Ar={title:"Сценарии/Мини-приложение",component:Gs,decorators:[$n],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:J,persist:!1,insets:{top:47,bottom:34}}},oe=t=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+t+")"}}}),Fe={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:oe("225-46")},Te={name:"1.2 · Главная до настройки",args:{initialState:{}}},Le={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},Ae={name:"1.4 · Сегодня и завтра",args:{initialState:B}},Oe={name:"1.8 · План готов",args:{initialState:jr}},We={name:"1.9 · Месяц",args:{initialState:B,initialScreen:"month"}},Ie={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},Ve={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:B},parameters:oe("230-7038")},De={name:"2.1 · Комплекс",args:{initialState:B,initialScreen:"complex",initialView:en},parameters:oe("849-15315")},He={name:"2.11 · Комплекс · прокрутка до упражнений",args:De.args,parameters:oe("849-15430"),play:({canvasElement:t})=>{const s=t.querySelector(".wk-complex__scroll");s&&(s.scrollTop=s.scrollHeight)}},Ce={name:"2.2 · Упражнение на повторы",args:{initialState:B,initialScreen:"player",initialRun:se}},Ye={name:"2.3 · Отдых между упражнениями",args:{initialState:B,initialScreen:"player",initialRun:{...se,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},qe={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:B,initialRun:{...se,step:1,elapsed:151,completed:["1689"]}},parameters:oe("858-15747")},Ke={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:B,initialRun:{...se,step:2,elapsed:340,completed:["1689","3132"]}},parameters:oe("858-15810")},Ue={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:B,initialRun:{...se,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:oe("858-15874")},$e={name:"2.7 · Упражнение на время",args:{initialState:B,initialScreen:"player",initialRun:{...se,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},ze={name:"2.18 · Пауза",args:{initialState:B,initialScreen:"player",initialSheet:"pause",initialRun:{...se,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},Xe={name:"2.13 · Тренировка загружается",args:{initialState:B,initialScreen:"player",initialRun:se,mediaState:"loading"}},Je={name:"2.12 · Тренировка не загрузилась",args:{initialState:B,initialScreen:"player",initialRun:se,mediaState:"error"}},Ge={name:"2.8 · Результат и оценка",args:{initialState:Zs,initialScreen:"result",initialRun:rs(["1689","3132","0659","1373","1407"])}},Qe={name:"2.9 · Занятие выполнено",args:{initialState:Zs}},Ze={name:"2.14 · Занятие без выполнения",args:{initialState:{...B,history:[{day:J,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:rs([])}},et={name:"2.15 · Частично выполнено",args:{initialState:{...B,history:[{day:J,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:rs(["1689","3132"])}},tt={name:"3.2 · Свободный день",args:{initialState:B,initialScreen:"month",initialSelected:"2026-12-07"},parameters:oe("846-14190")},st={name:"3.13 · Выбран свободный день",args:{initialState:B,initialSelected:"2026-12-05"}},nt={name:"3.11 · Следующая неделя",args:{initialState:B,initialSelected:"2026-12-10"}},at={name:"4.1 · Управление занятием",args:{initialState:B,initialSheet:"manage"}},rt={name:"4.2 · Перенос занятия",args:{initialState:B,initialSheet:"move"}},it={name:"6.3 · Техника упражнения",args:{initialState:B,initialScreen:"complex",initialView:en,initialSheet:"technique:1689"},parameters:{...oe("230-7284"),hideStatus:!0}},ot={name:"Безопасные отступы VK",args:{initialState:B,insets:{top:44,bottom:34}}},lt={name:"Широкое окно",parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{height:"100vh"},children:e.jsx(t,{})})],args:{initialState:B,wide:!0,insets:{top:0,bottom:0}}},ct={name:"9.1 · Профиль",args:{initialScreen:"profile"}},ut={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:as}},dt={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},mt={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},pt={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:as}},ht={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},ft={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},yt={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},gt={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:as}},xt={name:"8.1 · Напоминания на сегодня и завтра",args:{initialScreen:"reminders",initialState:B}},kt={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:B}},St={name:"8.3 · Напоминания выключены",args:{initialScreen:"reminders",initialState:{reminderMode:"off"}}},vt={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},wt={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:B}},jt={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...B,moved:{[J]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:J,to:"2026-12-06",created:J}]}}},bt={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...B,cancelled:[J],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:J,to:null,created:J}]}}},Et={name:"Продолжение частично выполненной тренировки",args:{initialState:{...B,history:[{day:J,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},Dt={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{height:560,maxWidth:360},children:e.jsx(t,{})})],args:{...Ce.args,insets:{top:0,bottom:16}}},Or=["Welcome","FirstVisit","Schedule","Today","PlanReady","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic"];Fe.parameters={...Fe.parameters,docs:{...Fe.parameters?.docs,source:{originalSource:`{
  name: '1.1 · Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: layout('225-46')
}`,...Fe.parameters?.docs?.source}}};Te.parameters={...Te.parameters,docs:{...Te.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  }
}`,...Te.parameters?.docs?.source}}};Le.parameters={...Le.parameters,docs:{...Le.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  }
}`,...Le.parameters?.docs?.source}}};Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  }
}`,...Ae.parameters?.docs?.source}}};Oe.parameters={...Oe.parameters,docs:{...Oe.parameters?.docs,source:{originalSource:`{
  name: '1.8 · План готов',
  args: {
    initialState: fresh
  }
}`,...Oe.parameters?.docs?.source}}};We.parameters={...We.parameters,docs:{...We.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...We.parameters?.docs?.source}}};Ie.parameters={...Ie.parameters,docs:{...Ie.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...Ie.parameters?.docs?.source}}};Ve.parameters={...Ve.parameters,docs:{...Ve.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...Ve.parameters?.docs?.source}}};De.parameters={...De.parameters,docs:{...De.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...De.parameters?.docs?.source}}};He.parameters={...He.parameters,docs:{...He.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...He.parameters?.docs?.source}}};Ce.parameters={...Ce.parameters,docs:{...Ce.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...Ce.parameters?.docs?.source}}};Ye.parameters={...Ye.parameters,docs:{...Ye.parameters?.docs,source:{originalSource:`{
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
}`,...Ye.parameters?.docs?.source}}};qe.parameters={...qe.parameters,docs:{...qe.parameters?.docs,source:{originalSource:`{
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
}`,...qe.parameters?.docs?.source}}};Ke.parameters={...Ke.parameters,docs:{...Ke.parameters?.docs,source:{originalSource:`{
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
}`,...Ke.parameters?.docs?.source}}};Ue.parameters={...Ue.parameters,docs:{...Ue.parameters?.docs,source:{originalSource:`{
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
}`,...Ue.parameters?.docs?.source}}};$e.parameters={...$e.parameters,docs:{...$e.parameters?.docs,source:{originalSource:`{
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
}`,...$e.parameters?.docs?.source}}};ze.parameters={...ze.parameters,docs:{...ze.parameters?.docs,source:{originalSource:`{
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
}`,...ze.parameters?.docs?.source}}};Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Тренировка загружается',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  }
}`,...Xe.parameters?.docs?.source}}};Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...Je.parameters?.docs?.source}}};Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...Ge.parameters?.docs?.source}}};Qe.parameters={...Qe.parameters,docs:{...Qe.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...Qe.parameters?.docs?.source}}};Ze.parameters={...Ze.parameters,docs:{...Ze.parameters?.docs,source:{originalSource:`{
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
}`,...Ze.parameters?.docs?.source}}};et.parameters={...et.parameters,docs:{...et.parameters?.docs,source:{originalSource:`{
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
}`,...et.parameters?.docs?.source}}};tt.parameters={...tt.parameters,docs:{...tt.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...tt.parameters?.docs?.source}}};st.parameters={...st.parameters,docs:{...st.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...st.parameters?.docs?.source}}};nt.parameters={...nt.parameters,docs:{...nt.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,...nt.parameters?.docs?.source}}};at.parameters={...at.parameters,docs:{...at.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,...at.parameters?.docs?.source}}};rt.parameters={...rt.parameters,docs:{...rt.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...rt.parameters?.docs?.source}}};it.parameters={...it.parameters,docs:{...it.parameters?.docs,source:{originalSource:`{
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
}`,...it.parameters?.docs?.source}}};ot.parameters={...ot.parameters,docs:{...ot.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...ot.parameters?.docs?.source}}};lt.parameters={...lt.parameters,docs:{...lt.parameters?.docs,source:{originalSource:`{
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
}`,...lt.parameters?.docs?.source}}};ct.parameters={...ct.parameters,docs:{...ct.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile'
  }
}`,...ct.parameters?.docs?.source}}};ut.parameters={...ut.parameters,docs:{...ut.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...ut.parameters?.docs?.source}}};dt.parameters={...dt.parameters,docs:{...dt.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...dt.parameters?.docs?.source}}};mt.parameters={...mt.parameters,docs:{...mt.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...mt.parameters?.docs?.source}}};pt.parameters={...pt.parameters,docs:{...pt.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...pt.parameters?.docs?.source}}};ht.parameters={...ht.parameters,docs:{...ht.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...ht.parameters?.docs?.source}}};ft.parameters={...ft.parameters,docs:{...ft.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...ft.parameters?.docs?.source}}};yt.parameters={...yt.parameters,docs:{...yt.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...yt.parameters?.docs?.source}}};gt.parameters={...gt.parameters,docs:{...gt.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...gt.parameters?.docs?.source}}};xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Напоминания на сегодня и завтра',
  args: {
    initialScreen: 'reminders',
    initialState: withPlan
  }
}`,...xt.parameters?.docs?.source}}};kt.parameters={...kt.parameters,docs:{...kt.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  }
}`,...kt.parameters?.docs?.source}}};St.parameters={...St.parameters,docs:{...St.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      reminderMode: 'off'
    }
  }
}`,...St.parameters?.docs?.source}}};vt.parameters={...vt.parameters,docs:{...vt.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...vt.parameters?.docs?.source}}};wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...wt.parameters?.docs?.source}}};jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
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
}`,...jt.parameters?.docs?.source}}};bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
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
}`,...bt.parameters?.docs?.source}}};Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
  name: 'Продолжение частично выполненной тренировки',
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
}`,...Et.parameters?.docs?.source}}};Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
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
}`,...Dt.parameters?.docs?.source}}};export{Ue as CalfRaises,De as Complex,He as ComplexExercises,Dt as ExerciseElastic,Te as FirstVisit,st as FreeDay,mt as LimitsEdit,dt as LimitsEmpty,ht as LimitsNone,pt as LimitsSaved,at as Manage,yt as MeasurementsEdit,ft as MeasurementsEmpty,gt as MeasurementsSaved,We as Month,rt as Move,nt as NextWeek,Ze as None,et as Partial,ze as Pause,Ie as Pick,Oe as PlanReady,Ce as Player,Je as PlayerError,Xe as PlayerLoading,ct as Profile,ut as ProfileSaved,bt as ReminderCancelled,wt as ReminderMode,jt as ReminderMoved,kt as ReminderSettings,xt as Reminders,vt as RemindersEmpty,St as RemindersOff,Ye as Rest,tt as RestDay,Ge as Result,Le as Schedule,Ve as SchedulePicker,qe as Squat,it as Technique,$e as Timer,Ae as Today,Qe as TodayDone,Et as TodayPartial,ot as VkInsets,Ke as WallPushUp,Fe as Welcome,lt as Wide,Or as __namedExportsOrder,Ar as default};
