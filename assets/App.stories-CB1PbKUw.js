import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as w}from"./iframe-D2rZYrdg.js";import{M as ln,r as Oa,g as Mn,n as Tn,o as An,v as Wa,i as Va,q as Ln,w as Ts,x as Ke,y as cn,z as Ya,A as In,C as On,D as Ha,E as dn,j as qa,f as As,F as Wn,G as be,u as Ua,e as Se,m as J,h as K,s as oe,B as W,I as me,b as Ka,H as mn}from"./Button-C005I5ax.js";/* empty css            */import{I as ps,p as za}from"./Icon-DjHayzig.js";import{W as $a,M as Xa,c as Ja,C as Ga,a as Qa}from"./Calendar-BM3aDgI1.js";import{c as P,n as de,a as pn,u as pe,o as Ls,s as Z,q as hn,p as Za,v as ne,x as Ps,y as fn,C as Vn,L as Be,i as er,g as tr,N as Yn,E as sr,R as Hn,b as nr,z as ar,w as hs,d as Hs,A as rr,D as qn,f as ir,W as or,e as ur,P as lr,t as cr,k as dr,S as Un}from"./Cards-2MIl788t.js";import{g as os,e as yn,P as mr,N as pr,f as hr,T as gn,c as fr,b as yr,d as gr,R as xr,F as kr}from"./Feedback-Txf-jyXH.js";import{b as Sr,c as vr,d as wr,M as jr,e as br,L as Er,f as Dr,g as Cr,S as he,w as xn,h as qs,R as Br,i as us}from"./Account-W2mJH5id.js";import{g as Nr,h as Fr,i as Ms,S as fe,c as we,E as ue,C as Is,W as _r,a as Rr,b as Ve,O as Kn,e as Pr,D as kn,A as Sn,j as Mr}from"./Sheet-wj5rqQ_m.js";import{A as ie}from"./index-CJh5E2KN.js";import{p as V,s as fs,a as _e,f as zn,c as Tr}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";function Ar({children:t,...s}){const n=w.useContext(ln);s={...n,...s},s.transition=Oa(s.transition,n.transition),s.isStatic=Mn(()=>s.isStatic);const a=w.useMemo(()=>s,[JSON.stringify(s.transition),s.transformPagePoint,s.reducedMotion,s.skipAnimations,s.isValidProp]);return e.jsx(ln.Provider,{value:a,children:t})}const Lr=50,vn=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),wn=()=>({time:0,x:vn(),y:vn()}),ys={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},jn=new WeakMap;function Ir(t,s){const n=t===document.scrollingElement,a=n&&document.body||t;let r=jn.get(a);r||jn.set(a,r=getComputedStyle(a));const{writingMode:i,flexDirection:l}=r,c=s==="x"!==/^[vs]/.test(i);return(c?r.direction==="rtl"!=(i==="sideways-lr"):i.endsWith("rl"))!==(!n&&r.display.includes("flex")&&(c!==(l[0]==="c")?l:r.flexWrap).endsWith("reverse"))}function Or(t,s,n,a){const r=n[s],{length:i,position:l}=ys[s],c=r.current,h=n.time,S=t[`scroll${l}`];r.current=Ir(t,s)?-S||0:S,r.containerLength=t[`client${i}`],r.targetLength=t[`scroll${i}`],r.scrollLength=r.targetLength-r.containerLength,r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=Tn(0,1,An(0,r.scrollLength,r.current));const f=a-h;r.velocity=f>Lr?0:Wa(r.current-c,f)}function Wr(t,s,n){for(const a in ys)Or(t,a,s,n);s.time=n}const Os={start:0,center:.5,end:1};function bn(t,s,n=0){let a=0;if(t in Os&&(t=Os[t]),typeof t=="string"){const r=parseFloat(t);t.endsWith("px")?a=r:t.endsWith("%")?t=r/100:t.endsWith("vw")?a=r/100*document.documentElement.clientWidth:t.endsWith("vh")?a=r/100*document.documentElement.clientHeight:t=r}return typeof t=="number"&&(a=s*t),n+a}const Vr=[0,0];function rs(t,s,n,a){let r=Array.isArray(t)?t:Vr,i=0,l=0;return typeof t=="number"?r=[t,t]:typeof t=="string"&&(t=t.trim(),t.includes(" ")?r=t.split(" "):r=[t,Os[t]?t:"0"]),i=bn(r[0],n,a),l=bn(r[1],s),i-l}const $n={All:[[0,0],[1,1]]};function Yr(t,s){const n=t.length-1;if(n<1)return 0;const a=t[0]>t[n],r=c=>t[a?n-c:c];if(t[0]===t[1]&&s<r(0))return a?1:0;let i=0;for(;i<n-1&&s>=r(i+1);)i++;const l=(i+An(r(i),r(i+1),s))/n;return a?1-l:l}function Hr(t,{offset:s=$n.All}){for(const n in ys){const a=t[n];a.offset.length=0;for(let r=0;r<s.length;r++)a.offset[r]=rs(s[r],a.containerLength,a.targetLength,a.targetOffset);a.progress=Tn(0,1,Yr(a.offset,a.current))}}function qr(t,s){const n={x:0,y:0};let a=t;for(;a&&a!==s;)if(Va(a))n.x+=a.offsetLeft,n.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const r=a.getBoundingClientRect();a=a.parentElement;const i=a.getBoundingClientRect();n.x+=r.left-i.left,n.y+=r.top-i.top}else if(a instanceof SVGGraphicsElement){const{x:r,y:i}=a.getBBox();n.x+=r,n.y+=i;let l=null,c=a.parentNode;for(;!l;)c.tagName==="svg"&&(l=c),c=a.parentNode;a=l}else break;return n}function Ur(t){return"getBBox"in t&&t.tagName!=="svg"?t.getBBox():{width:t.clientWidth,height:t.clientHeight}}function Kr(t,s,n,a={}){const{target:r}=a,i=r||a.offset;return{measure:l=>{if(i){n.time=l.time;for(const c in ys){const h=c,{offset:S}=n[h];Object.assign(n[h],l[h]),n[h].offset=S}if(r&&r!==t){const c=qr(r,t),h=Ur(r);n.x.targetOffset=c.x,n.y.targetOffset=c.y,n.x.targetLength=h.width,n.y.targetLength=h.height}Hr(n,a)}},notify:l=>s(i?n:l)}}const Ee=new WeakMap,En=new WeakMap,ze=new WeakMap,$e=new WeakMap,Dn=t=>t===document.scrollingElement?window:t;function Xn(t,{container:s=document.scrollingElement,trackContentSize:n=!1,...a}={}){if(!s)return Ln;let r=ze.get(s);r||(r=new Set,ze.set(s,r));const i=wn(),l=Kr(s,t,i,a);if(r.add(l),!Ee.has(s)){const h=wn(),S=()=>{Wr(s,h,Ya.timestamp);for(const d of r)d.measure(h);Ke.preUpdate(f)},f=()=>{for(const d of r)d.notify(h)},u=()=>Ke.read(S);Ee.set(s,u);const p=Dn(s);window.addEventListener("resize",u),s!==document.documentElement&&En.set(s,Ts(s,u)),p.addEventListener("scroll",u),u()}if(n&&!$e.has(s)){const h=Ee.get(s),S={width:s.scrollWidth,height:s.scrollHeight},f=()=>{const p=s.scrollWidth,d=s.scrollHeight;(S.width!==p||S.height!==d)&&(h(),S.width=p,S.height=d)},u=Ke.read(f,!0);$e.set(s,u)}const c=Ee.get(s);return Ke.read(c,!1,!0),()=>{cn(c);const h=ze.get(s);if(!h||(h.delete(l),h.size))return;ze.delete(s);const S=Ee.get(s);Ee.delete(s),S&&(Dn(s).removeEventListener("scroll",S),En.get(s)?.(),window.removeEventListener("resize",S));const f=$e.get(s);f&&(cn(f),$e.delete(s))}}function zr(t){return typeof window>"u"?!1:t?In():On()}const Cn=new Map;function $r({container:t,target:s,axis:n}){let a=Cn.get(t);a||(a=new Map,Cn.set(t,a));const r=s??"self";let i=a.get(r);return i||(i={},a.set(r,i)),i[n]||(i[n]=s?new ViewTimeline({subject:s,axis:n}):new ScrollTimeline({source:t,axis:n}))}const Xr=t=>{if(/v/u.test(t))return[];const s=rs(t,0,0,0);return[rs(t,0,1,0)-s,s-rs(t,1,0,0),s]},Bn=([t,s,n])=>!n&&(s===0||s===1)&&`${s?"entry":"exit"}-crossing ${t*100}%`;function Jn(t=$n.All){if(t.length!==2)return;const[s,n]=t.map(Xr),a=[Bn(s),Bn(n)],r=n[0]-s[0],i=s[1]-n[1];if(a[0]&&a[1]&&(r||i))return{points:a,a:r,b:i,cover:!s[0]&&r===1&&i===1}}function Jr(t,s){const{target:n,container:a,axis:r}=s,i=n&&Jn(s.offset),l=zr(n)&&(n?!!i:!s.offset),c=new Map,h=new Set;let S,f=!1;const u=(d,v)=>{const[m,j]=i.points;v.effect.updateTiming({direction:f?d==="normal"?"reverse":"alternate-reverse":d}),Object.assign(v,{rangeStart:f?j:m,rangeEnd:f?m:j}),v.play()},p=[t.attachTimeline({get timeline(){return l?$r(s):void 0},onAttach:i&&(d=>{const v=d.effect.getTiming().direction;c.set(d,v),u(v,d)}),observe:d=>(d.pause(),h.add(d),S||(S=Xn(v=>{h.forEach(m=>{m.time=m.iterationDuration*v[r].progress})},s)),()=>h.delete(d))})];if(l&&i){const{a:d,b:v}=i,m=r==="y"?"clientHeight":"clientWidth",j=()=>{f!==(f=d*n[m]+v*a[m]<0)&&c.forEach(u)};j(),d*v<0&&p.push(Ts(j),Ts([n,a],j))}return()=>{p.forEach(d=>d()),S?.()}}function Gn(t,{axis:s="y",source:n,container:a=document.scrollingElement,...r}={}){if(!a)return Ln;const i={axis:s,container:n||a,...r};if(typeof t=="function"){const l=Ha(t);return dn(Xn(c=>l(c[s].progress,c),i))}return dn(Jr(t,i))}const Gr=()=>({scrollX:be(0),scrollY:be(0),scrollXProgress:be(0),scrollYProgress:be(0),scrollXLength:be(0),scrollYLength:be(0)}),Ce=t=>t?!t.current:!1;function Nn(t,s,n,a){return{factory:r=>{let i;const l=()=>{if(Ce(n)||Ce(a)){As.read(l);return}i=Gn(r,{...s,axis:t,container:n?.current||void 0,target:a?.current||void 0})};return As.read(l),()=>{Wn(l),i?.()}},times:[0,1],keyframes:[0,1],ease:r=>r,duration:1}}function Qr(t,s){return typeof window>"u"?!1:t?In()&&!!Jn(s):On()&&!s}function Zr({container:t,target:s,...n}={}){const a=Mn(Gr);Qr(s,n.offset)&&(a.scrollXProgress.accelerate=Nn("x",n,t,s),a.scrollYProgress.accelerate=Nn("y",n,t,s));const r=w.useRef(null),i=w.useRef(!1),l=w.useCallback(()=>(r.current=Gn((c,{x:h,y:S})=>{a.scrollX.set(h.current),a.scrollXProgress.set(h.progress),a.scrollXLength.set(h.scrollLength),a.scrollY.set(S.current),a.scrollYProgress.set(S.progress),a.scrollYLength.set(S.scrollLength)},{...n,container:t?.current||void 0,target:s?.current||void 0}),()=>{r.current?.()}),[t,s,JSON.stringify(n.offset)]);return qa(()=>{if(i.current=!1,Ce(t)||Ce(s)){i.current=!0;return}else return l()},[l]),w.useEffect(()=>{if(!i.current)return;let c;const h=()=>{const S=Ce(t),f=Ce(s);!S&&!f&&(c=l())};return As.read(h),()=>{Wn(h),c?.()}},[l]),a}const ei=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,ti=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,Fn=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,si=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,_n=84,ni=76,ls=150,ai=1100,ri=t=>ls*(1-Math.exp(-t/(ls*1.15)));function Qn({progress:t,phase:s}){const n=Fr(),a=s==="refreshing",r=Se(t,h=>Math.max(.02,h)),i=Se(t,h=>h*200-90),l=Se(t,[0,.25,.6],[0,.5,1]),c=Se(t,[0,1],[.55,1]);return e.jsxs("div",{className:"wk-ptr",role:"status",children:[e.jsx(J.span,{className:"wk-ptr__ring","data-phase":s,style:{opacity:a?1:l,scale:a?1:c},children:e.jsx(J.span,{className:"wk-ptr__pop",initial:s==="armed"?{scale:1}:!1,animate:{scale:s==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:a?e.jsxs(J.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:n?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):e.jsxs(J.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:i},children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),e.jsx(J.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:r}})]},"pull")},s==="armed"?"armed":"rest")}),e.jsx(ie,{children:a&&e.jsx(J.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function Zn({onRefresh:t,className:s="",children:n}){const a=w.useRef(null),r=w.useRef(null),i=Ua(0),l=Se(i,[0,_n],[0,1],{clamp:!0}),[c,h]=w.useState("idle"),S=w.useRef({phase:"idle"}),f=w.useRef(t);return f.current=t,w.useEffect(()=>{const u=a.current,p={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let d=!0;const v=D=>{S.current.phase!==D&&(S.current.phase=D,h(D))},m=(D,A)=>{p.moved=!1,S.current.phase!=="refreshing"&&Object.assign(p,{active:!0,pulling:!1,x:D,startY:A,lastY:A,startedAtTop:u.scrollTop<=1})},j=(D,A,q)=>{if(!p.active)return;const O=D-p.x,F=A-p.startY,T=A-p.lastY;if(p.lastY=A,!p.pulling){if(Math.abs(O)>5&&Math.abs(O)>Math.abs(F)){p.active=!1;return}if(u.scrollTop>1){p.startedAtTop=!1;return}const le=i.get();if(!q.cancelable||Math.abs(F)<4||le<=.5&&(T<=0||F<0))return;i.stop(),p.position=-ls*1.15*Math.log1p(-le/ls),p.pulling=!0,p.startedAtTop&&(p.position+=F-T)}q.cancelable&&q.preventDefault(),p.moved=!0;const U=Math.max(0,r.current.offsetHeight-u.clientHeight);p.position=Math.max(-U,p.position+T),u.scrollTop=Math.max(0,-p.position);const $=ri(Math.max(0,p.position));i.set($),$>=_n?(S.current.phase!=="armed"&&K.press(),v("armed")):v($>0?"pulling":"idle")},g=async(D=!1)=>{if(p.active&&(p.active=!1,!!p.pulling)){if(p.pulling=!1,D||S.current.phase!=="armed"){v("idle"),i.get()>0&&Ms(i,0,oe);return}v("refreshing"),Ms(i,ni,oe),await Promise.allSettled([Promise.resolve().then(()=>f.current?.()),new Promise(A=>setTimeout(A,ai))]),d&&(v("idle"),Ms(i,0,{...oe,delay:.05}))}},x=()=>g(!0),y=()=>g(),N=D=>{D.touches.length===1?m(D.touches[0].clientX,D.touches[0].clientY):x()},E=D=>{D.touches.length===1&&j(D.touches[0].clientX,D.touches[0].clientY,D)},C=D=>{D.pointerType==="mouse"&&D.button===0&&m(D.clientX,D.clientY)},I=D=>{D.pointerType==="mouse"&&j(D.clientX,D.clientY,D)},b=D=>{D.pointerType==="mouse"&&g()},R=D=>{p.moved&&D.detail!==0&&(D.stopPropagation(),D.preventDefault(),p.moved=!1)};return u.addEventListener("touchstart",N,{passive:!0}),u.addEventListener("touchmove",E,{passive:!1}),u.addEventListener("touchend",y),u.addEventListener("touchcancel",x),u.addEventListener("pointerdown",C),window.addEventListener("pointermove",I),window.addEventListener("pointerup",b),window.addEventListener("blur",x),window.addEventListener("pointercancel",x),u.addEventListener("click",R,!0),()=>{d=!1,i.stop(),window.removeEventListener("blur",x),window.removeEventListener("pointercancel",x),u.removeEventListener("touchstart",N),u.removeEventListener("touchmove",E),u.removeEventListener("touchend",y),u.removeEventListener("touchcancel",x),u.removeEventListener("pointerdown",C),window.removeEventListener("pointermove",I),window.removeEventListener("pointerup",b),u.removeEventListener("click",R,!0)}},[i]),Nr(a,r),e.jsxs("div",{ref:a,className:"wk-ptr-scroll "+s,"data-phase":c,children:[e.jsx(Qn,{progress:l,phase:c}),e.jsx(J.div,{ref:r,className:"wk-ptr-content",style:{y:i},children:n})]})}Qn.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};Zn.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function ea(t){const s=V[t.key];if(!s||t.completed.length>=s.moves.length)return null;const n=fs(s)[t.step],a=n?.move.seconds,r=t.phase==="work"&&a&&(n.sideIndex>0||t.left!=null&&t.left<a)&&!t.completed.includes(n.move.id);return!t.completed.length&&!r?null:{step:t.step,phase:t.phase,left:t.left,reps:t.reps,elapsed:t.elapsed,completed:t.completed}}function Us(t){const s=V[t?.key];if(!s||t.completed>=t.total||!t.checkpoint&&t.completed<=0)return null;const n=t.checkpoint,a=n?.completed??s.moves.slice(0,t.completed).map(c=>c.id),r=fs(s),i=r.findIndex(c=>!a.includes(c.move.id));if(i<0)return null;const l=n?.phase==="work"&&r[n.step]?.move.id===r[i].move.id;return{step:l?n.step:i,left:l?n.left:null,reps:l?n.reps:null,elapsed:n?.elapsed??0,completed:a}}function Ks(t,s,n){return t.findIndex((a,r)=>r>n&&!s.includes(a.move.id))}const Ws="wk-state-v1",De={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},addedSessions:{},hiddenSessions:[],scheduleVersions:[],reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],fresh:!1,welcomed:!1},ve=20,gs=["body-20","balance-15","body-10","balance-10"].map(t=>V[t]),ii={"body-20":ti,"body-10":si,"balance-15":Fn,"balance-10":Fn},oi={profile:Cr,limits:Dr,"edit-limit":Er,measurements:br,"edit-measurements":jr,reminders:wr,"reminder-settings":vr};function ui(t,s){const[n,a]=w.useState(()=>{if(t)return{...De,...t};if(!s)return De;try{const r=JSON.parse(localStorage.getItem(Ws));return r?{...De,welcomed:!0,...r}:De}catch{return De}});return w.useEffect(()=>{if(s)try{localStorage.setItem(Ws,JSON.stringify(n))}catch{}},[n,s]),[n,a]}function Rn(t){const s=t.dose.match(/^(\d+)\s*×\s*(\d+)/);if(s)return{value:Number(s[2]),label:t.label??(s[1]==="1"?"Один подход":s[1]+" подхода")+" · в своём темпе"};const n=t.dose.match(/^(\d+)\s*раз/);return{value:n?Number(n[1]):0,label:t.label??"В своём темпе"}}const li=t=>t.length?t.slice().sort().map(s=>hs[s]).join(", "):"Дни не выбраны",ta=t=>{const s=t.slice().sort().map(n=>Hs[n]);return s.length>1?s.slice(0,-1).join(", ")+" и "+s.at(-1):s[0]??""},z=t=>t.getDate()+" "+cr[t.getMonth()],te=t=>hs[pe(t)]+", "+z(t),ci=t=>t+" "+_e(t,"тренировка","тренировки","тренировок")+" в неделю";function di(t,s){const n=Math.round((P(de(t))-P(de(s)))/864e5);return n===0?"Сегодня":n===1?"Завтра":n===-1?"Вчера":null}const zs=(t,s)=>{const n=di(t,s);return n?n+" · "+dr[pe(t)]+", "+z(t):te(t)},is=(t,s)=>Math.round((hn(t)-hn(s))/(7*864e5));function sa({today:t,initialState:s,initialScreen:n="home",initialSheet:a=null,initialRun:r,initialSelected:i=null,persist:l=!0,wide:c=!1,insets:h,mediaState:S,initialView:f=null,initialFilter:u=null,showWelcome:p=!1}){const[d,v]=w.useState(()=>new Date);w.useEffect(()=>{if(t)return;const o=()=>v(B=>{const M=new Date;return de(M)===de(B)?B:M}),k=setInterval(o,6e4);return document.addEventListener("visibilitychange",o),()=>{clearInterval(k),document.removeEventListener("visibilitychange",o)}},[t]);const m=w.useMemo(()=>t?typeof t=="string"?P(t):t:d,[t,d]),j=de(m),g=l&&!s,[x,y]=ui(s,g),N=w.useCallback(async()=>{if(g)try{const o=JSON.parse(localStorage.getItem(Ws));o&&y({...De,...o})}catch{}v(new Date)},[g,y]),[E,C]=w.useState(()=>n==="welcome"||p&&!x.welcomed?["welcome"]:n==="saved"?["home","explore","saved"]:n==="home"||n==="month"?["home"]:["home",n]),[I,b]=w.useState(0),R=E.at(-1),D=oi[R],[A,q]=w.useState(n==="month"),[O,F]=i?.split("-").map(Number)??[m.getFullYear(),m.getMonth()+1],[T,U]=w.useState(a),[$,le]=w.useState(null),[re,ye]=w.useState(()=>i??(n==="month"?j:null)),[ge,Re]=w.useState(()=>i?is(P(i),m):0),[Ss,Pe]=w.useState(0),[se,je]=w.useState(()=>(O-m.getFullYear())*12+F-1-m.getMonth()),[Y,Q]=w.useState(0),[vs,ws]=w.useState(null),[js,Me]=w.useState(null);w.useEffect(()=>{if(!js)return;const o=setTimeout(()=>Me(null),5e3);return()=>clearTimeout(o)},[js]);const[ia,bs]=w.useState(null),[oa,ua]=w.useState(u),[la,ca]=w.useState("short"),[da,Zs]=w.useState(f),[qe,Es]=w.useState(()=>r?{step:0,phase:"work",elapsed:0,completed:[],paused:!1,loading:!1,...r}:null),Ds=w.useRef(null),ma=w.useRef(null),Cs=w.useCallback(o=>{b(1),C(k=>[...k,o])},[]),pa=w.useCallback(()=>{b(-1),C(o=>o.length>1?o.slice(0,-1):o)},[]),ha=w.useCallback(()=>{b(-1),C(["home"])},[]),xe=w.useCallback((o,k,B)=>le({id:Date.now(),text:o,action:k,tone:B}),[]);w.useEffect(()=>{if(!$)return;const o=setTimeout(()=>le(null),$.action?4200:2600);return()=>clearTimeout(o)},[$]);const en=o=>ye(o===j?null:o),tn=V[x.focus+"-"+x.minutes]??V["body-20"],fa=pn(x,m,ge),sn=pn(x,m,0),ya=sn[pe(m)].sessions,ga=Array.from({length:14},(o,k)=>Ls(m,k+1)).flatMap(o=>Z(x,o,m)).find(o=>o.status==="planned"),nn=sn.flatMap(o=>o.sessions),xa=nn.length,ka=nn.filter(o=>o.status==="done").length,an={};for(const o of["top","bottom"])Number.isFinite(h?.[o])&&(an["--wk-safe-"+o]=h[o]+"px");function Sa(o,k,B,M){Zs({key:o,day:k,sessionId:B,forSchedule:M}),U(null),q(!1),Cs("complex")}function va(o){Ds.current={...Ds.current,planKey:o},b(-1),C(k=>k.slice(0,-2)),U("schedule")}function rn(o=tn.key,k=j,B=null,M){const H=k&&k<=j?k:j,ke=k===H&&M?M:Z(x,P(H),m).find(ee=>ee.key===o&&ee.status!=="done")?.id??crypto.randomUUID();Es({key:o,step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],day:H,sessionId:ke,paused:!1,loading:!0,...B}),y(ee=>({...ee,fresh:!1})),U(null),q(!1),Cs("player")}function wa(o){const k=Us(o);k&&rn(o.key,o.day,k,o.sessionId)}function ja(o,k,B){Zs({key:o,day:k,sessionId:B}),b(-1),C(M=>M.at(-2)==="complex"?M.slice(0,-1):[...M.slice(0,-1),"complex"])}function ba(o){const k=V[o.key];y(B=>{const M=Z(B,P(o.day),m).find(ee=>ee.id===o.sessionId)?.entry,H=B.history.filter(ee=>ee!==M),ke={day:o.day,key:o.key,sessionId:o.sessionId,completed:o.completed.length,total:k.moves.length,checkpoint:ea(o)};return{...B,fresh:!1,history:[ke,...H]}}),Es({...o,finished:!0,paused:!0}),U(null),b(1),C(["home","result"])}function Ea(){Me(null),re||ye(j),Q(0),je(re?(P(re).getFullYear()-m.getFullYear())*12+P(re).getMonth()-m.getMonth():0),q(!0)}function Da(){q(!1),ws(null),Me(null);const o=re===j?null:re;ye(o);const k=o?is(P(o),m):0;Pe(Math.sign(k-ge)),Re(k)}function Ca(o,k=null){const B=P(o);b(0),C(["home"]),ye(o),Me(k?{day:o,from:k.from}:null),Q(0),je((B.getFullYear()-m.getFullYear())*12+B.getMonth()-m.getMonth()),q(!0)}function Bs(o){const k=is(P(o),m);Pe(Math.sign(k-ge)),Re(k),en(o)}function Ns(o,k){return Z(x,P(o),m).filter(B=>(k?k.includes(B.id):B.status==="planned"||B.status==="missed")&&B.status!=="done")}function Ba(o,k="manage"){bs({day:o.day,ids:[o.id]}),U(k)}function on(o,k){y(B=>({...B,addedSessions:o.addedSessions,hiddenSessions:o.hiddenSessions,reminderUpdates:o.reminderUpdates,history:[...B.history.filter(M=>!k.some(H=>H.entry&&(M===H.entry||M.sessionId===H.id))),...k.flatMap(M=>M.entry?[M.entry]:[])]}))}function Na(o,k){const B=x,M=Ns(o,k?[k]:null)[0];M&&(y(H=>xn(fn(H,M),"cancelled",o,null,j,M)),U(null),K.warning(),xe("Занятие "+z(P(o))+" отменено",{label:"Вернуть",run:()=>on(B,[M])}))}function Fa(o){y(k=>{if(Z(k,P(o),m).length>=ne)return k;const B=He(k,o);if(!B)return k;const M={...k,cancelled:k.cancelled.filter(H=>H!==o),hiddenSessions:k.hiddenSessions.filter(H=>H!==B.sessionId),reminderUpdates:k.reminderUpdates.filter(H=>H.id!==B.id),fresh:!1};if(!Z(M,P(o),m).some(H=>H.id===B.sessionId)){const{sessionId:H,key:ke,oneOff:ee,reminder:Ue,movedFrom:Fs}=B;return Ps(M,o,{id:H,key:ke,oneOff:ee,reminder:Ue,movedFrom:Fs})}return M}),K.success(),xe("Занятие возвращено",void 0,"success")}function _a(o,k){const B=x,M=Ns(o.day,o.ids);if(!M.length||k<j||k===o.day||Z(x,P(k),m).length+M.length>ne)return!1;if(y(H=>M.reduce((ke,ee)=>{const{id:Ue,key:Fs,oneOff:La,reminder:Ia,entry:_s}=ee,Rs=Ps(fn(ke,ee),k,{id:Ue,key:Fs,oneOff:La,reminder:Ia,movedFrom:o.day});return(_s?.completed||_s?.checkpoint)&&(Rs.history=[{..._s,day:k,sessionId:Ue},...Rs.history]),xn(Rs,"moved",o.day,k,j,ee)},H)),U(null),ws(null),Bs(k),A){const H=P(k);je((H.getFullYear()-m.getFullYear())*12+H.getMonth()-m.getMonth())}return K.success(),xe("Перенесли на "+te(P(k)).toLowerCase(),{label:"Вернуть",run:()=>on(B,M)}),!0}function Ra(o){o<j||Z(x,P(o),m).length>=ne||(bs({day:o}),U("add"))}function Pa(o,k,B){const M="one-off:"+crypto.randomUUID();y(H=>Z(H,P(o),m).length<ne?Ps({...H,fresh:!1},o,{id:M,key:k,oneOff:!0,reminder:B}):H),U(null),Bs(o),K.success(),xe("Занятие добавлено на "+z(P(o)))}function Ma(o){const k=x.saved.includes(o);y(B=>({...B,saved:k?B.saved.filter(M=>M!==o):[...B.saved,o]})),xe(k?"Комплекс убран":"Комплекс сохранён",k?{label:"Вернуть",run:()=>y(B=>({...B,saved:B.saved.includes(o)?B.saved:[...B.saved,o]}))}:void 0,"success")}const un=Sr(x,m);function Ta(o){y(k=>k.readReminders.includes(o)?k:{...k,readReminders:[...k.readReminders.slice(-59),o]})}function Aa(){y(o=>({...o,readReminders:[...new Set([...o.readReminders,...un.map(k=>k.id)])].slice(-100)})),xe("Все уведомления прочитаны",void 0,"success")}const X={state:x,setState:y,today:m,todayKey:j,plan:tn,week:fa,todaysSessions:ya,upcoming:ga,weekPlanned:xa,weekDone:ka,go:Cs,back:pa,home:ha,sheet:T,setSheet:U,notify:xe,selected:re,setSelected:en,weekOffset:ge,setWeekOffset:Re,weekDir:Ss,setWeekDir:Pe,monthOffset:se,setMonthOffset:je,monthDir:Y,setMonthDir:Q,moving:vs,setMoving:ws,target:ia,setTarget:bs,view:da,run:qe,setRun:Es,startRun:rn,resumeRun:wa,finishRun:ba,openComplex:Sa,chooseScheduleComplex:va,returnToComplex:ja,openMonth:Ea,closeMonth:Da,manageSession:Ba,selectSessions:Ns,cancelSession:Na,restoreCancelled:Fa,moveSessions:_a,openAdd:Ra,commitExtra:Pa,toggleSaved:Ma,showWeekDay:Bs,exploreFilter:oa,setExploreFilter:ua,sort:la,setSort:ca,mediaState:S,screen:R,expanded:A,draft:Ds,pickerDraft:ma,dir:I,refresh:N,reminders:un,readReminder:Ta,readAllReminders:Aa,showCalendarDay:Ca,movedHint:js,setMovedHint:Me};return e.jsx(Ar,{reducedMotion:"user",children:e.jsx("div",{className:"wk-root wk-app","data-wide":c||void 0,style:an,children:e.jsxs("div",{className:"wk-app__frame",children:[e.jsxs(ie,{initial:!1,custom:I,children:[R==="home"&&e.jsx(fi,{app:X},"home"),R==="welcome"&&e.jsx(mi,{app:X},"welcome"),R==="explore"&&e.jsx(Di,{app:X},"explore"),R==="saved"&&e.jsx(Ci,{app:X},"saved"),R==="schedule-picker"&&e.jsx(Ri,{app:X},"schedule-picker"),R==="complex"&&e.jsx(Si,{app:X},"complex"),R==="player"&&qe&&e.jsx(vi,{app:X},"player"),R==="result"&&qe&&e.jsx(bi,{app:X},"result"),D&&e.jsx(D,{app:X},R)]}),e.jsx(ie,{children:A&&R==="home"&&e.jsx(ki,{app:X},"month")}),e.jsxs(ie,{children:[(T==="schedule"||T==="reminder-mode")&&e.jsx(Ei,{app:X},"schedule"),T==="pick"&&e.jsx(_i,{app:X},"pick"),(T==="manage"||T==="move")&&e.jsx(Pi,{app:X},"manage"),T==="confirm-cancel"&&e.jsx(Mi,{app:X},"confirm-cancel"),(T==="add"||T==="add-reminder"||T==="add-plan")&&e.jsx(Fi,{app:X},"add"),T==="sort"&&e.jsx(Bi,{app:X},"sort"),T==="collection-help"&&e.jsx(fe,{title:"Как выбрать комплекс",onClose:()=>U(null),footer:e.jsx(we,{primary:"Понятно",onPrimary:()=>U(null)}),children:e.jsxs("div",{children:[e.jsxs("p",{children:["10 минут — 3 упражнения.",e.jsx("br",{}),"15–20 минут — 4–5 упражнений."]}),e.jsx("p",{children:"Перед началом можно посмотреть технику."})]})},"collection-help"),T==="pause"&&qe&&e.jsx(Ti,{app:X},"pause"),T?.startsWith?.("technique:")&&e.jsx(Ai,{app:X,id:T.split(":")[1]},T)]}),e.jsx(ie,{children:$&&e.jsx(pi,{toast:$,onClose:()=>le(null)},$.id)})]})})})}function mi({app:t}){const s=()=>{t.setState(n=>({...n,welcomed:!0})),t.go("home")};return e.jsxs(he,{app:t,className:"wk-screen--welcome",children:[e.jsxs(ue,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[e.jsxs("div",{className:"wk-welcome__intro",children:[e.jsx("h1",{children:"Тренировки дома"}),e.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),e.jsxs("ul",{className:"wk-welcome__benefits",children:[e.jsx("li",{children:"10–20 минут"}),e.jsx("li",{children:"Без инвентаря"}),e.jsx("li",{children:"Дома"})]})]}),e.jsx("img",{className:"wk-welcome__image",src:ei,alt:""})]}),e.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:e.jsx(W,{block:!0,onClick:s,children:"К тренировкам"})})]})}function pi({toast:t,onClose:s}){return e.jsxs(J.div,{className:"wk-toast","data-tone":t.tone,role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:oe,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(n,a)=>{(a.offset.y>30||a.velocity.y>300)&&s()},children:[t.tone==="success"&&e.jsx("span",{className:"wk-toast__check",children:e.jsx(ps,{name:"check",size:14})}),e.jsx("span",{children:t.text}),t.action&&e.jsx("button",{type:"button",onClick:()=>{K.tap(),t.action.run(),s()},children:t.action.label})]})}function hi({app:t}){return e.jsxs("div",{className:"wk-topbar",children:[e.jsxs("span",{className:"wk-topbar__side",children:[e.jsx(me,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>t.go("profile")}),e.jsx(me,{icon:"profile-bell",label:"Уведомления",variant:"plain",onClick:()=>t.go("reminders"),"data-unread":t.reminders.some(s=>s.unread)||void 0})]}),e.jsx("h1",{children:"Тренировки"}),e.jsx("span",{className:"wk-topbar__side"})]})}function fi({app:t}){const{state:s,today:n,todayKey:a,week:r,weekOffset:i,setWeekOffset:l,weekDir:c,setWeekDir:h,selected:S,setSelected:f,openMonth:u}=t,p=!!s.schedule?.days?.length,d=!!He(s,a),v=S??a,m=!!S||i!==0;return e.jsxs(he,{app:t,className:"wk-screen--home",children:[e.jsxs("div",{className:"wk-home__head",children:[e.jsx(hi,{app:t}),e.jsx($a,{period:Za(r.map(j=>j.date)),days:r,selected:v,direction:c,expanded:t.expanded,onSelect:j=>f(j.key),onExpand:u,onPage:j=>{h(j),l(g=>g+j)},showToday:m,onToday:()=>{h(-Math.sign(i)),l(0),f(a)}})]}),e.jsx(Zn,{className:"wk-home__scroll",onRefresh:t.refresh,children:e.jsx("div",{className:"wk-screen__content",children:e.jsx(ie,{mode:"popLayout",initial:!1,children:e.jsx(J.div,{className:"wk-home__day",initial:{opacity:0,x:c>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:oe,children:v!==a?e.jsx(xi,{app:t,date:P(v),hasPlan:p}):p||d||t.todaysSessions.length>0?e.jsx(gi,{app:t}):e.jsx(yi,{app:t})},v===a?"today":v)})})})]})}function yi({app:t}){const{go:s,setSheet:n,openAdd:a,todayKey:r}=t;return e.jsxs(e.Fragment,{children:[e.jsx(lr,{image:Tr.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>n("schedule"),onOneOff:()=>a(r)}),e.jsx("div",{className:"wk-card wk-group",children:e.jsx(Be,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>s("explore")})})]})}const Ne=t=>t+" "+_e(t,"занятие","занятия","занятий"),Fe=(t,s)=>t.startRun(s.key,s.day,null,s.id);function Vs(t,s){const n=P(t.day),a=de(s)===t.day,r=V[t.key];return t.status==="done"?"Выполнено · "+(a?"сегодня":te(n).toLowerCase()):t.status==="partial"?"Выполнено "+t.entry.completed+" из "+r.moves.length+" · "+(a?"сегодня":z(n)):t.status==="missed"?"Пропущено · "+te(n).toLowerCase():t.movedFrom?"Перенесено · "+te(n).toLowerCase():a&&t.reminder&&t.reminder!=="off"?"Сегодня · "+(Number(t.reminder.split(":")[0])<12?"утром":"вечером")+", в "+t.reminder:t.oneOff&&!a?te(n)+" · разовое":zs(n,s)}function Ye({app:t,session:s,tone:n,overline:a,action:r,onClick:i,resume:l=!0}){const c=V[s.key],h=s.entry,S=l&&Us(h),f=s.status==="done"?c.minutes+" мин · "+h.completed+" из "+h.total+" упражнений":c.meta;return e.jsxs("div",{className:"wk-session-progress",children:[e.jsx(Un,{image:c.thumb,overline:a??Vs(s,t.today),title:c.title,caption:f,status:s.status,tone:n,action:r,onClick:i??(()=>t.openComplex(s.key,s.day,s.id))}),S&&e.jsx(Hn,{onResume:()=>t.resumeRun({...h,sessionId:s.id})})]})}function cs({app:t,profileFirst:s=!1}){const{go:n,state:a,openComplex:r}=t,i=a.history.find(l=>l.completed>=l.total);return e.jsxs("div",{className:"wk-card wk-group",children:[e.jsx(Be,{icon:s?"sort":"grid",title:s?"Подобрать другой комплекс":"Подборки тренировок",caption:s?void 0:"По времени и типу занятия",onClick:()=>n("explore")}),i&&!s&&e.jsx(Be,{icon:"refresh",title:"Повторить последнее занятие",caption:V[i.key].title,onClick:()=>r(i.key)}),e.jsx(Be,{icon:"profile",title:"Профиль и настройки",onClick:()=>n("profile")})]})}function He(t,s){return t.reminderUpdates.find(n=>n.type==="cancelled"&&n.from===s&&n.key)??(t.cancelled.includes(s)&&t.schedule?{sessionId:"schedule:"+s,key:t.schedule.key}:null)}function na({app:t,day:s,item:n}){const a=V[n.key],r=P(s);return e.jsxs(qn,{title:"Расписание",tag:"Отменено",onEdit:()=>t.setSheet("schedule"),editLabel:"Изменить",children:[e.jsx("h3",{className:"wk-title-sm",children:z(r)}),e.jsx(Un,{image:a.thumb,title:a.title,overline:"Отменено · "+te(r).toLowerCase(),caption:a.meta,tone:"muted",onClick:()=>t.openComplex(a.key)}),e.jsx("p",{className:"wk-secondary-sm",children:"Остальные занятия остаются в расписании."}),s>=t.todayKey&&e.jsx(W,{variant:"secondary",block:!0,onClick:()=>t.restoreCancelled(s),children:"Вернуть занятие"})]})}function ds({app:t}){return t.upcoming?e.jsxs("section",{className:"wk-section",children:[e.jsx("div",{className:"wk-section__head",children:e.jsx("h2",{children:"Ближайшее занятие"})}),e.jsx(Ye,{app:t,session:t.upcoming})]}):null}function gi({app:t}){const{state:s,today:n,todayKey:a,todaysSessions:r,upcoming:i,weekPlanned:l,weekDone:c,setSheet:h,go:S,openAdd:f,manageSession:u}=t,p=r.find(y=>y.status==="planned"),d=!r.length&&He(s,a);if(d)return e.jsxs(e.Fragment,{children:[e.jsx(na,{app:t,day:a,item:d}),e.jsx(ds,{app:t}),e.jsx(cs,{app:t,profileFirst:!0})]});const v=p&&V[p.key],m=r.length>1,j=!s.schedule&&p?.oneOff&&!m,g=p??i;if(s.fresh&&s.schedule&&!m){const y=g&&V[g.key];return e.jsxs(e.Fragment,{children:[e.jsx(ir,{days:s.schedule.days,perWeek:ci(s.schedule.days.length),onEdit:()=>h("schedule"),session:y&&{image:y.thumb,overline:Vs(g,n),title:y.title,caption:y.meta},onOpen:y?()=>t.openComplex(y.key,g.day,g.id):void 0,reminder:us(s).id==="off"?"Напоминания выключены":"Напомним "+us(s).label.toLowerCase(),onStart:p?()=>Fe(t,p):void 0}),s.limits!==""&&e.jsx(Yn,{title:s.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:s.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>S("limits"),children:s.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."})]})}const x=e.jsx(or,{done:c,total:l,kind:v?.focus,caption:m?"Сегодня "+Ne(r.length)+" · "+r.reduce((y,N)=>y+V[N.key].minutes,0)+" минут":v?(c?"Следующее":"Первое")+" — сегодня, "+v.minutes+" минут":i?"Следующее — "+zs(P(i.day),n).toLowerCase():"На этой неделе всё"});return e.jsxs(e.Fragment,{children:[!m&&!j&&x,e.jsxs("section",{className:"wk-section wk-section--sessions",children:[e.jsxs("div",{className:"wk-section__head",children:[e.jsxs("h2",{children:[j?"Расписание":"Сегодня",m?" · "+Ne(r.length):""]}),e.jsx("button",{type:"button",className:"wk-link",onClick:()=>h("schedule"),children:j?"Изменить":"Изменить план"})]}),j&&e.jsx("span",{className:"wk-day-card__tag",children:"Сегодня · разовое занятие"}),r.map(y=>y===p?e.jsx(ur,{image:v.thumb,overline:Vs(y,n),title:v.title,caption:v.meta,onOpen:()=>Fe(t,y),onMore:()=>u(y)},y.id):e.jsx(Ye,{app:t,session:y},y.id)),!r.length&&e.jsx("p",{className:"wk-secondary-sm",children:"Сегодня без тренировки"}),!j&&r.length<ne&&e.jsx(W,{variant:"secondary",block:!0,icon:"plus",onClick:()=>f(a),children:r.length?"Добавить ещё занятие":"Добавить занятие"})]}),m&&x,e.jsx(ds,{app:t}),e.jsx(cs,{app:t,profileFirst:j})]})}function xi({app:t,date:s,hasPlan:n}){const{state:a,today:r,todayKey:i,todaysSessions:l,setSheet:c,setTarget:h,manageSession:S,showWeekDay:f,openAdd:u}=t,p=de(s),d=Z(a,s,r),v=p<i,m=l.find(b=>b.status==="planned"),j=d.filter(b=>b.status==="missed"),g=d.filter(b=>b.status==="planned"),x=d.length===1?d[0]:null,y=!d.length&&He(a,p);if(y)return e.jsxs(e.Fragment,{children:[e.jsx(na,{app:t,day:p,item:y}),e.jsx(ds,{app:t}),e.jsx(cs,{app:t,profileFirst:!0})]});const N=g.length?"Расписание":z(s),E=()=>c("schedule"),C=m&&e.jsx(Be,{icon:"body",title:"Тренировка сегодня",caption:V[m.key].title+" · "+V[m.key].minutes+" мин",onClick:()=>f(i)}),I=()=>{h({day:p,ids:j.map(b=>b.id)}),c("move")};return e.jsxs(e.Fragment,{children:[d.length?e.jsxs("section",{className:"wk-section wk-section--sessions",children:[e.jsxs("div",{className:"wk-section__head",children:[e.jsx("h2",{children:N}),e.jsx("button",{type:"button",className:"wk-link",onClick:E,children:g.length?"Изменить":"Изменить план"})]}),x?.oneOff&&g.length>0&&e.jsxs("span",{className:"wk-day-card__tag",children:[z(s)," · разовое занятие"]}),d.map(b=>e.jsx(Ye,{app:t,session:b,action:j.length>1&&b.status==="missed"?e.jsx(W,{size:"compact",variant:"secondary",onClick:()=>Fe(t,b),children:"Сделать"}):g.length>1&&b.status==="planned"?e.jsx(me,{icon:"more",label:"Управлять занятием: "+V[b.key].title,size:36,onClick:()=>S(b)}):void 0},b.id)),x?.status==="missed"&&e.jsx(W,{block:!0,onClick:()=>Fe(t,x),children:"Сделать сейчас"}),j.length>0&&e.jsx(W,{variant:"secondary",block:!0,onClick:I,children:j.length===1?"Перенести на другой день":j.length===2?"Перенести оба занятия":"Перенести все занятия"}),x?.status==="planned"&&e.jsx(W,{block:!0,variant:"secondary",onClick:()=>S(x,x.oneOff&&!x.movedFrom?"confirm-cancel":"manage"),children:x.oneOff&&!x.movedFrom?"Отменить занятие":"Управлять занятием"}),!v&&d.length<ne&&e.jsx(W,{block:!0,variant:"secondary",onClick:()=>u(p),children:"Добавить ещё занятие"})]}):e.jsxs(qn,{title:N,onEdit:E,tag:z(s)+" · без тренировки",caption:n?"Обычные дни занятий · "+ta(a.schedule.days):"Расписание ещё не составлено",children:[!v&&e.jsx(W,{variant:"secondary",block:!0,onClick:()=>u(p),children:"Добавить занятие"}),C&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{className:"wk-divider"}),C]})]}),d.length>0&&C&&e.jsx("div",{className:"wk-card wk-group",children:C}),!d.length&&e.jsx(ds,{app:t}),e.jsx(cs,{app:t,profileFirst:g.length>0})]})}function ki({app:t}){const{state:s,today:n,todayKey:a,notify:r,selected:i,setSelected:l,monthOffset:c,setMonthOffset:h,monthDir:S,setMonthDir:f,moving:u,setMoving:p,closeMonth:d,manageSession:v,moveSessions:m,selectSessions:j,openAdd:g,movedHint:x,setMovedHint:y}=t,N=i??a,E=new Date(n.getFullYear(),n.getMonth()+c,1),C=nr(s,n,E.getFullYear(),E.getMonth()),I=P(N),b=Z(s,I,n),R=b[0],D=R&&V[R.key],A=He(s,N)||s.reminderUpdates.some(F=>F.type==="cancelled"&&F.from===N),q=F=>{y(null),f(F),h(T=>T+F)};function O(F){if(y(null),u){if(F.key<a||F.key===u.day){K.warning(),r("Выберите другой день");return}const T=j(u.day,u.ids).length;if(F.count+T>ne){K.warning(),r("На этот день можно запланировать до трёх занятий");return}p({...u,to:F.key,count:F.count})}l(F.key)}return e.jsxs(J.div,{className:"wk-month-layer",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[e.jsx("div",{className:"wk-month-layer__backdrop",onClick:d,"aria-hidden":"true"}),e.jsxs(J.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:oe,children:[e.jsx(me,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:d}),e.jsx(W,{size:"medium",variant:"secondary",className:"wk-on-surface",onClick:()=>{f(-Math.sign(c)),h(0),u||y(null),O({key:a,count:t.todaysSessions.length})},children:"Сегодня"})]}),e.jsx(ie,{children:u&&e.jsxs(Xa,{onCancel:()=>p(null),children:["Выберите новый день для занятия ",z(P(u.day))]},"banner")}),e.jsxs(J.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:oe,children:[e.jsx(Ja,{title:ar[E.getMonth()]+" "+E.getFullYear(),weeks:C,selected:N,onSelect:O,direction:S,attention:x&&{day:x.day,text:"Перенесли с "+z(P(x.from))+" на "+z(P(x.day))},onPrev:c>-6?()=>q(-1):void 0,onNext:c<12?()=>q(1):void 0}),e.jsx(J.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(F,T)=>{(T.offset.y<-50||T.velocity.y<-400)&&(K.tap(),d())},children:e.jsx(Ga,{expanded:!0,onClick:d})})]}),e.jsx(ue,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:u?u.to&&e.jsxs("div",{className:"wk-day-dock wk-move-confirm",children:[u.count>0&&e.jsxs("p",{className:"wk-move-warning",children:["На этот день уже запланировано ",Ne(u.count),"."]}),e.jsxs(W,{block:!0,onClick:()=>m(u,u.to),children:["Перенести на ",z(P(u.to))]})]}):e.jsx(Qa,{dayKey:N,variant:R?.status??"free",dateLabel:te(I)+(N===a?" · сегодня":""),title:A?"Занятие отменено":"Свободный день",caption:A?"Остальные занятия остаются в расписании":"Можно добавить разовое занятие",onAdd:!R&&N>=a?()=>g(N):void 0,children:D&&e.jsxs(e.Fragment,{children:[b.map(F=>e.jsx(Ye,{app:t,session:F,action:b.length>1&&F.status==="planned"?e.jsx(me,{icon:"more",label:"Управлять занятием: "+V[F.key].title,size:36,onClick:()=>v(F)}):void 0},F.id)),R.status==="planned"&&N===a&&e.jsx(W,{block:!0,onClick:()=>Fe(t,R),children:"Начать тренировку"}),b.length===1&&(R.status==="planned"||R.status==="missed")&&e.jsxs("div",{className:"wk-day-dock__pair",children:[e.jsx(W,{variant:"secondary",onClick:()=>v(R,"move"),children:"Перенести"}),R.status==="planned"?e.jsx(W,{variant:"secondary",onClick:()=>v(R,"confirm-cancel"),children:"Отменить"}):e.jsx(W,{onClick:()=>Fe(t,R),children:"Сделать сейчас"})]}),N>=a&&b.length<ne&&e.jsx(W,{variant:"secondary",block:!0,onClick:()=>g(N),children:"Добавить ещё занятие"})]})})})]})}function Si({app:t}){const{state:s,today:n,plan:a,back:r,setSheet:i,startRun:l,view:c,toggleSaved:h,notify:S,go:f}=t,u=V[c?.key]??a,p=c?.day?P(c.day):null,d=p&&Z(s,p,n).find(E=>E.id===c.sessionId),v=d&&Us(d.entry),m=d&&d.day>t.todayKey,j=w.useRef(null),{scrollY:g}=Zr({container:j}),x=Se(g,[0,300],[0,90]),y=Se(g,[-120,0,300],[1.15,1,1.04]),N=async()=>{try{if(mn.isEmbedded()){await mn.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:u.title,url:location.href});return}}catch{}S("Поделиться можно из приложения ВКонтакте")};return e.jsxs(he,{app:t,className:"wk-screen--complex",onBack:r,children:[e.jsxs(ue,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:j,children:[e.jsx(tr,{image:u.cover,title:u.title,onBack:r,onShare:N,liked:s.saved.includes(u.key),onLike:()=>h(u.key),overline:c?.forSchedule?"Подбор для расписания":p?zs(p,n):"Разовое занятие",imageStyle:{y:x,scale:y},tags:[{icon:"clock",label:u.minutes+" мин"},{label:u.moves.length+" "+_e(u.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),e.jsxs("section",{className:"wk-complex__sheet",children:[s.limits&&e.jsx(Yn,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>f("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),e.jsxs("div",{className:"wk-complex__head",children:[e.jsx("h2",{children:"Упражнения"}),e.jsxs("span",{className:"wk-caption",children:[u.moves.length," · ",u.minutes," мин"]})]}),u.moves.map((E,C)=>e.jsx(sr,{index:C,image:E.poster,title:E.name,dose:E.dose+" · ~"+E.estimate+" мин",onClick:()=>i("technique:"+E.id)},E.id))]})]}),e.jsx("div",{className:"wk-sticky-cta",children:c?.forSchedule?e.jsx(W,{block:!0,onClick:()=>t.chooseScheduleComplex(u.key),children:"Выбрать для расписания"}):m?e.jsx(W,{block:!0,onClick:()=>t.manageSession(d),children:"Управлять занятием"}):v?e.jsx(W,{block:!0,onClick:()=>t.resumeRun({...d.entry,sessionId:d.id}),children:"Продолжить тренировку"}):e.jsx(W,{block:!0,onClick:()=>d?.status==="done"?l(u.key):l(u.key,c?.day??void 0,null,c?.sessionId),children:d?.status==="done"?"Повторить тренировку":"Начать тренировку"})})]})}function vi({app:t}){const{run:s,setRun:n,finishRun:a,setSheet:r,sheet:i,mediaState:l,plan:c,returnToComplex:h}=t,[S,f]=w.useState(l),[u,p]=w.useState(null),d=V[s.key]??c,v=w.useMemo(()=>fs(d),[d]),m=v[Math.min(s.step,v.length-1)],j=Ks(v,s.completed,s.step),g=v[j],{move:x}=m,y=s.phase==="rest",N=y?g??m:m,E=!!N.move.seconds,C=s.reps??Rn(x).value,I=s.left??(y?ve:x.seconds??0),b=S??(s.loading?"loading":u===N.move.poster?"error":"ready"),R=s.paused||!!i||b!=="ready",D=()=>{f(void 0),p(null),n(Y=>({...Y,loading:!0}))},A=()=>h(d.key,s.day,s.sessionId),q=w.useRef(!1);w.useEffect(()=>{if(!s.loading)return;const Y=setTimeout(()=>n(Q=>({...Q,loading:!1})),600);return()=>clearTimeout(Y)},[s.loading,n]),w.useEffect(()=>{if(R||s.finished)return;const Y=setTimeout(()=>n(Q=>wi(Q,v)),1e3);return()=>clearTimeout(Y)},[s,R,v,n]),w.useEffect(()=>{s.done&&!s.finished&&a({...s,done:void 0})},[s,a]);const O=Y=>{K.select(),n(Q=>ji(Q,v,Y))},F=()=>{K.success(),n(Y=>ms(Y,v,!0))},T=()=>n(Y=>ms(Y,v,!1)),U=()=>{K.tap(),n(Y=>({...Y,phase:"work",step:j,left:null,reps:null}))},$=Y=>Y.reduce((Q,vs)=>Q+vs.estimate,0),le=$(d.moves.slice(m.index+(y?1:0)))/$(d.moves),re=Math.max(1,Math.round(Math.min(d.minutes-s.elapsed/60,d.minutes*le))),ye=!g||g.move.id===x.id&&m.index===d.moves.length-1,ge=d.moves.length+" "+_e(d.moves.length,"упражнение","упражнения","упражнений")+" · "+d.minutes+" мин",Re=os(s.elapsed)+" · "+(ye&&!y?"почти готово":"осталось ~"+re+" мин"),Ss=y?g?.index??m.index:m.index,Pe=y?0:E?(m.sideIndex+1-I/x.seconds)/m.sides:s.completed.includes(x.id)?1:.35,se=g,je=se&&se.move.id===N.move.id?"Затем":"Далее";return e.jsxs(he,{app:t,className:"wk-screen--player"+(b==="ready"?"":" wk-screen--player-unavailable"),children:[b==="ready"&&e.jsx("div",{className:"wk-player__artwork",children:e.jsx(yn,{image:N.move.poster,playing:!R,alt:N.move.name,onError:()=>p(N.move.poster)})}),e.jsx(mr,{title:b!=="ready"?d.title:y?"Отдых":`Упражнение ${m.index+1} из ${d.moves.length}`,subtitle:b!=="ready"?ge:Re,total:d.moves.length,current:Ss,value:Pe,onClose:b==="ready"?()=>r("pause"):A,onMore:b==="ready"?()=>r("pause"):void 0,closeLabel:b!=="ready"?"Закрыть":void 0}),e.jsxs(ue,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":b==="loading"||void 0,children:[e.jsxs(J.div,{className:"wk-player__stage",drag:b==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{q.current=!0},onDragEnd:(Y,Q)=>{setTimeout(()=>{q.current=!1},80),Ka(Q.offset.x,Q.velocity.x,70,500)&&(Q.offset.x<0?y?U():g?O(j):T():(s.step>0||y)&&O(y?s.step:s.step-1))},onTap:()=>{q.current||b!=="ready"||(K.tap(),r("pause"))},children:[b!=="ready"&&e.jsx(yn,{state:b}),y&&e.jsxs(J.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",N.index+1," из ",d.moves.length]}),se&&!y&&b==="ready"&&e.jsx(pr,{label:je,image:se.move.poster,title:se.move.id===N.move.id?se.side:se.move.name,dose:se.move.dose})]}),b==="loading"?e.jsx(hr,{}):b==="error"?e.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[e.jsx("h2",{className:"wk-player__name",children:d.title}),e.jsx("p",{className:"wk-secondary-sm",children:ge})]}):e.jsx("section",{className:"wk-player__sheet",children:e.jsx(ie,{mode:"wait",initial:!1,children:e.jsx(J.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:y?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",N.move.dose]}),e.jsx("h2",{className:"wk-player__name",children:N.move.name}),e.jsxs("div",{className:"wk-player__timer",children:[e.jsx(gn,{seconds:I,total:s.restTotal??ve,caption:"отдых"}),e.jsxs("div",{className:"wk-player__aside",children:[e.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",N.move.prep?" "+N.move.prep:""]}),e.jsx(W,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>n(Y=>({...Y,left:(Y.left??ve)+10,restTotal:(Y.restTotal??ve)+10})),children:"10 сек"})]})]})]}):e.jsxs(e.Fragment,{children:[m.side&&e.jsx("span",{className:"wk-caption",children:m.side}),e.jsx("h2",{className:"wk-player__name",children:x.name}),E?e.jsxs("div",{className:"wk-player__timer",children:[e.jsx(gn,{seconds:I,total:x.seconds,caption:"из "+os(x.seconds).replace(/^0/,"")}),e.jsxs("div",{className:"wk-player__aside",children:[e.jsx("p",{className:"wk-secondary-sm",children:x.tip}),e.jsx(W,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>n(Y=>({...Y,left:(Y.left??x.seconds)+10})),children:"10 сек"})]})]}):e.jsxs(e.Fragment,{children:[e.jsx(fr,{onClick:()=>r("technique:"+x.id),children:x.tip}),e.jsx(yr,{value:C,unit:"раз",label:Rn(x).label,onMinus:C>1?()=>n(Y=>({...Y,reps:C-1})):void 0,onPlus:()=>n(Y=>({...Y,reps:C+1}))})]})]})},s.step+s.phase)})})]}),b==="error"&&e.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[e.jsx(W,{block:!0,onClick:D,children:"Повторить"}),e.jsx(W,{block:!0,variant:"secondary",onClick:A,children:"Вернуться к комплексу"})]}),b==="ready"&&e.jsx("div",{className:"wk-player__footer",children:e.jsx(gr,{action:y?"Начать сейчас":E?s.paused?"Продолжить":"Пауза":ye&&!g?"Завершить":"Готово",variant:!y&&E&&!s.paused?"dark":"primary",onAction:y?U:E?()=>n(Y=>({...Y,paused:!Y.paused})):F,onPrev:s.step>0||y?()=>O(y?s.step:s.step-1):void 0,onNext:y?U:g?()=>O(j):T})})]})}function wi(t,s){const n={...t,elapsed:t.elapsed+1},a=s[t.step];if(t.phase==="rest"){const r=(t.left??ve)-1;return r===3&&K.tap(),r<=0?{...n,phase:"work",step:Ks(s,t.completed,t.step),left:null,reps:null,restTotal:null}:{...n,left:r}}if(a.move.seconds){const r=(t.left??a.move.seconds)-1;return r<=0?(K.success(),ms(n,s,!0)):{...n,left:r}}return n}function ms(t,s,n){const a=s[t.step],r=a.sideIndex===a.sides-1,i=n&&r?[...new Set([...t.completed,a.move.id])]:t.completed,l=Ks(s,i,t.step),c=s[l];return c?c.move.id===a.move.id?{...t,completed:i,step:l,phase:"work",left:null,reps:null}:{...t,completed:i,phase:"rest",left:ve,restTotal:ve,reps:null}:{...t,completed:i,done:!0}}function ji(t,s,n){const a=Math.max(0,Math.min(s.length-1,n));return{...t,step:a,phase:"work",left:null,reps:null,paused:!1}}function bi({app:t}){const{state:s,setState:n,home:a,run:r,resumeRun:i,toggleSaved:l,todaysSessions:c,weekDone:h,weekPlanned:S}=t,f=V[r.key],[u,p]=w.useState(null),[d,v]=w.useState([]),[m,j]=w.useState(!1),g=f.moves.length,x=r.completed.length,y=ea(r),N={day:r.day,key:r.key,sessionId:r.sessionId,completed:x,total:g,checkpoint:y},E=x===g?"done":y?"partial":"none",C=P(r.day),I=h,b=c.find(F=>F.status==="planned"&&F.id!==r.sessionId),R=E==="done"?[{value:f.minutes,label:"минут"},{value:x+"/"+g,label:"упражнений"},{value:I+" из "+(S||1),label:"за неделю"}]:[{value:x+"/"+g,label:"упражнений"},{value:Math.round(x/g*100)+"%",label:"комплекса"},{value:I+" из "+(S||1),label:"за неделю"}],D=u==="hard"&&!m,A=(F=u,T=d)=>{j(!0),K.success(),n(U=>({...U,history:U.history.map($=>(r.sessionId?$.sessionId===r.sessionId:$.day===r.day&&$.key===r.key)?{...$,load:F,reasons:T}:$)}))},q=F=>{p(F),F!=="hard"&&setTimeout(()=>A(F,[]),450)},O=e.jsx(W,{block:!0,variant:"tertiary",onClick:()=>l(f.key),children:s.saved.includes(f.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return e.jsxs(he,{app:t,className:"wk-screen--result",onBack:a,children:[e.jsxs("header",{className:"wk-navbar",children:[e.jsx(me,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:a}),e.jsx("h1",{children:"Результат"}),e.jsx("span",{})]}),e.jsxs(ue,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[e.jsxs("div",{className:"wk-screen__content",children:[e.jsx(ie,{initial:!1,children:!D&&e.jsxs(J.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:oe,children:[e.jsx(xr,{status:E,date:te(C),plan:f.title,metrics:R,completed:x,total:g,note:E==="done"?"Тренировка отмечена в календаре.":E==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),y&&e.jsx(Hn,{onResume:()=>i(N)})]},"card")}),!D&&E==="done"&&b&&e.jsxs("section",{className:"wk-card wk-result-next",children:[e.jsx("h2",{children:"Сегодня ещё одно занятие"}),e.jsx(Ye,{app:t,session:b,tone:"muted",overline:b.reminder&&b.reminder!=="off"?"Сегодня · в "+b.reminder+", можно раньше":"Сегодня"})]}),E!=="none"&&e.jsx(kr,{state:m?"thanks":u==="hard"?"details":"question",load:u,onLoad:q,reasons:d,onReason:F=>v(T=>T.includes(F)?T.filter(U=>U!==F):[...T,F])})]}),!D&&e.jsx("div",{className:"wk-result__incomplete-actions",children:O})]}),(E==="done"||D)&&e.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:D?e.jsx(W,{block:!0,onClick:()=>A(),children:"Готово"}):e.jsx(W,{block:!0,onClick:a,children:"К тренировкам"})})]})}function Ei({app:t}){const{state:s,setState:n,today:a,sheet:r,setSheet:i,notify:l,draft:c,pickerDraft:h,go:S,todayKey:f}=t,u=V[c.current?.planKey??s.schedule?.key]??t.plan,[p,d]=w.useState(c.current?.days??s.schedule?.days??[pe(a)]),[v,m]=w.useState(!!(s.schedule||c.current)),j=r==="reminder-mode",g=E=>{m(!0),d(C=>C.includes(E)?C.filter(I=>I!==E):[...C,E])},x=()=>{c.current=null,i(null)},y=()=>{const E=p.slice().sort();n(C=>{const I={days:E,key:u.key},b=C.schedule&&!C.scheduleVersions.some(R=>R.until===f)?[...C.scheduleVersions,{until:f,schedule:C.schedule}]:C.scheduleVersions;return{...C,schedule:I,scheduleVersions:b,scheduleStart:C.schedule?C.scheduleStart:f,focus:u.focus,minutes:u.minutes,fresh:!C.schedule}}),x(),K.success(),l("Расписание сохранено: "+li(p))},N=E=>{n(C=>({...C,reminderMode:E})),i("schedule")};return e.jsx(fe,{title:j?"Напоминания":"Расписание",onClose:x,divider:!1,onBack:j?()=>i("schedule"):void 0,footer:!j&&e.jsx(we,{primary:s.schedule?"Сохранить изменения":"Сохранить расписание",onPrimary:y,disabled:!p.length}),children:j?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Когда напомнить?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Напоминания появятся в разделе «Уведомления»."})]}),e.jsx(Br,{detailed:!0,selected:us(s).id,onSelect:N})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"В какие дни занимаемся?"}),e.jsx("p",{className:"wk-secondary-sm",children:s.schedule?"Сейчас "+s.schedule.days.length+" "+_e(s.schedule.days.length,"день","дня","дней")+" в неделю: "+ta(s.schedule.days)+". Изменения начнутся со следующего занятия.":"Рекомендуем 2–3 дня с перерывом между ними."})]}),e.jsxs("div",{className:"wk-weekday-block",children:[e.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:hs.map((E,C)=>e.jsx(_r,{label:E,fullLabel:Hs[C],selected:p.includes(C),onToggle:()=>g(C)},E))}),e.jsx(Rr,{active:!v&&!j&&p.length===1,column:pe(a)}),!p.length&&e.jsx("p",{className:"wk-caption wk-weekday-note",role:"status",children:"Выберите хотя бы один день"})]}),e.jsxs("div",{children:[e.jsx(Ve,{label:"Комплекс",value:u.title+" · "+u.minutes+" мин",image:u.cover,onClick:()=>{c.current={days:p,planKey:u.key},h.current=null,i(null),S("schedule-picker")}}),e.jsx(Ve,{label:"Напоминания",value:us(s).label,icon:"profile-bell",divider:!1,onClick:()=>i("reminder-mode")})]})]})})}function Ys({options:t,selected:s,onSelect:n}){const a=w.useId();return e.jsx("div",{className:"wk-sheet-choices",children:t.map(r=>e.jsx(Kn,{name:a,value:r.id,title:r.label??r.title,caption:r.caption,selected:s===r.id,onSelect:()=>{K.select(),n(r.id)},mark:!1},r.id))})}const $s=[{id:"short",label:"Сначала короткие",caption:"От 10 до 20 минут",compare:(t,s)=>t.minutes-s.minutes},{id:"long",label:"Сначала длинные",caption:"От 20 до 10 минут",compare:(t,s)=>s.minutes-t.minutes},{id:"easy",label:"Сначала простые",caption:"Меньше упражнений — легче начать",compare:(t,s)=>t.moves.length-s.moves.length},{id:"saved",label:"Сначала сохранённые",caption:"Комплексы, отмеченные сердечком",compare:(t,s,n)=>Number(n.includes(s.key))-Number(n.includes(t.key))}];function aa(t,s=t.sort){const{exploreFilter:n,state:a}=t,r=$s.find(i=>i.id===s).compare;return gs.filter(i=>n===10?i.minutes<=10:!n||i.focus===n).sort((i,l)=>r(i,l,a.saved)||i.minutes-l.minutes||l.focus.localeCompare(i.focus))}const ra=t=>t+" "+_e(t,"комплекс","комплекса","комплексов");function Di({app:t}){const{back:s,go:n,setSheet:a,exploreFilter:r,setExploreFilter:i,sort:l,openComplex:c}=t,h=aa(t),S=[[null,"Все"],[10,"До 10 мин"],["balance","Баланс"],["body","Всё тело"]];return e.jsxs(he,{app:t,className:"wk-screen--account",onBack:s,children:[e.jsx(qs,{title:"Подборки тренировок",onBack:s,action:e.jsx(me,{icon:"heart",variant:"plain",size:40,label:"Сохранённые комплексы",onClick:()=>n("saved")})}),e.jsxs("div",{className:"wk-explore-filters",role:"group","aria-label":"Фильтры подборок",children:[e.jsxs("button",{type:"button",className:"wk-explore-filter wk-explore-filter--sort",onClick:()=>a("sort"),"aria-haspopup":"dialog",children:[e.jsx(ps,{name:"sort",size:20}),$s.find(f=>f.id===l).label]}),e.jsx("span",{className:"wk-explore-filters__divider","aria-hidden":"true"}),S.map(([f,u])=>e.jsx("button",{type:"button",className:"wk-explore-filter","aria-pressed":r===f,onClick:()=>i(f),children:u},f??"all"))]}),e.jsxs(ue,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:[e.jsxs("section",{className:"wk-section",children:[e.jsx("div",{className:"wk-section__head",children:e.jsx("h2",{children:ra(h.length)})}),h.map(f=>e.jsx(Vn,{image:f.thumb,title:f.title,caption:f.meta,right:f.focus==="balance",onClick:()=>c(f.key)},f.key))]}),e.jsx("div",{className:"wk-card wk-group",children:e.jsx(Be,{icon:"info",title:"Как выбрать комплекс",onClick:()=>a("collection-help")})})]})]})}function Ci({app:t}){const{state:s,back:n,openComplex:a,toggleSaved:r}=t,i=s.saved.map(l=>V[l]).filter(Boolean);return e.jsxs(he,{app:t,className:"wk-screen--account",onBack:n,children:[e.jsx(qs,{title:"Сохранённые",onBack:n}),e.jsx(ue,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:i.length?e.jsx("section",{className:"wk-section",children:i.map(l=>e.jsx(Vn,{image:l.thumb,title:l.title,caption:l.meta,right:l.focus==="balance",onClick:()=>a(l.key),action:e.jsx(me,{icon:"heart",variant:"plain",label:"Убрать из сохранённых: "+l.title,size:40,className:"wk-collection-card__favorite",onClick:()=>r(l.key)})},l.key))}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-saved-empty",children:[e.jsx(ps,{name:"heart",size:32}),e.jsx("h2",{children:"Пока ничего не сохранено"}),e.jsx("p",{className:"wk-secondary-sm",children:"Нажмите на сердце в карточке комплекса, чтобы вернуться к нему позже."})]}),e.jsx(W,{block:!0,variant:"secondary",onClick:n,children:"К подборкам"})]})})]})}function Bi({app:t}){const[s,n]=w.useState(t.sort),a=()=>t.setSheet(null);return e.jsxs(fe,{title:"Сортировка",onClose:a,divider:!1,footer:e.jsx(we,{primary:"Показать "+ra(aa(t,s).length),onPrimary:()=>{t.setSort(s),a()}}),children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Как показать комплексы?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Фильтры останутся как есть"})]}),e.jsx(Ys,{options:$s,selected:s,onSelect:n})]})}const Pn=[{id:"09:00",label:"Утром, в 9:00"},{id:"19:00",label:"Вечером, в 19:00"},{id:"off",label:"Не напоминать"}],Ni=t=>t.startsWith("0")?t.slice(1):t;function Fi({app:t}){const{state:s,today:n,todayKey:a,selected:r,target:i,sheet:l,setSheet:c,commitExtra:h}=t,S=i?.day??r??a,f=P(S),u=S===a,p=Z(s,f,n),d=p[0]&&V[p[0].key],v=u&&!d&&!s.schedule,[m,j]=w.useState(u&&d?.focus==="body"?"balance":t.plan.focus),[g,x]=w.useState(v&&t.plan.minutes===10),[y,N]=w.useState(u&&d?"19:00":"09:00"),E=gs.find(O=>O.focus===m),C=g?V[m+"-10"]:E,I=l==="add-plan",b=l==="add-reminder",R=u&&d,D=zn.map(O=>R?{...O,caption:O.id===d.focus?"Повторить ещё раз":O.id==="balance"?"Мягко разгрузит после силового":O.caption}:O);u&&d?.focus==="body"&&D.reverse();const A=()=>c(null),q=v?"Разовое занятие":u?d?"Ещё одно занятие":"Занятие на сегодня":"Занятие на "+z(f);return e.jsx(fe,{title:b?"Напоминание":I?"Подобрать комплекс":q,onClose:A,onBack:b||I?()=>c("add"):void 0,divider:!1,footer:!b&&e.jsx(we,{primary:I?"Выбрать комплекс":v?"Добавить занятие":"Добавить на "+(u?"сегодня":z(f)),disabled:p.length>=ne,onPrimary:()=>I?c("add"):h(S,C.key,y)}),children:b?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Когда напомнить?"})}),e.jsx(Ys,{options:Pn,selected:y,onSelect:O=>{N(O),c("add")}})]}):v&&!I?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsxs("h3",{children:["Занятие на ",z(f),", ",Hs[pe(f)]]}),e.jsx("p",{className:"wk-secondary-sm",children:"Только на этот день. Недельный план не изменится."})]}),e.jsxs("div",{children:[e.jsx(Ve,{label:"Комплекс",value:C.title+" · "+C.minutes+" мин",icon:"body",onClick:()=>c("add-plan")}),e.jsx(Ve,{label:"Напоминание",value:Pn.find(O=>O.id===y).label,icon:"profile-bell",onClick:()=>c("add-reminder"),divider:!1})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:I?"Что хотите потренировать?":u?"Что добавим на сегодня?":"Что потренируем?"}),e.jsx("p",{className:"wk-secondary-sm",children:I?"Все комплексы — дома и без инвентаря":d?"Уже есть: "+p.map(O=>V[O.key].title+" · "+V[O.key].minutes+" мин").join(", "):u?"Разовое занятие на сегодня":"Только "+rr[pe(f)]+" — недельный план не изменится"})]}),e.jsx(Ys,{options:D,selected:m,onSelect:j}),e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Сколько есть времени?"})}),e.jsxs("div",{className:"wk-segmented",role:"group","aria-label":"Длительность",children:[e.jsx("button",{type:"button","aria-pressed":g,onClick:()=>{K.select(),x(!0)},children:"10 минут"}),e.jsxs("button",{type:"button","aria-pressed":!g,onClick:()=>{K.select(),x(!1)},children:[E.minutes," минут"]})]}),!I&&e.jsx(Ve,{label:"Напоминание",value:y==="off"?"Не напоминать":(u?"Сегодня":z(f))+" в "+Ni(y),icon:"profile-bell",onClick:()=>c("add-reminder"),divider:!1})]})})}function _i({app:t}){const{state:s,setSheet:n,openComplex:a}=t,[r,i]=w.useState(s.focus),[l,c]=w.useState(s.minutes),h=gs.find(u=>u.focus===r),S=l===10?10:h.minutes,f=w.useId();return e.jsxs(fe,{title:"Подобрать комплекс",divider:!1,onClose:()=>n(null),footer:e.jsx(we,{primary:"Посмотреть комплекс",onPrimary:()=>a(r+"-"+S,null)}),children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Что хотите потренировать?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),e.jsx("div",{children:[...zn].reverse().map(u=>e.jsx(Kn,{name:f,value:u.id,title:u.title,caption:u.caption,selected:r===u.id,onSelect:()=>{K.select(),i(u.id)}},u.id))}),e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Сколько есть времени?"})}),e.jsxs("div",{className:"wk-chip-row",children:[e.jsx(Is,{selected:S===10,onClick:()=>c(10),children:"10 минут"}),e.jsxs(Is,{selected:S!==10,onClick:()=>c(h.minutes),children:[h.minutes," минут"]})]})]})}function Ri({app:t}){const{back:s,setSheet:n,openComplex:a,draft:r,pickerDraft:i}=t,[l,c]=w.useState(i.current?.key??r.current?.planKey??t.plan.key),[h,S]=w.useState(i.current?.filter??null),f=V[l],u=!h||f.minutes===h,p=w.useId(),d=()=>{s(),n("schedule")},v=g=>{S(g),i.current={key:l,filter:g}},m=g=>{c(g),i.current={key:g,filter:h}},j=()=>{r.current={...r.current,planKey:l},d()};return e.jsxs(he,{app:t,className:"wk-screen--account",onBack:d,children:[e.jsx(qs,{onBack:d}),e.jsxs(ue,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[e.jsxs("div",{className:"wk-schedule-picker__intro",children:[e.jsx("h1",{children:"Выберите комплекс"}),e.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),e.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(g=>e.jsx(Is,{selected:h===g,onClick:()=>v(g),children:g?g+" мин":"Все"},g??"all"))}),e.jsx("div",{className:"wk-schedule-picker__list",children:gs.filter(g=>!h||g.minutes===h).map(g=>e.jsx(er,{name:p,value:g.key,title:g.title,image:ii[g.key],minutes:g.minutes,meta:g.meta.split(" · ")[1]+" · "+(g.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:g.key===l,onSelect:()=>m(g.key),onPreview:()=>a(g.key,null,null,!0)},g.key))})]}),e.jsx("div",{className:"wk-sticky-cta",children:e.jsx(W,{block:!0,disabled:!u,onClick:j,children:u?`Выбрать · ${f.minutes} мин`:"Выберите комплекс"})})]})}function Pi({app:t}){const{state:s,today:n,todayKey:a,setSheet:r,sheet:i,target:l,setMoving:c,moveSessions:h,selectSessions:S,openMonth:f,expanded:u}=t,p=l?.day??a,d=P(p),v=i==="move",[m,j]=w.useState(null),g=S(p,l?.ids),x=g[0],y=x&&V[x.key],N={day:p,ids:g.map(A=>A.id)},E=g.length>1,C=p<a?n:Ls(d,1),I=Array.from({length:3},(A,q)=>Ls(C,q)),b=I.every(A=>is(A,d)===0),R=m?Z(s,P(m),n).length:0,D=()=>r(null);return e.jsxs(fe,{title:v?E?"Перенести занятия":"Перенести занятие":te(d),onClose:D,divider:!1,onBack:v&&!E?()=>{j(null),r("manage")}:void 0,footer:v&&e.jsx(we,{primary:m?"Перенести на "+z(P(m)):"Выберите день",disabled:!m||!x,onPrimary:()=>h(N,m)}),children:[y?e.jsx(Pr,{image:y.thumb,overline:v?te(d):void 0,title:E?Ne(g.length):y.title,caption:E?g.map(A=>V[A.key].title).join(" · "):(x.status==="missed"?"Пропущено · ":"Запланировано · ")+y.minutes+" мин"}):e.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."}),x&&(v?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"На какой день?"}),e.jsx("p",{className:"wk-secondary-sm",children:b?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),e.jsxs("div",{className:"wk-date-options",children:[I.map(A=>{const q=de(A),O=Z(s,A,n).length,F=O+g.length>ne;return e.jsx(kn,{weekday:hs[pe(A)],date:A.getDate(),state:F?"busy":m===q?"selected":"free",note:O?Ne(O):void 0,onClick:()=>j(q)},q)}),e.jsx(kn,{state:"other",onClick:()=>{D(),c(N),u||f()}})]}),R>0&&e.jsxs("p",{className:"wk-move-warning",children:[e.jsx(ps,{name:"info",size:18}),"На ",z(P(m))," уже запланировано ",Ne(R),"."]})]}):e.jsxs("div",{className:"wk-action-list",children:[e.jsx(Sn,{icon:"reminder-calendar",title:"Перенести на другой день",caption:"Покажем ближайшие дни",onClick:()=>r("move")}),e.jsx(Sn,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>t.manageSession(x,"confirm-cancel")})]}))]})}function Mi({app:t}){const s=t.target?.day??t.todayKey,n=t.selectSessions(s,t.target?.ids)[0],a=()=>t.setSheet(null);return n?e.jsxs(Mr,{title:"Отменить занятие "+z(P(s))+"?",onCancel:a,onConfirm:()=>t.cancelSession(s,n.id),children:[te(P(s))," · ",V[n.key].title,". Остальные дни плана останутся."]}):null}function Ti({app:t}){const{run:s,setRun:n,setSheet:a,finishRun:r}=t,i=V[s.key],l=fs(i),c=l[s.step],h=s.left??c.move.seconds,S=()=>{a(null),n(f=>({...f,paused:!1}))};return e.jsx(fe,{onClose:S,label:"Тренировка на паузе",header:e.jsxs("header",{className:"wk-pause-header",children:[e.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),e.jsx("h2",{children:"Тренировка на паузе"}),e.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",c.index+1," из ",i.moves.length," · прошло ",os(s.elapsed),c.move.seconds&&s.phase==="work"?" · таймер остановлен на "+os(h).replace(/^0/,""):""]})]}),footer:e.jsxs(ue,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[e.jsx(W,{block:!0,onClick:S,children:"Продолжить"}),e.jsx(W,{block:!0,variant:"secondary",onClick:()=>{a(null),n(f=>({...f,phase:"work",left:null,reps:null,paused:!1}))},children:"Начать упражнение заново"}),e.jsx(W,{block:!0,variant:"secondary",onClick:()=>{a(null),n(f=>({...ms(f,l,!1),paused:!1}))},children:"Пропустить упражнение"}),e.jsx(W,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>r(s),children:"Завершить тренировку"})]})})}function Ai({app:t,id:s}){const{setSheet:n}=t,a=Object.values(V).flatMap(r=>r.moves).find(r=>r.id===s);return e.jsxs(fe,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>n(null),footer:e.jsx(we,{primary:"Понятно",onPrimary:()=>n(null)}),children:[e.jsxs("div",{className:"wk-technique__heading",children:[e.jsx("h3",{children:a.name}),e.jsx("p",{className:"wk-secondary-sm",children:a.dose})]}),e.jsx("img",{className:"wk-technique__media",src:a.poster,alt:a.name}),e.jsx("ol",{className:"wk-technique__steps",children:a.steps.map((r,i)=>e.jsx(J.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...oe,delay:.1+i*.05},children:r},r))})]})}sa.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},initialFilter:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const G="2026-12-03",_={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},Xs={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},Li={..._,history:[],fresh:!0},Js={..._,history:[{day:G,key:"body-20",completed:5,total:5},..._.history]},Gs={key:"body-20",day:G,sessionId:"schedule:"+G},xs={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},Qs={..._,addedSessions:{[G]:[xs]}},Ii={reminderUpdates:[{id:"streak-example",type:"streak",created:G,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:_.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},ae={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:G,sessionId:Gs.sessionId,paused:!1,loading:!1},ks=t=>({...ae,completed:t,finished:!0,paused:!0}),Qi={title:"Сценарии/Мини-приложение",component:sa,decorators:[za],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:G,persist:!1,insets:{top:47,bottom:34}}},L=t=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+t+")"}}}),Xe={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:L("225-46")},Je={name:"1.2 · Главная до настройки",args:{initialState:{}}},Ge={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},Te={name:"1.4 · Сегодня и завтра",args:{initialState:_},parameters:L("229-362")},Qe={name:"1.8 · План готов",args:{initialState:Li}},Ze={name:"1.9 · Месяц",args:{initialState:_,initialScreen:"month"}},et={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},tt={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:_},parameters:L("230-7038")},Ae={name:"2.1 · Комплекс",args:{initialState:_,initialScreen:"complex",initialView:Gs},parameters:L("849-15315")},st={name:"2.11 · Комплекс · прокрутка до упражнений",args:Ae.args,parameters:L("849-15430"),play:({canvasElement:t})=>{const s=t.querySelector(".wk-complex__scroll");s&&(s.scrollTop=s.scrollHeight)}},Le={name:"2.2 · Упражнение на повторы",args:{initialState:_,initialScreen:"player",initialRun:ae}},nt={name:"2.3 · Отдых между упражнениями",args:{initialState:_,initialScreen:"player",initialRun:{...ae,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},at={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:_,initialRun:{...ae,step:1,elapsed:151,completed:["1689"]}},parameters:L("858-15747")},rt={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:_,initialRun:{...ae,step:2,elapsed:340,completed:["1689","3132"]}},parameters:L("858-15810")},it={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:_,initialRun:{...ae,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:L("858-15874")},ot={name:"2.7 · Упражнение на время",args:{initialState:_,initialScreen:"player",initialRun:{...ae,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},ut={name:"2.18 · Пауза",args:{initialState:_,initialScreen:"player",initialSheet:"pause",initialRun:{...ae,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},lt={name:"2.13 · Тренировка загружается",args:{initialState:_,initialScreen:"player",initialRun:ae,mediaState:"loading"}},ct={name:"2.12 · Тренировка не загрузилась",args:{initialState:_,initialScreen:"player",initialRun:ae,mediaState:"error"}},dt={name:"2.8 · Результат и оценка",args:{initialState:Js,initialScreen:"result",initialRun:ks(["1689","3132","0659","1373","1407"])}},mt={name:"2.9 · Занятие выполнено",args:{initialState:Js}},pt={name:"2.14 · Занятие без выполнения",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:ks([])}},ht={name:"2.15 · Частично выполнено",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:ks(["1689","3132"])}},ft={name:"3.2 · Свободный день",args:{initialState:_,initialScreen:"month",initialSelected:"2026-12-07"},parameters:L("846-14190")},yt={name:"3.13 · Выбран свободный день",args:{initialState:_,initialSelected:"2026-12-05"}},gt={name:"3.11 · Следующая неделя",args:{initialState:_,initialSelected:"2026-12-10"}},xt={name:"4.1 · Управление занятием",args:{initialState:_,initialSheet:"manage"}},Ie={name:"4.2 · Перенос занятия",args:{initialState:_,initialSheet:"move"}},kt={name:"6.3 · Техника упражнения",args:{initialState:_,initialScreen:"complex",initialView:Gs,initialSheet:"technique:1689"},parameters:{...L("230-7284"),hideStatus:!0}},St={name:"Безопасные отступы VK",args:{initialState:_,insets:{top:44,bottom:34}}},vt={name:"Широкое окно",parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{height:"100vh"},children:e.jsx(t,{})})],args:{initialState:_,wide:!0,insets:{top:0,bottom:0}}},Oe={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:_},parameters:L("230-9759")},wt={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:Xs}},jt={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},bt={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},Et={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:Xs}},Dt={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},Ct={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},Bt={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},Nt={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:Xs}},We={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:Ii},parameters:L("230-5320")},Ft={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:_}},_t={name:"8.3 · Напоминания выключены",args:{initialScreen:"reminders",initialState:{reminderMode:"off"}}},Rt={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},Pt={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:_}},Mt={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{..._,moved:{[G]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:G,to:"2026-12-06",created:G}]}}},Tt={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{..._,cancelled:[G],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:G,to:null,created:G}]}}},At={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},Lt={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{height:560,maxWidth:360},children:e.jsx(t,{})})],args:{...Le.args,insets:{top:0,bottom:16}}},It={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:_,initialSheet:"add"},parameters:L("997-17653")},Ot={name:"1.19 · Два занятия сегодня",args:{initialState:Qs},parameters:L("998-17994")},Wt={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:Qs,initialScreen:"month"},parameters:L("1003-18848")},Vt={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...Qs,history:Js.history},initialScreen:"result",initialRun:ks(["1689","3132","0659","1373","1407"])},parameters:L("998-18257")},Yt={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:_,initialSelected:"2026-12-05",initialSheet:"add"},parameters:L("997-17799")},Ht={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{..._,addedSessions:{"2026-12-05":[{...xs,key:"body-20",reminder:"09:00"}]}}},parameters:L("998-18362")},qt={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{..._,addedSessions:{"2026-12-10":[xs]}}},parameters:L("998-18534")},Ut={name:"4.6 · Перенос на день с другим занятием",args:Ie.args,parameters:L("229-1867"),play:async({canvas:t,userEvent:s})=>{const n=await t.findByRole("button",{name:"Пт 4 1 занятие"});await s.click(n),n.blur()}},Kt={name:"4.8 · Подтверждение отмены занятия",args:{...Te.args,initialSheet:"confirm-cancel"},parameters:L("229-2669")},ce={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:_},parameters:L("230-8721")},zt={name:"6.15 · Подборки · до 10 минут",args:{...ce.args,initialFilter:10},parameters:L("230-9515")},$t={name:"6.16 · Подборки · баланс",args:{...ce.args,initialFilter:"balance"},parameters:L("230-9611")},Xt={name:"6.18 · Сортировка подборок",args:{...ce.args,initialSheet:"sort"},parameters:L("996-17708")},Jt={name:"8.5 · Все уведомления прочитаны",args:We.args,parameters:L("1002-18873"),play:async({canvas:t,userEvent:s})=>{await s.click(await t.findByRole("button",{name:"Прочитать все"})),await t.findByText("Все уведомления прочитаны")}},Gt={name:"9.10 · Расписание из профиля",args:{...Oe.args,initialSheet:"schedule"},parameters:L("999-18599")},Qt={name:"1.6 · Первое разовое занятие",args:{initialState:{},initialSheet:"add"},parameters:L("230-8213")},Zt={name:"1.7 · Разовое занятие сегодня добавлено",args:{initialState:{addedSessions:{[G]:[{...xs,key:"body-20",reminder:"09:00"}]}}},parameters:L("230-8361")},es={name:"4.9 · Занятие отменено",args:{initialState:{..._,cancelled:[G],fresh:!1}},parameters:L("230-45")},ts={name:"6.17 · Как выбрать комплекс",args:{...ce.args,initialSheet:"collection-help"},parameters:L("230-9707")},ss={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{..._,saved:["body-20","balance-10"]}},parameters:L("230-5182")},ns={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:L("230-5287")},as={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{..._,saved:["body-20"]}},parameters:L("230-5251"),play:async({canvas:t,userEvent:s})=>{await s.click(await t.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await t.findByText("Пока ничего не сохранено")}},Zi=["Welcome","FirstVisit","Schedule","Today","PlanReady","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreBalance","ExploreSort","RemindersRead","ProfileSchedule","FirstOneOff","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved"];Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: '1.1 · Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: layout('225-46')
}`,...Xe.parameters?.docs?.source}}};Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  }
}`,...Je.parameters?.docs?.source}}};Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  }
}`,...Ge.parameters?.docs?.source}}};Te.parameters={...Te.parameters,docs:{...Te.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...Te.parameters?.docs?.source}}};Qe.parameters={...Qe.parameters,docs:{...Qe.parameters?.docs,source:{originalSource:`{
  name: '1.8 · План готов',
  args: {
    initialState: fresh
  }
}`,...Qe.parameters?.docs?.source}}};Ze.parameters={...Ze.parameters,docs:{...Ze.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...Ze.parameters?.docs?.source}}};et.parameters={...et.parameters,docs:{...et.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...et.parameters?.docs?.source}}};tt.parameters={...tt.parameters,docs:{...tt.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...tt.parameters?.docs?.source}}};Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...Ae.parameters?.docs?.source}}};st.parameters={...st.parameters,docs:{...st.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...st.parameters?.docs?.source}}};Le.parameters={...Le.parameters,docs:{...Le.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...Le.parameters?.docs?.source}}};nt.parameters={...nt.parameters,docs:{...nt.parameters?.docs,source:{originalSource:`{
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
}`,...nt.parameters?.docs?.source}}};at.parameters={...at.parameters,docs:{...at.parameters?.docs,source:{originalSource:`{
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
}`,...at.parameters?.docs?.source}}};rt.parameters={...rt.parameters,docs:{...rt.parameters?.docs,source:{originalSource:`{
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
}`,...rt.parameters?.docs?.source}}};it.parameters={...it.parameters,docs:{...it.parameters?.docs,source:{originalSource:`{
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
}`,...it.parameters?.docs?.source}}};ot.parameters={...ot.parameters,docs:{...ot.parameters?.docs,source:{originalSource:`{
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
}`,...ot.parameters?.docs?.source}}};ut.parameters={...ut.parameters,docs:{...ut.parameters?.docs,source:{originalSource:`{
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
}`,...ut.parameters?.docs?.source}}};lt.parameters={...lt.parameters,docs:{...lt.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Тренировка загружается',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  }
}`,...lt.parameters?.docs?.source}}};ct.parameters={...ct.parameters,docs:{...ct.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...ct.parameters?.docs?.source}}};dt.parameters={...dt.parameters,docs:{...dt.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...dt.parameters?.docs?.source}}};mt.parameters={...mt.parameters,docs:{...mt.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...mt.parameters?.docs?.source}}};pt.parameters={...pt.parameters,docs:{...pt.parameters?.docs,source:{originalSource:`{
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
}`,...pt.parameters?.docs?.source}}};ht.parameters={...ht.parameters,docs:{...ht.parameters?.docs,source:{originalSource:`{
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
}`,...ht.parameters?.docs?.source}}};ft.parameters={...ft.parameters,docs:{...ft.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...ft.parameters?.docs?.source}}};yt.parameters={...yt.parameters,docs:{...yt.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...yt.parameters?.docs?.source}}};gt.parameters={...gt.parameters,docs:{...gt.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,...gt.parameters?.docs?.source}}};xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,...xt.parameters?.docs?.source}}};Ie.parameters={...Ie.parameters,docs:{...Ie.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...Ie.parameters?.docs?.source}}};kt.parameters={...kt.parameters,docs:{...kt.parameters?.docs,source:{originalSource:`{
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
}`,...kt.parameters?.docs?.source}}};St.parameters={...St.parameters,docs:{...St.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...St.parameters?.docs?.source}}};vt.parameters={...vt.parameters,docs:{...vt.parameters?.docs,source:{originalSource:`{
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
}`,...vt.parameters?.docs?.source}}};Oe.parameters={...Oe.parameters,docs:{...Oe.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...Oe.parameters?.docs?.source}}};wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...wt.parameters?.docs?.source}}};jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...jt.parameters?.docs?.source}}};bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...bt.parameters?.docs?.source}}};Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...Et.parameters?.docs?.source}}};Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...Dt.parameters?.docs?.source}}};Ct.parameters={...Ct.parameters,docs:{...Ct.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...Ct.parameters?.docs?.source}}};Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...Bt.parameters?.docs?.source}}};Nt.parameters={...Nt.parameters,docs:{...Nt.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...Nt.parameters?.docs?.source}}};We.parameters={...We.parameters,docs:{...We.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...We.parameters?.docs?.source}}};Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  }
}`,...Ft.parameters?.docs?.source}}};_t.parameters={..._t.parameters,docs:{..._t.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      reminderMode: 'off'
    }
  }
}`,..._t.parameters?.docs?.source}}};Rt.parameters={...Rt.parameters,docs:{...Rt.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...Rt.parameters?.docs?.source}}};Pt.parameters={...Pt.parameters,docs:{...Pt.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...Pt.parameters?.docs?.source}}};Mt.parameters={...Mt.parameters,docs:{...Mt.parameters?.docs,source:{originalSource:`{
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
}`,...Mt.parameters?.docs?.source}}};Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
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
}`,...Tt.parameters?.docs?.source}}};At.parameters={...At.parameters,docs:{...At.parameters?.docs,source:{originalSource:`{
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
}`,...At.parameters?.docs?.source}}};Lt.parameters={...Lt.parameters,docs:{...Lt.parameters?.docs,source:{originalSource:`{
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
}`,...Lt.parameters?.docs?.source}}};It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...It.parameters?.docs?.source}}};Ot.parameters={...Ot.parameters,docs:{...Ot.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...Ot.parameters?.docs?.source}}};Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...Wt.parameters?.docs?.source}}};Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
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
}`,...Vt.parameters?.docs?.source}}};Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...Yt.parameters?.docs?.source}}};Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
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
}`,...Ht.parameters?.docs?.source}}};qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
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
}`,...qt.parameters?.docs?.source}}};Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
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
}`,...Ut.parameters?.docs?.source}}};Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...Kt.parameters?.docs?.source}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: layout('230-8721')
}`,...ce.parameters?.docs?.source}}};zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...zt.parameters?.docs?.source}}};$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...$t.parameters?.docs?.source}}};Xt.parameters={...Xt.parameters,docs:{...Xt.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: layout('996-17708')
}`,...Xt.parameters?.docs?.source}}};Jt.parameters={...Jt.parameters,docs:{...Jt.parameters?.docs,source:{originalSource:`{
  name: '8.5 · Все уведомления прочитаны',
  args: Reminders.args,
  parameters: layout('1002-18873'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Прочитать все'
    }));
    await canvas.findByText('Все уведомления прочитаны');
  }
}`,...Jt.parameters?.docs?.source}}};Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
  name: '9.10 · Расписание из профиля',
  args: {
    ...Profile.args,
    initialSheet: 'schedule'
  },
  parameters: layout('999-18599')
}`,...Gt.parameters?.docs?.source}}};Qt.parameters={...Qt.parameters,docs:{...Qt.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Первое разовое занятие',
  args: {
    initialState: {},
    initialSheet: 'add'
  },
  parameters: layout('230-8213')
}`,...Qt.parameters?.docs?.source}}};Zt.parameters={...Zt.parameters,docs:{...Zt.parameters?.docs,source:{originalSource:`{
  name: '1.7 · Разовое занятие сегодня добавлено',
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
}`,...Zt.parameters?.docs?.source}}};es.parameters={...es.parameters,docs:{...es.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today],
      fresh: false
    }
  },
  parameters: layout('230-45')
}`,...es.parameters?.docs?.source}}};ts.parameters={...ts.parameters,docs:{...ts.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: layout('230-9707')
}`,...ts.parameters?.docs?.source}}};ss.parameters={...ss.parameters,docs:{...ss.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...ss.parameters?.docs?.source}}};ns.parameters={...ns.parameters,docs:{...ns.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...ns.parameters?.docs?.source}}};as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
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
}`,...as.parameters?.docs?.source}}};export{Yt as AddFuture,It as AddToday,Ht as AddedFuture,it as CalfRaises,Kt as CancelWorkout,es as CancelledDay,Ae as Complex,st as ComplexExercises,qt as DoubleMissed,Wt as DoubleMonth,Ot as DoubleToday,Lt as ExerciseElastic,ce as Explore,$t as ExploreBalance,ts as ExploreHelp,zt as ExploreShort,Xt as ExploreSort,Qt as FirstOneOff,Zt as FirstOneOffAdded,Je as FirstVisit,yt as FreeDay,bt as LimitsEdit,jt as LimitsEmpty,Dt as LimitsNone,Et as LimitsSaved,xt as Manage,Bt as MeasurementsEdit,Ct as MeasurementsEmpty,Nt as MeasurementsSaved,Ze as Month,Ie as Move,Ut as MoveOccupied,gt as NextWeek,pt as None,ht as Partial,ut as Pause,et as Pick,Qe as PlanReady,Le as Player,ct as PlayerError,lt as PlayerLoading,Oe as Profile,wt as ProfileSaved,Gt as ProfileSchedule,Tt as ReminderCancelled,Pt as ReminderMode,Mt as ReminderMoved,Ft as ReminderSettings,We as Reminders,Rt as RemindersEmpty,_t as RemindersOff,Jt as RemindersRead,nt as Rest,ft as RestDay,dt as Result,Vt as ResultNext,ss as Saved,ns as SavedEmpty,as as SavedRemoved,Ge as Schedule,tt as SchedulePicker,at as Squat,kt as Technique,ot as Timer,Te as Today,mt as TodayDone,At as TodayPartial,St as VkInsets,rt as WallPushUp,Xe as Welcome,vt as Wide,Zi as __namedExportsOrder,Qi as default};
