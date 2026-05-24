(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[586],{4136:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Pen",[["path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",key:"5qss01"}]])},9883:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]])},1827:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]])},1138:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]])},2549:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])},2417:function(e,t,a){Promise.resolve().then(a.bind(a,6059))},6059:function(e,t,a){"use strict";a.r(t),a.d(t,{default:function(){return b}});var r=a(7437),s=a(2265),i=a(9407),o=a(9148),n=a(1396),l=a.n(n),c=a(5925),u=a(4322),d=a(4136),p=a(1138),m=a(9883),f=a(1827),h=a(2549),g=a(7042);function x(e){let{stock:t}=e;return 0===t?(0,r.jsx)("span",{className:"badge-stock-cero",children:"Sin stock"}):t<5?(0,r.jsxs)("span",{className:"badge-stock-bajo",children:[t," unid."]}):(0,r.jsxs)("span",{className:"badge-stock-ok",children:[t," unid."]})}function y(e){let{producto:t,onEliminar:a}=e,[n,m]=(0,s.useState)(!1);async function f(){if(confirm('\xbfDesactivar "'.concat(t.nombre,'"?'))){m(!0);try{await i.Ik.eliminar(t.id),c.default.success("Producto desactivado"),a(t.id)}catch(e){c.default.error("Error al eliminar")}finally{m(!1)}}}return(0,r.jsxs)("div",{className:"card flex gap-3 fade-in",children:[(0,r.jsx)("div",{className:"w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden",children:t.fotoUrl?(0,r.jsx)("img",{src:"".concat("").concat(t.fotoUrl),alt:t.nombre,className:"w-full h-full object-cover"}):(0,r.jsx)("div",{className:"w-full h-full flex items-center justify-center",children:(0,r.jsx)(u.Z,{className:"w-6 h-6 text-gray-300"})})}),(0,r.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,r.jsxs)("div",{className:"flex items-start justify-between gap-2",children:[(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsx)("p",{className:"font-semibold text-gray-900 text-sm leading-tight truncate",children:t.nombre}),t.categoria&&(0,r.jsx)("span",{className:"text-xs text-gray-400",children:t.categoria})]}),(0,r.jsx)(x,{stock:t.stock})]}),(0,r.jsxs)("div",{className:"flex items-center justify-between mt-2",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{className:"text-base font-bold text-brand-600",children:(0,o.formatMoneda)(t.precioVenta)}),(0,r.jsxs)("p",{className:"text-xs text-gray-400",children:["Costo: ",(0,o.formatMoneda)(t.precioCompra)," \xb7 Ganancia: ",t.pctGanancia,"%"]})]}),(0,r.jsxs)("div",{className:"flex gap-1",children:[(0,r.jsx)(l(),{href:"/admin/productos/".concat(t.id,"/editar"),className:"p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-colors",children:(0,r.jsx)(d.Z,{className:"w-4 h-4"})}),(0,r.jsx)("button",{onClick:f,disabled:n,className:"p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50",children:(0,r.jsx)(p.Z,{className:"w-4 h-4"})})]})]})]})]})}function b(){let[e,t]=(0,s.useState)([]),[a,o]=(0,s.useState)(""),[n,d]=(0,s.useState)(""),[p,x]=(0,s.useState)([]),[b,v]=(0,s.useState)(!0),[j,w]=(0,s.useState)(1),[k,N]=(0,s.useState)(0),E=(0,s.useCallback)(async()=>{v(!0);try{let e={pagina:j,limite:20};a&&(e.q=a),n&&(e.categoria=n);let{data:r}=await i.Ik.listar(e);t(r.data),N(r.total)}catch(e){c.default.error("Error cargando productos")}finally{v(!1)}},[a,n,j]);function C(e){t(t=>t.filter(t=>t.id!==e)),N(e=>e-1)}return(0,s.useEffect)(()=>{E()},[E]),(0,s.useEffect)(()=>{i.Ik.categorias().then(e=>{let{data:t}=e;return x(t)}).catch(()=>{})},[]),(0,s.useEffect)(()=>{w(1)},[a,n]),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h1",{className:"text-xl font-bold text-gray-900",children:"Inventario"}),(0,r.jsxs)("p",{className:"text-sm text-gray-500",children:[k," productos"]})]}),(0,r.jsxs)(l(),{href:"/admin/productos/nuevo",className:"btn-primary px-4 py-2.5 text-sm",children:[(0,r.jsx)(m.Z,{className:"w-4 h-4"}),"Nuevo"]})]}),(0,r.jsxs)("div",{className:"relative",children:[(0,r.jsx)(f.Z,{className:"absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"}),(0,r.jsx)("input",{type:"search",placeholder:"Buscar producto...",value:a,onChange:e=>o(e.target.value),className:"input-field pl-10"}),a&&(0,r.jsx)("button",{onClick:()=>o(""),className:"absolute right-3 top-1/2 -translate-y-1/2",children:(0,r.jsx)(h.Z,{className:"w-4 h-4 text-gray-400"})})]}),p.length>0&&(0,r.jsxs)("div",{className:"flex gap-2 scroll-x pb-1",children:[(0,r.jsx)("button",{onClick:()=>d(""),className:(0,g.Z)("px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0",n?"bg-white border border-gray-200 text-gray-600":"bg-brand-600 text-white"),children:"Todas"}),p.map(e=>(0,r.jsx)("button",{onClick:()=>d(e===n?"":e),className:(0,g.Z)("px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0",n===e?"bg-brand-600 text-white":"bg-white border border-gray-200 text-gray-600"),children:e},e))]}),b?(0,r.jsx)("div",{className:"space-y-3",children:[void 0,void 0,void 0,void 0,void 0].map((e,t)=>(0,r.jsx)("div",{className:"card h-24 animate-pulse bg-gray-100"},t))}):0===e.length?(0,r.jsxs)("div",{className:"text-center py-16",children:[(0,r.jsx)(u.Z,{className:"w-12 h-12 text-gray-200 mx-auto mb-3"}),(0,r.jsx)("p",{className:"text-gray-400 font-medium",children:"No hay productos"}),(0,r.jsx)(l(),{href:"/admin/productos/nuevo",className:"text-brand-600 text-sm mt-2 inline-block",children:"Crear el primero"})]}):(0,r.jsx)("div",{className:"space-y-3",children:e.map(e=>(0,r.jsx)(y,{producto:e,onEliminar:C},e.id))}),k>20&&(0,r.jsxs)("div",{className:"flex justify-center gap-2 py-4",children:[(0,r.jsx)("button",{onClick:()=>w(e=>Math.max(1,e-1)),disabled:1===j,className:"btn-secondary px-4 py-2 text-sm disabled:opacity-40",children:"Anterior"}),(0,r.jsxs)("span",{className:"flex items-center text-sm text-gray-500",children:[j," / ",Math.ceil(k/20)]}),(0,r.jsx)("button",{onClick:()=>w(e=>e+1),disabled:j>=Math.ceil(k/20),className:"btn-secondary px-4 py-2 text-sm disabled:opacity-40",children:"Siguiente"})]})]})}},9407:function(e,t,a){"use strict";a.d(t,{E3:function(){return o},Ik:function(){return i},Ou:function(){return u},Sl:function(){return d},Ty:function(){return n},kv:function(){return s},vD:function(){return c},zm:function(){return l}});let r=a(6379).Z.create({baseURL:"",timeout:15e3});r.interceptors.request.use(e=>{{let t=localStorage.getItem("token");t&&(e.headers.Authorization="Bearer ".concat(t))}return e}),r.interceptors.response.use(e=>e,e=>{var t;return(null===(t=e.response)||void 0===t?void 0:t.status)===401&&(localStorage.removeItem("token"),localStorage.removeItem("usuario"),window.location.href="/login"),Promise.reject(e)}),t.ZP=r;let s={login:e=>r.post("/api/auth/login",e),registrarNegocio:e=>r.post("/api/auth/registrar-negocio",e),me:()=>r.get("/api/auth/me"),crearUsuario:e=>r.post("/api/auth/usuarios",e),listarUsuarios:()=>r.get("/api/auth/usuarios"),actualizarUsuario:(e,t)=>r.patch("/api/auth/usuarios/".concat(e),t)},i={listar:e=>r.get("/api/productos",{params:e}),obtener:e=>r.get("/api/productos/".concat(e)),crear:e=>r.post("/api/productos",e,{headers:{"Content-Type":"multipart/form-data"}}),actualizar:(e,t)=>r.put("/api/productos/".concat(e),t,{headers:{"Content-Type":"multipart/form-data"}}),eliminar:e=>r.delete("/api/productos/".concat(e)),categorias:()=>r.get("/api/productos/categorias")},o={crear:e=>r.post("/api/ventas",e),listar:e=>r.get("/api/ventas",{params:e}),obtener:e=>r.get("/api/ventas/".concat(e))},n={listar:e=>r.get("/api/clientes",{params:e}),obtener:e=>r.get("/api/clientes/".concat(e)),crear:e=>r.post("/api/clientes",e),actualizar:(e,t)=>r.put("/api/clientes/".concat(e),t),eliminar:e=>r.delete("/api/clientes/".concat(e))},l={listar:e=>r.get("/api/rutas",{params:e}),obtener:e=>r.get("/api/rutas/".concat(e)),crear:e=>r.post("/api/rutas",e),actualizar:(e,t)=>r.put("/api/rutas/".concat(e),t),eliminar:e=>r.delete("/api/rutas/".concat(e))},c={resumen:()=>r.get("/api/dashboard/resumen")},u={listar:e=>r.get("/api/preventas",{params:e}),actualizarEstado:(e,t)=>r.patch("/api/preventas/".concat(e,"/estado"),{estado:t})},d={catalogo:e=>r.get("/api/public/catalogo/".concat(e)),crearPreventa:e=>r.post("/api/public/preventas",e)}},9148:function(e,t,a){"use strict";a.r(t),a.d(t,{AuthProvider:function(){return l},formatFecha:function(){return d},formatMoneda:function(){return u},useAuth:function(){return c}});var r=a(7437),s=a(2265),i=a(4033),o=a(9407);let n=(0,s.createContext)(null);function l(e){let{children:t}=e,[a,l]=(0,s.useState)(null),[c,u]=(0,s.useState)(!0),d=(0,i.useRouter)();async function p(e,t){let{data:a}=await o.kv.login({email:e,password:t});return localStorage.setItem("token",a.token),localStorage.setItem("usuario",JSON.stringify(a.usuario)),l(a.usuario),"admin"===a.usuario.rol?d.push("/admin/dashboard"):d.push("/trabajador/venta"),a.usuario}return(0,s.useEffect)(()=>{let e=localStorage.getItem("token"),t=localStorage.getItem("usuario");if(e&&t)try{l(JSON.parse(t))}catch(e){localStorage.clear()}u(!1)},[]),(0,r.jsx)(n.Provider,{value:{usuario:a,cargando:c,login:p,logout:function(){localStorage.removeItem("token"),localStorage.removeItem("usuario"),l(null),d.push("/login")}},children:t})}function c(){let e=(0,s.useContext)(n);if(!e)throw Error("useAuth debe usarse dentro de AuthProvider");return e}function u(e){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(e)}function d(e){return new Date(e).toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}},7042:function(e,t,a){"use strict";t.Z=function(){for(var e,t,a=0,r="",s=arguments.length;a<s;a++)(e=arguments[a])&&(t=function e(t){var a,r,s="";if("string"==typeof t||"number"==typeof t)s+=t;else if("object"==typeof t){if(Array.isArray(t)){var i=t.length;for(a=0;a<i;a++)t[a]&&(r=e(t[a]))&&(s&&(s+=" "),s+=r)}else for(r in t)t[r]&&(s&&(s+=" "),s+=r)}return s}(e))&&(r&&(r+=" "),r+=t);return r}},5925:function(e,t,a){"use strict";let r,s;a.r(t),a.d(t,{CheckmarkIcon:function(){return K},ErrorIcon:function(){return V},LoaderIcon:function(){return J},ToastBar:function(){return el},ToastIcon:function(){return ea},Toaster:function(){return ep},default:function(){return em},resolveValue:function(){return N},toast:function(){return F},useToaster:function(){return q},useToasterStore:function(){return T}});var i,o=a(2265);let n={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,u=/\/\*[^]*?\*\/|  +/g,d=/\n+/g,p=(e,t)=>{let a="",r="",s="";for(let i in e){let o=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+o+";":r+="f"==i[1]?p(o,i):i+"{"+p(o,"k"==i[1]?"":t)+"}":"object"==typeof o?r+=p(o,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=o&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),s+=p.p?p.p(i,o):i+":"+o+";")}return a+(t&&s?t+"{"+s+"}":s)+r},m={},f=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+f(e[a]);return t}return e},h=(e,t,a,r,s)=>{var i;let o=f(e),n=m[o]||(m[o]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(o));if(!m[n]){let t=o!==e?e:(e=>{let t,a,r=[{}];for(;t=c.exec(e.replace(u,""));)t[4]?r.shift():t[3]?(a=t[3].replace(d," ").trim(),r.unshift(r[0][a]=r[0][a]||{})):r[0][t[1]]=t[2].replace(d," ").trim();return r[0]})(e);m[n]=p(s?{["@keyframes "+n]:t}:t,a?"":"."+n)}let l=a&&m.g;return a&&(m.g=m[n]),i=m[n],l?t.data=t.data.replace(l,i):-1===t.data.indexOf(i)&&(t.data=r?i+t.data:t.data+i),n},g=(e,t,a)=>e.reduce((e,r,s)=>{let i=t[s];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+r+(null==i?"":i)},"");function x(e){let t=this||{},a=e.call?e(t.p):e;return h(a.unshift?a.raw?g(a,[].slice.call(arguments,1),t.p):a.reduce((e,a)=>Object.assign(e,a&&a.call?a(t.p):a),{}):a,l(t.target),t.g,t.o,t.k)}x.bind({g:1});let y,b,v,j=x.bind({k:1});function w(e,t){let a=this||{};return function(){let r=arguments;function s(i,o){let n=Object.assign({},i),l=n.className||s.className;a.p=Object.assign({theme:b&&b()},n),a.o=/go\d/.test(l),n.className=x.apply(a,r)+(l?" "+l:""),t&&(n.ref=o);let c=e;return e[0]&&(c=n.as||e,delete n.as),v&&c[0]&&v(n),y(c,n)}return t?t(s):s}}var k=e=>"function"==typeof e,N=(e,t)=>k(e)?e(t):e,E=(r=0,()=>(++r).toString()),C=()=>{if(void 0===s&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");s=!e||e.matches}return s},S="default",I=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return I(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:s}=t;return{...e,toasts:e.toasts.map(e=>e.id===s||void 0===s?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},Z=[],O={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},A={},D=(e,t=S)=>{A[t]=I(A[t]||O,e),Z.forEach(([e,a])=>{e===t&&a(A[t])})},M=e=>Object.keys(A).forEach(t=>D(e,t)),P=e=>Object.keys(A).find(t=>A[t].toasts.some(t=>t.id===e)),$=(e=S)=>t=>{D(t,e)},z={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},T=(e={},t=S)=>{let[a,r]=(0,o.useState)(A[t]||O),s=(0,o.useRef)(A[t]);(0,o.useEffect)(()=>(s.current!==A[t]&&r(A[t]),Z.push([t,r]),()=>{let e=Z.findIndex(([e])=>e===t);e>-1&&Z.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,r,s;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(r=e[t.type])?void 0:r.duration)||(null==e?void 0:e.duration)||z[t.type],style:{...e.style,...null==(s=e[t.type])?void 0:s.style,...t.style}}});return{...a,toasts:i}},_=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||E()}),L=e=>(t,a)=>{let r=_(t,e,a);return $(r.toasterId||P(r.id))({type:2,toast:r}),r.id},F=(e,t)=>L("blank")(e,t);F.error=L("error"),F.success=L("success"),F.loading=L("loading"),F.custom=L("custom"),F.dismiss=(e,t)=>{let a={type:3,toastId:e};t?$(t)(a):M(a)},F.dismissAll=e=>F.dismiss(void 0,e),F.remove=(e,t)=>{let a={type:4,toastId:e};t?$(t)(a):M(a)},F.removeAll=e=>F.remove(void 0,e),F.promise=(e,t,a)=>{let r=F.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let s=t.success?N(t.success,e):void 0;return s?F.success(s,{id:r,...a,...null==a?void 0:a.success}):F.dismiss(r),e}).catch(e=>{let s=t.error?N(t.error,e):void 0;s?F.error(s,{id:r,...a,...null==a?void 0:a.error}):F.dismiss(r)}),e};var U=1e3,q=(e,t="default")=>{let{toasts:a,pausedAt:r}=T(e,t),s=(0,o.useRef)(new Map).current,i=(0,o.useCallback)((e,t=U)=>{if(s.has(e))return;let a=setTimeout(()=>{s.delete(e),n({type:4,toastId:e})},t);s.set(e,a)},[]);(0,o.useEffect)(()=>{if(r)return;let e=Date.now(),s=a.map(a=>{if(a.duration===1/0)return;let r=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(r<0){a.visible&&F.dismiss(a.id);return}return setTimeout(()=>F.dismiss(a.id,t),r)});return()=>{s.forEach(e=>e&&clearTimeout(e))}},[a,r,t]);let n=(0,o.useCallback)($(t),[t]),l=(0,o.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,o.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),u=(0,o.useCallback)(()=>{r&&n({type:6,time:Date.now()})},[r,n]),d=(0,o.useCallback)((e,t)=>{let{reverseOrder:r=!1,gutter:s=8,defaultPosition:i}=t||{},o=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),n=o.findIndex(t=>t.id===e.id),l=o.filter((e,t)=>t<n&&e.visible).length;return o.filter(e=>e.visible).slice(...r?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+s,0)},[a]);return(0,o.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=s.get(e.id);t&&(clearTimeout(t),s.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:c,startPause:l,endPause:u,calculateOffset:d}}},H=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,R=j`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,B=j`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,V=w("div")`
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
    animation: ${R} 0.15s ease-out forwards;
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
    animation: ${B} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,G=j`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,J=w("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${G} 1s linear infinite;
`,X=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Y=j`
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
}`,K=w("div")`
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
`,Q=w("div")`
  position: absolute;
`,W=w("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,ee=j`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,et=w("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ee} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,ea=({toast:e})=>{let{icon:t,type:a,iconTheme:r}=e;return void 0!==t?"string"==typeof t?o.createElement(et,null,t):t:"blank"===a?null:o.createElement(W,null,o.createElement(J,{...r}),"loading"!==a&&o.createElement(Q,null,"error"===a?o.createElement(V,{...r}):o.createElement(K,{...r})))},er=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,es=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,ei=w("div")`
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
`,eo=w("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,en=(e,t)=>{let a=e.includes("top")?1:-1,[r,s]=C()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[er(a),es(a)];return{animation:t?`${j(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${j(s)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=o.memo(({toast:e,position:t,style:a,children:r})=>{let s=e.height?en(e.position||t||"top-center",e.visible):{opacity:0},i=o.createElement(ea,{toast:e}),n=o.createElement(eo,{...e.ariaProps},N(e.message,e));return o.createElement(ei,{className:e.className,style:{...s,...a,...e.style}},"function"==typeof r?r({icon:i,message:n}):o.createElement(o.Fragment,null,i,n))});i=o.createElement,p.p=void 0,y=i,b=void 0,v=void 0;var ec=({id:e,className:t,style:a,onHeightUpdate:r,children:s})=>{let i=o.useCallback(t=>{if(t){let a=()=>{r(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return o.createElement("div",{ref:i,className:t,style:a},s)},eu=(e,t)=>{let a=e.includes("top"),r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:C()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...r}},ed=x`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:r,children:s,toasterId:i,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:u}=q(a,i);return o.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:u.startPause,onMouseLeave:u.endPause},c.map(a=>{let i=a.position||t,n=eu(i,u.calculateOffset(a,{reverseOrder:e,gutter:r,defaultPosition:t}));return o.createElement(ec,{id:a.id,key:a.id,onHeightUpdate:u.updateHeight,className:a.visible?ed:"",style:n},"custom"===a.type?N(a.message,a):s?s(a):o.createElement(el,{toast:a,position:i}))}))},em=F}},function(e){e.O(0,[211,475,971,938,744],function(){return e(e.s=2417)}),_N_E=e.O()}]);