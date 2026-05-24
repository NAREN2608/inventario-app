(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[427],{3505:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]])},5750:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]])},743:function(e,t,a){Promise.resolve().then(a.bind(a,1021))},1021:function(e,t,a){"use strict";a.r(t),a.d(t,{default:function(){return x}});var r=a(7437),o=a(2265),i=a(9407),s=a(9148),n=a(2898);/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let l=(0,n.Z)("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]),c=(0,n.Z)("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var d=a(3505);/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let u=(0,n.Z)("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);var p=a(4322),m=a(5750),f=a(1396),v=a.n(f),g=a(5925);function h(e){let{icon:t,label:a,valor:o,sub:i,color:s="green",href:n}=e,c=(0,r.jsxs)("div",{className:"card flex items-start gap-4 hover:shadow-md transition-shadow",children:[(0,r.jsx)("div",{className:"p-3 rounded-xl ".concat({green:"bg-green-50  text-green-600",blue:"bg-blue-50   text-blue-600",purple:"bg-purple-50 text-purple-600",orange:"bg-orange-50 text-orange-600",red:"bg-red-50    text-red-600"}[s]),children:(0,r.jsx)(t,{className:"w-5 h-5"})}),(0,r.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,r.jsx)("p",{className:"text-sm text-gray-500 font-medium",children:a}),(0,r.jsx)("p",{className:"text-xl font-bold text-gray-900 mt-0.5 truncate",children:o}),i&&(0,r.jsx)("p",{className:"text-xs text-gray-400 mt-0.5",children:i})]}),n&&(0,r.jsx)(l,{className:"w-4 h-4 text-gray-300 flex-shrink-0 mt-1"})]});return n?(0,r.jsx)(v(),{href:n,children:c}):c}function x(){var e,t,a,n,l,f,x,y,b,j,w,k,N,E,C,I,S,D,M,O,z,A;let{usuario:T}=(0,s.useAuth)(),[$,P]=(0,o.useState)(null),[Z,_]=(0,o.useState)(!0);return((0,o.useEffect)(()=>{i.vD.resumen().then(e=>{let{data:t}=e;return P(t)}).catch(()=>g.default.error("Error cargando el resumen")).finally(()=>_(!1))},[]),Z)?(0,r.jsx)("div",{className:"space-y-4",children:[void 0,void 0,void 0,void 0].map((e,t)=>(0,r.jsx)("div",{className:"card h-20 animate-pulse bg-gray-100"},t))}):(0,r.jsxs)("div",{className:"space-y-6 fade-in",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("h1",{className:"text-2xl font-bold text-gray-900",children:["Hola, ",null==T?void 0:null===(e=T.nombre)||void 0===e?void 0:e.split(" ")[0]," \uD83D\uDC4B"]}),(0,r.jsx)("p",{className:"text-gray-500 text-sm mt-1",children:new Date().toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long"})})]}),(null==$?void 0:null===(t=$.inventario)||void 0===t?void 0:t.stockBajo)>0&&(0,r.jsx)(v(),{href:"/admin/inventario?filtro=stockBajo",children:(0,r.jsxs)("div",{className:"bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center gap-3",children:[(0,r.jsx)(c,{className:"w-5 h-5 text-yellow-600 flex-shrink-0"}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("p",{className:"text-sm font-semibold text-yellow-800",children:[$.inventario.stockBajo," producto",$.inventario.stockBajo>1?"s":""," con stock bajo"]}),(0,r.jsx)("p",{className:"text-xs text-yellow-600",children:"Toca para ver el inventario"})]})]})}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{className:"text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3",children:"Hoy"}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsx)(h,{icon:d.Z,label:"Ventas",valor:null!==(N=null==$?void 0:null===(a=$.ventasHoy)||void 0===a?void 0:a.cantidad)&&void 0!==N?N:0,sub:"transacciones",color:"blue"}),(0,r.jsx)(h,{icon:u,label:"Ganancia",valor:(0,s.formatMoneda)(null!==(E=null==$?void 0:null===(n=$.ventasHoy)||void 0===n?void 0:n.ganancia)&&void 0!==E?E:0),sub:"Total: ".concat((0,s.formatMoneda)(null!==(C=null==$?void 0:null===(l=$.ventasHoy)||void 0===l?void 0:l.total)&&void 0!==C?C:0)),color:"green"})]})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{className:"text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3",children:"Este mes"}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsx)(h,{icon:d.Z,label:"Ventas",valor:null!==(I=null==$?void 0:null===(f=$.ventasMes)||void 0===f?void 0:f.cantidad)&&void 0!==I?I:0,sub:"transacciones",color:"purple"}),(0,r.jsx)(h,{icon:u,label:"Ganancia",valor:(0,s.formatMoneda)(null!==(S=null==$?void 0:null===(x=$.ventasMes)||void 0===x?void 0:x.ganancia)&&void 0!==S?S:0),sub:"Total: ".concat((0,s.formatMoneda)(null!==(D=null==$?void 0:null===(y=$.ventasMes)||void 0===y?void 0:y.total)&&void 0!==D?D:0)),color:"green"})]})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h2",{className:"text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3",children:"Inventario"}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsx)(h,{icon:p.Z,label:"Productos",valor:null!==(M=null==$?void 0:null===(b=$.inventario)||void 0===b?void 0:b.totalProductos)&&void 0!==M?M:0,sub:"activos",color:"orange",href:"/admin/inventario"}),(0,r.jsx)(h,{icon:m.Z,label:"Clientes",valor:null!==(O=null==$?void 0:$.totalClientes)&&void 0!==O?O:0,sub:"registrados",color:"blue",href:"/admin/clientes"})]}),(0,r.jsxs)("div",{className:"card mt-3",children:[(0,r.jsx)("p",{className:"text-sm text-gray-500 font-medium",children:"Valor del inventario"}),(0,r.jsx)("p",{className:"text-2xl font-bold text-gray-900 mt-1",children:(0,s.formatMoneda)(null!==(z=null==$?void 0:null===(j=$.inventario)||void 0===j?void 0:j.valorVenta)&&void 0!==z?z:0)}),(0,r.jsxs)("p",{className:"text-xs text-green-600 mt-1",children:["Ganancia latente: ",(0,s.formatMoneda)(null!==(A=null==$?void 0:null===(w=$.inventario)||void 0===w?void 0:w.gananciaLatente)&&void 0!==A?A:0)]})]})]}),(null==$?void 0:null===(k=$.ultimasVentas)||void 0===k?void 0:k.length)>0&&(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{className:"flex items-center justify-between mb-3",children:[(0,r.jsx)("h2",{className:"text-sm font-semibold text-gray-500 uppercase tracking-wider",children:"\xdaltimas ventas"}),(0,r.jsx)(v(),{href:"/admin/ventas",className:"text-xs text-brand-600 font-medium",children:"Ver todas"})]}),(0,r.jsx)("div",{className:"space-y-2",children:$.ultimasVentas.map(e=>{var t,a;return(0,r.jsxs)("div",{className:"card flex items-center justify-between py-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{className:"text-sm font-semibold text-gray-900",children:null!==(a=null===(t=e.cliente)||void 0===t?void 0:t.nombre)&&void 0!==a?a:"Cliente general"}),(0,r.jsxs)("p",{className:"text-xs text-gray-400",children:[e.usuario.nombre," \xb7 ",(0,s.formatFecha)(e.creadoEn)]})]}),(0,r.jsxs)("div",{className:"text-right",children:[(0,r.jsx)("p",{className:"text-sm font-bold text-brand-600",children:(0,s.formatMoneda)(e.total)}),(0,r.jsxs)("p",{className:"text-xs text-gray-400",children:[e.detalles.reduce((e,t)=>e+t.cantidad,0)," items"]})]})]},e.id)})})]})]})}},9407:function(e,t,a){"use strict";a.d(t,{E3:function(){return s},Ik:function(){return i},Ou:function(){return d},Sl:function(){return u},Ty:function(){return n},kv:function(){return o},vD:function(){return c},zm:function(){return l}});let r=a(6379).Z.create({baseURL:"",timeout:15e3});r.interceptors.request.use(e=>{{let t=localStorage.getItem("token");t&&(e.headers.Authorization="Bearer ".concat(t))}return e}),r.interceptors.response.use(e=>e,e=>{var t;return(null===(t=e.response)||void 0===t?void 0:t.status)===401&&(localStorage.removeItem("token"),localStorage.removeItem("usuario"),window.location.href="/login"),Promise.reject(e)}),t.ZP=r;let o={login:e=>r.post("/api/auth/login",e),registrarNegocio:e=>r.post("/api/auth/registrar-negocio",e),me:()=>r.get("/api/auth/me"),crearUsuario:e=>r.post("/api/auth/usuarios",e),listarUsuarios:()=>r.get("/api/auth/usuarios"),actualizarUsuario:(e,t)=>r.patch("/api/auth/usuarios/".concat(e),t)},i={listar:e=>r.get("/api/productos",{params:e}),obtener:e=>r.get("/api/productos/".concat(e)),crear:e=>r.post("/api/productos",e,{headers:{"Content-Type":"multipart/form-data"}}),actualizar:(e,t)=>r.put("/api/productos/".concat(e),t,{headers:{"Content-Type":"multipart/form-data"}}),eliminar:e=>r.delete("/api/productos/".concat(e)),categorias:()=>r.get("/api/productos/categorias")},s={crear:e=>r.post("/api/ventas",e),listar:e=>r.get("/api/ventas",{params:e}),obtener:e=>r.get("/api/ventas/".concat(e))},n={listar:e=>r.get("/api/clientes",{params:e}),obtener:e=>r.get("/api/clientes/".concat(e)),crear:e=>r.post("/api/clientes",e),actualizar:(e,t)=>r.put("/api/clientes/".concat(e),t),eliminar:e=>r.delete("/api/clientes/".concat(e))},l={listar:e=>r.get("/api/rutas",{params:e}),obtener:e=>r.get("/api/rutas/".concat(e)),crear:e=>r.post("/api/rutas",e),actualizar:(e,t)=>r.put("/api/rutas/".concat(e),t),eliminar:e=>r.delete("/api/rutas/".concat(e))},c={resumen:()=>r.get("/api/dashboard/resumen")},d={listar:e=>r.get("/api/preventas",{params:e}),actualizarEstado:(e,t)=>r.patch("/api/preventas/".concat(e,"/estado"),{estado:t})},u={catalogo:e=>r.get("/api/public/catalogo/".concat(e)),crearPreventa:e=>r.post("/api/public/preventas",e)}},9148:function(e,t,a){"use strict";a.r(t),a.d(t,{AuthProvider:function(){return l},formatFecha:function(){return u},formatMoneda:function(){return d},useAuth:function(){return c}});var r=a(7437),o=a(2265),i=a(4033),s=a(9407);let n=(0,o.createContext)(null);function l(e){let{children:t}=e,[a,l]=(0,o.useState)(null),[c,d]=(0,o.useState)(!0),u=(0,i.useRouter)();async function p(e,t){let{data:a}=await s.kv.login({email:e,password:t});return localStorage.setItem("token",a.token),localStorage.setItem("usuario",JSON.stringify(a.usuario)),l(a.usuario),"admin"===a.usuario.rol?u.push("/admin/dashboard"):u.push("/trabajador/venta"),a.usuario}return(0,o.useEffect)(()=>{let e=localStorage.getItem("token"),t=localStorage.getItem("usuario");if(e&&t)try{l(JSON.parse(t))}catch(e){localStorage.clear()}d(!1)},[]),(0,r.jsx)(n.Provider,{value:{usuario:a,cargando:c,login:p,logout:function(){localStorage.removeItem("token"),localStorage.removeItem("usuario"),l(null),u.push("/login")}},children:t})}function c(){let e=(0,o.useContext)(n);if(!e)throw Error("useAuth debe usarse dentro de AuthProvider");return e}function d(e){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(e)}function u(e){return new Date(e).toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}},5925:function(e,t,a){"use strict";let r,o;a.r(t),a.d(t,{CheckmarkIcon:function(){return Q},ErrorIcon:function(){return q},LoaderIcon:function(){return J},ToastBar:function(){return el},ToastIcon:function(){return ea},Toaster:function(){return ep},default:function(){return em},resolveValue:function(){return N},toast:function(){return L},useToaster:function(){return B},useToasterStore:function(){return Z}});var i,s=a(2265);let n={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,u=/\n+/g,p=(e,t)=>{let a="",r="",o="";for(let i in e){let s=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+s+";":r+="f"==i[1]?p(s,i):i+"{"+p(s,"k"==i[1]?"":t)+"}":"object"==typeof s?r+=p(s,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=s&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=p.p?p.p(i,s):i+":"+s+";")}return a+(t&&o?t+"{"+o+"}":o)+r},m={},f=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+f(e[a]);return t}return e},v=(e,t,a,r,o)=>{var i;let s=f(e),n=m[s]||(m[s]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(s));if(!m[n]){let t=s!==e?e:(e=>{let t,a,r=[{}];for(;t=c.exec(e.replace(d,""));)t[4]?r.shift():t[3]?(a=t[3].replace(u," ").trim(),r.unshift(r[0][a]=r[0][a]||{})):r[0][t[1]]=t[2].replace(u," ").trim();return r[0]})(e);m[n]=p(o?{["@keyframes "+n]:t}:t,a?"":"."+n)}let l=a&&m.g;return a&&(m.g=m[n]),i=m[n],l?t.data=t.data.replace(l,i):-1===t.data.indexOf(i)&&(t.data=r?i+t.data:t.data+i),n},g=(e,t,a)=>e.reduce((e,r,o)=>{let i=t[o];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+r+(null==i?"":i)},"");function h(e){let t=this||{},a=e.call?e(t.p):e;return v(a.unshift?a.raw?g(a,[].slice.call(arguments,1),t.p):a.reduce((e,a)=>Object.assign(e,a&&a.call?a(t.p):a),{}):a,l(t.target),t.g,t.o,t.k)}h.bind({g:1});let x,y,b,j=h.bind({k:1});function w(e,t){let a=this||{};return function(){let r=arguments;function o(i,s){let n=Object.assign({},i),l=n.className||o.className;a.p=Object.assign({theme:y&&y()},n),a.o=/go\d/.test(l),n.className=h.apply(a,r)+(l?" "+l:""),t&&(n.ref=s);let c=e;return e[0]&&(c=n.as||e,delete n.as),b&&c[0]&&b(n),x(c,n)}return t?t(o):o}}var k=e=>"function"==typeof e,N=(e,t)=>k(e)?e(t):e,E=(r=0,()=>(++r).toString()),C=()=>{if(void 0===o&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");o=!e||e.matches}return o},I="default",S=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return S(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(e=>e.id===o||void 0===o?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},D=[],M={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},O={},z=(e,t=I)=>{O[t]=S(O[t]||M,e),D.forEach(([e,a])=>{e===t&&a(O[t])})},A=e=>Object.keys(O).forEach(t=>z(e,t)),T=e=>Object.keys(O).find(t=>O[t].toasts.some(t=>t.id===e)),$=(e=I)=>t=>{z(t,e)},P={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},Z=(e={},t=I)=>{let[a,r]=(0,s.useState)(O[t]||M),o=(0,s.useRef)(O[t]);(0,s.useEffect)(()=>(o.current!==O[t]&&r(O[t]),D.push([t,r]),()=>{let e=D.findIndex(([e])=>e===t);e>-1&&D.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,r,o;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(r=e[t.type])?void 0:r.duration)||(null==e?void 0:e.duration)||P[t.type],style:{...e.style,...null==(o=e[t.type])?void 0:o.style,...t.style}}});return{...a,toasts:i}},_=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||E()}),H=e=>(t,a)=>{let r=_(t,e,a);return $(r.toasterId||T(r.id))({type:2,toast:r}),r.id},L=(e,t)=>H("blank")(e,t);L.error=H("error"),L.success=H("success"),L.loading=H("loading"),L.custom=H("custom"),L.dismiss=(e,t)=>{let a={type:3,toastId:e};t?$(t)(a):A(a)},L.dismissAll=e=>L.dismiss(void 0,e),L.remove=(e,t)=>{let a={type:4,toastId:e};t?$(t)(a):A(a)},L.removeAll=e=>L.remove(void 0,e),L.promise=(e,t,a)=>{let r=L.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let o=t.success?N(t.success,e):void 0;return o?L.success(o,{id:r,...a,...null==a?void 0:a.success}):L.dismiss(r),e}).catch(e=>{let o=t.error?N(t.error,e):void 0;o?L.error(o,{id:r,...a,...null==a?void 0:a.error}):L.dismiss(r)}),e};var F=1e3,B=(e,t="default")=>{let{toasts:a,pausedAt:r}=Z(e,t),o=(0,s.useRef)(new Map).current,i=(0,s.useCallback)((e,t=F)=>{if(o.has(e))return;let a=setTimeout(()=>{o.delete(e),n({type:4,toastId:e})},t);o.set(e,a)},[]);(0,s.useEffect)(()=>{if(r)return;let e=Date.now(),o=a.map(a=>{if(a.duration===1/0)return;let r=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(r<0){a.visible&&L.dismiss(a.id);return}return setTimeout(()=>L.dismiss(a.id,t),r)});return()=>{o.forEach(e=>e&&clearTimeout(e))}},[a,r,t]);let n=(0,s.useCallback)($(t),[t]),l=(0,s.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,s.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),d=(0,s.useCallback)(()=>{r&&n({type:6,time:Date.now()})},[r,n]),u=(0,s.useCallback)((e,t)=>{let{reverseOrder:r=!1,gutter:o=8,defaultPosition:i}=t||{},s=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),n=s.findIndex(t=>t.id===e.id),l=s.filter((e,t)=>t<n&&e.visible).length;return s.filter(e=>e.visible).slice(...r?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+o,0)},[a]);return(0,s.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=o.get(e.id);t&&(clearTimeout(t),o.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:c,startPause:l,endPause:d,calculateOffset:u}}},U=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,V=j`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,R=j`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,q=w("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${U} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${V} 0.15s ease-out forwards;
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
    animation: ${R} 0.15s ease-out forwards;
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
`,Y=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,K=j`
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
}`,Q=w("div")`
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
`,W=w("div")`
  position: absolute;
`,X=w("div")`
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
`,ea=({toast:e})=>{let{icon:t,type:a,iconTheme:r}=e;return void 0!==t?"string"==typeof t?s.createElement(et,null,t):t:"blank"===a?null:s.createElement(X,null,s.createElement(J,{...r}),"loading"!==a&&s.createElement(W,null,"error"===a?s.createElement(q,{...r}):s.createElement(Q,{...r})))},er=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,eo=e=>`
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
`,es=w("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,en=(e,t)=>{let a=e.includes("top")?1:-1,[r,o]=C()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[er(a),eo(a)];return{animation:t?`${j(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${j(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=s.memo(({toast:e,position:t,style:a,children:r})=>{let o=e.height?en(e.position||t||"top-center",e.visible):{opacity:0},i=s.createElement(ea,{toast:e}),n=s.createElement(es,{...e.ariaProps},N(e.message,e));return s.createElement(ei,{className:e.className,style:{...o,...a,...e.style}},"function"==typeof r?r({icon:i,message:n}):s.createElement(s.Fragment,null,i,n))});i=s.createElement,p.p=void 0,x=i,y=void 0,b=void 0;var ec=({id:e,className:t,style:a,onHeightUpdate:r,children:o})=>{let i=s.useCallback(t=>{if(t){let a=()=>{r(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return s.createElement("div",{ref:i,className:t,style:a},o)},ed=(e,t)=>{let a=e.includes("top"),r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:C()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...r}},eu=h`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:r,children:o,toasterId:i,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:d}=B(a,i);return s.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(a=>{let i=a.position||t,n=ed(i,d.calculateOffset(a,{reverseOrder:e,gutter:r,defaultPosition:t}));return s.createElement(ec,{id:a.id,key:a.id,onHeightUpdate:d.updateHeight,className:a.visible?eu:"",style:n},"custom"===a.type?N(a.message,a):o?o(a):s.createElement(el,{toast:a,position:i}))}))},em=L}},function(e){e.O(0,[211,475,971,938,744],function(){return e(e.s=743)}),_N_E=e.O()}]);