(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[185],{7411:function(e,t,r){Promise.resolve().then(r.t.bind(r,1074,23)),Promise.resolve().then(r.bind(r,5925)),Promise.resolve().then(r.t.bind(r,3385,23)),Promise.resolve().then(r.bind(r,9148))},9407:function(e,t,r){"use strict";r.d(t,{E3:function(){return s},Ik:function(){return i},Ou:function(){return u},Sl:function(){return d},Ty:function(){return n},kv:function(){return o},vD:function(){return c},zm:function(){return l}});let a=r(6379).Z.create({baseURL:"",timeout:15e3});a.interceptors.request.use(e=>{{let t=localStorage.getItem("token");t&&(e.headers.Authorization="Bearer ".concat(t))}return e}),a.interceptors.response.use(e=>e,e=>{var t;return(null===(t=e.response)||void 0===t?void 0:t.status)===401&&(localStorage.removeItem("token"),localStorage.removeItem("usuario"),window.location.href="/login"),Promise.reject(e)}),t.ZP=a;let o={login:e=>a.post("/api/auth/login",e),registrarNegocio:e=>a.post("/api/auth/registrar-negocio",e),me:()=>a.get("/api/auth/me"),crearUsuario:e=>a.post("/api/auth/usuarios",e),listarUsuarios:()=>a.get("/api/auth/usuarios"),actualizarUsuario:(e,t)=>a.patch("/api/auth/usuarios/".concat(e),t)},i={listar:e=>a.get("/api/productos",{params:e}),obtener:e=>a.get("/api/productos/".concat(e)),crear:e=>a.post("/api/productos",e,{headers:{"Content-Type":"multipart/form-data"}}),actualizar:(e,t)=>a.put("/api/productos/".concat(e),t,{headers:{"Content-Type":"multipart/form-data"}}),eliminar:e=>a.delete("/api/productos/".concat(e)),categorias:()=>a.get("/api/productos/categorias")},s={crear:e=>a.post("/api/ventas",e),listar:e=>a.get("/api/ventas",{params:e}),obtener:e=>a.get("/api/ventas/".concat(e))},n={listar:e=>a.get("/api/clientes",{params:e}),obtener:e=>a.get("/api/clientes/".concat(e)),crear:e=>a.post("/api/clientes",e),actualizar:(e,t)=>a.put("/api/clientes/".concat(e),t),eliminar:e=>a.delete("/api/clientes/".concat(e))},l={listar:e=>a.get("/api/rutas",{params:e}),obtener:e=>a.get("/api/rutas/".concat(e)),crear:e=>a.post("/api/rutas",e),actualizar:(e,t)=>a.put("/api/rutas/".concat(e),t),eliminar:e=>a.delete("/api/rutas/".concat(e))},c={resumen:()=>a.get("/api/dashboard/resumen")},u={listar:e=>a.get("/api/preventas",{params:e}),actualizarEstado:(e,t)=>a.patch("/api/preventas/".concat(e,"/estado"),{estado:t})},d={catalogo:e=>a.get("/api/public/catalogo/".concat(e)),crearPreventa:e=>a.post("/api/public/preventas",e)}},9148:function(e,t,r){"use strict";r.r(t),r.d(t,{AuthProvider:function(){return l},formatFecha:function(){return d},formatMoneda:function(){return u},useAuth:function(){return c}});var a=r(7437),o=r(2265),i=r(4033),s=r(9407);let n=(0,o.createContext)(null);function l(e){let{children:t}=e,[r,l]=(0,o.useState)(null),[c,u]=(0,o.useState)(!0),d=(0,i.useRouter)();async function p(e,t){let{data:r}=await s.kv.login({email:e,password:t});return localStorage.setItem("token",r.token),localStorage.setItem("usuario",JSON.stringify(r.usuario)),l(r.usuario),"admin"===r.usuario.rol?d.push("/admin/dashboard"):d.push("/trabajador/venta"),r.usuario}return(0,o.useEffect)(()=>{let e=localStorage.getItem("token"),t=localStorage.getItem("usuario");if(e&&t)try{l(JSON.parse(t))}catch(e){localStorage.clear()}u(!1)},[]),(0,a.jsx)(n.Provider,{value:{usuario:r,cargando:c,login:p,logout:function(){localStorage.removeItem("token"),localStorage.removeItem("usuario"),l(null),d.push("/login")}},children:t})}function c(){let e=(0,o.useContext)(n);if(!e)throw Error("useAuth debe usarse dentro de AuthProvider");return e}function u(e){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(e)}function d(e){return new Date(e).toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}},3385:function(){},1074:function(e){e.exports={style:{fontFamily:"'__Inter_f367f3', '__Inter_Fallback_f367f3'",fontStyle:"normal"},className:"__className_f367f3",variable:"__variable_f367f3"}},4033:function(e,t,r){e.exports=r(5313)},5925:function(e,t,r){"use strict";let a,o;r.r(t),r.d(t,{CheckmarkIcon:function(){return Q},ErrorIcon:function(){return J},LoaderIcon:function(){return Y},ToastBar:function(){return el},ToastIcon:function(){return er},Toaster:function(){return ep},default:function(){return ef},resolveValue:function(){return I},toast:function(){return U},useToaster:function(){return R},useToasterStore:function(){return F}});var i,s=r(2265);let n={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,u=/\/\*[^]*?\*\/|  +/g,d=/\n+/g,p=(e,t)=>{let r="",a="",o="";for(let i in e){let s=e[i];"@"==i[0]?"i"==i[1]?r=i+" "+s+";":a+="f"==i[1]?p(s,i):i+"{"+p(s,"k"==i[1]?"":t)+"}":"object"==typeof s?a+=p(s,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=s&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=p.p?p.p(i,s):i+":"+s+";")}return r+(t&&o?t+"{"+o+"}":o)+a},f={},m=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+m(e[r]);return t}return e},g=(e,t,r,a,o)=>{var i;let s=m(e),n=f[s]||(f[s]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(s));if(!f[n]){let t=s!==e?e:(e=>{let t,r,a=[{}];for(;t=c.exec(e.replace(u,""));)t[4]?a.shift():t[3]?(r=t[3].replace(d," ").trim(),a.unshift(a[0][r]=a[0][r]||{})):a[0][t[1]]=t[2].replace(d," ").trim();return a[0]})(e);f[n]=p(o?{["@keyframes "+n]:t}:t,r?"":"."+n)}let l=r&&f.g;return r&&(f.g=f[n]),i=f[n],l?t.data=t.data.replace(l,i):-1===t.data.indexOf(i)&&(t.data=a?i+t.data:t.data+i),n},h=(e,t,r)=>e.reduce((e,a,o)=>{let i=t[o];if(i&&i.call){let e=i(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+a+(null==i?"":i)},"");function y(e){let t=this||{},r=e.call?e(t.p):e;return g(r.unshift?r.raw?h(r,[].slice.call(arguments,1),t.p):r.reduce((e,r)=>Object.assign(e,r&&r.call?r(t.p):r),{}):r,l(t.target),t.g,t.o,t.k)}y.bind({g:1});let b,v,x,w=y.bind({k:1});function k(e,t){let r=this||{};return function(){let a=arguments;function o(i,s){let n=Object.assign({},i),l=n.className||o.className;r.p=Object.assign({theme:v&&v()},n),r.o=/go\d/.test(l),n.className=y.apply(r,a)+(l?" "+l:""),t&&(n.ref=s);let c=e;return e[0]&&(c=n.as||e,delete n.as),x&&c[0]&&x(n),b(c,n)}return t?t(o):o}}var E=e=>"function"==typeof e,I=(e,t)=>E(e)?e(t):e,_=(a=0,()=>(++a).toString()),C=()=>{if(void 0===o&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");o=!e||e.matches}return o},S="default",O=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:a}=t;return O(e,{type:e.toasts.find(e=>e.id===a.id)?1:0,toast:a});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(e=>e.id===o||void 0===o?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},N=[],P={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},$={},D=(e,t=S)=>{$[t]=O($[t]||P,e),N.forEach(([e,r])=>{e===t&&r($[t])})},j=e=>Object.keys($).forEach(t=>D(e,t)),z=e=>Object.keys($).find(t=>$[t].toasts.some(t=>t.id===e)),A=(e=S)=>t=>{D(t,e)},T={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},F=(e={},t=S)=>{let[r,a]=(0,s.useState)($[t]||P),o=(0,s.useRef)($[t]);(0,s.useEffect)(()=>(o.current!==$[t]&&a($[t]),N.push([t,a]),()=>{let e=N.findIndex(([e])=>e===t);e>-1&&N.splice(e,1)}),[t]);let i=r.toasts.map(t=>{var r,a,o;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(a=e[t.type])?void 0:a.duration)||(null==e?void 0:e.duration)||T[t.type],style:{...e.style,...null==(o=e[t.type])?void 0:o.style,...t.style}}});return{...r,toasts:i}},L=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||_()}),M=e=>(t,r)=>{let a=L(t,e,r);return A(a.toasterId||z(a.id))({type:2,toast:a}),a.id},U=(e,t)=>M("blank")(e,t);U.error=M("error"),U.success=M("success"),U.loading=M("loading"),U.custom=M("custom"),U.dismiss=(e,t)=>{let r={type:3,toastId:e};t?A(t)(r):j(r)},U.dismissAll=e=>U.dismiss(void 0,e),U.remove=(e,t)=>{let r={type:4,toastId:e};t?A(t)(r):j(r)},U.removeAll=e=>U.remove(void 0,e),U.promise=(e,t,r)=>{let a=U.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let o=t.success?I(t.success,e):void 0;return o?U.success(o,{id:a,...r,...null==r?void 0:r.success}):U.dismiss(a),e}).catch(e=>{let o=t.error?I(t.error,e):void 0;o?U.error(o,{id:a,...r,...null==r?void 0:r.error}):U.dismiss(a)}),e};var H=1e3,R=(e,t="default")=>{let{toasts:r,pausedAt:a}=F(e,t),o=(0,s.useRef)(new Map).current,i=(0,s.useCallback)((e,t=H)=>{if(o.has(e))return;let r=setTimeout(()=>{o.delete(e),n({type:4,toastId:e})},t);o.set(e,r)},[]);(0,s.useEffect)(()=>{if(a)return;let e=Date.now(),o=r.map(r=>{if(r.duration===1/0)return;let a=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(a<0){r.visible&&U.dismiss(r.id);return}return setTimeout(()=>U.dismiss(r.id,t),a)});return()=>{o.forEach(e=>e&&clearTimeout(e))}},[r,a,t]);let n=(0,s.useCallback)(A(t),[t]),l=(0,s.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,s.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),u=(0,s.useCallback)(()=>{a&&n({type:6,time:Date.now()})},[a,n]),d=(0,s.useCallback)((e,t)=>{let{reverseOrder:a=!1,gutter:o=8,defaultPosition:i}=t||{},s=r.filter(t=>(t.position||i)===(e.position||i)&&t.height),n=s.findIndex(t=>t.id===e.id),l=s.filter((e,t)=>t<n&&e.visible).length;return s.filter(e=>e.visible).slice(...a?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+o,0)},[r]);return(0,s.useEffect)(()=>{r.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=o.get(e.id);t&&(clearTimeout(t),o.delete(e.id))}})},[r,i]),{toasts:r,handlers:{updateHeight:c,startPause:l,endPause:u,calculateOffset:d}}},B=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,Z=w`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,q=w`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,J=k("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${B} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${Z} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${q} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,V=w`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Y=k("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${V} 1s linear infinite;
`,G=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,K=w`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,Q=k("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${G} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${K} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,W=k("div")`
  position: absolute;
`,X=k("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,ee=w`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,et=k("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ee} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,er=({toast:e})=>{let{icon:t,type:r,iconTheme:a}=e;return void 0!==t?"string"==typeof t?s.createElement(et,null,t):t:"blank"===r?null:s.createElement(X,null,s.createElement(Y,{...a}),"loading"!==r&&s.createElement(W,null,"error"===r?s.createElement(J,{...a}):s.createElement(Q,{...a})))},ea=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,eo=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,ei=k("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,es=k("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,en=(e,t)=>{let r=e.includes("top")?1:-1,[a,o]=C()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[ea(r),eo(r)];return{animation:t?`${w(a)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${w(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=s.memo(({toast:e,position:t,style:r,children:a})=>{let o=e.height?en(e.position||t||"top-center",e.visible):{opacity:0},i=s.createElement(er,{toast:e}),n=s.createElement(es,{...e.ariaProps},I(e.message,e));return s.createElement(ei,{className:e.className,style:{...o,...r,...e.style}},"function"==typeof a?a({icon:i,message:n}):s.createElement(s.Fragment,null,i,n))});i=s.createElement,p.p=void 0,b=i,v=void 0,x=void 0;var ec=({id:e,className:t,style:r,onHeightUpdate:a,children:o})=>{let i=s.useCallback(t=>{if(t){let r=()=>{a(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,a]);return s.createElement("div",{ref:i,className:t,style:r},o)},eu=(e,t)=>{let r=e.includes("top"),a=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:C()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...r?{top:0}:{bottom:0},...a}},ed=y`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:a,children:o,toasterId:i,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:u}=R(r,i);return s.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:u.startPause,onMouseLeave:u.endPause},c.map(r=>{let i=r.position||t,n=eu(i,u.calculateOffset(r,{reverseOrder:e,gutter:a,defaultPosition:t}));return s.createElement(ec,{id:r.id,key:r.id,onHeightUpdate:u.updateHeight,className:r.visible?ed:"",style:n},"custom"===r.type?I(r.message,r):o?o(r):s.createElement(el,{toast:r,position:i}))}))},ef=U}},function(e){e.O(0,[211,971,938,744],function(){return e(e.s=7411)}),_N_E=e.O()}]);