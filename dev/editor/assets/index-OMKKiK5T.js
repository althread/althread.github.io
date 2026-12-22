const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-eOI6RhYW.js","assets/codemirror-BFYODqip.js","assets/index-Cx_6LO9l.js","assets/index-CildKSvD.js","assets/index-D40zklkW.js","assets/index-BdSVjGw3.js","assets/index-DcuZuh-q.js","assets/index-COzmTuQd.js","assets/index-56xEJcFO.js","assets/Graph-CCZHZ7Pg.js","assets/visHelpers-YKf_FjwO.js","assets/visHelpers-90pgP_WY.css","assets/MessageGraph-BCqgDPyz.js","assets/Tutorial-DFAp5K3V.js","assets/Tutorial-BCF8_OOq.css"])))=>i.map(i=>d[i]);
import{s as Yr,H as Hr,t as B,a as Zr,L as Kr,b as Jr,S as fn,c as Xn,V as ea,l as ta,h as na,k as Gn,E as We,d as ia,e as ra,f as aa,g as la,i as oa,j as sa,m as ca,n as da,o as ua,D as Pt,p as Zi,q as fa,r as Ki,u as ha,v as ga,w as ma,x as pa,y as Rt,z as va,A as ya,B as ba,C as Oa,F as $a,G as wa,I as Sa,J as ka,K as Pa,M as xa,N as Ca,O as _a,P as Ea,Q as Ta,R as Ra,W as za,T as Vn,U as Aa,X as La,Y as Qa}from"./codemirror-BFYODqip.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();const Da="modulepreload",Fa=function(e){return"/dev/editor/"+e},pi={},De=function(t,n,i){let r=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),o=l?.nonce||l?.getAttribute("nonce");r=Promise.allSettled(n.map(s=>{if(s=Fa(s),s in pi)return;pi[s]=!0;const d=s.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${s}"]${u}`))return;const c=document.createElement("link");if(c.rel=d?"stylesheet":Da,d||(c.as="script"),c.crossOrigin="",c.href=s,o&&c.setAttribute("nonce",o),document.head.appendChild(c),d)return new Promise((f,y)=>{c.addEventListener("load",f),c.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${s}`)))})}))}function a(l){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=l,window.dispatchEvent(o),!o.defaultPrevented)throw l}return r.then(l=>{for(const o of l||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},ie={context:void 0,registry:void 0,effects:void 0,done:!1,getContextId(){return vi(this.context.count)},getNextContextId(){return vi(this.context.count++)}};function vi(e){const t=String(e),n=t.length-1;return ie.context.id+(n?String.fromCharCode(96+n):"")+t}function Ct(e){ie.context=e}const Ji=!1,Ia=(e,t)=>e===t,en=Symbol("solid-proxy"),er=typeof Proxy=="function",Na=Symbol("solid-track"),tn={equals:Ia};let tr=lr;const He=1,nn=2,nr={owned:null,cleanups:null,context:null,owner:null},yn={};var oe=null;let bn=null,Ma=null,he=null,we=null,Be=null,hn=0;function _t(e,t){const n=he,i=oe,r=e.length===0,a=t===void 0?i:t,l=r?nr:{owned:null,cleanups:null,context:a?a.context:null,owner:a},o=r?e:()=>e(()=>me(()=>zt(l)));oe=l,he=null;try{return qe(o,!0)}finally{he=n,oe=i}}function F(e,t){t=t?Object.assign({},tn,t):tn;const n={value:e,observers:null,observerSlots:null,comparator:t.equals||void 0},i=r=>(typeof r=="function"&&(r=r(n.value)),ar(n,r));return[rr.bind(n),i]}function Ua(e,t,n){const i=mn(e,t,!0,He);St(i)}function Y(e,t,n){const i=mn(e,t,!1,He);St(i)}function ge(e,t,n){tr=Ba;const i=mn(e,t,!1,He);i.user=!0,Be?Be.push(i):St(i)}function ee(e,t,n){n=n?Object.assign({},tn,n):tn;const i=mn(e,t,!0,0);return i.observers=null,i.observerSlots=null,i.comparator=n.equals||void 0,St(i),rr.bind(i)}function ja(e){return e&&typeof e=="object"&&"then"in e}function qa(e,t,n){let i,r,a;i=!0,r=e,a={};let l=null,o=yn,s=null,d=!1,u="initialValue"in a,c=typeof i=="function"&&ee(i);const f=new Set,[y,k]=(a.storage||F)(a.initialValue),[O,p]=F(void 0),[$,b]=F(void 0,{equals:!1}),[w,P]=F(u?"ready":"unresolved");ie.context&&(s=ie.getNextContextId(),a.ssrLoadFrom==="initial"?o=a.initialValue:ie.load&&ie.has(s)&&(o=ie.load(s)));function E(M,I,D,U){return l===M&&(l=null,U!==void 0&&(u=!0),(M===o||I===o)&&a.onHydrated&&queueMicrotask(()=>a.onHydrated(U,{value:I})),o=yn,j(I,D)),I}function j(M,I){qe(()=>{I===void 0&&k(()=>M),P(I!==void 0?"errored":u?"ready":"unresolved"),p(I);for(const D of f.keys())D.decrement();f.clear()},!1)}function te(){const M=Ga,I=y(),D=O();if(D!==void 0&&!l)throw D;return he&&he.user,I}function G(M=!0){if(M!==!1&&d)return;d=!1;const I=c?c():i;if(I==null||I===!1){E(l,me(y));return}let D;const U=o!==yn?o:me(()=>{try{return r(I,{value:y(),refetching:M})}catch(h){D=h}});if(D!==void 0){E(l,void 0,Bt(D),I);return}else if(!ja(U))return E(l,U,void 0,I),U;return l=U,"v"in U?(U.s===1?E(l,U.v,void 0,I):E(l,void 0,Bt(U.v),I),U):(d=!0,queueMicrotask(()=>d=!1),qe(()=>{P(u?"refreshing":"pending"),b()},!1),U.then(h=>E(U,h,void 0,I),h=>E(U,void 0,Bt(h),I)))}Object.defineProperties(te,{state:{get:()=>w()},error:{get:()=>O()},loading:{get(){const M=w();return M==="pending"||M==="refreshing"}},latest:{get(){if(!u)return te();const M=O();if(M&&!l)throw M;return y()}}});let N=oe;return c?Ua(()=>(N=oe,G(!1))):G(!1),[te,{refetch:M=>Wn(N,()=>G(M)),mutate:k}]}function ze(e){return qe(e,!1)}function me(e){if(he===null)return e();const t=he;he=null;try{return e()}finally{he=t}}function Ue(e,t,n){const i=Array.isArray(e);let r,a=n&&n.defer;return l=>{let o;if(i){o=Array(e.length);for(let d=0;d<e.length;d++)o[d]=e[d]()}else o=e();if(a)return a=!1,l;const s=me(()=>t(o,r,l));return r=o,s}}function Ot(e){ge(()=>me(e))}function Se(e){return oe===null||(oe.cleanups===null?oe.cleanups=[e]:oe.cleanups.push(e)),e}function ir(){return oe}function Wn(e,t){const n=oe,i=he;oe=e,he=null;try{return qe(t,!0)}catch(r){Bn(r)}finally{oe=n,he=i}}function Xa(e){const t=he,n=oe;return Promise.resolve().then(()=>{he=t,oe=n;let i;return qe(e,!1),he=oe=null,i?i.done:void 0})}const[bf,Of]=F(!1);function $t(e,t){const n=Symbol("context");return{id:n,Provider:Ya(n),defaultValue:e}}function wt(e){let t;return oe&&oe.context&&(t=oe.context[e.id])!==void 0?t:e.defaultValue}function gn(e){const t=ee(e),n=ee(()=>zn(t()));return n.toArray=()=>{const i=n();return Array.isArray(i)?i:i!=null?[i]:[]},n}let Ga;function rr(){if(this.sources&&this.state)if(this.state===He)St(this);else{const e=we;we=null,qe(()=>an(this),!1),we=e}if(he){const e=this.observers?this.observers.length:0;he.sources?(he.sources.push(this),he.sourceSlots.push(e)):(he.sources=[this],he.sourceSlots=[e]),this.observers?(this.observers.push(he),this.observerSlots.push(he.sources.length-1)):(this.observers=[he],this.observerSlots=[he.sources.length-1])}return this.value}function ar(e,t,n){let i=e.value;return(!e.comparator||!e.comparator(i,t))&&(e.value=t,e.observers&&e.observers.length&&qe(()=>{for(let r=0;r<e.observers.length;r+=1){const a=e.observers[r],l=bn&&bn.running;l&&bn.disposed.has(a),(l?!a.tState:!a.state)&&(a.pure?we.push(a):Be.push(a),a.observers&&or(a)),l||(a.state=He)}if(we.length>1e6)throw we=[],new Error},!1)),t}function St(e){if(!e.fn)return;zt(e);const t=hn;Va(e,e.value,t)}function Va(e,t,n){let i;const r=oe,a=he;he=oe=e;try{i=e.fn(t)}catch(l){return e.pure&&(e.state=He,e.owned&&e.owned.forEach(zt),e.owned=null),e.updatedAt=n+1,Bn(l)}finally{he=a,oe=r}(!e.updatedAt||e.updatedAt<=n)&&(e.updatedAt!=null&&"observers"in e?ar(e,i):e.value=i,e.updatedAt=n)}function mn(e,t,n,i=He,r){const a={fn:e,state:i,updatedAt:null,owned:null,sources:null,sourceSlots:null,cleanups:null,value:t,owner:oe,context:oe?oe.context:null,pure:n};return oe===null||oe!==nr&&(oe.owned?oe.owned.push(a):oe.owned=[a]),a}function rn(e){if(e.state===0)return;if(e.state===nn)return an(e);if(e.suspense&&me(e.suspense.inFallback))return e.suspense.effects.push(e);const t=[e];for(;(e=e.owner)&&(!e.updatedAt||e.updatedAt<hn);)e.state&&t.push(e);for(let n=t.length-1;n>=0;n--)if(e=t[n],e.state===He)St(e);else if(e.state===nn){const i=we;we=null,qe(()=>an(e,t[0]),!1),we=i}}function qe(e,t){if(we)return e();let n=!1;t||(we=[]),Be?n=!0:Be=[],hn++;try{const i=e();return Wa(n),i}catch(i){n||(Be=null),we=null,Bn(i)}}function Wa(e){if(we&&(lr(we),we=null),e)return;const t=Be;Be=null,t.length&&qe(()=>tr(t),!1)}function lr(e){for(let t=0;t<e.length;t++)rn(e[t])}function Ba(e){let t,n=0;for(t=0;t<e.length;t++){const i=e[t];i.user?e[n++]=i:rn(i)}if(ie.context){if(ie.count){ie.effects||(ie.effects=[]),ie.effects.push(...e.slice(0,n));return}Ct()}for(ie.effects&&(ie.done||!ie.count)&&(e=[...ie.effects,...e],n+=ie.effects.length,delete ie.effects),t=0;t<n;t++)rn(e[t])}function an(e,t){e.state=0;for(let n=0;n<e.sources.length;n+=1){const i=e.sources[n];if(i.sources){const r=i.state;r===He?i!==t&&(!i.updatedAt||i.updatedAt<hn)&&rn(i):r===nn&&an(i,t)}}}function or(e){for(let t=0;t<e.observers.length;t+=1){const n=e.observers[t];n.state||(n.state=nn,n.pure?we.push(n):Be.push(n),n.observers&&or(n))}}function zt(e){let t;if(e.sources)for(;e.sources.length;){const n=e.sources.pop(),i=e.sourceSlots.pop(),r=n.observers;if(r&&r.length){const a=r.pop(),l=n.observerSlots.pop();i<r.length&&(a.sourceSlots[l]=i,r[i]=a,n.observerSlots[i]=l)}}if(e.tOwned){for(t=e.tOwned.length-1;t>=0;t--)zt(e.tOwned[t]);delete e.tOwned}if(e.owned){for(t=e.owned.length-1;t>=0;t--)zt(e.owned[t]);e.owned=null}if(e.cleanups){for(t=e.cleanups.length-1;t>=0;t--)e.cleanups[t]();e.cleanups=null}e.state=0}function Bt(e){return e instanceof Error?e:new Error(typeof e=="string"?e:"Unknown error",{cause:e})}function Bn(e,t=oe){throw Bt(e)}function zn(e){if(typeof e=="function"&&!e.length)return zn(e());if(Array.isArray(e)){const t=[];for(let n=0;n<e.length;n++){const i=zn(e[n]);Array.isArray(i)?t.push.apply(t,i):t.push(i)}return t}return e}function Ya(e,t){return function(i){let r;return Y(()=>r=me(()=>(oe.context={...oe.context,[e]:i.value},gn(()=>i.children))),void 0),r}}const Ha=Symbol("fallback");function yi(e){for(let t=0;t<e.length;t++)e[t]()}function Za(e,t,n={}){let i=[],r=[],a=[],l=0,o=t.length>1?[]:null;return Se(()=>yi(a)),()=>{let s=e()||[],d=s.length,u,c;return s[Na],me(()=>{let y,k,O,p,$,b,w,P,E;if(d===0)l!==0&&(yi(a),a=[],i=[],r=[],l=0,o&&(o=[])),n.fallback&&(i=[Ha],r[0]=_t(j=>(a[0]=j,n.fallback())),l=1);else if(l===0){for(r=new Array(d),c=0;c<d;c++)i[c]=s[c],r[c]=_t(f);l=d}else{for(O=new Array(d),p=new Array(d),o&&($=new Array(d)),b=0,w=Math.min(l,d);b<w&&i[b]===s[b];b++);for(w=l-1,P=d-1;w>=b&&P>=b&&i[w]===s[P];w--,P--)O[P]=r[w],p[P]=a[w],o&&($[P]=o[w]);for(y=new Map,k=new Array(P+1),c=P;c>=b;c--)E=s[c],u=y.get(E),k[c]=u===void 0?-1:u,y.set(E,c);for(u=b;u<=w;u++)E=i[u],c=y.get(E),c!==void 0&&c!==-1?(O[c]=r[u],p[c]=a[u],o&&($[c]=o[u]),c=k[c],y.set(E,c)):a[u]();for(c=b;c<d;c++)c in O?(r[c]=O[c],a[c]=p[c],o&&(o[c]=$[c],o[c](c))):r[c]=_t(f);r=r.slice(0,l=d),i=s.slice(0)}return r});function f(y){if(a[c]=y,o){const[k,O]=F(c);return o[c]=O,t(s[c],k)}return t(s[c])}}}function m(e,t){return me(()=>e(t||{}))}function Mt(){return!0}const An={get(e,t,n){return t===en?n:e.get(t)},has(e,t){return t===en?!0:e.has(t)},set:Mt,deleteProperty:Mt,getOwnPropertyDescriptor(e,t){return{configurable:!0,enumerable:!0,get(){return e.get(t)},set:Mt,deleteProperty:Mt}},ownKeys(e){return e.keys()}};function On(e){return(e=typeof e=="function"?e():e)?e:{}}function Ka(){for(let e=0,t=this.length;e<t;++e){const n=this[e]();if(n!==void 0)return n}}function nt(...e){let t=!1;for(let l=0;l<e.length;l++){const o=e[l];t=t||!!o&&en in o,e[l]=typeof o=="function"?(t=!0,ee(o)):o}if(er&&t)return new Proxy({get(l){for(let o=e.length-1;o>=0;o--){const s=On(e[o])[l];if(s!==void 0)return s}},has(l){for(let o=e.length-1;o>=0;o--)if(l in On(e[o]))return!0;return!1},keys(){const l=[];for(let o=0;o<e.length;o++)l.push(...Object.keys(On(e[o])));return[...new Set(l)]}},An);const n={},i=Object.create(null);for(let l=e.length-1;l>=0;l--){const o=e[l];if(!o)continue;const s=Object.getOwnPropertyNames(o);for(let d=s.length-1;d>=0;d--){const u=s[d];if(u==="__proto__"||u==="constructor")continue;const c=Object.getOwnPropertyDescriptor(o,u);if(!i[u])i[u]=c.get?{enumerable:!0,configurable:!0,get:Ka.bind(n[u]=[c.get.bind(o)])}:c.value!==void 0?c:void 0;else{const f=n[u];f&&(c.get?f.push(c.get.bind(o)):c.value!==void 0&&f.push(()=>c.value))}}}const r={},a=Object.keys(i);for(let l=a.length-1;l>=0;l--){const o=a[l],s=i[o];s&&s.get?Object.defineProperty(r,o,s):r[o]=s?s.value:void 0}return r}function Qt(e,...t){if(er&&en in e){const r=new Set(t.length>1?t.flat():t[0]),a=t.map(l=>new Proxy({get(o){return l.includes(o)?e[o]:void 0},has(o){return l.includes(o)&&o in e},keys(){return l.filter(o=>o in e)}},An));return a.push(new Proxy({get(l){return r.has(l)?void 0:e[l]},has(l){return r.has(l)?!1:l in e},keys(){return Object.keys(e).filter(l=>!r.has(l))}},An)),a}const n={},i=t.map(()=>({}));for(const r of Object.getOwnPropertyNames(e)){const a=Object.getOwnPropertyDescriptor(e,r),l=!a.get&&!a.set&&a.enumerable&&a.writable&&a.configurable;let o=!1,s=0;for(const d of t)d.includes(r)&&(o=!0,l?i[s][r]=a.value:Object.defineProperty(i[s],r,a)),++s;o||(l?n[r]=a.value:Object.defineProperty(n,r,a))}return[...i,n]}function Yn(e){let t,n;const i=r=>{const a=ie.context;if(a){const[o,s]=F();ie.count||(ie.count=0),ie.count++,(n||(n=e())).then(d=>{!ie.done&&Ct(a),ie.count--,s(()=>d.default),Ct()}),t=o}else if(!t){const[o]=qa(()=>(n||(n=e())).then(s=>s.default));t=o}let l;return ee(()=>(l=t())?me(()=>{if(!a||ie.done)return l(r);const o=ie.context;Ct(a);const s=l(r);return Ct(o),s}):"")};return i.preload=()=>n||((n=e()).then(r=>t=()=>r.default),n),i}let Ja=0;function Dt(){return ie.context?ie.getNextContextId():`cl-${Ja++}`}const sr=e=>`Stale read from <${e}>.`;function se(e){const t="fallback"in e&&{fallback:()=>e.fallback};return ee(Za(()=>e.each,e.children,t||void 0))}function Q(e){const t=e.keyed,n=ee(()=>e.when,void 0,void 0),i=t?n:ee(n,void 0,{equals:(r,a)=>!r==!a});return ee(()=>{const r=i();if(r){const a=e.children;return typeof a=="function"&&a.length>0?me(()=>a(t?r:()=>{if(!me(i))throw sr("Show");return n()})):a}return e.fallback},void 0,void 0)}function cr(e){const t=gn(()=>e.children),n=ee(()=>{const i=t(),r=Array.isArray(i)?i:[i];let a=()=>{};for(let l=0;l<r.length;l++){const o=l,s=r[l],d=a,u=ee(()=>d()?void 0:s.when,void 0,void 0),c=s.keyed?u:ee(u,void 0,{equals:(f,y)=>!f==!y});a=()=>d()||(c()?[o,u,s]:void 0)}return a});return ee(()=>{const i=n()();if(!i)return e.fallback;const[r,a,l]=i,o=l.children;return typeof o=="function"&&o.length>0?me(()=>o(l.keyed?a():()=>{if(me(n)()?.[0]!==r)throw sr("Match");return a()})):o},void 0,void 0)}function Re(e){return e}const el=["allowfullscreen","async","autofocus","autoplay","checked","controls","default","disabled","formnovalidate","hidden","indeterminate","inert","ismap","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","seamless","selected"],tl=new Set(["className","value","readOnly","noValidate","formNoValidate","isMap","noModule","playsInline",...el]),nl=new Set(["innerHTML","textContent","innerText","children"]),il=Object.assign(Object.create(null),{className:"class",htmlFor:"for"}),rl=Object.assign(Object.create(null),{class:"className",novalidate:{$:"noValidate",FORM:1},formnovalidate:{$:"formNoValidate",BUTTON:1,INPUT:1},ismap:{$:"isMap",IMG:1},nomodule:{$:"noModule",SCRIPT:1},playsinline:{$:"playsInline",VIDEO:1},readonly:{$:"readOnly",INPUT:1,TEXTAREA:1}});function al(e,t){const n=rl[e];return typeof n=="object"?n[t]?n.$:void 0:n}const ll=new Set(["beforeinput","click","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"]),ol=new Set(["altGlyph","altGlyphDef","altGlyphItem","animate","animateColor","animateMotion","animateTransform","circle","clipPath","color-profile","cursor","defs","desc","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","font","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignObject","g","glyph","glyphRef","hkern","image","line","linearGradient","marker","mask","metadata","missing-glyph","mpath","path","pattern","polygon","polyline","radialGradient","rect","set","stop","svg","switch","symbol","text","textPath","tref","tspan","use","view","vkern"]),sl={xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace"},$e=e=>ee(()=>e());function cl(e,t,n){let i=n.length,r=t.length,a=i,l=0,o=0,s=t[r-1].nextSibling,d=null;for(;l<r||o<a;){if(t[l]===n[o]){l++,o++;continue}for(;t[r-1]===n[a-1];)r--,a--;if(r===l){const u=a<i?o?n[o-1].nextSibling:n[a-o]:s;for(;o<a;)e.insertBefore(n[o++],u)}else if(a===o)for(;l<r;)(!d||!d.has(t[l]))&&t[l].remove(),l++;else if(t[l]===n[a-1]&&n[o]===t[r-1]){const u=t[--r].nextSibling;e.insertBefore(n[o++],t[l++].nextSibling),e.insertBefore(n[--a],u),t[r]=n[a]}else{if(!d){d=new Map;let c=o;for(;c<a;)d.set(n[c],c++)}const u=d.get(t[l]);if(u!=null)if(o<u&&u<a){let c=l,f=1,y;for(;++c<r&&c<a&&!((y=d.get(t[c]))==null||y!==u+f);)f++;if(f>u-o){const k=t[l];for(;o<u;)e.insertBefore(n[o++],k)}else e.replaceChild(n[o++],t[l++])}else l++;else t[l++].remove()}}}const bi="_$DX_DELEGATE";function dl(e,t,n,i={}){let r;return _t(a=>{r=a,t===document?e():g(t,e(),t.firstChild?null:void 0,n)},i.owner),()=>{r(),t.textContent=""}}function S(e,t,n,i){let r;const a=()=>{const o=document.createElement("template");return o.innerHTML=e,o.content.firstChild},l=()=>(r||(r=a())).cloneNode(!0);return l.cloneNode=l,l}function be(e,t=window.document){const n=t[bi]||(t[bi]=new Set);for(let i=0,r=e.length;i<r;i++){const a=e[i];n.has(a)||(n.add(a),t.addEventListener(a,yl))}}function K(e,t,n){ft(e)||(n==null?e.removeAttribute(t):e.setAttribute(t,n))}function ul(e,t,n,i){ft(e)||(i==null?e.removeAttributeNS(t,n):e.setAttributeNS(t,n,i))}function fl(e,t,n){ft(e)||(n?e.setAttribute(t,""):e.removeAttribute(t))}function ue(e,t){ft(e)||(t==null?e.removeAttribute("class"):e.className=t)}function Le(e,t,n,i){if(i)Array.isArray(n)?(e[`$$${t}`]=n[0],e[`$$${t}Data`]=n[1]):e[`$$${t}`]=n;else if(Array.isArray(n)){const r=n[0];e.addEventListener(t,n[0]=a=>r.call(e,n[1],a))}else e.addEventListener(t,n,typeof n!="function"&&n)}function hl(e,t,n={}){const i=Object.keys(t||{}),r=Object.keys(n);let a,l;for(a=0,l=r.length;a<l;a++){const o=r[a];!o||o==="undefined"||t[o]||(Oi(e,o,!1),delete n[o])}for(a=0,l=i.length;a<l;a++){const o=i[a],s=!!t[o];!o||o==="undefined"||n[o]===s||!s||(Oi(e,o,!0),n[o]=s)}return n}function gl(e,t,n){if(!t)return n?K(e,"style"):t;const i=e.style;if(typeof t=="string")return i.cssText=t;typeof n=="string"&&(i.cssText=n=void 0),n||(n={}),t||(t={});let r,a;for(a in n)t[a]==null&&i.removeProperty(a),delete n[a];for(a in t)r=t[a],r!==n[a]&&(i.setProperty(a,r),n[a]=r);return n}function dr(e,t={},n,i){const r={};return i||Y(()=>r.children=At(e,t.children,r.children)),Y(()=>typeof t.ref=="function"&&Fe(t.ref,e)),Y(()=>ml(e,t,n,!0,r,!0)),r}function Fe(e,t,n){return me(()=>e(t,n))}function g(e,t,n,i){if(n!==void 0&&!i&&(i=[]),typeof t!="function")return At(e,t,i,n);Y(r=>At(e,t(),r,n),i)}function ml(e,t,n,i,r={},a=!1){t||(t={});for(const l in r)if(!(l in t)){if(l==="children")continue;r[l]=$i(e,l,null,r[l],n,a,t)}for(const l in t){if(l==="children")continue;const o=t[l];r[l]=$i(e,l,o,r[l],n,a,t)}}function pl(e){let t,n;return!ft()||!(t=ie.registry.get(n=bl()))?e():(ie.completed&&ie.completed.add(t),ie.registry.delete(n),t)}function ft(e){return!!ie.context&&!ie.done&&(!e||e.isConnected)}function vl(e){return e.toLowerCase().replace(/-([a-z])/g,(t,n)=>n.toUpperCase())}function Oi(e,t,n){const i=t.trim().split(/\s+/);for(let r=0,a=i.length;r<a;r++)e.classList.toggle(i[r],n)}function $i(e,t,n,i,r,a,l){let o,s,d,u,c;if(t==="style")return gl(e,n,i);if(t==="classList")return hl(e,n,i);if(n===i)return i;if(t==="ref")a||n(e);else if(t.slice(0,3)==="on:"){const f=t.slice(3);i&&e.removeEventListener(f,i,typeof i!="function"&&i),n&&e.addEventListener(f,n,typeof n!="function"&&n)}else if(t.slice(0,10)==="oncapture:"){const f=t.slice(10);i&&e.removeEventListener(f,i,!0),n&&e.addEventListener(f,n,!0)}else if(t.slice(0,2)==="on"){const f=t.slice(2).toLowerCase(),y=ll.has(f);if(!y&&i){const k=Array.isArray(i)?i[0]:i;e.removeEventListener(f,k)}(y||n)&&(Le(e,f,n,y),y&&be([f]))}else if(t.slice(0,5)==="attr:")K(e,t.slice(5),n);else if(t.slice(0,5)==="bool:")fl(e,t.slice(5),n);else if((c=t.slice(0,5)==="prop:")||(d=nl.has(t))||!r&&((u=al(t,e.tagName))||(s=tl.has(t)))||(o=e.nodeName.includes("-")||"is"in l)){if(c)t=t.slice(5),s=!0;else if(ft(e))return n;t==="class"||t==="className"?ue(e,n):o&&!s&&!d?e[vl(t)]=n:e[u||t]=n}else{const f=r&&t.indexOf(":")>-1&&sl[t.split(":")[0]];f?ul(e,f,t,n):K(e,il[t]||t,n)}return n}function yl(e){if(ie.registry&&ie.events&&ie.events.find(([s,d])=>d===e))return;let t=e.target;const n=`$$${e.type}`,i=e.target,r=e.currentTarget,a=s=>Object.defineProperty(e,"target",{configurable:!0,value:s}),l=()=>{const s=t[n];if(s&&!t.disabled){const d=t[`${n}Data`];if(d!==void 0?s.call(t,d,e):s.call(t,e),e.cancelBubble)return}return t.host&&typeof t.host!="string"&&!t.host._$host&&t.contains(e.target)&&a(t.host),!0},o=()=>{for(;l()&&(t=t._$host||t.parentNode||t.host););};if(Object.defineProperty(e,"currentTarget",{configurable:!0,get(){return t||document}}),ie.registry&&!ie.done&&(ie.done=_$HY.done=!0),e.composedPath){const s=e.composedPath();a(s[0]);for(let d=0;d<s.length-2&&(t=s[d],!!l());d++){if(t._$host){t=t._$host,o();break}if(t.parentNode===r)break}}else o();a(i)}function At(e,t,n,i,r){const a=ft(e);if(a){!n&&(n=[...e.childNodes]);let s=[];for(let d=0;d<n.length;d++){const u=n[d];u.nodeType===8&&u.data.slice(0,2)==="!$"?u.remove():s.push(u)}n=s}for(;typeof n=="function";)n=n();if(t===n)return n;const l=typeof t,o=i!==void 0;if(e=o&&n[0]&&n[0].parentNode||e,l==="string"||l==="number"){if(a||l==="number"&&(t=t.toString(),t===n))return n;if(o){let s=n[0];s&&s.nodeType===3?s.data!==t&&(s.data=t):s=document.createTextNode(t),n=vt(e,n,i,s)}else n!==""&&typeof n=="string"?n=e.firstChild.data=t:n=e.textContent=t}else if(t==null||l==="boolean"){if(a)return n;n=vt(e,n,i)}else{if(l==="function")return Y(()=>{let s=t();for(;typeof s=="function";)s=s();n=At(e,s,n,i)}),()=>n;if(Array.isArray(t)){const s=[],d=n&&Array.isArray(n);if(Ln(s,t,n,r))return Y(()=>n=At(e,s,n,i,!0)),()=>n;if(a){if(!s.length)return n;if(i===void 0)return n=[...e.childNodes];let u=s[0];if(u.parentNode!==e)return n;const c=[u];for(;(u=u.nextSibling)!==i;)c.push(u);return n=c}if(s.length===0){if(n=vt(e,n,i),o)return n}else d?n.length===0?wi(e,s,i):cl(e,n,s):(n&&vt(e),wi(e,s));n=s}else if(t.nodeType){if(a&&t.parentNode)return n=o?[t]:t;if(Array.isArray(n)){if(o)return n=vt(e,n,i,t);vt(e,n,null,t)}else n==null||n===""||!e.firstChild?e.appendChild(t):e.replaceChild(t,e.firstChild);n=t}}return n}function Ln(e,t,n,i){let r=!1;for(let a=0,l=t.length;a<l;a++){let o=t[a],s=n&&n[e.length],d;if(!(o==null||o===!0||o===!1))if((d=typeof o)=="object"&&o.nodeType)e.push(o);else if(Array.isArray(o))r=Ln(e,o,s)||r;else if(d==="function")if(i){for(;typeof o=="function";)o=o();r=Ln(e,Array.isArray(o)?o:[o],Array.isArray(s)?s:[s])||r}else e.push(o),r=!0;else{const u=String(o);s&&s.nodeType===3&&s.data===u?e.push(s):e.push(document.createTextNode(u))}}return r}function wi(e,t,n=null){for(let i=0,r=t.length;i<r;i++)e.insertBefore(t[i],n)}function vt(e,t,n,i){if(n===void 0)return e.textContent="";const r=i||document.createTextNode("");if(t.length){let a=!1;for(let l=t.length-1;l>=0;l--){const o=t[l];if(r!==o){const s=o.parentNode===e;!a&&!l?s?e.replaceChild(r,o):e.insertBefore(r,n):s&&o.remove()}else a=!0}}else e.insertBefore(r,n);return[r]}function bl(){return ie.getNextContextId()}const Ol=!1,$l="http://www.w3.org/2000/svg";function wl(e,t=!1){return t?document.createElementNS($l,e):document.createElement(e)}function Sl(e,t){const n=ee(e);return ee(()=>{const i=n();switch(typeof i){case"function":return me(()=>i(t));case"string":const r=ol.has(i),a=ie.context?pl():wl(i,r);return dr(a,t,r),a}})}function kl(e){const[,t]=Qt(e,["component"]);return Sl(()=>e.component,t)}function ur(){let e=new Set;function t(r){return e.add(r),()=>e.delete(r)}let n=!1;function i(r,a){if(n)return!(n=!1);const l={to:r,options:a,defaultPrevented:!1,preventDefault:()=>l.defaultPrevented=!0};for(const o of e)o.listener({...l,from:o.location,retry:s=>{s&&(n=!0),o.navigate(r,{...a,resolve:!1})}});return!l.defaultPrevented}return{subscribe:t,confirm:i}}let Qn;function Hn(){(!window.history.state||window.history.state._depth==null)&&window.history.replaceState({...window.history.state,_depth:window.history.length-1},""),Qn=window.history.state._depth}Hn();function Pl(e){return{...e,_depth:window.history.state&&window.history.state._depth}}function xl(e,t){let n=!1;return()=>{const i=Qn;Hn();const r=i==null?null:Qn-i;if(n){n=!1;return}r&&t(r)?(n=!0,window.history.go(-r)):e()}}const Cl=/^(?:[a-z0-9]+:)?\/\//i,_l=/^\/+|(\/)\/+$/g,fr="http://sr";function Et(e,t=!1){const n=e.replace(_l,"$1");return n?t||/^[?#]/.test(n)?n:"/"+n:""}function Yt(e,t,n){if(Cl.test(t))return;const i=Et(e),r=n&&Et(n);let a="";return!r||t.startsWith("/")?a=i:r.toLowerCase().indexOf(i.toLowerCase())!==0?a=i+r:a=r,(a||"/")+Et(t,!a)}function El(e,t){if(e==null)throw new Error(t);return e}function Tl(e,t){return Et(e).replace(/\/*(\*.*)?$/g,"")+Et(t)}function hr(e){const t={};return e.searchParams.forEach((n,i)=>{i in t?Array.isArray(t[i])?t[i].push(n):t[i]=[t[i],n]:t[i]=n}),t}function Rl(e,t,n){const[i,r]=e.split("/*",2),a=i.split("/").filter(Boolean),l=a.length;return o=>{const s=o.split("/").filter(Boolean),d=s.length-l;if(d<0||d>0&&r===void 0&&!t)return null;const u={path:l?"":"/",params:{}},c=f=>n===void 0?void 0:n[f];for(let f=0;f<l;f++){const y=a[f],k=y[0]===":",O=k?s[f]:s[f].toLowerCase(),p=k?y.slice(1):y.toLowerCase();if(k&&$n(O,c(p)))u.params[p]=O;else if(k||!$n(O,p))return null;u.path+=`/${O}`}if(r){const f=d?s.slice(-d).join("/"):"";if($n(f,c(r)))u.params[r]=f;else return null}return u}}function $n(e,t){const n=i=>i===e;return t===void 0?!0:typeof t=="string"?n(t):typeof t=="function"?t(e):Array.isArray(t)?t.some(n):t instanceof RegExp?t.test(e):!1}function zl(e){const[t,n]=e.pattern.split("/*",2),i=t.split("/").filter(Boolean);return i.reduce((r,a)=>r+(a.startsWith(":")?2:3),i.length-(n===void 0?0:1))}function gr(e){const t=new Map,n=ir();return new Proxy({},{get(i,r){return t.has(r)||Wn(n,()=>t.set(r,ee(()=>e()[r]))),t.get(r)()},getOwnPropertyDescriptor(){return{enumerable:!0,configurable:!0}},ownKeys(){return Reflect.ownKeys(e())}})}function mr(e){let t=/(\/?\:[^\/]+)\?/.exec(e);if(!t)return[e];let n=e.slice(0,t.index),i=e.slice(t.index+t[0].length);const r=[n,n+=t[1]];for(;t=/^(\/\:[^\/]+)\?/.exec(i);)r.push(n+=t[1]),i=i.slice(t[0].length);return mr(i).reduce((a,l)=>[...a,...r.map(o=>o+l)],[])}const Al=100,pr=$t(),vr=$t(),yr=()=>El(wt(pr),"<A> and 'use' router primitives can be only used inside a Route."),br=()=>yr().navigatorFactory(),$f=()=>yr().params;function Ll(e,t=""){const{component:n,preload:i,load:r,children:a,info:l}=e,o=!a||Array.isArray(a)&&!a.length,s={key:e,component:n,preload:i||r,info:l};return Or(e.path).reduce((d,u)=>{for(const c of mr(u)){const f=Tl(t,c);let y=o?f:f.split("/*",1)[0];y=y.split("/").map(k=>k.startsWith(":")||k.startsWith("*")?k:encodeURIComponent(k)).join("/"),d.push({...s,originalPath:u,pattern:y,matcher:Rl(y,!o,e.matchFilters)})}return d},[])}function Ql(e,t=0){return{routes:e,score:zl(e[e.length-1])*1e4-t,matcher(n){const i=[];for(let r=e.length-1;r>=0;r--){const a=e[r],l=a.matcher(n);if(!l)return null;i.unshift({...l,route:a})}return i}}}function Or(e){return Array.isArray(e)?e:[e]}function $r(e,t="",n=[],i=[]){const r=Or(e);for(let a=0,l=r.length;a<l;a++){const o=r[a];if(o&&typeof o=="object"){o.hasOwnProperty("path")||(o.path="");const s=Ll(o,t);for(const d of s){n.push(d);const u=Array.isArray(o.children)&&o.children.length===0;if(o.children&&!u)$r(o.children,d.pattern,n,i);else{const c=Ql([...n],i.length);i.push(c)}n.pop()}}}return n.length?i:i.sort((a,l)=>l.score-a.score)}function wn(e,t){for(let n=0,i=e.length;n<i;n++){const r=e[n].matcher(t);if(r)return r}return[]}function Dl(e,t,n){const i=new URL(fr),r=ee(u=>{const c=e();try{return new URL(c,i)}catch{return console.error(`Invalid path ${c}`),u}},i,{equals:(u,c)=>u.href===c.href}),a=ee(()=>r().pathname),l=ee(()=>r().search,!0),o=ee(()=>r().hash),s=()=>"",d=Ue(l,()=>hr(r()));return{get pathname(){return a()},get search(){return l()},get hash(){return o()},get state(){return t()},get key(){return s()},query:n?n(d):gr(d)}}let dt;function Fl(){return dt}function Il(e,t,n,i={}){const{signal:[r,a],utils:l={}}=e,o=l.parsePath||(h=>h),s=l.renderPath||(h=>h),d=l.beforeLeave||ur(),u=Yt("",i.base||"");if(u===void 0)throw new Error(`${u} is not a valid base path`);u&&!r().value&&a({value:u,replace:!0,scroll:!1});const[c,f]=F(!1);let y;const k=(h,v)=>{v.value===O()&&v.state===$()||(y===void 0&&f(!0),dt=h,y=v,Xa(()=>{y===v&&(p(y.value),b(y.state),E[1](x=>x.filter(T=>T.pending)))}).finally(()=>{y===v&&ze(()=>{dt=void 0,h==="navigate"&&D(y),f(!1),y=void 0})}))},[O,p]=F(r().value),[$,b]=F(r().state),w=Dl(O,$,l.queryWrapper),P=[],E=F([]),j=ee(()=>typeof i.transformUrl=="function"?wn(t(),i.transformUrl(w.pathname)):wn(t(),w.pathname)),te=()=>{const h=j(),v={};for(let x=0;x<h.length;x++)Object.assign(v,h[x].params);return v},G=l.paramsWrapper?l.paramsWrapper(te,t):gr(te),N={pattern:u,path:()=>u,outlet:()=>null,resolvePath(h){return Yt(u,h)}};return Y(Ue(r,h=>k("native",h),{defer:!0})),{base:N,location:w,params:G,isRouting:c,renderPath:s,parsePath:o,navigatorFactory:I,matches:j,beforeLeave:d,preloadRoute:U,singleFlight:i.singleFlight===void 0?!0:i.singleFlight,submissions:E};function M(h,v,x){me(()=>{if(typeof v=="number"){v&&(l.go?l.go(v):console.warn("Router integration does not support relative routing"));return}const T=!v||v[0]==="?",{replace:C,resolve:R,scroll:q,state:_}={replace:!1,resolve:!T,scroll:!0,...x},z=R?h.resolvePath(v):Yt(T&&w.pathname||"",v);if(z===void 0)throw new Error(`Path '${v}' is not a routable path`);if(P.length>=Al)throw new Error("Too many redirects");const H=O();(z!==H||_!==$())&&(Ol||d.confirm(z,x)&&(P.push({value:H,replace:C,scroll:q,state:$()}),k("navigate",{value:z,state:_})))})}function I(h){return h=h||wt(vr)||N,(v,x)=>M(h,v,x)}function D(h){const v=P[0];v&&(a({...h,replace:v.replace,scroll:v.scroll}),P.length=0)}function U(h,v){const x=wn(t(),h.pathname),T=dt;dt="preload";for(let C in x){const{route:R,params:q}=x[C];R.component&&R.component.preload&&R.component.preload();const{preload:_}=R;v&&_&&Wn(n(),()=>_({params:q,location:{pathname:h.pathname,search:h.search,hash:h.hash,query:hr(h),state:null,key:""},intent:"preload"}))}dt=T}}function Nl(e,t,n,i){const{base:r,location:a,params:l}=e,{pattern:o,component:s,preload:d}=i().route,u=ee(()=>i().path);s&&s.preload&&s.preload();const c=d?d({params:l,location:a,intent:dt||"initial"}):void 0;return{parent:t,pattern:o,path:u,outlet:()=>s?m(s,{params:l,location:a,data:c,get children(){return n()}}):n(),resolvePath(y){return Yt(r.path(),y,u())}}}const Ml=e=>t=>{const{base:n}=t,i=gn(()=>t.children),r=ee(()=>$r(i(),t.base||""));let a;const l=Il(e,r,()=>a,{base:n,singleFlight:t.singleFlight,transformUrl:t.transformUrl});return e.create&&e.create(l),m(pr.Provider,{value:l,get children(){return m(Ul,{routerState:l,get root(){return t.root},get preload(){return t.rootPreload||t.rootLoad},get children(){return[$e(()=>(a=ir())&&null),m(jl,{routerState:l,get branches(){return r()}})]}})}})};function Ul(e){const t=e.routerState.location,n=e.routerState.params,i=ee(()=>e.preload&&me(()=>{e.preload({params:n,location:t,intent:Fl()||"initial"})}));return m(Q,{get when(){return e.root},keyed:!0,get fallback(){return e.children},children:r=>m(r,{params:n,location:t,get data(){return i()},get children(){return e.children}})})}function jl(e){const t=[];let n;const i=ee(Ue(e.routerState.matches,(r,a,l)=>{let o=a&&r.length===a.length;const s=[];for(let d=0,u=r.length;d<u;d++){const c=a&&a[d],f=r[d];l&&c&&f.route.key===c.route.key?s[d]=l[d]:(o=!1,t[d]&&t[d](),_t(y=>{t[d]=y,s[d]=Nl(e.routerState,s[d-1]||e.routerState.base,Si(()=>i()[d+1]),()=>e.routerState.matches()[d])}))}return t.splice(r.length).forEach(d=>d()),l&&o?l:(n=s[0],s)}));return Si(()=>i()&&n)()}const Si=e=>()=>m(Q,{get when(){return e()},keyed:!0,children:t=>m(vr.Provider,{value:t,get children(){return t.outlet()}})}),Ut=e=>{const t=gn(()=>e.children);return nt(e,{get children(){return t()}})};function ql([e,t],n,i){return[e,i?r=>t(i(r)):t]}function Xl(e){let t=!1;const n=r=>typeof r=="string"?{value:r}:r,i=ql(F(n(e.get()),{equals:(r,a)=>r.value===a.value&&r.state===a.state}),void 0,r=>(!t&&e.set(r),ie.registry&&!ie.done&&(ie.done=!0),r));return e.init&&Se(e.init((r=e.get())=>{t=!0,i[1](n(r)),t=!1})),Ml({signal:i,create:e.create,utils:e.utils})}function Gl(e,t,n){return e.addEventListener(t,n),()=>e.removeEventListener(t,n)}function Vl(e,t){const n=e&&document.getElementById(e);n?n.scrollIntoView():t&&window.scrollTo(0,0)}const Wl=new Map;function Bl(e=!0,t=!1,n="/_server",i){return r=>{const a=r.base.path(),l=r.navigatorFactory(r.base);let o,s;function d(O){return O.namespaceURI==="http://www.w3.org/2000/svg"}function u(O){if(O.defaultPrevented||O.button!==0||O.metaKey||O.altKey||O.ctrlKey||O.shiftKey)return;const p=O.composedPath().find(j=>j instanceof Node&&j.nodeName.toUpperCase()==="A");if(!p||t&&!p.hasAttribute("link"))return;const $=d(p),b=$?p.href.baseVal:p.href;if(($?p.target.baseVal:p.target)||!b&&!p.hasAttribute("state"))return;const P=(p.getAttribute("rel")||"").split(/\s+/);if(p.hasAttribute("download")||P&&P.includes("external"))return;const E=$?new URL(b,document.baseURI):new URL(b);if(!(E.origin!==window.location.origin||a&&E.pathname&&!E.pathname.toLowerCase().startsWith(a.toLowerCase())))return[p,E]}function c(O){const p=u(O);if(!p)return;const[$,b]=p,w=r.parsePath(b.pathname+b.search+b.hash),P=$.getAttribute("state");O.preventDefault(),l(w,{resolve:!1,replace:$.hasAttribute("replace"),scroll:!$.hasAttribute("noscroll"),state:P?JSON.parse(P):void 0})}function f(O){const p=u(O);if(!p)return;const[$,b]=p;r.preloadRoute(b,$.getAttribute("preload")!=="false")}function y(O){clearTimeout(o);const p=u(O);if(!p)return s=null;const[$,b]=p;s!==$&&(o=setTimeout(()=>{r.preloadRoute(b,$.getAttribute("preload")!=="false"),s=$},20))}function k(O){if(O.defaultPrevented)return;let p=O.submitter&&O.submitter.hasAttribute("formaction")?O.submitter.getAttribute("formaction"):O.target.getAttribute("action");if(!p)return;if(!p.startsWith("https://action/")){const b=new URL(p,fr);if(p=r.parsePath(b.pathname+b.search),!p.startsWith(n))return}if(O.target.method.toUpperCase()!=="POST")throw new Error("Only POST forms are supported for Actions");const $=Wl.get(p);if($){O.preventDefault();const b=new FormData(O.target,O.submitter);$.call({r,f:O.target},O.target.enctype==="multipart/form-data"?b:new URLSearchParams(b))}}be(["click","submit"]),document.addEventListener("click",c),e&&(document.addEventListener("mousemove",y,{passive:!0}),document.addEventListener("focusin",f,{passive:!0}),document.addEventListener("touchstart",f,{passive:!0})),document.addEventListener("submit",k),Se(()=>{document.removeEventListener("click",c),e&&(document.removeEventListener("mousemove",y),document.removeEventListener("focusin",f),document.removeEventListener("touchstart",f)),document.removeEventListener("submit",k)})}}function Yl(e){const t=e.replace(/^.*?#/,"");if(!t.startsWith("/")){const[,n="/"]=window.location.hash.split("#",2);return`${n}#${t}`}return t}function Hl(e){const t=()=>window.location.hash.slice(1),n=ur();return Xl({get:t,set({value:i,replace:r,scroll:a,state:l}){r?window.history.replaceState(Pl(l),"","#"+i):window.history.pushState(l,"","#"+i);const o=i.indexOf("#"),s=o>=0?i.slice(o+1):"";Vl(s,a),Hn()},init:i=>Gl(window,"hashchange",xl(i,r=>!n.confirm(r&&r<0?r:t()))),create:Bl(e.preload,e.explicitLinks,e.actionBase),utils:{go:i=>window.history.go(i),renderPath:i=>`#${i}`,parsePath:Yl,beforeLeave:n}})(e)}const Zl="/dev/editor/assets/logo-Db7mqqtV.png";var Kl=S('<img alt="Althread logo">');const Jl=e=>(()=>{var t=Kl();return t.style.setProperty("height","42px"),K(t,"src",Zl),dr(t,e,!1,!1),t})();var eo=S('<div class=confirmation-dialog-overlay role=button tabindex=-1><div class=confirmation-dialog role=dialog aria-modal=true><div class=confirmation-dialog-header><i class="codicon codicon-warning"></i></div><div class=confirmation-dialog-body><br><span class=confirmation-dialog-file-name></span></div><div class=confirmation-dialog-actions><button type=button class=button-secondary><i class="codicon codicon-close"></i>Cancel</button><button type=button class=button-primary><i class="codicon codicon-check"></i>Replace'),to=S("<span class=confirmation-dialog-file-name>"),ki=S("<br>"),no=S("<div style=max-height:120px;overflow-y:auto;font-size:12px;color:#999;>"),io=S('<div class=confirmation-dialog-overlay role=button tabindex=-1><div class=confirmation-dialog role=dialog aria-modal=true><div class=confirmation-dialog-header><i class="codicon codicon-trash"></i>Delete </div><div class=confirmation-dialog-body></div><div class=confirmation-dialog-actions><button type=button class=button-secondary><i class="codicon codicon-close"></i>Cancel</button><button type=button class=button-destructive><i class="codicon codicon-trash"></i>Delete'),ro=S("<div>• <span class=confirmation-dialog-file-name>");const ao=e=>(ge(()=>{if(e.isOpen){const t=n=>{n.key==="Escape"&&e.onCancel()};window.addEventListener("keydown",t),Se(()=>window.removeEventListener("keydown",t))}}),m(Q,{get when(){return e.isOpen},get children(){var t=eo(),n=t.firstChild,i=n.firstChild;i.firstChild;var r=i.nextSibling,a=r.firstChild,l=a.nextSibling,o=r.nextSibling,s=o.firstChild,d=s.nextSibling;return t.$$keydown=u=>{u.key==="Escape"&&e.onCancel()},t.$$click=u=>{u.target===u.currentTarget&&e.onCancel()},g(i,()=>e.title,null),g(r,()=>e.message,a),g(l,()=>e.fileName),Le(s,"click",e.onCancel,!0),Le(d,"click",e.onConfirm,!0),t}})),lo=e=>{ge(()=>{if(e.isOpen){const n=i=>{i.key==="Escape"&&e.onCancel()};window.addEventListener("keydown",n),Se(()=>window.removeEventListener("keydown",n))}});const t=()=>{const n=e.paths.length;return n===1?["Are you sure you want to delete"," ",(()=>{var i=to();return g(i,()=>e.paths[0]),i})(),"?"]:`Are you sure you want to delete ${n} items?`};return m(Q,{get when(){return e.isOpen},get children(){var n=io(),i=n.firstChild,r=i.firstChild,a=r.firstChild;a.nextSibling;var l=r.nextSibling,o=l.nextSibling,s=o.firstChild,d=s.nextSibling;return n.$$keydown=u=>{u.key==="Escape"&&e.onCancel()},n.$$click=u=>{u.target===u.currentTarget&&e.onCancel()},g(r,()=>e.paths.length===1?"Item":"Items",null),g(l,t,null),g(l,m(Q,{get when(){return e.paths.length>1},get children(){return[ki(),ki(),(()=>{var u=no();return g(u,m(se,{get each(){return e.paths},children:c=>(()=>{var f=ro(),y=f.firstChild,k=y.nextSibling;return g(k,c),f})()})),u})()]}}),null),Le(s,"click",e.onCancel,!0),Le(d,"click",e.onConfirm,!0),n}})};be(["click","keydown"]);var oo=S('<div class=confirmation-dialog-overlay role=button tabindex=-1><div class=confirmation-dialog role=dialog aria-modal=true><div class=confirmation-dialog-header><i class="codicon codicon-file-code"></i></div><div class=confirmation-dialog-body><br><br><div style=font-size:12px;color:#858585;></div></div><div class=confirmation-dialog-actions><button type=button class=button-secondary><i class="codicon codicon-close"></i>Cancel</button><button type=button class=button-secondary><i class="codicon codicon-file"></i></button><button type=button class=button-primary><i class="codicon codicon-new-file">');const Pi=e=>(ge(()=>{if(e.isOpen){const t=n=>{n.key==="Escape"&&e.onCancel()};window.addEventListener("keydown",t),Se(()=>window.removeEventListener("keydown",t))}}),m(Q,{get when(){return e.isOpen},get children(){var t=oo(),n=t.firstChild,i=n.firstChild;i.firstChild;var r=i.nextSibling,a=r.firstChild,l=a.nextSibling,o=l.nextSibling,s=r.nextSibling,d=s.firstChild,u=d.nextSibling;u.firstChild;var c=u.nextSibling;return c.firstChild,t.$$keydown=f=>{f.key==="Escape"&&e.onCancel()},t.$$click=f=>{f.target===f.currentTarget&&e.onCancel()},g(i,()=>e.title||"Load Example",null),g(r,()=>e.message||"Where would you like to load the example code?",a),g(o,()=>e.detail||"Choose to replace the current file content or create a new file tab."),Le(d,"click",e.onCancel,!0),Le(u,"click",e.onLoadInCurrent,!0),g(u,()=>e.currentLabel||"Current File",null),Le(c,"click",e.onLoadInNew,!0),g(c,()=>e.newLabel||"New File",null),t}}));be(["click","keydown"]);const so={dark:{text:"#abb2bf",keyword:"#c678dd",string:"#98c379",number:"#d19a66",comment:"#5c6370",typeName:"#e5c07b",functionName:"#61afef",property:"#e06c75",namespace:"#61afef"},light:{text:"#2f3441",keyword:"#8b38c9",string:"#2f7d32",number:"#b65c1b",comment:"#8b94a7",typeName:"#9f6a00",functionName:"#0f6bbd",property:"#bc4b63",namespace:"#0f6bbd"}},co=e=>{const t=so[e];return Hr.define([{tag:B.content,color:t.text},{tag:[B.keyword,B.controlKeyword,B.definitionKeyword,B.operatorKeyword,B.modifier],color:t.keyword},{tag:[B.moduleKeyword],color:t.keyword,fontWeight:"bold"},{tag:[B.special(B.keyword)],color:t.keyword,fontStyle:"italic"},{tag:[B.string,B.special(B.string)],color:t.string},{tag:[B.number,B.bool,B.null],color:t.number},{tag:B.lineComment,color:t.comment,fontStyle:"italic"},{tag:B.blockComment,color:t.comment,fontStyle:"italic"},{tag:[B.className,B.typeName],color:t.typeName},{tag:B.variableName,color:t.text},{tag:B.function(B.variableName),color:t.functionName},{tag:B.propertyName,color:t.property},{tag:B.namespace,color:t.namespace},{tag:[B.separator,B.punctuation],color:t.text},{tag:B.derefOperator,color:t.text}])},wr=e=>Yr(co(e),{fallback:!0});wr("dark");const uo=Zr({"main program shared import fn always check PrivateDirective/...":B.moduleKeyword,"let const channel label":B.definitionKeyword,"if else while for loop in break continue return await seq first receive send run":B.controlKeyword,"AtomicStatement/atomic AtomicStatement/@":B.modifier,as:B.operatorKeyword,"TemporalExpression/always TemporalExpression/eventually TemporalExpression/until exists":B.special(B.keyword),LocalVariableName:B.variableName,SharedVariableName:B.propertyName,"self Dollar":B.self,PropertyName:B.propertyName,LabelName:B.labelName,TypeName:B.typeName,ProgName:B.className,"FunctionBlock/FnName":B.function(B.definition(B.variableName)),"CallExpression/Variable/LocalVariableName CallExpression/Variable/SharedVariableName CallExpression/MemberExpression/PropertyName":B.function(B.variableName),"ImportPath ImportAlias":B.namespace,"ChannelPath ChannelPath/in":B.propertyName,Number:B.number,String:B.string,BooleanLiteral:B.bool,null:B.null,"=":B.definitionOperator,ArithOp:B.arithmeticOperator,LogicOp:B.logicOperator,BitOp:B.bitwiseOperator,"CompareOp ..":B.compareOperator,"-> =>":B.function(B.punctuation),"( )":B.paren,"[ ]":B.squareBracket,"{ }":B.brace,".":B.derefOperator,", ; : ImportSlash":B.separator,LineComment:B.lineComment,BlockComment:B.blockComment}),fo={__proto__:null,import:10,as:20,shared:30,let:34,const:36,bool:56,int:56,float:56,string:56,void:56,list:60,tuple:64,proc:68,true:334,false:334,null:82,self:86,run:110,if:114,else:118,for:122,exists:124,in:126,always:152,eventually:154,until:156,check:168,main:172,channel:180,send:194,await:198,seq:203,first:205,receive:210,atomic:216,while:224,loop:230,break:234,continue:236,return:240,label:244,private:253,program:254,fn:262},ho=Kr.deserialize({version:14,states:"HnQ`QPOOPzOPOOOOQO'#Fl'#FlOOQO'#FW'#FWQ`QPOOO!PQPO'#C`O!UQPO'#CjO!ZQPO'#EPO!ZQPO'#ERO!`QPO'#ETO!eQPO'#E}O!jQPO'#E|O!rQPO'#E|O!jQPO'#FSP!zOWO'#C^POOO)CAZ)CAZOOQO-E9U-E9UO#VQQO,58zO#_QPO,59UO$tQPO'#EQOOQO,5:k,5:kOOQO,5:m,5:mO&rQPO'#EVOOQO,5:o,5:oOOQO,5;i,5;iOOQO'#Fo'#FoOOQO'#DP'#DPO&yQPO,5;hO!jQPO,5;hO!jQPO,5;nOOQO'#FU'#FUO&yQPO,5;nPOOO'#FV'#FVP'OOWO,58xPOOO,58x,58xO'ZQPO'#CdO'fQPO'#CcOOQO'#FX'#FXO'nQQO1G.fOOQO1G.f1G.fOOQO'#FZ'#FZO'vQPO1G.pO(RQPO'#ClOOQO1G.p1G.pOOQO'#Co'#CoOOQO'#Cp'#CpOOQO'#Fr'#FrOOQO'#DU'#DUOOQO'#DW'#DWO#jQPO'#DZO(^QPO'#D]O(eQPO'#FwOOQO'#Fx'#FxO#jQPO'#DnO,bQPO'#F_OOQO'#Fw'#FwO,iQPO,5:lOOQO,5:l,5:lO!jQPO'#DdO#jQPO'#DfO(UQPO'#DjO#jQPO'#DyO,pQPO'#D`O,xQQO'#EWO-TQPO'#FxO-`QPO'#FxO${QPO'#EkOOQO'#F|'#F|OOQO'#F`'#F`O-kQPO,5:qOOQO,5:q,5:qO-rQPO'#EXO-rQPO'#E`O.TQPO'#EbO#jQPO'#EnO#jQPO'#EoO(UQPO'#EqO${QPO'#ErO.bQPO'#EtO.gQPO'#EwO!jQPO'#EyO.nQPO'#FQO!`QPO1G1SO&yQPO1G1SO&yQPO1G1YO.yQPO1G1YPOOO-E9T-E9TPOOO1G.d1G.dO/OQQO'#FYO/TQPO,59OOOQO,58},58}O!jQPO,58}OOQO-E9V-E9VOOQO7+$Q7+$QOOQO-E9X-E9XOOQO7+$[7+$[O(RQPO'#CqOOQO'#Fq'#FqO/`QQO,59WO/kQPO,59uO/uQPO'#F{OOQO'#Fz'#FzO0SQPO,59wO0XQPO,59zO0dQPO'#DcOOQO,59|,59|OOQO,5:Y,5:YO#jQPO,5:]O#jQPO,5:]O#jQPO,5:]O#jQPO,5:]O#jQPO,5:]O#jQPO,5:]O#jQPO,5:]O#jQPO,5:]O#jQPO,5:iOOQO,5;y,5;yO#jQPO,5:eOOQO-E9]-E9]OOQO1G0W1G0WOOQO'#Fv'#FvO0kQPO,5:OO0sQPO,5:QO0zQPO,5:UO1eQPO,5:eO#jQPO,5:rOOQO,5:x,5:xOOQO,5:y,5:yOOQO,5;V,5;VOOQO-E9^-E9^OOQO1G0]1G0]OOQO'#GO'#GOOOQO'#F}'#F}O4]QPO'#EZO4hQPO,5:sO4mQPO,5:zO4rQPO,5:|O-rQPO'#EhO4yQPO'#EdOOQO,5:|,5:|O5OQPO,5:|O7bQPO,5;YO7bQPO,5;ZO7iQPO,5;]OOQO,5;^,5;^OOQO,5;`,5;`O7nQPO,5;cOOQO,5;c,5;cOOQO'#E{'#E{O7uQPO,5;eO7zQPO'#FRO8PQPO'#GSOOQO'#GR'#GRO8XQPO,5;lOOQO7+&n7+&nO!`QPO7+&nO8^QPO7+&tO8cQPO7+&tOOQO,5;t,5;tOOQO-E9W-E9WOOQO'#Cg'#CgO8qQPO1G.iO8vQPO'#FsO9OQPO,59]OOQO1G.r1G.rO#jQPO1G.rO8cQPO1G.rOOQO1G/a1G/aO#jQPO'#F^O9TQPO1G/bO9]QPO,5<gO9gQPO,5<gOOQO1G/c1G/cOOQO'#Da'#DaOOQO1G/f1G/fO9rQPO,59}OOQO1G/w1G/wO<|QPO1G/wO=TQPO1G/wO@aQPO1G/wO@hQPO1G/wOCqQPO1G/wOC{QPO1G/wODVQPO1G/wOF}QPO1G0TOIiQPO1G0PO!jQPO,5<bOOQO1G/j1G/jO#jQPO'#DhOLaQPO1G/lO#jQPO1G/pO! lQPO1G0^O! sQSO,5<iO! zQPO1G0_O!!]QPO1G0fOOQO1G0h1G0hO!!bQPO,5;SO.ZQPO,5;OO${QPO1G0hO!!gQPO1G0tOOQO1G0u1G0uO#jQPO1G0wOOQO1G0}1G0}OOQO1G1P1G1PO8cQPO,5;mO!$yQPO,5<nO!%UQPO,5<nOOQO1G1W1G1WOOQO<<JY<<JYO8cQPO<<J`OOQO'#Cw'#CwOOQO'#Cy'#CyOOQO'#C{'#C{OOQO'#C}'#C}OOQO'#Cv'#CvO!%^QPO'#CvO!%cQPO'#CvO!%hQPO'#CvO!`QPO<<J`OOQO7+$T7+$TO!%mQPO,5<_O!%{QPO,5<_OOQO1G.w1G.wO!&TQPO7+$^O!&[QQO7+$^O!&dQPO,5;xOOQO-E9[-E9[OOQO7+$|7+$|O!&qQPO1G2ROOQO1G/i1G/iOOQO1G1|1G1|O!&{QPO,5:SO!'VQPO7+%WO0sQPO7+%[OOQO7+%x7+%xOOQO1G2T1G2TOOQO1G0a1G0aO!'[QPO'#FuOOQO'#Ft'#FtO!'dQPO7+%yOOQO7+&Q7+&QO!'iQPO1G0nO!'tQPO'#EgO!)ZQPO'#EgOOQO'#Fa'#FaO!*qQPO1G0jO!*{QPO7+&SO!-[QPO7+&`O!-dQPO7+&cOOQO1G1X1G1XOOQO,5;},5;}O!.WQPO1G2YOOQO-E9a-E9aO!`QPOAN?zO8cQPO,59bO! zQPO,59bO!jQPO,59bOOQOAN?zAN?zOOQO,5;v,5;vO!.cQPO1G1yOOQO-E9Y-E9YOOQO<<Gx<<GxO#jQPO<<GxOOQO1G/n1G/nO!.qQPO1G/nOOQO<<Hr<<HrOOQO<<Hv<<HvO!.vQPO,5<aO!/XQPO,5<aO!/aQQO<<IeO!/fQPO'#GQOOQO'#GP'#GPO!/nQPO7+&YO${QPO,5;ROOQO,5;R,5;ROOQO-E9_-E9_OOQO7+&U7+&UOOQO<<In<<InOOQO<<Iz<<IzOOQO<<I}<<I}P(UQPO'#FcOOQOG25fG25fO!/sQPO1G.|O!/xQPO1G.|P(RQPO'#F[O!0QQPOAN=dOOQO7+%Y7+%YOOQO,5;w,5;wO!0XQPO1G1{OOQO-E9Z-E9ZO-rQPOAN?PO!0jQPO,5<lO!0uQPO,5<lOOQO<<It<<ItOOQO1G0m1G0mOOQO7+$h7+$hOOQOG23OG23OP8cQPO'#F]O!0}QPOG24kOOQO,5;|,5;|O!1SQPO1G2WOOQO-E9`-E9`OOQOLD*VLD*VP(UQPO'#Fb",stateData:"!1e~O$YOS$ZOSPOS$[PQ~OTTO_UO!nVO!vWO!xXO#aYO#sZO#w]O~O$[^O~OUaO~OUbO~OUcO~OUfO~O#rhO~O$aiO$diO~O#slO#wmO~O$]pO$^pO$_rO~O]wO$bsO~O]{OazObzO~Of!ROv!UOw!UOy!UO{!QO|!QO!Q!SO!X![O!Z!]O!_!^O!`!^O!c!VO!d!VO!n!_O!o!_O$a|O$d}O$m!PO~O]!ZO~P#jOUfOazObzOf!ROv!UOw!UOy!UO{!QO|!QO!Q!SO!X![O!Z!lO!_!nO!|!iO#T!jO#V!kO#`!dO#a!dO#d!mO#g!oO#i!pO#j!pO#l!qO#n!rO$a|O$d}O$m!PO~O]!hO~P${Of!sO~O$]pO$^pO$_!yO~OX!zOYWX[WX~OY!}O[!|O~O]#PO$bsO~O]#ROazObzO~Of#SO$a|O$d}O~O!R$nP~P#jOf#[Ot#ZO[$kX!d$kX!f$kX!g$kX!h$kX!i$kX!j$kX!k$kX!l$kX!p$kX!r$kXg$kXh$kX!R$kXU$kX]$kXv$kXw$kXy$kX{$kX|$kX!Q$kX!X$kX!Z$kX!_$kX!`$kX!c$kX!n$kX!o$kX#]$kX#^$kX$a$kX$d$kX$m$kXa$kXb$kX!|$kX#T$kX#V$kX#`$kX#a$kX#d$kX#g$kX#i$kX#j$kX#l$kX#n$kX~O!d#`O!f#_O!g#aO!h#bO!i#cO!j#dO!k#eO!l#fO!p#iO!r#gO~O[#hO~P+pO]#kO~P#jOf#[Ot#ZO~Ou#qOf$lXt$lX~O[#rOf$lXt$lX~O[#sOf$lXt$lX~O]#vO~P${O{#wO|#wO!a#wO$aiO$diO~O#X$OO#Y$OO#]#}O~P#jO[$VO~O[$XO~P#jO$a|O$d}Oh$uP~O!l$cO~O$b$dO~OX!zOYWa[Wa~O[$jOi$lOu$kO~Og$nOh$mO~P+pOg$pO!R$oXh$oX~P+pO!R$rO~Ov$tO$aiO$diO~Oh$nP~P#jOf#[Ot%QO~OU%SO~P+pO!a%UO~O!d#`O!f#_O!g#aO!h#bO!i#cO!j#dO~O[!ma!k!ma!l!ma!p!ma!r!mag!mah!ma!R!maU!ma]!maf!mav!maw!may!ma{!ma|!ma!Q!ma!X!ma!Z!ma!_!ma!`!ma!c!ma!n!ma!o!ma#]!ma#^!ma$a!ma$d!ma$m!maa!mab!ma!|!ma#T!ma#V!ma#`!ma#a!ma#d!ma#g!ma#i!ma#j!ma#l!ma#n!ma~P1POt%WOf!}X[!}X~Of%XO~Of#[O~O[%ZO~P+pOU%]O~O[%ZO#^%^OU#Ua]#Uaa#Uab#Uaf#Uav#Uaw#Uay#Ua{#Ua|#Ua!Q#Ua!X#Ua!Z#Ua!_#Ua!|#Ua#T#Ua#V#Ua#`#Ua#a#Ua#d#Ua#g#Ua#i#Ua#j#Ua#l#Ua#n#Ua$a#Ua$d#Ua$m#Ua!`#Ua!c#Ua!d#Ua!n#Ua!o#Ua#]#Ua~OUfO~P+pO!a%aO~O[%bO~P+pO[%cO~Oi%dO~Og%eOh$vX~Oh%gO~O!l%iO~Ol%jOn%kOp%lOr%mO~O[%sO~Og%tOh$gX~Oh%vO~Og$nOh%{O~O!R$oah$oa~P#jOg%|O!R$oah$oa~Oh%}O~O!f#_O[!ei!g!ei!h!ei!i!ei!j!ei!k!ei!l!ei!p!ei!r!eig!eih!ei!R!eiU!ei]!eif!eiv!eiw!eiy!ei{!ei|!ei!Q!ei!X!ei!Z!ei!_!ei!`!ei!c!ei!n!ei!o!ei#]!ei#^!ei$a!ei$d!ei$m!eia!eib!ei!|!ei#T!ei#V!ei#`!ei#a!ei#d!ei#g!ei#i!ei#j!ei#l!ei#n!ei~O!d!ei~P9wO!d#`O~P9wO!d#`O!f#_O!g#aO[!ei!i!ei!j!ei!k!ei!l!ei!p!ei!r!eig!eih!ei!R!eiU!ei]!eif!eiv!eiw!eiy!ei{!ei|!ei!Q!ei!X!ei!Z!ei!_!ei!`!ei!c!ei!n!ei!o!ei#]!ei#^!ei$a!ei$d!ei$m!eia!eib!ei!|!ei#T!ei#V!ei#`!ei#a!ei#d!ei#g!ei#i!ei#j!ei#l!ei#n!ei~O!h!ei~P=[O!h#bO~P=[O!d#`O!f#_O!g#aO!h#bO!i#cO[!ei!k!ei!l!ei!r!eig!eih!ei!R!eiU!ei]!eif!eiv!eiw!eiy!ei{!ei|!ei!Q!ei!X!ei!Z!ei!_!ei!`!ei!c!ei!n!ei!o!ei#]!ei#^!ei$a!ei$d!ei$m!eia!eib!ei!|!ei#T!ei#V!ei#`!ei#a!ei#d!ei#g!ei#i!ei#j!ei#l!ei#n!ei~O!j!ei!p!ei~P@oO!j#dO!p#iO~P@oO!k#eO!l#fO!p#iO[!ei!r!eig!eih!ei!R!eiU!ei]!eif!eiv!eiw!eiy!ei{!ei|!ei!Q!ei!X!ei!Z!ei!_!ei!`!ei!c!ei!n!ei!o!ei#]!ei#^!ei$a!ei$d!ei$m!eia!eib!ei!|!ei#T!ei#V!ei#`!ei#a!ei#d!ei#g!ei#i!ei#j!ei#l!ei#n!ei~P1PO[!qig!qih!qi!R!qiU!qi]!qif!qiv!qiw!qiy!qi{!qi|!qi!Q!qi!X!qi!Z!qi!_!qi!`!qi!c!qi!n!qi!o!qi#]!qi#^!qi$a!qi$d!qi$m!qia!qib!qi!|!qi#T!qi#V!qi#`!qi#a!qi#d!qi#g!qi#i!qi#j!qi#l!qi#n!qi~P+pO!p#iO[!mi!k!mi!l!mi!r!mig!mih!mi!R!miU!mi]!mif!miv!miw!miy!mi{!mi|!mi!Q!mi!X!mi!Z!mi!_!mi!`!mi!c!mi!n!mi!o!mi#]!mi#^!mi$a!mi$d!mi$m!mia!mib!mi!|!mi#T!mi#V!mi#`!mi#a!mi#d!mi#g!mi#i!mi#j!mi#l!mi#n!mi~P1PO!]&QO[!Yi!d!Yi!f!Yi!g!Yi!h!Yi!i!Yi!j!Yi!k!Yi!l!Yi!p!Yi!r!Yig!Yih!Yi!R!YiU!Yi]!Yif!Yiv!Yiw!Yiy!Yi{!Yi|!Yi!Q!Yi!X!Yi!Z!Yi!_!Yi!`!Yi!c!Yi!n!Yi!o!Yi#]!Yi#^!Yi$a!Yi$d!Yi$m!Yia!Yib!Yi!|!Yi#T!Yi#V!Yi#`!Yi#a!Yi#d!Yi#g!Yi#i!Yi#j!Yi#l!Yi#n!Yi~O[&SO~P+pO#O&UO~P-rOl%jOn%kOp%lOr%mOh$hP~O[&YO~Of&ZO~O!]&aOU#bi]#bia#bib#bif#biv#biw#biy#bi{#bi|#bi!Q#bi!X#bi!Z#bi!_#bi!|#bi#T#bi#V#bi#`#bi#a#bi#d#bi#g#bi#i#bi#j#bi#l#bi#n#bi$a#bi$d#bi$m#bi[#bi!`#bi!c#bi!d#bi!n#bi!o#bi#]#bi~O$a|O$d}Oh$va~Og&eOh$va~Of&hO~Of&iO~Of&jO~Of#SO$a|O$d}Oh$ga~Og&mOh$ga~O[&oO~P+pO[&oOu&pO~Og$Qah$Qa!R$Qa~P+pO!R$oih$oi~P#jO[&rO]&qO~P+pOU%SO~Og&uOh$iX~Oh&wO~O$a|O$d}Oh$sP~O[&|O#^&{O]#ZXf#ZXv#ZXw#ZXy#ZX{#ZX|#ZX!Q#ZX!X#ZX!Z#ZX!_#ZX!`#ZX!c#ZX!n#ZX!o#ZX#]#ZX$a#ZX$d#ZX$m#ZX~P+pO[&|O#^&{O]#ZXf#ZXv#ZXw#ZXy#ZX{#ZX|#ZX!Q#ZX!X#ZX!Z#ZX!_#ZX!`#ZX!c#ZX!d#ZX!n#ZX!o#ZX#]#ZX$a#ZX$d#ZX$m#ZX~O]'OO#]#}O~P#jO['POU#Uq]#Uqa#Uqb#Uqf#Uqv#Uqw#Uqy#Uq{#Uq|#Uq!Q#Uq!X#Uq!Z#Uq!_#Uq!|#Uq#T#Uq#V#Uq#`#Uq#a#Uq#d#Uq#g#Uq#i#Uq#j#Uq#l#Uq#n#Uq$a#Uq$d#Uq$m#Uq!`#Uq!c#Uq!d#Uq!n#Uq!o#Uq#]#Uq~OUfO!Z!lO~O!d#`O!f#_O!g#aO!h#bO!i#cO!j#dO!k#eO!l#fO!p#iO!r#gO~P${O$a|O$d}Oh$vi~Of#SO$a|O$d}Oh$gi~O]'YO~Ol%jOn%kOp%lOr%mOh$ia~Og'[Oh$ia~O#P'^O~Og'_Oh$tX~Oh'aO~Oh'cO~Oh'cOt%QO~O['dO~P+pOl%jOn%kOp%lOr%mOh$ii~O$a|O$d}Oh$ta~Og'hOh$ta~O['jO~O$a|O$d}Oh$ti~OP$[X!fX~",goto:"8z$wPP$xP${PP%P%TPP%XPP${P%[PP%i%i&tPPPP&{'eP'qP'}P(ZP(gPPPP(tP)pPP(t(t(tPP)p*n*q+o+yP,wP-lP,wPPP,wPP,wPPPPPPP,wPPP,wP${-u${P${P-{%`%`P.nPP%`%`%`P%`P.zPP.}/RPP%`PP/Y%`P%`%`P%`PP%`P%`P/f${/iPP/m/y${P0R0X0_0e0k0q0w0}1T1_1e1k1q1wPPPPPPPP1}PP2RP2n2y4b4e4k4o4u6rP7p7v7z8_8e8n8q8t8wR_PTQOSTuavTtavR$g!}Sxby_!ef!d!g!o%^&b&{#c!Ocfz!R!S!V!Y!]!^!_!d!g!k!l!m!n!o!q!s#S#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%^%a%e%t%|&Z&_&b&e&m&p&{'S'W'_'h'kZ#Tz#S%t&m'WQ%r$cQ%x$lS&V%X&iQ&c%dQ&g%iQ'U&hV'Z&u'['ee%n$c$l%X%d%i&h&i&u'['ee%o$c$l%X%d%i&h&i&u'['ee%p$c$l%X%d%i&h&i&u'['ee%q$c$l%X%d%i&h&i&u'['eQkZQ!ulS#l![&jR&O%Q!s!Ucf!R!S!V!Y!]!_!d!g!k!l!m!o!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%^%a%|&_&b&p&{!d!Uc!R!S!V!Y!]!_!k!l!m!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%a%|&_&p_!af!d!g!o%^&b&{R$t#Z!d!Uc!R!S!V!Y!]!_!k!l!m!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%a%|&_&p_!bf!d!g!o%^&b&{S#]!T!`Q%R#mR%Y#{!d!Uc!R!S!V!Y!]!_!k!l!m!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%a%|&_&p_!cf!d!g!o%^&b&{!e!Xc!R!S!V!Y!]!_!k!l!m!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%a%|&_&pQ%T#nQ&s&QR&t&RQdVReWQgX^!ef!d!g!o%^&b&{Q$`!tQ%_$RQ%`$SQ%h$aQ&k%rQ'Q&aR'T&gQ#z!iQ#{!jQ%[#}R'f'^R$P!kT&^%]&_Q$Q!kT&]%]&_^!ef!d!g!o%^&b&{R'Q&aR$Z!rT[OSQ!tkQ!woQ$a!uR$b!vQ$]!sV&d%e&e'SQo]R!vmQq^R!xqQSOR`SQvaR#OvQ!{sR$e!{QybR#QyQ%u$hR&n%uQ&v&VR']&vQ$o#VQ$q#WT%z$o$qQ!YcR#j!YQ!gfR#u!gQ&_%]R&}&_Q'`&xR'i'`Q%f$]R&f%fTROSYjZl![%Q&jSn]mY#w!i!j#}%W'^Q$Y!rQ$f!}R$s#ZQ#UzQ$h#SV&l%t&m'W!r!Qcf!R!S!V!Y!]!_!d!g!k!l!m!o!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%^%a%|&_&b&p&{Y#Tz#S%t&m'WQ#o!^Q$T!nW$[!s%e&e'SQ&x&ZV'g'_'h'kR$i#SQ&X%XR'U&iT&W%X&iQ#m![R'V&jS!Wc!YQ#V!RS#W!S#[Q#^!VQ#n!]Q#p!_Q#|!kQ$R!lQ$S!mQ$W!qQ$v#_Q$w#`Q$x#aQ$y#bQ$z#cQ${#dQ$|#eQ$}#fQ%O#gQ%P#iQ%V#qQ%w$kU%y$n$p%|Q&P%SQ&R%US&[%]&_Q&b%aR'X&p!d!Tc!R!S!V!Y!]!_!k!l!m!q#[#_#`#a#b#c#d#e#f#g#i#q$k$n$p%S%U%]%a%|&_&p_!`f!d!g!o%^&b&{Q#Y!SR$u#[T#X!S#[S!ff!gQ#t!dQ$U!oQ&`%^Q'R&bR'b&{X#y!i!j#}'^W#x!i!j#}'^R&T%WR&z&ZR&y&ZR$_!sR$^!s",nodeNames:"⚠ LineComment BlockComment Project ImportBlock import { ImportItem ImportPath ImportSlash as ImportAlias ; } GlobalBlock shared Declaration let const LocalVariableName SharedVariableName TuplePattern ( , ) : Type TypeName TypeName TypeName TypeName TypeName TypeName TypeName TypeName ProgName . = Number String BooleanLiteral null Variable self Dollar ParenthesizedExpression TupleExpression ListExpression [ ] MemberExpression PropertyName CallExpression ArgList RunExpression run IfExpression if ExpressionBlock else QuantifiedExpression for exists in UnaryExpression LogicOp ArithOp BinaryExpression ArithOp BitOp CompareOp CompareOp BitOp LogicOp -> TemporalExpression always eventually until RangeExpression .. ConditionBlock FormulaBlock CheckBlock check MainBlock main CodeBlock AssignmentStatement ChannelDeclarationStatement channel ChannelPath ArithOp CompareOp CallStatement RunStatement SendStatement send WaitStatement await WaitingBlock seq first WaitingBlockCase ReceiveExpression receive => AtomicStatement atomic @ IfStatement WhileStatement while ForStatement LoopStatement loop BreakLoopStatement break continue ReturnStatement return LabelStatement label LabelName ProgramBlock PrivateDirective private program ParameterList Parameter FunctionBlock fn FnName",maxTerm:176,skippedNodes:[0,1,2,133],repeatNodeCount:13,tokenData:".a~RrXY#]YZ#k[]#]]^#kpq#]qr#prs#}tu%uuv%zvw&Pxy&^yz&cz{&h{|&o|}&t}!O&y!O!P'W!P!Q'e!Q!R(`!R![)V![!]*b!]!^*g!^!_*l!_!`+R!`!a+c!b!c+p!c!}+u!}#O,w#P#Q,|#R#S-R#T#o-d#o#p-}#p#q.S#q#r.[~#bR$Y~XY#][]#]pq#]~#pO$Z~~#uP!c~!_!`#xQ#}O!iQ~$SWw~OY#}Zr#}rs$ls#O#}#O#P$q#P;'S#};'S;=`%o<%lO#}~$qOw~~$tRO;'S#};'S;=`$};=`O#}~%SXw~OY#}Zr#}rs$ls#O#}#O#P$q#P;'S#};'S;=`%o;=`<%l#}<%lO#}~%rP;=`<%l#}~%zO|~Q&PO!fQ~&UP!j~vw&X~&^O!k~~&cOf~~&hOh~Y&oO#OW!fQ~&tO!d~~&yOg~~'OP!d~!`!a'R~'WO!l~~']Pt~!O!P'`~'eO!r~~'lQX~!fQz{'r!P!Q'w~'wO$[~~'|SP~OY'wZ;'S'w;'S;=`(Y<%lO'w~(]P;=`<%l'w~(eUv~!O!P(w!Q![)V!d!e)b!z!{)v#U#V)b#l#m)v~(zP!Q![(}~)SPv~!Q![(}~)[Qv~!O!P(w!Q![)V~)eQ!Q!R)k!R!S)k~)pQv~!Q!R)k!R!S)k~)yR!Q![*S!c!i*S#T#Z*S~*XRv~!Q![*S!c!i*S#T#Z*S~*gOi~~*lO[~Q*qQ!hQ!^!_*w!_!`*|Q*|O!gQQ+RO!hQU+WQuS!_!`#x!`!a+^Q+cO#^QU+jQ!hQ#PS!_!`*|!`!a*w~+uO#a~^+|U$bS$dY}!O,`!O!P,`!Q![+u!c!}+u#R#S+u#T#o+uS,eU$bS}!O,`!O!P,`!Q![,`!c!},`#R#S,`#T#o,`~,|O!Q~~-RO!R~Y-WS$aY!Q![-R!c!}-R#R#S-R#T#o-R^-kU$bS$aY}!O,`!O!P,`!Q![-d!c!}-d#R#S-d#T#o-d~.SOU~~.XP!j~#p#q&X~.aO]~",tokenizers:[1,2,3,new Jr("j~RQYZXz{^~^O$^~~aP!P!Qd~iO$_~~",25,151)],topRules:{Project:[0,3]},specialized:[{term:155,get:e=>fo[e]||-1}],tokenPrec:2867}),Dn=e=>`file:///${e.split("/").map(encodeURIComponent).join("/")}`,Sn=e=>decodeURIComponent(e.replace(/^file:\/\/\//,""));function go(e,t){const n=e.slice(0,Math.max(0,Math.min(t,e.length)));return{line:n.split(`
`).length-1,character:n.length-n.lastIndexOf(`
`)-1}}function Ve(e,t){let n=0;for(let r=0;r<t.line;r++){const a=e.indexOf(`
`,n);if(a<0)return e.length;n=a+1}const i=e.indexOf(`
`,n);return Math.min(n+t.character,i<0?e.length:i)}class mo{worker;nextId=0;pending=new Map;documents=new Map;ready;closed=!1;constructor(){this.worker=new Worker(new URL("/dev/editor/assets/language-server.worker-Bu44P1RJ.js",import.meta.url),{type:"module"}),this.worker.onmessage=t=>{const{id:n,result:i,error:r}=t.data,a=this.pending.get(n);a&&(clearTimeout(a.timer),this.pending.delete(n),r?a.reject(new Error(r.message)):a.resolve(i))},this.worker.onerror=()=>this.dispose(new Error("Althread language worker failed to start")),this.ready=this.send("initialize",{capabilities:{general:{positionEncodings:["utf-16"]},textDocument:{completion:{completionItem:{snippetSupport:!0}}}},rootUri:null}).then(()=>this.notify({jsonrpc:"2.0",method:"initialized"})),this.ready.catch(()=>{})}get isClosed(){return this.closed}notify(t){this.closed||this.worker.postMessage(t)}send(t,n){if(this.closed)return Promise.reject(new Error("Language client closed"));const i=this.nextId++;return new Promise((r,a)=>{const l=setTimeout(()=>{this.pending.delete(i),a(new Error(`Language request timed out: ${t}`))},15e3);this.pending.set(i,{resolve:o=>r(o),reject:a,timer:l}),this.worker.postMessage({jsonrpc:"2.0",id:i,method:t,params:n})})}async request(t,n,i){await this.ready;const r=new Set(Object.keys(i).map(Dn));for(const a of this.documents.keys())r.has(a)||(this.notify({jsonrpc:"2.0",method:"textDocument/didClose",params:{textDocument:{uri:a}}}),this.documents.delete(a));for(const[a,l]of Object.entries(i)){const o=Dn(a),s=this.documents.get(o);if(s?.text===l)continue;const d=(s?.version??0)+1;this.documents.set(o,{text:l,version:d}),s?this.notify({jsonrpc:"2.0",method:"textDocument/didChange",params:{textDocument:{uri:o,version:d},contentChanges:[{text:l}]}}):this.notify({jsonrpc:"2.0",method:"textDocument/didOpen",params:{textDocument:{uri:o,version:d,text:l,languageId:a.endsWith(".alt")?"althread":"plaintext"}}})}return this.send(t,n)}dispose(t=new Error("Language client closed")){if(!this.closed){this.closed=!0,this.worker.terminate();for(const n of this.pending.values())clearTimeout(n.timer),n.reject(t);this.pending.clear()}}}let jt;const po=()=>((!jt||jt.isClosed)&&(jt=new mo),jt),vo={2:"method",3:"function",6:"variable",7:"class",9:"namespace",14:"keyword",15:"keyword",21:"constant",25:"type"},Sr=fn.define(),yo=()=>Xn.define({create:()=>null,update(e,t){(t.docChanged||t.selection)&&(e=null);for(const n of t.effects)n.is(Sr)&&(e=n.value);return e},provide:e=>ia.from(e)}),Ht=fn.define(),bo=()=>Xn.define({create:()=>null,update(e,t){t.docChanged&&(e=null);for(const n of t.effects)n.is(Ht)&&(e=n.value);return e},provide:e=>ra.from(e)});function xt(e,t="cm-lsp-info"){const n=document.createElement("div");return n.className=t,n.textContent=e,n}function Oo(e,t){for(const n of[...t].sort((i,r)=>Ve(e,r.range.start)-Ve(e,i.range.start)))e=e.slice(0,Ve(e,n.range.start))+n.newText+e.slice(Ve(e,n.range.end));return e}function $o(e){const t=yo(),n=bo();let i=!1;const r=Dn(e.filePath),a=p=>({...e.getWorkspace?.(),[e.filePath]:p}),l=(p,$,b)=>i?Promise.reject(new Error("Editor language session closed")):po().request(p,$,a(b)),o=(p,$)=>({textDocument:{uri:r},position:go(p,$)}),s=(p,$)=>!i&&p.state.doc.toString()===$,d=(p,$)=>{if($.uri===r){const b=Ve(p.state.doc.toString(),$.range.start);p.dispatch({selection:la.cursor(b),effects:We.scrollIntoView(b,{y:"center"})}),p.focus()}else e.onNavigate?.(Sn($.uri),$.range.start)},u=(p,$=p.state.selection.main.head)=>{const b=p.state.doc.toString();return l("textDocument/definition",o(b,$),b).then(w=>{w&&s(p,b)&&d(p,w)}).catch(console.warn),!0},c=p=>{p.dispatch({effects:Ht.of(null)}),p.focus()},f=p=>{const $=p.state.doc.toString();return l("textDocument/references",{...o($,p.state.selection.main.head),context:{includeDeclaration:!0}},$).then(b=>{s(p,$)&&p.dispatch({effects:Ht.of(()=>{const w=xt(`${b.length} reference(s)`,"cm-lsp-panel");for(const E of b){const j=document.createElement("button");j.textContent=`${Sn(E.uri)}:${E.range.start.line+1}:${E.range.start.character+1}`,j.onclick=()=>d(p,E),w.append(j)}const P=document.createElement("button");return P.textContent="Close",P.onclick=()=>c(p),w.append(P),{dom:w,top:!1}})})}).catch(console.warn),!0},y=p=>{if(p.state.readOnly)return!1;const $=p.state.doc.toString(),b=o($,p.state.selection.main.head);return l("textDocument/prepareRename",b,$).then(w=>{!w||!s(p,$)||p.dispatch({effects:Ht.of(()=>{const P=document.createElement("form");P.className="cm-lsp-panel";const E=document.createElement("label");E.textContent="Rename symbol: ";const j=document.createElement("input");j.value=w.placeholder,j.required=!0,j.pattern="[a-zA-Z][a-zA-Z0-9_]*",E.append(j),P.append(E);const te=document.createElement("button");te.type="submit",te.textContent="Rename",P.append(te);const G=document.createElement("button");G.type="button",G.textContent="Cancel",G.onclick=()=>c(p),P.append(G);const N=xt("");return N.setAttribute("role","status"),P.append(N),P.onkeydown=M=>{M.key==="Escape"&&(M.preventDefault(),c(p))},P.onsubmit=M=>{M.preventDefault();const I=a($);te.disabled=!0,l("textDocument/rename",{...b,newName:j.value},$).then(D=>{if(!s(p,$)||p.state.readOnly)return;if(!D){N.textContent="Cannot rename: invalid name, name conflict, or read-only reference.";return}const U=a($),h={};for(const[x,T]of Object.entries(D.changes)){const C=Sn(x);if(I[C]===void 0||I[C]!==U[C]){N.textContent="A file changed. Retry the rename.";return}if(x!==r&&!e.onWorkspaceChange){N.textContent="Cross-file rename is unavailable in this editor.";return}h[C]=Oo(I[C],T)}e.onWorkspaceChange?.(h);const v=h[e.filePath];v!==void 0&&v!==p.state.doc.toString()&&p.dispatch({changes:{from:0,to:p.state.doc.length,insert:v},userEvent:"input.rename"}),c(p)}).catch(D=>{N.textContent=String(D)}).finally(()=>{te.disabled=!1})},{dom:P,top:!0,mount:()=>{j.focus(),j.select()}}})})}).catch(console.warn),!0},k=async p=>{if(p.state.readOnly)return null;const $=p.matchBefore(/\w*/),b=p.state.sliceDoc(Math.max(0,p.pos-1),p.pos);if(!p.explicit&&!$?.text&&b!==".")return null;const w=p.state.doc.toString();try{const P=await l("textDocument/completion",o(w,p.pos),w);return p.aborted||i?null:{from:$?.from??p.pos,options:P.items.map(E=>({label:E.label,type:vo[E.kind]??"variable",detail:E.detail,info:E.documentation,apply:E.insertTextFormat===2?aa((E.insertText??E.label).replace(/\$(\d+)/g,(j,te)=>`\${${te==="0"?"99":te}:}`)):E.insertText}))}}catch(P){return i||console.warn("Althread completion unavailable",P),null}},O=ea.fromClass(class{constructor(p){this.view=p,i=!1}timer;update(p){!p.docChanged&&!p.selectionSet&&!p.focusChanged||(clearTimeout(this.timer),!(!p.view.hasFocus||p.view.state.readOnly)&&(this.timer=setTimeout(()=>this.signature(),150)))}signature(){const p=this.view,$=p.state.doc.toString(),b=p.state.selection.main.head;l("textDocument/signatureHelp",o($,b),$).then(w=>{if(!s(p,$)||p.state.selection.main.head!==b||!p.hasFocus)return;const P=w?.signatures[w.activeSignature];p.dispatch({effects:Sr.of(P?{pos:b,above:!0,create:()=>{const E=xt(P.label),j=P.parameters[w.activeParameter];return j&&E.append(xt(`Parameter ${w.activeParameter+1}: ${j.label}`)),{dom:E}}}:null)})}).catch(w=>{i||console.warn(w)})}destroy(){i=!0,clearTimeout(this.timer)}});return{completion:k,extension:[O,t,n,ta(async p=>{if(p.state.readOnly)return[];const $=p.state.doc.toString();try{const b=await l("textDocument/diagnostic",{textDocument:{uri:r}},$);return s(p,$)?b.items.map(w=>({from:Ve($,w.range.start),to:Ve($,w.range.end),severity:"error",message:w.message,source:w.source})):[]}catch(b){return i||console.warn("Althread diagnostics unavailable",b),[]}},{delay:450}),na(async(p,$)=>{const b=p.state.doc.toString();try{const w=await l("textDocument/hover",o(b,$),b);return!w||!s(p,b)?null:{pos:Ve(b,w.range.start),end:Ve(b,w.range.end),above:!0,create:()=>({dom:xt(w.contents.value)})}}catch{return null}}),Gn.of([{key:"F12",run:u},{key:"Shift-F12",run:f},{key:"F2",run:y},{key:"Escape",run:p=>p.state.field(n)?(c(p),!0):!1}]),We.domEventHandlers({mousedown(p,$){if(!(p.metaKey||p.ctrlKey)||p.button!==0)return!1;const b=$.posAtCoords({x:p.clientX,y:p.clientY});return b===null?!1:(p.preventDefault(),u($,b))}}),We.baseTheme({".cm-lsp-info":{padding:"6px 10px",fontFamily:"var(--app-font-mono)",whiteSpace:"pre-wrap",maxWidth:"600px"},".cm-lsp-panel":{padding:"8px",display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap",maxHeight:"180px",overflow:"auto"},".cm-lsp-panel button, .cm-lsp-panel input":{font:"inherit",color:"inherit",background:"transparent",border:"1px solid #888",borderRadius:"3px",padding:"3px 6px"},".cm-lsp-panel button":{cursor:"pointer"}})]}}const wo=ho.configure({props:[uo,oa.add({Application:e=>e.column(e.node.from)+e.unit}),sa.add({Application:ca})]}),Fn=da.define({parser:wo,languageData:{commentTokens:{line:"//"}}});function So(e){const t=$o(e);return new ua(Fn,[t.extension,Fn.data.of({autocomplete:t.completion})])}const kr=e=>e.split(".").pop()?.toLowerCase()??"",ko=e=>kr(e)==="alt",Po=async e=>{const t=kr(e);switch(t){case"js":case"jsx":case"ts":case"tsx":return(await De(async()=>{const{javascript:n}=await import("./index-eOI6RhYW.js");return{javascript:n}},__vite__mapDeps([0,1]))).javascript({jsx:t.endsWith("x"),typescript:t.startsWith("ts")});case"css":return(await De(async()=>{const{css:n}=await import("./index-Cx_6LO9l.js");return{css:n}},__vite__mapDeps([2,1]))).css();case"html":case"htm":return(await De(async()=>{const{html:n}=await import("./index-CildKSvD.js");return{html:n}},__vite__mapDeps([3,1,2,0]))).html();case"json":return(await De(async()=>{const{json:n}=await import("./index-D40zklkW.js");return{json:n}},__vite__mapDeps([4,1]))).json();case"md":case"markdown":return(await De(async()=>{const{markdown:n}=await import("./index-BdSVjGw3.js");return{markdown:n}},__vite__mapDeps([5,1,3,2,0]))).markdown();case"py":return(await De(async()=>{const{python:n}=await import("./index-DcuZuh-q.js");return{python:n}},__vite__mapDeps([6,1]))).python();case"rs":return(await De(async()=>{const{rust:n}=await import("./index-COzmTuQd.js");return{rust:n}},__vite__mapDeps([7,1]))).rust();case"cpp":case"cc":case"cxx":case"c":case"h":case"hpp":return(await De(async()=>{const{cpp:n}=await import("./index-56xEJcFO.js");return{cpp:n}},__vite__mapDeps([8,1]))).cpp();default:return[]}},Pr=fn.define(),In=fn.define();class xo extends za{constructor(t){super(),this.label=t}eq(t){return t.label===this.label}toDOM(){const t=document.createElement("span");return t.className="cm-process-badge",t.textContent=this.label,t}}const Co=Xn.define({create(){return Pt.none},update(e,t){e=e.map(t.changes);for(const n of t.effects)if(n.is(Pr)){const i=n.value,r=[],a=new Map;for(const o of i)a.has(o.line)||a.set(o.line,[]),o.label&&a.get(o.line).push(o.label);const l=Array.from(a.keys()).sort((o,s)=>o-s);for(const o of l)if(o>0&&o<=t.state.doc.lines){const s=t.state.doc.line(o);r.push(Pt.line({class:"cm-exec-line"}).range(s.from));const d=a.get(o);d.length>0&&r.push(Pt.widget({widget:new xo(d.join(", ")),side:1}).range(s.to))}e=Pt.set(r.sort((o,s)=>o.from-s.from))}else n.is(In)&&(e=Pt.none);return e},provide:e=>We.decorations.from(e)}),_o=[Zi(),fa(),Ki(),ha(),ga(),ma(),pa(),Rt.allowMultipleSelections.of(!0),va(),ya(),ba(),Oa(),$a(),wa(),Sa(),ka(),Gn.of([...Pa,...xa,...Ca,..._a,...Ea,...Ta,...Ra])],Eo={dark:{text:"#c9d1d9",background:"#1e1e1e",gutterText:"#5a5f69",gutterActiveText:"#c9d1d9",activeLine:"rgba(255, 255, 255, 0.035)",caret:"#f0a24b",selection:"rgba(64, 120, 192, 0.45)",selectionFocused:"rgba(64, 120, 192, 0.55)",selectionMatch:"rgba(255, 217, 102, 0.12)",tooltipBg:"#252526",tooltipText:"#dddddd",tooltipBorder:"#3c3c3c",completionSelected:"#04395e",completionSelectedText:"#ffffff",execLine:"rgba(232, 146, 52, 0.16)",execBorder:"#e89234",badgeBg:"rgba(232, 146, 52, 0.22)",badgeText:"#f5b56a",foldMarker:"#6b707a"},light:{text:"#2f3441",background:"#fbf6ee",gutterText:"#b0a493",gutterActiveText:"#4a3d2f",activeLine:"rgba(160, 120, 70, 0.07)",caret:"#c96f1a",selection:"rgba(245, 184, 96, 0.35)",selectionFocused:"rgba(245, 184, 96, 0.45)",selectionMatch:"rgba(209, 136, 38, 0.15)",tooltipBg:"#fffaf2",tooltipText:"#2f3441",tooltipBorder:"#dccfbf",completionSelected:"#f1dfc4",completionSelectedText:"#2a1f14",execLine:"rgba(214, 125, 30, 0.14)",execBorder:"#d67d1e",badgeBg:"rgba(201, 111, 26, 0.14)",badgeText:"#9a4f0c",foldMarker:"#b0a493"}},To=e=>{const t=e==="dark",n=Eo[e];return We.theme({"&":{color:n.text,backgroundColor:n.background,fontSize:"13.5px"},"&.cm-focused":{outline:"none"},".cm-scroller":{fontFamily:"var(--app-font-mono)",lineHeight:"1.65",fontVariantLigatures:"contextual"},".cm-content":{caretColor:n.caret,padding:"10px 0 40px"},".cm-line":{padding:"0 16px 0 6px"},".cm-cursor, .cm-dropCursor":{borderLeft:`2px solid ${n.caret}`},"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{backgroundColor:`${n.selectionFocused} !important`},".cm-selectionBackground":{backgroundColor:`${n.selection} !important`},".cm-content ::selection":{backgroundColor:n.selectionFocused},".cm-activeLine":{backgroundColor:n.activeLine},".cm-selectionMatch":{backgroundColor:n.selectionMatch,borderRadius:"2px"},".cm-selectionMatch.cm-selectionMatch-main":{backgroundColor:"transparent"},".cm-matchingBracket, &.cm-focused .cm-matchingBracket":{backgroundColor:"transparent",outline:`1px solid ${t?"rgba(255,255,255,0.25)":"rgba(90,60,30,0.3)"}`,borderRadius:"2px"},".cm-gutters":{backgroundColor:n.background,color:n.gutterText,border:"none",paddingLeft:"8px"},".cm-lineNumbers .cm-gutterElement":{minWidth:"28px",padding:"0 4px 0 0",textAlign:"right",fontVariantNumeric:"tabular-nums"},".cm-activeLineGutter":{backgroundColor:"transparent",color:n.gutterActiveText},".cm-foldGutter .cm-gutterElement":{width:"14px",color:n.foldMarker,opacity:"0",transition:"opacity 0.15s",cursor:"pointer"},".cm-gutters:hover .cm-foldGutter .cm-gutterElement":{opacity:"1"},".cm-lintGutter":{width:"12px"},".cm-tooltip":{backgroundColor:n.tooltipBg,color:n.tooltipText,border:`1px solid ${n.tooltipBorder}`,borderRadius:"6px",boxShadow:t?"0 6px 20px rgba(0, 0, 0, 0.45)":"0 6px 20px rgba(121, 89, 46, 0.16)",overflow:"hidden"},".cm-tooltip-autocomplete > ul":{fontFamily:"var(--app-font-mono)",fontSize:"12.5px",padding:"4px"},".cm-tooltip-autocomplete > ul > li":{borderRadius:"4px",padding:"2px 8px !important"},".cm-tooltip-autocomplete ul li[aria-selected]":{backgroundColor:n.completionSelected,color:n.completionSelectedText},".cm-panels":{backgroundColor:n.tooltipBg,color:n.tooltipText},".cm-panels.cm-panels-bottom":{borderTop:`1px solid ${n.tooltipBorder}`},".cm-exec-line":{backgroundColor:n.execLine,boxShadow:`inset 3px 0 0 ${n.execBorder}`},".cm-process-badge":{backgroundColor:n.badgeBg,color:n.badgeText,borderRadius:"999px",padding:"0 7px",fontFamily:"var(--app-font-ui)",fontSize:"10.5px",fontWeight:"600",lineHeight:"16px",marginLeft:"12px",verticalAlign:"1px",display:"inline-block"}},{dark:t})},kn=new Vn,xi=new Vn,Tt=new Vn,ln=e=>[To(e),wr(e)],Ro=e=>{const[t,n]=F(null),i=new Map;let r=null,a=e.theme;const l=b=>Rt.create({doc:b,extensions:[_o,Gn.of([La,{key:"Mod-/",run:Qa},{key:"Mod-s",preventDefault:!0,run:()=>!0}]),Tt.of([]),kn.of([]),xi.of([]),Aa(),Co,We.updateListener.of(w=>{w.docChanged&&r&&e.save(r,w.state.doc.toString())})]}),o=()=>{const b=t();!b||!r||i.set(r.id,{state:b.state,scroll:b.scrollSnapshot()})},s=(b,w)=>{const P=b.doc.toString();if(P===w)return;const E=Math.min(P.length,w.length);let j=0;for(;j<E&&P[j]===w[j];)j++;let te=0;for(;te<E-j&&P[P.length-1-te]===w[w.length-1-te];)te++;return{from:j,to:P.length-te,insert:w.slice(j,w.length-te)}},d=(b,w)=>{const P=i.get(w.id),E=e.load(w),j=P?.state??l(E),te=ko(w.path);b.setState(j.update({changes:s(j,E),effects:[In.of(null),Tt.reconfigure(ln(a)),xi.reconfigure(w.readOnly?Rt.readOnly.of(!0):[]),kn.reconfigure(te?So({filePath:w.path,getWorkspace:e.getWorkspace,onNavigate:e.onNavigate,onWorkspaceChange:e.onWorkspaceChange}):[])]}).state),P&&b.dispatch({effects:P.scroll}),!te&&Po(w.path).then(G=>{r!==w||t()!==b||b.dispatch({effects:kn.reconfigure(G)})}).catch(G=>console.warn(`Could not load highlighting for ${w.path}`,G))};return{ref:b=>{const w=new We({parent:b});n(w),r&&d(w,r),Se(()=>{o(),w.destroy(),n(null)})},open:b=>{if(b&&r?.id===b.id&&r.path===b.path&&r.readOnly===b.readOnly)return;o(),r=b;const w=t();w&&b&&d(w,b)},retain:b=>{for(const w of i.keys())b.has(w)||i.delete(w)},refresh:()=>{const b=t();if(!b||!r)return;const w=s(b.state,e.load(r));w&&b.dispatch({changes:w})},highlight:b=>{t()?.dispatch({effects:b.length>0?Pr.of(b):In.of(null)})},revealLine:b=>{const w=t();!w||b<1||b>w.state.doc.lines||w.dispatch({effects:We.scrollIntoView(w.state.doc.line(b).from,{y:"nearest",yMargin:40})})},goTo:(b,w=1)=>{const P=t();if(!P)return;const{doc:E}=P.state,j=E.line(Math.max(1,Math.min(b,E.lines)));P.dispatch({selection:{anchor:Math.min(j.from+Math.max(0,w-1),j.to)},scrollIntoView:!0}),P.focus()},setTheme:b=>{a=b,t()?.dispatch({effects:Tt.reconfigure(ln(b))})},content:()=>t()?.state.doc.toString()??null}},wf=(e,t,n)=>{const i=new We({parent:e,state:Rt.create({doc:t,extensions:[Zi(),Ki(),Rt.readOnly.of(!0),Tt.of(ln(n)),Fn]})});return{destroy:()=>i.destroy(),setTheme:r=>i.dispatch({effects:Tt.reconfigure(ln(r))})}};var zo=S('<div class=empty-editor><div class=empty-editor-content><div class=empty-editor-icon><i class="codicon codicon-new-file"></i></div><h3>No file is open</h3><p>Create a new file to get started</p><button type=button class="vscode-button primary"><i class="codicon codicon-new-file"></i>New File');const Ao=e=>(()=>{var t=zo(),n=t.firstChild,i=n.firstChild,r=i.nextSibling,a=r.nextSibling,l=a.nextSibling;return Le(l,"click",e.onNewFile,!0),t})();be(["click"]);var Lo=S("<div class=file-tabs-container>"),Qo=S('<div class=file-tab role=button tabindex=0><i class="codicon codicon-file"></i><span class=tab-label></span><button type=button class=tab-close-button><i class="codicon codicon-close">'),Do=S('<i class="codicon codicon-lock read-only-icon"title="Read-only file">');const Fo=e=>{let t;ge(Ue(()=>e.activeFile,i=>{i&&t&&requestAnimationFrame(()=>{const r=t?.querySelector(".file-tab.active");r&&r.scrollIntoView({behavior:"smooth",block:"nearest",inline:"nearest"})})}));const n=i=>{const r=e.getFilePath(i);return r==="deps"||r.startsWith("deps/")};return(()=>{var i=Lo(),r=t;return typeof r=="function"?Fe(r,i):t=i,g(i,m(se,{get each(){return e.openFiles},children:a=>(()=>{var l=Qo(),o=l.firstChild,s=o.nextSibling,d=s.nextSibling;return l.$$keydown=u=>{(u.key==="Enter"||u.key===" ")&&u.currentTarget===u.target&&(u.preventDefault(),e.onTabClick(a))},l.$$click=()=>e.onTabClick(a),g(s,()=>a.name),g(l,(()=>{var u=$e(()=>!!n(a));return()=>u()&&Do()})(),d),d.$$click=u=>{u.stopPropagation(),e.onTabClose(a)},Y(u=>{var c=e.activeFile!==null&&e.getFilePath(e.activeFile)===e.getFilePath(a),f=!!n(a),y=`Close ${a.name}`,k=`Close ${a.name}`;return c!==u.e&&l.classList.toggle("active",u.e=c),f!==u.t&&l.classList.toggle("read-only",u.t=f),y!==u.a&&K(d,"title",u.a=y),k!==u.o&&K(d,"aria-label",u.o=k),u},{e:void 0,t:void 0,a:void 0,o:void 0}),l})()})),i})()};be(["click","keydown"]);function Io(e,t){if(!e)return{message:"Unknown error"};if(typeof e=="string")return{message:`ERROR:
Message: ${e}`};const n=[];let i,r,a;if(e.pos&&(i=e.pos.file_path||"unknown",r=e.pos.line,a=e.pos.col,n.push(`File: ${i||"unknown"}
Line: ${r}, Col: ${a}`),t&&typeof r=="number"&&r>0)){const o=t.split(`
`)[r-1]||"",s=" ".repeat(r.toString().length);n.push(`${s} |`),n.push(`${r} | ${o}`),n.push(`${s} |${" ".repeat(a||0)}^---`),n.push(`${s} |`)}return e.error_type&&n.push(`Type: ${e.error_type}`),n.push(`Message: ${e.message??String(e)}`),e.stack&&Array.isArray(e.stack)&&e.stack.length>0&&(n.push(`
Stack trace:`),e.stack.forEach(l=>{n.push(`  at ${l.file_path||"unknown"}:${l.line}:${l.col}`)})),{message:`ERROR:
`+n.join(`
`),filePath:i,line:r,col:a}}const on=`// Two processes increment the same counter.
// Can an increment be lost? Press "Check" to try every interleaving.

shared {
    let Counter = 0;
    let Finished = 0;
}

program Increment() {
    let value = Counter;
    Counter = value + 1;
    @ { Finished = Finished + 1; }
}

main {
    run Increment();
    run Increment();
}

always {
    Finished < 2 || Counter == 2;
}
`,Pe={FILE_SYSTEM:"althread-file-system",FILE_CONTENT_PREFIX:"althread-file-content-",EDITOR_THEME:"althread-editor-theme",OPEN_FILES:"althread-open-files",RESULTS_LAYOUT:"althread-results-layout",CHECK_OPTIONS:"althread-check-options"},[Nn,No]=F(0),Mo=()=>localStorage.getItem(Pe.FILE_SYSTEM)===null,Zn=(e,t)=>{try{const n=JSON.parse(localStorage.getItem(e)??"null");return n&&typeof n=="object"?{...t,...n}:t}catch{return t}},Kn=(e,t)=>localStorage.setItem(e,JSON.stringify(t)),Uo=e=>{localStorage.setItem(Pe.FILE_SYSTEM,JSON.stringify(e))},jo=()=>{const e=localStorage.getItem(Pe.FILE_SYSTEM),t=n=>n.map(i=>({...i,id:i.id||crypto.randomUUID(),children:i.children?t(i.children):void 0}));if(e)try{const n=JSON.parse(e);if(Array.isArray(n))return t(n)}catch(n){console.warn("Invalid file system in localStorage, resetting:",n)}return t([{name:"main.alt",type:"file"}])},Ae=(e,t)=>{localStorage.setItem(Pe.FILE_CONTENT_PREFIX+e,t),No(n=>n+1)},je=e=>{const t=localStorage.getItem(Pe.FILE_CONTENT_PREFIX+e);return t!==null?t:e==="main.alt"?(localStorage.setItem(Pe.FILE_CONTENT_PREFIX+e,on),on):`// New file
`},qo=e=>{switch(e.split(".").pop()?.toLowerCase()){case"js":case"jsx":return`// JavaScript file
console.log("Hello, World!");`;case"ts":case"tsx":return`// TypeScript file
console.log("Hello, World!");`;case"py":return`# Python file
print("Hello, World!")`;case"html":return`<!DOCTYPE html>
<html>
<head>
    <title>Document</title>
</head>
<body>
    
</body>
</html>`;case"css":return`/* CSS file */
body {
    margin: 0;
    padding: 0;
}`;case"json":return`{
    "name": "example",
    "version": "1.0.0"
}`;case"md":return`# Markdown File

This is a markdown document.`;case"alt":return`// Althread file

main {

}
`;default:return`// New file
`}},Xo=e=>{localStorage.setItem(Pe.EDITOR_THEME,e)},Go=()=>{const e=localStorage.getItem(Pe.EDITOR_THEME);return e==="light"||e==="dark"?e:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"};class Zt extends Error{constructor(){super("Cancelled"),this.name="Cancelled"}}const Pn="The interpreter stopped unexpectedly, probably because it ran out of memory. A lower state limit may help.";class Vo{worker=null;nextId=0;pending=new Map;start(){if(this.worker)return this.worker;const t=new Worker(new URL("/dev/editor/assets/althread.worker-w3saDw3t.js",import.meta.url),{type:"module"});return t.onmessage=n=>this.receive(n.data),t.onerror=n=>this.stop(new Error(n.message||Pn)),t.onmessageerror=()=>this.stop(new Error(Pn)),this.worker=t,t}cancel(){this.stop(new Zt),this.start()}stop(t){this.worker?.terminate(),this.worker=null;const n=[...this.pending.values()];this.pending.clear();for(const i of n)i.reject(t)}receive(t){const n=this.pending.get(t.id);if(n){if("progress"in t){n.onProgress?.(t.progress);return}if("error"in t&&t.crashed){console.error("Althread worker crashed:",t.error),this.stop(new Error(Pn));return}this.pending.delete(t.id),"error"in t?n.reject(t.error):n.resolve(t.result)}}request(t,n,i){const r=this.nextId++;return new Promise((a,l)=>{this.pending.set(r,{resolve:a,reject:l,onProgress:i});const o={id:r,type:t,params:n};this.start().postMessage(o)})}run(t,n){return this.request("run",{program:t,maxSteps:n})}check(t,n,i){return this.request("check",{program:t,options:n},i)}states(t){return this.request("states",{states:t})}startSteps(t){return this.request("startSteps",{program:t})}step(t){return this.request("step",{choice:t})}rewind(t){return this.request("rewind",{steps:t})}}const et=new Vo,Wo=1e3,xr=1e5,Mn=1e6,Ee=(e,t)=>`${e.toLocaleString()} ${t}${e===1?"":"s"}`,Ci=e=>e<1e3?`${Math.max(1,Math.round(e))} ms`:`${(e/1e3).toFixed(1)} s`,qt=(e,t)=>({filePath:e.filePath,sources:Object.fromEntries([e.filePath,...t].map(n=>[n,n===e.filePath?e.source:e.files[n]??""]))}),Bo=e=>e.length===0?"Every state was explored":e.every(({kind:t})=>t==="deadlock")?"No deadlock":"All the properties hold",Yo=e=>{switch(e?.kind){case"deadlock":return"Deadlock found";case"invariant":return"Invariant violated";default:return"Property violated"}};function Ho(e){const[t,n]=F(null),[i,r]=F(null),[a,l]=F(null),[o,s]=F(null),[d,u]=F(null),[c,f]=F(null),[y,k]=F("console"),[O,p]=F(Zn(Pe.CHECK_OPTIONS,{maxStates:xr,deadlocks:!0})),$=L=>{const J={...O(),...L};p(J),Kn(Pe.CHECK_OPTIONS,J)},b=ee(()=>(Nn(),Object.entries(d()?.sources??{}).filter(([L,J])=>je(L)!==J).map(([L])=>L)),[],{equals:(L,J)=>L.join(`
`)===J.join(`
`)}),[w,P]=F(null),[E,j]=F([]),[te,G]=F(0),[N,M]=F([]),I=ee(()=>E().flatMap(L=>L.messages)),D=()=>E()[te()-1],U=ee(()=>{const L=new Map;for(const J of[w(),...E().map(re=>re.state)])for(const re of J?.locals??[])L.set(re.pid,re.name);return L}),[h,v]=F(null),[x,T]=F([]),[C,R]=F(null),q=ee(()=>{const L=h();return L?C()??L.path[te()]??null:null}),_=ee(()=>new Map(x().map(L=>[L.id,L]))),z=L=>{const J=_(),re=J.get(L)?.successors??[];return[...new Set(re.map(ye=>ye.to))].filter(ye=>!J.has(ye))},H=async L=>{const J=h(),re=L.filter(ye=>!_().has(ye));if(!(!J||re.length===0))try{const ye=await et.states(re);if(h()!==J)return;const ot=_();T([...x(),...ye.filter(Me=>!ot.has(Me.id))])}catch(ye){ye instanceof Zt||console.error("Cannot display more states:",ye)}};ge(Ue(q,L=>{L!==null&&H([L])}));const W=ee(()=>{const L=C();if(L!==null){const re=_().get(L);return re?{title:`State ${re.id}`,subtitle:`depth ${re.level}`,state:re.state}:null}const J=D()?.state??w();return J?te()===0?{title:"Initial state",state:J}:{title:`After step ${te()}`,state:J}:null}),[V,Z]=F(null);let ne=!1;const ve=ee(()=>{switch(i()){case"run":return{tone:"busy",icon:"loading",title:"Running…"};case"step":return{tone:"busy",icon:"loading",title:"Starting…"};case"check":{const L=a();return{tone:"busy",icon:"loading",title:"Exploring the reachable states…",detail:L?`${Ee(L.states,"state")} found, ${L.pending.toLocaleString()} left to explore · depth ${L.depth}`:`Up to ${Ee(O().maxStates,"state")}.`}}default:return o()}}),ae=()=>ze(()=>{n(null),l(null),s(null),u(null),f(null),P(null),j([]),G(0),M([]),v(null),T([]),R(null),Z(null)}),pe=()=>{ae(),k("console")},fe=(L,J)=>{const ye=L?.pos?.file_path||J.filePath,ot=ye===J.filePath?J.source:J.files[ye];f(Io(L,ot))},Oe=async(L,J,re)=>{const ye=e.getProgram();if(!ye||i())return;ze(()=>{ae(),n(L),r(L),u(qt(ye,[])),L==="check"&&k("states")});const ot=performance.now();try{const Me=await J(ye);ze(()=>{r(null),re(Me,ye,performance.now()-ot)})}catch(Me){ze(()=>{if(r(null),Me instanceof Zt){ae(),s({tone:"neutral",icon:"circle-slash",title:"Stopped"});return}console.error("Execution error:",Me),fe(Me,ye),s({tone:"error",icon:"error",title:"The program cannot be executed"})})}},Ie=()=>{i()&&et.cancel()},Ne=(L,J)=>{const re=L.trace.steps.length;switch(u(qt(J,L.files)),P(L.trace.initial),j(L.trace.steps),G(re),M(L.blocked),k("console"),L.outcome){case"finished":s({tone:"success",icon:"pass",title:"Program finished",detail:`${Ee(re,"step")} executed, in one random order. “Check” tries every order.`});break;case"deadlock":s({tone:"warning",icon:"debug-pause",title:"Deadlock",detail:`Every remaining process is blocked after ${Ee(re,"step")}.`});break;case"step_limit":s({tone:"warning",icon:"watch",title:"Step limit reached",detail:`Stopped after ${Ee(re,"step")}. The program may not terminate.`});break;case"error":fe(L.error,J),s({tone:"error",icon:"error",title:L.error?.error_type==="InvariantError"?"Invariant violated":"Runtime error",detail:`After ${Ee(re,"step")}.`})}},ke=()=>Oe("run",L=>et.run(L,Wo),Ne),rt=(L,J,re)=>{u(qt(J,L.files)),v(L),T(L.nodes),M(L.blocked),L.trace?(P(L.trace.initial),j(L.trace.steps),G(L.trace.steps.length)):R(L.nodes[0]?.id??null);const ye=`${Ee(L.state_count,"state")} explored in ${Ci(re)}`;switch(L.verdict){case"verified":s({tone:"success",icon:"pass",title:Bo(L.properties),detail:`In every execution · ${ye}.`});break;case"violated":s({tone:"error",icon:"error",title:Yo(L.properties[L.violated_property??-1]),detail:`Counterexample of ${Ee(E().length,"step")} · ${ye}.`});break;case"inconclusive":s({tone:"warning",icon:"warning",title:"Inconclusive",detail:`No violation in the first ${Ee(L.state_count,"state")}, but there are more. Explored in ${Ci(re)}.`})}},Ze=(L={})=>{if(!i())return $(L),Oe("check",J=>et.check(J,O(),l),rt)},at=(L,J)=>{const re=E().length;Z(L),M(L.blocked),G(re),R(null),f(null),L.error?(fe(L.error,J),s({tone:"error",icon:"error",title:L.error.error_type==="InvariantError"?"Invariant violated":"Runtime error",detail:`After ${Ee(re,"step")}.`})):L.blocked.length>0?s({tone:"warning",icon:"debug-pause",title:"Deadlock",detail:`Every remaining process is blocked after ${Ee(re,"step")}.`}):L.choices.length===0?s({tone:"success",icon:"pass",title:"Program finished",detail:`${Ee(re,"step")} executed.`}):s({tone:"neutral",icon:"debug-step-over",title:"Step-by-step execution",detail:`${Ee(L.choices.length,"possible next step")}.`})};let Qe=null;const ht=()=>Oe("step",L=>et.startSteps(L),(L,J)=>{Qe=J,u(qt(J,L.files)),P(L.initial),k("step"),at(L.status,J)}),lt=async L=>{if(!(t()!=="step"||i()||ne)){ne=!0;try{await L()}catch(J){if(J instanceof Zt||!Qe)return;console.error("Step error:",J),fe(J,Qe)}finally{ne=!1}}},gt=L=>lt(async()=>{const J=Qe,re=await et.step(L);t()!=="step"||!J||J!==Qe||ze(()=>{j([...E(),re.step]),at(re.status,J)})}),vn=L=>lt(async()=>{if(L<0||L>=E().length)return;const J=Qe,re=await et.rewind(L);t()!=="step"||!J||J!==Qe||ze(()=>{j(E().slice(0,L)),at(re,J)})}),Ft=L=>{w()&&ze(()=>{R(null),G(Math.max(0,Math.min(L,E().length)))})};return{mode:t,busy:i,progress:a,status:ve,error:c,origin:d,changedFiles:b,activeTab:y,setActiveTab:k,checkOptions:O,setCheckOptions:$,hasTrace:()=>w()!==null,steps:E,cursor:te,currentStep:D,messages:I,processNames:U,blocked:N,inspected:W,checked:h,graphNodes:x,selectedState:q,pickedState:C,hiddenSuccessors:z,showStates:H,stepStatus:V,sourceText:({file:L,line:J})=>d()?.sources[L]?.split(`
`)[J-1]?.trim()??"",run:ke,check:Ze,cancel:Ie,reset:pe,startSteps:ht,executeStep:gt,rewindSteps:vn,selectStep:Ft,selectState:L=>{if(L===null||L===q())return;const re=(h()?.path??[]).indexOf(L);re>=0?Ft(re):R(L)}}}var Zo=S('<fieldset class=check-options aria-label="Check options"><label class=check-option><input type=checkbox><span>Report deadlocks<small>States where the remaining processes wait forever.</small></span></label><label class=check-option><span>State limit<small>The check is inconclusive if the program has more states.</small></span><select>'),Ko=S("<option>"),Jo=S('<div class=check-options-anchor><button type=button class="vscode-button check-options-button"title="Check options"aria-label="Check options"><i class="codicon codicon-chevron-down">');function es(e){const[t,n]=F(!1),i=Dt(),r=()=>e.exec.checkOptions();let a,l;const o=()=>[...new Set([1e4,xr,3e5,Mn,r().maxStates])].sort((d,u)=>d-u),s=()=>{const d=c=>{a.contains(c.target)||n(!1)},u=c=>{c.key==="Escape"&&(n(!1),l.focus())};return document.addEventListener("pointerdown",d),document.addEventListener("keydown",u),Se(()=>{document.removeEventListener("pointerdown",d),document.removeEventListener("keydown",u)}),(()=>{var c=Zo(),f=c.firstChild,y=f.firstChild,k=f.nextSibling,O=k.firstChild,p=O.nextSibling;return K(c,"id",i),y.addEventListener("change",$=>e.exec.setCheckOptions({deadlocks:$.currentTarget.checked})),p.addEventListener("change",$=>e.exec.setCheckOptions({maxStates:Number($.currentTarget.value)})),g(p,m(se,{get each(){return o()},children:$=>(()=>{var b=Ko();return b.value=$,g(b,()=>$.toLocaleString()),Y(()=>b.selected=$===r().maxStates),b})()})),Y(()=>y.checked=r().deadlocks),Y(()=>p.value=r().maxStates),c})()};return(()=>{var d=Jo(),u=d.firstChild,c=a;typeof c=="function"?Fe(c,d):a=d,u.$$click=()=>n(!t());var f=l;return typeof f=="function"?Fe(f,u):l=u,K(u,"aria-controls",i),g(d,m(Q,{get when(){return t()},get children(){return m(s,{})}}),null),Y(y=>{var k=!!t(),O=t();return k!==y.e&&u.classList.toggle("active",y.e=k),O!==y.t&&K(u,"aria-expanded",y.t=O),y},{e:void 0,t:void 0}),d})()}be(["click"]);var ts=S("<span class=literal-null>null"),ns=S("<span class=literal-int>"),is=S("<span class=literal-float>"),rs=S('<span class=literal-string>"<!>"'),as=S("<span class=literal-bool>"),ls=S("<span class=literal-list>[<!>]"),os=S("<span class=literal-tuple>(<!>)"),ss=S("<span class=literal-process>Proc(<!>#<!>)");function it(e){return m(cr,{get children(){return[m(Re,{get when(){return e.value.type==="Null"},get children(){return ts()}}),m(Re,{get when(){return e.value.type==="Int"},get children(){var t=ns();return g(t,()=>e.value.value),t}}),m(Re,{get when(){return e.value.type==="Float"},get children(){var t=is();return g(t,()=>e.value.value),t}}),m(Re,{get when(){return e.value.type==="String"},get children(){var t=rs(),n=t.firstChild,i=n.nextSibling;return i.nextSibling,g(t,()=>e.value.value,i),t}}),m(Re,{get when(){return e.value.type==="Bool"},get children(){var t=as();return g(t,()=>e.value.value?"true":"false"),t}}),m(Re,{get when(){return e.value.type==="List"},get children(){var t=ls(),n=t.firstChild,i=n.nextSibling;return i.nextSibling,g(t,m(se,{get each(){return e.value.value},children:(r,a)=>[$e(()=>a()>0&&", "),m(it,{value:r})]}),i),t}}),m(Re,{get when(){return e.value.type==="Tuple"},get children(){var t=os(),n=t.firstChild,i=n.nextSibling;return i.nextSibling,g(t,m(se,{get each(){return e.value.value},children:(r,a)=>[$e(()=>a()>0&&", "),m(it,{value:r})]}),i),t}}),m(Re,{get when(){return e.value.type==="Process"},get children(){var t=ss(),n=t.firstChild,i=n.nextSibling,r=i.nextSibling,a=r.nextSibling;return a.nextSibling,g(t,()=>e.value.value[0],i),g(t,()=>e.value.value[1],a),t}})]}})}var cs=S("<span class=change-indicator>!"),ds=S("<div class=variables-grid>"),us=S('<div><button type=button><i></i><i class="codicon codicon-symbol-variable header-section-icon"></i><span class=section-label>Globals</span><span></span></button><div>'),fs=S("<div class=empty-state>No globals"),hs=S("<div class=variable-item><span class=var-name></span> = <span class=var-value>");function gs(e){const t=`globals-${Dt()}`,n=ee(()=>Object.entries(e.globals).sort((r,a)=>r[0].localeCompare(a[0]))),i=()=>!e.collapsed&&!e.canCollapse;return(()=>{var r=us(),a=r.firstChild,l=a.firstChild,o=l.nextSibling,s=o.nextSibling,d=s.nextSibling,u=a.nextSibling;return Le(a,"click",e.onToggle,!0),K(a,"aria-controls",t),g(d,m(Q,{get when(){return e.hasChanged},get children(){return cs()}}),null),g(d,()=>n().length,null),K(u,"id",t),g(u,m(Q,{get when(){return n().length>0},get fallback(){return fs()},get children(){var c=ds();return g(c,m(se,{get each(){return n()},children:([f,y])=>(()=>{var k=hs(),O=k.firstChild,p=O.nextSibling,$=p.nextSibling;return g(O,f),g($,m(it,{value:y})),k})()})),c}})),Y(c=>{var f=`section${e.collapsed?" section-collapsed":""}`,y=`collapsible-header${i()?" header-locked":""}`,k=i()?-1:0,O=!e.collapsed,p=i()?"Cannot collapse — only section open":e.collapsed?"Expand Globals":"Collapse Globals",$=`codicon ${e.collapsed?"codicon-chevron-left":"codicon-chevron-right"} header-toggle-icon`,b=`header-count${e.hasChanged?" changed":""}`,w=`section-body${e.collapsed?" section-body-hidden":""}`;return f!==c.e&&ue(r,c.e=f),y!==c.t&&ue(a,c.t=y),k!==c.a&&K(a,"tabindex",c.a=k),O!==c.o&&K(a,"aria-expanded",c.o=O),p!==c.i&&K(a,"title",c.i=p),$!==c.n&&ue(l,c.n=$),b!==c.s&&ue(d,c.s=b),w!==c.h&&ue(u,c.h=w),c},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),r})()}be(["click"]);var ms=S("<span class=change-indicator>!"),ps=S("<div class=subsection><div class=subsection-title>Pending Delivery</div><div class=message-list>"),vs=S("<div class=subsection><div class=subsection-title>Waiting (Unconnected)</div><div class=message-list>"),ys=S('<div><button type=button><i></i><i class="codicon codicon-mail header-section-icon"></i><span class=section-label>In flight</span><span></span></button><div>'),bs=S("<div class=empty-state>No pending messages"),Os=S('<div class=message-card><div class=message-route><span class="message-endpoint from">:</span><i class="codicon codicon-arrow-right route-arrow"></i><span class="message-endpoint to">:</span></div><div class=message-payload>'),_i=S("<div class=payload-item>"),$s=S('<div class="message-card waiting"><div class=message-route><span class="message-endpoint from">:</span><i class="codicon codicon-question route-arrow"></i><span class=message-status>No connection</span></div><div class=message-payload>');function ws(e){const t=`messages-${Dt()}`,n=()=>e.pendingDeliveries.length>0||e.waitingSend.length>0,i=()=>e.pendingDeliveries.length+e.waitingSend.length,r=()=>!e.collapsed&&!e.canCollapse;return(()=>{var a=ys(),l=a.firstChild,o=l.firstChild,s=o.nextSibling,d=s.nextSibling,u=d.nextSibling,c=l.nextSibling;return Le(l,"click",e.onToggle,!0),K(l,"aria-controls",t),g(u,m(Q,{get when(){return e.hasChanged},get children(){return ms()}}),null),g(u,i,null),K(c,"id",t),g(c,m(Q,{get when(){return n()},get fallback(){return bs()},get children(){return[m(Q,{get when(){return e.pendingDeliveries.length>0},get children(){var f=ps(),y=f.firstChild,k=y.nextSibling;return g(k,m(se,{get each(){return e.pendingDeliveries},children:O=>(()=>{var p=Os(),$=p.firstChild,b=$.firstChild,w=b.firstChild,P=b.nextSibling,E=P.nextSibling,j=E.firstChild,te=$.nextSibling;return g(b,()=>O.from_pid,w),g(b,()=>O.from_channel,null),g(E,()=>O.to_pid,j),g(E,()=>O.to_channel,null),g(te,m(se,{get each(){return O.values},children:G=>(()=>{var N=_i();return g(N,m(it,{value:G})),N})()})),p})()})),f}}),m(Q,{get when(){return e.waitingSend.length>0},get children(){var f=vs(),y=f.firstChild,k=y.nextSibling;return g(k,m(se,{get each(){return e.waitingSend},children:O=>(()=>{var p=$s(),$=p.firstChild,b=$.firstChild,w=b.firstChild,P=$.nextSibling;return g(b,()=>O.pid,w),g(b,()=>O.name,null),g(P,m(se,{get each(){return O.values},children:E=>(()=>{var j=_i();return g(j,m(it,{value:E})),j})()})),p})()})),f}})]}})),Y(f=>{var y=`section${e.collapsed?" section-collapsed":""}`,k=`collapsible-header${r()?" header-locked":""}`,O=r()?-1:0,p=!e.collapsed,$=r()?"Cannot collapse — only section open":e.collapsed?"Expand Messages":"Collapse Messages",b=`codicon ${e.collapsed?"codicon-chevron-left":"codicon-chevron-right"} header-toggle-icon`,w=`header-count${e.hasChanged?" changed":""}`,P=`section-body${e.collapsed?" section-body-hidden":""}`;return y!==f.e&&ue(a,f.e=y),k!==f.t&&ue(l,f.t=k),O!==f.a&&K(l,"tabindex",f.a=O),p!==f.o&&K(l,"aria-expanded",f.o=p),$!==f.i&&K(l,"title",f.i=$),b!==f.n&&ue(o,f.n=b),w!==f.s&&ue(u,f.s=w),P!==f.h&&ue(c,f.h=P),f},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),a})()}be(["click"]);var Ss=S("<div class=variables-list>"),ks=S("<div class=variable-display>"),Ps=S("<div class=fallback-memory><div class=memory-label>Raw Memory:</div><div class=stack-container>"),xs=S("<div class=memory-item><span class=memory-index>[<!>]</span><span class=memory-value>"),Cs=S("<div class=variable-row><span class=var-name></span><span class=var-separator>:</span><span class=var-type></span><span class=var-equals>=</span><span class=var-value>");function _s(e){const t=()=>Object.keys(e.variables||{}).length>0,n=ee(()=>Object.entries(e.variables).sort((i,r)=>i[0].localeCompare(r[0])));return(()=>{var i=ks();return g(i,m(Q,{get when(){return t()},get fallback(){return m(Q,{get when(){return e.fallbackMemory&&e.fallbackMemory.length>0},get children(){var r=Ps(),a=r.firstChild,l=a.nextSibling;return g(l,m(se,{get each(){return e.fallbackMemory},children:(o,s)=>(()=>{var d=xs(),u=d.firstChild,c=u.firstChild,f=c.nextSibling;f.nextSibling;var y=u.nextSibling;return g(u,s,f),g(y,m(it,{value:o})),d})()})),r}})},get children(){var r=Ss();return g(r,m(se,{get each(){return n()},children:([a,l])=>(()=>{var o=Cs(),s=o.firstChild,d=s.nextSibling,u=d.nextSibling,c=u.nextSibling,f=c.nextSibling;return g(s,a),g(u,()=>l.type),g(f,m(it,{get value(){return l.value}})),Y(()=>K(s,"title",l.type)),o})()})),r}})),i})()}var Es=S("<div class=call-frame-display>"),Ts=S('<div class=frame-header><span class=frame-title></span><div class=frame-meta><span class=frame-ip title="Instruction pointer">IP: '),Rs=S("<div class=frame-card><div class=frame-body>"),zs=S('<span class=frame-location title="Source line"><i class="codicon codicon-file-code"></i>Line '),As=S("<div class=no-variables>No local variables in scope");function Ls(e){const t=()=>e.frames.length>1;return(()=>{var n=Es();return g(n,m(se,{get each(){return e.frames},children:(i,r)=>(()=>{var a=Rs(),l=a.firstChild;return g(a,m(Q,{get when(){return t()},get children(){var o=Ts(),s=o.firstChild,d=s.nextSibling,u=d.firstChild;return u.firstChild,g(s,()=>i.function?`${i.function}()`:e.program),g(d,m(Q,{get when(){return i.location},children:c=>(()=>{var f=zs(),y=f.firstChild;return y.nextSibling,g(f,()=>c().line,null),f})()}),u),g(u,()=>i.instruction_pointer,null),o}}),l),g(l,m(Q,{get when(){return Object.keys(i.variables).length>0||i.memory.length>0},get fallback(){return As()},get children(){return m(_s,{get variables(){return i.variables},get fallbackMemory(){return i.memory}})}})),Y(()=>a.classList.toggle("top-frame",!!(t()&&r()===0))),a})()})),n})()}var Qs=S("<div class=channels-row><span class=row-label>Channels</span><div class=channels-container>"),Ds=S("<div class=process-card><div class=process-card-header><span class=process-name></span><span class=process-id>PID </span><span class=process-pc>PC </span></div><div class=process-card-body>"),Fs=S("<button type=button class=process-line>Line "),Is=S("<span class=channel-count>[<!>]"),Ns=S("<div class=channel-values>"),Ms=S("<div class=channel-pill><span class=channel-name>"),Us=S("<div class=channel-value-item>");function js(e){return(()=>{var t=Ds(),n=t.firstChild,i=n.firstChild,r=i.nextSibling;r.firstChild;var a=r.nextSibling;a.firstChild;var l=n.nextSibling;return g(i,()=>e.process.name),g(r,()=>e.process.pid,null),g(a,()=>e.process.instruction_pointer,null),g(n,m(Q,{get when(){return e.process.location},children:o=>(()=>{var s=Fs();return s.firstChild,s.$$click=()=>e.onOpenLine(o()),g(s,()=>o().line,null),Y(()=>K(s,"title",`Next instruction: open ${o().file}, line ${o().line}`)),s})()}),null),g(l,m(Ls,{get program(){return e.process.name},get frames(){return e.process.frames}}),null),g(l,m(Q,{get when(){return e.channels.length>0},get children(){var o=Qs(),s=o.firstChild,d=s.nextSibling;return g(d,m(se,{get each(){return e.channels},children:u=>(()=>{var c=Ms(),f=c.firstChild;return g(f,()=>u.name),g(c,m(Q,{get when(){return u.values.length>0},get children(){return[(()=>{var y=Is(),k=y.firstChild,O=k.nextSibling;return O.nextSibling,g(y,()=>u.values.length,O),y})(),(()=>{var y=Ns();return g(y,m(se,{get each(){return u.values},children:k=>(()=>{var O=Us();return g(O,m(it,{value:k})),O})()})),y})()]}}),null),c})()})),o}}),null),t})()}be(["click"]);var qs=S('<div class=vm-state-inspector><div class=inspector-header><div class=header-title><i class="codicon codicon-debug-console"></i><span>'),Xs=S("<span class=header-subtitle>"),Gs=S("<div class=inspector-empty-state>Loading the state…"),Vs=S('<div class=inspector-sections><div><button type=button><i></i><i class="codicon codicon-debug-all header-section-icon"></i><span class=section-label>Processes</span><span class=header-count></span></button><div>'),Ws=S("<div class=empty-state>No processes");const Ei=new WeakMap;function Xt(e){let t=Ei.get(e);return t||(t={globals:JSON.stringify(e.globals),messages:JSON.stringify([e.pending_deliveries,e.waiting_send])},Ei.set(e,t)),t}function Bs(e){const t=`processes-${Dt()}`,[n,i]=F(!1),[r,a]=F(!1),[l,o]=F(!1),[s,d]=F(!1),[u,c]=F(!1),f=ee(()=>e.inspected?.state??null),y=G=>{const N=f();return N?N.channels.filter(M=>M.pid===G):[]};let k="",O="",p=!1,$=!1,b=!1;ge(()=>{const G=f();if(!G)return;const N=Object.keys(G.globals).length===0,M=G.pending_deliveries.length===0&&G.waiting_send.length===0;p||(N&&i(!0),M&&a(!0)),p=!0}),ge(()=>{const G=f();if(!G)return;const N=n(),M=r(),I=Object.keys(G.globals).length===0,D=G.pending_deliveries.length===0&&G.waiting_send.length===0;N?$?I||Xt(G).globals!==k&&d(!0):k=Xt(G).globals:d(!1),M?b?D||Xt(G).messages!==O&&c(!0):O=Xt(G).messages:c(!1),$=N,b=M});const w=ee(()=>{let G=0;return n()||G++,r()||G++,l()||G++,G}),P=()=>w()>1,E=()=>{!n()&&!P()||i(G=>!G)},j=()=>{!r()&&!P()||a(G=>!G)},te=()=>{!l()&&!P()||o(G=>!G)};return(()=>{var G=qs(),N=G.firstChild,M=N.firstChild,I=M.firstChild,D=I.nextSibling;return g(D,()=>e.inspected?.title??"State"),g(M,m(Q,{get when(){return e.inspected?.subtitle},children:U=>(()=>{var h=Xs();return g(h,U),h})()}),null),g(G,m(Q,{get when(){return f()},get fallback(){return Gs()},children:U=>(()=>{var h=Vs(),v=h.firstChild,x=v.firstChild,T=x.firstChild,C=T.nextSibling,R=C.nextSibling,q=R.nextSibling,_=x.nextSibling;return g(h,m(gs,{get globals(){return U().globals},get collapsed(){return n()},get canCollapse(){return P()},onToggle:E,get hasChanged(){return s()}}),v),g(h,m(ws,{get pendingDeliveries(){return U().pending_deliveries},get waitingSend(){return U().waiting_send},get collapsed(){return r()},get canCollapse(){return P()},onToggle:j,get hasChanged(){return u()}}),v),x.$$click=te,K(x,"aria-controls",t),g(q,()=>U().locals.length),K(_,"id",t),g(_,m(Q,{get when(){return U().locals.length>0},get fallback(){return Ws()},get children(){return m(se,{get each(){return U().locals},children:z=>m(js,{process:z,get channels(){return y(z.pid)},get onOpenLine(){return e.onOpenLine}})})}})),Y(z=>{var H=`section programs-section${l()?" section-collapsed":""}`,W=`collapsible-header${!l()&&!P()?" header-locked":""}`,V=!l()&&!P()?-1:0,Z=!l(),ne=!l()&&!P()?"Cannot collapse — only section open":l()?"Expand Processes":"Collapse Processes",ve=`codicon ${l()?"codicon-chevron-left":"codicon-chevron-right"} header-toggle-icon`,ae=`section-body${l()?" section-body-hidden":""}`;return H!==z.e&&ue(v,z.e=H),W!==z.t&&ue(x,z.t=W),V!==z.a&&K(x,"tabindex",z.a=V),Z!==z.o&&K(x,"aria-expanded",z.o=Z),ne!==z.i&&K(x,"title",z.i=ne),ve!==z.n&&ue(T,z.n=ve),ae!==z.s&&ue(_,z.s=ae),z},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),h})()}),null),G})()}be(["click"]);const pn=e=>{switch(e.kind){case"deliver":return`message to ${e.process}#${e.pid}`;case"stutter":return"end of the program";default:return`${e.process}#${e.pid}`}},Ys=(e,t)=>e.deadlock?"deadlock":e.id===0?"initial":t?"counterexample":e.expanded&&e.successors.length===0?"final":"normal";function Hs(e,t){const n=new Set(e.map(l=>l.id)),i=new Set(t),r=new Set(t.slice(1).map((l,o)=>`${t[o]}-${l}`)),a={nodes:[],edges:[]};for(const l of e){const o=new Set;l.successors.forEach((u,c)=>{const{to:f}=u;if(!n.has(f)){o.add(f);return}a.edges.push({id:`${l.id}-${f}-${c}`,from:l.id,to:f,label:pn(u),lines:u.lines,instructions:u.instructions,onCounterexample:r.has(`${l.id}-${f}`)})});const s=i.has(l.id),d=[`State ${l.id}`,`depth ${l.level}`,l.id===0&&"initial state",l.deadlock&&"deadlock",s&&"on the counterexample",l.expanded&&l.successors.length===0&&!l.deadlock&&"every process ended",!l.expanded&&"not fully explored",o.size>0&&`${o.size} more successor${o.size>1?"s":""}, double-click to show`];a.nodes.push({id:l.id,level:l.level,kind:Ys(l,s),title:d.filter(Boolean).join(" · "),hidden:o.size,node:l})}return a}var Zs=S("<span class=choice-code>"),Ti=S("<code>"),Ks=S("<p class=interactive-hint>Pick what happens next, with a click or its number. Hover a choice to see its code in the editor."),Js=S("<ol class=choice-list>"),ec=S('<section class=interactive-choices aria-label="Next step"tabindex=-1><div class=interactive-toolbar><button type=button class=icon-button title="Undo the last step (Backspace)"><i class="codicon codicon-discard"></i><span>Undo</span></button><button type=button class=icon-button title="Restart from the initial state, with the current code"><i class="codicon codicon-debug-restart"></i><span>Restart'),tc=S('<div class=results-empty><i class="codicon codicon-history"></i><h4>You are looking at an earlier step</h4><p>Go back to the last step to continue the execution, or make other choices from this one.</p><div class=interactive-toolbar><button type=button class=icon-button>Go to the last step</button><button type=button class=icon-button>Continue from step '),nc=S("<p class=interactive-hint>No process can execute anything. Undo steps to make other choices."),ic=S('<li><button type=button class=choice-item><span class=choice-key></span><span class=choice-process></span><i class="codicon codicon-debug-step-over choice-go">');function rc(e){const t=e.exec;let n;const i=()=>t.stepStatus()?.choices??[],r=()=>t.steps().length,a=()=>t.cursor()<r(),l=u=>{e.onPreviewLines(null),t.executeStep(u)},o=()=>{e.onPreviewLines(null),t.rewindSteps(r()-1)},s=u=>{if(u.ctrlKey||u.metaKey||u.altKey||a())return;const c=Number.parseInt(u.key,10);c>=1&&c<=i().length?(u.preventDefault(),l(c-1)):(u.key==="Backspace"||u.key==="u")&&r()>0&&(u.preventDefault(),o())};ge(Ue([t.stepStatus,a],()=>{const{activeElement:u}=document;(!u||u===document.body)&&n?.focus({preventScroll:!0})}));const d=u=>(()=>{var c=Zs();return g(c,m(Q,{get when(){return u.step.kind==="run"&&u.step.lines.length>0},get fallback(){return(()=>{var f=Ti();return g(f,()=>u.step.instructions.join("; ")),f})()},get children(){return m(se,{get each(){return u.step.lines},children:f=>(()=>{var y=Ti();return g(y,()=>t.sourceText(f)),y})()})}})),c})();return(()=>{var u=ec(),c=u.firstChild,f=c.firstChild,y=f.nextSibling;u.$$keydown=s;var k=n;return typeof k=="function"?Fe(k,u):n=u,f.$$click=o,y.$$click=()=>t.startSteps(),g(u,m(Q,{get when(){return!a()},get fallback(){return(()=>{var O=tc(),p=O.firstChild,$=p.nextSibling,b=$.nextSibling,w=b.nextSibling,P=w.firstChild,E=P.nextSibling;return E.firstChild,P.$$click=()=>t.selectStep(r()),E.$$click=()=>t.rewindSteps(t.cursor()),g(E,()=>t.cursor(),null),O})()},get children(){return m(Q,{get when(){return i().length>0},get fallback(){return nc()},get children(){return[Ks(),(()=>{var O=Js();return g(O,m(se,{get each(){return i()},children:(p,$)=>(()=>{var b=ic(),w=b.firstChild,P=w.firstChild,E=P.nextSibling,j=E.nextSibling;return w.addEventListener("blur",()=>e.onPreviewLines(null)),w.addEventListener("focus",()=>e.onPreviewLines(p.lines)),w.addEventListener("mouseleave",()=>e.onPreviewLines(null)),w.addEventListener("mouseenter",()=>e.onPreviewLines(p.lines)),w.$$click=()=>l($()),g(P,(()=>{var te=$e(()=>$()<9);return()=>te()?$()+1:""})()),g(E,()=>pn(p)),g(w,m(d,{step:p}),j),b})()})),O})()]}})}}),null),Y(()=>f.disabled=r()===0),u})()}be(["keydown","click"]);var Kt=new Map,Jn=(e,t)=>{if(Kt.has(e))return Kt.get(e);const n=$t(t);return Kt.set(e,n),n},ei=e=>{const t=Kt.get(e);if(t)return wt(t)},ac=/((?:--)?(?:\w+-?)+)\s*:\s*([^;]*)/g;function lc(e){const t={};let n;for(;n=ac.exec(e);)t[n[1]]=n[2];return t}function ti(e,t){return typeof t=="string"&&(t=lc(t)),{...e,...t}}var Ke=(e,t)=>(e&&(typeof e=="function"?e(t):e[0](e[1],t)),t.defaultPrevented),oc=(e,t)=>{const n=e.compareDocumentPosition(t);return n&Node.DOCUMENT_POSITION_PRECEDING||n&Node.DOCUMENT_POSITION_CONTAINS?1:n&Node.DOCUMENT_POSITION_FOLLOWING||n&Node.DOCUMENT_POSITION_CONTAINED_BY?-1:0},Ri=e=>typeof e=="function"?e():e,sc=e=>(...t)=>{for(const n of e)n&&n(...t)},ni=(...e)=>sc(e),cc=(...e)=>e.some(t=>!!t()),Cr=e=>typeof e=="function"&&e.length>0,sn=e=>e?"":void 0,dc=e=>{const[t,n]=Qt(e,["as"]),i=ee(()=>t.as??"div");return ee(()=>{const a=i();switch(typeof a){case"function":return me(()=>a(n));case"string":return m(kl,nt({component:a},n))}})},ii=dc,uc=e=>{let t,n=!1;return()=>n?t:(n=!0,t=ee(e))},_r=uc;function fc(e){const[t,n]=F(e.initialValue),i=()=>e.value?.()!==void 0,r=()=>i()?e.value?.():t();return[r,l=>me(()=>{let o;return typeof l=="function"?o=l(r()):o=l,Object.is(o,r())||(i()||n(o),e.onChange?.(o)),o})]}var hc=fc,gc=e=>{const[t,n]=F(0);ge(()=>{const a=Ri(e.element);if(!a)return;r(a);const l=new ResizeObserver(i);l.observe(a),Se(()=>{l.disconnect()})});const i=([a])=>{r(a.target)},r=a=>{switch(Ri(e.dimension)){case"width":n(a.offsetWidth);break;case"height":n(a.offsetHeight);break}};return t},mc=gc,pc=S("<div data-corvu-resizable-handle-start-intersection>"),vc=S("<div data-corvu-resizable-handle-end-intersection>"),Er=$t(),yc=e=>e===void 0?Er:Jn(`resizable-${e}`),bc=e=>{if(e===void 0){const n=wt(Er);if(!n)throw new Error("[corvu]: Resizable context not found. Make sure to wrap Resizable components in <Resizable.Root>");return n}const t=ei(`resizable-${e}`);if(!t)throw new Error(`[corvu]: Resizable context with id "${e}" not found. Make sure to wrap Resizable components in <Resizable.Root contextId="${e}">`);return t},Tr=$t(),Oc=e=>e===void 0?Tr:Jn(`resizable-internal-${e}`),Rr=e=>{if(e===void 0){const n=wt(Tr);if(!n)throw new Error("[corvu]: Resizable context not found. Make sure to wrap Resizable components in <Resizable.Root>");return n}const t=ei(`resizable-internal-${e}`);if(!t)throw new Error(`[corvu]: Resizable context with id "${e}" not found. Make sure to wrap Resizable components in <Resizable.Root contextId="${e}">`);return t},de=(e,t)=>{if(typeof e=="number")return e;if(!e.endsWith("px"))throw new Error(`[corvu] Sizes must be a number or a string ending with 'px'. Got ${e}`);return _e(parseFloat(e)/t)},Lt=e=>{const t=e.panels.filter(i=>!!(e.focusedElement.compareDocumentPosition(i.data.element)&Node.DOCUMENT_POSITION_PRECEDING)),n=e.panels.filter(i=>!!(e.focusedElement.compareDocumentPosition(i.data.element)&Node.DOCUMENT_POSITION_FOLLOWING));return[t,n]},$c=6,_e=e=>parseFloat(e.toFixed($c)),Un=null,ct=null,Ce=0,wc={1:"e-resize",2:"w-resize",3:"ew-resize",4:"s-resize",8:"n-resize",12:"ns-resize",5:"se-resize",9:"ne-resize",6:"sw-resize",10:"nw-resize"},xn=null,ri=()=>{if(!Un){ct&&(xn=null,ct.remove(),ct=null);return}let e=wc[Ce]??null;if(e===null)switch(Un){case"horizontal":e="col-resize";break;case"vertical":e="row-resize";break;case"both":e="move";break}e!==xn&&(xn=e,ct||(ct=document.createElement("style"),document.head.appendChild(ct)),ct.innerHTML=`*{cursor: ${e}!important;}`)},zi=(e,t)=>{switch(e){case"horizontal":t===1?(Ce|=1,Ce&=-3):t===2?(Ce|=2,Ce&=-2):t===3?Ce|=3:Ce&=-4;break;case"vertical":t===1?(Ce|=4,Ce&=-9):t===2?(Ce|=8,Ce&=-5):t===3?Ce|=12:Ce&=-13;break}ri()},Sc=()=>{Ce=0,ri()},jn=e=>{Un=e,ri()},Ai=e=>{if(_e(e.distributablePercentage)!==_e(e.desiredPercentage)){let t=null;e.betweenCollapse===!0?t=3:e.desiredPercentage<e.distributablePercentage&&e.revertConstraints!==!0||e.desiredPercentage>e.distributablePercentage&&e.revertConstraints===!0?t=1:t=2,zi(e.orientation,t)}else zi(e.orientation,0)},Ye=[],ut=null,zr=null,kc=1,Gt=(e,t)=>Math.abs(e-t)<=kc,Pc=e=>{Ye.push(e);for(const t of Ye)for(const n of Ye){if(t.orientation===n.orientation||t.element===n.element)continue;const i=t.element.getBoundingClientRect(),r=n.element.getBoundingClientRect();if(t.orientation==="horizontal"&&(i.left>r.right||i.right<r.left)||t.orientation==="vertical"&&(i.top>r.bottom||i.bottom<r.top))continue;const a=t.orientation==="horizontal"?Gt(i.top,r.bottom):Gt(i.left,r.right),l=t.orientation==="horizontal"?Gt(i.bottom,r.top):Gt(i.right,r.left);a&&t.startIntersection.setHandle(n),l&&t.endIntersection.setHandle(n)}return{onDragStart:(t,n)=>Cc(e,t,n),onHoveredChange:t=>{zr=t;const n=!!ut;let i=null;ze(()=>{switch(t){case"handle":{const r=e.startIntersection.handle(),a=e.endIntersection.handle();n||(e.setActive(!0),r?.setActive(!1),a?.setActive(!1)),r?.setHoveredAsIntersection(!1),a?.setHoveredAsIntersection(!1),i=e.orientation;break}case"startIntersection":{const r=e.startIntersection.handle();n||r?.setActive(!0),r?.setHoveredAsIntersection(!0),i="both";break}case"endIntersection":{const r=e.endIntersection.handle();n||r?.setActive(!0),r?.setHoveredAsIntersection(!0),i="both";break}case null:{const r=e.startIntersection.handle(),a=e.endIntersection.handle();!n&&!e.focused()&&(e.setActive(!1),r?.setActive(!1),a?.setActive(!1)),r?.setHoveredAsIntersection(!1),a?.setHoveredAsIntersection(!1),i=null;break}}!n&&e.handleCursorStyle()&&jn(i)})}}},xc=e=>{Ye.splice(Ye.indexOf(e),1)},Cc=(e,t,n)=>{ut={x:t.clientX,y:t.clientY},ze(()=>{e.setDragging(!0),n==="startIntersection"&&e.startIntersection.handle()?.setDragging(!0),n==="endIntersection"&&e.endIntersection.handle()?.setDragging(!0)}),window.addEventListener("pointermove",Ar),window.addEventListener("touchmove",Lr),window.addEventListener("pointerup",bt),window.addEventListener("touchend",bt),window.addEventListener("contextmenu",bt)},Ar=e=>Qr(e.clientX,e.clientY,e.altKey),Lr=e=>{e.touches[0]&&Qr(e.touches[0].clientX,e.touches[0].clientY,e.altKey)},Li=!1,Qr=(e,t,n)=>{if(ut){Ye.some(i=>i.dragging()&&i.altKey==="only")&&(n=!0),Ye.some(i=>i.dragging()&&i.altKey===!1)&&(n=!1),Li!==n&&(ut={x:e,y:t},Li=n);for(const i of Ye)i.dragging()&&i.onDrag(i.orientation==="horizontal"?e-ut.x:t-ut.y,n)}},bt=e=>{ze(()=>{for(const t of Ye)t.dragging()?(t.setDragging(!1),t.onDragEnd(e),!t.hovered()&&!t.hoveredAsIntersection()&&t.setActive(!1),!zr&&t.handleCursorStyle()&&jn(null)):cc(t.hovered,t.focused,t.hoveredAsIntersection)&&(t.setActive(!0),t.handleCursorStyle()&&jn(t.orientation))}),Sc(),ut=null,window.removeEventListener("pointermove",Ar),window.removeEventListener("touchmove",Lr),window.removeEventListener("pointerup",bt),window.removeEventListener("touchend",bt),window.removeEventListener("contextmenu",bt)},_c=e=>{const t=nt({startIntersection:!0,endIntersection:!0,altKey:!0},e),[n,i]=Qt(t,["startIntersection","endIntersection","altKey","onHandleDragStart","onHandleDrag","onHandleDragEnd","contextId","ref","style","disabled","children","onMouseEnter","onMouseLeave","onKeyDown","onKeyUp","onFocus","onBlur","onPointerDown"]),[r,a]=F(null),[l,o]=F(!1),[s,d]=F(null),[u,c]=F(!1),[f,y]=F(!1),[k,O]=F(!1),[p,$]=F(null),[b,w]=F(null),P=ee(()=>Rr(n.contextId)),E=ee(()=>{const h=r();if(!h)return;const v=P().panels(),[x,T]=Lt({panels:v,focusedElement:h}),C=x[x.length-1]?.data.id,R=T.reduce((z,H)=>z-de(H.data.minSize,P().rootSize()),1),q=x.reduce((z,H)=>z+de(H.data.minSize,P().rootSize()),0),_=x.reduce((z,H)=>z+de(H.size(),P().rootSize()),0);return{ariaControls:C,ariaValueMax:_e(R),ariaValueMin:_e(q),ariaValueNow:_e(_)}});let j=null;return ge(()=>{if(n.disabled===!0)return;const h=r();if(!h)return;const v={element:h,orientation:P().orientation(),handleCursorStyle:P().handleCursorStyle,altKey:n.altKey,startIntersection:{handle:p,setHandle:x=>{n.startIntersection===!0&&$(x)}},endIntersection:{handle:b,setHandle:x=>{n.endIntersection===!0&&w(x)}},hovered:s,focused:u,hoveredAsIntersection:l,setHoveredAsIntersection:o,active:f,setActive:y,dragging:k,setDragging:O,onDrag:(x,T)=>{if(n.onHandleDrag!==void 0){const C=new CustomEvent("drag",{cancelable:!0});if(n.onHandleDrag(C),C.defaultPrevented)return}P().onDrag(h,x,T)},onDragEnd:x=>{n.onHandleDragEnd?.(x),P().onDragEnd()}};j=Pc(v),Se(()=>{xc(v),j=null})}),ge(Ue(s,()=>{j?.onHoveredChange(s())})),m(ii,nt({as:"button",ref(h){var v=ni(a,n.ref);typeof v=="function"&&v(h)},get style(){return ti({position:"relative",cursor:P().handleCursorStyle()?"inherit":void 0,"touch-action":"none","flex-shrink":0},n.style)},get disabled(){return n.disabled},onBlur:h=>{Ke(n.onBlur,h)||(c(!1),!s()&&y(!1))},onFocus:h=>{Ke(n.onFocus,h)||s()||(c(!0),y(!0))},onKeyDown:h=>{if(Ke(n.onKeyDown,h)||k())return;const v=r();if(!v)return;const x=n.altKey==="only"||n.altKey!==!1&&h.altKey;P().onKeyDown(v,h,x)},onKeyUp:h=>{Ke(n.onKeyUp,h)||h.key!=="Tab"||c(!0)},onMouseEnter:h=>{Ke(n.onMouseEnter,h)||n.disabled===!0||d("handle")},onMouseLeave:h=>{Ke(n.onMouseLeave,h)||d(null)},onPointerDown:h=>{if(Ke(n.onPointerDown,h)||Ke(n.onHandleDragStart,h))return;const v=h.target;v.setPointerCapture(h.pointerId);let x="handle";v.hasAttribute("data-corvu-resizable-handle-start-intersection")&&(x="startIntersection"),v.hasAttribute("data-corvu-resizable-handle-end-intersection")&&(x="endIntersection"),j?.onDragStart(h,x)},role:"separator",get"aria-controls"(){return E()?.ariaControls},get"aria-orientation"(){return P().orientation()},get"aria-valuemax"(){return E()?.ariaValueMax},get"aria-valuemin"(){return E()?.ariaValueMin},get"aria-valuenow"(){return E()?.ariaValueNow},get"data-active"(){return sn(f())},get"data-dragging"(){return sn(k())},get"data-orientation"(){return P().orientation()},"data-corvu-resizable-handle":""},i,{get children(){return[m(Q,{get when(){return p()},get children(){var h=pc();return h.addEventListener("mouseleave",v=>{r()?.contains(v.relatedTarget)===!0?d("handle"):d(null)}),h.addEventListener("mouseenter",()=>d("startIntersection")),h.style.setProperty("position","absolute"),h.style.setProperty("aspect-ratio","1 / 1"),h.style.setProperty("top","0"),h.style.setProperty("left","0"),h.style.setProperty("z-index","1"),Y(v=>{var x=P().orientation()==="horizontal"?void 0:"100%",T=P().orientation()==="horizontal"?"100%":void 0,C=P().orientation()==="horizontal"?"translate3d(0, -100%, 0)":"translate3d(-100%, 0, 0)";return x!==v.e&&((v.e=x)!=null?h.style.setProperty("height",x):h.style.removeProperty("height")),T!==v.t&&((v.t=T)!=null?h.style.setProperty("width",T):h.style.removeProperty("width")),C!==v.a&&((v.a=C)!=null?h.style.setProperty("transform",C):h.style.removeProperty("transform")),v},{e:void 0,t:void 0,a:void 0}),h}}),$e(()=>n.children),m(Q,{get when(){return b()},get children(){var h=vc();return h.addEventListener("mouseleave",v=>{r()?.contains(v.relatedTarget)===!0?d("handle"):d(null)}),h.addEventListener("mouseenter",()=>d("endIntersection")),h.style.setProperty("position","absolute"),h.style.setProperty("aspect-ratio","1 / 1"),h.style.setProperty("bottom","0"),h.style.setProperty("right","0"),h.style.setProperty("z-index","1"),Y(v=>{var x=P().orientation()==="horizontal"?void 0:"100%",T=P().orientation()==="horizontal"?"100%":void 0,C=P().orientation()==="horizontal"?"translate3d(0, 100%, 0)":"translate3d(100%, 0, 0)";return x!==v.e&&((v.e=x)!=null?h.style.setProperty("height",x):h.style.removeProperty("height")),T!==v.t&&((v.t=T)!=null?h.style.setProperty("width",T):h.style.removeProperty("width")),C!==v.a&&((v.a=C)!=null?h.style.setProperty("transform",C):h.style.removeProperty("transform")),v},{e:void 0,t:void 0,a:void 0}),h}})]}}))},Ec=_c,Dr=$t(),Tc=e=>e===void 0?Dr:Jn(`resizable-panel-${e}`),Rc=e=>{if(e===void 0){const n=wt(Dr);if(!n)throw new Error("[corvu]: Resizable panel context not found. Make sure to call usePanelContext under <Resizable.Panel>");return n}const t=ei(`resizable-panel-${e}`);if(!t)throw new Error(`[corvu]: Resizable context with id "${e}" not found. Make sure to call usePanelContext under <Resizable.Panel contextId="${e}">`);return t},zc=e=>{const t=nt({initialSize:null,minSize:0,maxSize:1,collapsible:!1,collapsedSize:0,collapseThreshold:.05,panelId:Dt()},e),[n,i]=Qt(t,["initialSize","minSize","maxSize","collapsible","collapsedSize","collapseThreshold","onResize","onCollapse","onExpand","contextId","panelId","ref","style","children"]),[r,a]=F(null),l=ee(()=>Rr(n.contextId)),[o,s]=F(null);ge(()=>{const b=r();if(!b)return;const w=l(),P=me(()=>w.registerPanel({id:n.panelId,element:b,initialSize:n.initialSize,minSize:n.minSize,maxSize:n.maxSize,collapsible:n.collapsible,collapsedSize:n.collapsedSize,collapseThreshold:n.collapseThreshold,onResize:n.onResize}));s(P),Se(()=>{w.unregisterPanel(P.data.id)})});const d=()=>{const b=o();return b?b.size():typeof n.initialSize=="number"?n.initialSize:1},u=ee(b=>{const w=o();if(n.collapsible!==!0)return!1;const P=w?w.size()===de(n.collapsedSize,l().rootSize()):!1;return w&&b!==P&&(P&&n.onCollapse!==void 0?n.onCollapse(w.size()):!P&&n.onExpand!==void 0&&n.onExpand(w.size())),P}),c=(b,w)=>{const P=o();P&&P.resize(b,w??"both")},f=b=>{const w=o();w&&w.collapse(b??"both")},y=b=>{const w=o();w&&w.expand(b??"both")},k={get size(){return d()},get minSize(){return n.minSize},get maxSize(){return n.maxSize},get collapsible(){return n.collapsible},get collapsedSize(){return n.collapsedSize},get collapseThreshold(){return n.collapseThreshold},get collapsed(){return u()},resize:c,collapse:f,expand:y,get panelId(){return n.panelId}},O=_r(()=>n.children),p=()=>{const b=O()();return Cr(b)?b(k):b};return ee(()=>{const b=Tc(n.contextId);return m(b.Provider,{value:{size:d,minSize:()=>n.minSize,maxSize:()=>n.maxSize,collapsible:()=>n.collapsible,collapsedSize:()=>n.collapsedSize,collapseThreshold:()=>n.collapseThreshold,collapsed:u,resize:c,collapse:f,expand:y,panelId:()=>n.panelId},get children(){return m(ii,nt({as:"div",ref(w){var P=ni(a,n.ref);typeof P=="function"&&P(w)},get style(){return ti({"flex-basis":d()*100+"%"},n.style)},get id(){return n.panelId},get"data-collapsed"(){return sn(u())},get"data-expanded"(){return sn(n.collapsible===!0&&!u())},get"data-orientation"(){return l().orientation()},"data-corvu-resizable-panel":""},i,{get children(){return me(()=>p())}}))}})})},Ac=zc,cn=e=>{let t=e.desiredPercentage>=0?1/0:-1/0,n=e.initialSizes;for(const i of e.resizeActions){const r=i.negate!==!0?e.desiredPercentage:-e.desiredPercentage;let[a,l,o]=dn({desiredPercentage:r,side:"preceding",panels:i.precedingPanels,initialSizes:n,initialSizesStartIndex:0,collapsible:e.collapsible,rootSize:e.resizableData.rootSize}),[s,d,u]=dn({desiredPercentage:r,side:"following",panels:i.followingPanels,initialSizes:n,initialSizesStartIndex:i.precedingPanels.length,collapsible:e.collapsible,rootSize:e.resizableData.rootSize});i.negate===!0&&(a=-a,s=-s),o&&(s=a),u&&(a=s),e.desiredPercentage>=0?t=Math.min(t,Math.min(a,s)):t=Math.max(t,Math.max(a,s)),n=[...l,...d]}return t},dn=e=>{e.desiredPercentage=_e(e.desiredPercentage);const t=Lc({side:e.side,desiredPercentage:e.desiredPercentage});let n=0;const i=e.initialSizes.slice(e.initialSizesStartIndex,e.initialSizesStartIndex+e.panels.length);for(let y=e.side==="preceding"?e.panels.length-1:0;e.side==="preceding"?y>=0:y<e.panels.length;e.side==="preceding"?y--:y++){const k=e.panels[y],O=e.initialSizes[y+e.initialSizesStartIndex],p=de(k.data.collapsedSize??0,e.rootSize);if(k.data.collapsible&&O===p)continue;const $=_e(e.desiredPercentage-n);if($===0)break;switch(t){case"precedingDecreasing":{const b=de(k.data.minSize,e.rootSize);i[y]=Math.max(b,O+$),n+=i[y]-O;break}case"followingDecreasing":{const b=de(k.data.minSize,e.rootSize);i[y]=Math.max(b,O-$),n-=i[y]-O;break}case"precedingIncreasing":{const b=de(k.data.maxSize,e.rootSize);i[y]=Math.min(b,O+$),n+=i[y]-O;break}case"followingIncreasing":{const b=de(k.data.maxSize,e.rootSize);i[y]=Math.min(b,O-$),n-=i[y]-O;break}}}if(n=_e(n),!e.collapsible||n===e.desiredPercentage)return[n,i,!1];const r=e.side==="preceding"?e.panels.length-1:0,a=e.panels[r];if(!a.data.collapsible)return[n,i,!1];const l=_e(e.desiredPercentage-n);let o=!1;const s=e.initialSizes[r+e.initialSizesStartIndex],d=de(a.data.minSize,e.rootSize),u=de(a.data.collapsedSize??0,e.rootSize),c=Math.min(de(a.data.collapseThreshold??0,e.rootSize),d-u),f=s===u;if(t==="precedingDecreasing"&&!f&&Math.abs(l)>=c)n-=i[r]-s,i[r]=u,n+=i[r]-s,o=!0;else if(t==="precedingIncreasing"&&f&&Math.abs(l)>=c){const y=de(a.data.minSize,e.rootSize);if(i[r]=y,Math.abs(l)>=y-u){const k=de(a.data.maxSize,e.rootSize);i[r]=Math.min(k,s+l)}else o=!0;n+=i[r]-s}else if(t==="followingDecreasing"&&!f&&Math.abs(l)>=c)n+=i[r]-s,i[r]=u,n-=i[r]-s,o=!0;else if(t==="followingIncreasing"&&f&&Math.abs(l)>=c){const y=de(a.data.minSize,e.rootSize);if(i[r]=y,Math.abs(l)>=y-u){const k=de(a.data.maxSize,e.rootSize);i[r]=Math.min(k,s-l)}else o=!0;n-=i[r]-s}return[n,i,o]},Lc=e=>{switch(e.side){case"preceding":return e.desiredPercentage>=0?"precedingIncreasing":"precedingDecreasing";case"following":return e.desiredPercentage>=0?"followingDecreasing":"followingIncreasing"}},un=e=>{let t=e.initialSizes;for(const i of e.resizeActions){const[,r]=dn({desiredPercentage:i.deltaPercentage,side:"preceding",panels:i.precedingPanels,initialSizes:t,initialSizesStartIndex:0,collapsible:e.collapsible,rootSize:e.resizableData.rootSize}),[,a]=dn({desiredPercentage:i.deltaPercentage,side:"following",panels:i.followingPanels,initialSizes:t,initialSizesStartIndex:i.precedingPanels.length,collapsible:e.collapsible,rootSize:e.resizableData.rootSize});t=[...r,...a]}t=t.map(_e);const n=t.reduce((i,r)=>i+r,0);if(n!==1){const r=(n-1)/t.length;t=t.map(a=>a-r)}e.resizableData.setSizes(t.map(_e))},Cn=e=>{let[t,n]=Lt({panels:e.panels,focusedElement:e.panel.data.element});const i=e.panels.indexOf(e.panel);if(i===0?e.strategy="following":i===e.panels.length-1&&(e.strategy="preceding"),e.strategy==="both"){const r=[...t,e.panel],a=[e.panel,...n],l=cn({desiredPercentage:e.deltaPercentage/2,initialSizes:e.initialSizes,collapsible:!0,resizeActions:[{precedingPanels:r,followingPanels:n},{precedingPanels:t,followingPanels:a,negate:!0}],resizableData:{rootSize:e.resizableData.rootSize}});un({initialSizes:e.initialSizes,collapsible:!0,resizeActions:[{precedingPanels:r,followingPanels:n,deltaPercentage:l},{precedingPanels:t,followingPanels:a,deltaPercentage:-l}],resizableData:e.resizableData})}else{t=e.strategy==="preceding"?t:[...t,e.panel],n=e.strategy==="following"?n:[e.panel,...n],e.strategy==="preceding"&&(e.deltaPercentage=-e.deltaPercentage);const r=cn({desiredPercentage:e.deltaPercentage,initialSizes:e.initialSizes,collapsible:e.collapsible,resizeActions:[{precedingPanels:t,followingPanels:n}],resizableData:{rootSize:e.resizableData.rootSize}});un({initialSizes:e.initialSizes,collapsible:!0,resizeActions:[{precedingPanels:t,followingPanels:n,deltaPercentage:r}],resizableData:e.resizableData})}},Qi=e=>{if(e.altKey&&e.panels.length>2){let t=e.panels.filter(y=>!!(e.handle.compareDocumentPosition(y.data.element)&Node.DOCUMENT_POSITION_PRECEDING)).length-1;const n=t===0;n&&(t++,e.deltaPercentage=-e.deltaPercentage);const i=e.panels[t],r=e.initialSizes[t],a=de(i.data.minSize,e.resizableData.rootSize)-r,l=de(i.data.maxSize,e.resizableData.rootSize)-r,o=Math.max(a,Math.min(e.deltaPercentage*2,l))/2,[s,d]=Lt({panels:e.panels,focusedElement:i.data.element}),u=[...s,i],c=[i,...d],f=cn({desiredPercentage:o,initialSizes:e.initialSizes,collapsible:!1,resizeActions:[{precedingPanels:u,followingPanels:d},{precedingPanels:s,followingPanels:c,negate:!0}],resizableData:{rootSize:e.resizableData.rootSize}});e.resizableData.handleCursorStyle===!0&&Ai({orientation:e.resizableData.orientation,desiredPercentage:e.deltaPercentage,distributablePercentage:f,revertConstraints:n}),un({initialSizes:e.initialSizes,collapsible:!1,resizeActions:[{precedingPanels:u,followingPanels:d,deltaPercentage:f},{precedingPanels:s,followingPanels:c,deltaPercentage:-f}],resizableData:e.resizableData})}else{const[t,n]=Lt({panels:e.panels,focusedElement:e.handle}),i=cn({desiredPercentage:e.deltaPercentage,initialSizes:e.initialSizes,collapsible:!0,resizeActions:[{precedingPanels:t,followingPanels:n}],resizableData:{rootSize:e.resizableData.rootSize}});if(un({initialSizes:e.initialSizes,collapsible:!0,resizeActions:[{precedingPanels:t,followingPanels:n,deltaPercentage:i}],resizableData:e.resizableData}),e.resizableData.handleCursorStyle){const r=_e(e.deltaPercentage),a=_e(i);let l=!1;const o=t[t.length-1];if(o.data.collapsible){const d=de(o.data.collapsedSize??0,e.resizableData.rootSize);(o.size()===d&&r>a||o.size()!==d&&r<a)&&(l=!0)}const s=n[0];if(s.data.collapsible){const d=de(s.data.collapsedSize??0,e.resizableData.rootSize);(s.size()===d&&r<a||s.size()!==d&&r>a)&&(l=!0)}Ai({orientation:e.resizableData.orientation,desiredPercentage:e.deltaPercentage,distributablePercentage:i,betweenCollapse:l})}}},Qc=e=>{const t=nt({orientation:"horizontal",initialSizes:[],keyboardDelta:.1,handleCursorStyle:!0},e),[n,i]=Qt(t,["orientation","sizes","onSizesChange","initialSizes","keyboardDelta","handleCursorStyle","contextId","ref","style","children"]),[r,a]=hc({value:()=>n.sizes,initialValue:[],onChange:n.onSizesChange}),[l,o]=F(null),s=mc({element:l,dimension:()=>n.orientation==="horizontal"?"width":"height"}),[d,u]=F([]),c=[],f=N=>{const I=d().filter(T=>!!(N.element.compareDocumentPosition(T.data.element)&Node.DOCUMENT_POSITION_PRECEDING)).length,D=c[I]===void 0||c[I]===N.id,U=r()[I]!==void 0;let h=null;N.initialSize!==null?h=de(N.initialSize,s()):n.initialSizes[I]!==void 0&&D&&(h=de(n.initialSizes[I],s())),h=h??.5,a(T=>{let C=[...T];const R=C.reduce((q,_)=>q+_,0);if((D&&!U||!D)&&R===1){const q=h/C.length;C=C.map(_=>_-q)}return D?(U||(C[I]=h),c[I]=N.id):(C.splice(I,0,h),c.splice(I,0,N.id)),C});const v=ee(()=>{const T=c.indexOf(N.id);return r()[T]});ge(()=>N.onResize?.(v()));const x={data:N,size:v,resize:(T,C)=>k(c.indexOf(N.id),T,C),collapse:T=>O(c.indexOf(N.id),T),expand:T=>p(c.indexOf(N.id),T)};return u(T=>{const C=[...T];return C.push(x),C.sort((R,q)=>oc(R.data.element,q.data.element)),C}),x},y=N=>{u(I=>I.filter(D=>D.data.id!==N));const M=c.indexOf(N);c.splice(M,1),a(I=>{let D=[...I];D.splice(M,1);const v=(D.reduce((x,T)=>x+T,0)-1)/D.length;return D=D.map(x=>x+v),D})};ge(()=>{n.onSizesChange!==void 0&&n.onSizesChange(r())});const k=(N,M,I)=>{me(()=>{const D=d()[N];if(!D)return;const U=de(D.data.minSize,s()),h=de(D.data.maxSize,s()),v=de(M,s()),T=Math.max(U,Math.min(v,h))-r()[N];Cn({deltaPercentage:T,strategy:I??"both",panel:D,panels:d(),initialSizes:d().map(C=>C.size()),collapsible:!1,resizableData:{rootSize:s(),orientation:n.orientation,setSizes:a}})})},O=(N,M)=>{me(()=>{const I=d()[N];if(!I)return;const D=r()[N],U=de(I.data.collapsedSize??0,s());if(!I.data.collapsible||D===U)return;const h=U-D;Cn({deltaPercentage:h,strategy:M??"both",panel:I,panels:d(),initialSizes:d().map(v=>v.size()),collapsible:!0,resizableData:{rootSize:s(),orientation:n.orientation,setSizes:a}})})},p=(N,M)=>{me(()=>{const I=d()[N];if(!I)return;const D=r()[N],U=de(I.data.collapsedSize??0,s());if(!I.data.collapsible||D!==U)return;const v=de(I.data.minSize,s())-D;Cn({deltaPercentage:v,strategy:M??"both",panel:I,panels:d(),initialSizes:d().map(x=>x.size()),collapsible:!0,resizableData:{rootSize:s(),orientation:n.orientation,setSizes:a}})})};let $=null,b=!1;const w=(N,M,I)=>{($===null||b!==I)&&($=d().map(D=>D.size()),b=I),Qi({deltaPercentage:M/s(),altKey:I,handle:N,panels:d(),initialSizes:$,resizableData:{rootSize:s(),handleCursorStyle:n.handleCursorStyle,orientation:n.orientation,setSizes:a}})},P=(N,M,I)=>{if(M.key==="Enter"){const[h,v]=Lt({panels:d(),focusedElement:N});let x=h[h.length-1];if((!x||!x.data.collapsible)&&(x=v[0],!x||!x.data.collapsible))return;const T=x.size(),C=de(x.data.collapsedSize??0,s());T===C?x.expand("following"):x.collapse("following");return}let D=null;if(n.orientation==="horizontal"&&M.key==="ArrowLeft"||n.orientation==="vertical"&&M.key==="ArrowUp"||M.key==="Home"?M.shiftKey||M.key==="Home"?D=-1:D=-de(n.keyboardDelta,s()):(n.orientation==="horizontal"&&M.key==="ArrowRight"||n.orientation==="vertical"&&M.key==="ArrowDown"||M.key==="End")&&(M.shiftKey||M.key==="End"?D=1:D=de(n.keyboardDelta,s())),D===null)return;M.preventDefault();const U=d().map(h=>h.size());Qi({deltaPercentage:D,altKey:I,handle:N,panels:d(),initialSizes:U,resizableData:{rootSize:s(),handleCursorStyle:!1,orientation:n.orientation,setSizes:a}})},E={get sizes(){return r()},setSizes:a,get orientation(){return n.orientation},get keyboardDelta(){return n.keyboardDelta},get handleCursorStyle(){return n.handleCursorStyle},resize:k,collapse:O,expand:p},j=_r(()=>n.children),te=()=>{const N=j()();return Cr(N)?N(E):N};return ee(()=>{const N=yc(n.contextId),M=Oc(n.contextId);return m(N.Provider,{value:{sizes:r,setSizes:a,orientation:()=>n.orientation,keyboardDelta:()=>n.keyboardDelta,handleCursorStyle:()=>n.handleCursorStyle,resize:k,collapse:O,expand:p},get children(){return m(M.Provider,{value:{sizes:r,setSizes:a,orientation:()=>n.orientation,keyboardDelta:()=>n.keyboardDelta,handleCursorStyle:()=>n.handleCursorStyle,rootSize:s,panels:d,registerPanel:f,unregisterPanel:y,onDrag:w,onDragEnd:()=>$=null,onKeyDown:P,resize:k,collapse:O,expand:p},get children(){return m(ii,nt({as:"div",ref(I){var D=ni(o,n.ref);typeof D=="function"&&D(I)},get style(){return ti({display:"flex","flex-direction":n.orientation==="horizontal"?"row":"column"},n.style)},get"data-orientation"(){return n.orientation},"data-corvu-resizable-root":""},i,{get children(){return me(()=>te())}}))}})}})})},Dc=Qc,Fc=Object.assign(Dc,{Panel:Ac,Handle:Ec,useContext:bc,usePanelContext:Rc}),Te=Fc,Ic=S("<button type=button class=step-row><span class=step-number>"),Nc=S("<span>Initial state"),Mc=S("<span class=step-actor>"),Uc=S("<span class=step-code>"),jc=S("<code>"),qc=S("<code><span class=step-line></span> "),Xc=S("<div class=step-list><label class=step-list-option><input type=checkbox>Show the compiled instructions");function Fr(e,t){ge(Ue([e.cursor,e.steps],()=>{t()?.querySelector(".current-step")?.scrollIntoView({block:"nearest"})}))}function Gc(e){const t=e.exec;let n;const[i,r]=F(!1);Fr(t,()=>n);const a=l=>(()=>{var o=Ic(),s=o.firstChild;return o.$$click=()=>t.selectStep(l.index),g(s,()=>l.index),g(o,m(Q,{get when(){return l.step},get fallback(){return Nc()},children:d=>[(()=>{var u=Mc();return g(u,()=>pn(d())),u})(),(()=>{var u=Uc();return g(u,m(Q,{get when(){return $e(()=>!i())()&&d().lines.length>0},get fallback(){return m(se,{get each(){return d().instructions},children:c=>(()=>{var f=jc();return g(f,c),f})()})},get children(){return m(se,{get each(){return d().lines},children:c=>(()=>{var f=qc(),y=f.firstChild;return y.nextSibling,g(y,()=>c.line),g(f,()=>t.sourceText(c),null),f})()})}})),u})()]}),null),Y(d=>{var u=t.cursor()===l.index,c=t.cursor()<l.index,f=t.cursor()===l.index?"step":void 0;return u!==d.e&&o.classList.toggle("current-step",d.e=u),c!==d.t&&o.classList.toggle("future-step",d.t=c),f!==d.a&&K(o,"aria-current",d.a=f),d},{e:void 0,t:void 0,a:void 0}),o})();return(()=>{var l=Xc(),o=l.firstChild,s=o.firstChild,d=n;return typeof d=="function"?Fe(d,l):n=l,s.addEventListener("change",u=>r(u.currentTarget.checked)),g(l,m(a,{index:0}),null),g(l,m(se,{get each(){return t.steps()},children:(u,c)=>m(a,{get index(){return c()+1},step:u})}),null),Y(()=>s.checked=i()),l})()}be(["click"]);var Vc=S("<div class=console-output>"),Wc=S("<div class=console-line><button type=button class=console-step></button><pre>");function Bc(e){const t=e.exec;let n;Fr(t,()=>n);const i=ee(()=>t.steps().flatMap((r,a)=>r.output.map(l=>({text:l,step:a+1}))));return(()=>{var r=Vc(),a=n;return typeof a=="function"?Fe(a,r):n=r,g(r,m(se,{get each(){return i()},children:l=>(()=>{var o=Wc(),s=o.firstChild,d=s.nextSibling;return s.$$click=()=>t.selectStep(l.step),g(s,()=>l.step),g(d,()=>l.text),Y(u=>{var c=t.cursor()===l.step,f=t.cursor()<l.step,y=`Go to step ${l.step}`,k=`Go to step ${l.step}`;return c!==u.e&&o.classList.toggle("current-step",u.e=c),f!==u.t&&o.classList.toggle("future-step",u.t=f),y!==u.a&&K(s,"title",u.a=y),k!==u.o&&K(s,"aria-label",u.o=k),u},{e:void 0,t:void 0,a:void 0,o:void 0}),o})()})),r})()}be(["click"]);var Di=S("<pre>"),Yc=S("<span>File: <button type=button class=file-link>"),Hc=S("<span><button type=button class=file-link></button>:<!>:"),Zc=S("<span>"),Kc=S("<div class=error-display>");function Jc(e){const t=()=>{if(!e.error.filePath)return(()=>{var r=Di();return g(r,()=>e.error.message),r})();const i=e.error.message.split(`
`);return(()=>{var r=Di();return g(r,()=>i.map((a,l)=>{if(a.startsWith("File: ")){const s=a.substring(6);return(()=>{var d=Yc(),u=d.firstChild,c=u.nextSibling;return c.$$click=()=>e.onFileClick?.(s,e.error.line,e.error.col),g(c,s),g(d,()=>l<i.length-1&&`
`,null),Y(()=>K(c,"title",e.error.line?`Click to open ${s} at line ${e.error.line}`:`Click to open ${s}`)),d})()}const o=a.match(/^(\s*at\s+)([^:]+):(\d+):(\d+)$/);if(o){const[,s,d,u,c]=o;return(()=>{var f=Hc(),y=f.firstChild,k=y.nextSibling,O=k.nextSibling;return O.nextSibling,g(f,s,y),y.$$click=()=>e.onFileClick?.(d,Number(u),Number(c)),K(y,"title",`Click to open ${d} at line ${u}`),g(y,d),g(f,u,O),g(f,c,null),g(f,()=>l<i.length-1&&`
`,null),f})()}return(()=>{var s=Zc();return g(s,a,null),g(s,()=>l<i.length-1&&`
`,null),s})()})),r})()};return(()=>{var n=Kc();return g(n,t),n})()}be(["click"]);var ed=S("<button type=button class=summary-link>line "),td=S('<div class=summary-outdated role=status><i class="codicon codicon-history"></i><span> changed since: this result may be outdated.</span><button type=button class=summary-link>'),nd=S("<li><button type=button class=summary-link>These processes may wait forever: check without reporting deadlocks"),id=S('<ul class=blocked-list aria-label="Blocked processes">'),rd=S("<div class=summary>"),ad=S("<div class=status-detail>"),ld=S('<button type=button class=status-action><i class="codicon codicon-debug-stop"></i>Stop'),od=S('<button type=button class=status-close title="Clear the results"aria-label="Clear the results"><i class="codicon codicon-close">'),sd=S("<div role=status><i></i><div class=status-text><div class=status-title>"),cd=S('<button type=button class="summary-link status-file">'),dd=S('<progress class=status-progress title="Part of the state limit">'),ud=S("<button type=button class=status-action>Explore up to <!> states"),fd=S("<div class=summary-error>"),hd=S('<li class="property unknown"><i class="codicon codicon-circle-slash"></i><span>Deadlocks are allowed</span><button type=button class=summary-link>Report them'),gd=S('<li class="property unknown"><i class="codicon codicon-lightbulb"></i><span>Add an <code>always</code> or a <code>check</code> block to verify your own properties.'),md=S("<ul class=property-list aria-label=Properties>"),pd=S("<span class=property-kind>"),vd=S("<code>"),yd=S("<li><i role=img>"),bd=S("<span>No deadlock"),Od=S("<li><strong>#</strong> waits");const $d={holds:"pass",violated:"error",unknown:"question"},Fi={holds:"Holds",violated:"Violated",unknown:"Not decided: the exploration stopped before"},wd={deadlock:"",invariant:"always",ltl:"check"};function Sd(e){const t=e.exec,n=a=>(()=>{var l=ed(),o=l.firstChild;return l.$$click=()=>e.onOpenLine(a.location.file,a.location.line),g(l,()=>a.location.file===t.origin()?.filePath?"":`${a.location.file}, `,o),g(l,()=>a.location.line,null),l})(),i=()=>{const{maxStates:a}=t.checkOptions();return t.checked()?.verdict==="inconclusive"&&a<Mn?Math.min(a*10,Mn):null},r=()=>{const a=t.checked();return a?.properties[a.violated_property??-1]?.kind==="deadlock"};return(()=>{var a=rd();return g(a,m(Q,{get when(){return t.status()},children:l=>(()=>{var o=sd(),s=o.firstChild,d=s.nextSibling,u=d.firstChild;return g(u,()=>l().title,null),g(u,m(Q,{get when(){return t.origin()},children:c=>(()=>{var f=cd();return f.$$click=()=>e.onOpenLine(c().filePath),g(f,()=>c().filePath),Y(()=>K(f,"title",`Open ${c().filePath}`)),f})()}),null),g(d,m(Q,{get when(){return l().detail},get children(){var c=ad();return g(c,()=>l().detail),c}}),null),g(d,m(Q,{get when(){return $e(()=>t.busy()==="check")()&&t.progress()},children:c=>(()=>{var f=dd();return Y(()=>K(f,"max",t.checkOptions().maxStates)),Y(()=>f.value=c().states),f})()}),null),g(o,m(Q,{get when(){return t.busy()},get children(){var c=ld();return c.$$click=()=>t.cancel(),c}}),null),g(o,m(Q,{get when(){return i()},children:c=>(()=>{var f=ud(),y=f.firstChild,k=y.nextSibling;return k.nextSibling,f.$$click=()=>t.check({maxStates:c()}),g(f,()=>c().toLocaleString(),k),f})()}),null),g(o,m(Q,{get when(){return!t.busy()},get children(){var c=od();return c.$$click=()=>t.reset(),c}}),null),Y(c=>{var f=`status-banner tone-${l().tone}`,y=`codicon codicon-${l().icon}${l().tone==="busy"?" codicon-modifier-spin":""}`;return f!==c.e&&ue(o,c.e=f),y!==c.t&&ue(s,c.t=y),c},{e:void 0,t:void 0}),o})()}),null),g(a,m(Q,{get when(){return $e(()=>!t.busy())()&&t.changedFiles().length>0},get children(){var l=td(),o=l.firstChild,s=o.nextSibling,d=s.firstChild,u=s.nextSibling;return g(s,()=>t.changedFiles().join(", "),d),Le(u,"click",e.onRepeat,!0),g(u,(()=>{var c=$e(()=>t.mode()==="check");return()=>c()?"Check again":t.mode()==="run"?"Run again":"Start again"})()),l}}),null),g(a,m(Q,{get when(){return t.error()},children:l=>(()=>{var o=fd();return g(o,m(Jc,{get error(){return l()},get onFileClick(){return e.onOpenLine}})),o})()}),null),g(a,m(Q,{get when(){return t.checked()},children:l=>(()=>{var o=md();return g(o,m(se,{get each(){return l().properties},children:s=>(()=>{var d=yd(),u=d.firstChild;return g(d,m(Q,{get when(){return s.kind!=="deadlock"},get fallback(){return bd()},get children(){return[(()=>{var c=pd();return g(c,()=>wd[s.kind]),c})(),(()=>{var c=vd();return g(c,()=>s.text),c})()]}}),null),g(d,m(Q,{get when(){return s.location},children:c=>m(n,{get location(){return c()}})}),null),Y(c=>{var f=`property ${s.status}`,y=`codicon codicon-${$d[s.status]}`,k=Fi[s.status],O=Fi[s.status];return f!==c.e&&ue(d,c.e=f),y!==c.t&&ue(u,c.t=y),k!==c.a&&K(u,"title",c.a=k),O!==c.o&&K(u,"aria-label",c.o=O),c},{e:void 0,t:void 0,a:void 0,o:void 0}),d})()}),null),g(o,m(Q,{get when(){return!t.checkOptions().deadlocks},get children(){var s=hd(),d=s.firstChild,u=d.nextSibling,c=u.nextSibling;return c.$$click=()=>t.check({deadlocks:!0}),s}}),null),g(o,m(Q,{get when(){return l().properties.every(s=>s.kind==="deadlock")},get children(){return gd()}}),null),o})()}),null),g(a,m(Q,{get when(){return t.blocked().length>0},get children(){var l=id();return g(l,m(se,{get each(){return t.blocked()},children:o=>(()=>{var s=Od(),d=s.firstChild,u=d.firstChild;return d.nextSibling,g(d,()=>o.name,u),g(d,()=>o.pid,null),g(s,m(Q,{get when(){return o.location},children:c=>[" ","at ",m(n,{get location(){return c()}})]}),null),g(s,m(Q,{get when(){return o.waiting_for.length>0},get children(){return[" ","for ",$e(()=>o.waiting_for.join(" or ").replaceAll("`",""))]}}),null),s})()}),null),g(l,m(Q,{get when(){return r()},get children(){var o=nd(),s=o.firstChild;return s.$$click=()=>t.check({deadlocks:!1}),o}}),null),l}}),null),a})()}be(["click"]);var kd=S("<button type=button class=timeline-button><i>"),Pd=S('<div class=timeline-cycle title="These steps repeat forever">'),xd=S('<span class=timeline-repeat><i class="codicon codicon-sync">'),Cd=S('<fieldset class=timeline aria-label="Timeline of the execution"><div class=timeline-controls><div class=timeline-track><input type=range min=0 aria-label=Step></div><span class=timeline-position> / </span></div><div class=timeline-step>'),_d=S("<span class=timeline-muted>Initial state"),Ed=S("<span class=timeline-actor>"),Td=S("<span class=timeline-muted>+<!> line"),Rd=S("<span class=timeline-muted>"),zd=S("<button type=button class=timeline-code>");function Ad(e){const t=e.exec,n=()=>t.steps().length,i=()=>t.checked()?.cycle_start,r=()=>t.steps().at(-1)?.kind==="stutter",a=l=>(()=>{var o=kd(),s=o.firstChild;return o.$$click=()=>t.selectStep(l.target),Y(d=>{var u=l.label,c=l.label,f=l.disabled,y=`codicon codicon-${l.icon}`;return u!==d.e&&K(o,"title",d.e=u),c!==d.t&&K(o,"aria-label",d.t=c),f!==d.a&&(o.disabled=d.a=f),y!==d.o&&ue(s,d.o=y),d},{e:void 0,t:void 0,a:void 0,o:void 0}),o})();return(()=>{var l=Cd(),o=l.firstChild,s=o.firstChild,d=s.firstChild,u=s.nextSibling,c=u.firstChild,f=o.nextSibling;return g(o,m(a,{label:"Initial state",icon:"debug-reverse-continue",target:0,get disabled(){return t.cursor()===0}}),s),g(o,m(a,{label:"Previous step (←)",icon:"chevron-left",get target(){return t.cursor()-1},get disabled(){return t.cursor()===0}}),s),d.$$input=y=>t.selectStep(y.currentTarget.valueAsNumber),g(s,m(Q,{get when(){return $e(()=>i()!==void 0)()&&!r()},get children(){var y=Pd();return Y(k=>(k=`${100*(i()??0)/n()}%`)!=null?y.style.setProperty("left",k):y.style.removeProperty("left")),y}}),null),g(o,m(a,{label:"Next step (→)",icon:"chevron-right",get target(){return t.cursor()+1},get disabled(){return t.cursor()===n()}}),u),g(o,m(a,{label:"Last step",icon:"debug-continue",get target(){return n()},get disabled(){return t.cursor()===n()}}),u),g(u,()=>t.cursor(),c),g(u,n,null),g(f,m(Q,{get when(){return t.currentStep()},get fallback(){return _d()},children:y=>[(()=>{var k=Ed();return g(k,()=>pn(y())),k})(),m(se,{get each(){return y().lines.slice(0,1)},children:k=>(()=>{var O=zd();return O.$$click=()=>e.onOpenLine(k.file,k.line),g(O,()=>t.sourceText(k)),Y(()=>K(O,"title",`Open ${k.file}, line ${k.line}`)),O})()}),m(Q,{get when(){return y().lines.length>1},get children(){var k=Td(),O=k.firstChild,p=O.nextSibling;return p.nextSibling,g(k,()=>y().lines.length-1,p),g(k,()=>y().lines.length>2?"s":"",null),k}}),m(Q,{get when(){return y().lines.length===0},get children(){var k=Rd();return g(k,()=>y().instructions[0]),k}})]}),null),g(f,m(Q,{get when(){return i()!==void 0},get children(){var y=xd();return y.firstChild,g(y,(()=>{var k=$e(()=>!!r());return()=>k()?"nothing changes afterwards":`steps ${(i()??0)+1}–${n()} repeat forever`})(),null),y}}),null),Y(y=>{var k=n(),O=n()===0,p=`Step ${t.cursor()} of ${n()}`;return k!==y.e&&K(d,"max",y.e=k),O!==y.t&&(d.disabled=y.t=O),p!==y.a&&K(d,"aria-valuetext",y.a=p),y},{e:void 0,t:void 0,a:void 0}),Y(()=>d.value=t.cursor()),l})()}be(["click","input"]);var Ld=S("<p>"),Qd=S("<div class=results-empty><i></i><h4>"),Dd=S('<div class=welcome-suggestion><h4>Can this program lose an increment?</h4><p>It works in most executions, but not in all of them. Check it to see the steps that lead to the problem.</p><button type=button class="vscode-button primary"><i class="codicon codicon-workspace-trusted"></i>Check this program'),Fd=S("<div class=results-welcome>"),Id=S("<kbd>"),Nd=S("<button type=button class=welcome-action><i></i><span><strong></strong><span class=welcome-description>"),Md=S('<div class=tab role=tablist aria-label="Views of the execution">'),Ud=S("<div class=results-views><div class=tab-content>"),jd=S("<div class=execution-content>"),qd=S("<button type=button role=tab class=tab_button><i></i><span>");const Xd=Yn(()=>De(()=>import("./Graph-CCZHZ7Pg.js"),__vite__mapDeps([9,10,11,1]))),Gd=Yn(()=>De(()=>import("./MessageGraph-BCqgDPyz.js"),__vite__mapDeps([12,10,11,1]))),Ii={step:{label:"Next step",icon:"debug-step-over"},console:{label:"Console",icon:"terminal"},execution:{label:"Execution",icon:"list-ordered"},messages:{label:"Messages",icon:"send"},states:{label:"States",icon:"type-hierarchy-sub"}},Vd=[{action:"run",label:"Run",icon:"play",description:"Execute the program once, in a random order."},{action:"check",label:"Check",icon:"workspace-trusted",description:"Try every possible order, to find deadlocks and violated properties."},{action:"step",label:"Step",icon:"debug-step-over",description:"Choose yourself which process executes next."}],Wd=e=>e instanceof HTMLElement&&(["INPUT","TEXTAREA","SELECT"].includes(e.tagName)||e.isContentEditable);function Ni(e){return(()=>{var t=Qd(),n=t.firstChild,i=n.nextSibling;return g(i,()=>e.title),g(t,m(Q,{get when(){return e.children},get children(){var r=Ld();return g(r,()=>e.children),r}}),null),Y(()=>ue(n,`codicon codicon-${e.icon}`)),t})()}function Bd(e){const t=e.exec,n=()=>t.hasTrace()?[...t.mode()==="step"?["step"]:[],"console","execution","messages","states"]:t.checked()?["states"]:[],i=ee(()=>Hs(t.graphNodes(),t.checked()?.path??[]));Ot(()=>{const o=s=>{s.key!=="ArrowLeft"&&s.key!=="ArrowRight"||s.ctrlKey||s.metaKey||s.altKey||s.shiftKey||s.defaultPrevented||Wd(s.target)||s.target?.closest?.("[role=separator]")||t.hasTrace()&&(s.preventDefault(),t.selectStep(t.cursor()+(s.key==="ArrowRight"?1:-1)))};window.addEventListener("keydown",o),Se(()=>window.removeEventListener("keydown",o))});const r=()=>m(Bs,{get inspected(){return t.inspected()},onOpenLine:o=>e.onOpenLine(o.file,o.line)}),a=()=>m(Q,{get when(){return t.checked()},get fallback(){return m(r,{})},children:o=>m(Te,{get orientation(){return e.layout==="right"?"vertical":"horizontal"},class:"states-layout",get children(){return[m(Te.Panel,{initialSize:.4,minSize:.15,class:"states-pane",get children(){return m(r,{})}}),m(Te.Handle,{class:"Resizable-handle","aria-label":"Resize the state inspector"}),m(Te.Panel,{initialSize:.6,minSize:.15,class:"states-pane",get children(){return m(Xd,{get graph(){return i()},get stateCount(){return o().state_count},get theme(){return e.theme},get selected(){return t.selectedState()},get onSelect(){return t.selectState},onExpand:s=>t.showStates(t.hiddenSuccessors(s)),onEdgeSelect:s=>e.onEdgeLines(s?.lines.length?s.lines:null)})}})]}})}),l=()=>(()=>{var o=Fd();return g(o,m(Q,{get when(){return e.suggestCheck},get children(){var s=Dd(),d=s.firstChild,u=d.nextSibling,c=u.nextSibling;return c.$$click=()=>e.onExecute("check"),s}}),null),g(o,m(se,{each:Vd,children:({action:s,label:d,icon:u,description:c})=>(()=>{var f=Nd(),y=f.firstChild,k=y.nextSibling,O=k.firstChild,p=O.nextSibling;return f.$$click=()=>e.onExecute(s),ue(y,`codicon codicon-${u}`),g(O,d),g(k,m(Q,{get when(){return e.shortcuts[s]},get children(){var $=Id();return g($,()=>e.shortcuts[s]),$}}),p),g(p,c),Y(()=>f.disabled=!e.canExecute),f})()}),null),o})();return(()=>{var o=jd();return g(o,m(Sd,{exec:t,get onOpenLine(){return e.onOpenLine},onRepeat:()=>{const s=t.mode();s&&e.onExecute(s)}}),null),g(o,m(Q,{get when(){return $e(()=>!t.busy())()&&t.mode()===null},get children(){return m(l,{})}}),null),g(o,m(Q,{get when(){return n().length>0},get children(){var s=Ud(),d=s.firstChild;return g(s,m(Q,{get when(){return t.hasTrace()},get children(){return m(Ad,{exec:t,get onOpenLine(){return e.onOpenLine}})}}),d),g(s,m(Q,{get when(){return n().length>1},get children(){var u=Md();return g(u,m(se,{get each(){return n()},children:c=>(()=>{var f=qd(),y=f.firstChild,k=y.nextSibling;return f.$$click=()=>t.setActiveTab(c),g(k,()=>Ii[c].label),Y(O=>{var p=t.activeTab()===c,$=t.activeTab()===c,b=`codicon codicon-${Ii[c].icon}`;return p!==O.e&&K(f,"aria-selected",O.e=p),$!==O.t&&f.classList.toggle("active",O.t=$),b!==O.a&&ue(y,O.a=b),O},{e:void 0,t:void 0,a:void 0}),f})()})),u}}),d),g(d,m(cr,{get children(){return[m(Re,{get when(){return t.activeTab()==="step"},get children(){return m(rc,{exec:t,get onPreviewLines(){return e.onPreviewLines}})}}),m(Re,{get when(){return t.activeTab()==="execution"},get children(){return m(Gc,{exec:t})}}),m(Re,{get when(){return t.activeTab()==="messages"},get children(){return m(Q,{get when(){return t.messages().length>0},get fallback(){return m(Ni,{icon:"send",title:"No messages",children:"The messages exchanged through channels are drawn here."})},get children(){return m(Gd,{get events(){return t.messages()},get processNames(){return t.processNames()},get cursor(){return t.cursor()},get onSelectStep(){return t.selectStep},get theme(){return e.theme}})}})}}),m(Re,{get when(){return t.activeTab()==="states"},get children(){return m(a,{})}}),m(Re,{get when(){return t.activeTab()==="console"},get children(){return m(Q,{get when(){return t.steps().some(u=>u.output.length>0)},get fallback(){return m(Ni,{icon:"terminal",title:"No output",children:"The program did not print anything."})},get children(){return m(Bc,{exec:t})}})}})]}})),s}}),null),Y(()=>o.classList.toggle("wide",e.layout==="bottom")),o})()}be(["click"]);var Jt=S("<div class=file-entry-error>"),Yd=S('<div class=file-entry-input-wrapper><div class=file-entry-rename-input><i class="codicon codicon-folder"></i><input class=rename-input type=text>'),Ir=S("<div class=file-entry-input-wrapper><div class=file-entry-input><i></i><input type=text>"),Hd=S("<div class=directory-children>"),Zd=S('<div class=context-menu role=menu><button type=button><i class="codicon codicon-copy"></i>Copy</button><button type=button><i class="codicon codicon-clippy"></i>Paste</button><div class=context-menu-separator></div><button type=button><i class="codicon codicon-edit"></i>Rename</button><button type=button><i class="codicon codicon-trash"></i>Delete'),Kd=S('<div class=directory role=group><div class=directory-header role=treeitem tabindex=0><i></i><i class="codicon codicon-folder">'),Mi=S("<span>"),Jd=S('<div class=file-entry-input-wrapper><div class=file-entry-rename-input><i class="codicon codicon-file"></i><input class=rename-input type=text>'),eu=S('<div class=context-menu role=menu><button type=button><i class="codicon codicon-copy"></i>Copy</button><button type=button><i class="codicon codicon-clippy"></i>Paste</button><div class=context-menu-separator></div><button type=button><i class="codicon codicon-edit"></i>Rename</button><button type=button class=context-menu-delete-btn><i class="codicon codicon-trash"></i>Delete'),tu=S("<div class=file role=treeitem tabindex=0>"),nu=S('<i class="codicon codicon-file">'),iu=S('<section class=file-explorer aria-label="File explorer"><div class=file-explorer-header><h3>Explorer</h3><div class=file-explorer-actions><button type=button class=header-action-btn><i class="codicon codicon-new-file"></i></button><button type=button class=header-action-btn><i class="codicon codicon-new-folder"></i></button><button type=button class=header-action-btn title="Download all files as .zip"><i class="codicon codicon-desktop-download"></i></button></div></div><div class=file-explorer-content role=tree aria-multiselectable=true tabindex=-1>');const Nr=e=>{const t=e.path?`${e.path}/${e.entry.name}`:e.entry.name,[n,i]=F(!1),[r,a]=F(!1),[l,o]=F({x:0,y:0}),[s,d]=F(null),u=()=>e.isContextMenuOpenFor===t,c=h=>{e.setContextMenuOpenFor(h?t:null)},f=()=>e.currentlyRenaming===t;ge(()=>{!f()&&s()&&d(null)});const y=()=>e.selectedFiles.includes(t),k=h=>h==="deps"||h.startsWith("deps/"),O=h=>{if(h.metaKey||h.ctrlKey){const v=y()?e.selectedFiles.filter(x=>x!==t):[...e.selectedFiles,t];e.onSelectionChange(v),y()||e.onFileSelect(t)}else if(h.shiftKey&&e.selectedFiles.length>0){const v=e.selectedFiles[e.selectedFiles.length-1],x=te(v,t);e.onSelectionChange(x),e.onFileSelect(t)}else e.onSelectionChange([t]),e.onFileSelect(t)},p=h=>{h.preventDefault(),h.stopPropagation(),!k(t)&&(y()||e.onSelectionChange([t]),o({x:h.clientX,y:h.clientY}),c(!0))},$=()=>{c(!1),e.onCopy(e.selectedFiles)},b=()=>{c(!1);const h=e.entry.type==="directory"?t:e.path;e.onPaste(h)},w=()=>{c(!1),e.startRename(t)},P=()=>{c(!1),e.selectedFiles.length>1?e.showDeleteConfirmDialog(e.selectedFiles):e.showDeleteConfirmDialog([t])},E=h=>{if(h=h.trim(),h&&h!==e.entry.name){const v=t.split("/");v.pop();const x=v.join("/");if(e.checkNameConflict&&e.checkNameConflict(x,h)){d("A file or folder with this name already exists.");return}d(null),e.onRenameEntry(t,h)}e.startRename("")},j=()=>{e.startRename(""),d(null)};ge(()=>{const h=v=>{v.target.closest(".context-menu")||c(!1)};u()&&(document.addEventListener("click",h,{capture:!0}),Se(()=>document.removeEventListener("click",h,{capture:!0})))});const te=(h,v)=>{const x=G(),T=x.indexOf(h),C=x.indexOf(v);if(T===-1||C===-1)return[v];const R=Math.min(T,C),q=Math.max(T,C);return x.slice(R,q+1)},G=()=>e.allVisibleFiles,N=h=>{if(k(t)){h.preventDefault();return}if(h.dataTransfer.effectAllowed="move",a(!0),y()&&e.selectedFiles.length>1){const v=e.selectedFiles;if(v.some(x=>k(x))){h.preventDefault();return}h.dataTransfer.setData("text/plain",JSON.stringify(v))}else h.dataTransfer.setData("text/plain",JSON.stringify([t])),e.onSelectionChange([t]);h.stopPropagation()},M=()=>{a(!1)},I=h=>{if(h.preventDefault(),h.stopPropagation(),k(t)){h.dataTransfer.dropEffect="none";return}h.dataTransfer?.files.length?h.dataTransfer.dropEffect="copy":h.dataTransfer.dropEffect="move",i(!0)},D=h=>{const v=h.currentTarget.getBoundingClientRect(),x=h.clientX>=v.left&&h.clientX<=v.right,T=h.clientY>=v.top&&h.clientY<=v.bottom;(!x||!T)&&i(!1)},U=h=>{if(h.preventDefault(),h.stopPropagation(),i(!1),console.log("Drop event on:",t,"with data:",h.dataTransfer?.getData("text/plain")),k(t))return;if(h.dataTransfer?.files.length){e.entry.type==="directory"&&e.onFileUpload(Array.from(h.dataTransfer.files),t);return}const v=h.dataTransfer.getData("text/plain");if(v&&e.entry.type==="directory")try{const x=JSON.parse(v);console.log("Moving paths:",x,"to:",t);for(const T of x){if(T.split("/").slice(0,-1).join("/")===t){console.log("Skipping move - already in destination:",T);continue}const R=T.split("/").pop();if(e.checkNameConflict&&e.checkNameConflict(t,R)){e.showConfirmDialog&&e.showConfirmDialog(x,t,R);return}}x.forEach(T=>{T.split("/").slice(0,-1).join("/")!==t&&e.onMoveEntry(T,t)})}catch{if(console.log("Fallback: moving single item:",v,"to:",t),v.split("/").slice(0,-1).join("/")===t){console.log("Skipping move - already in destination:",v);return}const C=v.split("/").pop();if(e.checkNameConflict&&e.checkNameConflict(t,C)){e.showConfirmDialog&&e.showConfirmDialog([v],t,C);return}e.onMoveEntry(v,t)}};if(e.entry.type==="directory"){const[h,v]=F(!0);ge(()=>{e.creating&&e.creating.parentPath===t&&v(!0)});const x=C=>[...C].sort((R,q)=>R.type!==q.type?R.type==="directory"?-1:1:R.name.toLowerCase().localeCompare(q.name.toLowerCase())),T=C=>{v(!h()),O(C)};return(()=>{var C=Kd(),R=C.firstChild,q=R.firstChild;return q.nextSibling,C.addEventListener("drop",U),C.addEventListener("dragleave",D),C.addEventListener("dragover",I),R.addEventListener("dragend",M),R.addEventListener("dragstart",N),R.$$contextmenu=p,R.$$keydown=_=>{_.target===_.currentTarget&&(_.key==="Enter"||_.key===" "?(_.preventDefault(),T(_)):_.key==="ArrowRight"&&!h()?(_.preventDefault(),v(!0)):_.key==="ArrowLeft"&&h()&&(_.preventDefault(),v(!1)))},R.$$click=T,g(R,m(Q,{get when(){return f()},get fallback(){return(()=>{var _=Mi();return g(_,()=>e.entry.name),_})()},get children(){var _=Yd(),z=_.firstChild,H=z.firstChild,W=H.nextSibling;return Fe(V=>{V&&setTimeout(()=>{V.focus(),V.select()},10)},W),W.addEventListener("blur",V=>E(V.currentTarget.value)),W.$$keydown=V=>{V.key==="Enter"?(V.preventDefault(),E(V.currentTarget.value)):V.key==="Escape"&&(V.preventDefault(),j())},g(_,m(Q,{get when(){return s()},get children(){var V=Jt();return g(V,s),V}}),null),Y(()=>W.value=e.entry.name),_}}),null),g(C,m(Q,{get when(){return h()},get children(){var _=Hd();return g(_,m(se,{get each(){return x(e.entry.children||[])},children:z=>m(Nr,{entry:z,path:t,get onFileSelect(){return e.onFileSelect},get getFilePath(){return e.getFilePath},get activeFile(){return e.activeFile},get onMoveEntry(){return e.onMoveEntry},get onRenameEntry(){return e.onRenameEntry},get onDeleteEntry(){return e.onDeleteEntry},get onCopy(){return e.onCopy},get onPaste(){return e.onPaste},get isPasteEnabled(){return e.isPasteEnabled},get selectedFiles(){return e.selectedFiles},get onSelectionChange(){return e.onSelectionChange},get onFileUpload(){return e.onFileUpload},get checkNameConflict(){return e.checkNameConflict},get showConfirmDialog(){return e.showConfirmDialog},get showDeleteConfirmDialog(){return e.showDeleteConfirmDialog},get allVisibleFiles(){return e.allVisibleFiles},get creating(){return e.creating},get onCreateCommit(){return e.onCreateCommit},get onCreateCancel(){return e.onCreateCancel},get creationError(){return e.creationError},get setCreationError(){return e.setCreationError},get createCommitInProgress(){return e.createCommitInProgress},get currentlyRenaming(){return e.currentlyRenaming},get startRename(){return e.startRename},get isContextMenuOpenFor(){return e.isContextMenuOpenFor},get setContextMenuOpenFor(){return e.setContextMenuOpenFor}})}),null),g(_,m(Q,{get when(){return e.creating&&e.creating.parentPath===t},get children(){var z=Ir(),H=z.firstChild,W=H.firstChild,V=W.nextSibling;return V.$$input=()=>{e.setCreationError&&e.setCreationError(null)},V.addEventListener("blur",Z=>{if(!e.createCommitInProgress||!e.createCommitInProgress()){const ne=Z.currentTarget.value.trim();e.onCreateCommit(ne)}}),V.$$keydown=Z=>{if(Z.key==="Enter"){Z.preventDefault();const ne=Z.currentTarget.value.trim();e.onCreateCommit(ne)}else Z.key==="Escape"&&(Z.preventDefault(),e.onCreateCancel())},Fe(Z=>{Z&&e.creating&&e.creating.parentPath===t&&setTimeout(()=>Z.focus(),10)},V),g(z,m(Q,{get when(){return e.creationError},get children(){var Z=Jt();return g(Z,()=>e.creationError),Z}}),null),Y(()=>ue(W,`codicon codicon-${e.creating.type==="file"?"file":"folder"}`)),z}}),null),_}}),null),g(C,m(Q,{get when(){return u()},get children(){var _=Zd(),z=_.firstChild,H=z.nextSibling,W=H.nextSibling,V=W.nextSibling,Z=V.nextSibling;return _.$$keydown=ne=>{ne.stopPropagation(),ne.key==="Escape"&&c(!1)},_.$$click=ne=>ne.stopPropagation(),_.style.setProperty("position","fixed"),_.style.setProperty("z-index","1000"),z.$$click=$,H.$$click=b,V.$$click=w,Z.$$click=P,Y(ne=>{var ve=`${l().y}px`,ae=`${l().x}px`,pe=!e.isPasteEnabled;return ve!==ne.e&&((ne.e=ve)!=null?_.style.setProperty("top",ve):_.style.removeProperty("top")),ae!==ne.t&&((ne.t=ae)!=null?_.style.setProperty("left",ae):_.style.removeProperty("left")),pe!==ne.a&&(H.disabled=ne.a=pe),ne},{e:void 0,t:void 0,a:void 0}),_}}),null),Y(_=>{var z=!!n(),H=!!r(),W=!!(y()&&!f()),V=h(),Z=y(),ne=!!k(t),ve=!k(t),ae=`codicon codicon-chevron-${h()?"down":"right"}`;return z!==_.e&&C.classList.toggle("drag-over",_.e=z),H!==_.t&&C.classList.toggle("dragging",_.t=H),W!==_.a&&C.classList.toggle("selected",_.a=W),V!==_.o&&K(R,"aria-expanded",_.o=V),Z!==_.i&&K(R,"aria-selected",_.i=Z),ne!==_.n&&R.classList.toggle("read-only",_.n=ne),ve!==_.s&&K(R,"draggable",_.s=ve),ae!==_.h&&ue(q,_.h=ae),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),C})()}return(()=>{var h=tu();return h.$$keydown=v=>{v.target===v.currentTarget&&(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),O(v))},h.$$click=O,h.$$contextmenu=p,h.addEventListener("dragend",M),h.addEventListener("dragstart",N),g(h,m(Q,{get when(){return f()},get fallback(){return[nu(),(()=>{var v=Mi();return g(v,()=>e.entry.name),v})()]},get children(){var v=Jd(),x=v.firstChild,T=x.firstChild,C=T.nextSibling;return Fe(R=>{R&&setTimeout(()=>{R.focus(),R.select()},10)},C),C.addEventListener("blur",R=>E(R.currentTarget.value)),C.$$keydown=R=>{R.key==="Enter"?(R.preventDefault(),E(R.currentTarget.value)):R.key==="Escape"&&(R.preventDefault(),j())},g(v,m(Q,{get when(){return s()},get children(){var R=Jt();return g(R,s),R}}),null),Y(()=>C.value=e.entry.name),v}}),null),g(h,m(Q,{get when(){return u()},get children(){var v=eu(),x=v.firstChild,T=x.nextSibling,C=T.nextSibling,R=C.nextSibling,q=R.nextSibling;return v.$$keydown=_=>{_.stopPropagation(),_.key==="Escape"&&c(!1)},v.$$click=_=>_.stopPropagation(),v.style.setProperty("position","fixed"),v.style.setProperty("z-index","1000"),x.$$click=$,T.$$click=b,R.$$click=w,q.$$click=P,Y(_=>{var z=`${l().y}px`,H=`${l().x}px`,W=!e.isPasteEnabled;return z!==_.e&&((_.e=z)!=null?v.style.setProperty("top",z):v.style.removeProperty("top")),H!==_.t&&((_.t=H)!=null?v.style.setProperty("left",H):v.style.removeProperty("left")),W!==_.a&&(T.disabled=_.a=W),_},{e:void 0,t:void 0,a:void 0}),v}}),null),Y(v=>{var x=y(),T=!k(t),C=e.activeFile!==null&&e.getFilePath(e.activeFile)===t,R=!!(y()&&!f()),q=!!r(),_=!!k(t),z=!!u();return x!==v.e&&K(h,"aria-selected",v.e=x),T!==v.t&&K(h,"draggable",v.t=T),C!==v.a&&h.classList.toggle("active",v.a=C),R!==v.o&&h.classList.toggle("selected",v.o=R),q!==v.i&&h.classList.toggle("dragging",v.i=q),_!==v.n&&h.classList.toggle("read-only",v.n=_),z!==v.s&&h.classList.toggle("has-context-menu",v.s=z),v},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),h})()},ru=e=>{const[t,n]=F(null),i=()=>e.globalFileCreation!==void 0?e.globalFileCreation:t(),r=e.setGlobalFileCreation||n,[a,l]=F(!1),[o,s]=F(null),[d,u]=F(null),[c,f]=F(null),y=()=>{r(null),f(null),e.setCreationError&&e.setCreationError(null)},k=h=>{h===""?f(null):(y(),f(h))},O=(h,v)=>{y(),r({type:h,parentPath:v})},p=h=>h==="deps"||h.startsWith("deps/"),$=h=>{const v=h.filter(x=>!p(x));v.length>0&&s(v)},b=h=>{const v=o();if(v)for(const x of v){const T=x.split("/").pop();let C=T,R=1;const q=T.split("."),z=q.length>1&&q[q.length-1].length>0?`.${q.pop()}`:"",H=q.join(".");if(e.checkNameConflict)for(;e.checkNameConflict(h,C);)C=`${H} (${R})${z}`,R++;e.onCopyEntry(x,h,C)}},w=h=>[...h].sort((v,x)=>v.type!==x.type?v.type==="directory"?-1:1:v.name.toLowerCase().localeCompare(x.name.toLowerCase())),P=()=>{const h=[],v=(x,T="")=>{const C=w(x);for(const R of C){const q=T?`${T}/${R.name}`:R.name;h.push(q),R.type==="directory"&&R.children&&v(R.children,q)}};return v(e.files),h};ge(()=>{const h=v=>{if(v.key==="Escape"){const q=v.target;if(q.tagName==="INPUT"||q.tagName==="TEXTAREA"||q.isContentEditable)return;let _=q;for(;_&&_!==document.body;){if(_.classList.contains("cm-editor")||_.classList.contains("cm-content")||_.classList.contains("cm-scroller")||_.closest(".cm-editor"))return;_=_.parentElement}i()||c()?y():e.onSelectionChange([]);return}if(i()||c())return;const x=v.target,T=x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable;let C=!1,R=x;for(;R&&R!==document.body;){if(R.classList.contains("cm-editor")||R.classList.contains("cm-content")||R.classList.contains("cm-scroller")||R.closest(".cm-editor")){C=!0;break}R=R.parentElement}if(!(T||C)){if((v.metaKey||v.ctrlKey)&&v.key==="a"){v.preventDefault();const q=P();e.onSelectionChange(q)}if((v.metaKey||v.ctrlKey)&&v.key==="c"&&(v.preventDefault(),e.selectedFiles.length>0&&$(e.selectedFiles)),(v.metaKey||v.ctrlKey)&&v.key==="v"&&(v.preventDefault(),o())){let q="";if(e.selectedFiles.length===1){const _=e.selectedFiles[0],z=N(e.files,_);if(z)if(z.type==="directory")q=_;else{const H=_.split("/");H.length>1&&(H.pop(),q=H.join("/"))}}b(q)}}};return document.addEventListener("keydown",h),()=>{document.removeEventListener("keydown",h)}});const E=h=>{const v=h==="file"?"New File":"New Folder";if(e.selectedFiles.length===1){const x=e.selectedFiles[0],T=N(e.files,x);if(T&&T.type==="directory")return`${v} in ${x}`;if(T&&T.type==="file"){const C=x.split("/");if(C.length>1){C.pop();const R=C.join("/");return`${v} in ${R}`}else return`${v} in root (same level as ${T.name})`}}return`${v} in root`},[j,te]=F(!1),G=h=>{if(!(!i()||j()))if(h=h.trim(),h){const v=i().parentPath,x=i().type;te(!0),x==="file"?e.onNewFile(h,v):e.onNewFolder(h,v),setTimeout(()=>{e.creationError||y(),te(!1)},50)}else y()},N=(h,v)=>{for(const x of h){if(x.name===v&&x.type==="file"||x.name===v&&x.type==="directory")return x;if(x.type==="directory"&&x.children){const T=v.split("/");if(T[0]===x.name&&T.length>1){const C=T.slice(1).join("/"),R=N(x.children,C);if(R)return R}}}return null},M=()=>{y(),te(!1)},I=h=>{h.preventDefault(),h.stopPropagation(),h.dataTransfer?.files.length?h.dataTransfer.dropEffect="copy":h.dataTransfer.dropEffect="move",l(!0)},D=()=>{l(!1)},U=h=>{if(h.preventDefault(),l(!1),console.log("Drop event on root explorer with data:",h.dataTransfer?.getData("text/plain")),h.dataTransfer?.files.length){e.onFileUpload(Array.from(h.dataTransfer.files),"");return}const v=h.dataTransfer.getData("text/plain");if(v)try{const x=JSON.parse(v);console.log("Moving paths to root:",x);for(const T of x){if(!T.includes("/")){console.log("Skipping move - already at root:",T);continue}const C=T.split("/").pop();if(e.checkNameConflict&&e.checkNameConflict("",C)){e.showConfirmDialog&&e.showConfirmDialog(x,"",C);return}}x.forEach(T=>{T.includes("/")&&e.onMoveEntry(T,"")})}catch{if(console.log("Fallback: moving single item to root:",v),!v.includes("/")){console.log("Skipping move - already at root:",v);return}const T=v.split("/").pop();if(e.checkNameConflict&&e.checkNameConflict("",T)){e.showConfirmDialog&&e.showConfirmDialog([v],"",T);return}e.onMoveEntry(v,"")}};return(()=>{var h=iu(),v=h.firstChild,x=v.firstChild,T=x.nextSibling,C=T.firstChild,R=C.nextSibling,q=R.nextSibling,_=v.nextSibling;return h.addEventListener("drop",U),h.addEventListener("dragleave",D),h.addEventListener("dragover",I),C.$$click=()=>{let z="";if(e.selectedFiles.length===1){const H=e.selectedFiles[0],W=N(e.files,H);if(W&&W.type==="directory")z=H;else if(W&&W.type==="file"){const V=H.split("/");V.length>1&&(V.pop(),z=V.join("/"))}}O("file",z)},R.$$click=()=>{let z="";if(e.selectedFiles.length===1){const H=e.selectedFiles[0],W=N(e.files,H);if(W&&W.type==="directory")z=H;else if(W&&W.type==="file"){const V=H.split("/");V.length>1&&(V.pop(),z=V.join("/"))}}O("folder",z)},q.$$click=async()=>{const z=await De(()=>import("./jszip.min-BiHF8TMC.js").then(ae=>ae.j),[]),H=z.default||z,W=new H,V=localStorage.getItem("althread-file-system");let Z=V?JSON.parse(V):[];const ne=ae=>ae.map(pe=>({...pe,id:pe.id||(window.crypto?crypto.randomUUID():Math.random().toString(36).slice(2)),children:pe.children?ne(pe.children):void 0}));Z=ne(Z);const ve=(ae,pe="")=>{for(const fe of ae){const Oe=pe?`${pe}/${fe.name}`:fe.name;if(fe.type==="file"){const Ie=localStorage.getItem("althread-file-content-"+Oe)||"";W.file(Oe,Ie)}else fe.type==="directory"&&fe.children&&ve(fe.children,Oe)}};ve(Z),W.generateAsync({type:"blob"}).then(ae=>{const pe=URL.createObjectURL(ae),fe=document.createElement("a");fe.href=pe,fe.download="althread-files.zip",document.body.appendChild(fe),fe.click(),setTimeout(()=>{document.body.removeChild(fe),URL.revokeObjectURL(pe)},100)})},_.$$click=z=>{z.target===z.currentTarget&&e.onSelectionChange([])},_.$$keydown=z=>{z.key==="Escape"&&e.onSelectionChange([])},g(_,m(se,{get each(){return w(e.files)},children:z=>m(Nr,{entry:z,path:"",get onFileSelect(){return e.onFileSelect},get activeFile(){return e.activeFile},get getFilePath(){return e.getFilePath},get onMoveEntry(){return e.onMoveEntry},get onRenameEntry(){return e.onRenameEntry},get onDeleteEntry(){return e.onDeleteEntry},onCopy:$,onPaste:b,get isPasteEnabled(){return!!o()},get selectedFiles(){return e.selectedFiles},get onSelectionChange(){return e.onSelectionChange},get onFileUpload(){return e.onFileUpload},get checkNameConflict(){return e.checkNameConflict||(()=>!1)},get showConfirmDialog(){return e.showConfirmDialog||(()=>{})},get showDeleteConfirmDialog(){return e.showDeleteConfirmDialog||(()=>{})},get allVisibleFiles(){return P()},get creating(){return i()},onCreateCommit:G,onCreateCancel:M,get creationError(){return e.creationError||null},get setCreationError(){return e.setCreationError},createCommitInProgress:j,get currentlyRenaming(){return c()},startRename:k,get isContextMenuOpenFor(){return d()},setContextMenuOpenFor:u})}),null),g(_,m(Q,{get when(){return $e(()=>!!i())()&&i().parentPath===""},get children(){var z=Ir(),H=z.firstChild,W=H.firstChild,V=W.nextSibling;return V.$$input=()=>e.setCreationError&&e.setCreationError(null),V.addEventListener("blur",Z=>{if(!j()){const ne=Z.currentTarget.value.trim();G(ne)}}),V.$$keydown=Z=>{if(Z.key==="Enter"){Z.preventDefault();const ne=Z.currentTarget.value.trim();G(ne)}else Z.key==="Escape"&&(Z.preventDefault(),M())},Fe(Z=>{Z&&i()&&i().parentPath===""&&setTimeout(()=>Z.focus(),10)},V),g(z,m(Q,{get when(){return e.creationError},get children(){var Z=Jt();return g(Z,()=>e.creationError),Z}}),null),Y(()=>ue(W,`codicon codicon-${i().type==="file"?"file":"folder"}`)),z}}),null),Y(z=>{var H=!!a(),W=E("file"),V=!!i()||!!c(),Z=E("folder"),ne=!!i()||!!c();return H!==z.e&&h.classList.toggle("drag-over",z.e=H),W!==z.t&&K(C,"title",z.t=W),V!==z.a&&(C.disabled=z.a=V),Z!==z.o&&K(R,"title",z.o=Z),ne!==z.i&&(R.disabled=z.i=ne),z},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),h})()};be(["click","keydown","contextmenu","input"]);var au=S('<button type=button class=search-clear><i class="codicon codicon-close">'),lu=S('<div class=search-empty><i class="codicon codicon-search"></i><p>'),ou=S('<div class=search-empty><i class="codicon codicon-search"></i><p>Start typing to search files...'),su=S('<div class=search-no-results><i class="codicon codicon-search-stop"></i><p></p><button type=button class=search-clear-btn>Clear search'),cu=S('<div class=search-view><div class=search-view-header><h3>Search</h3></div><div class=search-view-content><div class=search-input-container><div class=search-input-wrapper><i class="codicon codicon-search search-icon"></i><input type=text class=search-input></div></div><div class=search-results>'),du=S("<i>"),uu=S("<div class=search-result-subtitle>"),fu=S("<div class=search-result-description>"),hu=S("<button type=button class=search-result-item><div class=search-result-content><div class=search-result-title>");function Mr(e){const[t,n]=F(""),i=()=>e.searchFields||["title","subtitle","description","content","path"],r=(d,u)=>{const c=d.description||"",f=d.content||"",y=u.trim().toLowerCase();if(!y||!f)return c;const k=f.split(`
`).find(p=>p.toLowerCase().includes(y));if(!k)return c;let O=k.trim();if(O.length>100){const p=O.toLowerCase().indexOf(y),$=Math.max(0,p-30),b=Math.min(O.length,$+100);O=`${$>0?"…":""}${O.substring($,b)}${b<O.length?"…":""}`}return c?`${c}
${O}`:O},a=d=>d.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),l=(d,u)=>{const c=u.trim(),f=c?d.toLowerCase().indexOf(c.toLowerCase()):-1;if(f===-1)return a(d);const y=d.substring(0,f),k=d.substring(f,f+c.length),O=d.substring(f+c.length);return`${a(y)}<span class="search-highlight">${a(k)}</span>${a(O)}`},o=ee(()=>{const d=t().toLowerCase().trim();return d?e.items.filter(u=>i().some(c=>{const f=u[c];return f?Array.isArray(f)?f.some(y=>y.toLowerCase().includes(d)):f.toLowerCase().includes(d):!1})):e.showAllByDefault!==!1?e.items:[]}),s=()=>{n("")};return(()=>{var d=cu(),u=d.firstChild,c=u.nextSibling,f=c.firstChild,y=f.firstChild,k=y.firstChild,O=k.nextSibling,p=f.nextSibling;return O.$$keydown=$=>{$.key==="Escape"&&(s(),$.preventDefault())},O.$$input=$=>n($.currentTarget.value),g(y,m(Q,{get when(){return t()},get children(){var $=au();return $.$$click=s,$}}),null),g(p,m(Q,{get when(){return e.items.length===0},get children(){var $=lu(),b=$.firstChild,w=b.nextSibling;return g(w,()=>e.emptyMessage||"No items available"),$}}),null),g(p,m(Q,{get when(){return e.items.length>0&&!t()&&e.showAllByDefault===!1},get children(){return ou()}}),null),g(p,m(Q,{get when(){return $e(()=>e.items.length>0&&o().length===0)()&&t()},get children(){var $=su(),b=$.firstChild,w=b.nextSibling,P=w.nextSibling;return g(w,()=>e.noResultsMessage||"No results found"),P.$$click=s,$}}),null),g(p,m(Q,{get when(){return o().length>0},get children(){return m(se,{get each(){return o()},children:$=>(()=>{var b=hu(),w=b.firstChild,P=w.firstChild;return Le(b,"click",$.onClick,!0),g(b,m(Q,{get when(){return $.icon},get children(){var E=du();return Y(()=>ue(E,`codicon codicon-${$.icon} search-result-icon`)),E}}),w),g(P,()=>$.title),g(w,m(Q,{get when(){return $.subtitle},get children(){var E=uu();return g(E,()=>$.subtitle==="Root"?"root":$.subtitle),E}}),null),g(w,m(Q,{get when(){return r($,t())},get children(){var E=fu();return Y(()=>E.innerHTML=l(r($,t()),t())),E}}),null),b})()})}}),null),Y(()=>K(O,"placeholder",e.placeholder||"Search...")),Y(()=>O.value=t()),d})()}be(["input","keydown","click"]);const gu=()=>{if(typeof navigator>"u")return!1;const e=navigator.userAgentData?.platform??navigator.platform??"";return/mac/i.test(e)||/mac/i.test(navigator.userAgent)},ai=gu(),li=ai?"Cmd":"Ctrl",mu=[{fileName:"coffee_machine.alt",title:"Coffee Machine",description:"Example program: Coffee Machine",tags:["example","shared","concurrency","programs","loops","conditionals","synchronization","math"],content:`shared {
    let Coin_inserted = false;
    let Coffee_ready = false;
    let State = 0; // 0: Idle, 1: Brewing, 2: Done
}

program Machine() {
    loop {
         // Wait for coin
         await Coin_inserted;
         
         // Consume coin
         Coin_inserted = false;
         
         // Start brewing
         State = 1; 
         
         // Finish brewing
         State = 2; 
         Coffee_ready = true;
         
         // Wait for user to take coffee
         await !Coffee_ready;
         
         // Return to idle
         State = 0; 
    }
}

program User() {
    loop {
        // Action: Insert coin
        // We can only insert if machine is ready (optional constraint, but good for flow)
        // await state == 0; 
        Coin_inserted = true;
        
        // Action: Wait for coffee
        await Coffee_ready;
        
        // Action: Take coffee
        Coffee_ready = false;
    }
}

check {
    // Response property: If I put a coin, I eventually get coffee
    // Note: This relies on fairness (Machine must be scheduled)
    always ( if Coin_inserted { eventually Coffee_ready } );
}

check {
    // Safety: Coffee is never ready in Idle state
    always ( if (State == 0) { !Coffee_ready } );
}

main {
    run Machine();
    run User();
}`},{fileName:"concurrency.alt",title:"Concurrency",description:"Example program: Concurrency",tags:["example","shared","concurrency","atomic","channels","communication","programs","functions","loops","conditionals","synchronization","messaging"],content:`shared {
    let A = 1;
    let B = 0;
    let Start = false;
    let WorkersFinished = 0;  // Counts finished workers
}

fn process_message(value: int, flag: bool) -> void {
    print("Processing message: value=" + value + ", flag=" + flag);
    atomic {
        if flag {
            A = value;
        } else {
            B = value;
        }
        WorkersFinished = WorkersFinished + 1; 
    }
}

fn verify_state() -> bool {
    return (A == 125 && B == 125);
}

program Worker() {
    await Start;
    
    await receive in (x, y);
    
    process_message(x, y);
}

main {
    let worker1 = run Worker();
    let worker2 = run Worker();

    channel self.out (int, bool)> worker1.in;
    channel self.out2 (int, bool)> worker2.in;
    
    atomic { Start = true; }
    
    send out(125, true);
    send out2(125, false);

    // Waits for both workers to finish processing
    await WorkersFinished == 2;

    if verify_state() {
        print("Channel test successful!");
    } else {
        print("Channel test failed!");
    }
}

// Output:
// Processing message: value=125, flag=true
// Processing message: value=125, flag=false
// Channel test successful!
// or
// Processing message: value=125, flag=false
// Processing message: value=125, flag=true
// Channel test successful!`},{fileName:"fibo.alt",title:"Fibo",description:"Example program: Fibo",tags:["example","functions","loops","conditionals","recursion","fibonacci","math","algorithms"],content:`fn fibonacci_recursive(n: int, a: int, b: int) -> int {
  if n == 0 {
    return a;
  } else {
    return fibonacci_recursive(n - 1, b, a + b);
  }
}

fn fibonacci_iterative(n: int, a: int, b: int) -> int {
  for i in 1..n {
    let c = a + b;
    a = b;
    b = c;
  }
  return b;
}

main {
    let n = 10;
    let res = fibonacci_recursive(n, 0, 1);
    print("Fibonacci recursive of " + n + ": " + res);

    let res = fibonacci_iterative(n, 0, 1);
    print("Fibonacci iterative of " + n + ": " + res);
}

// Outputs:
// Fibonacci recursive of 10: 55
// Fibonacci iterative of 10: 55`},{fileName:"list-of-list.alt",title:"List-Of-List",description:"Example program: List-Of-List",tags:["example","shared","concurrency","loops"],content:`shared {
  let N = 8;
  let Global = 1..9;
  let Global2 = [1..3, 1..7, Global];
}

main {
  let s: list(list(int));
  for i in 0..Global2.at(2).at(6) {
    s.push(1..i+1);
  }

  for i in s {
    print(i);
    for j in i {
      print(j);
    }
  }

  let v = s.at(3);
  let v = v.at(1);
  print("=========");
  print(v);
}`},{fileName:"loop-sum.alt",title:"Loop-Sum",description:"Example program: Loop-Sum",tags:["example","shared","concurrency","programs","loops","conditionals"],content:`shared {
  let Sum = 0;
}

program A(my_id: int) {
  loop {
    @ Sum = Sum + 1;
    @ Sum = Sum - 1;
  }
}

check {
  always if Sum == 2 { eventually Sum == 1 };
}

main {
  let n = 2;
  let a:list(proc(A));
  for i in 0..n {
    let p = run A(i);
  }
}`},{fileName:"ltl-always-eventually-fail.alt",title:"Ltl-Always-Eventually-Fail",description:"Example program: Ltl-Always-Eventually-Fail",tags:["example","shared","concurrency","atomic","programs"],content:`shared {
    let Tick: int = 0;
}

program TickOnce() {
    atomic {
        Tick = Tick + 1;
    }
}

check {
    always eventually (Tick > 1);
}

main {
    run TickOnce();
}`},{fileName:"ltl-always-eventually.alt",title:"Ltl-Always-Eventually",description:"Example program: Ltl-Always-Eventually",tags:["example","shared","concurrency","atomic","programs"],content:`shared {
    let Tick: int = 0;
}

program InfiniteTicker() {
    atomic {
        Tick = Tick + 1;
    }
}

check {
    always eventually (Tick > 0);
}

main {
    run InfiniteTicker();
}`},{fileName:"ltl-boolean-workflow.alt",title:"Ltl-Boolean-Workflow",description:"Example program: Ltl-Boolean-Workflow",tags:["example","shared","concurrency","programs","ring"],content:`// Example 5: Boolean conditions
// Testing various boolean combinations

shared {
    let Ready: bool = false;
    let Started: bool = false;
    let Finished: bool = false;
}

program Workflow() {
    Ready = true;
    Started = true;
    Finished = true;
}

// All these formulas PASS with the workflow
check {
    eventually (Ready == true);
}

check {
    always (!(Ready == true) || eventually (Started == true));
}

check {
    eventually (Finished == true);
}

// This demonstrates ordering: Ready before Started before Finished
// In actual execution, they happen in sequence
// check {
//     always (!(Started == true) || (Ready == true))
// }

main {
    run Workflow();
}`},{fileName:"ltl-bounded-buffer.alt",title:"Ltl-Bounded-Buffer",description:"Example program: Ltl-Bounded-Buffer",tags:["example","shared","concurrency","programs","conditionals","math"],content:`// Example 7: Bounded buffer property
// Buffer should never overflow or underflow

shared {
    let BufferSize: int = 0;
    let MAX_SIZE: int = 10;
}

program Producer() {
    if (BufferSize < MAX_SIZE) {
        BufferSize = BufferSize + 1;
    }
}

program Consumer() {
    if (BufferSize > 0) {
        BufferSize = BufferSize - 1;
    }
}

// These formulas PASS: buffer stays within bounds
check {
    always (BufferSize >= 0);
}

check {
    always (BufferSize <= MAX_SIZE);
}

// Combined: buffer is always in valid range
check {
    always (BufferSize >= 0 && BufferSize <= MAX_SIZE);
}

main {
    run Producer();
    run Producer();
    run Consumer();
    run Producer();
}`},{fileName:"ltl-broadcast-fail.alt",title:"Ltl-Broadcast-Fail",description:"Example program: Ltl-Broadcast-Fail",tags:["example","channels","communication","programs","loops","synchronization","messaging"],content:`program sender() {
    send out.a.*(42);
}

program receiver() {
    await receive in(x) => {
        print("receive", x);
    };
}

main {
    let s = run sender();
    let r1 = run receiver();
    let r2 = run receiver();
    
    channel s.out.a.a (int)> r1.in;
    channel s.out.b.b (int)> r2.in;
}

check {
    for p in $.procs.receiver { eventually p.reaches(end) };
}`},{fileName:"ltl-broadcast-pass.alt",title:"Ltl-Broadcast-Pass",description:"Example program: Ltl-Broadcast-Pass",tags:["example","channels","communication","programs","loops","synchronization","messaging"],content:`program sender() {
    send out.*(42);
}

program receiver() {
    label L;
    await receive in(x);
    print("receive", x);
}

main {
    let s = run sender();
    let r1 = run receiver();
    let r2 = run receiver();
    
    channel s.out.a.a (int)> r1.in;
    channel s.out.b.b (int)> r2.in;
}

check {
    for p in $.procs.receiver { eventually p.reaches(end) };
}`},{fileName:"ltl-deadlock-freedom.alt",title:"Ltl-Deadlock-Freedom",description:"Example program: Ltl-Deadlock-Freedom",tags:["example","shared","concurrency","programs","conditionals","ring"],content:`// Example 10: Deadlock freedom
// System should eventually make progress

shared {
    let Lock1: bool = false;
    let Lock2: bool = false;
    let Progress: int = 0;
}

program UseResources() {
    // Acquire locks in consistent order (prevents deadlock)
    Lock1 = true;
    Lock2 = true;
    
    // Do work
    Progress = Progress + 1;
    
    // Release locks
    Lock2 = false;
    Lock1 = false;
}

// These formulas PASS: system makes progress
check {
    eventually (Progress > 0);
}

check {
    always (Progress >= 0);
}

// Locks are eventually released
check {
    always eventually (Lock1 == false && Lock2 == false);
}

// This would demonstrate deadlock if we had two processes
// with inconsistent lock ordering
// program DeadlockProne() {
//     Lock2 = true;
//     Lock1 = true;  // Opposite order!
//     progress = progress + 1;
//     lock1 = false;
//     lock2 = false;
// }

main {
    run UseResources();
}`},{fileName:"ltl-eventually-simple.alt",title:"Ltl-Eventually-Simple",description:"Example program: Ltl-Eventually-Simple",tags:["example","shared","concurrency","programs"],content:`// Example 3: Liveness property with eventually
// Property: Something good eventually happens

shared {
    let Flag: bool = false;
    let Counter: int = 0;
}

program EventuallySetsFlag() {
    Counter = Counter + 1;
    Counter = Counter + 1;
    Flag = true;
}

// This formula PASSES: Flag eventually becomes true

check {
    eventually (Flag == true);
}

// This formula also PASSES: Counter eventually exceeds 1
check {
    eventually (Counter > 1);
}

main {
    run EventuallySetsFlag();
}`},{fileName:"ltl-implication-fail.alt",title:"Ltl-Implication-Fail",description:"Example program: Ltl-Implication-Fail",tags:["example","shared","concurrency","programs","conditionals"],content:`shared {
    let Request: bool = false;
    let Granted: bool = false;
    let Completed: bool = false;
}

program RequestGrantComplete() {
        Request = true;
        Granted = true;
        Completed = true;
}
check {
    always (if Request { Granted });
}

main {
    run RequestGrantComplete();
}`},{fileName:"ltl-implications.alt",title:"Ltl-Implications",description:"Example program: Ltl-Implications",tags:["example","shared","concurrency","atomic","programs","loops","conditionals","synchronization"],content:`// Example 11: Complex conditions with implications
// If something happens, then something else must follow

shared {
    let Request: bool = false;
    let Granted: bool = false;
    let Completed: bool = false;
}

program RequestGrantComplete() {
    loop {
        await Request;

        Granted = true;

        Completed = true;

        await Completed == false; // commenting this line make the check fails
    }
}

program MakeRequest() {
    loop {
        // Make a request
        Request = true;

        await Completed;

        print("Request completed.");

        // Reset for next iteration
        atomic {
            Granted = false;
            Completed = false;
            Request = false;
        }
    }
}

// These formulas demonstrate implications
check {
    always (if Request { eventually Granted });
    
    always (if Granted { eventually Completed });
    
    eventually Request;
    
    always (if Completed { Granted });
}

main {
    run RequestGrantComplete();
    run MakeRequest();
}`},{fileName:"ltl-multiple-properties.alt",title:"Ltl-Multiple-Properties",description:"Example program: Ltl-Multiple-Properties",tags:["example","shared","concurrency","programs","math"],content:`// Example 12: Multiple properties on same system
// Demonstrates checking several properties at once

shared {
    let Value: int = 0;
    let PositiveCount: int = 0;
    let NegativeCount: int = 0;
}

program Modifier() {
    Value = Value + 5;
    PositiveCount = PositiveCount + 1;
    
    Value = Value - 3;
    
    Value = Value + 2;
    PositiveCount = PositiveCount + 1;
}

// Property 1: Value eventually positive
check {
    eventually (Value > 0);
}

// Property 2: Positive operations counted
check {
    eventually (PositiveCount > 0);
}

// Property 3: Final value is sum of operations
check {
    eventually (Value == 4);  // 5 - 3 + 2 = 4
}

// Property 4: Counters are non-negative
check {
    always (PositiveCount >= 0);
}

check {
    always (NegativeCount >= 0);
}

// Property 5: Value changes monotonically upward overall
// (This depends on specific execution)
// check {
//     always (Value >= 0)  // Would FAIL: value becomes -3 then 2
// }

main {
    run Modifier();
}`},{fileName:"ltl-mutual-exclusion.alt",title:"Ltl-Mutual-Exclusion",description:"Example program: Ltl-Mutual-Exclusion",tags:["example","shared","concurrency","programs"],content:`// Example 6: Mutual exclusion property
// Two processes should never be in critical section simultaneously

shared {
    let Cs1: bool = false;  // Process 1 in critical section
    let Cs2: bool = false;  // Process 2 in critical section
    let Turn: int = 1;
}

program Process1() {
    // Enter critical section
    Cs1 = true;
    
    // Critical section work
    Turn = 2;
    
    // Exit critical section
    Cs1 = false;
}

program Process2() {
    // Enter critical section
    Cs2 = true;
    
    // Critical section work
    Turn = 1;
    
    // Exit critical section
    Cs2 = false;
}

// This formula FAILS be
check {
    always (!(Cs1 == true && Cs2 == true));
}


main {
    run Process1();
    run Process2();
}`},{fileName:"ltl-resource-allocation.alt",title:"Ltl-Resource-Allocation",description:"Example program: Ltl-Resource-Allocation",tags:["example","shared","concurrency","programs","conditionals"],content:`// Example 9: Resource allocation
// Resource count should never exceed available resources

shared {
    let Allocated: int = 0;
    let MAX_RESOURCES: int = 5;
}

program Allocate() {
    if (Allocated < MAX_RESOURCES) {
        Allocated = Allocated + 1;
    }
}

program Release() {
    if (Allocated > 0) {
        Allocated = Allocated - 1;
    }
}

// These formulas PASS: resources managed correctly
check {
    always (Allocated >= 0);
}

check {
    always (Allocated <= MAX_RESOURCES);
}

// Resource usage stays bounded
check {
    always (Allocated >= 0 && Allocated <= MAX_RESOURCES);
}

// This would FAIL without the guard in Allocate
// If we had: Allocated = Allocated + 1; (without if)
// check {
//     always (Allocated <= MAX_RESOURCES)
// }

main {
    run Allocate();
    run Allocate();
    run Allocate();
    run Release();
    run Allocate();
}`},{fileName:"ltl-safety-simple.alt",title:"Ltl-Safety-Simple",description:"Example program: Ltl-Safety-Simple",tags:["example","shared","concurrency","programs"],content:`// Example 1: Simple safety property
// Property: x should always be non-negative

shared {
    let X: int = 0;
}

program Incrementer() {
    X = X + 1;
}

program Decrementer() {
    X = X - 1;
}

// This formula PASSES: X starts at 0 and is only incremented
check {
    always eventually (X >= 0);
}

main {
    run Incrementer();
    run Incrementer();
    run Incrementer();
    // If we uncomment this line, the check above would FAIL (X becomes negative)
    // run Decrementer();
}`},{fileName:"ltl-safety-violation.alt",title:"Ltl-Safety-Violation",description:"Example program: Ltl-Safety-Violation",tags:["example","shared","concurrency","programs"],content:`// Example 2: Safety violation
// Demonstrates a counter that can become negative

shared {
    let Counter: int = 5;
}

program BadDecrement() {
    Counter = Counter - 10;
}

// This formula FAILS: Counter becomes -5 after BadDecrement
check {
    always (Counter >= 0);
}

// This formula PASSES: Counter stays above -10
// check {
//     always (Counter >= -10)
// }

main {
    run BadDecrement();
}`},{fileName:"ltl-state-machine.alt",title:"Ltl-State-Machine",description:"Example program: Ltl-State-Machine",tags:["example","shared","concurrency","programs","conditionals"],content:`// Example 8: State machine property
// System progresses through well-defined states

shared {
    let State: int = 0;  // 0=INIT, 1=READY, 2=RUNNING, 3=DONE
}

program StateMachine() {
    // INIT -> READY
    State = 1;
    
    // READY -> RUNNING
    State = 2;
    
    // RUNNING -> DONE
    State = 3;
}

// These formulas PASS: State progresses correctly
check {
    eventually (State == 1);  // Eventually reaches READY
}

check {
    eventually (State == 3);  // Eventually reaches DONE
}

// State never goes backwards (monotonic)
check {
    always (State >= 0 && State <= 3);
}

// This would FAIL if we had: State = 1; State = 0;
// check {
//     always (!(State == 1) || eventually (State == 2))
// }

main {
    run StateMachine();
}`},{fileName:"max.alt",title:"Max",description:"Example program: Max",tags:["example","functions","conditionals","math"],content:`fn max(a: int, b: int) -> int {
    if a > b {
        return a;
    }
    return b;
}

main {
    print("The max between 5 and 10 is", max(5, 10));
}`},{fileName:"peterson_mutual_exlusion.alt",title:"Peterson Mutual Exlusion",description:"Example program: Peterson Mutual Exlusion",tags:["example","shared","concurrency","programs","synchronization"],content:`shared {
    const A_TURN = 1;
    const B_TURN = 2;
    let X: bool = false;
    let Y: bool = false;
    let T: int = 0;
    let NbSC = 0;
}

program A() {
    X = true;
    T = B_TURN;

    await Y == false || T == A_TURN;

    NbSC = NbSC + 1;
    //section critique
    NbSC = NbSC - 1;

    X = false;
    print("A is done");
}

program B() {
    Y = true;
    T = A_TURN;
    await X == false || T == B_TURN;

    NbSC = NbSC + 1;
    //section critique
    NbSC = NbSC - 1;

    Y = false;
    print("B is done");
}

always {
    NbSC == 0 || NbSC == 1;
}

main {
    run A();
    run B();
}`},{fileName:"readers_writers.alt",title:"Readers Writers",description:"Example program: Readers Writers",tags:["example","shared","concurrency","atomic","programs","conditionals","synchronization"],content:`shared {
    let Readers = 0;
    let Writers = 0;
}

program Reader() {
    loop {
        atomic { 
            // Wait until no writer is active
            await Writers == 0;
            // Enter reading section
            Readers = Readers + 1; 
        }
        
        // Reading happens here...
        
        // Exit reading section
        atomic { Readers = Readers - 1; }
    }
}

program Writer() {
    loop {
        
        // Enter writing section
        atomic { 
            // Wait until no readers and no other writers
            await (Readers == 0 && Writers == 0);
            
            Writers = Writers + 1; 
        }
        
        // Writing happens here...
        
        // Exit writing section
        atomic { Writers = Writers - 1; }
    }
}

check {
    // Safety: Never more than one writer
    always ( Writers <= 1 );
}

check {
    // Safety: If a writer is active, there are no readers
    always ( if (Writers > 0) { (Readers == 0) } );
}

check {
    // Safety: If readers are active, there is no writer
    always ( if (Readers > 0) { (Writers == 0) } );
}

main {
    // One Writer, Two Readers
    run Reader();
    run Reader();
    run Writer();
}`},{fileName:"ring-election-eventually.alt",title:"Ring-Election-Eventually",description:"Example program: Ring-Election-Eventually",tags:["example","shared","concurrency","channels","communication","programs","loops","conditionals","synchronization","messaging"],content:`shared {
  let Leader = 0;
}

program A(my_id: int) {

  let leader_id = my_id;

  send out(my_id);

  loop atomic await receive in (x) => {
    print("receive", x);
      if x > leader_id {
        leader_id = x;
        send out(x);
      } else {
        if x == leader_id {
          print("finished");
          send out(x);
          break;
        }
      }
  }
  
  label L;
  if my_id == leader_id {
    print("I AM THE LEADER!!!");
    @ {
        Leader = Leader + 1;
    }
  }
}

check {
  for p in $.procs.A { eventually p.reaches(L) };
}
always {
  Leader <= 1;
}


main {
  let n = 3;
  let a:list(proc(A));
  for i in 0..n {
    let p = run A(i);
    a.push(p);
  }
  for i in 0..n-1 {
    let p1 = a.at(i);
    let p2 = a.at(i+1);
    channel p1.out (int)> p2.in;
  }
  
  let p1 = a.at(n-1);
  let p2 = a.at(0);
  channel p1.out (int)> p2.in;
}`},{fileName:"ring-election.alt",title:"Ring-Election",description:"Example program: Ring-Election",tags:["example","shared","concurrency","atomic","channels","communication","programs","conditionals","synchronization","messaging"],content:`shared {
  let Done = false;
  let Leader = 0;
}

program A(my_id: int) {

  let leader_id = my_id;

  send out(my_id);

  loop atomic await receive in (x) => {
    print("receive", x);
    if x > leader_id {
      leader_id = x;
      send out(x);
    } else {
      if x == leader_id {
        print("finished");
        send out(x);
        break;
      }
    }
  }
  
  if my_id == leader_id {
    print("I AM THE LEADER!!!");
    atomic {
        Done = true;
        Leader = Leader + 1;
    }
  }
}

always {
  !Done || (Leader == 1);
}

main {
  let a = run A(1);
  let b = run A(2);

  channel a.out (int)> b.in;
  channel b.out (int)> a.in;

  print("DONE");
}`},{fileName:"shared-list.alt",title:"Shared-List",description:"Example program: Shared-List",tags:["example","shared","concurrency","atomic"],content:`shared {
  let L:list(int);

}

main {
    

    // add an element to a global list
    // L.push() is not yet supported 
    //
    atomic {
      let l = L;
      l.push(1);
      l.push(2);
      l.push(42);
      L = l;
    }
    print("L = ", L);

    // get an element from a global list
    let a:int;
    @ {
        let l = L;
        a = l.at(2);
    }
    print("a = ", a);
}`},{fileName:"test-atomic.alt",title:"Test-Atomic",description:"Example program: Test-Atomic",tags:["example","shared","concurrency","channels","communication","programs","synchronization","messaging"],content:`shared {
  let A: bool = false;
  let B: bool = true;
  let Done = 0;
}

program A() {
  print("starting A");
  @ {
    A = false;
    B = true;
  }
  @ { Done = Done + 1; }
  send out(42,true);
}

program B() {
  print("starting B");
  @ {
    A = true;
    B = false;
  }
  @ { Done = Done + 1; }
}

always {
  A || B;
}

main {
  let a = run A();
  run B();
  await Done == 2;

  channel a.out (int, bool)> self.in;

  await receive in(x,y);
  print("Receive", x, y);
  print("DONE");
}`},{fileName:"test-break.alt",title:"Test-Break",description:"Example program: Test-Break",tags:["example","shared","concurrency","programs","synchronization"],content:`shared {
    let A = false;
}

program A() {
    let i = 0;
    loop {
        await first {
            A => {
                print("A is true");
                break;
            }
            !A => {
                print("A is false");
                break;
            }
        }
    }
}

always {
}

main {
    let a = run A();
    print("started", a);
    A = true;
}`},{fileName:"test-channels.alt",title:"Test-Channels",description:"Example program: Test-Channels",tags:["example","shared","concurrency","channels","communication","programs","synchronization","messaging"],content:`shared {
    let A = 1;
    let B = 0;
    let Start = false;
}
program A() {
    await Start;

    await receive in (x,y);

    print("received", x,y);

    await first {
        receive in (x,y) => {
            print("first received ", x, y);
        }
        A == x => {
            print("first A == x");
        }
    }


}

main {
    let pa = run A();

    channel self.out (int, bool)> pa.in;
    channel self.out2 (int, bool)> pa.in;
    Start = true;
    send out (125, true);
    send out2 (125, false);

}`},{fileName:"test-if-else.alt",title:"Test-If-Else",description:"Example program: Test-If-Else",tags:["example","loops","conditionals"],content:`main {
    for x in 0..5 {
        if x == 1 {
            print("x is 1");
        } else if x == 2 {
            print("x is 2");
        } else if x == 3 {
            print("x is 3");
        } else {
            print("else");
        }
    }
}`},{fileName:"test-list.alt",title:"Test-List",description:"Example program: Test-List",tags:["example","channels","communication","programs","loops","synchronization","messaging"],content:`main {
    let n = 6;
    let p: list(proc(A));
    for i in 0..n {
        let pid = run A(i);
        p.push(pid);
    }
    
    //not yet supported
    //let p = [run A(i) for i in 0..10];

    for i in 0..(n-1) {
        let n = p.len();
        let at_i = p.at(i);
        let at_i2 = p.at((i+1)%n);
        print(at_i, "->", at_i2);
        channel at_i.out (int)> at_i2.in;
    }

    let first = p.at(0);
    channel self.out (int)> first.in;
    let n = p.len();
    let last = p.at(n-1);
    channel last.out (int)> self.in;

    send out(0);

    await receive in(i);
    print("FINAL Received: ", i);
}


program A(id:int) {
    print("Hello from A");
    await receive in (i);
    id = id + i;
    print("Received", i, " new value is ", id);
    
    send out(id);
}`},{fileName:"test-reaches-simple.alt",title:"Test-Reaches-Simple",description:"Example program: Test-Reaches-Simple",tags:["example","programs","conditionals"],content:`program A() {
    label START;
    let x = 1;
    label MIDDLE;
    let y = 2;
}

main {
    run A();
}

check {
    always (if $.procs.A.len() > 0 && $.procs.A.at(0).reaches(MIDDLE) {
        eventually $.procs.A.at(0).reaches(end)
    });
}`},{fileName:"test-wait.alt",title:"Test-Wait",description:"Example program: Test-Wait",tags:["example","shared","concurrency","programs","loops","conditionals","synchronization","ring"],content:`shared {
    let VA = 1;
}

main {

    print("await first");
    //print "CASE 1" (because the keyword first is used)
    await first {
        (VA == 0) => { print("CASE 0"); }
        (VA == 1) => { print("CASE 1"); VA = 2; }
        (VA == 2) => { print("CASE 2"); }
    }
    
    print("await seq");
    VA = 1;
    //print "CASE 1" and "CASE 2"
    await seq {
        (VA == 0) => { print("CASE 0"); }
        (VA == 1) => { print("CASE 1"); VA = 2; }
        (VA == 2) => { print("CASE 2"); }
    }
    
    
    if VA == 0 {
        print("if condition");
    }

    VA = 0; // comment to see a deadlock
    
    await (VA == 0);
    print("await condition");
}
/**
\`condition\` is a boolean expression
\`await condition\` is a statement that waits for the condition to be true

\`\`\`
first { 
    condition1 => block1
    condition2 => block2
}
\`\`\` 
is an boolean expression that is true if one of the conditions is true. Each condition is evaluated sequentially from top to bottom, if one condition is true, it executes only the first corresponding block and then goes to the first instruction outside the block, hence:
\`\`\`
await first {
    condition1 => block1,
    condition2 => block2,
}
\`\`\`
waits for one of the conditions to be true, then executes only the corresponding block, then continues with the rest of the program

Similarly, 
\`\`\`
seq { 
    condition1 => block1,
    condition2 => block2,
}
\`\`\`
is an boolean expression that evaluates to true if one of the conditions is true, however here, when the block corresponding to the first true condition is executed, the remaining conditions are also evaluated, and the blocks associated with all the true conditions are executed sequentially from top to bottom. Hence,
\`\`\`
await seq {
    condition1 => block1,
    condition2 => block2,
}
\`\`\`
waits for one of the conditions to be true, then executes the corresponding block, then evaluate the remaining conditions from this first true condition and execute all the blocks associated with true conditions. Then, the rest of the program continues.

Since seq {} and first {} are boolean expressions, they can be used in if statements, while loops, and first/seq conditions.

Example:
\`\`\`
if seq {
        first {
            condition1 => block1,
            condition2 => block2,
        }
        condition3 => block3,
    } 
{
    print("if seq")
}
\`\`\`
means that if condition1 is true, block1 is executed, then condition3 is evaluated (if it is true, block3 is executed). Otherwise if condition1 is false, then condition2 is evaluated, if it is true, block2 is executed, then condition3 is evaluated (if it is true, block3 is executed), if condition2 is false, condition3 is evaluated, if it is true, block3 is executed. If all conditions are false, the entier expression is false and the pring statement is not executed.
 */`},{fileName:"traffic_lights.alt",title:"Traffic Lights",description:"Example program: Traffic Lights",tags:["example","shared","concurrency","programs","conditionals"],content:`shared {
    // 0: Green, 1: Yellow, 2: Red
    let Ns_state = 0;
    let Ew_state = 2;
}

program TrafficController() {
    loop {
        // NS is Green, EW is Red
        // Transition NS to Yellow
        Ns_state = 1;
        
        // Transition NS to Red
        Ns_state = 2;
        
        // Transition EW to Green
        Ew_state = 0;
        
        // Transition EW to Yellow
        Ew_state = 1;
        
        // Transition EW to Red
        Ew_state = 2;
        
        // Transition NS to Green
        Ns_state = 0;
    }
}

check {
    // Safety: Cannot have both lights passing (Green or Yellow) at the same time
    // Passing means state < 2 (0 or 1)
    always ( (Ns_state == 2) || (Ew_state == 2) );
}

check {
    // Liveness: If NS is Red, it eventually becomes Green
    always ( if (Ns_state == 2) { eventually (Ns_state == 0) } );
}

check {
    // Liveness: If EW is Red, it eventually becomes Green
    always ( if (Ew_state == 2) { eventually (Ew_state == 0) } );
}

main {
    run TrafficController();
}`},{fileName:"tuple.alt",title:"Tuple",description:"Example program: Tuple",tags:["example","shared","concurrency","programs","functions","conditionals","ring"],content:`//Tuple can be used in global
shared {
  const Default_tuple = (0,"zero",0.0);
  let Tuple = Default_tuple; 
  let Tuple_of_proc : tuple(proc(A),proc(A),proc(A));

  let P :proc(A);
}
  
check {

  eventually (Tuple_of_proc.0().reaches(end)
    && Tuple_of_proc.1().reaches(end)
    && Tuple_of_proc.2().reaches(end)
    );
    
  always (if 
    (Tuple_of_proc.0().reaches(end)
    || Tuple_of_proc.1().reaches(end)
    || Tuple_of_proc.2().reaches(end)
    )
    {
      Tuple != Default_tuple;
    }
    );
}


program A(id : int)
{
  Tuple.set0( Tuple.0()+1);
  if (id == 1)
  {
    Tuple.set1("one");
  }
  if (id == 2)
  {
    Tuple.set1("two");
  }
  if (id == 3)
  {
    Tuple.set1("three");
  }
  Tuple.set2( Tuple.2()+1.0 );
  print("id : ",id," -> ",Tuple);
}


//how to return tuple type in a function
fn init() -> tuple(int,string,float)
{
  return (1,"2",3.0);
}




main {
  let i = init();

  let copyi = i;

  //change value of tuple

  let first = i.0();
  copyi.set0( first*2 );

  copyi.set1("Hello");

  copyi.set2( i.2() * 2.0 );


  // initialisation of tuple with default value

  let otherinit : tuple(int,string,float);


  // initalisation of multiple variable at the same type

  //with default value : a = 0 , b = "" , c = 0
  let (a,b,c) : tuple(int,string,float);

  //with value d = 9 , e = "World" , f = 10
  let (d,e,f) : tuple(int,string,float) = (9,"World",10.0);


  //compare tuple only work if the tuple are of the same type, if they are not, the program will not compile
  let t = (a,b,c);
  let equal = ( otherinit == t );

  let not_equal = ( copyi != i );

 

  let megatuple =((i,copyi),equal,not_equal,otherinit != t,(((a,b,c),(d,e,f)),(12,(otherinit,"!"))),"fin");

  // Initiate variable from a tuple but with _ to ignore some value or entire tuple

  let ((_,(_,hello,_)),_,_,_,((_,(_,world,_)),(_,(_,inter))),_) = megatuple;

  let message = (hello,world,inter);

  print("from megatuple : ",megatuple);
  
  print("to : ",message);

  print("modification of a global tuple : ",Tuple);
  let a1 = run A(1);
  let a2 = run A(2);
  let a3 = run A(3);
  
  Tuple_of_proc = (a1,a2,a3);
}`}],pu=new Set(["ltl","tp1","tp2","tp3"]),vu=e=>e.split(/[-_\s]+/).filter(Boolean).map((t,n)=>{const i=t.toLowerCase();return pu.has(i)?i.toUpperCase():n===0?i.charAt(0).toUpperCase()+i.slice(1):i}).join(" "),yu=(e,t)=>{if(e&&!e.startsWith("Example program:"))return e;const n=[];for(const i of t.split(`
`)){const r=i.trim().match(/^\/\/\s?(.*)$/);if(!r)break;const a=r[1].replace(/^Example\s+\d+\s*:\s*/i,"").trim();a&&n.push(a)}return n.join(" — ")};function bu(e){const t=ee(()=>mu.map(n=>({id:n.fileName,title:vu(n.title),subtitle:n.fileName,description:yu(n.description,n.content),icon:"file-code",content:n.content,tags:n.tags,onClick:()=>{e.onLoadExample(n.content,n.fileName)}})));return m(Mr,{placeholder:"Search examples by name, description, or content...",get items(){return t()},searchFields:["title","subtitle","description","content","tags"],emptyMessage:"No examples available",noResultsMessage:"No examples match your search",showAllByDefault:!0})}var Ou=S('<div class=help-links><div class=help-link><div><div class=help-link-title>Intelligent Althread editor</div><div class=help-link-desc>Ctrl+Space: completion · F12 or Ctrl/Cmd+click: definition · Shift+F12: references · F2: rename. Hover a symbol for its type; function signatures appear while typing arguments.</div></div></div><button type=button class=help-link><i class="codicon codicon-file-code"></i><div><div class=help-link-title>Browse Examples</div><div class=help-link-desc>Explore sample programs and code examples</div></div></button><button type=button class=help-link><i class="codicon codicon-book"></i><div><div class=help-link-title>Tutorials</div><div class=help-link-desc>Step-by-step guides</div></div></button><button type=button class=help-link><i class="codicon codicon-repo"></i><div><div class=help-link-title>Documentation</div><div class=help-link-desc>Complete reference</div></div></button><button type=button class=help-link><i class="codicon codicon-issue-opened"></i><div><div class=help-link-title>Report Issue</div><div class=help-link-desc>Found a bug?'),$u=S('<div class=example-search-container><div class=example-search-header><button type=button class=back-button><i class="codicon codicon-arrow-left"></i>Back to Help</button></div><div class=example-search-content>'),wu=S("<div class=help-view><div class=help-view-header><h3>Help & Resources</h3></div><div class=help-view-content>");function Su(e){const t=br(),[n,i]=F(!1);return(()=>{var r=wu(),a=r.firstChild,l=a.nextSibling;return g(l,m(Q,{get when(){return!n()},get children(){var o=Ou(),s=o.firstChild,d=s.nextSibling,u=d.nextSibling,c=u.nextSibling,f=c.nextSibling;return d.$$click=()=>i(!0),u.$$click=()=>t("/tutorials"),c.$$click=()=>window.open("https://althread.github.io/en/docs/guide/intro/","_blank"),f.$$click=()=>window.open("https://github.com/althread/althread/issues/new?template=🐞-bug-report.md","_blank"),o}}),null),g(l,m(Q,{get when(){return n()},get children(){var o=$u(),s=o.firstChild,d=s.firstChild,u=s.nextSibling;return d.$$click=()=>i(!1),g(u,m(bu,{onLoadExample:(c,f)=>{e.onLoadExample?.(c,f)}})),o}}),null),r})()}be(["click"]);const ku=(e,t)=>`[package]
name = "${e}"
version = "${t}"

[dependencies]

[dev-dependencies]

`,Pu=e=>e.trim().startsWith("["),Ur=e=>{const t=e.findIndex(i=>i.trim()==="[dependencies]");if(t<0)return null;const n=e.findIndex((i,r)=>r>t&&Pu(i));return[t+1,n<0?e.length:n]},xu=e=>{const t=e.split(`
`),n={},i=r=>r.trim().replace(/^"+|"+$/g,"");for(const r of t.slice(...Ur(t)??[0,0])){const a=r.indexOf("=");a<0||r.trim().startsWith("#")||(n[i(r.slice(0,a))]=i(r.slice(a+1)))}return n},Cu=(e,t,n)=>{const i=e.split(`
`),r=Ur(i);if(!r)throw new Error("No [dependencies] section found in alt.toml");return i.splice(r[1],0,`"${t}" = "${n}"`),i.join(`
`)},Ui=e=>{if(!e.includes("/"))return e!==""&&!e.includes(" ");const t=e.split("/");return t.length>=3&&t.every(n=>n!=="")},jr=(e,t)=>{for(const n of e){if(n.id===t)return n;if(n.children){const i=jr(n.children,t);if(i)return i}}return null},qr=(e,t,n="")=>{for(const i of e){const r=n?`${n}/${i.name}`:i.name;if(i.id===t)return r;if(i.children){const a=qr(i.children,t,r);if(a)return a}}return null},tt=(e,t)=>{for(const n of e){if(n.name===t&&n.type==="file")return n;if(n.type==="directory"&&n.children){const i=t.split("/");if(i[0]===n.name&&i.length>1){const r=i.slice(1).join("/"),a=tt(n.children,r);if(a)return a}}}return null},Vt=(e,t)=>{if(t==="")return e;const n=t.split("/").filter(r=>r!=="");let i=e;for(const r of n){const a=i.find(l=>l.name===r&&l.type==="directory");if(!a||!a.children)return null;i=a.children}return i},Wt=(e,t)=>{const n=t.split("/").filter(o=>o!=="");if(n.length===0)return null;let i=e;for(let o=0;o<n.length-1;o++){const s=n[o],d=i.find(u=>u.name===s&&u.type==="directory");if(!d||!d.children)return null;i=d.children}const r=n[n.length-1],a=i.findIndex(o=>o.name===r);return a===-1?null:{entry:i[a],parent:i,index:a}};function ji(e){const t={};function n(i,r=""){const a=r?`${r}/${i.name}`:i.name;if(i.type==="file"){const l=je(a);t[a]=l}else if(i.type==="directory"&&i.children)for(const l of i.children)n(l,a)}for(const i of e)n(i);return t}const _n="althread-package-cache",_u="althread-package-metadata";class Eu{packageCache=new Map;fileSystem;setFileSystem;constructor(t,n){this.fileSystem=t,this.setFileSystem=n,this.loadPackageCache()}loadPackageCache(){try{const t=localStorage.getItem(_n);if(t){const n=JSON.parse(t);this.packageCache=new Map(Object.entries(n))}}catch(t){console.error("Failed to load package cache:",t)}}savePackageCache(){try{const t=Object.fromEntries(this.packageCache.entries());localStorage.setItem(_n,JSON.stringify(t))}catch(t){console.error("Failed to save package cache:",t)}}async initializeProject(t,n="0.1.0"){const i=ku(t,n);if(tt(this.fileSystem,"alt.toml")){Ae("alt.toml",i);return}const a={id:crypto.randomUUID(),name:"alt.toml",type:"file"},l=[...this.fileSystem,a];this.fileSystem=l,this.setFileSystem(l),Ae("alt.toml",i),console.log("✓ Project initialized with alt.toml")}async parseAltToml(){if(console.log("🔍 Parsing alt.toml..."),console.log("Current file system:",this.fileSystem.map(i=>i.name)),!tt(this.fileSystem,"alt.toml"))return console.log("❌ No alt.toml file found in file system"),null;console.log("✓ Found alt.toml file");const n=je("alt.toml");if(!n)return console.log("❌ No content loaded from alt.toml"),null;console.log("✓ Loaded alt.toml content:",n.substring(0,100)+"...");try{const i=xu(n);console.log("✓ Parsed dependencies:",i);const r=n.match(/\[package\]\s*name\s*=\s*"([^"]+)"\s*version\s*=\s*"([^"]+)"/s);if(!r)throw console.log("❌ Invalid alt.toml format - no package section found"),new Error("Invalid alt.toml format");return console.log("✓ Successfully parsed alt.toml"),{package:{name:r[1],version:r[2]},dependencies:i}}catch(i){return console.error("❌ Failed to parse alt.toml:",i),null}}async addDependency(t,n){if(console.log(`📦 Adding dependency: ${t}@${n}`),!tt(this.fileSystem,"alt.toml"))return console.error("❌ No alt.toml file found"),!1;try{const r=je("alt.toml");console.log("📄 Current alt.toml content:",r);const a=Cu(r,t,n);return console.log("📄 Updated alt.toml content:",a),Ae("alt.toml",a),console.log("✅ Dependency added successfully"),!0}catch(r){throw console.error("❌ Failed to add dependency:",r),r}}async installDependencies(){const t=await this.parseAltToml();if(!t)throw new Error("No alt.toml file found or invalid format");const n=Object.entries(t.dependencies).map(([i,r])=>this.installPackage(i,r));await Promise.all(n)}async installPackage(t,n){const i=`${t}`;if(this.packageCache.has(i)){console.log(`Using cached package: ${t}`),await this.loadPackageIntoFileSystem(t,this.packageCache.get(i));return}console.log(`Installing package: ${t}@${n}`);const r=await this.fetchRemotePackage(t,n);if(r)this.packageCache.set(i,r),this.savePackageCache(),await this.loadPackageIntoFileSystem(t,r),console.log(`✓ Successfully installed: ${t}`);else throw new Error(`Failed to install package: ${t}`)}async fetchRemotePackage(t,n){console.log("🚀 fetchRemotePackage called with:",t,n);try{const i=t.replace("github.com/","").split("/");if(console.log("🔍 Debug info:"),console.log("  packageName:",t),console.log("  parts:",i),console.log("  parts.length:",i.length),!t.startsWith("github.com/"))throw new Error("Only GitHub packages are supported currently");const[r,a]=i;if(console.log("  user:",r),console.log("  repo:",a),console.log("  user empty?",!r),console.log("  repo empty?",!a),!r||!a)throw new Error(`Invalid GitHub package format - user: "${r}", repo: "${a}"`);if(console.log(`Fetching package: ${t} (${r}/${a})`),t==="github.com/althread/test-package")return this.createMockPackage(t,n);const l={};return await this.fetchDirectoryContents(r,a,"",l),Object.keys(l).length===0&&(console.warn(`No .alt files found in ${t}, creating minimal package`),l["README.md"]=`# ${t}

This package was imported from GitHub but contains no .alt files.`),console.log(`Fetched ${Object.keys(l).length} files from ${t}`),{name:t,version:n,url:`https://github.com/${r}/${a}`,type:"remote",cached:!0,files:l}}catch(i){throw console.error(`Failed to fetch remote package ${t}:`,i),i}}createMockPackage(t,n){return{name:t,version:n,url:`https://github.com/${t.replace("github.com/","")}`,type:"remote",cached:!0,files:{"main.alt":`// Mock package: ${t}
process main() {
  print("Hello from ${t}!");
}

export function greet(name: string) {
  print("Hello, " + name + "!");
}
`,"utils/math.alt":`// Math utilities
export function add(a: int, b: int) -> int {
  return a + b;
}

export function multiply(a: int, b: int) -> int {
  return a * b;
}
`,"alt.toml":`[package]
name = "${t}"
version = "${n}"

[dependencies]

[dev-dependencies]
`}}}async fetchDirectoryContents(t,n,i,r){const a=`https://api.github.com/repos/${t}/${n}/contents/${i}`;console.log(`Fetching directory: ${a}`);try{const l=await fetch(a);if(!l.ok){console.warn(`Failed to fetch directory ${i}: ${l.statusText}`);return}const o=await l.json();if(!Array.isArray(o)){console.warn(`Expected array but got ${typeof o} for ${i}`);return}for(const s of o)if(s.type==="file"&&(s.name.endsWith(".alt")||s.name==="alt.toml")){console.log(`Fetching file: ${s.name}`);try{const d=await fetch(s.download_url);if(d.ok){const u=await d.text(),c=i?`${i}/${s.name}`:s.name;r[c]=u,console.log(`✓ Fetched file: ${c}`)}}catch(d){console.warn(`Failed to fetch file ${s.name}:`,d)}}else if(s.type==="dir"){const d=i?`${i}/${s.name}`:s.name;await this.fetchDirectoryContents(t,n,d,r)}}catch(l){console.error(`Error fetching directory ${i}:`,l)}}async loadPackageIntoFileSystem(t,n){if(!n.files){console.warn(`No files found in package: ${t}`);return}console.log(`Loading package into file system: ${t}`);let i=this.fileSystem.find(l=>l.name==="deps"&&l.type==="directory");i||(i={id:crypto.randomUUID(),name:"deps",type:"directory",children:[]},this.fileSystem.push(i));const r=t.replace(/[^a-zA-Z0-9]/g,"_");let a=i.children?.find(l=>l.name===r);a||(a={id:crypto.randomUUID(),name:r,type:"directory",children:[]},i.children=i.children||[],i.children.push(a)),a.children=[];for(const[l,o]of Object.entries(n.files)){const s=l.split("/");let d=a;for(let y=0;y<s.length-1;y++){const k=s[y];let O=d.children?.find(p=>p.name===k&&p.type==="directory");O||(O={id:crypto.randomUUID(),name:k,type:"directory",children:[]},d.children=d.children||[],d.children.push(O)),d=O}const u=s[s.length-1],c={id:crypto.randomUUID(),name:u,type:"file"};d.children=d.children||[],d.children.push(c);const f=`deps/${r}/${l}`;Ae(f,o),console.log(`✓ Added file: ${f}`)}this.fileSystem=[...this.fileSystem],this.setFileSystem(this.fileSystem),console.log(`✓ Package loaded: ${t} (${Object.keys(n.files).length} files)`)}getCachedPackages(){return Array.from(this.packageCache.values())}clearCache(){this.packageCache.clear(),localStorage.removeItem(_n),localStorage.removeItem(_u)}async removePackage(t){const n=Array.from(this.packageCache.keys()).filter(a=>a.startsWith(t));for(const a of n)this.packageCache.delete(a);this.savePackageCache();const i=this.fileSystem.find(a=>a.name==="deps"&&a.type==="directory");if(i&&i.children){const a=t.replace(/[^a-zA-Z0-9]/g,"_");i.children=i.children.filter(l=>l.name!==a),this.setFileSystem([...this.fileSystem])}const r=await this.parseAltToml();if(r&&r.dependencies[t]){delete r.dependencies[t];const a=this.generateAltTomlContent(r);Ae("alt.toml",a)}}generateAltTomlContent(t){let n=`[package]
`;n+=`name = "${t.package.name}"
`,n+=`version = "${t.package.version}"

`,n+=`[dependencies]
`;for(const[i,r]of Object.entries(t.dependencies))n+=`"${i}" = "${r}"
`;if(n+=`
[dev-dependencies]
`,t["dev-dependencies"])for(const[i,r]of Object.entries(t["dev-dependencies"]))n+=`"${i}" = "${r}"
`;return n}}var Tu=S('<button type=button title="Install all dependencies"class=header-action-btn><i class="codicon codicon-cloud-download"></i><span>Install All'),Ru=S('<div class=loading-spinner><i class="codicon codicon-loading codicon-modifier-spin"></i>Loading...'),zu=S('<div class=error-message><i class="codicon codicon-error"></i><span></span><button type=button class=close-msg>×'),Au=S('<div class=success-message><i class="codicon codicon-check"></i><span></span><button type=button class=close-msg>×'),Lu=S('<div class=init-project-section><div class=section-icon><i class="codicon codicon-rocket"></i></div><h4>Initialize Project</h4><p>Create an alt.toml file to manage dependencies</p><div class=form-group><label for=init-project-name>Project Name:</label><input id=init-project-name type=text placeholder="e.g., my-project"></div><div class=form-group><label for=init-project-version>Version:</label><input id=init-project-version type=text placeholder=0.1.0></div><div class=dependency-form-actions><span></span><button type=button class="btn btn-add-dependency"><i class="codicon codicon-rocket"></i>Initialize Project'),Qu=S('<div class=project-info><div class=project-header><div class=project-icon><i class="codicon codicon-package"></i></div><div class=project-details><div class=project-name></div><div class=project-version>v'),Du=S('<div class=add-dependency-section><div class=section-header><div class=section-icon><i class="codicon codicon-extensions"></i></div><h4>Add Dependency</h4></div><div class=add-dependency-form><div class=form-group><input type=text placeholder="Package name (e.g., github.com/user/repo)"></div><div class=form-group><input type=text placeholder="Version (e.g., latest, 1.0.0)"></div><div class=dependency-form-actions><button type=button class="btn btn-add-dependency"><i class="codicon codicon-plus"></i>Add Dependency'),Fu=S('<div class=dependencies-install-hint><i class="codicon codicon-info"></i><span>Click "Install All" in the header to download and install all dependencies.'),Iu=S("<div class=dependency-list>"),Nu=S('<div class=empty-state><i class="codicon codicon-package"></i><p>No dependencies yet</p><span>Add dependencies above to get started'),Mu=S('<div class=dependencies-section><div class=dependencies-section-header><div class=section-header><div class=section-icon><i class="codicon codicon-package"></i></div><h4>Dependencies (<!>)'),Uu=S('<div class=cache-section><div class=section-header><div class=section-icon><i class="codicon codicon-database"></i></div><h4>Package Cache (<!>)</h4></div><div class=cached-packages>'),ju=S('<div class=package-manager-view><div class=package-manager-header><h3>Packages</h3><div class=package-manager-actions><button type=button title="Refresh packages"class=header-action-btn><i class="codicon codicon-refresh"></i><span>Update</span></button></div></div><div class=package-manager-content>'),qu=S('<div class=dependency-item><a class=package-link target=_blank rel="noopener noreferrer"><div class=dependency-icon><i class="codicon codicon-package"></i></div><div class=dependency-info><div class=dependency-name></div><div class=dependency-version></div></div></a><button type=button class="btn btn-danger btn-sm btn-remove"title="Remove dependency"><i class="codicon codicon-close">'),Xu=S('<a class="cached-package package-link"target=_blank rel="noopener noreferrer"><div class=package-icon><i class="codicon codicon-package"></i></div><div class=package-info><div class=package-name></div><div class=package-version></div></div><span class=package-type>');function Gu(e){const[t,n]=F(null),[i,r]=F(null),[a,l]=F([]),[o,s]=F(!1),[d,u]=F(null),[c,f]=F(null),[y,k]=F(""),[O,p]=F("latest"),[$,b]=F(""),[w,P]=F("0.1.0");Ot(()=>{const D=new Eu(e.fileSystem,e.setFileSystem);n(D),E()});const E=async()=>{const D=t();if(D)try{s(!0);const U=await D.parseAltToml();r(U),U&&(b(U.package.name),P(U.package.version)),l(D.getCachedPackages())}catch(U){u(U instanceof Error?U.message:"Failed to load package state")}finally{s(!1)}},j=async()=>{const D=t();if(D)try{if(s(!0),u(null),!$().trim()){u("Project name is required");return}if(!Ui($())){u("Invalid project name format");return}await D.initializeProject($(),w()),f("Project initialized successfully!"),await E()}catch(U){u(U instanceof Error?U.message:"Failed to initialize project")}finally{s(!1)}},te=async()=>{const D=t();if(D)try{if(s(!0),u(null),!y().trim()){u("Package name is required");return}if(!Ui(y())){u("Invalid package name format");return}await D.addDependency(y(),O())?(f(`Added dependency: ${y()}@${O()}`),k(""),p("latest"),await E()):u("Failed to add dependency")}catch(U){u(U instanceof Error?U.message:"Failed to add dependency")}finally{s(!1)}},G=async()=>{const D=t();if(D)try{s(!0),u(null),await D.installDependencies(),f("Dependencies installed successfully!"),await E()}catch(U){u(U instanceof Error?U.message:"Failed to install dependencies")}finally{s(!1)}},N=async D=>{const U=t();if(U)try{s(!0),u(null),await U.removePackage(D),f(`Removed package: ${D}`),await E()}catch(h){u(h instanceof Error?h.message:"Failed to remove package")}finally{s(!1)}},M=()=>{u(null),f(null)},I=D=>/^https?:\/\//.test(D)?D:D.startsWith("github.com/")?`https://${D}`:`https://github.com/${D}`;return(()=>{var D=ju(),U=D.firstChild,h=U.firstChild,v=h.nextSibling,x=v.firstChild,T=U.nextSibling;return x.$$click=E,g(v,m(Q,{get when(){return i()},get children(){var C=Tu();return C.$$click=G,Y(()=>C.disabled=o()||Object.keys(i()?.dependencies||{}).length===0),C}}),null),g(T,m(Q,{get when(){return o()},get children(){return Ru()}}),null),g(T,m(Q,{get when(){return d()},get children(){var C=zu(),R=C.firstChild,q=R.nextSibling,_=q.nextSibling;return g(q,d),_.$$click=M,C}}),null),g(T,m(Q,{get when(){return c()},get children(){var C=Au(),R=C.firstChild,q=R.nextSibling,_=q.nextSibling;return g(q,c),_.$$click=M,C}}),null),g(T,m(Q,{get when(){return!i()},get children(){var C=Lu(),R=C.firstChild,q=R.nextSibling,_=q.nextSibling,z=_.nextSibling,H=z.firstChild,W=H.nextSibling,V=z.nextSibling,Z=V.firstChild,ne=Z.nextSibling,ve=V.nextSibling,ae=ve.firstChild,pe=ae.nextSibling;return W.$$input=fe=>b(fe.target.value),ne.$$input=fe=>P(fe.target.value),pe.$$click=j,Y(()=>pe.disabled=o()),Y(()=>W.value=$()),Y(()=>ne.value=w()),C}}),null),g(T,m(Q,{get when(){return i()},get children(){return[(()=>{var C=Qu(),R=C.firstChild,q=R.firstChild,_=q.nextSibling,z=_.firstChild,H=z.nextSibling;return H.firstChild,g(z,()=>i()?.package.name),g(H,()=>i()?.package.version,null),C})(),(()=>{var C=Du(),R=C.firstChild,q=R.nextSibling,_=q.firstChild,z=_.firstChild,H=_.nextSibling,W=H.firstChild,V=H.nextSibling,Z=V.firstChild;return z.$$input=ne=>k(ne.target.value),W.$$input=ne=>p(ne.target.value),Z.$$click=te,Y(()=>Z.disabled=o()),Y(()=>z.value=y()),Y(()=>W.value=O()),C})(),(()=>{var C=Mu(),R=C.firstChild,q=R.firstChild,_=q.firstChild,z=_.nextSibling,H=z.firstChild,W=H.nextSibling;return W.nextSibling,g(z,()=>Object.keys(i()?.dependencies||{}).length,W),g(C,m(Q,{get when(){return Object.keys(i()?.dependencies||{}).length>0},get children(){return[Fu(),(()=>{var V=Iu();return g(V,m(se,{get each(){return Object.entries(i()?.dependencies||{})},children:([Z,ne])=>(()=>{var ve=qu(),ae=ve.firstChild,pe=ae.firstChild,fe=pe.nextSibling,Oe=fe.firstChild,Ie=Oe.nextSibling,Ne=ae.nextSibling;return K(ae,"title",`Open ${Z} in a new tab`),g(Oe,Z),g(Ie,ne),Ne.$$click=ke=>{ke.stopPropagation(),N(Z)},Y(ke=>{var rt=I(Z),Ze=o();return rt!==ke.e&&K(ae,"href",ke.e=rt),Ze!==ke.t&&(Ne.disabled=ke.t=Ze),ke},{e:void 0,t:void 0}),ve})()})),V})()]}}),null),g(C,m(Q,{get when(){return Object.keys(i()?.dependencies||{}).length===0},get children(){return Nu()}}),null),C})(),m(Q,{get when(){return a().length>0},get children(){var C=Uu(),R=C.firstChild,q=R.firstChild,_=q.nextSibling,z=_.firstChild,H=z.nextSibling;H.nextSibling;var W=R.nextSibling;return g(_,()=>a().length,H),g(W,m(se,{get each(){return a()},children:V=>(()=>{var Z=Xu(),ne=Z.firstChild,ve=ne.nextSibling,ae=ve.firstChild,pe=ae.nextSibling,fe=ve.nextSibling;return g(ae,()=>V.name),g(pe,()=>V.version),g(fe,()=>V.type),Y(Oe=>{var Ie=I(V.name),Ne=`Open ${V.name} in a new tab`,ke=V.type;return Ie!==Oe.e&&K(Z,"href",Oe.e=Ie),Ne!==Oe.t&&K(Z,"title",Oe.t=Ne),ke!==Oe.a&&K(fe,"data-type",Oe.a=ke),Oe},{e:void 0,t:void 0,a:void 0}),Z})()})),C}})]}}),null),Y(()=>x.disabled=o()),D})()}be(["click","input"]);var Vu=S("<nav class=sidebar-tabs aria-label=Sidebar>"),Wu=S("<button type=button class=sidebar-tab><i>"),Bu=S("<div class=sidebar-content>");const qi=[{view:"explorer",label:"File explorer",icon:"files",key:"E"},{view:"search",label:"Search",icon:"search",key:"F"},{view:"packages",label:"Package manager",icon:"package",key:"P"},{view:"help",label:"Help and examples",icon:"question",key:"I"}];function Yu(e){return Ot(()=>{const t=n=>{if(!(ai?n.metaKey:n.ctrlKey)||!n.shiftKey||n.altKey)return;const i=qi.find(({key:r})=>r===n.key.toUpperCase());i&&(n.preventDefault(),e.onSelect(i.view))};document.addEventListener("keydown",t),Se(()=>document.removeEventListener("keydown",t))}),(()=>{var t=Vu();return g(t,m(se,{each:qi,children:({view:n,label:i,icon:r,key:a})=>{const l=()=>!e.collapsed&&e.activeView===n;return(()=>{var o=Wu(),s=o.firstChild;return o.$$click=()=>e.onSelect(n),K(o,"aria-label",i),K(o,"title",`${i} (${li}+Shift+${a})`),ue(s,`codicon codicon-${r}`),Y(d=>{var u=!!l(),c=l();return u!==d.e&&o.classList.toggle("active",d.e=u),c!==d.t&&K(o,"aria-expanded",d.t=c),d},{e:void 0,t:void 0}),o})()}})),t})()}function Hu(e){const t=()=>{const n=[],i=(r,a="")=>{const l=a?`${a}/${r.name}`:r.name;if(r.type==="file"){const o=je(l);n.push({id:r.id,title:r.name,subtitle:a||"Root",description:`File: ${l}`,content:o,path:l,icon:r.name.endsWith(".alt")?"file-code":"file",onClick:()=>e.onFileSelect(l)})}if(r.children)for(const o of r.children)i(o,l)};for(const r of e.files)i(r);return n};return(()=>{var n=Bu();return g(n,m(Q,{get when(){return e.activeView==="explorer"},get children(){return m(ru,{get files(){return e.files},get onFileSelect(){return e.onFileSelect},get onNewFile(){return e.onNewFile},get onNewFolder(){return e.onNewFolder},get onMoveEntry(){return e.onMoveEntry},get onRenameEntry(){return e.onRenameEntry},get onDeleteEntry(){return e.onDeleteEntry},get onCopyEntry(){return e.onCopyEntry},get onFileUpload(){return e.onFileUpload},get activeFile(){return e.activeFile},get getFilePath(){return e.getFilePath},get selectedFiles(){return e.selectedFiles},get onSelectionChange(){return e.onSelectionChange},get creationError(){return e.creationError},get setCreationError(){return e.setCreationError},get checkNameConflict(){return e.checkNameConflict},get showConfirmDialog(){return e.showConfirmDialog},get showDeleteConfirmDialog(){return e.showDeleteConfirmDialog},get globalFileCreation(){return e.globalFileCreation},get setGlobalFileCreation(){return e.setGlobalFileCreation}})}}),null),g(n,m(Q,{get when(){return e.activeView==="search"},get children(){return m(Mr,{placeholder:"Search files...",get items(){return t()},searchFields:["title","subtitle","description","content","path"],emptyMessage:"No files to search",noResultsMessage:"No files match your search",showAllByDefault:!1})}}),null),g(n,m(Q,{get when(){return e.activeView==="packages"},get children(){return m(Gu,{get fileSystem(){return e.files},get setFileSystem(){return e.setFileSystem}})}}),null),g(n,m(Q,{get when(){return e.activeView==="help"},get children(){return m(Su,{get onLoadExample(){return e.onLoadExample}})}}),null),n})()}be(["click"]);const Zu=e=>{const t=Zn(Pe.OPEN_FILES,{open:[],active:null}),[n,i]=F(t.open),[r,a]=F(t.active),l=ee(()=>n().map(c=>jr(e(),c)).filter(c=>c!==null)),o=ee(()=>l().find(c=>c.id===r())??l().at(-1)??null);ge(()=>Kn(Pe.OPEN_FILES,{open:l().map(c=>c.id),active:o()?.id??null}));const s=c=>ze(()=>{n().includes(c.id)||i([...n(),c.id]),a(c.id)});return{openFiles:l,activeFile:o,openFile:s,openPath:c=>{const f=tt(e(),c);return f&&s(f),f!==null},closeFile:c=>i(n().filter(f=>f!==c.id))}},qn=e=>Pe.FILE_CONTENT_PREFIX+e,yt=(e,t)=>e===""?t:`${e}/${t}`,oi=(e,t,n="")=>{e.type==="file"&&t(n);for(const i of e.children??[])oi(i,t,`${n}/${i.name}`)},En=(e,t,n,i)=>oi(e,r=>{const a=localStorage.getItem(qn(t+r));a!==null&&(i||localStorage.removeItem(qn(t+r)),Ae(n+r,a))}),Xi=(e,t)=>oi(e,n=>localStorage.removeItem(qn(t+n))),Xr=(e,t)=>({id:crypto.randomUUID(),name:t,type:e.type,children:e.children?.map(n=>Xr(n,n.name))}),Ku=(e,t,n,i,r,a)=>{const l=()=>structuredClone(e()),o=(O,p,$)=>{const b=l(),w=Vt(b,p);return w?w.some(P=>P.name===O.name)?(n("A file or folder with this name already exists."),!1):(n(null),w.push(O),$!==void 0&&Ae(yt(p,O.name),$),t(b),!0):(n("Target directory not found."),!1)},s=(O,p="",$=qo(O))=>{const b={id:crypto.randomUUID(),name:O,type:"file"};o(b,p,$)&&i(b)},d=(O,p="")=>{o({id:crypto.randomUUID(),name:O,type:"directory",children:[]},p)},u=(O,p,$)=>{if(O===p||p.startsWith(`${O}/`)){console.warn("An entry cannot move into itself");return}const b=l(),w=Wt(b,O),P=Vt(b,p);if(!w||!P){console.error(`Cannot move ${O} to "${p}"`);return}const{entry:E,parent:j}=w,te=yt(p,E.name);if(O!==te){if(j.splice(j.indexOf(E),1),$!==void 0)for(const G of P.filter(N=>N.name===$))Xi(G,yt(p,$)),P.splice(P.indexOf(G),1);P.push(E),En(E,O,te,!1),t(b)}};return{handleNewFile:s,handleNewFolder:d,handleMoveEntry:(O,p)=>u(O,p),handleMoveWithReplacement:u,handleRenameEntry:(O,p)=>{const $=l(),b=Wt($,O);if(!b||b.entry.name===p)return;b.entry.name=p;const w=O.split("/").slice(0,-1).join("/");En(b.entry,O,yt(w,p),!1),t($)},handleDeleteEntry:O=>{const p=l(),$=Wt(p,O);$&&($.parent.splice($.index,1),Xi($.entry,O),t(p),a(r().filter(b=>b!==O)))},handleCopyEntry:(O,p,$)=>{const b=l(),w=Wt(b,O),P=Vt(b,p);if(!w||!P){console.error(`Cannot copy ${O} to "${p}"`);return}En(w.entry,O,yt(p,$),!0),P.push(Xr(w.entry,$)),t(b)},handleFileUpload:async(O,p)=>{const $=await Promise.all(O.map(P=>P.text())),b=l(),w=Vt(b,p);w&&(O.forEach((P,E)=>{Ae(yt(p,P.name),$[E]),!w.some(j=>j.name===P.name)&&w.push({id:crypto.randomUUID(),name:P.name,type:"file"})}),t(b))}}},Tn="shared-link.alt",Gr=["data"],Vr=["data64","base64"],Wr=["fileName","filename","file"],Ju=[...Gr,...Vr,...Wr],ef=()=>{const e=[new URLSearchParams(window.location.search)],t=window.location.hash.indexOf("?");return t>=0&&e.push(new URLSearchParams(window.location.hash.slice(t))),e},Rn=e=>{for(const t of ef())for(const n of e){const i=t.get(n);if(i!==null)return i}return null},tf=e=>{try{const t=e.replace(/-/g,"+").replace(/_/g,"/"),n=(4-t.length%4)%4,i=t+"=".repeat(n),r=atob(i),a=Uint8Array.from(r,l=>l.charCodeAt(0));return new TextDecoder().decode(a)}catch(t){return console.warn("Unable to decode shared editor payload from URL query parameters.",t),null}},nf=e=>{const t=Array.from(new TextEncoder().encode(e),n=>String.fromCharCode(n)).join("");return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},rf=({fileName:e,content:t})=>{const n=new URLSearchParams({fileName:e,data64:nf(t)}),{origin:i,pathname:r}=window.location;return`${i}${r}#/?${n}`},af=e=>{const n=(e?.trim()||Tn).split(/[\\/]/).filter(r=>r.length>0).pop()||Tn,i=Array.from(n,r=>r.charCodeAt(0)<32||'<>:"|?*'.includes(r)?"-":r).join("").trim();return i.length===0?Tn:i.includes(".")?i:`${i}.alt`},lf=()=>{if(typeof window>"u")return null;const e=Rn(Vr),t=Rn(Gr),n=af(Rn(Wr));if(e!==null){const i=tf(e);return i===null?null:{fileName:n,content:i}}return t===null?null:{fileName:n,content:t}},Gi=e=>{let t=!1;for(const n of Ju)e.has(n)&&(e.delete(n),t=!0);return t},of=()=>{if(typeof window>"u")return;const e=new URL(window.location.href);let t=Gi(e.searchParams);const n=e.hash.indexOf("?");if(n>=0){const i=e.hash.slice(0,n),r=new URLSearchParams(e.hash.slice(n+1));if(Gi(r)){const l=r.toString();e.hash=l?`${i}?${l}`:i,t=!0}}t&&window.history.replaceState(window.history.state,document.title,`${e.pathname}${e.search}${e.hash}`)};var sf=S("<button type=button class=vscode-button><i></i><span>"),cf=S("<div class=editor-instance-wrapper>"),df=S("<div class=notice role=status>"),uf=S('<div class=app-shell><header id=header><div class=brand><h3>Althread</h3></div><div class=actions><div class=action-group><div class=split-button></div></div><span class=actions-separator></span><button type=button class="vscode-button icon-only"title="Copy a link to this file"aria-label="Copy a link to this file"><i class="codicon codicon-link"></i></button><button type=button class="vscode-button icon-only"><i></i></button><button type=button class="vscode-button icon-only theme-toggle-button"aria-label="Toggle theme"><i class="codicon codicon-color-mode"></i></button></div></header><div class=content-wrapper>'),ff=S('<button type=button class="vscode-button primary"><i class="codicon codicon-debug-stop"></i><span>Stop');et.start();const Vi=`${li}+Enter`,Wi=`${li}+Shift+Enter`,hf=6e3,Bi=e=>e.startsWith("deps/"),gf=(e,t)=>{if(!tt(e,t))return t;const n=t.lastIndexOf("."),i=n>0?t.slice(0,n):t,r=n>0?t.slice(n):"";let a=2;for(;tt(e,`${i}-${a}${r}`);)a++;return`${i}-${a}${r}`},mf=(e,t,n)=>{let i=e;for(const r of t.split("/").filter(Boolean))if(i=i?.find(a=>a.name===r&&a.type==="directory")?.children,!i)return!1;return i.some(r=>r.name===n)},Je={isOpen:!1,content:"",fileName:""};function pf(){const e=lf(),t=Mo(),[n,i]=F(jo()),[r,a]=F([]),[l,o]=F(null),[s,d]=F(Go()),[u,c]=F(null),[f,y]=F(t?"help":"explorer"),[k,O]=F(!1);let p=.2,$;const b=()=>($=Te.useContext(),null),w=()=>{p=$.sizes()[0],$.setSizes([0,1]),O(!0)},P=A=>{y(A),k()&&($.setSizes([p,1-p]),O(!1))},E=A=>{!k()&&f()===A?w():P(A)},[j,te]=F(Zn(Pe.RESULTS_LAYOUT,{position:"right"}).position),G=()=>{const A=j()==="right"?"bottom":"right";te(A),Kn(Pe.RESULTS_LAYOUT,{position:A})},N=A=>qr(n(),A.id)||A.name,M=Zu(n),{activeFile:I,openFiles:D}=M,U=Ro({theme:s(),load:({path:A})=>je(A),save:({path:A},X)=>Ae(A,X),getWorkspace:()=>ji(n()),onWorkspaceChange:A=>{for(const[X,ce]of Object.entries(A))Ae(X,ce)},onNavigate:(A,{line:X,character:ce})=>h(A,X+1,ce+1)});ge(()=>{const A=I();if(A){const X=N(A);U.open({id:A.id,path:X,readOnly:Bi(X)})}else U.open(null);U.retain(new Set(D().map(({id:X})=>X)))}),ge(Ue(Nn,()=>U.refresh(),{defer:!0}));const h=(A,X,ce)=>{if(!M.openPath(A)){_(`${A} was not found: it was moved or deleted.`);return}X&&U.goTo(X,ce)},v=Ku(n,i,o,M.openFile,r,a),x=(A,X)=>v.handleNewFile(gf(n(),A),"",X),T=()=>I()?.name.endsWith(".alt")??!1,[C,R]=F(null);let q;const _=A=>{clearTimeout(q),R(A),q=setTimeout(()=>R(null),hf)};Se(()=>clearTimeout(q));const z=async()=>{const A=I();if(!A)return;const X=je(N(A)),ce=rf({fileName:A.name,content:X});try{await navigator.clipboard.writeText(ce)}catch{window.prompt("Copy this link:",ce);return}_(/^\s*import\s*[{[]/m.test(X)?`Link copied. It contains ${A.name}, but not the files that it imports.`:`Link copied. It opens a copy of ${A.name}.`)},W=Ho({getProgram:()=>{const A=I();if(!A||!T())return null;const X=N(A);return{source:je(X),filePath:X,files:ji(n())}}}),V=A=>{A==="run"?W.run():A==="check"?W.check():W.startSteps()},[Z,ne]=F(null),[ve,ae]=F(null);ge(Ue([W.inspected,W.stepStatus],()=>ze(()=>{ne(null),ae(null)}),{defer:!0}));const pe=ee(()=>{const A=I();if(!A)return null;const X=N(A);return W.changedFiles().includes(X)?null:X});ge(()=>{const A=Z()??ve()??(W.inspected()?.state.locals??[]).flatMap(({name:ce,pid:Xe,location:xe})=>xe?[{...xe,label:`${ce}#${Xe}`}]:[]),X=pe();U.highlight(A.filter(({file:ce})=>ce===X))}),ge(Ue(W.inspected,A=>{const X=W.currentStep();if(!X||!A||W.pickedState()!==null)return;const ce=A.state.locals.find(({pid:Xe})=>Xe===X.pid)?.location??X.lines[0];ce&&ce.file===me(pe)&&U.revealLine(ce.line)}));const fe=(A,X)=>I()?T()?X?`${A} (${X})`:A:`${A} — only .alt files can be executed`:`${A} — open a file first`,Oe=ee(()=>{Nn();const A=I();return A!==null&&je(N(A))===on});Ot(()=>{const A=X=>{!(ai?X.metaKey:X.ctrlKey)||X.key!=="Enter"||X.altKey||(X.preventDefault(),X.stopPropagation(),V(X.shiftKey?"check":"run"))};window.addEventListener("keydown",A,!0),Se(()=>window.removeEventListener("keydown",A,!0))});const Ie=()=>{if(I())return;const A=n();M.openPath("main.alt")||A.length===1&&A[0].type==="file"&&M.openFile(A[0])};Ot(()=>{if(!e){Ie();return}of();const{fileName:A,content:X}=e,ce=tt(n(),A);ce?.type!=="file"?x(A,X):[X,on].includes(je(A))?(Ae(A,X),M.openFile(ce)):gt({isOpen:!0,content:X,fileName:A})}),ge(()=>Uo(n())),ge(()=>{const A=s();document.documentElement.dataset.theme=A,document.body.dataset.theme=A,U.setTheme(A)});const[Ne,ke]=F({isOpen:!1,sourcePaths:[],destPath:"",conflictingName:""}),rt=()=>ke({isOpen:!1,sourcePaths:[],destPath:"",conflictingName:""}),[Ze,at]=F({isOpen:!1,paths:[]}),[Qe,ht]=F(Je),[lt,gt]=F(Je),vn=()=>{const{sourcePaths:A,destPath:X,conflictingName:ce}=Ne();for(const Xe of A)v.handleMoveWithReplacement(Xe,X,ce);rt()},Ft=()=>{for(const A of Ze().paths)v.handleDeleteEntry(A);at({isOpen:!1,paths:[]})},si=(A,X)=>{const ce=I();ce&&T()&&!Bi(N(ce))?ht({isOpen:!0,content:A,fileName:X}):x(X,A)},ci=()=>{const{content:A}=Qe();ht(Je);const X=I();X&&Ae(N(X),A)},L=()=>{const{fileName:A,content:X}=Qe();ht(Je),x(A,X)},J=()=>{const{fileName:A,content:X}=lt();gt(Je),Ae(A,X),M.openPath(A)},re=()=>{const{fileName:A,content:X}=lt();gt(Je),x(A,X)},ye=()=>{gt(Je),Ie()},ot=()=>{P("explorer"),c({type:"file",parentPath:""})},Me=A=>(()=>{var X=sf(),ce=X.firstChild,Xe=ce.nextSibling;return X.$$click=()=>V(A.action),g(Xe,()=>A.label),Y(xe=>{var st=!!A.primary,mt=!T()||W.busy()!==null,It=fe(A.label,A.shortcut),pt=`codicon codicon-${A.icon}`;return st!==xe.e&&X.classList.toggle("primary",xe.e=st),mt!==xe.t&&(X.disabled=xe.t=mt),It!==xe.a&&K(X,"title",xe.a=It),pt!==xe.o&&ue(ce,xe.o=pt),xe},{e:void 0,t:void 0,a:void 0,o:void 0}),X})();return(()=>{var A=uf(),X=A.firstChild,ce=X.firstChild,Xe=ce.firstChild,xe=ce.nextSibling,st=xe.firstChild,mt=st.firstChild,It=st.nextSibling,pt=It.nextSibling,kt=pt.nextSibling,Br=kt.firstChild,di=kt.nextSibling,ui=X.nextSibling;return g(ce,m(Jl,{}),Xe),g(st,m(Q,{get when(){return!W.busy()},get fallback(){return(()=>{var le=ff();return le.$$click=()=>W.cancel(),le})()},get children(){return m(Me,{action:"run",label:"Run",icon:"play",shortcut:Vi,primary:!0})}}),mt),g(mt,m(Me,{action:"check",label:"Check",icon:"workspace-trusted",shortcut:Wi}),null),g(mt,m(es,{exec:W}),null),g(st,m(Me,{action:"step",label:"Step",icon:"debug-step-over"}),null),pt.$$click=z,kt.$$click=G,di.$$click=()=>{const le=s()==="dark"?"light":"dark";Xo(le),d(le)},g(ui,m(Yu,{get activeView(){return f()},get collapsed(){return k()},onSelect:E}),null),g(ui,m(Te,{id:"content",get children(){return[m(b,{}),m(Te.Panel,{initialSize:.2,minSize:.12,collapsible:!0,collapsedSize:0,onCollapse:()=>O(!0),onExpand:()=>O(!1),style:{overflow:"hidden"},get children(){return m(Q,{get when(){return!k()},get children(){return m(Hu,{get files(){return n()},onFileSelect:le=>M.openPath(le),get onNewFile(){return v.handleNewFile},get onNewFolder(){return v.handleNewFolder},get onMoveEntry(){return v.handleMoveEntry},get onRenameEntry(){return v.handleRenameEntry},get onDeleteEntry(){return v.handleDeleteEntry},get onCopyEntry(){return v.handleCopyEntry},get onFileUpload(){return v.handleFileUpload},get activeFile(){return I()},getFilePath:N,get selectedFiles(){return r()},onSelectionChange:a,get creationError(){return l()},setCreationError:o,checkNameConflict:(le,Ge)=>mf(n(),le,Ge),showConfirmDialog:(le,Ge,Nt)=>ke({isOpen:!0,sourcePaths:le,destPath:Ge,conflictingName:Nt}),showDeleteConfirmDialog:le=>at({isOpen:!0,paths:le}),get globalFileCreation(){return u()},setGlobalFileCreation:c,setFileSystem:i,onLoadExample:si,get activeView(){return f()}})}})}}),m(Te.Handle,{class:"Resizable-handle","aria-label":"Resize the sidebar"}),m(Te.Panel,{initialSize:.8,minSize:.4,class:"main-panel",get children(){return m(Te,{get orientation(){return j()==="right"?"horizontal":"vertical"},class:"main-layout",get children(){return[m(Te.Panel,{class:"editor-panel",initialSize:.58,minSize:.2,get children(){return[m(Fo,{get openFiles(){return D()},get activeFile(){return I()},getFilePath:N,get onTabClick(){return M.openFile},get onTabClose(){return M.closeFile}}),m(Q,{get when(){return I()!==null},get fallback(){return m(Ao,{onNewFile:ot})},get children(){var le=cf(),Ge=U.ref;return typeof Ge=="function"?Fe(Ge,le):U.ref=le,le}})]}}),m(Te.Handle,{class:"Resizable-handle","aria-label":"Resize the results"}),m(Te.Panel,{class:"right-panel",initialSize:.42,minSize:.2,get children(){return m(Bd,{exec:W,get layout(){return j()},get theme(){return s()},get canExecute(){return T()},get suggestCheck(){return Oe()},shortcuts:{run:Vi,check:Wi},onExecute:V,onOpenLine:h,onPreviewLines:ne,onEdgeLines:ae})}})]}})}})]}}),null),g(A,m(Q,{get when(){return C()},get children(){var le=df();return g(le,C),le}}),null),g(A,m(ao,{get isOpen(){return Ne().isOpen},title:"Replace Existing Item",message:"An item with this name already exists in the destination folder. Do you want to replace it?",get fileName(){return Ne().conflictingName},onConfirm:vn,onCancel:rt}),null),g(A,m(lo,{get isOpen(){return Ze().isOpen},get paths(){return Ze().paths},onConfirm:Ft,onCancel:()=>at({isOpen:!1,paths:[]})}),null),g(A,m(Pi,{get isOpen(){return Qe().isOpen},get detail(){return`Replace the content of the current file, or open “${Qe().fileName}” in a new file.`},onLoadInCurrent:ci,onLoadInNew:L,onCancel:()=>ht(Je)}),null),g(A,m(Pi,{get isOpen(){return lt().isOpen},onLoadInCurrent:J,onLoadInNew:re,onCancel:ye,title:"Shared Link Import",message:"A file with the same name already exists. What should the editor do with the shared content?",get detail(){return`Replace ${lt().fileName} or create a new file with a unique name.`},currentLabel:"Replace File",newLabel:"Create Copy"}),null),Y(le=>{var Ge=s(),Nt=!I(),fi=j()==="right"?"Move the results below the editor":"Move the results to the right of the editor",hi=j()==="right"?"Move the results below the editor":"Move the results to the right of the editor",gi=`codicon codicon-${j()==="right"?"layout-panel":"layout-sidebar-right"}`,mi=`Switch to ${s()==="dark"?"light":"dark"} theme`;return Ge!==le.e&&K(A,"data-theme",le.e=Ge),Nt!==le.t&&(pt.disabled=le.t=Nt),fi!==le.a&&K(kt,"title",le.a=fi),hi!==le.o&&K(kt,"aria-label",le.o=hi),gi!==le.i&&ue(Br,le.i=gi),mi!==le.n&&K(di,"title",le.n=mi),le},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),A})()}be(["click"]);const Yi=Yn(()=>De(()=>import("./Tutorial-DFAp5K3V.js"),__vite__mapDeps([13,1,14]))),vf=()=>{const e=br();return Ot(()=>{e("/",{replace:!0})}),null},Hi=document.getElementById("app");Hi&&dl(()=>m(Hl,{get children(){return[m(Ut,{path:"/tutorials",component:Yi}),m(Ut,{path:"/tutorials/:stepName",component:Yi}),m(Ut,{path:"/",component:pf}),m(Ut,{path:"*all",component:vf})]}}),Hi);export{Zt as C,se as F,Jl as L,Q as S,De as _,br as a,ee as b,F as c,ge as d,Se as e,Ro as f,m as g,Te as h,g as i,Y as j,Fe as k,Go as l,$e as m,ue as n,Ot as o,Xo as p,wf as q,me as r,K as s,S as t,$f as u,Io as v,et as w,be as x,Ue as y};
