(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[823],{2898:function(e,t,a){"use strict";a.d(t,{Z:function(){return o}});var r=a(2265),s={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let i=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),o=(e,t)=>{let a=(0,r.forwardRef)(({color:a="currentColor",size:o=24,strokeWidth:n=2,absoluteStrokeWidth:l,className:c="",children:d,...u},p)=>(0,r.createElement)("svg",{ref:p,...s,width:o,height:o,stroke:a,strokeWidth:l?24*Number(n)/Number(o):n,className:["lucide",`lucide-${i(e)}`,c].join(" "),...u},[...t.map(([e,t])=>(0,r.createElement)(e,t)),...Array.isArray(d)?d:[d]]));return a.displayName=`${e}`,a}},1351:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("CalendarDays",[["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",ry:"2",key:"eu3xkr"}],["line",{x1:"16",x2:"16",y1:"2",y2:"6",key:"m3sa8f"}],["line",{x1:"8",x2:"8",y1:"2",y2:"6",key:"18kwsl"}],["line",{x1:"3",x2:"21",y1:"10",y2:"10",key:"xt86sb"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]])},7619:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]])},9910:function(e,t,a){Promise.resolve().then(a.bind(a,9745))},9745:function(e,t,a){"use strict";a.r(t),a.d(t,{default:function(){return f}});var r=a(7437),s=a(2265),i=a(9407),o=a(9148),n=a(2898);/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let l=(0,n.Z)("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]),c=(0,n.Z)("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var d=a(1351),u=a(7619),p=a(5925);function m(e){var t,a;let{venta:i}=e,[n,d]=(0,s.useState)(!1);return(0,r.jsxs)("div",{className:"card fade-in",children:[(0,r.jsx)("button",{className:"w-full text-left",onClick:()=>d(!n),children:(0,r.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,r.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,r.jsx)("div",{className:"flex items-center gap-2",children:(0,r.jsx)("p",{className:"font-semibold text-gray-900 text-sm",children:null!==(a=null===(t=i.cliente)||void 0===t?void 0:t.nombre)&&void 0!==a?a:"Cliente general"})}),(0,r.jsxs)("p",{className:"text-xs text-gray-400 mt-0.5",children:[i.usuario.nombre," \xb7 ",(0,o.formatFecha)(i.creadoEn)]})]}),(0,r.jsxs)("div",{className:"flex items-center gap-2 flex-shrink-0",children:[(0,r.jsxs)("div",{className:"text-right",children:[(0,r.jsx)("p",{className:"font-bold text-brand-600 text-sm",children:(0,o.formatMoneda)(i.total)}),(0,r.jsxs)("p",{className:"text-xs text-green-600",children:["+",(0,o.formatMoneda)(i.gananciaTotal)]})]}),n?(0,r.jsx)(l,{className:"w-4 h-4 text-gray-400"}):(0,r.jsx)(c,{className:"w-4 h-4 text-gray-400"})]})]})}),n&&(0,r.jsxs)("div",{className:"mt-3 pt-3 border-t border-gray-100 space-y-2",children:[i.detalles.map(e=>(0,r.jsxs)("div",{className:"flex items-center gap-3",children:[(0,r.jsx)("div",{className:"w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0",children:e.producto.fotoUrl?(0,r.jsx)("img",{src:"".concat("").concat(e.producto.fotoUrl),alt:e.producto.nombre,className:"w-full h-full object-cover"}):(0,r.jsx)("div",{className:"w-full h-full bg-gray-200"})}),(0,r.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,r.jsx)("p",{className:"text-sm font-medium text-gray-800 truncate",children:e.producto.nombre}),(0,r.jsxs)("p",{className:"text-xs text-gray-400",children:["x",e.cantidad," \xb7 ",(0,o.formatMoneda)(e.precioUnit)," c/u"]})]}),(0,r.jsx)("p",{className:"text-sm font-semibold text-gray-900 flex-shrink-0",children:(0,o.formatMoneda)(e.precioUnit*e.cantidad)})]},e.id)),i.notas&&(0,r.jsxs)("p",{className:"text-xs text-gray-400 pt-1 italic",children:["Nota: ",i.notas]})]})]})}function f(){let[e,t]=(0,s.useState)([]),[a,o]=(0,s.useState)(!0),[n,l]=(0,s.useState)(1),[c,f]=(0,s.useState)(0),[h,g]=(0,s.useState)(""),[x,y]=(0,s.useState)(""),v=(0,s.useCallback)(async()=>{o(!0);try{let e={pagina:n,limite:15};h&&(e.fechaDesde=h),x&&(e.fechaHasta=x);let{data:a}=await i.E3.listar(e);t(a.data),f(a.total)}catch(e){p.default.error("Error cargando ventas")}finally{o(!1)}},[n,h,x]);return(0,s.useEffect)(()=>{v()},[v]),(0,s.useEffect)(()=>{l(1)},[h,x]),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h1",{className:"text-xl font-bold text-gray-900",children:"Historial de ventas"}),(0,r.jsxs)("p",{className:"text-sm text-gray-500",children:[c," ventas registradas"]})]}),(0,r.jsxs)("div",{className:"card",children:[(0,r.jsxs)("p",{className:"text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2",children:[(0,r.jsx)(d.Z,{className:"w-3.5 h-3.5"})," Filtrar por fecha"]}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{className:"text-xs text-gray-500 mb-1 block",children:"Desde"}),(0,r.jsx)("input",{type:"date",value:h,onChange:e=>g(e.target.value),className:"input-field text-sm py-2"})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{className:"text-xs text-gray-500 mb-1 block",children:"Hasta"}),(0,r.jsx)("input",{type:"date",value:x,onChange:e=>y(e.target.value),className:"input-field text-sm py-2"})]})]}),(h||x)&&(0,r.jsx)("button",{onClick:()=>{g(""),y("")},className:"mt-2 text-xs text-brand-600 font-medium",children:"Limpiar filtros"})]}),a?(0,r.jsx)("div",{className:"space-y-3",children:[void 0,void 0,void 0,void 0,void 0].map((e,t)=>(0,r.jsx)("div",{className:"card h-20 animate-pulse bg-gray-100"},t))}):0===e.length?(0,r.jsxs)("div",{className:"text-center py-16",children:[(0,r.jsx)(u.Z,{className:"w-12 h-12 text-gray-200 mx-auto mb-3"}),(0,r.jsx)("p",{className:"text-gray-400 font-medium",children:"No hay ventas en este per\xedodo"})]}):(0,r.jsx)("div",{className:"space-y-2",children:e.map(e=>(0,r.jsx)(m,{venta:e},e.id))}),c>15&&(0,r.jsxs)("div",{className:"flex justify-center gap-2 py-4",children:[(0,r.jsx)("button",{onClick:()=>l(e=>Math.max(1,e-1)),disabled:1===n,className:"btn-secondary px-4 py-2 text-sm disabled:opacity-40",children:"Anterior"}),(0,r.jsxs)("span",{className:"flex items-center text-sm text-gray-500",children:[n," / ",Math.ceil(c/15)]}),(0,r.jsx)("button",{onClick:()=>l(e=>e+1),disabled:n>=Math.ceil(c/15),className:"btn-secondary px-4 py-2 text-sm disabled:opacity-40",children:"Siguiente"})]})]})}},9407:function(e,t,a){"use strict";a.d(t,{E3:function(){return o},Ik:function(){return i},Ou:function(){return d},Sl:function(){return u},Ty:function(){return n},kv:function(){return s},vD:function(){return c},zm:function(){return l}});let r=a(6379).Z.create({baseURL:"",timeout:15e3});r.interceptors.request.use(e=>{{let t=localStorage.getItem("token");t&&(e.headers.Authorization="Bearer ".concat(t))}return e}),r.interceptors.response.use(e=>e,e=>{var t;return(null===(t=e.response)||void 0===t?void 0:t.status)===401&&(localStorage.removeItem("token"),localStorage.removeItem("usuario"),window.location.href="/login"),Promise.reject(e)}),t.ZP=r;let s={login:e=>r.post("/api/auth/login",e),registrarNegocio:e=>r.post("/api/auth/registrar-negocio",e),me:()=>r.get("/api/auth/me"),crearUsuario:e=>r.post("/api/auth/usuarios",e),listarUsuarios:()=>r.get("/api/auth/usuarios"),actualizarUsuario:(e,t)=>r.patch("/api/auth/usuarios/".concat(e),t)},i={listar:e=>r.get("/api/productos",{params:e}),obtener:e=>r.get("/api/productos/".concat(e)),crear:e=>r.post("/api/productos",e,{headers:{"Content-Type":"multipart/form-data"}}),actualizar:(e,t)=>r.put("/api/productos/".concat(e),t,{headers:{"Content-Type":"multipart/form-data"}}),eliminar:e=>r.delete("/api/productos/".concat(e)),categorias:()=>r.get("/api/productos/categorias")},o={crear:e=>r.post("/api/ventas",e),listar:e=>r.get("/api/ventas",{params:e}),obtener:e=>r.get("/api/ventas/".concat(e))},n={listar:e=>r.get("/api/clientes",{params:e}),obtener:e=>r.get("/api/clientes/".concat(e)),crear:e=>r.post("/api/clientes",e),actualizar:(e,t)=>r.put("/api/clientes/".concat(e),t),eliminar:e=>r.delete("/api/clientes/".concat(e))},l={listar:e=>r.get("/api/rutas",{params:e}),obtener:e=>r.get("/api/rutas/".concat(e)),crear:e=>r.post("/api/rutas",e),actualizar:(e,t)=>r.put("/api/rutas/".concat(e),t),eliminar:e=>r.delete("/api/rutas/".concat(e))},c={resumen:()=>r.get("/api/dashboard/resumen")},d={listar:e=>r.get("/api/preventas",{params:e}),actualizarEstado:(e,t)=>r.patch("/api/preventas/".concat(e,"/estado"),{estado:t})},u={catalogo:e=>r.get("/api/public/catalogo/".concat(e)),crearPreventa:e=>r.post("/api/public/preventas",e)}},9148:function(e,t,a){"use strict";a.r(t),a.d(t,{AuthProvider:function(){return l},formatFecha:function(){return u},formatMoneda:function(){return d},useAuth:function(){return c}});var r=a(7437),s=a(2265),i=a(4033),o=a(9407);let n=(0,s.createContext)(null);function l(e){let{children:t}=e,[a,l]=(0,s.useState)(null),[c,d]=(0,s.useState)(!0),u=(0,i.useRouter)();async function p(e,t){let{data:a}=await o.kv.login({email:e,password:t});return localStorage.setItem("token",a.token),localStorage.setItem("usuario",JSON.stringify(a.usuario)),l(a.usuario),"admin"===a.usuario.rol?u.push("/admin/dashboard"):u.push("/trabajador/venta"),a.usuario}return(0,s.useEffect)(()=>{let e=localStorage.getItem("token"),t=localStorage.getItem("usuario");if(e&&t)try{l(JSON.parse(t))}catch(e){localStorage.clear()}d(!1)},[]),(0,r.jsx)(n.Provider,{value:{usuario:a,cargando:c,login:p,logout:function(){localStorage.removeItem("token"),localStorage.removeItem("usuario"),l(null),u.push("/login")}},children:t})}function c(){let e=(0,s.useContext)(n);if(!e)throw Error("useAuth debe usarse dentro de AuthProvider");return e}function d(e){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(e)}function u(e){return new Date(e).toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}},4033:function(e,t,a){e.exports=a(5313)},5925:function(e,t,a){"use strict";let r,s;a.r(t),a.d(t,{CheckmarkIcon:function(){return K},ErrorIcon:function(){return J},LoaderIcon:function(){return W},ToastBar:function(){return el},ToastIcon:function(){return ea},Toaster:function(){return ep},default:function(){return em},resolveValue:function(){return N},toast:function(){return U},useToaster:function(){return H},useToasterStore:function(){return L}});var i,o=a(2265);let n={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,u=/\n+/g,p=(e,t)=>{let a="",r="",s="";for(let i in e){let o=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+o+";":r+="f"==i[1]?p(o,i):i+"{"+p(o,"k"==i[1]?"":t)+"}":"object"==typeof o?r+=p(o,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=o&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),s+=p.p?p.p(i,o):i+":"+o+";")}return a+(t&&s?t+"{"+s+"}":s)+r},m={},f=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+f(e[a]);return t}return e},h=(e,t,a,r,s)=>{var i;let o=f(e),n=m[o]||(m[o]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(o));if(!m[n]){let t=o!==e?e:(e=>{let t,a,r=[{}];for(;t=c.exec(e.replace(d,""));)t[4]?r.shift():t[3]?(a=t[3].replace(u," ").trim(),r.unshift(r[0][a]=r[0][a]||{})):r[0][t[1]]=t[2].replace(u," ").trim();return r[0]})(e);m[n]=p(s?{["@keyframes "+n]:t}:t,a?"":"."+n)}let l=a&&m.g;return a&&(m.g=m[n]),i=m[n],l?t.data=t.data.replace(l,i):-1===t.data.indexOf(i)&&(t.data=r?i+t.data:t.data+i),n},g=(e,t,a)=>e.reduce((e,r,s)=>{let i=t[s];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+r+(null==i?"":i)},"");function x(e){let t=this||{},a=e.call?e(t.p):e;return h(a.unshift?a.raw?g(a,[].slice.call(arguments,1),t.p):a.reduce((e,a)=>Object.assign(e,a&&a.call?a(t.p):a),{}):a,l(t.target),t.g,t.o,t.k)}x.bind({g:1});let y,v,b,w=x.bind({k:1});function k(e,t){let a=this||{};return function(){let r=arguments;function s(i,o){let n=Object.assign({},i),l=n.className||s.className;a.p=Object.assign({theme:v&&v()},n),a.o=/go\d/.test(l),n.className=x.apply(a,r)+(l?" "+l:""),t&&(n.ref=o);let c=e;return e[0]&&(c=n.as||e,delete n.as),b&&c[0]&&b(n),y(c,n)}return t?t(s):s}}var j=e=>"function"==typeof e,N=(e,t)=>j(e)?e(t):e,C=(r=0,()=>(++r).toString()),E=()=>{if(void 0===s&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");s=!e||e.matches}return s},S="default",I=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return I(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:s}=t;return{...e,toasts:e.toasts.map(e=>e.id===s||void 0===s?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},M=[],$={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},D={},O=(e,t=S)=>{D[t]=I(D[t]||$,e),M.forEach(([e,a])=>{e===t&&a(D[t])})},z=e=>Object.keys(D).forEach(t=>O(e,t)),A=e=>Object.keys(D).find(t=>D[t].toasts.some(t=>t.id===e)),P=(e=S)=>t=>{O(t,e)},T={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},L=(e={},t=S)=>{let[a,r]=(0,o.useState)(D[t]||$),s=(0,o.useRef)(D[t]);(0,o.useEffect)(()=>(s.current!==D[t]&&r(D[t]),M.push([t,r]),()=>{let e=M.findIndex(([e])=>e===t);e>-1&&M.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,r,s;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(r=e[t.type])?void 0:r.duration)||(null==e?void 0:e.duration)||T[t.type],style:{...e.style,...null==(s=e[t.type])?void 0:s.style,...t.style}}});return{...a,toasts:i}},Z=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||C()}),_=e=>(t,a)=>{let r=Z(t,e,a);return P(r.toasterId||A(r.id))({type:2,toast:r}),r.id},U=(e,t)=>_("blank")(e,t);U.error=_("error"),U.success=_("success"),U.loading=_("loading"),U.custom=_("custom"),U.dismiss=(e,t)=>{let a={type:3,toastId:e};t?P(t)(a):z(a)},U.dismissAll=e=>U.dismiss(void 0,e),U.remove=(e,t)=>{let a={type:4,toastId:e};t?P(t)(a):z(a)},U.removeAll=e=>U.remove(void 0,e),U.promise=(e,t,a)=>{let r=U.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let s=t.success?N(t.success,e):void 0;return s?U.success(s,{id:r,...a,...null==a?void 0:a.success}):U.dismiss(r),e}).catch(e=>{let s=t.error?N(t.error,e):void 0;s?U.error(s,{id:r,...a,...null==a?void 0:a.error}):U.dismiss(r)}),e};var F=1e3,H=(e,t="default")=>{let{toasts:a,pausedAt:r}=L(e,t),s=(0,o.useRef)(new Map).current,i=(0,o.useCallback)((e,t=F)=>{if(s.has(e))return;let a=setTimeout(()=>{s.delete(e),n({type:4,toastId:e})},t);s.set(e,a)},[]);(0,o.useEffect)(()=>{if(r)return;let e=Date.now(),s=a.map(a=>{if(a.duration===1/0)return;let r=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(r<0){a.visible&&U.dismiss(a.id);return}return setTimeout(()=>U.dismiss(a.id,t),r)});return()=>{s.forEach(e=>e&&clearTimeout(e))}},[a,r,t]);let n=(0,o.useCallback)(P(t),[t]),l=(0,o.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,o.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),d=(0,o.useCallback)(()=>{r&&n({type:6,time:Date.now()})},[r,n]),u=(0,o.useCallback)((e,t)=>{let{reverseOrder:r=!1,gutter:s=8,defaultPosition:i}=t||{},o=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),n=o.findIndex(t=>t.id===e.id),l=o.filter((e,t)=>t<n&&e.visible).length;return o.filter(e=>e.visible).slice(...r?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+s,0)},[a]);return(0,o.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=s.get(e.id);t&&(clearTimeout(t),s.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:c,startPause:l,endPause:d,calculateOffset:u}}},R=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,B=w`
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

  animation: ${R} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${B} 0.15s ease-out forwards;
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
`,W=k("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${V} 1s linear infinite;
`,Y=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,G=w`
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
}`,K=k("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Y} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${G} 0.2s ease-out forwards;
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
`,Q=k("div")`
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
`,ea=({toast:e})=>{let{icon:t,type:a,iconTheme:r}=e;return void 0!==t?"string"==typeof t?o.createElement(et,null,t):t:"blank"===a?null:o.createElement(X,null,o.createElement(W,{...r}),"loading"!==a&&o.createElement(Q,null,"error"===a?o.createElement(J,{...r}):o.createElement(K,{...r})))},er=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,es=e=>`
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
`,eo=k("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,en=(e,t)=>{let a=e.includes("top")?1:-1,[r,s]=E()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[er(a),es(a)];return{animation:t?`${w(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${w(s)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=o.memo(({toast:e,position:t,style:a,children:r})=>{let s=e.height?en(e.position||t||"top-center",e.visible):{opacity:0},i=o.createElement(ea,{toast:e}),n=o.createElement(eo,{...e.ariaProps},N(e.message,e));return o.createElement(ei,{className:e.className,style:{...s,...a,...e.style}},"function"==typeof r?r({icon:i,message:n}):o.createElement(o.Fragment,null,i,n))});i=o.createElement,p.p=void 0,y=i,v=void 0,b=void 0;var ec=({id:e,className:t,style:a,onHeightUpdate:r,children:s})=>{let i=o.useCallback(t=>{if(t){let a=()=>{r(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return o.createElement("div",{ref:i,className:t,style:a},s)},ed=(e,t)=>{let a=e.includes("top"),r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:E()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...r}},eu=x`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:r,children:s,toasterId:i,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:d}=H(a,i);return o.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(a=>{let i=a.position||t,n=ed(i,d.calculateOffset(a,{reverseOrder:e,gutter:r,defaultPosition:t}));return o.createElement(ec,{id:a.id,key:a.id,onHeightUpdate:d.updateHeight,className:a.visible?eu:"",style:n},"custom"===a.type?N(a.message,a):s?s(a):o.createElement(el,{toast:a,position:i}))}))},em=U}},function(e){e.O(0,[211,971,938,744],function(){return e(e.s=9910)}),_N_E=e.O()}]);