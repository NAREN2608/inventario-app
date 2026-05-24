(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[774],{2898:function(e,t,a){"use strict";a.d(t,{Z:function(){return i}});var r=a(2265),s={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let o=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),i=(e,t)=>{let a=(0,r.forwardRef)(({color:a="currentColor",size:i=24,strokeWidth:n=2,absoluteStrokeWidth:l,className:c="",children:d,...u},p)=>(0,r.createElement)("svg",{ref:p,...s,width:i,height:i,stroke:a,strokeWidth:l?24*Number(n)/Number(i):n,className:["lucide",`lucide-${o(e)}`,c].join(" "),...u},[...t.map(([e,t])=>(0,r.createElement)(e,t)),...Array.isArray(d)?d:[d]]));return a.displayName=`${e}`,a}},2442:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]])},7619:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]])},6264:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Loader2",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]])},3116:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("RefreshCcw",[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"14sxne"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16",key:"1hlbsb"}],["path",{d:"M16 16h5v5",key:"ccwih5"}]])},2549:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])},8885:function(e,t,a){Promise.resolve().then(a.bind(a,426))},426:function(e,t,a){"use strict";a.r(t),a.d(t,{default:function(){return y}});var r=a(7437),s=a(2265),o=a(9407),i=a(9148),n=a(5925),l=a(6264),c=a(2442),d=a(2549),u=a(3116),p=a(7619),m=a(7042);let f=[{value:"",label:"Todas"},{value:"PENDIENTE",label:"Pendientes"},{value:"CONFIRMADA",label:"Confirmadas"},{value:"CANCELADA",label:"Canceladas"}];function h(e){let{estado:t}=e;return(0,r.jsx)("span",{className:(0,m.Z)("text-xs font-bold px-2 py-1 rounded-lg","CONFIRMADA"===t&&"bg-green-100 text-green-700","CANCELADA"===t&&"bg-red-100 text-red-700","PENDIENTE"===t&&"bg-yellow-100 text-yellow-700"),children:t})}function g(e){let{preventa:t,onActualizar:a}=e,[u,p]=(0,s.useState)(!1);async function m(e){p(!0);try{await o.Ou.actualizarEstado(t.id,e),n.default.success("Preventa actualizada"),a()}catch(e){var r,s;n.default.error((null===(s=e.response)||void 0===s?void 0:null===(r=s.data)||void 0===r?void 0:r.error)||"No se pudo actualizar")}finally{p(!1)}}return(0,r.jsxs)("div",{className:"card fade-in",children:[(0,r.jsxs)("div",{className:"flex items-start justify-between gap-3",children:[(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2 flex-wrap",children:[(0,r.jsx)("h2",{className:"font-bold text-gray-900",children:t.nombreCliente}),(0,r.jsx)(h,{estado:t.estado})]}),(0,r.jsx)("p",{className:"text-xs text-gray-400 mt-1",children:(0,i.formatFecha)(t.creadoEn)}),(t.telefono||t.direccion)&&(0,r.jsx)("p",{className:"text-sm text-gray-500 mt-2",children:[t.telefono,t.direccion].filter(Boolean).join(" - ")})]}),(0,r.jsxs)("div",{className:"text-right flex-shrink-0",children:[(0,r.jsx)("p",{className:"text-lg font-bold text-brand-600",children:(0,i.formatMoneda)(t.total)}),(0,r.jsxs)("p",{className:"text-xs text-gray-400",children:[t.detalles.length," item(s)"]})]})]}),(0,r.jsxs)("div",{className:"mt-4 pt-3 border-t border-gray-100 space-y-2",children:[t.detalles.map(e=>(0,r.jsxs)("div",{className:"flex items-center justify-between gap-3 text-sm",children:[(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsx)("p",{className:"font-medium text-gray-800 truncate",children:e.producto.nombre}),(0,r.jsxs)("p",{className:"text-xs text-gray-400",children:["x",e.cantidad," - ",(0,i.formatMoneda)(e.precioUnit)," c/u"]})]}),(0,r.jsx)("p",{className:"font-semibold text-gray-900 flex-shrink-0",children:(0,i.formatMoneda)(parseFloat(e.precioUnit)*e.cantidad)})]},e.id)),t.notas&&(0,r.jsxs)("p",{className:"text-xs text-gray-400 italic pt-1",children:["Nota: ",t.notas]})]}),"PENDIENTE"===t.estado&&(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-2 mt-4",children:[(0,r.jsxs)("button",{onClick:()=>m("CONFIRMADA"),disabled:u,className:"btn-primary h-11 text-sm",children:[u?(0,r.jsx)(l.Z,{className:"w-4 h-4 animate-spin"}):(0,r.jsx)(c.Z,{className:"w-4 h-4"}),"Confirmar"]}),(0,r.jsxs)("button",{onClick:()=>m("CANCELADA"),disabled:u,className:"btn-secondary h-11 text-sm text-red-600",children:[(0,r.jsx)(d.Z,{className:"w-4 h-4"}),"Cancelar"]})]})]})}function y(){let[e,t]=(0,s.useState)([]),[a,i]=(0,s.useState)(""),[l,c]=(0,s.useState)(!0),d=(0,s.useCallback)(async()=>{c(!0);try{let e=a?{estado:a}:void 0,{data:r}=await o.Ou.listar(e);t(r)}catch(e){n.default.error("Error cargando preventas")}finally{c(!1)}},[a]);return(0,s.useEffect)(()=>{d()},[d]),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-start justify-between gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h1",{className:"text-xl font-bold text-gray-900",children:"Preventas"}),(0,r.jsx)("p",{className:"text-sm text-gray-500",children:"Solicitudes recibidas desde el catalogo virtual"})]}),(0,r.jsx)("button",{onClick:d,className:"p-2 rounded-xl bg-white border border-gray-100 text-gray-500",children:(0,r.jsx)(u.Z,{className:"w-5 h-5"})})]}),(0,r.jsx)("div",{className:"flex gap-2 overflow-x-auto pb-1",children:f.map(e=>(0,r.jsx)("button",{onClick:()=>i(e.value),className:(0,m.Z)("px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap border",a===e.value?"bg-brand-600 border-brand-600 text-white":"bg-white border-gray-100 text-gray-600"),children:e.label},e.value))}),l?(0,r.jsx)("div",{className:"space-y-3",children:[void 0,void 0,void 0,void 0].map((e,t)=>(0,r.jsx)("div",{className:"card h-28 animate-pulse bg-gray-100"},t))}):0===e.length?(0,r.jsxs)("div",{className:"text-center py-16",children:[(0,r.jsx)(p.Z,{className:"w-12 h-12 text-gray-200 mx-auto mb-3"}),(0,r.jsx)("p",{className:"text-gray-400 font-medium",children:"No hay preventas para mostrar"})]}):(0,r.jsx)("div",{className:"space-y-2",children:e.map(e=>(0,r.jsx)(g,{preventa:e,onActualizar:d},e.id))})]})}},9407:function(e,t,a){"use strict";a.d(t,{E3:function(){return i},Ik:function(){return o},Ou:function(){return d},Sl:function(){return u},Ty:function(){return n},kv:function(){return s},vD:function(){return c},zm:function(){return l}});let r=a(6379).Z.create({baseURL:"",timeout:15e3});r.interceptors.request.use(e=>{{let t=localStorage.getItem("token");t&&(e.headers.Authorization="Bearer ".concat(t))}return e}),r.interceptors.response.use(e=>e,e=>{var t;return(null===(t=e.response)||void 0===t?void 0:t.status)===401&&(localStorage.removeItem("token"),localStorage.removeItem("usuario"),window.location.href="/login"),Promise.reject(e)}),t.ZP=r;let s={login:e=>r.post("/api/auth/login",e),registrarNegocio:e=>r.post("/api/auth/registrar-negocio",e),me:()=>r.get("/api/auth/me"),crearUsuario:e=>r.post("/api/auth/usuarios",e),listarUsuarios:()=>r.get("/api/auth/usuarios"),actualizarUsuario:(e,t)=>r.patch("/api/auth/usuarios/".concat(e),t)},o={listar:e=>r.get("/api/productos",{params:e}),obtener:e=>r.get("/api/productos/".concat(e)),crear:e=>r.post("/api/productos",e,{headers:{"Content-Type":"multipart/form-data"}}),actualizar:(e,t)=>r.put("/api/productos/".concat(e),t,{headers:{"Content-Type":"multipart/form-data"}}),eliminar:e=>r.delete("/api/productos/".concat(e)),categorias:()=>r.get("/api/productos/categorias")},i={crear:e=>r.post("/api/ventas",e),listar:e=>r.get("/api/ventas",{params:e}),obtener:e=>r.get("/api/ventas/".concat(e))},n={listar:e=>r.get("/api/clientes",{params:e}),obtener:e=>r.get("/api/clientes/".concat(e)),crear:e=>r.post("/api/clientes",e),actualizar:(e,t)=>r.put("/api/clientes/".concat(e),t),eliminar:e=>r.delete("/api/clientes/".concat(e))},l={listar:e=>r.get("/api/rutas",{params:e}),obtener:e=>r.get("/api/rutas/".concat(e)),crear:e=>r.post("/api/rutas",e),actualizar:(e,t)=>r.put("/api/rutas/".concat(e),t),eliminar:e=>r.delete("/api/rutas/".concat(e))},c={resumen:()=>r.get("/api/dashboard/resumen")},d={listar:e=>r.get("/api/preventas",{params:e}),actualizarEstado:(e,t)=>r.patch("/api/preventas/".concat(e,"/estado"),{estado:t})},u={catalogo:e=>r.get("/api/public/catalogo/".concat(e)),crearPreventa:e=>r.post("/api/public/preventas",e)}},9148:function(e,t,a){"use strict";a.r(t),a.d(t,{AuthProvider:function(){return l},formatFecha:function(){return u},formatMoneda:function(){return d},useAuth:function(){return c}});var r=a(7437),s=a(2265),o=a(4033),i=a(9407);let n=(0,s.createContext)(null);function l(e){let{children:t}=e,[a,l]=(0,s.useState)(null),[c,d]=(0,s.useState)(!0),u=(0,o.useRouter)();async function p(e,t){let{data:a}=await i.kv.login({email:e,password:t});return localStorage.setItem("token",a.token),localStorage.setItem("usuario",JSON.stringify(a.usuario)),l(a.usuario),"admin"===a.usuario.rol?u.push("/admin/dashboard"):u.push("/trabajador/venta"),a.usuario}return(0,s.useEffect)(()=>{let e=localStorage.getItem("token"),t=localStorage.getItem("usuario");if(e&&t)try{l(JSON.parse(t))}catch(e){localStorage.clear()}d(!1)},[]),(0,r.jsx)(n.Provider,{value:{usuario:a,cargando:c,login:p,logout:function(){localStorage.removeItem("token"),localStorage.removeItem("usuario"),l(null),u.push("/login")}},children:t})}function c(){let e=(0,s.useContext)(n);if(!e)throw Error("useAuth debe usarse dentro de AuthProvider");return e}function d(e){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(e)}function u(e){return new Date(e).toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}},4033:function(e,t,a){e.exports=a(5313)},7042:function(e,t,a){"use strict";t.Z=function(){for(var e,t,a=0,r="",s=arguments.length;a<s;a++)(e=arguments[a])&&(t=function e(t){var a,r,s="";if("string"==typeof t||"number"==typeof t)s+=t;else if("object"==typeof t){if(Array.isArray(t)){var o=t.length;for(a=0;a<o;a++)t[a]&&(r=e(t[a]))&&(s&&(s+=" "),s+=r)}else for(r in t)t[r]&&(s&&(s+=" "),s+=r)}return s}(e))&&(r&&(r+=" "),r+=t);return r}},5925:function(e,t,a){"use strict";let r,s;a.r(t),a.d(t,{CheckmarkIcon:function(){return G},ErrorIcon:function(){return J},LoaderIcon:function(){return W},ToastBar:function(){return el},ToastIcon:function(){return ea},Toaster:function(){return ep},default:function(){return em},resolveValue:function(){return k},toast:function(){return _},useToaster:function(){return U},useToasterStore:function(){return L}});var o,i=a(2265);let n={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,u=/\n+/g,p=(e,t)=>{let a="",r="",s="";for(let o in e){let i=e[o];"@"==o[0]?"i"==o[1]?a=o+" "+i+";":r+="f"==o[1]?p(i,o):o+"{"+p(i,"k"==o[1]?"":t)+"}":"object"==typeof i?r+=p(i,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=i&&(o="-"==o[1]?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),s+=p.p?p.p(o,i):o+":"+i+";")}return a+(t&&s?t+"{"+s+"}":s)+r},m={},f=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+f(e[a]);return t}return e},h=(e,t,a,r,s)=>{var o;let i=f(e),n=m[i]||(m[i]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(i));if(!m[n]){let t=i!==e?e:(e=>{let t,a,r=[{}];for(;t=c.exec(e.replace(d,""));)t[4]?r.shift():t[3]?(a=t[3].replace(u," ").trim(),r.unshift(r[0][a]=r[0][a]||{})):r[0][t[1]]=t[2].replace(u," ").trim();return r[0]})(e);m[n]=p(s?{["@keyframes "+n]:t}:t,a?"":"."+n)}let l=a&&m.g;return a&&(m.g=m[n]),o=m[n],l?t.data=t.data.replace(l,o):-1===t.data.indexOf(o)&&(t.data=r?o+t.data:t.data+o),n},g=(e,t,a)=>e.reduce((e,r,s)=>{let o=t[s];if(o&&o.call){let e=o(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+r+(null==o?"":o)},"");function y(e){let t=this||{},a=e.call?e(t.p):e;return h(a.unshift?a.raw?g(a,[].slice.call(arguments,1),t.p):a.reduce((e,a)=>Object.assign(e,a&&a.call?a(t.p):a),{}):a,l(t.target),t.g,t.o,t.k)}y.bind({g:1});let x,b,v,w=y.bind({k:1});function N(e,t){let a=this||{};return function(){let r=arguments;function s(o,i){let n=Object.assign({},o),l=n.className||s.className;a.p=Object.assign({theme:b&&b()},n),a.o=/go\d/.test(l),n.className=y.apply(a,r)+(l?" "+l:""),t&&(n.ref=i);let c=e;return e[0]&&(c=n.as||e,delete n.as),v&&c[0]&&v(n),x(c,n)}return t?t(s):s}}var j=e=>"function"==typeof e,k=(e,t)=>j(e)?e(t):e,E=(r=0,()=>(++r).toString()),C=()=>{if(void 0===s&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");s=!e||e.matches}return s},A="default",I=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return I(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:s}=t;return{...e,toasts:e.toasts.map(e=>e.id===s||void 0===s?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let o=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+o}))}}},D=[],O={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},S={},M=(e,t=A)=>{S[t]=I(S[t]||O,e),D.forEach(([e,a])=>{e===t&&a(S[t])})},z=e=>Object.keys(S).forEach(t=>M(e,t)),Z=e=>Object.keys(S).find(t=>S[t].toasts.some(t=>t.id===e)),$=(e=A)=>t=>{M(t,e)},P={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},L=(e={},t=A)=>{let[a,r]=(0,i.useState)(S[t]||O),s=(0,i.useRef)(S[t]);(0,i.useEffect)(()=>(s.current!==S[t]&&r(S[t]),D.push([t,r]),()=>{let e=D.findIndex(([e])=>e===t);e>-1&&D.splice(e,1)}),[t]);let o=a.toasts.map(t=>{var a,r,s;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(r=e[t.type])?void 0:r.duration)||(null==e?void 0:e.duration)||P[t.type],style:{...e.style,...null==(s=e[t.type])?void 0:s.style,...t.style}}});return{...a,toasts:o}},T=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||E()}),F=e=>(t,a)=>{let r=T(t,e,a);return $(r.toasterId||Z(r.id))({type:2,toast:r}),r.id},_=(e,t)=>F("blank")(e,t);_.error=F("error"),_.success=F("success"),_.loading=F("loading"),_.custom=F("custom"),_.dismiss=(e,t)=>{let a={type:3,toastId:e};t?$(t)(a):z(a)},_.dismissAll=e=>_.dismiss(void 0,e),_.remove=(e,t)=>{let a={type:4,toastId:e};t?$(t)(a):z(a)},_.removeAll=e=>_.remove(void 0,e),_.promise=(e,t,a)=>{let r=_.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let s=t.success?k(t.success,e):void 0;return s?_.success(s,{id:r,...a,...null==a?void 0:a.success}):_.dismiss(r),e}).catch(e=>{let s=t.error?k(t.error,e):void 0;s?_.error(s,{id:r,...a,...null==a?void 0:a.error}):_.dismiss(r)}),e};var R=1e3,U=(e,t="default")=>{let{toasts:a,pausedAt:r}=L(e,t),s=(0,i.useRef)(new Map).current,o=(0,i.useCallback)((e,t=R)=>{if(s.has(e))return;let a=setTimeout(()=>{s.delete(e),n({type:4,toastId:e})},t);s.set(e,a)},[]);(0,i.useEffect)(()=>{if(r)return;let e=Date.now(),s=a.map(a=>{if(a.duration===1/0)return;let r=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(r<0){a.visible&&_.dismiss(a.id);return}return setTimeout(()=>_.dismiss(a.id,t),r)});return()=>{s.forEach(e=>e&&clearTimeout(e))}},[a,r,t]);let n=(0,i.useCallback)($(t),[t]),l=(0,i.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,i.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),d=(0,i.useCallback)(()=>{r&&n({type:6,time:Date.now()})},[r,n]),u=(0,i.useCallback)((e,t)=>{let{reverseOrder:r=!1,gutter:s=8,defaultPosition:o}=t||{},i=a.filter(t=>(t.position||o)===(e.position||o)&&t.height),n=i.findIndex(t=>t.id===e.id),l=i.filter((e,t)=>t<n&&e.visible).length;return i.filter(e=>e.visible).slice(...r?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+s,0)},[a]);return(0,i.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)o(e.id,e.removeDelay);else{let t=s.get(e.id);t&&(clearTimeout(t),s.delete(e.id))}})},[a,o]),{toasts:a,handlers:{updateHeight:c,startPause:l,endPause:d,calculateOffset:u}}},H=w`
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
}`,J=N("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${H} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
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
`,W=N("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${V} 1s linear infinite;
`,X=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Y=w`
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
}`,G=N("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${X} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Y} 0.2s ease-out forwards;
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
`,K=N("div")`
  position: absolute;
`,Q=N("div")`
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
}`,et=N("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ee} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,ea=({toast:e})=>{let{icon:t,type:a,iconTheme:r}=e;return void 0!==t?"string"==typeof t?i.createElement(et,null,t):t:"blank"===a?null:i.createElement(Q,null,i.createElement(W,{...r}),"loading"!==a&&i.createElement(K,null,"error"===a?i.createElement(J,{...r}):i.createElement(G,{...r})))},er=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,es=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,eo=N("div")`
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
`,ei=N("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,en=(e,t)=>{let a=e.includes("top")?1:-1,[r,s]=C()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[er(a),es(a)];return{animation:t?`${w(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${w(s)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=i.memo(({toast:e,position:t,style:a,children:r})=>{let s=e.height?en(e.position||t||"top-center",e.visible):{opacity:0},o=i.createElement(ea,{toast:e}),n=i.createElement(ei,{...e.ariaProps},k(e.message,e));return i.createElement(eo,{className:e.className,style:{...s,...a,...e.style}},"function"==typeof r?r({icon:o,message:n}):i.createElement(i.Fragment,null,o,n))});o=i.createElement,p.p=void 0,x=o,b=void 0,v=void 0;var ec=({id:e,className:t,style:a,onHeightUpdate:r,children:s})=>{let o=i.useCallback(t=>{if(t){let a=()=>{r(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return i.createElement("div",{ref:o,className:t,style:a},s)},ed=(e,t)=>{let a=e.includes("top"),r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:C()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...r}},eu=y`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:r,children:s,toasterId:o,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:d}=U(a,o);return i.createElement("div",{"data-rht-toaster":o||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(a=>{let o=a.position||t,n=ed(o,d.calculateOffset(a,{reverseOrder:e,gutter:r,defaultPosition:t}));return i.createElement(ec,{id:a.id,key:a.id,onHeightUpdate:d.updateHeight,className:a.visible?eu:"",style:n},"custom"===a.type?k(a.message,a):s?s(a):i.createElement(el,{toast:a,position:o}))}))},em=_}},function(e){e.O(0,[211,971,938,744],function(){return e(e.s=8885)}),_N_E=e.O()}]);