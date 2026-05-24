(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[558],{2898:function(e,t,a){"use strict";a.d(t,{Z:function(){return n}});var r=a(2265),o={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let i=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),n=(e,t)=>{let a=(0,r.forwardRef)(({color:a="currentColor",size:n=24,strokeWidth:s=2,absoluteStrokeWidth:l,className:c="",children:d,...u},p)=>(0,r.createElement)("svg",{ref:p,...o,width:n,height:n,stroke:a,strokeWidth:l?24*Number(s)/Number(n):s,className:["lucide",`lucide-${i(e)}`,c].join(" "),...u},[...t.map(([e,t])=>(0,r.createElement)(e,t)),...Array.isArray(d)?d:[d]]));return a.displayName=`${e}`,a}},3067:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]])},6264:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("Loader2",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]])},2549:function(e,t,a){"use strict";a.d(t,{Z:function(){return r}});/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,a(2898).Z)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])},4365:function(e,t,a){"use strict";a.d(t,{Z:function(){return m}});var r=a(7437),o=a(2265),i=a(4033),n=a(9407),s=a(5925),l=a(2549),c=a(2898);/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let d=(0,c.Z)("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]),u=(0,c.Z)("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);var p=a(6264);function m(e){var t,a,c,m,f;let{productoInicial:g=null}=e,h=(0,i.useRouter)(),b=(0,o.useRef)(null),x=(0,o.useRef)(null),[v,y]=(0,o.useState)(!1),[k,w]=(0,o.useState)((null==g?void 0:g.fotoUrl)?"".concat("").concat(g.fotoUrl):null),[j,N]=(0,o.useState)(null),[C,E]=(0,o.useState)({nombre:null!==(t=null==g?void 0:g.nombre)&&void 0!==t?t:"",precioCompra:null!==(a=null==g?void 0:g.precioCompra)&&void 0!==a?a:"",pctGanancia:null!==(c=null==g?void 0:g.pctGanancia)&&void 0!==c?c:"",stock:null!==(m=null==g?void 0:g.stock)&&void 0!==m?m:"",categoria:null!==(f=null==g?void 0:g.categoria)&&void 0!==f?f:""}),z=C.precioCompra&&C.pctGanancia?(parseFloat(C.precioCompra)*(1+parseFloat(C.pctGanancia)/100)).toFixed(0):null;function I(e){let{name:t,value:a}=e.target;E(e=>({...e,[t]:a}))}function $(e){var t;let a=null===(t=e.target.files)||void 0===t?void 0:t[0];a&&(N(a),w(URL.createObjectURL(a)))}async function A(e){if(e.preventDefault(),!C.nombre.trim()){s.default.error("El nombre es obligatorio");return}if(!C.precioCompra||0>parseFloat(C.precioCompra)){s.default.error("Ingresa un precio de compra v\xe1lido");return}if(""===C.pctGanancia||0>parseFloat(C.pctGanancia)){s.default.error("Ingresa un porcentaje de ganancia v\xe1lido");return}y(!0);try{let e=new FormData;e.append("nombre",C.nombre.trim()),e.append("precioCompra",C.precioCompra),e.append("pctGanancia",C.pctGanancia),e.append("stock",C.stock||"0"),C.categoria&&e.append("categoria",C.categoria.trim()),j&&e.append("foto",j),g?(await n.Ik.actualizar(g.id,e),s.default.success("Producto actualizado")):(await n.Ik.crear(e),s.default.success("Producto creado")),h.push("/admin/inventario"),h.refresh()}catch(r){var t,a;let e=(null===(a=r.response)||void 0===a?void 0:null===(t=a.data)||void 0===t?void 0:t.error)||"Error al guardar el producto";s.default.error(e)}finally{y(!1)}}return(0,r.jsxs)("form",{onSubmit:A,className:"space-y-5",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Foto del producto"}),k?(0,r.jsxs)("div",{className:"relative w-full max-w-xs",children:[(0,r.jsx)("img",{src:k,alt:"Preview",className:"w-full h-48 object-cover rounded-2xl border border-gray-200"}),(0,r.jsx)("button",{type:"button",onClick:function(){N(null),w(null),b.current&&(b.current.value=""),x.current&&(x.current.value="")},className:"absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md",children:(0,r.jsx)(l.Z,{className:"w-4 h-4 text-gray-600"})})]}):(0,r.jsxs)("div",{className:"flex gap-3",children:[(0,r.jsxs)("button",{type:"button",onClick:()=>{var e;return null===(e=x.current)||void 0===e?void 0:e.click()},className:"flex-1 flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-brand-400 hover:text-brand-500 transition-colors",children:[(0,r.jsx)(d,{className:"w-6 h-6"}),(0,r.jsx)("span",{className:"text-xs font-medium",children:"Tomar foto"})]}),(0,r.jsxs)("button",{type:"button",onClick:()=>{var e;return null===(e=b.current)||void 0===e?void 0:e.click()},className:"flex-1 flex flex-col items-center gap-2 py-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-brand-400 hover:text-brand-500 transition-colors",children:[(0,r.jsx)(u,{className:"w-6 h-6"}),(0,r.jsx)("span",{className:"text-xs font-medium",children:"Subir imagen"})]})]}),(0,r.jsx)("input",{ref:x,type:"file",accept:"image/*",capture:"environment",onChange:$,className:"hidden"}),(0,r.jsx)("input",{ref:b,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:$,className:"hidden"})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("label",{className:"block text-sm font-medium text-gray-700 mb-1.5",children:["Nombre del producto ",(0,r.jsx)("span",{className:"text-red-500",children:"*"})]}),(0,r.jsx)("input",{type:"text",name:"nombre",value:C.nombre,onChange:I,placeholder:"Ej: Agua mineral 500ml",className:"input-field",required:!0})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("label",{className:"block text-sm font-medium text-gray-700 mb-1.5",children:["Categor\xeda ",(0,r.jsx)("span",{className:"text-gray-400",children:"(opcional)"})]}),(0,r.jsx)("input",{type:"text",name:"categoria",value:C.categoria,onChange:I,placeholder:"Ej: Bebidas, Snacks, Dulces...",className:"input-field"})]}),(0,r.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("label",{className:"block text-sm font-medium text-gray-700 mb-1.5",children:["Precio de compra ",(0,r.jsx)("span",{className:"text-red-500",children:"*"})]}),(0,r.jsx)("input",{type:"number",name:"precioCompra",value:C.precioCompra,onChange:I,placeholder:"0",min:"0",step:"1",className:"input-field",required:!0})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("label",{className:"block text-sm font-medium text-gray-700 mb-1.5",children:["% de ganancia ",(0,r.jsx)("span",{className:"text-red-500",children:"*"})]}),(0,r.jsx)("input",{type:"number",name:"pctGanancia",value:C.pctGanancia,onChange:I,placeholder:"0",min:"0",step:"1",className:"input-field",required:!0})]})]}),z&&(0,r.jsxs)("div",{className:"bg-brand-50 border border-brand-100 rounded-xl p-3 flex items-center justify-between",children:[(0,r.jsx)("span",{className:"text-sm text-brand-700 font-medium",children:"Precio de venta sugerido"}),(0,r.jsxs)("span",{className:"text-lg font-bold text-brand-700",children:["$",parseInt(z).toLocaleString("es-CO")]})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{className:"block text-sm font-medium text-gray-700 mb-1.5",children:"Cantidad en inventario"}),(0,r.jsx)("input",{type:"number",name:"stock",value:C.stock,onChange:I,placeholder:"0",min:"0",step:"1",className:"input-field"})]}),(0,r.jsxs)("div",{className:"flex gap-3 pt-2",children:[(0,r.jsx)("button",{type:"button",onClick:()=>h.back(),className:"btn-secondary flex-1",disabled:v,children:"Cancelar"}),(0,r.jsx)("button",{type:"submit",disabled:v,className:"btn-primary flex-1",children:v?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(p.Z,{className:"w-4 h-4 animate-spin"})," Guardando..."]}):g?"Actualizar":"Crear producto"})]})]})}},9407:function(e,t,a){"use strict";a.d(t,{E3:function(){return n},Ik:function(){return i},Ou:function(){return d},Sl:function(){return u},Ty:function(){return s},kv:function(){return o},vD:function(){return c},zm:function(){return l}});let r=a(6379).Z.create({baseURL:"",timeout:15e3});r.interceptors.request.use(e=>{{let t=localStorage.getItem("token");t&&(e.headers.Authorization="Bearer ".concat(t))}return e}),r.interceptors.response.use(e=>e,e=>{var t;return(null===(t=e.response)||void 0===t?void 0:t.status)===401&&(localStorage.removeItem("token"),localStorage.removeItem("usuario"),window.location.href="/login"),Promise.reject(e)}),t.ZP=r;let o={login:e=>r.post("/api/auth/login",e),registrarNegocio:e=>r.post("/api/auth/registrar-negocio",e),me:()=>r.get("/api/auth/me"),crearUsuario:e=>r.post("/api/auth/usuarios",e),listarUsuarios:()=>r.get("/api/auth/usuarios"),actualizarUsuario:(e,t)=>r.patch("/api/auth/usuarios/".concat(e),t)},i={listar:e=>r.get("/api/productos",{params:e}),obtener:e=>r.get("/api/productos/".concat(e)),crear:e=>r.post("/api/productos",e,{headers:{"Content-Type":"multipart/form-data"}}),actualizar:(e,t)=>r.put("/api/productos/".concat(e),t,{headers:{"Content-Type":"multipart/form-data"}}),eliminar:e=>r.delete("/api/productos/".concat(e)),categorias:()=>r.get("/api/productos/categorias")},n={crear:e=>r.post("/api/ventas",e),listar:e=>r.get("/api/ventas",{params:e}),obtener:e=>r.get("/api/ventas/".concat(e))},s={listar:e=>r.get("/api/clientes",{params:e}),obtener:e=>r.get("/api/clientes/".concat(e)),crear:e=>r.post("/api/clientes",e),actualizar:(e,t)=>r.put("/api/clientes/".concat(e),t),eliminar:e=>r.delete("/api/clientes/".concat(e))},l={listar:e=>r.get("/api/rutas",{params:e}),obtener:e=>r.get("/api/rutas/".concat(e)),crear:e=>r.post("/api/rutas",e),actualizar:(e,t)=>r.put("/api/rutas/".concat(e),t),eliminar:e=>r.delete("/api/rutas/".concat(e))},c={resumen:()=>r.get("/api/dashboard/resumen")},d={listar:e=>r.get("/api/preventas",{params:e}),actualizarEstado:(e,t)=>r.patch("/api/preventas/".concat(e,"/estado"),{estado:t})},u={catalogo:e=>r.get("/api/public/catalogo/".concat(e)),crearPreventa:e=>r.post("/api/public/preventas",e)}},4033:function(e,t,a){e.exports=a(5313)},5925:function(e,t,a){"use strict";let r,o;a.r(t),a.d(t,{CheckmarkIcon:function(){return J},ErrorIcon:function(){return B},LoaderIcon:function(){return W},ToastBar:function(){return el},ToastIcon:function(){return ea},Toaster:function(){return ep},default:function(){return em},resolveValue:function(){return N},toast:function(){return M},useToaster:function(){return _},useToasterStore:function(){return T}});var i,n=a(2265);let s={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||s},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,u=/\n+/g,p=(e,t)=>{let a="",r="",o="";for(let i in e){let n=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+n+";":r+="f"==i[1]?p(n,i):i+"{"+p(n,"k"==i[1]?"":t)+"}":"object"==typeof n?r+=p(n,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=n&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=p.p?p.p(i,n):i+":"+n+";")}return a+(t&&o?t+"{"+o+"}":o)+r},m={},f=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+f(e[a]);return t}return e},g=(e,t,a,r,o)=>{var i;let n=f(e),s=m[n]||(m[n]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(n));if(!m[s]){let t=n!==e?e:(e=>{let t,a,r=[{}];for(;t=c.exec(e.replace(d,""));)t[4]?r.shift():t[3]?(a=t[3].replace(u," ").trim(),r.unshift(r[0][a]=r[0][a]||{})):r[0][t[1]]=t[2].replace(u," ").trim();return r[0]})(e);m[s]=p(o?{["@keyframes "+s]:t}:t,a?"":"."+s)}let l=a&&m.g;return a&&(m.g=m[s]),i=m[s],l?t.data=t.data.replace(l,i):-1===t.data.indexOf(i)&&(t.data=r?i+t.data:t.data+i),s},h=(e,t,a)=>e.reduce((e,r,o)=>{let i=t[o];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+r+(null==i?"":i)},"");function b(e){let t=this||{},a=e.call?e(t.p):e;return g(a.unshift?a.raw?h(a,[].slice.call(arguments,1),t.p):a.reduce((e,a)=>Object.assign(e,a&&a.call?a(t.p):a),{}):a,l(t.target),t.g,t.o,t.k)}b.bind({g:1});let x,v,y,k=b.bind({k:1});function w(e,t){let a=this||{};return function(){let r=arguments;function o(i,n){let s=Object.assign({},i),l=s.className||o.className;a.p=Object.assign({theme:v&&v()},s),a.o=/go\d/.test(l),s.className=b.apply(a,r)+(l?" "+l:""),t&&(s.ref=n);let c=e;return e[0]&&(c=s.as||e,delete s.as),y&&c[0]&&y(s),x(c,s)}return t?t(o):o}}var j=e=>"function"==typeof e,N=(e,t)=>j(e)?e(t):e,C=(r=0,()=>(++r).toString()),E=()=>{if(void 0===o&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");o=!e||e.matches}return o},z="default",I=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return I(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(e=>e.id===o||void 0===o?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},$=[],A={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},D={},S=(e,t=z)=>{D[t]=I(D[t]||A,e),$.forEach(([e,a])=>{e===t&&a(D[t])})},L=e=>Object.keys(D).forEach(t=>S(e,t)),O=e=>Object.keys(D).find(t=>D[t].toasts.some(t=>t.id===e)),P=(e=z)=>t=>{S(t,e)},Z={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},T=(e={},t=z)=>{let[a,r]=(0,n.useState)(D[t]||A),o=(0,n.useRef)(D[t]);(0,n.useEffect)(()=>(o.current!==D[t]&&r(D[t]),$.push([t,r]),()=>{let e=$.findIndex(([e])=>e===t);e>-1&&$.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,r,o;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(r=e[t.type])?void 0:r.duration)||(null==e?void 0:e.duration)||Z[t.type],style:{...e.style,...null==(o=e[t.type])?void 0:o.style,...t.style}}});return{...a,toasts:i}},F=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||C()}),G=e=>(t,a)=>{let r=F(t,e,a);return P(r.toasterId||O(r.id))({type:2,toast:r}),r.id},M=(e,t)=>G("blank")(e,t);M.error=G("error"),M.success=G("success"),M.loading=G("loading"),M.custom=G("custom"),M.dismiss=(e,t)=>{let a={type:3,toastId:e};t?P(t)(a):L(a)},M.dismissAll=e=>M.dismiss(void 0,e),M.remove=(e,t)=>{let a={type:4,toastId:e};t?P(t)(a):L(a)},M.removeAll=e=>M.remove(void 0,e),M.promise=(e,t,a)=>{let r=M.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let o=t.success?N(t.success,e):void 0;return o?M.success(o,{id:r,...a,...null==a?void 0:a.success}):M.dismiss(r),e}).catch(e=>{let o=t.error?N(t.error,e):void 0;o?M.error(o,{id:r,...a,...null==a?void 0:a.error}):M.dismiss(r)}),e};var U=1e3,_=(e,t="default")=>{let{toasts:a,pausedAt:r}=T(e,t),o=(0,n.useRef)(new Map).current,i=(0,n.useCallback)((e,t=U)=>{if(o.has(e))return;let a=setTimeout(()=>{o.delete(e),s({type:4,toastId:e})},t);o.set(e,a)},[]);(0,n.useEffect)(()=>{if(r)return;let e=Date.now(),o=a.map(a=>{if(a.duration===1/0)return;let r=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(r<0){a.visible&&M.dismiss(a.id);return}return setTimeout(()=>M.dismiss(a.id,t),r)});return()=>{o.forEach(e=>e&&clearTimeout(e))}},[a,r,t]);let s=(0,n.useCallback)(P(t),[t]),l=(0,n.useCallback)(()=>{s({type:5,time:Date.now()})},[s]),c=(0,n.useCallback)((e,t)=>{s({type:1,toast:{id:e,height:t}})},[s]),d=(0,n.useCallback)(()=>{r&&s({type:6,time:Date.now()})},[r,s]),u=(0,n.useCallback)((e,t)=>{let{reverseOrder:r=!1,gutter:o=8,defaultPosition:i}=t||{},n=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),s=n.findIndex(t=>t.id===e.id),l=n.filter((e,t)=>t<s&&e.visible).length;return n.filter(e=>e.visible).slice(...r?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+o,0)},[a]);return(0,n.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=o.get(e.id);t&&(clearTimeout(t),o.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:c,startPause:l,endPause:d,calculateOffset:u}}},R=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,H=k`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,q=k`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,B=w("div")`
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
    animation: ${H} 0.15s ease-out forwards;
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
`,V=k`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,W=w("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${V} 1s linear infinite;
`,X=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Y=k`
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
}`,J=w("div")`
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
`,K=w("div")`
  position: absolute;
`,Q=w("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,ee=k`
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
`,ea=({toast:e})=>{let{icon:t,type:a,iconTheme:r}=e;return void 0!==t?"string"==typeof t?n.createElement(et,null,t):t:"blank"===a?null:n.createElement(Q,null,n.createElement(W,{...r}),"loading"!==a&&n.createElement(K,null,"error"===a?n.createElement(B,{...r}):n.createElement(J,{...r})))},er=e=>`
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
`,en=w("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,es=(e,t)=>{let a=e.includes("top")?1:-1,[r,o]=E()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[er(a),eo(a)];return{animation:t?`${k(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${k(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=n.memo(({toast:e,position:t,style:a,children:r})=>{let o=e.height?es(e.position||t||"top-center",e.visible):{opacity:0},i=n.createElement(ea,{toast:e}),s=n.createElement(en,{...e.ariaProps},N(e.message,e));return n.createElement(ei,{className:e.className,style:{...o,...a,...e.style}},"function"==typeof r?r({icon:i,message:s}):n.createElement(n.Fragment,null,i,s))});i=n.createElement,p.p=void 0,x=i,v=void 0,y=void 0;var ec=({id:e,className:t,style:a,onHeightUpdate:r,children:o})=>{let i=n.useCallback(t=>{if(t){let a=()=>{r(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return n.createElement("div",{ref:i,className:t,style:a},o)},ed=(e,t)=>{let a=e.includes("top"),r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:E()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...r}},eu=b`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:r,children:o,toasterId:i,containerStyle:s,containerClassName:l})=>{let{toasts:c,handlers:d}=_(a,i);return n.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...s},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(a=>{let i=a.position||t,s=ed(i,d.calculateOffset(a,{reverseOrder:e,gutter:r,defaultPosition:t}));return n.createElement(ec,{id:a.id,key:a.id,onHeightUpdate:d.updateHeight,className:a.visible?eu:"",style:s},"custom"===a.type?N(a.message,a):o?o(a):n.createElement(el,{toast:a,position:i}))}))},em=M}}]);