/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$3=globalThis,e$2=t$3.ShadowRoot&&(void 0===t$3.ShadyCSS||t$3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$3.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,i$1=t=>t,s$1=t$2.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$2=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$2:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$2.litHtmlPolyfillSupport;B?.(S,k),(t$2.litHtmlVersions??=[]).push("3.3.2");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

const sharedStyles = i$3 `
  :host {
    --wc-primary: #722f37;
    --wc-primary-light: #9a4a54;
    --wc-primary-text: #c48b91;
    --wc-bg: var(--ha-card-background, var(--card-background-color, #fff));
    --wc-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --wc-text: var(--primary-text-color, #212121);
    --wc-text-secondary: var(--secondary-text-color, #727272);
    --wc-border: var(--divider-color, #e0e0e0);
    --wc-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0, 0, 0, 0.1));
    --wc-hover: rgba(128, 128, 128, 0.12);
    font-family: var(--paper-font-body1_-_font-family, "Roboto", sans-serif);
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 16px 0;
    font-size: 1.2em;
    font-weight: 500;
    color: var(--wc-text);
  }

  .card-content {
    padding: 16px;
  }

  .stats-bar {
    display: flex;
    gap: 16px;
    padding: 8px 16px;
    font-size: 0.85em;
    color: var(--wc-text-secondary);
  }

  .stats-bar .stat {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .stats-bar .stat-value {
    font-weight: 600;
    color: var(--wc-text);
  }

  .tab-bar {
    display: flex;
    gap: 4px;
    padding: 8px 16px;
    overflow-x: auto;
    border-bottom: 1px solid var(--wc-border);
  }

  .tab {
    padding: 6px 16px;
    border-radius: 20px;
    border: 1px solid var(--wc-border);
    background: transparent;
    color: var(--wc-text-secondary);
    cursor: pointer;
    white-space: nowrap;
    font-size: 0.85em;
    transition: all 0.2s;
  }

  .tab:hover {
    background: var(--wc-hover);
  }

  .tab.active {
    background: var(--wc-primary);
    color: #fff;
    border-color: var(--wc-primary);
  }

  .manage-racks-btn {
    margin-left: auto;
    border-color: transparent;
    color: var(--wc-primary-text);
    font-weight: 500;
    font-size: 0.8em;
    padding: 6px 12px;
  }

  .manage-racks-btn:hover {
    background: var(--wc-hover);
  }

  /* Sits right after .manage-racks-btn with the tab-bar's normal gap — no
     margin-left: auto of its own, or it would claim the remaining space and
     drift away from it instead of staying grouped together. */
  .settings-tab-btn {
    border-color: transparent;
    color: var(--wc-primary-text);
    font-weight: 500;
    font-size: 0.8em;
    padding: 6px 12px;
  }

  .settings-tab-btn:hover {
    background: var(--wc-hover);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    font-size: 0.9em;
    font-weight: 500;
    transition: all 0.2s;
  }

  .btn-primary {
    background: var(--wc-primary);
    color: #fff;
  }

  .btn-primary:hover {
    background: var(--wc-primary-light);
  }

  .btn-outline {
    background: transparent;
    color: var(--wc-text);
    border: 1px solid var(--wc-border);
  }

  .btn-outline:hover {
    background: rgba(255, 255, 255, 0.06);
  }

  .btn-icon {
    background: transparent;
    border: none;
    color: var(--wc-text-secondary);
    cursor: pointer;
    padding: 8px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .btn-icon:hover {
    background: var(--wc-hover);
  }

  .dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
    animation: fadeIn 0.2s ease;
  }

  .dialog {
    background: var(--wc-bg);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.24);
    max-width: 500px;
    width: 90%;
    max-height: 85vh;
    overflow-y: auto;
    animation: slideUp 0.3s ease;
    /* user-select is inherited, so it crosses the Shadow DOM boundary from
       whatever wraps this card (e.g. Home Assistant's dashboard drag-reorder
       chrome) — re-declare it explicitly so dialog text stays selectable
       regardless of what the host page sets. */
    user-select: text;
    -webkit-user-select: text;
    -webkit-touch-callout: default;
  }

  .dialog-header {
    padding: 20px 20px 12px;
    font-size: 1.2em;
    font-weight: 500;
    border-bottom: 1px solid var(--wc-border);
  }

  .dialog-body {
    padding: 16px 20px;
  }

  .dialog-footer {
    padding: 12px 20px 20px;
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-group label {
    display: block;
    font-size: 0.85em;
    font-weight: 500;
    color: var(--wc-text-secondary);
    margin-bottom: 4px;
  }

  .form-group input,
  .form-group select,
  .form-group textarea {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--wc-border);
    border-radius: 8px;
    font-size: 0.95em;
    background: var(--wc-bg);
    color: var(--wc-text);
    box-sizing: border-box;
  }

  .form-group textarea {
    min-height: 60px;
    resize: vertical;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  /* Phone: full-screen dialogs, compact forms */
  @media (max-width: 599px) {
    .dialog {
      width: 100%;
      max-width: 100%;
      max-height: 100vh;
      border-radius: 12px 12px 0 0;
      margin-top: auto;
    }
    .dialog-overlay {
      align-items: flex-end;
    }
    .dialog-header {
      padding: 16px 16px 10px;
      font-size: 1.1em;
    }
    .dialog-body {
      padding: 12px 16px;
    }
    .dialog-footer {
      padding: 10px 16px 16px;
    }
    .form-row {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .tab-bar {
      padding: 6px 12px;
      gap: 3px;
    }
    .tab {
      padding: 5px 12px;
      font-size: 0.8em;
    }
    .depth-panel {
      width: 100% !important;
      border-radius: 0 !important;
    }
  }

  /* --- Depth Side Panel --- */
  .depth-panel-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 99;
    animation: fadeIn 0.2s ease;
  }

  /* While dragging a wine out of the panel, let the backdrop pass drag/drop
     events through to the racks behind it instead of swallowing them. */
  .depth-panel-backdrop.drag-through {
    pointer-events: none;
  }

  .depth-panel {
    position: fixed;
    right: 0;
    top: 0;
    bottom: 0;
    width: 300px;
    background: var(--wc-bg);
    z-index: 100;
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
    display: flex;
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow-y: auto;
  }

  .depth-panel.open {
    transform: translateX(0);
  }

  .depth-panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    border-bottom: 1px solid var(--wc-border, #e0e0e0);
    flex-shrink: 0;
  }

  .depth-panel-title {
    font-weight: 600;
    font-size: 1em;
    color: var(--wc-text, #333);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .depth-panel-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .depth-panel-sort {
    background: none;
    border: 1px solid var(--wc-border, #ddd);
    border-radius: 12px;
    color: var(--wc-text-secondary, #888);
    cursor: pointer;
    font-size: 0.72em;
    padding: 4px 9px;
    white-space: nowrap;
  }

  .depth-panel-sort:hover:not(:disabled) {
    border-color: var(--wc-primary, #722f37);
    color: var(--wc-primary, #722f37);
  }

  .depth-panel-sort:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .depth-panel-confirm {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0 12px 8px;
    padding: 10px 12px;
    border: 1px solid #c98a00;
    border-radius: 8px;
    background: rgba(201, 138, 0, 0.08);
    font-size: 0.76em;
    color: var(--wc-text-secondary, #888);
    line-height: 1.4;
  }

  .depth-panel-confirm strong {
    color: var(--wc-text, #333);
  }

  .depth-panel-confirm-btns {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 2px;
  }

  .depth-panel-confirm-btns button {
    background: none;
    border: 1px solid var(--wc-border, #ddd);
    border-radius: 8px;
    color: var(--wc-text-secondary, #888);
    cursor: pointer;
    font-size: 1em;
    padding: 5px 12px;
  }

  .depth-panel-confirm-btns button.primary {
    background: var(--wc-primary, #722f37);
    border-color: var(--wc-primary, #722f37);
    color: #fff;
    font-weight: 600;
  }

  .depth-panel-rack {
    font-size: 0.78em;
    font-weight: 500;
    color: var(--wc-text-secondary, #888);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .depth-panel-subtitle {
    font-size: 0.8em;
    font-weight: 400;
    color: var(--wc-text-secondary, #888);
  }

  .depth-panel-close {
    background: none;
    border: none;
    font-size: 1.2em;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 6px;
    color: var(--wc-text-secondary, #888);
  }

  .depth-panel-close:hover {
    background: var(--wc-hover);
  }

  .depth-panel-slots {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .depth-slot {
    position: relative;
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.15s, box-shadow 0.15s;
  }

  .depth-slot:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .depth-slot.drag-over {
    box-shadow: 0 0 0 2px rgba(66, 165, 245, 0.8);
    background: rgba(66, 165, 245, 0.15);
  }

  .depth-slot.highlight {
    box-shadow: 0 0 0 2px rgba(196, 139, 145, 0.9);
    animation: highlightPulse 1.2s ease-in-out 3;
  }

  @keyframes highlightPulse {
    0%, 100% { box-shadow: 0 0 0 2px rgba(196, 139, 145, 0.9); }
    50% { box-shadow: 0 0 0 5px rgba(196, 139, 145, 0.4); }
  }

  .depth-slot-delete {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8em;
    line-height: 1;
    color: var(--wc-text-secondary, #888);
    background: rgba(0, 0, 0, 0.06);
    z-index: 3;
  }

  .depth-slot-delete:hover {
    background: #c62828;
    color: #fff;
  }

  .depth-panel-add-box {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
  }

  .depth-panel-add-box select {
    flex: 1;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--wc-border, #ddd);
    background: var(--wc-bg);
    color: var(--wc-text, #333);
    font-size: 0.85em;
  }

  .depth-panel-add-box .depth-panel-grow {
    flex-shrink: 0;
    padding: 8px 14px;
    margin-top: 0;
  }

  .depth-slot-label {
    font-size: 0.7em;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--wc-text-secondary, #888);
    padding: 0 4px 4px;
  }

  .depth-slot-wine {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    background: var(--wc-bg);
    border: 1px solid var(--wc-border);
    border-radius: 10px;
  }

  .depth-slot-avatar {
    position: relative;
    flex-shrink: 0;
  }

  .depth-slot-thumb {
    width: 32px;
    height: 44px;
    border-radius: 4px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .depth-slot-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .depth-slot-disposition {
    position: absolute;
    bottom: -3px;
    right: -4px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    font-size: 8px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    border: 1.5px solid var(--wc-bg, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    line-height: 1;
  }

  .depth-slot-disposition.drink {
    background: #2e7d32;
  }

  .depth-slot-disposition.hold {
    background: #1565c0;
  }

  .depth-slot-disposition.past {
    background: #c62828;
  }

  .depth-slot-info {
    flex: 1;
    min-width: 0;
  }

  .depth-slot-name {
    font-weight: 600;
    font-size: 0.88em;
    color: var(--wc-text, #333);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .depth-slot-meta {
    font-size: 0.78em;
    color: var(--wc-text-secondary, #888);
    margin-top: 2px;
  }

  .depth-slot-empty {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 14px 12px;
    border: 2px dashed var(--wc-border, #ddd);
    border-radius: 10px;
    color: var(--wc-text-secondary, #aaa);
    font-size: 0.85em;
  }

  .depth-slot.empty:hover .depth-slot-empty {
    border-color: var(--wc-primary-text);
    color: var(--wc-primary-text);
  }

  .depth-slot-plus {
    font-size: 1.3em;
    font-weight: 300;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--wc-hover);
  }

  .depth-slot.empty:hover .depth-slot-plus {
    background: rgba(196, 139, 145, 0.2);
  }

  .depth-panel-grow {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px;
    margin-top: 4px;
    border-radius: 10px;
    border: 1px dashed var(--wc-border, #ddd);
    color: var(--wc-text-secondary, #888);
    cursor: pointer;
    font-size: 0.85em;
    font-weight: 600;
    transition: background 0.15s, color 0.15s;
  }

  .depth-panel-grow:hover {
    border-color: var(--wc-primary-text);
    color: var(--wc-primary-text);
  }
`;

// English strings shared across the card: wine types, removal reasons,
// generic buttons and words. Keys are snake_case; values may use
// {placeholders} filled by t()/tn(). Plural strings are objects
// { one: "...", other: "..." } used with tn().
var common$4 = {
    type: {
        red: "Red",
        white: "White",
        rosé: "Rosé",
        sparkling: "Sparkling",
        dessert: "Dessert",
        spirit: "Spirit",
    },
    reason: {
        drank: "Drank",
        gifted: "Gifted",
        sold: "Sold",
        broken: "Broken",
        spoiled: "Spoiled",
        other: "Other",
        removed_on_vivino: "Removed on Vivino",
    },
    grape_label: "Grape Variety",
    grape_short: "Grape",
    style_label: "Style",
    all: "All",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    delete: "Delete",
    edit: "Edit",
    back: "Back",
    next: "Next",
    done: "Done",
    add: "Add",
    remove: "Remove",
    yes: "Yes",
    no: "No",
    ok: "OK",
    loading: "Loading…",
    saving: "Saving…",
    unknown: "Unknown",
    bottles: { one: "{count} bottle", other: "{count} bottles" },
    wines: { one: "{count} wine", other: "{count} wines" },
};

// English strings for wine-cellar-card.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var card$4 = {
    // Shown by Home Assistant as a card configuration error.
    config_cabinets_per_row: "cabinets_per_row must be a whole number from 1 to 12",
    loading: "Loading wine cellar...",
    // {author} is a username, e.g. "@BaconWappedBitcoin".
    credit: "originally created by {author}",
    // Fallback names for a storage zone without a name of its own.
    zone_fallback: "Zone",
    storage_fallback: "Storage",
    slot: "Slot {n}",
    slot_empty: "Empty",
    // "Non-vintage": shown instead of a vintage year.
    nv: "NV",
    add_slot: "Add Slot",
    delete_slot_title: "Delete this slot",
    // Position of a bottle in a multi-deep rack cell, front to back.
    depth: {
        front: "Front",
        second: "2nd",
        third: "3rd",
        fourth: "4th",
        fifth: "5th",
        sixth: "6th",
        nth: "{n}th",
    },
    header: {
        ai_batch_title: "Full AI analysis on all wines (disposition, ratings, price, description)",
        ai_scanning: "AI Scanning...",
        ai_batch_scan: "AI Batch Scan",
        vivino_batch_title: "Refresh all wines from Vivino (ratings, price, description)",
        vivino_scanning: "Vivino Scanning...",
        vivino_batch_scan: "Vivino Batch Scan",
        vivino_sync_title: "Two-way sync: import from Vivino and push your Cork Dork changes back",
        vivino_import_title: "Import your Vivino cellar and wishlist into Cork Dork (never writes to Vivino)",
        vivino_syncing: "Vivino Syncing...",
        vivino_importing: "Vivino Importing...",
        vivino_sync: "Vivino Sync",
        vivino_import: "Vivino Import",
        scan_list_title: "Scan a wine list or receipt for ratings and value",
        scan_list: "Scan List",
        inventory_title: "Browse full cellar inventory",
        inventory: "Inventory",
        add_wine: "Add Wine",
    },
    banner: {
        copying: 'Copying "{name}" — tap empty cells or bulk/box zones to place copies',
        moving: 'Moving "{name}" — tap a cell to place it',
        placing: 'Placing "{name}" — tap a cell in your cellar',
    },
    // Labels after a number in the stats bar ("12 bottles", "40 capacity").
    stats: {
        bottles: { one: "bottle", other: "bottles" },
        capacity: "capacity",
        available: "available",
        value: "value",
        tidy_ups: { one: "tidy-up", other: "tidy-ups" },
        tidy_ups_title: "Suggestions read from where your bottles already are",
    },
    tabs: {
        all_sections: "All Sections",
        unassigned: "Unassigned ({count})",
        buy_list: "Buy List ({count})",
        manage_racks: "Manage Racks",
        settings: "Vivino/AI Settings",
    },
    // Bottles removed on Vivino that the user must pick in Cork Dork.
    removal: {
        title: "Vivino removed bottles — pick which ones to remove here",
        unknown_wine: "Unknown wine",
        choose: "choose {count}",
        hint: "Candidates are ringed in orange below — click the bottle that is actually gone.",
    },
    removal_confirm: {
        title: "Remove this bottle?",
        // {position} is where the bottle sits, e.g. "Rack A, row 2, slot 3".
        position: "{position} · removed on Vivino, archived to history here",
        button: "Remove this bottle",
    },
    // Where a bottle sits, in the removal confirmation.
    position: {
        cabinet_fallback: "Cabinet",
        zone: "zone {zone}",
        row_slot: "row {row}, slot {slot}",
    },
    // Sync conflicts: both Vivino and Cork Dork changed a wine's bottle count.
    conflict: {
        title: "Sync conflicts — both sides changed; you decide the truth",
        label_fallback: "Vivino wine {id}",
        counts: "Vivino: {vivino} · here: {here}",
        hint: "Your bottles are ringed below. Correct them if needed (open a bottle to remove it, paste to add), then confirm:",
        syncing: "Syncing to Vivino...",
        confirm_button: "Cork Dork is right — set Vivino to {count}",
        confirm_title: "Sync this count to Vivino?",
        confirm_body: {
            one: "Vivino will be set to {count} bottle — the count in Cork Dork right now. The adjustment shows up in your Vivino cellar history and can be undone there.",
            other: "Vivino will be set to {count} bottles — the count in Cork Dork right now. The adjustment shows up in your Vivino cellar history and can be undone there.",
        },
        confirm_yes: "Yes — update Vivino",
    },
    buy_list: {
        empty: "Your buy list is empty",
        empty_hint: "Use 🛒 Buy List in Add Wine, or 🛒 Buy in the list scanner",
        move_to_cellar_title: "Move to cellar",
        cellar_button: "Cellar",
        remove_title: "Remove from buy list",
    },
    unassigned_hint: "These wines are not assigned to any rack. Tap a wine to view details, then use Move to place it.",
    disposition: {
        drink: "Drink",
        hold: "Hold",
        past_peak: "Past Peak",
    },
    no_matches: "No wines match your search",
    empty_title: "Your cellar is empty",
    empty_hint: 'Tap "Add Wine" to start building your collection',
    vivino_batch: {
        photos_question: "Some wines already have a photo. What should happen to those photos?",
        ai_fallback: "Try AI for wines with no confident Vivino match",
        keep_photos: "Keep My Existing Photos",
        replace_photos: "Replace With Vivino Photos",
    },
    ai_batch: {
        confirm_title: "Run AI Batch Scan?",
        confirm_body: {
            one: "This will run a full AI analysis on all {count} wine, one API call per bottle. It may take a while and use significant AI quota.",
            other: "This will run a full AI analysis on all {count} wines, one API call per bottle. It may take a while and use significant AI quota.",
        },
        run: { one: "Run on {count} Wine", other: "Run on {count} Wines" },
    },
    depth_panel: {
        title: "Row {row}, Col {col}",
        deep: "{count}/{max} deep",
    },
    zone_panel: {
        bottles: "{count}/{capacity} bottles",
        stored: "{count}/{capacity} stored",
        sort_title: "Renumber the slots to match when bottles were added",
        sorting: "Sorting…",
        sort_by_date: "Sort by date",
        sort_confirm_title: "Reorder by date added?",
        sort_confirm_body: "Every bottle in {zone} moves to a slot matching when it was added. Any order you arranged by hand is lost. Slot 1 is the most accessible position.",
        oldest_first: "Oldest first",
        oldest_first_title: "Slot 1 holds the bottle that has been in this bin longest — for a bin you fill in a row",
        newest_first: "Newest first",
        newest_first_title: "Slot 1 holds the bottle you added last — for a bin you stack, where the newest sits on top",
        box_header: "Box {n} ({size}-pack)",
        // Box size in the "add box" dropdown, e.g. "6-pk".
        box_size_option: "{size}-pk",
        add_box: "Add Box",
    },
    rack_panel: {
        bottles: "{count}/{total} bottles",
        deep: "{count} deep",
    },
    confirm: {
        delete_zone_slot: "Delete Slot {n}?",
        delete_zone_slot_wine: 'Delete Slot {n}? "{name}" will be moved to Unassigned.',
        delete_rack_slot: "Delete this slot?",
        delete_rack_slot_wine: 'Delete this slot? "{name}" will be moved to Unassigned.',
    },
    toast: {
        zone_full_paste: '"{name}" is full — cannot paste here.',
        zone_full_move: '"{name}" is full — cannot move here.',
        resize_zone_failed: "Failed to resize zone",
        resize_rack_failed: "Failed to resize rack",
        rack_min_size: "Rack can't get any smaller",
        slot_deleted: "Slot deleted",
        slot_deleted_unassigned: "Slot deleted, wine unassigned",
        delete_slot_failed: "Failed to delete slot",
        wine_reordered: "Wine reordered",
        reorder_failed: "Failed to reorder wine",
        sorted_newest: "Newest bottles first",
        sorted_oldest: "Oldest bottles first",
        sort_failed: "Failed to sort",
        wine_unassigned: "This wine is unassigned",
        // {location} is a full location such as "Rack A · Bulk Bin".
        located_in: "In {location}",
        moved_wine: 'Moved "{name}"',
        wine_moved: "Wine moved",
        wines_swapped: "Swapped wines",
        move_failed: "Failed to move wine",
        move_undo_failed: "Move failed and could not be undone — check both slots",
        tap_to_move: 'Tap a cell to move "{name}"',
        tap_to_place: 'Tap a cell to place "{name}"',
        copied: 'Copied "{name}" — tap empty cells or bulk/box zones to paste',
        pasted: "Wine pasted! Tap more empty cells or click ✕ to stop.",
        paste_failed: "Failed to paste wine.",
        moved_to_cellar: 'Moved "{name}" to cellar',
        move_to_cellar_failed: "Failed to move to cellar",
        removed_from_buy_list: "Removed from buy list",
        remove_from_buy_list_failed: "Failed to remove from buy list",
        dismiss_failed: "Failed to dismiss the suggestion",
        language_failed: "Failed to change language",
        currency_failed: "Failed to change currency",
        ai_fallback_failed: "Failed to change AI fallback setting",
        // Batch results are a list of parts joined together; each part stands
        // on its own.
        errors: { one: "({count} error)", other: "({count} errors)" },
        ai_batch_running: "Running full AI analysis on all wines...",
        ai_batch_failed_reason: "AI Batch failed: {error}",
        ai_batch_complete: "AI Batch complete! {updated}/{total} updated",
        ai_batch_failed: "AI Batch analysis failed.",
        vivino_batch_running: "Refreshing all wines from Vivino...",
        vivino_batch_failed_reason: "Vivino Batch failed: {error}",
        vivino_batch_complete: "Vivino Batch complete! {updated}/{total} updated",
        photos_updated: { one: "{count} photo updated", other: "{count} photos updated" },
        photos_kept: { one: "{count} kept", other: "{count} kept" },
        ai_used: { one: "{count} used AI instead", other: "{count} used AI instead" },
        no_match: { one: "{count} no match at all", other: "{count} no match at all" },
        vivino_batch_failed: "Vivino Batch refresh failed.",
        vivino_updated: { one: "Vivino updated to {count} bottle.", other: "Vivino updated to {count} bottles." },
        vivino_update_failed: "Failed to update Vivino.",
        bottle_removed_more: { one: "Bottle removed — {count} more to choose", other: "Bottle removed — {count} more to choose" },
        bottle_removed_all: "Bottle removed — all Vivino removals resolved",
        remove_bottle_failed: "Failed to remove the bottle.",
        vivino_syncing: "Syncing your Vivino cellar & wishlist...",
        vivino_importing: "Importing your Vivino cellar & wishlist...",
        vivino_sync_failed_reason: "Vivino sync failed: {error}",
        vivino_import_failed_reason: "Vivino import failed: {error}",
        vivino_sync_failed: "Vivino sync failed.",
        vivino_import_failed: "Vivino import failed.",
        vivino_sync_complete: { one: "Vivino sync complete! {count} bottle imported", other: "Vivino sync complete! {count} bottles imported" },
        vivino_import_complete: { one: "Vivino import complete! {count} bottle imported", other: "Vivino import complete! {count} bottles imported" },
        sync_removed: { one: "· {count} bottle removed", other: "· {count} bottles removed" },
        sync_wishlist: { one: "+ {count} to buy list", other: "+ {count} to buy list" },
        sync_pushed: { one: "({count} pushed to Vivino)", other: "({count} pushed to Vivino)" },
        sync_removal_choices: { one: "— {count} removal needs your choice", other: "— {count} removals need your choice" },
        sync_conflicts: { one: "— {count} conflict needs your decision", other: "— {count} conflicts need your decision" },
    },
};

// English strings for components/inventory-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var inventory$4 = {
    title: "Inventory",
    tab_inventory: "Inventory",
    tab_history: "History",
    // Summary line above the list. The number is shown in bold.
    stat_bottles: { one: "{count} bottle", other: "{count} bottles" },
    // {shown} of {count} bottles match the current filters.
    stat_bottles_of: { one: "{shown} of {count} bottle", other: "{shown} of {count} bottles" },
    // {value} is an amount with its currency.
    stat_value: "{value} est. value",
    // Search, sort and filters.
    search_placeholder: "Search wines...",
    sort: {
        name: "Name",
        winery: "Winery",
        vintage: "Vintage",
        type: "Type",
        rating: "Rating",
        user_rating: "My Rating",
        price: "Price",
        drink_by: "Drink By",
        urgency: "Urgency",
        purchase_date: "Purchase Date",
        added_at: "Date Added",
        cabinet: "Cabinet",
    },
    sort_ascending: "Ascending",
    sort_descending: "Descending",
    filters: "Filters",
    more_filters: "More filters",
    // Quick-view chips; hint is the chip's tooltip.
    preset: {
        all: "All",
        all_hint: "Every wine in the cellar",
        drink_this_year: "Drink this year",
        drink_this_year_hint: 'Drink-by year {year} or earlier, or marked "Drink now" with no year. Excludes past peak.',
        past_peak: "Past peak",
        past_peak_hint: 'Marked "Past peak" by the AI analysis',
        unrated: "Not rated",
        unrated_hint: "You have not given these a personal star rating",
        incomplete: "Missing data",
        incomplete_hint: "Missing at least one of: food pairings, description, drink window, label photo",
        recent: "Added recently",
        recent_hint: "Added to the cellar in the last 30 days",
    },
    // Filter panel.
    filter_ready: "Ready to drink",
    any: "Any",
    drink_now: "Drink now",
    hold: "Hold",
    past_peak: "Past peak",
    not_analyzed: "Not analyzed",
    filter_pairs_with: "Pairs with",
    any_food: "Any food",
    // {button} is the "Fill from Vivino" button text.
    missing_pairings_hint: {
        one: "{count} wine has no pairing data. Only Vivino supplies pairings — use “{button}” below the list.",
        other: "{count} wines have no pairing data. Only Vivino supplies pairings — use “{button}” below the list.",
    },
    filter_country: "Country",
    filter_cabinet: "Cabinet",
    filter_min_rating: "Min rating",
    filter_max_price: "Max price",
    priced_only: "Priced wines only.",
    filter_vintage: "Vintage",
    vintage_from: "From",
    vintage_to: "To",
    // {shown} of {count} wines are listed.
    shown_of_total: { one: "{shown} of {count} wine shown", other: "{shown} of {count} wines shown" },
    filters_active: { one: "{count} filter active", other: "{count} filters active" },
    clear_all: "Clear all",
    no_match: "No wines match your search",
    // Footer count when the list is narrowed.
    shown_of_total_short: { one: "{shown} of {count} wine", other: "{shown} of {count} wines" },
    // A wine in the list: its drinking verdict and drink-by year.
    disposition_drink: "Drink",
    disposition_hold: "Hold",
    disposition_past_peak: "Past Peak",
    drink_by_year: "by {year}",
    // Enrichment bar under the list. The number is shown in bold.
    enrich_need_vivino: {
        one: "{count} missing pairings or description, never checked against Vivino",
        other: "{count} missing pairings or description, never checked against Vivino",
    },
    enrich_need_ai: {
        one: "{count} missing a drink window or verdict, never analyzed by AI",
        other: "{count} missing a drink window or verdict, never analyzed by AI",
    },
    enrich_miss_vivino: {
        one: "{count} checked against Vivino, still nothing — Vivino does add bottles over time",
        other: "{count} checked against Vivino, still nothing — Vivino does add bottles over time",
    },
    enrich_miss_ai: {
        one: "{count} analyzed by AI, still without a verdict",
        other: "{count} analyzed by AI, still without a verdict",
    },
    fill_from_vivino: "Fill from Vivino",
    analyze_with_ai: "Analyze with AI",
    retry_vivino: "Retry Vivino",
    retry_ai: "Retry AI",
    working: "Working…",
    // Enrichment confirmation.
    confirm_vivino_title: "Fill from Vivino?",
    confirm_vivino_retry_title: "Retry Vivino?",
    confirm_ai_title: "Analyze with AI?",
    confirm_ai_retry_title: "Retry AI analysis?",
    enrich_confirm_body: {
        one: "{count} wine will be looked up one at a time. This is a slow, rate-limited network call — expect it to run for a while, and leave the dialog open until it finishes.",
        other: "{count} wines will be looked up one at a time. This is a slow, rate-limited network call — expect it to run for a while, and leave the dialog open until it finishes.",
    },
    enrich_confirm_retry_note: "These were already checked and came back empty. The check date is updated either way, so you can always see when the last attempt was.",
    enrich_confirm_note_vivino: "Some will come back with nothing new — not every bottle exists in Vivino's catalogue. Those move to the retry line below rather than staying here.",
    enrich_confirm_note_ai: "Some will come back with nothing new — not every bottle exists in what the AI can infer. Those move to the retry line below rather than staying here.",
    enrich_fills_vivino: "Fills food pairings, description, rating and the label photo where Vivino has them. Existing values are kept.",
    enrich_fills_ai: "Fills the drinking verdict, drink window and critic scores where the AI can infer them. Existing values are kept.",
    start: "Start",
    // Enrichment progress and result.
    enrich_running_vivino: {
        one: "Refreshing {count} wine via Vivino…",
        other: "Refreshing {count} wines via Vivino…",
    },
    enrich_running_ai: {
        one: "Refreshing {count} wine via the AI…",
        other: "Refreshing {count} wines via the AI…",
    },
    refresh_failed: "Refresh failed: {error}",
    enrich_updated: { one: "{count} updated.", other: "{count} updated." },
    enrich_unchanged_vivino: {
        one: "{count} had nothing new on Vivino.",
        other: "{count} had nothing new on Vivino.",
    },
    enrich_unchanged_ai: {
        one: "{count} had nothing new from the AI.",
        other: "{count} had nothing new from the AI.",
    },
    enrich_unreachable: { one: "{count} could not be reached.", other: "{count} could not be reached." },
    enrich_try_later: "Their check date is updated — try again later.",
    enrich_moved_to_retry: "Their check date is updated; they move to the retry line.",
    // History view.
    history_loading: "Loading history...",
    history_empty: "No removal history yet",
    history_removed: { one: "{count} wine removed", other: "{count} wines removed" },
    restore: "Restore",
    clear_history: "Clear History",
    history_cleared: "History cleared",
    wine_restored: "Wine restored to Unassigned",
    wine_restore_failed: "Failed to restore wine",
    // Storage size line; {total} and {history} are sizes such as "120 KB".
    storage_info: {
        one: "Database {total} · history {history} ({share}%) · {count} wine, {archived} archived",
        other: "Database {total} · history {history} ({share}%) · {count} wines, {archived} archived",
    },
    storage_heavy: "Home Assistant rewrites this whole file on every change — clearing old history speeds up every edit.",
    size_b: "{n} B",
    size_kb: "{n} KB",
    size_mb: "{n} MB",
    // Counts used in backup and restore messages, joined into a list.
    racks: { one: "{count} rack", other: "{count} racks" },
    buy_list_items: { one: "{count} buy list item", other: "{count} buy list items" },
    // Footer buttons.
    server_backup: "Server Backup",
    server_backup_title: "Save timestamped backup to HA server",
    server_restore: "Server Restore",
    server_restore_title: "Restore from a server backup",
    restoring: "Restoring…",
    download: "Download",
    download_title: "Download full cellar backup as JSON",
    upload: "Upload",
    upload_title: "Restore cellar from a JSON backup file",
    import_csv: "Import CSV",
    import_csv_title: "Import wines from a CSV or TSV file — a Cork Dork export, a CellarTracker export, or any spreadsheet with a Name column",
    importing: "Importing…",
    export_csv: "Export CSV",
    export_csv_title: "Export wines as CSV",
    // Backup / restore messages. {contents} is a list such as "12 wines, 2 racks".
    backup_saved: "Backup saved — {contents}",
    backup_failed: "Backup failed: {error}",
    invalid_backup_no_wines: "Invalid backup file: missing wines array.",
    invalid_backup_no_cabinets: "Invalid backup file: missing cabinets array.",
    invalid_json: "Invalid JSON file: {error}",
    restore_failed: "Restore failed: {error}",
    restored: "Restored {contents}!",
    restored_from: "Restored {contents} from {filename}",
    server_backup_failed: "Server backup failed: {error}",
    server_backup_saved: "Saved {contents} to server",
    saved: "Saved!",
    list_backups_failed: "Failed to list backups: {error}",
    keep_every: "Keeping every server backup.",
    keep_recent: {
        one: "Keeping the {count} most recent server backup.",
        other: "Keeping the {count} most recent server backups.",
    },
    keep_save_failed: "Could not save retention: {error}",
    delete_failed: "Delete failed: {error}",
    deleted_file: "Deleted {filename}",
    // Server backup picker.
    server_backups_title: "Server Backups",
    keep_last: "Keep the last",
    keep_all_option: "All (never delete)",
    keep_n_option: { one: "{count} backup", other: "{count} backups" },
    // {button} is the "Server Backup" button text.
    no_server_backups: 'No server backups found. Use "{button}" to create one.',
    // {replace} is the word "replace" below, shown in bold.
    server_restore_intro: "Select a backup to restore — this will {replace} all current data.",
    replace_word: "replace",
    // {size} is the total size on disk, such as "1.2 MB".
    backups_stored: { one: "{count} stored, {size} on disk.", other: "{count} stored, {size} on disk." },
    unreadable_file: "unreadable file",
    delete_backup_title: "Delete this backup",
    // CSV import: update-or-add confirmation. Numbers are shown in bold.
    update_existing_title: "Update existing wines?",
    update_existing_body: "This CSV looks like an edited export — some rows carry the ID of a wine already in your cellar.",
    import_matches: { one: "{count} row matches existing wines", other: "{count} rows match existing wines" },
    import_new: { one: "{count} new", other: "{count} new" },
    update_only_columns: "Updating only touches the columns present in the file; blank cells leave the stored value alone.",
    add_all_new: "Add all as new",
    update_n: { one: "Update {count} wine", other: "Update {count} wines" },
    // JSON restore confirmation. {replace} is the word "replace" above, in bold.
    restore_title: "Restore Backup?",
    restore_body: "This will {replace} all your current cellar data with the backup. This action cannot be undone.",
    backup_contains: "Backup contains:",
    created: "Created: {date}",
    restore_now: "Restore Now",
};

// English strings for components/add-wine-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var addWine$4 = {
    title: "Add Wine",
    title_buy_list: "Add to Buy List",
    // Scan step
    scan: {
        looking_up_barcode: "Looking up barcode...",
        cancel_scan: "Cancel Scan",
        analyzing_label: "Analyzing label with AI...",
        front_captured: "Front label captured",
        back_prompt: "Add a photo of the back label too? It often has the vintage year (and sometimes a barcode).",
        add_back_photo: "Add Back Photo",
        skip_front_only: "Skip, Use Front Only",
        photograph_back: "Now photograph the back label",
        scan_barcode: "Scan Barcode",
        scan_barcode_desc: "Point camera at wine bottle barcode",
        recognize_label: "Recognize Label",
        recognize_label_desc: "Take a photo of the wine label",
        recognize_label_needs_key: "Requires Gemini API key in settings",
        recognize_label_needs_key_title: "Configure Gemini API key in integration settings",
        or_enter_manually: "or enter manually",
        barcode_placeholder: "Enter barcode...",
        look_up: "Look Up",
        or_search_by_name: "or search by name",
        search_placeholder: "Search wine name...",
        search: "Search",
        results: { one: "{count} result — tap to select", other: "{count} results — tap to select" },
        skip_manual: "Skip → Manual Entry",
    },
    // Scan step errors
    error: {
        no_match_try_photo: "No match for this barcode. Take a photo of the label instead.",
        no_match_manual: "No match for this barcode. You can enter details manually.",
        lookup_failed_try_photo: "Barcode lookup failed. Take a photo of the label instead.",
        lookup_failed_manual: "Barcode lookup failed. You can enter details manually.",
        no_results: "No results found. You can enter details manually.",
        search_failed: "Search failed. You can enter details manually.",
        unknown_error: "Unknown error",
        label_failed: "Label recognition failed: {error}",
        label_error: "Label recognition error: {error}",
        bin_full: "{name} is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",
        unnamed_box_full: "This box is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",
        unnamed_bin_full: "This bin is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",
        container_full: "{name} is full. Free a slot, or raise its capacity in Manage Racks.",
        no_free_slot: "No free slot left at that destination.",
        add_buy_list_failed: "Failed to add to buy list.",
        add_wine_failed: "Failed to add wine.",
        no_position: "Pick a zone, or enter both Row and Column, so the bottle has a findable spot.",
        outside_rack: "That slot is outside {rack} ({rows} rows × {cols} columns).",
        storage_row: "That row is a bin or box, not grid slots — pick it from the zone list above.",
        slot_full: "Row {row}, column {col} is full ({used}/{depth} deep).",
    },
    // Details step
    field: {
        name_required: "Wine Name *",
        name: "Name",
        winery: "Winery",
        vintage: "Vintage",
        type: "Type",
        purchase_price: "Purchase Price",
        current_value: "Current Value",
        region: "Region",
        country: "Country",
        purchase_date: "Purchase Date",
        drink_by: "Drink By",
        drink_by_placeholder: "e.g. 2030",
        notes: "Notes",
        my_rating: "My Rating",
        cabinet: "Cabinet",
        position: "Position",
    },
    buy_list: "Buy List",
    buy_list_title: "Save to buy list instead of cellar",
    // Location step
    location: {
        title: "Choose Location",
        hint: "Select a cabinet and position for this bottle",
        cabinet_slots: "{rows}×{cols} slots",
        zone_label: "Bulk / Box Zone",
        no_zone: "None — use grid Row/Col",
        zone_full_title: "Full — free a slot or raise its capacity",
        row: "Row (1-based)",
        column: "Column (1-based)",
    },
    // Placement suggestions
    suggest: {
        title: "Suggested — where its relatives are",
        full: "Full · {used}/{capacity}",
        room: "Room",
        free: { one: "{count} free", other: "{count} free" },
        // {target} is replaced by a button showing where the split would go.
        alternative: "No room left there — split the series into {target} ({free}), or free a slot first.",
    },
    // Confirm step
    confirm: {
        title: "Confirm & Add",
        position_grid: "Row {row}, Col {col}",
        not_specified: "Not specified",
        rating_value: "{rating}/5",
        qty_label: "Bottles",
        qty_unassigned: "Identical bottles, added unassigned.",
        qty_destination_full: "That destination is full.",
        qty_free_here: { one: "{count} slot free here.", other: "{count} slots free here." },
        qty_consecutive: { one: "The {count} bottle takes a free slot.", other: "The {count} bottles take consecutive free slots." },
        add_to_buy_list: "Add to Buy List",
        add_wine: "Add Wine",
        add_bottles: { one: "Add {count} Bottle", other: "Add {count} Bottles" },
    },
};

// English strings for components/wine-detail-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var detail$4 = {
    // Field labels (edit form and the details grid).
    field: {
        wine_name: "Wine Name",
        winery: "Winery",
        vintage: "Vintage",
        type: "Type",
        price: "Price",
        purchase_price: "Purchase Price",
        current_value: "Current Value",
        region: "Region",
        country: "Country",
        alcohol: "Alcohol",
        alcohol_placeholder: "e.g. 13.5%",
        purchase_date: "Purchase Date",
        purchased: "Purchased",
        drink_by: "Drink By",
        drink_by_placeholder: "e.g. 2030",
        barcode: "Barcode",
        notes: "Notes",
    },
    // Bottle photo (front / back label).
    image_alt_back: "{name} (back label)",
    front_label: "Front label",
    back_label: "Back label",
    replace_photo: "Replace photo",
    replace_back_photo: "Replace back label photo",
    delete_photo: "Delete photo",
    delete_back_photo: "Delete back label photo",
    delete_photo_confirm: "Delete this bottle's photo?",
    delete_back_photo_confirm: "Delete this bottle's back label photo?",
    tap_to_locate: "Tap to locate",
    // Disposition badge; the stored codes are D / H / P.
    disposition: {
        drink_now: "Drink Now",
        hold: "Hold",
        past_peak: "Past Peak",
    },
    // Disposition banner. {window} is a year range such as "2025-2030";
    // {date} is the bottle's drink-by value.
    banner: {
        drink_now: "Drink now",
        drink_now_window: "Drink now • {window}",
        hold: "Hold",
        hold_window: "Hold • drink {window}",
        hold_until: "Hold until {date}",
        past_peak: "Past peak",
        past_peak_window: "Past peak • was {window}",
    },
    drink_window: "Drink window: {window}",
    // Vivino rating line; {count} is already formatted for the locale.
    vivino_ratings: { one: "Vivino ({count} rating)", other: "Vivino ({count} ratings)" },
    my_rating: "My Rating",
    not_rated: "Not rated",
    // Action buttons (the emoji stays in the code).
    ai_scan: "AI Scan",
    copy: "Copy",
    move: "Move",
    // When Vivino / AI data was last fetched. {updated} and {checked} are
    // formatted dates.
    source_ai: "AI",
    source_nothing_found: "nothing found · checked {checked}",
    source_rechecked: "{updated} · rechecked {checked}, nothing new",
    // Tasting notes.
    tasting_notes: "Tasting Notes",
    aroma: "Aroma",
    aroma_placeholder: "Berries, oak, vanilla...",
    taste: "Taste",
    taste_placeholder: "Full-bodied, tannic...",
    finish: "Finish",
    finish_placeholder: "Long, smooth...",
    overall: "Overall",
    overall_placeholder: "Overall impression...",
    no_tasting_notes: "No tasting notes yet. Tap Edit to add your thoughts.",
    // Remove prompt.
    remove_title: "Remove Wine",
    remove_prompt: "Why are you removing this bottle?",
    // Offer of a different photo after a Vivino refresh.
    vivino_photo_title: "Vivino Photo Available",
    vivino_photo_text: "Vivino found a different bottle photo. Keep your current photo or use Vivino's?",
    vivino_photo_current: "Current",
    keep_my_photo: "Keep My Photo",
    use_vivino_photo: "Use Vivino's",
    // Offer to fall back to AI when Vivino has no match or no price.
    no_vivino_match_title: "No Vivino Match",
    no_vivino_match_text: "Vivino couldn't find a confident match for this wine. Try AI instead?",
    no_price_title: "No Price Found",
    no_price_text: "Vivino has no price for this wine in the selected currency. Estimate it with AI?",
    use_ai_once: "Use AI Once",
    always_use_ai: "Always Use AI Automatically",
};

// English strings for components/rack-settings-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var rack$4 = {
    title_list: "Manage Racks",
    title_add: "Add Rack",
    title_edit: "Edit Rack",
    title_delete: "Delete Rack?",
    add_rack_button: "+ Add Rack",
    default_name: "New Rack",
    // Rack list
    meta_grid: "{rows} × {cols} grid",
    meta_grid_deep: "{rows} × {cols} grid × {depth} deep",
    meta_storage: { one: "{count} storage", other: "{count} storage" },
    move_up: "Move up",
    move_down: "Move down",
    delete_short: "Del",
    // Form
    rack_name: "Rack Name",
    position_label: "Position on the card",
    position_auto: "Automatic: next to the previous rack when there is room",
    position_new_line: "Start on a new line",
    position_full_width: "Full width: a line of its own",
    grid_layout: "Grid Layout",
    rows: "Rows",
    columns: "Columns",
    depth: "Depth",
    // Short label for grid row {n} (1-based), e.g. "R3".
    row_short: "R{n}",
    type_slots: "Slots",
    type_bulk: "Bulk Bin",
    type_box: "Wine Box",
    zone_name_placeholder: "Zone name",
    // Box size option: a box of {n} bottles.
    box_size: "{n}-pk",
    row_slots_title: "Slots in this row (fewer for a stacked layer)",
    // Shown after the slot-count stepper of a row; the number itself is in the stepper.
    row_slots: { one: "slot", other: "slots" },
    row_slots_deep: { one: "slot × {depth} deep", other: "slots × {depth} deep" },
    stacked_shelf: "Stacked shelf",
    stacked_shelf_title: "Each row one slot shorter than the row below it, centred over its gaps",
    all_rows_full_width: "All rows full width",
    // {unassigned} is replaced by the bold word "Unassigned".
    displaced_warning: {
        one: "This leaves {count} bottle without a slot. It will be moved to {unassigned} — nothing is deleted, and you can put it back anywhere.",
        other: "This leaves {count} bottles without a slot. They will be moved to {unassigned} — nothing is deleted, and you can put them back anywhere.",
    },
    unnamed_wine: "Unnamed wine",
    and_more: { one: "…and {count} more", other: "…and {count} more" },
    // Delete confirmation; {name} is replaced by quoted_name in bold.
    delete_confirm: "Are you sure you want to delete {name}?",
    quoted_name: "\"{name}\"",
    delete_unassigned: { one: "{count} wine will be unassigned.", other: "{count} wines will be unassigned." },
    deleting: "Deleting…",
    error_add: "Failed to add rack.",
    error_update: "Failed to update rack.",
    error_delete: "Failed to delete rack.",
    error_reorder: "Failed to reorder racks.",
};

// English strings for components/cabinet-grid.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var grid$4 = {
    // Shown instead of a vintage for a non-vintage wine.
    nv: "NV",
    // Tooltip suffix on a slot holding several bottles: {count} of {depth} positions used.
    depth_tooltip: "[{count}/{depth} deep]",
    empty_cell_title: "Empty - Row {row}, Col {col}",
    // Box size: a box of {n} bottles.
    box_size: "{n}-pk",
    rack_title: "Tap to view and reorder this rack",
};

// English strings for components/wine-list-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var wineList$4 = {
    title_capture: "Scan List",
    title_results: "Scanned List",
    error_no_wines: "No wines found in the image. Try a clearer photo.",
    error_extraction: "Extraction failed: {error}",
    // Value of the list price against the market price.
    value_great: "Great Value",
    value_fair: "Fair Price",
    value_typical: "Typical",
    value_premium: "Premium",
    in_cellar: "IN CELLAR",
    // Shown instead of a vintage for a non-vintage wine.
    nv: "NV",
    drink_window: "Drink window:",
    by_the_glass: "By the glass:",
    size: "Size:",
    vivino: "Vivino:",
    // {count} is the number of Vivino ratings, already formatted.
    ratings_count: { one: "({count} rating)", other: "({count} ratings)" },
    add_button: "+ Add",
    buy_button: "Buy",
    already_scanned: {
        one: "{count} wine already scanned. Take another photo to add more.",
        other: "{count} wines already scanned. Take another photo to add more.",
    },
    capture_hint: "Take a photo of a wine list or receipt to see ratings, scores, and value.",
    back_to_results: "Back to Results ({count})",
    analyzing: "Analyzing list...",
    analyzing_detail: "Gemini is reading wines and scoring them",
    analyzing_long: "Long lists may take up to 3 minutes",
    wines_found: { one: "{count} wine found", other: "{count} wines found" },
    prices_in: "Prices in {currency}",
    get_vivino_scores: "Get Vivino Scores",
    scan_another_page: "Scan Another Page",
};

// English strings for components/vivino-ai-settings-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
// Language and currency codes (EN, USD...) are shown as codes, untranslated.
var settings$4 = {
    title: "Vivino / AI Settings",
    ai_fallback_always: "Always try AI when Vivino finds no match",
    language: "Vivino/AI language",
    currency: "Currency",
    info_title: "🍇 Vivino vs 🤖 AI — What Each Provides",
    vivino_provides: "🍇 Vivino provides:",
    vivino_photo: "Bottle photo",
    vivino_rating: "Community rating (★) and number of ratings",
    vivino_price: "Market price",
    vivino_food: "Food pairings",
    vivino_alcohol: "Alcohol %",
    vivino_details: "Grape variety, region, country, type (when found)",
    ai_provides: "🤖 AI provides:",
    ai_price: "Estimated price (only fills in when Vivino has none)",
    ai_description: "Tasting description",
    ai_critics: "Critic scores (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",
    ai_window: "Drink Now / Hold / Past Peak + drinking window",
    ai_details: "Grape variety, region, country, type — only when scanning a label photo, not on a refresh",
    ai_note: "AI never provides a photo, a Vivino community rating, or food pairings — when Vivino can't find a confident match, AI fills in what it can (mainly price, description, and critic scores), not everything Vivino would have.",
};

// English strings for components/arrangement-dialog.ts and utils/arrange.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var arrange$4 = {
    // components/arrangement-dialog.ts
    title: "🧹 Arrangement",
    empty: "Nothing worth moving. Your cellar agrees with itself.",
    intro: "Read from where your bottles already are — there are no rules to configure. Tick a move once you have actually made it; nothing is recorded before that.",
    section_consolidate: "Scattered",
    section_consolidate_blurb: "Bottles of one wine sitting in several places.",
    section_outlier: "Odd ones out",
    section_outlier_blurb: "Bins that are almost entirely one kind of wine, with a stray or two.",
    section_buried: "Hard to reach",
    section_buried_blurb: "Bottles due soon, stuck behind ones you meant to keep.",
    bottle: "Bottle",
    recording: "Recording...",
    // Button confirming the user physically made the moves; {count} is how many.
    moved: { one: "I moved it", other: "I moved all {count}" },
    leave_it: "Leave it as it is",
    noted: "Noted",
    // {label} is a place in the cellar, e.g. "Rack 1 · Slot 4".
    error_filled_up: "{label} filled up before the move could be recorded.",
    // {error} is the error text from Home Assistant.
    error_record: "Could not record the move: {error}",
    // utils/arrange.ts: findings. {name} is a wine name, {places} how many
    // different places its {count} bottles are spread over.
    scatter_title: {
        one: "{name} — {count} bottle across {places} places",
        other: "{name} — {count} bottles across {places} places",
    },
    scatter_title_unnamed: {
        one: "This wine — {count} bottle across {places} places",
        other: "This wine — {count} bottles across {places} places",
    },
    // {target} is the place to gather into; it holds {held} of the bottles and
    // has room for {room} more of the {strays} stored elsewhere.
    scatter_detail_partial: "{target} holds {held} of them and has room for {room} more, not all {strays}. Gathering what fits still cuts the search in half.",
    scatter_detail: "{target} already holds {held} of them and has room for the other {room}.",
    // {label} is a bin, {percent} a whole number, {type} a wine type such as "Red".
    outlier_title: "{label} is {percent}% {type}",
    outlier_detail: {
        one: "One bottle does not belong to that group. Nothing says this bin is only for {type} — but it nearly is.",
        other: "{count} bottles do not belong to that group. Nothing says this bin is only for {type} — but it nearly is.",
    },
    // {year} is the drink-by year.
    buried_title_year: "{name} is due by {year} but hard to reach",
    buried_title: "{name} is due but hard to reach",
    buried_title_unnamed_year: "A bottle is due by {year} but hard to reach",
    buried_title_unnamed: "A bottle is due but hard to reach",
    // {slot} is the depth position, {label} the place; {count} bottles in front.
    buried_detail: {
        one: "It sits at slot {slot} of {label}, behind a bottle marked to keep. Swap them by hand next time the door is open.",
        other: "It sits at slot {slot} of {label}, behind {count} bottles marked to keep. Swap them by hand next time the door is open.",
    },
};

// English strings for components/barcode-scanner.ts, components/label-camera.ts and utils/camera.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var scanner$4 = {
    // utils/camera.ts: why the live camera cannot be used.
    camera_needs_https: "The live camera needs a secure connection. Home Assistant is being served over http://, and browsers only allow camera access over https:// (or on localhost).",
    camera_unsupported: "This browser does not offer live camera access.",
    camera_denied: "Camera access was denied. Allow it for this site in your browser settings.",
    camera_not_found: "No camera found on this device.",
    camera_busy: "The camera is busy or unavailable — another app may be using it.",
    camera_failed: "Could not access the camera.",
    camera_failed_named: "Could not access the camera ({name}).",
    // components/barcode-scanner.ts
    barcode_unsupported: "Barcode scanning is not supported on this browser. Please enter the barcode manually below.",
    barcode_enter_manually: "{reason} Enter the barcode manually below.",
    barcode_hint: "Point the camera at the barcode on the bottle",
    // components/label-camera.ts
    captured_label_alt: "Captured label",
    device_camera_hint: "The button below opens your device's own camera, which works either way.",
    take_photo_title: "Take photo",
    label_hint: "Point the camera at the wine label",
    take_a_photo: "📷 Take a photo",
    upload_from_gallery: "📁 Upload from gallery",
};

// English strings for components/search-bar.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var search$4 = {
    placeholder: "Search wines...",
    clear: "Clear search",
};

// English strings for utils/suggest.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var suggest$4 = {
    // Why a container is suggested for a new bottle. {count} is how many
    // related bottles already sit there.
    same_wine_exact: {
        one: "{count} bottle of this exact wine already here",
        other: "{count} bottles of this exact wine already here",
    },
    // {years} is a comma-separated list of vintages, e.g. "2015, 2018".
    same_wine_years: {
        one: "{count} bottle of this wine here ({years})",
        other: "{count} bottles of this wine here ({years})",
    },
    same_wine: {
        one: "{count} bottle of this wine already here",
        other: "{count} bottles of this wine already here",
    },
    same_winery: {
        one: "{count} bottle from {winery} here",
        other: "{count} bottles from {winery} here",
    },
    same_winery_unnamed: {
        one: "{count} bottle from this winery here",
        other: "{count} bottles from this winery here",
    },
    // {region} is a wine region, {type} a wine type such as "Red".
    same_family: {
        one: "{count} bottle of {region} {type} here",
        other: "{count} bottles of {region} {type} here",
    },
    // {family} is a region or a wine type, whichever is known.
    same_family_one: {
        one: "{count} bottle of {family} here",
        other: "{count} bottles of {family} here",
    },
};

// English strings for utils/csv-import.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
var csv$4 = {
    // Why a file could not be imported: CsvError codes from parseWineCsv().
    error: {
        no_rows: "The file needs a header row and at least one row of wines.",
        no_name_column: 'No wine name column found. Name it "Name", "Wine Name" or "Wine".',
        all_consumed: "Every row is marked as consumed or has no bottles left, so there is nothing to import.",
        no_wines: "No wines found in the file.",
    },
    // {error} is a message above, or the server's own error text.
    import_failed: "Import failed: {error}",
    // Remarks on the parsed file, shown after the import result.
    skipped_consumed: {
        one: "{count} row skipped as already drunk or with no bottles left.",
        other: "{count} rows skipped as already drunk or with no bottles left.",
    },
    // {max} is the most bottles one row may expand to.
    capped_rows: {
        one: "{count} row listed more than {max} bottles; {max} were imported for it.",
        other: "{count} rows listed more than {max} bottles; {max} were imported for each.",
    },
    // Import result.
    result_imported: {
        one: "Imported {count} wine successfully!",
        other: "Imported {count} wines successfully!",
    },
    result_updated: {
        one: "Updated {count} wine.",
        other: "Updated {count} wines.",
    },
    // {count} wines updated, {added} new ones added.
    result_updated_added: {
        one: "Updated {count} wine, added {added} new.",
        other: "Updated {count} wines, added {added} new.",
    },
    location_skipped: {
        one: "{count} row kept its previous spot — the location given was unknown, out of range or already taken.",
        other: "{count} rows kept their previous spot — the location given was unknown, out of range or already taken.",
    },
};

// English strings for where a bottle sits (models.ts getWineLocation,
// utils/location.ts). {cabinet} is the rack's own name.
var location$4 = {
    unassigned: "Unassigned",
    storage: "Storage",
    bulk_bin: "Bulk Bin",
    box: "Box",
    slot: "Slot {n}",
    grid_cell: "R{row}C{col}",
    in_slot: "{cabinet} · {slot}",
    in_zone_slot: "{cabinet} · {zone} · Slot {n}",
    in_zone: "{cabinet} · {zone}",
};

// en: one file per area of the card, so translators and code changes
// in different areas never touch the same file.
var en = { common: common$4, card: card$4, inventory: inventory$4, addWine: addWine$4, detail: detail$4, rack: rack$4, grid: grid$4, wineList: wineList$4, settings: settings$4, arrange: arrange$4, scanner: scanner$4, search: search$4, suggest: suggest$4, csv: csv$4, location: location$4 };

// nl translation of ../en/common.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var common$3 = {
    type: {
        red: "Rood",
        white: "Wit",
        rosé: "Rosé",
        sparkling: "Mousserend",
        dessert: "Dessert",
        spirit: "Gedistilleerd",
    },
    reason: {
        drank: "Gedronken",
        gifted: "Weggegeven",
        sold: "Verkocht",
        broken: "Gebroken",
        spoiled: "Bedorven",
        other: "Anders",
        removed_on_vivino: "Verwijderd op Vivino",
    },
    grape_label: "Druivenras",
    grape_short: "Druif",
    style_label: "Stijl",
    all: "Alle",
    save: "Opslaan",
    cancel: "Annuleren",
    close: "Sluiten",
    delete: "Verwijderen",
    edit: "Bewerken",
    back: "Terug",
    next: "Volgende",
    done: "Klaar",
    add: "Toevoegen",
    remove: "Verwijderen",
    yes: "Ja",
    no: "Nee",
    ok: "OK",
    loading: "Laden…",
    saving: "Opslaan…",
    unknown: "Onbekend",
    bottles: { one: "{count} fles", other: "{count} flessen" },
    wines: { one: "{count} wijn", other: "{count} wijnen" },
};

// nl translation of ../en/card.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var card$3 = {
    config_cabinets_per_row: "cabinets_per_row moet een geheel getal van 1 tot en met 12 zijn",
    loading: "Wijnkelder laden...",
    credit: "oorspronkelijk gemaakt door {author}",
    zone_fallback: "Zone",
    storage_fallback: "Opslag",
    slot: "Vak {n}",
    slot_empty: "Leeg",
    nv: "NV",
    add_slot: "Vak toevoegen",
    delete_slot_title: "Dit vak verwijderen",
    depth: {
        front: "Voor",
        second: "2e",
        third: "3e",
        fourth: "4e",
        fifth: "5e",
        sixth: "6e",
        nth: "{n}e",
    },
    header: {
        ai_batch_title: "Volledige AI-analyse van alle wijnen (advies, scores, prijs, beschrijving)",
        ai_scanning: "AI-scan bezig...",
        ai_batch_scan: "AI-batchscan",
        vivino_batch_title: "Alle wijnen vernieuwen vanuit Vivino (scores, prijs, beschrijving)",
        vivino_scanning: "Vivino-scan bezig...",
        vivino_batch_scan: "Vivino-batchscan",
        vivino_sync_title: "Tweerichtingssynchronisatie: importeer uit Vivino en stuur je Cork Dork-wijzigingen terug",
        vivino_import_title: "Importeer je Vivino-kelder en verlanglijst in Cork Dork (schrijft nooit naar Vivino)",
        vivino_syncing: "Vivino synchroniseren...",
        vivino_importing: "Vivino importeren...",
        vivino_sync: "Vivino-sync",
        vivino_import: "Vivino-import",
        scan_list_title: "Scan een wijnkaart of bon voor scores en prijs-kwaliteit",
        scan_list: "Lijst scannen",
        inventory_title: "Bekijk de volledige kelderinventaris",
        inventory: "Inventaris",
        add_wine: "Wijn toevoegen",
    },
    banner: {
        copying: '"{name}" kopiëren — tik op lege vakken of bulk-/kistzones om kopieën te plaatsen',
        moving: '"{name}" verplaatsen — tik op een vak om de fles te plaatsen',
        placing: '"{name}" plaatsen — tik op een vak in je kelder',
    },
    stats: {
        bottles: { one: "fles", other: "flessen" },
        capacity: "capaciteit",
        available: "beschikbaar",
        value: "waarde",
        tidy_ups: { one: "opruimtip", other: "opruimtips" },
        tidy_ups_title: "Suggesties op basis van waar je flessen nu al liggen",
    },
    tabs: {
        all_sections: "Alle secties",
        unassigned: "Niet toegewezen ({count})",
        buy_list: "Kooplijst ({count})",
        manage_racks: "Rekken beheren",
        settings: "Vivino/AI-instellingen",
    },
    removal: {
        title: "Vivino heeft flessen verwijderd — kies hier welke je wilt verwijderen",
        unknown_wine: "Onbekende wijn",
        choose: "kies {count}",
        hint: "Kandidaten zijn hieronder oranje omcirkeld — klik op de fles die echt weg is.",
    },
    removal_confirm: {
        title: "Deze fles verwijderen?",
        position: "{position} · verwijderd op Vivino, hier naar de geschiedenis verplaatst",
        button: "Deze fles verwijderen",
    },
    position: {
        cabinet_fallback: "Kast",
        zone: "zone {zone}",
        row_slot: "rij {row}, vak {slot}",
    },
    conflict: {
        title: "Synchronisatieconflicten — beide kanten zijn gewijzigd; jij beslist wat klopt",
        label_fallback: "Vivino-wijn {id}",
        counts: "Vivino: {vivino} · hier: {here}",
        hint: "Je flessen zijn hieronder omcirkeld. Corrigeer ze indien nodig (open een fles om haar te verwijderen, plak om toe te voegen) en bevestig dan:",
        syncing: "Synchroniseren met Vivino...",
        confirm_button: "Cork Dork klopt — zet Vivino op {count}",
        confirm_title: "Dit aantal naar Vivino synchroniseren?",
        confirm_body: {
            one: "Vivino wordt ingesteld op {count} fles — het aantal dat nu in Cork Dork staat. De aanpassing verschijnt in je Vivino-kelderhistorie en kan daar ongedaan worden gemaakt.",
            other: "Vivino wordt ingesteld op {count} flessen — het aantal dat nu in Cork Dork staat. De aanpassing verschijnt in je Vivino-kelderhistorie en kan daar ongedaan worden gemaakt.",
        },
        confirm_yes: "Ja — Vivino bijwerken",
    },
    buy_list: {
        empty: "Je kooplijst is leeg",
        empty_hint: "Gebruik 🛒 Kooplijst bij Wijn toevoegen, of 🛒 Kopen in de lijstscanner",
        move_to_cellar_title: "Naar kelder verplaatsen",
        cellar_button: "Kelder",
        remove_title: "Van kooplijst verwijderen",
    },
    unassigned_hint: "Deze wijnen zijn aan geen enkel rek toegewezen. Tik op een wijn voor details en gebruik dan Verplaatsen om hem een plek te geven.",
    disposition: {
        drink: "Drinken",
        hold: "Bewaren",
        past_peak: "Over hoogtepunt",
    },
    no_matches: "Geen wijnen gevonden voor je zoekopdracht",
    empty_title: "Je kelder is leeg",
    empty_hint: 'Tik op "Wijn toevoegen" om je collectie op te bouwen',
    vivino_batch: {
        photos_question: "Sommige wijnen hebben al een foto. Wat moet er met die foto's gebeuren?",
        ai_fallback: "AI proberen voor wijnen zonder betrouwbare Vivino-match",
        keep_photos: "Mijn foto's behouden",
        replace_photos: "Vervangen door Vivino-foto's",
    },
    ai_batch: {
        confirm_title: "AI-batchscan uitvoeren?",
        confirm_body: {
            one: "Dit voert een volledige AI-analyse uit op alle {count} wijn, één API-aanroep per fles. Dit kan even duren en flink wat AI-tegoed verbruiken.",
            other: "Dit voert een volledige AI-analyse uit op alle {count} wijnen, één API-aanroep per fles. Dit kan even duren en flink wat AI-tegoed verbruiken.",
        },
        run: { one: "Uitvoeren op {count} wijn", other: "Uitvoeren op {count} wijnen" },
    },
    depth_panel: {
        title: "Rij {row}, kol. {col}",
        deep: "{count}/{max} diep",
    },
    zone_panel: {
        bottles: "{count}/{capacity} flessen",
        stored: "{count}/{capacity} opgeslagen",
        sort_title: "Vakken hernummeren op volgorde van toevoegen",
        sorting: "Sorteren…",
        sort_by_date: "Sorteren op datum",
        sort_confirm_title: "Herordenen op datum van toevoegen?",
        sort_confirm_body: "Elke fles in {zone} gaat naar een vak dat past bij wanneer hij is toegevoegd. Een volgorde die je zelf hebt aangebracht gaat verloren. Vak 1 is de best bereikbare plek.",
        oldest_first: "Oudste eerst",
        oldest_first_title: "Vak 1 bevat de fles die het langst in deze bak ligt — voor een bak die je op een rij vult",
        newest_first: "Nieuwste eerst",
        newest_first_title: "Vak 1 bevat de fles die je het laatst hebt toegevoegd — voor een bak die je stapelt, met de nieuwste bovenop",
        box_header: "Kist {n} ({size} flessen)",
        box_size_option: "{size} fl.",
        add_box: "Kist toevoegen",
    },
    rack_panel: {
        bottles: "{count}/{total} flessen",
        deep: "{count} diep",
    },
    confirm: {
        delete_zone_slot: "Vak {n} verwijderen?",
        delete_zone_slot_wine: 'Vak {n} verwijderen? "{name}" wordt verplaatst naar Niet toegewezen.',
        delete_rack_slot: "Dit vak verwijderen?",
        delete_rack_slot_wine: 'Dit vak verwijderen? "{name}" wordt verplaatst naar Niet toegewezen.',
    },
    toast: {
        zone_full_paste: '"{name}" is vol — hier plakken kan niet.',
        zone_full_move: '"{name}" is vol — hierheen verplaatsen kan niet.',
        resize_zone_failed: "Formaat van zone wijzigen mislukt",
        resize_rack_failed: "Formaat van rek wijzigen mislukt",
        rack_min_size: "Het rek kan niet kleiner",
        slot_deleted: "Vak verwijderd",
        slot_deleted_unassigned: "Vak verwijderd, wijn niet meer toegewezen",
        delete_slot_failed: "Vak verwijderen mislukt",
        wine_reordered: "Wijn verplaatst in volgorde",
        reorder_failed: "Wijn herordenen mislukt",
        sorted_newest: "Nieuwste flessen eerst",
        sorted_oldest: "Oudste flessen eerst",
        sort_failed: "Sorteren mislukt",
        wine_unassigned: "Deze wijn is niet toegewezen",
        located_in: "In {location}",
        moved_wine: '"{name}" verplaatst',
        wine_moved: "Wijn verplaatst",
        wines_swapped: "Wijnen omgewisseld",
        move_failed: "Wijn verplaatsen mislukt",
        move_undo_failed: "Verplaatsen mislukt en kon niet ongedaan worden gemaakt — controleer beide vakken",
        tap_to_move: 'Tik op een vak om "{name}" te verplaatsen',
        tap_to_place: 'Tik op een vak om "{name}" te plaatsen',
        copied: '"{name}" gekopieerd — tik op lege vakken of bulk-/kistzones om te plakken',
        pasted: "Wijn geplakt! Tik op meer lege vakken of klik op ✕ om te stoppen.",
        paste_failed: "Wijn plakken mislukt.",
        moved_to_cellar: '"{name}" naar kelder verplaatst',
        move_to_cellar_failed: "Naar kelder verplaatsen mislukt",
        removed_from_buy_list: "Van kooplijst verwijderd",
        remove_from_buy_list_failed: "Van kooplijst verwijderen mislukt",
        dismiss_failed: "Suggestie negeren mislukt",
        language_failed: "Taal wijzigen mislukt",
        currency_failed: "Valuta wijzigen mislukt",
        ai_fallback_failed: "AI-terugvalinstelling wijzigen mislukt",
        errors: { one: "({count} fout)", other: "({count} fouten)" },
        ai_batch_running: "Volledige AI-analyse van alle wijnen bezig...",
        ai_batch_failed_reason: "AI-batch mislukt: {error}",
        ai_batch_complete: "AI-batch voltooid! {updated}/{total} bijgewerkt",
        ai_batch_failed: "AI-batchanalyse mislukt.",
        vivino_batch_running: "Alle wijnen vernieuwen vanuit Vivino...",
        vivino_batch_failed_reason: "Vivino-batch mislukt: {error}",
        vivino_batch_complete: "Vivino-batch voltooid! {updated}/{total} bijgewerkt",
        photos_updated: { one: "{count} foto bijgewerkt", other: "{count} foto's bijgewerkt" },
        photos_kept: { one: "{count} behouden", other: "{count} behouden" },
        ai_used: { one: "{count} gebruikte AI", other: "{count} gebruikten AI" },
        no_match: { one: "{count} helemaal geen match", other: "{count} helemaal geen match" },
        vivino_batch_failed: "Vivino-batchvernieuwing mislukt.",
        vivino_updated: { one: "Vivino bijgewerkt naar {count} fles.", other: "Vivino bijgewerkt naar {count} flessen." },
        vivino_update_failed: "Vivino bijwerken mislukt.",
        bottle_removed_more: { one: "Fles verwijderd — nog {count} te kiezen", other: "Fles verwijderd — nog {count} te kiezen" },
        bottle_removed_all: "Fles verwijderd — alle Vivino-verwijderingen afgehandeld",
        remove_bottle_failed: "Fles verwijderen mislukt.",
        vivino_syncing: "Je Vivino-kelder en verlanglijst synchroniseren...",
        vivino_importing: "Je Vivino-kelder en verlanglijst importeren...",
        vivino_sync_failed_reason: "Vivino-synchronisatie mislukt: {error}",
        vivino_import_failed_reason: "Vivino-import mislukt: {error}",
        vivino_sync_failed: "Vivino-synchronisatie mislukt.",
        vivino_import_failed: "Vivino-import mislukt.",
        vivino_sync_complete: { one: "Vivino-synchronisatie voltooid! {count} fles geïmporteerd", other: "Vivino-synchronisatie voltooid! {count} flessen geïmporteerd" },
        vivino_import_complete: { one: "Vivino-import voltooid! {count} fles geïmporteerd", other: "Vivino-import voltooid! {count} flessen geïmporteerd" },
        sync_removed: { one: "· {count} fles verwijderd", other: "· {count} flessen verwijderd" },
        sync_wishlist: { one: "+ {count} naar kooplijst", other: "+ {count} naar kooplijst" },
        sync_pushed: { one: "({count} naar Vivino gestuurd)", other: "({count} naar Vivino gestuurd)" },
        sync_removal_choices: { one: "— {count} verwijdering wacht op je keuze", other: "— {count} verwijderingen wachten op je keuze" },
        sync_conflicts: { one: "— {count} conflict wacht op je beslissing", other: "— {count} conflicten wachten op je beslissing" },
    },
};

// nl translation of ../en/inventory.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var inventory$3 = {
    title: "Inventaris",
    tab_inventory: "Inventaris",
    tab_history: "Geschiedenis",
    stat_bottles: { one: "{count} fles", other: "{count} flessen" },
    stat_bottles_of: { one: "{shown} van {count} fles", other: "{shown} van {count} flessen" },
    stat_value: "{value} geschatte waarde",
    search_placeholder: "Wijnen zoeken...",
    sort: {
        name: "Naam",
        winery: "Wijnhuis",
        vintage: "Jaargang",
        type: "Type",
        rating: "Score",
        user_rating: "Mijn score",
        price: "Prijs",
        drink_by: "Drinken vóór",
        urgency: "Urgentie",
        purchase_date: "Aankoopdatum",
        added_at: "Datum toegevoegd",
        cabinet: "Kast",
    },
    sort_ascending: "Oplopend",
    sort_descending: "Aflopend",
    filters: "Filters",
    more_filters: "Meer filters",
    preset: {
        all: "Alle",
        all_hint: "Elke wijn in de kelder",
        drink_this_year: "Dit jaar drinken",
        drink_this_year_hint: 'Drinken vóór {year} of eerder, of gemarkeerd als "Nu drinken" zonder jaar. Exclusief over hoogtepunt.',
        past_peak: "Over hoogtepunt",
        past_peak_hint: 'Door de AI-analyse gemarkeerd als "Over hoogtepunt"',
        unrated: "Geen score",
        unrated_hint: "Je hebt deze nog geen persoonlijke sterrenscore gegeven",
        incomplete: "Gegevens ontbreken",
        incomplete_hint: "Mist minstens één van: spijscombinaties, beschrijving, drinkvenster, etiketfoto",
        recent: "Recent toegevoegd",
        recent_hint: "In de afgelopen 30 dagen aan de kelder toegevoegd",
    },
    filter_ready: "Klaar om te drinken",
    any: "Alle",
    drink_now: "Nu drinken",
    hold: "Bewaren",
    past_peak: "Over hoogtepunt",
    not_analyzed: "Niet geanalyseerd",
    filter_pairs_with: "Past bij",
    any_food: "Elk gerecht",
    missing_pairings_hint: {
        one: "{count} wijn heeft geen spijscombinaties. Alleen Vivino levert spijscombinaties — gebruik “{button}” onder de lijst.",
        other: "{count} wijnen hebben geen spijscombinaties. Alleen Vivino levert spijscombinaties — gebruik “{button}” onder de lijst.",
    },
    filter_country: "Land",
    filter_cabinet: "Kast",
    filter_min_rating: "Min. score",
    filter_max_price: "Max. prijs",
    priced_only: "Alleen wijnen met een prijs.",
    filter_vintage: "Jaargang",
    vintage_from: "Van",
    vintage_to: "Tot",
    shown_of_total: { one: "{shown} van {count} wijn getoond", other: "{shown} van {count} wijnen getoond" },
    filters_active: { one: "{count} filter actief", other: "{count} filters actief" },
    clear_all: "Alles wissen",
    no_match: "Geen wijnen gevonden voor je zoekopdracht",
    shown_of_total_short: { one: "{shown} van {count} wijn", other: "{shown} van {count} wijnen" },
    disposition_drink: "Drinken",
    disposition_hold: "Bewaren",
    disposition_past_peak: "Over hoogtepunt",
    drink_by_year: "vóór {year}",
    enrich_need_vivino: {
        one: "{count} mist spijscombinaties of beschrijving, nooit bij Vivino gecontroleerd",
        other: "{count} missen spijscombinaties of beschrijving, nooit bij Vivino gecontroleerd",
    },
    enrich_need_ai: {
        one: "{count} mist een drinkvenster of advies, nooit door AI geanalyseerd",
        other: "{count} missen een drinkvenster of advies, nooit door AI geanalyseerd",
    },
    enrich_miss_vivino: {
        one: "{count} bij Vivino gecontroleerd, nog steeds niets — Vivino voegt na verloop van tijd wel flessen toe",
        other: "{count} bij Vivino gecontroleerd, nog steeds niets — Vivino voegt na verloop van tijd wel flessen toe",
    },
    enrich_miss_ai: {
        one: "{count} door AI geanalyseerd, nog steeds zonder advies",
        other: "{count} door AI geanalyseerd, nog steeds zonder advies",
    },
    fill_from_vivino: "Aanvullen uit Vivino",
    analyze_with_ai: "Analyseren met AI",
    retry_vivino: "Vivino opnieuw",
    retry_ai: "AI opnieuw",
    working: "Bezig…",
    confirm_vivino_title: "Aanvullen uit Vivino?",
    confirm_vivino_retry_title: "Vivino opnieuw proberen?",
    confirm_ai_title: "Analyseren met AI?",
    confirm_ai_retry_title: "AI-analyse opnieuw proberen?",
    enrich_confirm_body: {
        one: "{count} wijn wordt één voor één opgezocht. Dit is een trage netwerkaanroep met een snelheidslimiet — reken erop dat het even duurt, en laat het venster open tot het klaar is.",
        other: "{count} wijnen worden één voor één opgezocht. Dit is een trage netwerkaanroep met een snelheidslimiet — reken erop dat het even duurt, en laat het venster open tot het klaar is.",
    },
    enrich_confirm_retry_note: "Deze zijn al gecontroleerd en leverden niets op. De controledatum wordt hoe dan ook bijgewerkt, zodat je altijd ziet wanneer de laatste poging was.",
    enrich_confirm_note_vivino: "Sommige leveren niets nieuws op — niet elke fles staat in de catalogus van Vivino. Die gaan naar de regel 'opnieuw proberen' hieronder in plaats van hier te blijven.",
    enrich_confirm_note_ai: "Sommige leveren niets nieuws op — niet over elke fles kan de AI iets afleiden. Die gaan naar de regel 'opnieuw proberen' hieronder in plaats van hier te blijven.",
    enrich_fills_vivino: "Vult spijscombinaties, beschrijving, score en de etiketfoto aan waar Vivino die heeft. Bestaande waarden blijven behouden.",
    enrich_fills_ai: "Vult het drinkadvies, het drinkvenster en de critici-scores aan waar de AI die kan afleiden. Bestaande waarden blijven behouden.",
    start: "Starten",
    enrich_running_vivino: {
        one: "{count} wijn vernieuwen via Vivino…",
        other: "{count} wijnen vernieuwen via Vivino…",
    },
    enrich_running_ai: {
        one: "{count} wijn vernieuwen via de AI…",
        other: "{count} wijnen vernieuwen via de AI…",
    },
    refresh_failed: "Vernieuwen mislukt: {error}",
    enrich_updated: { one: "{count} bijgewerkt.", other: "{count} bijgewerkt." },
    enrich_unchanged_vivino: {
        one: "{count} had niets nieuws op Vivino.",
        other: "{count} hadden niets nieuws op Vivino.",
    },
    enrich_unchanged_ai: {
        one: "{count} kreeg niets nieuws van de AI.",
        other: "{count} kregen niets nieuws van de AI.",
    },
    enrich_unreachable: { one: "{count} kon niet worden bereikt.", other: "{count} konden niet worden bereikt." },
    enrich_try_later: "Hun controledatum is bijgewerkt — probeer het later opnieuw.",
    enrich_moved_to_retry: "Hun controledatum is bijgewerkt; ze gaan naar de regel 'opnieuw proberen'.",
    history_loading: "Geschiedenis laden...",
    history_empty: "Nog geen verwijderingsgeschiedenis",
    history_removed: { one: "{count} wijn verwijderd", other: "{count} wijnen verwijderd" },
    restore: "Herstellen",
    clear_history: "Geschiedenis wissen",
    history_cleared: "Geschiedenis gewist",
    wine_restored: "Wijn hersteld naar Niet toegewezen",
    wine_restore_failed: "Wijn herstellen mislukt",
    storage_info: {
        one: "Database {total} · geschiedenis {history} ({share}%) · {count} wijn, {archived} gearchiveerd",
        other: "Database {total} · geschiedenis {history} ({share}%) · {count} wijnen, {archived} gearchiveerd",
    },
    storage_heavy: "Home Assistant herschrijft dit hele bestand bij elke wijziging — oude geschiedenis wissen maakt elke bewerking sneller.",
    size_b: "{n} B",
    size_kb: "{n} KB",
    size_mb: "{n} MB",
    racks: { one: "{count} rek", other: "{count} rekken" },
    buy_list_items: { one: "{count} item op kooplijst", other: "{count} items op kooplijst" },
    server_backup: "Serverback-up",
    server_backup_title: "Back-up met tijdstempel opslaan op de HA-server",
    server_restore: "Serverherstel",
    server_restore_title: "Herstellen vanaf een serverback-up",
    restoring: "Herstellen…",
    download: "Downloaden",
    download_title: "Volledige kelderback-up downloaden als JSON",
    upload: "Uploaden",
    upload_title: "Kelder herstellen vanuit een JSON-back-upbestand",
    import_csv: "CSV importeren",
    import_csv_title: "Wijnen importeren uit een CSV- of TSV-bestand — een Cork Dork-export, een CellarTracker-export of een spreadsheet met een kolom \"Name\"",
    importing: "Importeren…",
    export_csv: "CSV exporteren",
    export_csv_title: "Wijnen exporteren als CSV",
    backup_saved: "Back-up opgeslagen — {contents}",
    backup_failed: "Back-up mislukt: {error}",
    invalid_backup_no_wines: "Ongeldig back-upbestand: lijst met wijnen ontbreekt.",
    invalid_backup_no_cabinets: "Ongeldig back-upbestand: lijst met kasten ontbreekt.",
    invalid_json: "Ongeldig JSON-bestand: {error}",
    restore_failed: "Herstellen mislukt: {error}",
    restored: "{contents} hersteld!",
    restored_from: "{contents} hersteld uit {filename}",
    server_backup_failed: "Serverback-up mislukt: {error}",
    server_backup_saved: "{contents} opgeslagen op de server",
    saved: "Opgeslagen!",
    list_backups_failed: "Back-ups ophalen mislukt: {error}",
    keep_every: "Alle serverback-ups worden bewaard.",
    keep_recent: {
        one: "De {count} meest recente serverback-up wordt bewaard.",
        other: "De {count} meest recente serverback-ups worden bewaard.",
    },
    keep_save_failed: "Bewaarinstelling opslaan mislukt: {error}",
    delete_failed: "Verwijderen mislukt: {error}",
    deleted_file: "{filename} verwijderd",
    server_backups_title: "Serverback-ups",
    keep_last: "Bewaar de laatste",
    keep_all_option: "Alle (nooit verwijderen)",
    keep_n_option: { one: "{count} back-up", other: "{count} back-ups" },
    no_server_backups: 'Geen serverback-ups gevonden. Gebruik "{button}" om er een te maken.',
    server_restore_intro: "Kies een back-up om te herstellen — dit {replace} alle huidige gegevens.",
    replace_word: "vervangt",
    backups_stored: { one: "{count} opgeslagen, {size} op schijf.", other: "{count} opgeslagen, {size} op schijf." },
    unreadable_file: "onleesbaar bestand",
    delete_backup_title: "Deze back-up verwijderen",
    update_existing_title: "Bestaande wijnen bijwerken?",
    update_existing_body: "Deze CSV lijkt een bewerkte export — sommige rijen bevatten de ID van een wijn die al in je kelder staat.",
    import_matches: { one: "{count} rij komt overeen met bestaande wijnen", other: "{count} rijen komen overeen met bestaande wijnen" },
    import_new: { one: "{count} nieuw", other: "{count} nieuw" },
    update_only_columns: "Bijwerken raakt alleen de kolommen die in het bestand staan; lege cellen laten de opgeslagen waarde ongemoeid.",
    add_all_new: "Alles als nieuw toevoegen",
    update_n: { one: "{count} wijn bijwerken", other: "{count} wijnen bijwerken" },
    restore_title: "Back-up herstellen?",
    restore_body: "Dit {replace} al je huidige keldergegevens door de back-up. Dit kan niet ongedaan worden gemaakt.",
    backup_contains: "Back-up bevat:",
    created: "Gemaakt: {date}",
    restore_now: "Nu herstellen",
};

// nl translation of ../en/addWine.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var addWine$3 = {
    title: "Wijn toevoegen",
    title_buy_list: "Aan kooplijst toevoegen",
    scan: {
        looking_up_barcode: "Barcode opzoeken...",
        cancel_scan: "Scan annuleren",
        analyzing_label: "Etiket analyseren met AI...",
        front_captured: "Voorkant van etiket vastgelegd",
        back_prompt: "Ook een foto van het achteretiket toevoegen? Daarop staat vaak de jaargang (en soms een barcode).",
        add_back_photo: "Achterkant fotograferen",
        skip_front_only: "Overslaan, alleen voorkant",
        photograph_back: "Fotografeer nu het achteretiket",
        scan_barcode: "Barcode scannen",
        scan_barcode_desc: "Richt de camera op de barcode van de fles",
        recognize_label: "Etiket herkennen",
        recognize_label_desc: "Maak een foto van het wijnetiket",
        recognize_label_needs_key: "Vereist een Gemini API-sleutel in de instellingen",
        recognize_label_needs_key_title: "Stel de Gemini API-sleutel in bij de integratie-instellingen",
        or_enter_manually: "of voer handmatig in",
        barcode_placeholder: "Voer barcode in...",
        look_up: "Opzoeken",
        or_search_by_name: "of zoek op naam",
        search_placeholder: "Zoek op wijnnaam...",
        search: "Zoeken",
        results: { one: "{count} resultaat — tik om te kiezen", other: "{count} resultaten — tik om te kiezen" },
        skip_manual: "Overslaan → handmatig invoeren",
    },
    error: {
        no_match_try_photo: "Geen match voor deze barcode. Maak in plaats daarvan een foto van het etiket.",
        no_match_manual: "Geen match voor deze barcode. Je kunt de gegevens handmatig invoeren.",
        lookup_failed_try_photo: "Barcode opzoeken mislukt. Maak in plaats daarvan een foto van het etiket.",
        lookup_failed_manual: "Barcode opzoeken mislukt. Je kunt de gegevens handmatig invoeren.",
        no_results: "Geen resultaten gevonden. Je kunt de gegevens handmatig invoeren.",
        search_failed: "Zoeken mislukt. Je kunt de gegevens handmatig invoeren.",
        unknown_error: "Onbekende fout",
        label_failed: "Etiketherkenning mislukt: {error}",
        label_error: "Fout bij etiketherkenning: {error}",
        bin_full: "{name} is vol ({used}/{capacity}). Maak een vak vrij of verhoog de capaciteit bij Rekken beheren.",
        unnamed_box_full: "Deze kist is vol ({used}/{capacity}). Maak een vak vrij of verhoog de capaciteit bij Rekken beheren.",
        unnamed_bin_full: "Deze bak is vol ({used}/{capacity}). Maak een vak vrij of verhoog de capaciteit bij Rekken beheren.",
        container_full: "{name} is vol. Maak een vak vrij of verhoog de capaciteit bij Rekken beheren.",
        no_free_slot: "Geen vrij vak meer op die plek.",
        add_buy_list_failed: "Toevoegen aan kooplijst mislukt.",
        add_wine_failed: "Wijn toevoegen mislukt.",
        no_position: "Kies een zone, of vul zowel Rij als Kolom in, zodat de fles een vindbare plek heeft.",
        outside_rack: "Dat vak ligt buiten {rack} ({rows} rijen × {cols} kolommen).",
        storage_row: "Die rij is een bak of kist, geen rastervakken — kies hem uit de zonelijst hierboven.",
        slot_full: "Rij {row}, kolom {col} is vol ({used}/{depth} diep).",
    },
    field: {
        name_required: "Wijnnaam *",
        name: "Naam",
        winery: "Wijnhuis",
        vintage: "Jaargang",
        type: "Type",
        purchase_price: "Aankoopprijs",
        current_value: "Huidige waarde",
        region: "Regio",
        country: "Land",
        purchase_date: "Aankoopdatum",
        drink_by: "Drinken vóór",
        drink_by_placeholder: "bijv. 2030",
        notes: "Notities",
        my_rating: "Mijn score",
        cabinet: "Kast",
        position: "Positie",
    },
    buy_list: "Kooplijst",
    buy_list_title: "Op de kooplijst zetten in plaats van in de kelder",
    location: {
        title: "Kies locatie",
        hint: "Kies een kast en positie voor deze fles",
        cabinet_slots: "{rows}×{cols} vakken",
        zone_label: "Bulk-/kistzone",
        no_zone: "Geen — gebruik rij/kolom van het raster",
        zone_full_title: "Vol — maak een vak vrij of verhoog de capaciteit",
        row: "Rij (vanaf 1)",
        column: "Kolom (vanaf 1)",
    },
    suggest: {
        title: "Voorgesteld — waar verwante flessen liggen",
        full: "Vol · {used}/{capacity}",
        room: "Ruimte",
        free: { one: "{count} vrij", other: "{count} vrij" },
        alternative: "Daar is geen ruimte meer — splits de reeks naar {target} ({free}), of maak eerst een vak vrij.",
    },
    confirm: {
        title: "Bevestigen en toevoegen",
        position_grid: "Rij {row}, kol. {col}",
        not_specified: "Niet opgegeven",
        rating_value: "{rating}/5",
        qty_label: "Flessen",
        qty_unassigned: "Identieke flessen, toegevoegd als niet toegewezen.",
        qty_destination_full: "Die plek is vol.",
        qty_free_here: { one: "{count} vak vrij hier.", other: "{count} vakken vrij hier." },
        qty_consecutive: { one: "De {count} fles neemt een vrij vak in.", other: "De {count} flessen nemen opeenvolgende vrije vakken in." },
        add_to_buy_list: "Aan kooplijst toevoegen",
        add_wine: "Wijn toevoegen",
        add_bottles: { one: "{count} fles toevoegen", other: "{count} flessen toevoegen" },
    },
};

// nl translation of ../en/detail.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var detail$3 = {
    field: {
        wine_name: "Wijnnaam",
        winery: "Wijnhuis",
        vintage: "Jaargang",
        type: "Type",
        price: "Prijs",
        purchase_price: "Aankoopprijs",
        current_value: "Huidige waarde",
        region: "Regio",
        country: "Land",
        alcohol: "Alcohol",
        alcohol_placeholder: "bijv. 13.5%",
        purchase_date: "Aankoopdatum",
        purchased: "Gekocht",
        drink_by: "Drinken vóór",
        drink_by_placeholder: "bijv. 2030",
        barcode: "Barcode",
        notes: "Notities",
    },
    image_alt_back: "{name} (achteretiket)",
    front_label: "Voorkant etiket",
    back_label: "Achteretiket",
    replace_photo: "Foto vervangen",
    replace_back_photo: "Foto van achteretiket vervangen",
    delete_photo: "Foto verwijderen",
    delete_back_photo: "Foto van achteretiket verwijderen",
    delete_photo_confirm: "De foto van deze fles verwijderen?",
    delete_back_photo_confirm: "De foto van het achteretiket van deze fles verwijderen?",
    tap_to_locate: "Tik om te lokaliseren",
    disposition: {
        drink_now: "Nu drinken",
        hold: "Bewaren",
        past_peak: "Over hoogtepunt",
    },
    banner: {
        drink_now: "Nu drinken",
        drink_now_window: "Nu drinken • {window}",
        hold: "Bewaren",
        hold_window: "Bewaren • drinken {window}",
        hold_until: "Bewaren tot {date}",
        past_peak: "Over hoogtepunt",
        past_peak_window: "Over hoogtepunt • was {window}",
    },
    drink_window: "Drinkvenster: {window}",
    vivino_ratings: { one: "Vivino ({count} beoordeling)", other: "Vivino ({count} beoordelingen)" },
    my_rating: "Mijn score",
    not_rated: "Geen score",
    ai_scan: "AI-scan",
    copy: "Kopiëren",
    move: "Verplaatsen",
    source_ai: "AI",
    source_nothing_found: "niets gevonden · gecontroleerd {checked}",
    source_rechecked: "{updated} · opnieuw gecontroleerd {checked}, niets nieuws",
    tasting_notes: "Proefnotities",
    aroma: "Aroma",
    aroma_placeholder: "Bessen, eikenhout, vanille...",
    taste: "Smaak",
    taste_placeholder: "Vol, tanninerijk...",
    finish: "Afdronk",
    finish_placeholder: "Lang, zacht...",
    overall: "Algemeen",
    overall_placeholder: "Algemene indruk...",
    no_tasting_notes: "Nog geen proefnotities. Tik op Bewerken om je indrukken toe te voegen.",
    remove_title: "Wijn verwijderen",
    remove_prompt: "Waarom verwijder je deze fles?",
    vivino_photo_title: "Vivino-foto beschikbaar",
    vivino_photo_text: "Vivino heeft een andere flesfoto gevonden. Je huidige foto behouden of die van Vivino gebruiken?",
    vivino_photo_current: "Huidig",
    keep_my_photo: "Mijn foto behouden",
    use_vivino_photo: "Die van Vivino gebruiken",
    no_vivino_match_title: "Geen Vivino-match",
    no_vivino_match_text: "Vivino kon geen betrouwbare match voor deze wijn vinden. In plaats daarvan AI proberen?",
    no_price_title: "Geen prijs gevonden",
    no_price_text: "Vivino heeft geen prijs voor deze wijn in de gekozen valuta. Schatten met AI?",
    use_ai_once: "Eenmalig AI gebruiken",
    always_use_ai: "Altijd automatisch AI gebruiken",
};

// nl translation of ../en/rack.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var rack$3 = {
    title_list: "Rekken beheren",
    title_add: "Rek toevoegen",
    title_edit: "Rek bewerken",
    title_delete: "Rek verwijderen?",
    add_rack_button: "+ Rek toevoegen",
    default_name: "Nieuw rek",
    meta_grid: "{rows} × {cols} raster",
    meta_grid_deep: "{rows} × {cols} raster × {depth} diep",
    meta_storage: { one: "{count} opslag", other: "{count} opslagen" },
    move_up: "Omhoog",
    move_down: "Omlaag",
    delete_short: "Wis",
    rack_name: "Naam van rek",
    position_label: "Positie op de kaart",
    position_auto: "Automatisch: naast het vorige rek als er ruimte is",
    position_new_line: "Op een nieuwe regel beginnen",
    position_full_width: "Volle breedte: een eigen regel",
    grid_layout: "Rasterindeling",
    rows: "Rijen",
    columns: "Kolommen",
    depth: "Diepte",
    row_short: "R{n}",
    type_slots: "Vakken",
    type_bulk: "Bulkbak",
    type_box: "Wijnkist",
    zone_name_placeholder: "Zonenaam",
    box_size: "{n} fl.",
    row_slots_title: "Vakken in deze rij (minder voor een gestapelde laag)",
    row_slots: { one: "vak", other: "vakken" },
    row_slots_deep: { one: "vak × {depth} diep", other: "vakken × {depth} diep" },
    stacked_shelf: "Gestapelde plank",
    stacked_shelf_title: "Elke rij één vak korter dan de rij eronder, gecentreerd boven de tussenruimtes",
    all_rows_full_width: "Alle rijen volle breedte",
    displaced_warning: {
        one: "Hierdoor heeft {count} fles geen vak meer. Hij wordt verplaatst naar {unassigned} — er wordt niets verwijderd en je kunt hem overal terugzetten.",
        other: "Hierdoor hebben {count} flessen geen vak meer. Ze worden verplaatst naar {unassigned} — er wordt niets verwijderd en je kunt ze overal terugzetten.",
    },
    unnamed_wine: "Naamloze wijn",
    and_more: { one: "…en nog {count}", other: "…en nog {count}" },
    delete_confirm: "Weet je zeker dat je {name} wilt verwijderen?",
    quoted_name: "\"{name}\"",
    delete_unassigned: { one: "{count} wijn wordt niet meer toegewezen.", other: "{count} wijnen worden niet meer toegewezen." },
    deleting: "Verwijderen…",
    error_add: "Rek toevoegen mislukt.",
    error_update: "Rek bijwerken mislukt.",
    error_delete: "Rek verwijderen mislukt.",
    error_reorder: "Rekken herordenen mislukt.",
};

// nl translation of ../en/grid.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var grid$3 = {
    nv: "NV",
    depth_tooltip: "[{count}/{depth} diep]",
    empty_cell_title: "Leeg - rij {row}, kol. {col}",
    box_size: "{n} fl.",
    rack_title: "Tik om dit rek te bekijken en te herordenen",
};

// nl translation of ../en/wineList.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var wineList$3 = {
    title_capture: "Lijst scannen",
    title_results: "Gescande lijst",
    error_no_wines: "Geen wijnen gevonden in de afbeelding. Probeer een scherpere foto.",
    error_extraction: "Uitlezen mislukt: {error}",
    value_great: "Topkoop",
    value_fair: "Eerlijke prijs",
    value_typical: "Gemiddeld",
    value_premium: "Premium",
    in_cellar: "IN KELDER",
    nv: "NV",
    drink_window: "Drinkvenster:",
    by_the_glass: "Per glas:",
    size: "Inhoud:",
    vivino: "Vivino:",
    ratings_count: { one: "({count} beoordeling)", other: "({count} beoordelingen)" },
    add_button: "+ Toevoegen",
    buy_button: "Kopen",
    already_scanned: {
        one: "{count} wijn al gescand. Maak nog een foto om meer toe te voegen.",
        other: "{count} wijnen al gescand. Maak nog een foto om meer toe te voegen.",
    },
    capture_hint: "Maak een foto van een wijnkaart of bon om scores, beoordelingen en prijs-kwaliteit te zien.",
    back_to_results: "Terug naar resultaten ({count})",
    analyzing: "Lijst analyseren...",
    analyzing_detail: "Gemini leest de wijnen en beoordeelt ze",
    analyzing_long: "Lange lijsten kunnen tot 3 minuten duren",
    wines_found: { one: "{count} wijn gevonden", other: "{count} wijnen gevonden" },
    prices_in: "Prijzen in {currency}",
    get_vivino_scores: "Vivino-scores ophalen",
    scan_another_page: "Nog een pagina scannen",
};

// nl translation of ../en/settings.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var settings$3 = {
    title: "Vivino / AI-instellingen",
    ai_fallback_always: "Altijd AI proberen als Vivino geen match vindt",
    language: "Taal voor Vivino/AI",
    currency: "Valuta",
    info_title: "🍇 Vivino vs 🤖 AI — wat elk levert",
    vivino_provides: "🍇 Vivino levert:",
    vivino_photo: "Flesfoto",
    vivino_rating: "Communityscore (★) en aantal beoordelingen",
    vivino_price: "Marktprijs",
    vivino_food: "Spijscombinaties",
    vivino_alcohol: "Alcohol %",
    vivino_details: "Druivenras, regio, land, type (indien gevonden)",
    ai_provides: "🤖 AI levert:",
    ai_price: "Geschatte prijs (alleen als Vivino er geen heeft)",
    ai_description: "Proefbeschrijving",
    ai_critics: "Critici-scores (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",
    ai_window: "Nu drinken / Bewaren / Over hoogtepunt + drinkvenster",
    ai_details: "Druivenras, regio, land, type — alleen bij het scannen van een etiketfoto, niet bij vernieuwen",
    ai_note: "AI levert nooit een foto, een Vivino-communityscore of spijscombinaties — als Vivino geen betrouwbare match vindt, vult AI aan wat het kan (vooral prijs, beschrijving en critici-scores), niet alles wat Vivino zou hebben gehad.",
};

// nl translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var arrange$3 = {
    title: "🧹 Indeling",
    empty: "Niets dat verplaatst hoeft te worden. Je kelder is het met zichzelf eens.",
    intro: "Afgeleid van waar je flessen nu al liggen — er zijn geen regels om in te stellen. Vink een verplaatsing aan zodra je die echt hebt uitgevoerd; daarvoor wordt niets vastgelegd.",
    section_consolidate: "Verspreid",
    section_consolidate_blurb: "Flessen van één wijn die op meerdere plekken liggen.",
    section_outlier: "Buitenbeentjes",
    section_outlier_blurb: "Bakken met bijna alleen één soort wijn, op een verdwaalde fles of twee na.",
    section_buried: "Moeilijk bereikbaar",
    section_buried_blurb: "Flessen die binnenkort op moeten, verstopt achter flessen die je wilde bewaren.",
    bottle: "Fles",
    recording: "Vastleggen...",
    moved: { one: "Verplaatst", other: "Alle {count} verplaatst" },
    leave_it: "Laat zo",
    noted: "Genoteerd",
    error_filled_up: "{label} raakte vol voordat de verplaatsing kon worden vastgelegd.",
    error_record: "Kon de verplaatsing niet vastleggen: {error}",
    scatter_title: {
        one: "{name} — {count} fles verspreid over {places} plekken",
        other: "{name} — {count} flessen verspreid over {places} plekken",
    },
    scatter_title_unnamed: {
        one: "Deze wijn — {count} fles verspreid over {places} plekken",
        other: "Deze wijn — {count} flessen verspreid over {places} plekken",
    },
    scatter_detail_partial: "{target} bevat er {held} en heeft ruimte voor nog {room}, niet voor alle {strays}. Samenbrengen wat past halveert het zoeken toch al.",
    scatter_detail: "{target} bevat er al {held} en heeft ruimte voor de andere {room}.",
    outlier_title: "{label} is voor {percent}% {type}",
    outlier_detail: {
        one: "Eén fles hoort niet bij die groep. Nergens staat dat deze bak alleen voor {type} is — maar dat is hij bijna.",
        other: "{count} flessen horen niet bij die groep. Nergens staat dat deze bak alleen voor {type} is — maar dat is hij bijna.",
    },
    buried_title_year: "{name} moet vóór {year} op maar is moeilijk bereikbaar",
    buried_title: "{name} moet op maar is moeilijk bereikbaar",
    buried_title_unnamed_year: "Een fles moet vóór {year} op maar is moeilijk bereikbaar",
    buried_title_unnamed: "Een fles moet op maar is moeilijk bereikbaar",
    buried_detail: {
        one: "Hij ligt op plek {slot} van {label}, achter een fles die bewaard moet worden. Wissel ze met de hand om als de deur weer openstaat.",
        other: "Hij ligt op plek {slot} van {label}, achter {count} flessen die bewaard moeten worden. Wissel ze met de hand om als de deur weer openstaat.",
    },
};

// nl translation of ../en/scanner.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var scanner$3 = {
    camera_needs_https: "De live camera heeft een beveiligde verbinding nodig. Home Assistant wordt via http:// geladen, en browsers staan cameratoegang alleen toe via https:// (of op localhost).",
    camera_unsupported: "Deze browser biedt geen live cameratoegang.",
    camera_denied: "Cameratoegang is geweigerd. Sta deze toe voor deze site in je browserinstellingen.",
    camera_not_found: "Geen camera gevonden op dit apparaat.",
    camera_busy: "De camera is bezet of niet beschikbaar — mogelijk gebruikt een andere app hem.",
    camera_failed: "Kan de camera niet openen.",
    camera_failed_named: "Kan de camera niet openen ({name}).",
    barcode_unsupported: "Barcodes scannen wordt niet ondersteund in deze browser. Voer de barcode hieronder handmatig in.",
    barcode_enter_manually: "{reason} Voer de barcode hieronder handmatig in.",
    barcode_hint: "Richt de camera op de barcode van de fles",
    captured_label_alt: "Vastgelegd etiket",
    device_camera_hint: "De knop hieronder opent de camera van je apparaat zelf, en die werkt hoe dan ook.",
    take_photo_title: "Foto maken",
    label_hint: "Richt de camera op het wijnetiket",
    take_a_photo: "📷 Foto maken",
    upload_from_gallery: "📁 Uploaden uit galerij",
};

// nl translation of ../en/search.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var search$3 = {
    placeholder: "Wijnen zoeken...",
    clear: "Zoekopdracht wissen",
};

// nl translation of ../en/suggest.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var suggest$3 = {
    same_wine_exact: {
        one: "{count} fles van precies deze wijn ligt hier al",
        other: "{count} flessen van precies deze wijn liggen hier al",
    },
    same_wine_years: {
        one: "{count} fles van deze wijn hier ({years})",
        other: "{count} flessen van deze wijn hier ({years})",
    },
    same_wine: {
        one: "{count} fles van deze wijn ligt hier al",
        other: "{count} flessen van deze wijn liggen hier al",
    },
    same_winery: {
        one: "{count} fles van {winery} hier",
        other: "{count} flessen van {winery} hier",
    },
    same_winery_unnamed: {
        one: "{count} fles van dit wijnhuis hier",
        other: "{count} flessen van dit wijnhuis hier",
    },
    same_family: {
        one: "{count} fles {type} uit {region} hier",
        other: "{count} flessen {type} uit {region} hier",
    },
    same_family_one: {
        one: "{count} fles {family} hier",
        other: "{count} flessen {family} hier",
    },
};

// nl translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var csv$3 = {
    error: {
        no_rows: "Het bestand heeft een kopregel en minstens één rij met wijnen nodig.",
        no_name_column: 'Geen kolom met de wijnnaam gevonden. Noem die "Name", "Wine Name" of "Wine".',
        all_consumed: "Elke rij is gemarkeerd als gedronken of heeft geen flessen meer, dus er valt niets te importeren.",
        no_wines: "Geen wijnen gevonden in het bestand.",
    },
    import_failed: "Importeren mislukt: {error}",
    skipped_consumed: {
        one: "{count} rij overgeslagen omdat die al gedronken is of geen flessen meer heeft.",
        other: "{count} rijen overgeslagen omdat ze al gedronken zijn of geen flessen meer hebben.",
    },
    capped_rows: {
        one: "{count} rij vermeldde meer dan {max} flessen; daarvan zijn er {max} geïmporteerd.",
        other: "{count} rijen vermeldden meer dan {max} flessen; per rij zijn er {max} geïmporteerd.",
    },
    result_imported: {
        one: "{count} wijn geïmporteerd!",
        other: "{count} wijnen geïmporteerd!",
    },
    result_updated: {
        one: "{count} wijn bijgewerkt.",
        other: "{count} wijnen bijgewerkt.",
    },
    result_updated_added: {
        one: "{count} wijn bijgewerkt, {added} nieuw toegevoegd.",
        other: "{count} wijnen bijgewerkt, {added} nieuw toegevoegd.",
    },
    location_skipped: {
        one: "{count} rij behield de vorige plek — de opgegeven locatie was onbekend, buiten bereik of al bezet.",
        other: "{count} rijen behielden hun vorige plek — de opgegeven locatie was onbekend, buiten bereik of al bezet.",
    },
};

// nl translation of ../en/location.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var location$3 = {
    unassigned: "Niet toegewezen",
    storage: "Opslag",
    bulk_bin: "Bulkbak",
    box: "Kist",
    slot: "Vak {n}",
    grid_cell: "R{row}K{col}",
    in_slot: "{cabinet} · {slot}",
    in_zone_slot: "{cabinet} · {zone} · Vak {n}",
    in_zone: "{cabinet} · {zone}",
};

// nl: one file per area of the card, so translators and code changes
// in different areas never touch the same file.
var nl = { common: common$3, card: card$3, inventory: inventory$3, addWine: addWine$3, detail: detail$3, rack: rack$3, grid: grid$3, wineList: wineList$3, settings: settings$3, arrange: arrange$3, scanner: scanner$3, search: search$3, suggest: suggest$3, csv: csv$3, location: location$3 };

// fr translation of ../en/common.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var common$2 = {
    type: {
        red: "Rouge",
        white: "Blanc",
        rosé: "Rosé",
        sparkling: "Effervescent",
        dessert: "Liquoreux",
        spirit: "Spiritueux",
    },
    reason: {
        drank: "Bue",
        gifted: "Offerte",
        sold: "Vendue",
        broken: "Cassée",
        spoiled: "Abîmée",
        other: "Autre",
        removed_on_vivino: "Retirée sur Vivino",
    },
    grape_label: "Cépage",
    grape_short: "Cépage",
    style_label: "Style",
    all: "Tous",
    save: "Enregistrer",
    cancel: "Annuler",
    close: "Fermer",
    delete: "Supprimer",
    edit: "Modifier",
    back: "Retour",
    next: "Suivant",
    done: "Terminé",
    add: "Ajouter",
    remove: "Retirer",
    yes: "Oui",
    no: "Non",
    ok: "OK",
    loading: "Chargement…",
    saving: "Enregistrement…",
    unknown: "Inconnu",
    bottles: { one: "{count} bouteille", other: "{count} bouteilles" },
    wines: { one: "{count} vin", other: "{count} vins" },
};

// fr translation of ../en/card.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var card$2 = {
    config_cabinets_per_row: "cabinets_per_row doit être un nombre entier de 1 à 12",
    loading: "Chargement de la cave...",
    credit: "créé à l’origine par {author}",
    zone_fallback: "Zone",
    storage_fallback: "Rangement",
    slot: "Emplacement {n}",
    slot_empty: "Vide",
    nv: "NM",
    add_slot: "Ajouter un emplacement",
    delete_slot_title: "Supprimer cet emplacement",
    depth: {
        front: "Devant",
        second: "2e",
        third: "3e",
        fourth: "4e",
        fifth: "5e",
        sixth: "6e",
        nth: "{n}e",
    },
    header: {
        ai_batch_title: "Analyse IA complète de tous les vins (maturité, notes, prix, description)",
        ai_scanning: "Analyse IA...",
        ai_batch_scan: "Analyse IA groupée",
        vivino_batch_title: "Actualiser tous les vins depuis Vivino (notes, prix, description)",
        vivino_scanning: "Analyse Vivino...",
        vivino_batch_scan: "Analyse Vivino groupée",
        vivino_sync_title: "Synchronisation bidirectionnelle : importer depuis Vivino et renvoyer vos modifications Cork Dork",
        vivino_import_title: "Importer votre cave et vos envies Vivino dans Cork Dork (n’écrit jamais sur Vivino)",
        vivino_syncing: "Synchro Vivino...",
        vivino_importing: "Import Vivino...",
        vivino_sync: "Synchro Vivino",
        vivino_import: "Import Vivino",
        scan_list_title: "Scanner une carte des vins ou un ticket pour les notes et le rapport qualité-prix",
        scan_list: "Scanner une carte",
        inventory_title: "Parcourir tout l’inventaire de la cave",
        inventory: "Inventaire",
        add_wine: "Ajouter un vin",
    },
    banner: {
        copying: "Copie de « {name} » — touchez des cases vides ou des zones vrac/caisse pour placer les copies",
        moving: "Déplacement de « {name} » — touchez une case pour le placer",
        placing: "Placement de « {name} » — touchez une case de votre cave",
    },
    stats: {
        bottles: { one: "bouteille", other: "bouteilles" },
        capacity: "capacité",
        available: "disponibles",
        value: "valeur",
        tidy_ups: { one: "rangement suggéré", other: "rangements suggérés" },
        tidy_ups_title: "Suggestions tirées de l’emplacement actuel de vos bouteilles",
    },
    tabs: {
        all_sections: "Toutes les sections",
        unassigned: "Non rangés ({count})",
        buy_list: "Liste d’achats ({count})",
        manage_racks: "Gérer les casiers",
        settings: "Réglages Vivino/IA",
    },
    removal: {
        title: "Bouteilles retirées sur Vivino — choisissez lesquelles retirer ici",
        unknown_wine: "Vin inconnu",
        choose: "choisir {count}",
        hint: "Les candidates sont entourées en orange ci-dessous — cliquez sur la bouteille qui n’est réellement plus là.",
    },
    removal_confirm: {
        title: "Retirer cette bouteille ?",
        position: "{position} · retirée sur Vivino, archivée dans l’historique ici",
        button: "Retirer cette bouteille",
    },
    position: {
        cabinet_fallback: "Cave",
        zone: "zone {zone}",
        row_slot: "rangée {row}, emplacement {slot}",
    },
    conflict: {
        title: "Conflits de synchro — les deux côtés ont changé ; à vous de trancher",
        label_fallback: "Vin Vivino {id}",
        counts: "Vivino : {vivino} · ici : {here}",
        hint: "Vos bouteilles sont entourées ci-dessous. Corrigez-les si besoin (ouvrez une bouteille pour la retirer, collez pour en ajouter), puis confirmez :",
        syncing: "Synchronisation avec Vivino...",
        confirm_button: "Cork Dork a raison — mettre Vivino à {count}",
        confirm_title: "Synchroniser ce nombre avec Vivino ?",
        confirm_body: {
            one: "Vivino sera mis à {count} bouteille — le nombre actuel dans Cork Dork. L’ajustement apparaît dans l’historique de votre cave Vivino et peut y être annulé.",
            other: "Vivino sera mis à {count} bouteilles — le nombre actuel dans Cork Dork. L’ajustement apparaît dans l’historique de votre cave Vivino et peut y être annulé.",
        },
        confirm_yes: "Oui — mettre à jour Vivino",
    },
    buy_list: {
        empty: "Votre liste d’achats est vide",
        empty_hint: "Utilisez 🛒 Liste d’achats dans Ajouter un vin, ou 🛒 Acheter dans le scanner de carte",
        move_to_cellar_title: "Mettre en cave",
        cellar_button: "En cave",
        remove_title: "Retirer de la liste d’achats",
    },
    unassigned_hint: "Ces vins ne sont rangés dans aucun casier. Touchez un vin pour voir ses détails, puis utilisez Déplacer pour le ranger.",
    disposition: {
        drink: "À boire",
        hold: "À garder",
        past_peak: "Passé",
    },
    no_matches: "Aucun vin ne correspond à votre recherche",
    empty_title: "Votre cave est vide",
    empty_hint: "Touchez « Ajouter un vin » pour commencer votre collection",
    vivino_batch: {
        photos_question: "Certains vins ont déjà une photo. Que faire de ces photos ?",
        ai_fallback: "Essayer l’IA pour les vins sans correspondance Vivino fiable",
        keep_photos: "Garder mes photos",
        replace_photos: "Remplacer par les photos Vivino",
    },
    ai_batch: {
        confirm_title: "Lancer l’analyse IA groupée ?",
        confirm_body: {
            one: "Une analyse IA complète sera lancée sur {count} vin, avec un appel API par bouteille. Cela peut prendre du temps et consommer beaucoup de quota IA.",
            other: "Une analyse IA complète sera lancée sur les {count} vins, avec un appel API par bouteille. Cela peut prendre du temps et consommer beaucoup de quota IA.",
        },
        run: { one: "Lancer sur {count} vin", other: "Lancer sur {count} vins" },
    },
    depth_panel: {
        title: "Rangée {row}, col. {col}",
        deep: "{count}/{max} en profondeur",
    },
    zone_panel: {
        bottles: "{count}/{capacity} bouteilles",
        stored: "{count}/{capacity} rangées",
        sort_title: "Renuméroter les emplacements selon la date d’ajout des bouteilles",
        sorting: "Tri…",
        sort_by_date: "Trier par date",
        sort_confirm_title: "Réordonner par date d’ajout ?",
        sort_confirm_body: "Chaque bouteille de {zone} passe à l’emplacement correspondant à sa date d’ajout. Tout ordre défini à la main est perdu. L’emplacement 1 est le plus accessible.",
        oldest_first: "Plus anciennes d’abord",
        oldest_first_title: "L’emplacement 1 contient la bouteille présente depuis le plus longtemps — pour un bac rempli en ligne",
        newest_first: "Plus récentes d’abord",
        newest_first_title: "L’emplacement 1 contient la dernière bouteille ajoutée — pour un bac empilé, où la plus récente est au-dessus",
        box_header: "Caisse {n} ({size} bouteilles)",
        box_size_option: "{size} btl",
        add_box: "Ajouter une caisse",
    },
    rack_panel: {
        bottles: "{count}/{total} bouteilles",
        deep: "{count} en profondeur",
    },
    confirm: {
        delete_zone_slot: "Supprimer l’emplacement {n} ?",
        delete_zone_slot_wine: "Supprimer l’emplacement {n} ? « {name} » sera déplacé vers Non rangés.",
        delete_rack_slot: "Supprimer cet emplacement ?",
        delete_rack_slot_wine: "Supprimer cet emplacement ? « {name} » sera déplacé vers Non rangés.",
    },
    toast: {
        zone_full_paste: "« {name} » est plein — impossible de coller ici.",
        zone_full_move: "« {name} » est plein — impossible de déplacer ici.",
        resize_zone_failed: "Échec du redimensionnement de la zone",
        resize_rack_failed: "Échec du redimensionnement du casier",
        rack_min_size: "Le casier ne peut pas être plus petit",
        slot_deleted: "Emplacement supprimé",
        slot_deleted_unassigned: "Emplacement supprimé, vin non rangé",
        delete_slot_failed: "Échec de la suppression de l’emplacement",
        wine_reordered: "Vin réordonné",
        reorder_failed: "Échec du réordonnancement du vin",
        sorted_newest: "Plus récentes d’abord",
        sorted_oldest: "Plus anciennes d’abord",
        sort_failed: "Échec du tri",
        wine_unassigned: "Ce vin n’est pas rangé",
        located_in: "Dans {location}",
        moved_wine: "« {name} » déplacé",
        wine_moved: "Vin déplacé",
        wines_swapped: "Vins échangés",
        move_failed: "Échec du déplacement du vin",
        move_undo_failed: "Le déplacement a échoué et n’a pas pu être annulé — vérifiez les deux emplacements",
        tap_to_move: "Touchez une case pour déplacer « {name} »",
        tap_to_place: "Touchez une case pour placer « {name} »",
        copied: "« {name} » copié — touchez des cases vides ou des zones vrac/caisse pour coller",
        pasted: "Vin collé ! Touchez d’autres cases vides ou cliquez sur ✕ pour arrêter.",
        paste_failed: "Échec du collage du vin.",
        moved_to_cellar: "« {name} » mis en cave",
        move_to_cellar_failed: "Échec de la mise en cave",
        removed_from_buy_list: "Retiré de la liste d’achats",
        remove_from_buy_list_failed: "Échec du retrait de la liste d’achats",
        dismiss_failed: "Impossible d’ignorer la suggestion",
        language_failed: "Échec du changement de langue",
        currency_failed: "Échec du changement de devise",
        ai_fallback_failed: "Échec du changement du réglage de secours IA",
        errors: { one: "({count} erreur)", other: "({count} erreurs)" },
        ai_batch_running: "Analyse IA complète de tous les vins en cours...",
        ai_batch_failed_reason: "Échec de l’analyse IA groupée : {error}",
        ai_batch_complete: "Analyse IA groupée terminée ! {updated}/{total} mis à jour",
        ai_batch_failed: "Échec de l’analyse IA groupée.",
        vivino_batch_running: "Actualisation de tous les vins depuis Vivino...",
        vivino_batch_failed_reason: "Échec de l’analyse Vivino groupée : {error}",
        vivino_batch_complete: "Analyse Vivino groupée terminée ! {updated}/{total} mis à jour",
        photos_updated: { one: "{count} photo mise à jour", other: "{count} photos mises à jour" },
        photos_kept: { one: "{count} conservée", other: "{count} conservées" },
        ai_used: { one: "{count} via l’IA à la place", other: "{count} via l’IA à la place" },
        no_match: { one: "{count} sans aucune correspondance", other: "{count} sans aucune correspondance" },
        vivino_batch_failed: "Échec de l’actualisation Vivino groupée.",
        vivino_updated: { one: "Vivino mis à jour à {count} bouteille.", other: "Vivino mis à jour à {count} bouteilles." },
        vivino_update_failed: "Échec de la mise à jour de Vivino.",
        bottle_removed_more: { one: "Bouteille retirée — encore {count} à choisir", other: "Bouteille retirée — encore {count} à choisir" },
        bottle_removed_all: "Bouteille retirée — tous les retraits Vivino sont traités",
        remove_bottle_failed: "Échec du retrait de la bouteille.",
        vivino_syncing: "Synchronisation de votre cave et de vos envies Vivino...",
        vivino_importing: "Import de votre cave et de vos envies Vivino...",
        vivino_sync_failed_reason: "Échec de la synchro Vivino : {error}",
        vivino_import_failed_reason: "Échec de l’import Vivino : {error}",
        vivino_sync_failed: "Échec de la synchro Vivino.",
        vivino_import_failed: "Échec de l’import Vivino.",
        vivino_sync_complete: { one: "Synchro Vivino terminée ! {count} bouteille importée", other: "Synchro Vivino terminée ! {count} bouteilles importées" },
        vivino_import_complete: { one: "Import Vivino terminé ! {count} bouteille importée", other: "Import Vivino terminé ! {count} bouteilles importées" },
        sync_removed: { one: "· {count} bouteille retirée", other: "· {count} bouteilles retirées" },
        sync_wishlist: { one: "+ {count} à la liste d’achats", other: "+ {count} à la liste d’achats" },
        sync_pushed: { one: "({count} envoyée à Vivino)", other: "({count} envoyées à Vivino)" },
        sync_removal_choices: { one: "— {count} retrait attend votre choix", other: "— {count} retraits attendent votre choix" },
        sync_conflicts: { one: "— {count} conflit attend votre décision", other: "— {count} conflits attendent votre décision" },
    },
};

// fr translation of ../en/inventory.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var inventory$2 = {
    title: "Inventaire",
    tab_inventory: "Inventaire",
    tab_history: "Historique",
    stat_bottles: { one: "{count} bouteille", other: "{count} bouteilles" },
    stat_bottles_of: { one: "{shown} sur {count} bouteille", other: "{shown} sur {count} bouteilles" },
    stat_value: "valeur est. {value}",
    search_placeholder: "Rechercher des vins...",
    sort: {
        name: "Nom",
        winery: "Domaine",
        vintage: "Millésime",
        type: "Type",
        rating: "Note",
        user_rating: "Ma note",
        price: "Prix",
        drink_by: "À boire avant",
        urgency: "Urgence",
        purchase_date: "Date d’achat",
        added_at: "Date d’ajout",
        cabinet: "Cave",
    },
    sort_ascending: "Croissant",
    sort_descending: "Décroissant",
    filters: "Filtres",
    more_filters: "Plus de filtres",
    preset: {
        all: "Tous",
        all_hint: "Tous les vins de la cave",
        drink_this_year: "À boire cette année",
        drink_this_year_hint: "À boire avant {year} ou plus tôt, ou marqué « À boire » sans année. Exclut les vins passés.",
        past_peak: "Passés",
        past_peak_hint: "Marqués « Passé » par l’analyse IA",
        unrated: "Non notés",
        unrated_hint: "Vous ne leur avez pas encore donné de note personnelle",
        incomplete: "Données manquantes",
        incomplete_hint: "Il manque au moins un élément : accords mets-vins, description, période de dégustation, photo de l’étiquette",
        recent: "Ajoutés récemment",
        recent_hint: "Ajoutés à la cave au cours des 30 derniers jours",
    },
    filter_ready: "Prêt à boire",
    any: "Tous",
    drink_now: "À boire",
    hold: "À garder",
    past_peak: "Passé",
    not_analyzed: "Non analysé",
    filter_pairs_with: "S’accorde avec",
    any_food: "Tous les mets",
    missing_pairings_hint: {
        one: "{count} vin n’a pas d’accords mets-vins. Seul Vivino fournit les accords — utilisez « {button} » sous la liste.",
        other: "{count} vins n’ont pas d’accords mets-vins. Seul Vivino fournit les accords — utilisez « {button} » sous la liste.",
    },
    filter_country: "Pays",
    filter_cabinet: "Cave",
    filter_min_rating: "Note min.",
    filter_max_price: "Prix max.",
    priced_only: "Vins avec prix uniquement.",
    filter_vintage: "Millésime",
    vintage_from: "De",
    vintage_to: "À",
    shown_of_total: { one: "{shown} sur {count} vin affiché", other: "{shown} sur {count} vins affichés" },
    filters_active: { one: "{count} filtre actif", other: "{count} filtres actifs" },
    clear_all: "Tout effacer",
    no_match: "Aucun vin ne correspond à votre recherche",
    shown_of_total_short: { one: "{shown} sur {count} vin", other: "{shown} sur {count} vins" },
    disposition_drink: "À boire",
    disposition_hold: "À garder",
    disposition_past_peak: "Passé",
    drink_by_year: "avant {year}",
    enrich_need_vivino: {
        one: "{count} sans accords ou description, jamais vérifié sur Vivino",
        other: "{count} sans accords ou description, jamais vérifiés sur Vivino",
    },
    enrich_need_ai: {
        one: "{count} sans période de dégustation ni verdict, jamais analysé par l’IA",
        other: "{count} sans période de dégustation ni verdict, jamais analysés par l’IA",
    },
    enrich_miss_vivino: {
        one: "{count} vérifié sur Vivino, toujours rien — Vivino ajoute des bouteilles au fil du temps",
        other: "{count} vérifiés sur Vivino, toujours rien — Vivino ajoute des bouteilles au fil du temps",
    },
    enrich_miss_ai: {
        one: "{count} analysé par l’IA, toujours sans verdict",
        other: "{count} analysés par l’IA, toujours sans verdict",
    },
    fill_from_vivino: "Compléter via Vivino",
    analyze_with_ai: "Analyser avec l’IA",
    retry_vivino: "Réessayer Vivino",
    retry_ai: "Réessayer l’IA",
    working: "En cours…",
    confirm_vivino_title: "Compléter via Vivino ?",
    confirm_vivino_retry_title: "Réessayer Vivino ?",
    confirm_ai_title: "Analyser avec l’IA ?",
    confirm_ai_retry_title: "Relancer l’analyse IA ?",
    enrich_confirm_body: {
        one: "{count} vin sera recherché, un à la fois. C’est un appel réseau lent et limité en débit — cela peut durer un moment, laissez la fenêtre ouverte jusqu’à la fin.",
        other: "{count} vins seront recherchés, un à la fois. C’est un appel réseau lent et limité en débit — cela peut durer un moment, laissez la fenêtre ouverte jusqu’à la fin.",
    },
    enrich_confirm_retry_note: "Ces vins ont déjà été vérifiés sans résultat. La date de vérification est mise à jour dans tous les cas, vous pouvez donc toujours voir la date de la dernière tentative.",
    enrich_confirm_note_vivino: "Certains ne renverront rien de nouveau — toutes les bouteilles ne figurent pas dans le catalogue Vivino. Ils passent alors à la ligne « réessayer » ci-dessous au lieu de rester ici.",
    enrich_confirm_note_ai: "Certains ne renverront rien de nouveau — l’IA ne peut pas tout déduire pour chaque bouteille. Ils passent alors à la ligne « réessayer » ci-dessous au lieu de rester ici.",
    enrich_fills_vivino: "Complète les accords mets-vins, la description, la note et la photo de l’étiquette lorsque Vivino les a. Les valeurs existantes sont conservées.",
    enrich_fills_ai: "Complète le verdict, la période de dégustation et les notes des critiques lorsque l’IA peut les déduire. Les valeurs existantes sont conservées.",
    start: "Démarrer",
    enrich_running_vivino: {
        one: "Actualisation de {count} vin via Vivino…",
        other: "Actualisation de {count} vins via Vivino…",
    },
    enrich_running_ai: {
        one: "Actualisation de {count} vin via l’IA…",
        other: "Actualisation de {count} vins via l’IA…",
    },
    refresh_failed: "Échec de l’actualisation : {error}",
    enrich_updated: { one: "{count} mis à jour.", other: "{count} mis à jour." },
    enrich_unchanged_vivino: {
        one: "{count} sans nouveauté sur Vivino.",
        other: "{count} sans nouveauté sur Vivino.",
    },
    enrich_unchanged_ai: {
        one: "{count} sans nouveauté de l’IA.",
        other: "{count} sans nouveauté de l’IA.",
    },
    enrich_unreachable: { one: "{count} n’a pas pu être joint.", other: "{count} n’ont pas pu être joints." },
    enrich_try_later: "Leur date de vérification est mise à jour — réessayez plus tard.",
    enrich_moved_to_retry: "Leur date de vérification est mise à jour ; ils passent à la ligne « réessayer ».",
    history_loading: "Chargement de l’historique...",
    history_empty: "Aucun historique de retrait pour l’instant",
    history_removed: { one: "{count} vin retiré", other: "{count} vins retirés" },
    restore: "Restaurer",
    clear_history: "Effacer l’historique",
    history_cleared: "Historique effacé",
    wine_restored: "Vin restauré dans Non rangés",
    wine_restore_failed: "Échec de la restauration du vin",
    storage_info: {
        one: "Base de données {total} · historique {history} ({share} %) · {count} vin, {archived} archivés",
        other: "Base de données {total} · historique {history} ({share} %) · {count} vins, {archived} archivés",
    },
    storage_heavy: "Home Assistant réécrit tout ce fichier à chaque modification — effacer l’ancien historique accélère chaque modification.",
    size_b: "{n} o",
    size_kb: "{n} Ko",
    size_mb: "{n} Mo",
    racks: { one: "{count} casier", other: "{count} casiers" },
    buy_list_items: { one: "{count} article de la liste d’achats", other: "{count} articles de la liste d’achats" },
    server_backup: "Sauvegarde serveur",
    server_backup_title: "Enregistrer une sauvegarde horodatée sur le serveur HA",
    server_restore: "Restauration serveur",
    server_restore_title: "Restaurer depuis une sauvegarde serveur",
    restoring: "Restauration…",
    download: "Télécharger",
    download_title: "Télécharger une sauvegarde complète de la cave en JSON",
    upload: "Importer",
    upload_title: "Restaurer la cave depuis un fichier de sauvegarde JSON",
    import_csv: "Importer CSV",
    import_csv_title: "Importer des vins depuis un fichier CSV ou TSV — un export Cork Dork, un export CellarTracker ou tout tableur avec une colonne Nom",
    importing: "Import…",
    export_csv: "Exporter CSV",
    export_csv_title: "Exporter les vins en CSV",
    backup_saved: "Sauvegarde enregistrée — {contents}",
    backup_failed: "Échec de la sauvegarde : {error}",
    invalid_backup_no_wines: "Fichier de sauvegarde invalide : tableau des vins manquant.",
    invalid_backup_no_cabinets: "Fichier de sauvegarde invalide : tableau des caves manquant.",
    invalid_json: "Fichier JSON invalide : {error}",
    restore_failed: "Échec de la restauration : {error}",
    restored: "{contents} restaurés !",
    restored_from: "{contents} restaurés depuis {filename}",
    server_backup_failed: "Échec de la sauvegarde serveur : {error}",
    server_backup_saved: "{contents} enregistrés sur le serveur",
    saved: "Enregistré !",
    list_backups_failed: "Impossible de lister les sauvegardes : {error}",
    keep_every: "Toutes les sauvegardes serveur sont conservées.",
    keep_recent: {
        one: "Conservation de {count} sauvegarde serveur, la plus récente.",
        other: "Conservation des {count} sauvegardes serveur les plus récentes.",
    },
    keep_save_failed: "Impossible d’enregistrer la durée de conservation : {error}",
    delete_failed: "Échec de la suppression : {error}",
    deleted_file: "{filename} supprimé",
    server_backups_title: "Sauvegardes serveur",
    keep_last: "Conserver les",
    keep_all_option: "Toutes (ne jamais supprimer)",
    keep_n_option: { one: "{count} sauvegarde", other: "{count} sauvegardes" },
    no_server_backups: "Aucune sauvegarde serveur trouvée. Utilisez « {button} » pour en créer une.",
    server_restore_intro: "Sélectionnez une sauvegarde à restaurer — cela va {replace} toutes les données actuelles.",
    replace_word: "remplacer",
    backups_stored: { one: "{count} enregistrée, {size} sur le disque.", other: "{count} enregistrées, {size} sur le disque." },
    unreadable_file: "fichier illisible",
    delete_backup_title: "Supprimer cette sauvegarde",
    update_existing_title: "Mettre à jour les vins existants ?",
    update_existing_body: "Ce CSV ressemble à un export modifié — certaines lignes portent l’ID d’un vin déjà présent dans votre cave.",
    import_matches: { one: "{count} ligne correspond à des vins existants", other: "{count} lignes correspondent à des vins existants" },
    import_new: { one: "{count} nouveau", other: "{count} nouveaux" },
    update_only_columns: "La mise à jour ne touche que les colonnes présentes dans le fichier ; les cellules vides laissent la valeur enregistrée intacte.",
    add_all_new: "Tout ajouter comme nouveaux",
    update_n: { one: "Mettre à jour {count} vin", other: "Mettre à jour {count} vins" },
    restore_title: "Restaurer la sauvegarde ?",
    restore_body: "Cela va {replace} toutes les données actuelles de votre cave par la sauvegarde. Cette action est irréversible.",
    backup_contains: "La sauvegarde contient :",
    created: "Créée le : {date}",
    restore_now: "Restaurer",
};

// fr translation of ../en/addWine.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var addWine$2 = {
    title: "Ajouter un vin",
    title_buy_list: "Ajouter à la liste d’achats",
    scan: {
        looking_up_barcode: "Recherche du code-barres...",
        cancel_scan: "Annuler le scan",
        analyzing_label: "Analyse de l’étiquette par l’IA...",
        front_captured: "Étiquette avant capturée",
        back_prompt: "Ajouter aussi une photo de la contre-étiquette ? Elle indique souvent le millésime (et parfois un code-barres).",
        add_back_photo: "Ajouter la contre-étiquette",
        skip_front_only: "Passer, avant uniquement",
        photograph_back: "Photographiez maintenant la contre-étiquette",
        scan_barcode: "Scanner le code-barres",
        scan_barcode_desc: "Pointez l’appareil photo vers le code-barres de la bouteille",
        recognize_label: "Reconnaître l’étiquette",
        recognize_label_desc: "Prenez une photo de l’étiquette",
        recognize_label_needs_key: "Nécessite une clé API Gemini dans les réglages",
        recognize_label_needs_key_title: "Configurez la clé API Gemini dans les réglages de l’intégration",
        or_enter_manually: "ou saisissez manuellement",
        barcode_placeholder: "Saisir le code-barres...",
        look_up: "Rechercher",
        or_search_by_name: "ou recherchez par nom",
        search_placeholder: "Rechercher un vin...",
        search: "Rechercher",
        results: { one: "{count} résultat — touchez pour sélectionner", other: "{count} résultats — touchez pour sélectionner" },
        skip_manual: "Passer → Saisie manuelle",
    },
    error: {
        no_match_try_photo: "Aucune correspondance pour ce code-barres. Prenez plutôt une photo de l’étiquette.",
        no_match_manual: "Aucune correspondance pour ce code-barres. Vous pouvez saisir les détails manuellement.",
        lookup_failed_try_photo: "La recherche du code-barres a échoué. Prenez plutôt une photo de l’étiquette.",
        lookup_failed_manual: "La recherche du code-barres a échoué. Vous pouvez saisir les détails manuellement.",
        no_results: "Aucun résultat. Vous pouvez saisir les détails manuellement.",
        search_failed: "La recherche a échoué. Vous pouvez saisir les détails manuellement.",
        unknown_error: "Erreur inconnue",
        label_failed: "Échec de la reconnaissance de l’étiquette : {error}",
        label_error: "Erreur de reconnaissance de l’étiquette : {error}",
        bin_full: "{name} est plein ({used}/{capacity}). Libérez un emplacement ou augmentez sa capacité dans Gérer les casiers.",
        unnamed_box_full: "Cette caisse est pleine ({used}/{capacity}). Libérez un emplacement ou augmentez sa capacité dans Gérer les casiers.",
        unnamed_bin_full: "Ce bac est plein ({used}/{capacity}). Libérez un emplacement ou augmentez sa capacité dans Gérer les casiers.",
        container_full: "{name} est plein. Libérez un emplacement ou augmentez sa capacité dans Gérer les casiers.",
        no_free_slot: "Plus aucun emplacement libre à cette destination.",
        add_buy_list_failed: "Échec de l’ajout à la liste d’achats.",
        add_wine_failed: "Échec de l’ajout du vin.",
        no_position: "Choisissez une zone, ou saisissez la rangée et la colonne, pour que la bouteille soit facile à retrouver.",
        outside_rack: "Cet emplacement est hors de {rack} ({rows} rangées × {cols} colonnes).",
        storage_row: "Cette rangée est un bac ou une caisse, pas une grille — choisissez-la dans la liste des zones ci-dessus.",
        slot_full: "La case rangée {row}, colonne {col} est pleine ({used}/{depth} en profondeur).",
    },
    field: {
        name_required: "Nom du vin *",
        name: "Nom",
        winery: "Domaine",
        vintage: "Millésime",
        type: "Type",
        purchase_price: "Prix d’achat",
        current_value: "Valeur actuelle",
        region: "Région",
        country: "Pays",
        purchase_date: "Date d’achat",
        drink_by: "À boire avant",
        drink_by_placeholder: "ex. 2030",
        notes: "Notes",
        my_rating: "Ma note",
        cabinet: "Cave",
        position: "Position",
    },
    buy_list: "Liste d’achats",
    buy_list_title: "Enregistrer dans la liste d’achats plutôt qu’en cave",
    location: {
        title: "Choisir l’emplacement",
        hint: "Sélectionnez une cave et une position pour cette bouteille",
        cabinet_slots: "{rows}×{cols} emplacements",
        zone_label: "Zone vrac / caisse",
        no_zone: "Aucune — utiliser rangée/colonne",
        zone_full_title: "Pleine — libérez un emplacement ou augmentez sa capacité",
        row: "Rangée (à partir de 1)",
        column: "Colonne (à partir de 1)",
    },
    suggest: {
        title: "Suggestion — là où sont ses semblables",
        full: "Plein · {used}/{capacity}",
        room: "Place",
        free: { one: "{count} libre", other: "{count} libres" },
        alternative: "Plus de place là-bas — répartissez la série dans {target} ({free}), ou libérez d’abord un emplacement.",
    },
    confirm: {
        title: "Confirmer et ajouter",
        position_grid: "Rangée {row}, col. {col}",
        not_specified: "Non précisé",
        rating_value: "{rating}/5",
        qty_label: "Bouteilles",
        qty_unassigned: "Bouteilles identiques, ajoutées non rangées.",
        qty_destination_full: "Cette destination est pleine.",
        qty_free_here: { one: "{count} emplacement libre ici.", other: "{count} emplacements libres ici." },
        qty_consecutive: { one: "La bouteille ({count}) occupe un emplacement libre.", other: "Les {count} bouteilles occupent des emplacements libres consécutifs." },
        add_to_buy_list: "Ajouter à la liste",
        add_wine: "Ajouter le vin",
        add_bottles: { one: "Ajouter {count} bouteille", other: "Ajouter {count} bouteilles" },
    },
};

// fr translation of ../en/detail.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var detail$2 = {
    field: {
        wine_name: "Nom du vin",
        winery: "Domaine",
        vintage: "Millésime",
        type: "Type",
        price: "Prix",
        purchase_price: "Prix d’achat",
        current_value: "Valeur actuelle",
        region: "Région",
        country: "Pays",
        alcohol: "Alcool",
        alcohol_placeholder: "ex. 13,5 %",
        purchase_date: "Date d’achat",
        purchased: "Acheté le",
        drink_by: "À boire avant",
        drink_by_placeholder: "ex. 2030",
        barcode: "Code-barres",
        notes: "Notes",
    },
    image_alt_back: "{name} (contre-étiquette)",
    front_label: "Étiquette",
    back_label: "Contre-étiquette",
    replace_photo: "Remplacer la photo",
    replace_back_photo: "Remplacer la photo de la contre-étiquette",
    delete_photo: "Supprimer la photo",
    delete_back_photo: "Supprimer la photo de la contre-étiquette",
    delete_photo_confirm: "Supprimer la photo de cette bouteille ?",
    delete_back_photo_confirm: "Supprimer la photo de la contre-étiquette de cette bouteille ?",
    tap_to_locate: "Touchez pour localiser",
    disposition: {
        drink_now: "À boire",
        hold: "À garder",
        past_peak: "Passé",
    },
    banner: {
        drink_now: "À boire",
        drink_now_window: "À boire • {window}",
        hold: "À garder",
        hold_window: "À garder • à boire {window}",
        hold_until: "À garder jusqu’à {date}",
        past_peak: "Passé",
        past_peak_window: "Passé • était {window}",
    },
    drink_window: "Période de dégustation : {window}",
    vivino_ratings: { one: "Vivino ({count} note)", other: "Vivino ({count} notes)" },
    my_rating: "Ma note",
    not_rated: "Non noté",
    ai_scan: "Analyse IA",
    copy: "Copier",
    move: "Déplacer",
    source_ai: "IA",
    source_nothing_found: "rien trouvé · vérifié le {checked}",
    source_rechecked: "{updated} · revérifié le {checked}, rien de nouveau",
    tasting_notes: "Notes de dégustation",
    aroma: "Nez",
    aroma_placeholder: "Fruits rouges, boisé, vanille...",
    taste: "Bouche",
    taste_placeholder: "Corsé, tannique...",
    finish: "Finale",
    finish_placeholder: "Longue, souple...",
    overall: "Impression générale",
    overall_placeholder: "Impression d’ensemble...",
    no_tasting_notes: "Pas encore de notes de dégustation. Touchez Modifier pour ajouter vos impressions.",
    remove_title: "Retirer le vin",
    remove_prompt: "Pourquoi retirez-vous cette bouteille ?",
    vivino_photo_title: "Photo Vivino disponible",
    vivino_photo_text: "Vivino a trouvé une autre photo de la bouteille. Garder votre photo actuelle ou utiliser celle de Vivino ?",
    vivino_photo_current: "Actuelle",
    keep_my_photo: "Garder ma photo",
    use_vivino_photo: "Utiliser Vivino",
    no_vivino_match_title: "Aucune correspondance Vivino",
    no_vivino_match_text: "Vivino n’a pas trouvé de correspondance fiable pour ce vin. Essayer l’IA ?",
    no_price_title: "Aucun prix trouvé",
    no_price_text: "Vivino n’a pas de prix pour ce vin dans la devise choisie. L’estimer avec l’IA ?",
    use_ai_once: "Utiliser l’IA une fois",
    always_use_ai: "Toujours utiliser l’IA automatiquement",
};

// fr translation of ../en/rack.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var rack$2 = {
    title_list: "Gérer les casiers",
    title_add: "Ajouter un casier",
    title_edit: "Modifier le casier",
    title_delete: "Supprimer le casier ?",
    add_rack_button: "+ Ajouter un casier",
    default_name: "Nouveau casier",
    meta_grid: "grille {rows} × {cols}",
    meta_grid_deep: "grille {rows} × {cols} × {depth} en profondeur",
    meta_storage: { one: "{count} rangement", other: "{count} rangements" },
    move_up: "Monter",
    move_down: "Descendre",
    delete_short: "Suppr.",
    rack_name: "Nom du casier",
    position_label: "Position sur la carte",
    position_auto: "Automatique : à côté du casier précédent s’il y a la place",
    position_new_line: "Commencer sur une nouvelle ligne",
    position_full_width: "Pleine largeur : sur sa propre ligne",
    grid_layout: "Disposition de la grille",
    rows: "Rangées",
    columns: "Colonnes",
    depth: "Profondeur",
    row_short: "R{n}",
    type_slots: "Emplacements",
    type_bulk: "Bac vrac",
    type_box: "Caisse de vin",
    zone_name_placeholder: "Nom de la zone",
    box_size: "{n} btl",
    row_slots_title: "Emplacements dans cette rangée (moins pour une couche empilée)",
    row_slots: { one: "emplacement", other: "emplacements" },
    row_slots_deep: { one: "emplacement × {depth} en profondeur", other: "emplacements × {depth} en profondeur" },
    stacked_shelf: "Étagère empilée",
    stacked_shelf_title: "Chaque rangée a un emplacement de moins que celle du dessous, centrée sur ses creux",
    all_rows_full_width: "Toutes les rangées en pleine largeur",
    displaced_warning: {
        one: "{count} bouteille se retrouve sans emplacement. Elle sera déplacée vers {unassigned} — rien n’est supprimé, et vous pourrez la replacer où vous voulez.",
        other: "{count} bouteilles se retrouvent sans emplacement. Elles seront déplacées vers {unassigned} — rien n’est supprimé, et vous pourrez les replacer où vous voulez.",
    },
    unnamed_wine: "Vin sans nom",
    and_more: { one: "…et {count} autre", other: "…et {count} autres" },
    delete_confirm: "Voulez-vous vraiment supprimer {name} ?",
    quoted_name: "« {name} »",
    delete_unassigned: { one: "{count} vin ne sera plus rangé.", other: "{count} vins ne seront plus rangés." },
    deleting: "Suppression…",
    error_add: "Échec de l’ajout du casier.",
    error_update: "Échec de la mise à jour du casier.",
    error_delete: "Échec de la suppression du casier.",
    error_reorder: "Échec du réordonnancement des casiers.",
};

// fr translation of ../en/grid.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var grid$2 = {
    nv: "NM",
    depth_tooltip: "[{count}/{depth} en profondeur]",
    empty_cell_title: "Vide - Rangée {row}, col. {col}",
    box_size: "{n} btl",
    rack_title: "Touchez pour voir et réorganiser ce casier",
};

// fr translation of ../en/wineList.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var wineList$2 = {
    title_capture: "Scanner une carte",
    title_results: "Carte scannée",
    error_no_wines: "Aucun vin trouvé sur l’image. Essayez une photo plus nette.",
    error_extraction: "Échec de l’extraction : {error}",
    value_great: "Excellent rapport",
    value_fair: "Prix correct",
    value_typical: "Prix habituel",
    value_premium: "Premium",
    in_cellar: "EN CAVE",
    nv: "NM",
    drink_window: "À boire :",
    by_the_glass: "Au verre :",
    size: "Format :",
    vivino: "Vivino :",
    ratings_count: { one: "({count} note)", other: "({count} notes)" },
    add_button: "+ Ajouter",
    buy_button: "Acheter",
    already_scanned: {
        one: "{count} vin déjà scanné. Prenez une autre photo pour en ajouter.",
        other: "{count} vins déjà scannés. Prenez une autre photo pour en ajouter.",
    },
    capture_hint: "Prenez en photo une carte des vins ou un ticket pour voir les notes, les scores et le rapport qualité-prix.",
    back_to_results: "Retour aux résultats ({count})",
    analyzing: "Analyse de la carte...",
    analyzing_detail: "Gemini lit les vins et les note",
    analyzing_long: "Les longues cartes peuvent prendre jusqu’à 3 minutes",
    wines_found: { one: "{count} vin trouvé", other: "{count} vins trouvés" },
    prices_in: "Prix en {currency}",
    get_vivino_scores: "Obtenir les notes Vivino",
    scan_another_page: "Scanner une autre page",
};

// fr translation of ../en/settings.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var settings$2 = {
    title: "Réglages Vivino / IA",
    ai_fallback_always: "Toujours essayer l’IA quand Vivino ne trouve rien",
    language: "Langue Vivino/IA",
    currency: "Devise",
    info_title: "🍇 Vivino vs 🤖 IA — ce que chacun fournit",
    vivino_provides: "🍇 Vivino fournit :",
    vivino_photo: "Photo de la bouteille",
    vivino_rating: "Note de la communauté (★) et nombre de notes",
    vivino_price: "Prix du marché",
    vivino_food: "Accords mets-vins",
    vivino_alcohol: "% d’alcool",
    vivino_details: "Cépage, région, pays, type (si trouvés)",
    ai_provides: "🤖 L’IA fournit :",
    ai_price: "Prix estimé (uniquement si Vivino n’en a pas)",
    ai_description: "Description de dégustation",
    ai_critics: "Notes des critiques (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",
    ai_window: "À boire / À garder / Passé + période de dégustation",
    ai_details: "Cépage, région, pays, type — uniquement lors du scan d’une photo d’étiquette, pas lors d’une actualisation",
    ai_note: "L’IA ne fournit jamais de photo, de note de la communauté Vivino ni d’accords mets-vins — quand Vivino ne trouve pas de correspondance fiable, l’IA complète ce qu’elle peut (surtout le prix, la description et les notes des critiques), pas tout ce que Vivino aurait fourni.",
};

// fr translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var arrange$2 = {
    title: "🧹 Rangement",
    empty: "Rien ne mérite d’être déplacé. Votre cave est cohérente.",
    intro: "Déduit de l’emplacement actuel de vos bouteilles — aucune règle à configurer. Cochez un déplacement une fois que vous l’avez réellement fait ; rien n’est enregistré avant.",
    section_consolidate: "Dispersés",
    section_consolidate_blurb: "Bouteilles d’un même vin réparties à plusieurs endroits.",
    section_outlier: "Intrus",
    section_outlier_blurb: "Bacs presque entièrement d’un seul type de vin, avec une ou deux exceptions.",
    section_buried: "Difficiles d’accès",
    section_buried_blurb: "Bouteilles à boire bientôt, coincées derrière d’autres à garder.",
    bottle: "Bouteille",
    recording: "Enregistrement...",
    moved: { one: "Je l’ai déplacée", other: "J’ai déplacé les {count}" },
    leave_it: "Laisser tel quel",
    noted: "Noté",
    error_filled_up: "{label} s’est rempli avant que le déplacement puisse être enregistré.",
    error_record: "Impossible d’enregistrer le déplacement : {error}",
    scatter_title: {
        one: "{name} — {count} bouteille répartie sur {places} endroits",
        other: "{name} — {count} bouteilles réparties sur {places} endroits",
    },
    scatter_title_unnamed: {
        one: "Ce vin — {count} bouteille répartie sur {places} endroits",
        other: "Ce vin — {count} bouteilles réparties sur {places} endroits",
    },
    scatter_detail_partial: "{target} en contient {held} et a de la place pour {room} de plus, pas pour les {strays}. Regrouper ce qui rentre divise déjà la recherche par deux.",
    scatter_detail: "{target} en contient déjà {held} et a de la place pour les {room} autres.",
    outlier_title: "{label} contient {percent} % de {type}",
    outlier_detail: {
        one: "Une bouteille n’appartient pas à ce groupe. Rien n’indique que ce bac soit réservé au {type} — mais c’est presque le cas.",
        other: "{count} bouteilles n’appartiennent pas à ce groupe. Rien n’indique que ce bac soit réservé au {type} — mais c’est presque le cas.",
    },
    buried_title_year: "{name} est à boire avant {year} mais difficile d’accès",
    buried_title: "{name} est à boire mais difficile d’accès",
    buried_title_unnamed_year: "Une bouteille est à boire avant {year} mais difficile d’accès",
    buried_title_unnamed: "Une bouteille est à boire mais difficile d’accès",
    buried_detail: {
        one: "Elle est à l’emplacement {slot} de {label}, derrière une bouteille marquée à garder. Échangez-les à la main la prochaine fois que la porte est ouverte.",
        other: "Elle est à l’emplacement {slot} de {label}, derrière {count} bouteilles marquées à garder. Échangez-les à la main la prochaine fois que la porte est ouverte.",
    },
};

// fr translation of ../en/scanner.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var scanner$2 = {
    camera_needs_https: "La caméra en direct nécessite une connexion sécurisée. Home Assistant est servi en http://, et les navigateurs n’autorisent l’accès à la caméra qu’en https:// (ou sur localhost).",
    camera_unsupported: "Ce navigateur ne permet pas l’accès à la caméra en direct.",
    camera_denied: "L’accès à la caméra a été refusé. Autorisez-le pour ce site dans les réglages de votre navigateur.",
    camera_not_found: "Aucune caméra trouvée sur cet appareil.",
    camera_busy: "La caméra est occupée ou indisponible — une autre application l’utilise peut-être.",
    camera_failed: "Impossible d’accéder à la caméra.",
    camera_failed_named: "Impossible d’accéder à la caméra ({name}).",
    barcode_unsupported: "La lecture de codes-barres n’est pas prise en charge par ce navigateur. Saisissez le code-barres manuellement ci-dessous.",
    barcode_enter_manually: "{reason} Saisissez le code-barres manuellement ci-dessous.",
    barcode_hint: "Pointez la caméra vers le code-barres de la bouteille",
    captured_label_alt: "Étiquette capturée",
    device_camera_hint: "Le bouton ci-dessous ouvre l’appareil photo de votre appareil, qui fonctionne dans tous les cas.",
    take_photo_title: "Prendre une photo",
    label_hint: "Pointez la caméra vers l’étiquette du vin",
    take_a_photo: "📷 Prendre une photo",
    upload_from_gallery: "📁 Choisir dans la galerie",
};

// fr translation of ../en/search.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var search$2 = {
    placeholder: "Rechercher des vins...",
    clear: "Effacer la recherche",
};

// fr translation of ../en/suggest.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var suggest$2 = {
    same_wine_exact: {
        one: "{count} bouteille de ce vin exact déjà ici",
        other: "{count} bouteilles de ce vin exact déjà ici",
    },
    same_wine_years: {
        one: "{count} bouteille de ce vin ici ({years})",
        other: "{count} bouteilles de ce vin ici ({years})",
    },
    same_wine: {
        one: "{count} bouteille de ce vin déjà ici",
        other: "{count} bouteilles de ce vin déjà ici",
    },
    same_winery: {
        one: "{count} bouteille de {winery} ici",
        other: "{count} bouteilles de {winery} ici",
    },
    same_winery_unnamed: {
        one: "{count} bouteille de ce domaine ici",
        other: "{count} bouteilles de ce domaine ici",
    },
    same_family: {
        one: "{count} bouteille de {region} {type} ici",
        other: "{count} bouteilles de {region} {type} ici",
    },
    same_family_one: {
        one: "{count} bouteille de {family} ici",
        other: "{count} bouteilles de {family} ici",
    },
};

// fr translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var csv$2 = {
    error: {
        no_rows: "Le fichier doit contenir une ligne d’en-tête et au moins une ligne de vins.",
        no_name_column: "Aucune colonne de nom de vin trouvée. Nommez-la « Name », « Wine Name » ou « Wine ».",
        all_consumed: "Chaque ligne est marquée comme consommée ou n’a plus de bouteilles, il n’y a donc rien à importer.",
        no_wines: "Aucun vin trouvé dans le fichier.",
    },
    import_failed: "Échec de l’import : {error}",
    skipped_consumed: {
        one: "{count} ligne ignorée car déjà bue ou sans bouteille restante.",
        other: "{count} lignes ignorées car déjà bues ou sans bouteille restante.",
    },
    capped_rows: {
        one: "{count} ligne indiquait plus de {max} bouteilles ; {max} ont été importées.",
        other: "{count} lignes indiquaient plus de {max} bouteilles ; {max} ont été importées pour chacune.",
    },
    result_imported: {
        one: "{count} vin importé avec succès !",
        other: "{count} vins importés avec succès !",
    },
    result_updated: {
        one: "{count} vin mis à jour.",
        other: "{count} vins mis à jour.",
    },
    result_updated_added: {
        one: "{count} vin mis à jour, {added} nouveau(x) ajouté(s).",
        other: "{count} vins mis à jour, {added} nouveau(x) ajouté(s).",
    },
    location_skipped: {
        one: "{count} ligne a gardé son emplacement précédent — l’emplacement indiqué était inconnu, hors limites ou déjà occupé.",
        other: "{count} lignes ont gardé leur emplacement précédent — l’emplacement indiqué était inconnu, hors limites ou déjà occupé.",
    },
};

// fr translation of ../en/location.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var location$2 = {
    unassigned: "Non rangé",
    storage: "Rangement",
    bulk_bin: "Bac vrac",
    box: "Caisse",
    slot: "Emplacement {n}",
    grid_cell: "R{row}C{col}",
    in_slot: "{cabinet} · {slot}",
    in_zone_slot: "{cabinet} · {zone} · Emplacement {n}",
    in_zone: "{cabinet} · {zone}",
};

// fr: one file per area of the card, so translators and code changes
// in different areas never touch the same file.
var fr = { common: common$2, card: card$2, inventory: inventory$2, addWine: addWine$2, detail: detail$2, rack: rack$2, grid: grid$2, wineList: wineList$2, settings: settings$2, arrange: arrange$2, scanner: scanner$2, search: search$2, suggest: suggest$2, csv: csv$2, location: location$2 };

// de translation of ../en/common.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var common$1 = {
    type: {
        red: "Rot",
        white: "Weiß",
        rosé: "Rosé",
        sparkling: "Schaumwein",
        dessert: "Dessertwein",
        spirit: "Spirituose",
    },
    reason: {
        drank: "Getrunken",
        gifted: "Verschenkt",
        sold: "Verkauft",
        broken: "Zerbrochen",
        spoiled: "Verdorben",
        other: "Sonstiges",
        removed_on_vivino: "Auf Vivino entfernt",
    },
    grape_label: "Rebsorte",
    grape_short: "Traube",
    style_label: "Stil",
    all: "Alle",
    save: "Speichern",
    cancel: "Abbrechen",
    close: "Schließen",
    delete: "Löschen",
    edit: "Bearbeiten",
    back: "Zurück",
    next: "Weiter",
    done: "Fertig",
    add: "Hinzufügen",
    remove: "Entfernen",
    yes: "Ja",
    no: "Nein",
    ok: "OK",
    loading: "Wird geladen…",
    saving: "Wird gespeichert…",
    unknown: "Unbekannt",
    bottles: { one: "{count} Flasche", other: "{count} Flaschen" },
    wines: { one: "{count} Wein", other: "{count} Weine" },
};

// de translation of ../en/card.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var card$1 = {
    config_cabinets_per_row: "cabinets_per_row muss eine ganze Zahl von 1 bis 12 sein",
    loading: "Weinkeller wird geladen...",
    credit: "ursprünglich erstellt von {author}",
    zone_fallback: "Zone",
    storage_fallback: "Ablage",
    slot: "Platz {n}",
    slot_empty: "Leer",
    nv: "o. J.",
    add_slot: "Platz hinzufügen",
    delete_slot_title: "Diesen Platz löschen",
    depth: {
        front: "Vorne",
        second: "2.",
        third: "3.",
        fourth: "4.",
        fifth: "5.",
        sixth: "6.",
        nth: "{n}.",
    },
    header: {
        ai_batch_title: "Vollständige KI-Analyse aller Weine (Empfehlung, Bewertungen, Preis, Beschreibung)",
        ai_scanning: "KI-Scan läuft...",
        ai_batch_scan: "KI-Sammelscan",
        vivino_batch_title: "Alle Weine von Vivino aktualisieren (Bewertungen, Preis, Beschreibung)",
        vivino_scanning: "Vivino-Scan läuft...",
        vivino_batch_scan: "Vivino-Sammelscan",
        vivino_sync_title: "Zwei-Wege-Sync: von Vivino importieren und deine Cork Dork-Änderungen zurückübertragen",
        vivino_import_title: "Deinen Vivino-Keller und deine Wunschliste in Cork Dork importieren (schreibt nie in Vivino)",
        vivino_syncing: "Vivino-Sync läuft...",
        vivino_importing: "Vivino-Import läuft...",
        vivino_sync: "Vivino-Sync",
        vivino_import: "Vivino-Import",
        scan_list_title: "Weinkarte oder Kassenbon nach Bewertungen und Preis-Leistung scannen",
        scan_list: "Liste scannen",
        inventory_title: "Gesamten Kellerbestand durchsuchen",
        inventory: "Bestand",
        add_wine: "Wein hinzufügen",
    },
    banner: {
        copying: "„{name}“ wird kopiert — tippe auf leere Plätze oder Sammelfach-/Kisten-Zonen, um Kopien abzulegen",
        moving: "„{name}“ wird verschoben — tippe auf einen Platz, um ihn abzulegen",
        placing: "„{name}“ wird platziert — tippe auf einen Platz in deinem Keller",
    },
    stats: {
        bottles: { one: "Flasche", other: "Flaschen" },
        capacity: "Kapazität",
        available: "frei",
        value: "Wert",
        tidy_ups: { one: "Aufräumtipp", other: "Aufräumtipps" },
        tidy_ups_title: "Vorschläge, abgeleitet aus den aktuellen Plätzen deiner Flaschen",
    },
    tabs: {
        all_sections: "Alle Bereiche",
        unassigned: "Nicht zugeordnet ({count})",
        buy_list: "Einkaufsliste ({count})",
        manage_racks: "Regale verwalten",
        settings: "Vivino/KI-Einstellungen",
    },
    removal: {
        title: "Auf Vivino entfernte Flaschen — wähle hier aus, welche entfernt werden sollen",
        unknown_wine: "Unbekannter Wein",
        choose: "{count} auswählen",
        hint: "Kandidaten sind unten orange umrandet — klicke auf die Flasche, die tatsächlich weg ist.",
    },
    removal_confirm: {
        title: "Diese Flasche entfernen?",
        position: "{position} · auf Vivino entfernt, hier im Verlauf archiviert",
        button: "Diese Flasche entfernen",
    },
    position: {
        cabinet_fallback: "Regal",
        zone: "Zone {zone}",
        row_slot: "Reihe {row}, Platz {slot}",
    },
    conflict: {
        title: "Sync-Konflikte — beide Seiten wurden geändert; du entscheidest, was stimmt",
        label_fallback: "Vivino-Wein {id}",
        counts: "Vivino: {vivino} · hier: {here}",
        hint: "Deine Flaschen sind unten umrandet. Korrigiere sie bei Bedarf (Flasche öffnen zum Entfernen, einfügen zum Hinzufügen) und bestätige dann:",
        syncing: "Wird mit Vivino synchronisiert...",
        confirm_button: "Cork Dork stimmt — Vivino auf {count} setzen",
        confirm_title: "Diese Anzahl mit Vivino synchronisieren?",
        confirm_body: {
            one: "Vivino wird auf {count} Flasche gesetzt — die aktuelle Anzahl in Cork Dork. Die Anpassung erscheint im Verlauf deines Vivino-Kellers und kann dort rückgängig gemacht werden.",
            other: "Vivino wird auf {count} Flaschen gesetzt — die aktuelle Anzahl in Cork Dork. Die Anpassung erscheint im Verlauf deines Vivino-Kellers und kann dort rückgängig gemacht werden.",
        },
        confirm_yes: "Ja — Vivino aktualisieren",
    },
    buy_list: {
        empty: "Deine Einkaufsliste ist leer",
        empty_hint: "Nutze 🛒 Einkaufsliste unter „Wein hinzufügen“ oder 🛒 Kaufen im Listen-Scanner",
        move_to_cellar_title: "In den Keller verschieben",
        cellar_button: "Keller",
        remove_title: "Von der Einkaufsliste entfernen",
    },
    unassigned_hint: "Diese Weine sind keinem Regal zugeordnet. Tippe auf einen Wein, um die Details zu sehen, und platziere ihn dann mit „Verschieben“.",
    disposition: {
        drink: "Trinken",
        hold: "Lagern",
        past_peak: "Über dem Höhepunkt",
    },
    no_matches: "Keine Weine entsprechen deiner Suche",
    empty_title: "Dein Keller ist leer",
    empty_hint: "Tippe auf „Wein hinzufügen“, um deine Sammlung aufzubauen",
    vivino_batch: {
        photos_question: "Einige Weine haben bereits ein Foto. Was soll mit diesen Fotos passieren?",
        ai_fallback: "KI für Weine ohne sicheren Vivino-Treffer versuchen",
        keep_photos: "Meine Fotos behalten",
        replace_photos: "Durch Vivino-Fotos ersetzen",
    },
    ai_batch: {
        confirm_title: "KI-Sammelscan starten?",
        confirm_body: {
            one: "Damit wird eine vollständige KI-Analyse für {count} Wein ausgeführt, ein API-Aufruf pro Flasche. Das kann eine Weile dauern und viel KI-Kontingent verbrauchen.",
            other: "Damit wird eine vollständige KI-Analyse für alle {count} Weine ausgeführt, ein API-Aufruf pro Flasche. Das kann eine Weile dauern und viel KI-Kontingent verbrauchen.",
        },
        run: { one: "Für {count} Wein starten", other: "Für {count} Weine starten" },
    },
    depth_panel: {
        title: "Reihe {row}, Spalte {col}",
        deep: "{count}/{max} tief",
    },
    zone_panel: {
        bottles: "{count}/{capacity} Flaschen",
        stored: "{count}/{capacity} gelagert",
        sort_title: "Plätze nach dem Datum nummerieren, an dem die Flaschen hinzugefügt wurden",
        sorting: "Wird sortiert…",
        sort_by_date: "Nach Datum sortieren",
        sort_confirm_title: "Nach Hinzufügedatum neu ordnen?",
        sort_confirm_body: "Jede Flasche in {zone} kommt auf einen Platz, der ihrem Hinzufügedatum entspricht. Jede von Hand festgelegte Reihenfolge geht verloren. Platz 1 ist am besten erreichbar.",
        oldest_first: "Älteste zuerst",
        oldest_first_title: "Auf Platz 1 liegt die Flasche, die am längsten in diesem Fach ist — für ein Fach, das du der Reihe nach füllst",
        newest_first: "Neueste zuerst",
        newest_first_title: "Auf Platz 1 liegt die zuletzt hinzugefügte Flasche — für ein Fach, das du stapelst, mit der neuesten oben",
        box_header: "Kiste {n} ({size}er)",
        box_size_option: "{size}er",
        add_box: "Kiste hinzufügen",
    },
    rack_panel: {
        bottles: "{count}/{total} Flaschen",
        deep: "{count} tief",
    },
    confirm: {
        delete_zone_slot: "Platz {n} löschen?",
        delete_zone_slot_wine: "Platz {n} löschen? „{name}“ wird nach „Nicht zugeordnet“ verschoben.",
        delete_rack_slot: "Diesen Platz löschen?",
        delete_rack_slot_wine: "Diesen Platz löschen? „{name}“ wird nach „Nicht zugeordnet“ verschoben.",
    },
    toast: {
        zone_full_paste: "„{name}“ ist voll — Einfügen hier nicht möglich.",
        zone_full_move: "„{name}“ ist voll — Verschieben hierher nicht möglich.",
        resize_zone_failed: "Größe der Zone konnte nicht geändert werden",
        resize_rack_failed: "Größe des Regals konnte nicht geändert werden",
        rack_min_size: "Das Regal kann nicht kleiner werden",
        slot_deleted: "Platz gelöscht",
        slot_deleted_unassigned: "Platz gelöscht, Wein nicht mehr zugeordnet",
        delete_slot_failed: "Platz konnte nicht gelöscht werden",
        wine_reordered: "Wein umsortiert",
        reorder_failed: "Wein konnte nicht umsortiert werden",
        sorted_newest: "Neueste Flaschen zuerst",
        sorted_oldest: "Älteste Flaschen zuerst",
        sort_failed: "Sortieren fehlgeschlagen",
        wine_unassigned: "Dieser Wein ist nicht zugeordnet",
        located_in: "In {location}",
        moved_wine: "„{name}“ verschoben",
        wine_moved: "Wein verschoben",
        wines_swapped: "Weine getauscht",
        move_failed: "Wein konnte nicht verschoben werden",
        move_undo_failed: "Verschieben fehlgeschlagen und konnte nicht rückgängig gemacht werden — prüfe beide Plätze",
        tap_to_move: "Tippe auf einen Platz, um „{name}“ zu verschieben",
        tap_to_place: "Tippe auf einen Platz, um „{name}“ abzulegen",
        copied: "„{name}“ kopiert — tippe auf leere Plätze oder Sammelfach-/Kisten-Zonen zum Einfügen",
        pasted: "Wein eingefügt! Tippe auf weitere leere Plätze oder klicke auf ✕ zum Beenden.",
        paste_failed: "Wein konnte nicht eingefügt werden.",
        moved_to_cellar: "„{name}“ in den Keller verschoben",
        move_to_cellar_failed: "Verschieben in den Keller fehlgeschlagen",
        removed_from_buy_list: "Von der Einkaufsliste entfernt",
        remove_from_buy_list_failed: "Entfernen von der Einkaufsliste fehlgeschlagen",
        dismiss_failed: "Vorschlag konnte nicht verworfen werden",
        language_failed: "Sprache konnte nicht geändert werden",
        currency_failed: "Währung konnte nicht geändert werden",
        ai_fallback_failed: "KI-Ausweichoption konnte nicht geändert werden",
        errors: { one: "({count} Fehler)", other: "({count} Fehler)" },
        ai_batch_running: "Vollständige KI-Analyse aller Weine läuft...",
        ai_batch_failed_reason: "KI-Sammelscan fehlgeschlagen: {error}",
        ai_batch_complete: "KI-Sammelscan abgeschlossen! {updated}/{total} aktualisiert",
        ai_batch_failed: "KI-Sammelanalyse fehlgeschlagen.",
        vivino_batch_running: "Alle Weine werden von Vivino aktualisiert...",
        vivino_batch_failed_reason: "Vivino-Sammelscan fehlgeschlagen: {error}",
        vivino_batch_complete: "Vivino-Sammelscan abgeschlossen! {updated}/{total} aktualisiert",
        photos_updated: { one: "{count} Foto aktualisiert", other: "{count} Fotos aktualisiert" },
        photos_kept: { one: "{count} behalten", other: "{count} behalten" },
        ai_used: { one: "{count} stattdessen per KI", other: "{count} stattdessen per KI" },
        no_match: { one: "{count} ganz ohne Treffer", other: "{count} ganz ohne Treffer" },
        vivino_batch_failed: "Vivino-Sammelaktualisierung fehlgeschlagen.",
        vivino_updated: { one: "Vivino auf {count} Flasche aktualisiert.", other: "Vivino auf {count} Flaschen aktualisiert." },
        vivino_update_failed: "Vivino konnte nicht aktualisiert werden.",
        bottle_removed_more: { one: "Flasche entfernt — noch {count} auszuwählen", other: "Flasche entfernt — noch {count} auszuwählen" },
        bottle_removed_all: "Flasche entfernt — alle Vivino-Entfernungen erledigt",
        remove_bottle_failed: "Flasche konnte nicht entfernt werden.",
        vivino_syncing: "Dein Vivino-Keller und deine Wunschliste werden synchronisiert...",
        vivino_importing: "Dein Vivino-Keller und deine Wunschliste werden importiert...",
        vivino_sync_failed_reason: "Vivino-Sync fehlgeschlagen: {error}",
        vivino_import_failed_reason: "Vivino-Import fehlgeschlagen: {error}",
        vivino_sync_failed: "Vivino-Sync fehlgeschlagen.",
        vivino_import_failed: "Vivino-Import fehlgeschlagen.",
        vivino_sync_complete: { one: "Vivino-Sync abgeschlossen! {count} Flasche importiert", other: "Vivino-Sync abgeschlossen! {count} Flaschen importiert" },
        vivino_import_complete: { one: "Vivino-Import abgeschlossen! {count} Flasche importiert", other: "Vivino-Import abgeschlossen! {count} Flaschen importiert" },
        sync_removed: { one: "· {count} Flasche entfernt", other: "· {count} Flaschen entfernt" },
        sync_wishlist: { one: "+ {count} auf die Einkaufsliste", other: "+ {count} auf die Einkaufsliste" },
        sync_pushed: { one: "({count} an Vivino übertragen)", other: "({count} an Vivino übertragen)" },
        sync_removal_choices: { one: "— {count} Entfernung wartet auf deine Auswahl", other: "— {count} Entfernungen warten auf deine Auswahl" },
        sync_conflicts: { one: "— {count} Konflikt wartet auf deine Entscheidung", other: "— {count} Konflikte warten auf deine Entscheidung" },
    },
};

// de translation of ../en/inventory.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var inventory$1 = {
    title: "Bestand",
    tab_inventory: "Bestand",
    tab_history: "Verlauf",
    stat_bottles: { one: "{count} Flasche", other: "{count} Flaschen" },
    stat_bottles_of: { one: "{shown} von {count} Flasche", other: "{shown} von {count} Flaschen" },
    stat_value: "{value} geschätzter Wert",
    search_placeholder: "Weine suchen...",
    sort: {
        name: "Name",
        winery: "Weingut",
        vintage: "Jahrgang",
        type: "Typ",
        rating: "Bewertung",
        user_rating: "Meine Bewertung",
        price: "Preis",
        drink_by: "Trinken bis",
        urgency: "Dringlichkeit",
        purchase_date: "Kaufdatum",
        added_at: "Hinzugefügt am",
        cabinet: "Regal",
    },
    sort_ascending: "Aufsteigend",
    sort_descending: "Absteigend",
    filters: "Filter",
    more_filters: "Weitere Filter",
    preset: {
        all: "Alle",
        all_hint: "Jeder Wein im Keller",
        drink_this_year: "Dieses Jahr trinken",
        drink_this_year_hint: "Trinken bis {year} oder früher, oder als „Jetzt trinken“ ohne Jahr markiert. Ohne Weine über dem Höhepunkt.",
        past_peak: "Über dem Höhepunkt",
        past_peak_hint: "Von der KI-Analyse als „Über dem Höhepunkt“ markiert",
        unrated: "Nicht bewertet",
        unrated_hint: "Diesen Weinen hast du noch keine eigene Sternebewertung gegeben",
        incomplete: "Fehlende Daten",
        incomplete_hint: "Mindestens eines fehlt: Speiseempfehlungen, Beschreibung, Trinkfenster, Etikettfoto",
        recent: "Kürzlich hinzugefügt",
        recent_hint: "In den letzten 30 Tagen zum Keller hinzugefügt",
    },
    filter_ready: "Trinkreif",
    any: "Beliebig",
    drink_now: "Jetzt trinken",
    hold: "Lagern",
    past_peak: "Über dem Höhepunkt",
    not_analyzed: "Nicht analysiert",
    filter_pairs_with: "Passt zu",
    any_food: "Beliebiges Essen",
    missing_pairings_hint: {
        one: "{count} Wein hat keine Speiseempfehlungen. Nur Vivino liefert Speiseempfehlungen — nutze „{button}“ unter der Liste.",
        other: "{count} Weine haben keine Speiseempfehlungen. Nur Vivino liefert Speiseempfehlungen — nutze „{button}“ unter der Liste.",
    },
    filter_country: "Land",
    filter_cabinet: "Regal",
    filter_min_rating: "Mindestbewertung",
    filter_max_price: "Höchstpreis",
    priced_only: "Nur Weine mit Preis.",
    filter_vintage: "Jahrgang",
    vintage_from: "Von",
    vintage_to: "Bis",
    shown_of_total: { one: "{shown} von {count} Wein angezeigt", other: "{shown} von {count} Weinen angezeigt" },
    filters_active: { one: "{count} Filter aktiv", other: "{count} Filter aktiv" },
    clear_all: "Alle zurücksetzen",
    no_match: "Keine Weine entsprechen deiner Suche",
    shown_of_total_short: { one: "{shown} von {count} Wein", other: "{shown} von {count} Weinen" },
    disposition_drink: "Trinken",
    disposition_hold: "Lagern",
    disposition_past_peak: "Über dem Höhepunkt",
    drink_by_year: "bis {year}",
    enrich_need_vivino: {
        one: "{count} ohne Speiseempfehlungen oder Beschreibung, nie mit Vivino abgeglichen",
        other: "{count} ohne Speiseempfehlungen oder Beschreibung, nie mit Vivino abgeglichen",
    },
    enrich_need_ai: {
        one: "{count} ohne Trinkfenster oder Empfehlung, nie von der KI analysiert",
        other: "{count} ohne Trinkfenster oder Empfehlung, nie von der KI analysiert",
    },
    enrich_miss_vivino: {
        one: "{count} mit Vivino abgeglichen, immer noch nichts — Vivino ergänzt mit der Zeit weitere Flaschen",
        other: "{count} mit Vivino abgeglichen, immer noch nichts — Vivino ergänzt mit der Zeit weitere Flaschen",
    },
    enrich_miss_ai: {
        one: "{count} von der KI analysiert, immer noch ohne Empfehlung",
        other: "{count} von der KI analysiert, immer noch ohne Empfehlung",
    },
    fill_from_vivino: "Aus Vivino ergänzen",
    analyze_with_ai: "Mit KI analysieren",
    retry_vivino: "Vivino erneut versuchen",
    retry_ai: "KI erneut versuchen",
    working: "Wird bearbeitet…",
    confirm_vivino_title: "Aus Vivino ergänzen?",
    confirm_vivino_retry_title: "Vivino erneut versuchen?",
    confirm_ai_title: "Mit KI analysieren?",
    confirm_ai_retry_title: "KI-Analyse erneut versuchen?",
    enrich_confirm_body: {
        one: "{count} Wein wird einzeln abgefragt. Das ist ein langsamer, begrenzter Netzwerkaufruf — rechne damit, dass es eine Weile dauert, und lass den Dialog offen, bis er fertig ist.",
        other: "{count} Weine werden einzeln abgefragt. Das ist ein langsamer, begrenzter Netzwerkaufruf — rechne damit, dass es eine Weile dauert, und lass den Dialog offen, bis er fertig ist.",
    },
    enrich_confirm_retry_note: "Diese wurden bereits geprüft und lieferten nichts. Das Prüfdatum wird in jedem Fall aktualisiert, sodass du immer siehst, wann der letzte Versuch war.",
    enrich_confirm_note_vivino: "Bei manchen kommt nichts Neues zurück — nicht jede Flasche ist im Katalog von Vivino. Diese wandern in die Zeile „erneut versuchen“ unten, statt hier zu bleiben.",
    enrich_confirm_note_ai: "Bei manchen kommt nichts Neues zurück — nicht zu jeder Flasche kann die KI etwas ableiten. Diese wandern in die Zeile „erneut versuchen“ unten, statt hier zu bleiben.",
    enrich_fills_vivino: "Ergänzt Speiseempfehlungen, Beschreibung, Bewertung und das Etikettfoto, sofern Vivino sie hat. Vorhandene Werte bleiben erhalten.",
    enrich_fills_ai: "Ergänzt Trinkempfehlung, Trinkfenster und Kritikerwertungen, sofern die KI sie ableiten kann. Vorhandene Werte bleiben erhalten.",
    start: "Starten",
    enrich_running_vivino: {
        one: "{count} Wein wird über Vivino aktualisiert…",
        other: "{count} Weine werden über Vivino aktualisiert…",
    },
    enrich_running_ai: {
        one: "{count} Wein wird über die KI aktualisiert…",
        other: "{count} Weine werden über die KI aktualisiert…",
    },
    refresh_failed: "Aktualisierung fehlgeschlagen: {error}",
    enrich_updated: { one: "{count} aktualisiert.", other: "{count} aktualisiert." },
    enrich_unchanged_vivino: {
        one: "{count} ohne Neues auf Vivino.",
        other: "{count} ohne Neues auf Vivino.",
    },
    enrich_unchanged_ai: {
        one: "{count} ohne Neues von der KI.",
        other: "{count} ohne Neues von der KI.",
    },
    enrich_unreachable: { one: "{count} nicht erreichbar.", other: "{count} nicht erreichbar." },
    enrich_try_later: "Ihr Prüfdatum wurde aktualisiert — versuch es später erneut.",
    enrich_moved_to_retry: "Ihr Prüfdatum wurde aktualisiert; sie wandern in die Zeile „erneut versuchen“.",
    history_loading: "Verlauf wird geladen...",
    history_empty: "Noch kein Entnahmeverlauf",
    history_removed: { one: "{count} Wein entnommen", other: "{count} Weine entnommen" },
    restore: "Wiederherstellen",
    clear_history: "Verlauf leeren",
    history_cleared: "Verlauf geleert",
    wine_restored: "Wein wiederhergestellt unter „Nicht zugeordnet“",
    wine_restore_failed: "Wein konnte nicht wiederhergestellt werden",
    storage_info: {
        one: "Datenbank {total} · Verlauf {history} ({share} %) · {count} Wein, {archived} archiviert",
        other: "Datenbank {total} · Verlauf {history} ({share} %) · {count} Weine, {archived} archiviert",
    },
    storage_heavy: "Home Assistant schreibt diese ganze Datei bei jeder Änderung neu — alten Verlauf zu leeren beschleunigt jede Bearbeitung.",
    size_b: "{n} B",
    size_kb: "{n} KB",
    size_mb: "{n} MB",
    racks: { one: "{count} Regal", other: "{count} Regale" },
    buy_list_items: { one: "{count} Eintrag auf der Einkaufsliste", other: "{count} Einträge auf der Einkaufsliste" },
    server_backup: "Server-Backup",
    server_backup_title: "Backup mit Zeitstempel auf dem HA-Server speichern",
    server_restore: "Server-Wiederherstellung",
    server_restore_title: "Aus einem Server-Backup wiederherstellen",
    restoring: "Wird wiederhergestellt…",
    download: "Herunterladen",
    download_title: "Vollständiges Keller-Backup als JSON herunterladen",
    upload: "Hochladen",
    upload_title: "Keller aus einer JSON-Backup-Datei wiederherstellen",
    import_csv: "CSV importieren",
    import_csv_title: "Weine aus einer CSV- oder TSV-Datei importieren — ein Cork Dork-Export, ein CellarTracker-Export oder jede Tabelle mit einer Namensspalte",
    importing: "Wird importiert…",
    export_csv: "CSV exportieren",
    export_csv_title: "Weine als CSV exportieren",
    backup_saved: "Backup gespeichert — {contents}",
    backup_failed: "Backup fehlgeschlagen: {error}",
    invalid_backup_no_wines: "Ungültige Backup-Datei: Weinliste fehlt.",
    invalid_backup_no_cabinets: "Ungültige Backup-Datei: Regalliste fehlt.",
    invalid_json: "Ungültige JSON-Datei: {error}",
    restore_failed: "Wiederherstellung fehlgeschlagen: {error}",
    restored: "{contents} wiederhergestellt!",
    restored_from: "{contents} aus {filename} wiederhergestellt",
    server_backup_failed: "Server-Backup fehlgeschlagen: {error}",
    server_backup_saved: "{contents} auf dem Server gespeichert",
    saved: "Gespeichert!",
    list_backups_failed: "Backups konnten nicht aufgelistet werden: {error}",
    keep_every: "Alle Server-Backups werden behalten.",
    keep_recent: {
        one: "{count} Server-Backup wird behalten (das neueste).",
        other: "Die {count} neuesten Server-Backups werden behalten.",
    },
    keep_save_failed: "Aufbewahrung konnte nicht gespeichert werden: {error}",
    delete_failed: "Löschen fehlgeschlagen: {error}",
    deleted_file: "{filename} gelöscht",
    server_backups_title: "Server-Backups",
    keep_last: "Aufbewahren",
    keep_all_option: "Alle (nie löschen)",
    keep_n_option: { one: "{count} Backup", other: "{count} Backups" },
    no_server_backups: "Keine Server-Backups gefunden. Erstelle eines mit „{button}“.",
    server_restore_intro: "Wähle ein Backup zum Wiederherstellen — dabei werden alle aktuellen Daten {replace}.",
    replace_word: "ersetzt",
    backups_stored: { one: "{count} gespeichert, {size} auf der Festplatte.", other: "{count} gespeichert, {size} auf der Festplatte." },
    unreadable_file: "unlesbare Datei",
    delete_backup_title: "Dieses Backup löschen",
    update_existing_title: "Vorhandene Weine aktualisieren?",
    update_existing_body: "Diese CSV sieht nach einem bearbeiteten Export aus — einige Zeilen tragen die ID eines Weins, der schon in deinem Keller ist.",
    import_matches: { one: "{count} Zeile passt zu vorhandenen Weinen", other: "{count} Zeilen passen zu vorhandenen Weinen" },
    import_new: { one: "{count} neu", other: "{count} neu" },
    update_only_columns: "Beim Aktualisieren werden nur die Spalten der Datei berücksichtigt; leere Zellen lassen den gespeicherten Wert unverändert.",
    add_all_new: "Alle als neu hinzufügen",
    update_n: { one: "{count} Wein aktualisieren", other: "{count} Weine aktualisieren" },
    restore_title: "Backup wiederherstellen?",
    restore_body: "Dabei werden alle deine aktuellen Kellerdaten durch das Backup {replace}. Dieser Vorgang kann nicht rückgängig gemacht werden.",
    backup_contains: "Backup enthält:",
    created: "Erstellt: {date}",
    restore_now: "Jetzt wiederherstellen",
};

// de translation of ../en/addWine.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var addWine$1 = {
    title: "Wein hinzufügen",
    title_buy_list: "Zur Einkaufsliste hinzufügen",
    scan: {
        looking_up_barcode: "Barcode wird gesucht...",
        cancel_scan: "Scan abbrechen",
        analyzing_label: "Etikett wird per KI analysiert...",
        front_captured: "Vorderetikett erfasst",
        back_prompt: "Auch ein Foto des Rückenetiketts hinzufügen? Dort steht oft der Jahrgang (und manchmal ein Barcode).",
        add_back_photo: "Rückseite fotografieren",
        skip_front_only: "Überspringen, nur Vorderseite",
        photograph_back: "Fotografiere jetzt das Rückenetikett",
        scan_barcode: "Barcode scannen",
        scan_barcode_desc: "Richte die Kamera auf den Barcode der Flasche",
        recognize_label: "Etikett erkennen",
        recognize_label_desc: "Mach ein Foto vom Weinetikett",
        recognize_label_needs_key: "Erfordert einen Gemini-API-Schlüssel in den Einstellungen",
        recognize_label_needs_key_title: "Gemini-API-Schlüssel in den Integrationseinstellungen hinterlegen",
        or_enter_manually: "oder manuell eingeben",
        barcode_placeholder: "Barcode eingeben...",
        look_up: "Suchen",
        or_search_by_name: "oder nach Namen suchen",
        search_placeholder: "Weinnamen suchen...",
        search: "Suchen",
        results: { one: "{count} Ergebnis — zum Auswählen tippen", other: "{count} Ergebnisse — zum Auswählen tippen" },
        skip_manual: "Überspringen → Manuelle Eingabe",
    },
    error: {
        no_match_try_photo: "Kein Treffer für diesen Barcode. Mach stattdessen ein Foto vom Etikett.",
        no_match_manual: "Kein Treffer für diesen Barcode. Du kannst die Details manuell eingeben.",
        lookup_failed_try_photo: "Barcode-Suche fehlgeschlagen. Mach stattdessen ein Foto vom Etikett.",
        lookup_failed_manual: "Barcode-Suche fehlgeschlagen. Du kannst die Details manuell eingeben.",
        no_results: "Keine Ergebnisse gefunden. Du kannst die Details manuell eingeben.",
        search_failed: "Suche fehlgeschlagen. Du kannst die Details manuell eingeben.",
        unknown_error: "Unbekannter Fehler",
        label_failed: "Etikettenerkennung fehlgeschlagen: {error}",
        label_error: "Fehler bei der Etikettenerkennung: {error}",
        bin_full: "{name} ist voll ({used}/{capacity}). Gib einen Platz frei oder erhöhe die Kapazität unter „Regale verwalten“.",
        unnamed_box_full: "Diese Kiste ist voll ({used}/{capacity}). Gib einen Platz frei oder erhöhe die Kapazität unter „Regale verwalten“.",
        unnamed_bin_full: "Dieses Fach ist voll ({used}/{capacity}). Gib einen Platz frei oder erhöhe die Kapazität unter „Regale verwalten“.",
        container_full: "{name} ist voll. Gib einen Platz frei oder erhöhe die Kapazität unter „Regale verwalten“.",
        no_free_slot: "An diesem Ziel ist kein Platz mehr frei.",
        add_buy_list_failed: "Hinzufügen zur Einkaufsliste fehlgeschlagen.",
        add_wine_failed: "Wein konnte nicht hinzugefügt werden.",
        no_position: "Wähle eine Zone oder gib Reihe und Spalte an, damit die Flasche einen auffindbaren Platz hat.",
        outside_rack: "Dieser Platz liegt außerhalb von {rack} ({rows} Reihen × {cols} Spalten).",
        storage_row: "Diese Reihe ist ein Fach oder eine Kiste, keine Rasterplätze — wähle sie oben in der Zonenliste aus.",
        slot_full: "Reihe {row}, Spalte {col} ist voll ({used}/{depth} tief).",
    },
    field: {
        name_required: "Weinname *",
        name: "Name",
        winery: "Weingut",
        vintage: "Jahrgang",
        type: "Typ",
        purchase_price: "Kaufpreis",
        current_value: "Aktueller Wert",
        region: "Region",
        country: "Land",
        purchase_date: "Kaufdatum",
        drink_by: "Trinken bis",
        drink_by_placeholder: "z. B. 2030",
        notes: "Notizen",
        my_rating: "Meine Bewertung",
        cabinet: "Regal",
        position: "Position",
    },
    buy_list: "Einkaufsliste",
    buy_list_title: "Auf die Einkaufsliste statt in den Keller",
    location: {
        title: "Lagerort wählen",
        hint: "Wähle ein Regal und eine Position für diese Flasche",
        cabinet_slots: "{rows}×{cols} Plätze",
        zone_label: "Sammelfach / Kisten-Zone",
        no_zone: "Keine — Reihe/Spalte im Raster verwenden",
        zone_full_title: "Voll — gib einen Platz frei oder erhöhe die Kapazität",
        row: "Reihe (ab 1)",
        column: "Spalte (ab 1)",
    },
    suggest: {
        title: "Vorschlag — dort, wo verwandte Weine liegen",
        full: "Voll · {used}/{capacity}",
        room: "Platz",
        free: { one: "{count} frei", other: "{count} frei" },
        alternative: "Dort ist kein Platz mehr — teile die Serie auf {target} ({free}) auf oder gib zuerst einen Platz frei.",
    },
    confirm: {
        title: "Bestätigen & hinzufügen",
        position_grid: "Reihe {row}, Spalte {col}",
        not_specified: "Nicht angegeben",
        rating_value: "{rating}/5",
        qty_label: "Flaschen",
        qty_unassigned: "Identische Flaschen, ohne Zuordnung hinzugefügt.",
        qty_destination_full: "Dieses Ziel ist voll.",
        qty_free_here: { one: "{count} Platz hier frei.", other: "{count} Plätze hier frei." },
        qty_consecutive: { one: "Die {count} Flasche belegt einen freien Platz.", other: "Die {count} Flaschen belegen aufeinanderfolgende freie Plätze." },
        add_to_buy_list: "Zur Einkaufsliste",
        add_wine: "Wein hinzufügen",
        add_bottles: { one: "{count} Flasche hinzufügen", other: "{count} Flaschen hinzufügen" },
    },
};

// de translation of ../en/detail.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var detail$1 = {
    field: {
        wine_name: "Weinname",
        winery: "Weingut",
        vintage: "Jahrgang",
        type: "Typ",
        price: "Preis",
        purchase_price: "Kaufpreis",
        current_value: "Aktueller Wert",
        region: "Region",
        country: "Land",
        alcohol: "Alkohol",
        alcohol_placeholder: "z. B. 13,5 %",
        purchase_date: "Kaufdatum",
        purchased: "Gekauft",
        drink_by: "Trinken bis",
        drink_by_placeholder: "z. B. 2030",
        barcode: "Barcode",
        notes: "Notizen",
    },
    image_alt_back: "{name} (Rückenetikett)",
    front_label: "Vorderetikett",
    back_label: "Rückenetikett",
    replace_photo: "Foto ersetzen",
    replace_back_photo: "Foto des Rückenetiketts ersetzen",
    delete_photo: "Foto löschen",
    delete_back_photo: "Foto des Rückenetiketts löschen",
    delete_photo_confirm: "Das Foto dieser Flasche löschen?",
    delete_back_photo_confirm: "Das Foto des Rückenetiketts dieser Flasche löschen?",
    tap_to_locate: "Zum Anzeigen tippen",
    disposition: {
        drink_now: "Jetzt trinken",
        hold: "Lagern",
        past_peak: "Über dem Höhepunkt",
    },
    banner: {
        drink_now: "Jetzt trinken",
        drink_now_window: "Jetzt trinken • {window}",
        hold: "Lagern",
        hold_window: "Lagern • trinken {window}",
        hold_until: "Lagern bis {date}",
        past_peak: "Über dem Höhepunkt",
        past_peak_window: "Über dem Höhepunkt • war {window}",
    },
    drink_window: "Trinkfenster: {window}",
    vivino_ratings: { one: "Vivino ({count} Bewertung)", other: "Vivino ({count} Bewertungen)" },
    my_rating: "Meine Bewertung",
    not_rated: "Nicht bewertet",
    ai_scan: "KI-Scan",
    copy: "Kopieren",
    move: "Verschieben",
    source_ai: "KI",
    source_nothing_found: "nichts gefunden · geprüft am {checked}",
    source_rechecked: "{updated} · erneut geprüft am {checked}, nichts Neues",
    tasting_notes: "Verkostungsnotizen",
    aroma: "Aroma",
    aroma_placeholder: "Beeren, Eiche, Vanille...",
    taste: "Geschmack",
    taste_placeholder: "Vollmundig, tanninreich...",
    finish: "Abgang",
    finish_placeholder: "Lang, weich...",
    overall: "Gesamteindruck",
    overall_placeholder: "Gesamteindruck...",
    no_tasting_notes: "Noch keine Verkostungsnotizen. Tippe auf Bearbeiten, um deine Eindrücke festzuhalten.",
    remove_title: "Wein entfernen",
    remove_prompt: "Warum entfernst du diese Flasche?",
    vivino_photo_title: "Vivino-Foto verfügbar",
    vivino_photo_text: "Vivino hat ein anderes Flaschenfoto gefunden. Dein aktuelles Foto behalten oder das von Vivino verwenden?",
    vivino_photo_current: "Aktuell",
    keep_my_photo: "Mein Foto behalten",
    use_vivino_photo: "Vivino-Foto verwenden",
    no_vivino_match_title: "Kein Vivino-Treffer",
    no_vivino_match_text: "Vivino hat keinen sicheren Treffer für diesen Wein gefunden. Stattdessen KI versuchen?",
    no_price_title: "Kein Preis gefunden",
    no_price_text: "Vivino hat für diesen Wein keinen Preis in der gewählten Währung. Mit KI schätzen?",
    use_ai_once: "KI einmal verwenden",
    always_use_ai: "KI immer automatisch verwenden",
};

// de translation of ../en/rack.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var rack$1 = {
    title_list: "Regale verwalten",
    title_add: "Regal hinzufügen",
    title_edit: "Regal bearbeiten",
    title_delete: "Regal löschen?",
    add_rack_button: "+ Regal hinzufügen",
    default_name: "Neues Regal",
    meta_grid: "{rows} × {cols} Raster",
    meta_grid_deep: "{rows} × {cols} Raster × {depth} tief",
    meta_storage: { one: "{count} Ablage", other: "{count} Ablagen" },
    move_up: "Nach oben",
    move_down: "Nach unten",
    delete_short: "Lösch.",
    rack_name: "Regalname",
    position_label: "Position auf der Karte",
    position_auto: "Automatisch: neben dem vorherigen Regal, wenn Platz ist",
    position_new_line: "In neuer Zeile beginnen",
    position_full_width: "Volle Breite: eine eigene Zeile",
    grid_layout: "Rasteraufbau",
    rows: "Reihen",
    columns: "Spalten",
    depth: "Tiefe",
    row_short: "R{n}",
    type_slots: "Plätze",
    type_bulk: "Sammelfach",
    type_box: "Weinkiste",
    zone_name_placeholder: "Zonenname",
    box_size: "{n}er",
    row_slots_title: "Plätze in dieser Reihe (weniger für eine gestapelte Lage)",
    row_slots: { one: "Platz", other: "Plätze" },
    row_slots_deep: { one: "Platz × {depth} tief", other: "Plätze × {depth} tief" },
    stacked_shelf: "Gestapeltes Fach",
    stacked_shelf_title: "Jede Reihe einen Platz kürzer als die darunter, mittig über deren Lücken",
    all_rows_full_width: "Alle Reihen volle Breite",
    displaced_warning: {
        one: "Dadurch hat {count} Flasche keinen Platz mehr. Sie wird nach {unassigned} verschoben — nichts wird gelöscht, und du kannst sie überall wieder einsortieren.",
        other: "Dadurch haben {count} Flaschen keinen Platz mehr. Sie werden nach {unassigned} verschoben — nichts wird gelöscht, und du kannst sie überall wieder einsortieren.",
    },
    unnamed_wine: "Unbenannter Wein",
    and_more: { one: "…und {count} weiterer", other: "…und {count} weitere" },
    delete_confirm: "Möchtest du {name} wirklich löschen?",
    quoted_name: "„{name}“",
    delete_unassigned: { one: "{count} Wein wird nicht mehr zugeordnet sein.", other: "{count} Weine werden nicht mehr zugeordnet sein." },
    deleting: "Wird gelöscht…",
    error_add: "Regal konnte nicht hinzugefügt werden.",
    error_update: "Regal konnte nicht aktualisiert werden.",
    error_delete: "Regal konnte nicht gelöscht werden.",
    error_reorder: "Regale konnten nicht neu angeordnet werden.",
};

// de translation of ../en/grid.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var grid$1 = {
    nv: "o. J.",
    depth_tooltip: "[{count}/{depth} tief]",
    empty_cell_title: "Leer - Reihe {row}, Spalte {col}",
    box_size: "{n}er",
    rack_title: "Tippen, um dieses Regal anzuzeigen und neu zu ordnen",
};

// de translation of ../en/wineList.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var wineList$1 = {
    title_capture: "Liste scannen",
    title_results: "Gescannte Liste",
    error_no_wines: "Keine Weine im Bild gefunden. Versuch es mit einem schärferen Foto.",
    error_extraction: "Auslesen fehlgeschlagen: {error}",
    value_great: "Top-Preis",
    value_fair: "Fairer Preis",
    value_typical: "Üblich",
    value_premium: "Premium",
    in_cellar: "IM KELLER",
    nv: "o. J.",
    drink_window: "Trinkfenster:",
    by_the_glass: "Glasweise:",
    size: "Größe:",
    vivino: "Vivino:",
    ratings_count: { one: "({count} Bewertung)", other: "({count} Bewertungen)" },
    add_button: "+ Hinzufügen",
    buy_button: "Kaufen",
    already_scanned: {
        one: "{count} Wein bereits gescannt. Mach ein weiteres Foto, um mehr hinzuzufügen.",
        other: "{count} Weine bereits gescannt. Mach ein weiteres Foto, um mehr hinzuzufügen.",
    },
    capture_hint: "Fotografiere eine Weinkarte oder einen Kassenbon, um Bewertungen, Punkte und Preis-Leistung zu sehen.",
    back_to_results: "Zurück zu den Ergebnissen ({count})",
    analyzing: "Liste wird analysiert...",
    analyzing_detail: "Gemini liest die Weine und bewertet sie",
    analyzing_long: "Lange Listen können bis zu 3 Minuten dauern",
    wines_found: { one: "{count} Wein gefunden", other: "{count} Weine gefunden" },
    prices_in: "Preise in {currency}",
    get_vivino_scores: "Vivino-Bewertungen abrufen",
    scan_another_page: "Weitere Seite scannen",
};

// de translation of ../en/settings.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var settings$1 = {
    title: "Vivino / KI-Einstellungen",
    ai_fallback_always: "Immer KI versuchen, wenn Vivino keinen Treffer findet",
    language: "Vivino/KI-Sprache",
    currency: "Währung",
    info_title: "🍇 Vivino vs. 🤖 KI — was jeweils geliefert wird",
    vivino_provides: "🍇 Vivino liefert:",
    vivino_photo: "Flaschenfoto",
    vivino_rating: "Community-Bewertung (★) und Anzahl der Bewertungen",
    vivino_price: "Marktpreis",
    vivino_food: "Speiseempfehlungen",
    vivino_alcohol: "Alkohol %",
    vivino_details: "Rebsorte, Region, Land, Typ (falls gefunden)",
    ai_provides: "🤖 KI liefert:",
    ai_price: "Geschätzter Preis (nur wenn Vivino keinen hat)",
    ai_description: "Verkostungsbeschreibung",
    ai_critics: "Kritikerwertungen (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",
    ai_window: "Jetzt trinken / Lagern / Über dem Höhepunkt + Trinkfenster",
    ai_details: "Rebsorte, Region, Land, Typ — nur beim Scannen eines Etikettfotos, nicht beim Aktualisieren",
    ai_note: "Die KI liefert nie ein Foto, keine Vivino-Community-Bewertung und keine Speiseempfehlungen — wenn Vivino keinen sicheren Treffer findet, ergänzt die KI, was sie kann (vor allem Preis, Beschreibung und Kritikerwertungen), aber nicht alles, was Vivino hätte.",
};

// de translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var arrange$1 = {
    title: "🧹 Ordnung",
    empty: "Nichts, was sich zu verschieben lohnt. Dein Keller ist in sich stimmig.",
    intro: "Abgeleitet aus den aktuellen Plätzen deiner Flaschen — es gibt keine Regeln einzustellen. Hake eine Umlagerung erst ab, wenn du sie wirklich gemacht hast; vorher wird nichts gespeichert.",
    section_consolidate: "Verstreut",
    section_consolidate_blurb: "Flaschen eines Weins an mehreren Stellen.",
    section_outlier: "Ausreißer",
    section_outlier_blurb: "Fächer, die fast nur eine Weinart enthalten, mit ein oder zwei Ausreißern.",
    section_buried: "Schwer erreichbar",
    section_buried_blurb: "Bald fällige Flaschen hinter solchen, die du lagern wolltest.",
    bottle: "Flasche",
    recording: "Wird gespeichert...",
    moved: { one: "Erledigt", other: "Alle {count} erledigt" },
    leave_it: "So lassen",
    noted: "Notiert",
    error_filled_up: "{label} war voll, bevor die Umlagerung gespeichert werden konnte.",
    error_record: "Umlagerung konnte nicht gespeichert werden: {error}",
    scatter_title: {
        one: "{name} — {count} Flasche an {places} Stellen",
        other: "{name} — {count} Flaschen an {places} Stellen",
    },
    scatter_title_unnamed: {
        one: "Dieser Wein — {count} Flasche an {places} Stellen",
        other: "Dieser Wein — {count} Flaschen an {places} Stellen",
    },
    scatter_detail_partial: "{target} enthält {held} davon und hat Platz für {room} weitere, nicht für alle {strays}. Zusammenlegen, was passt, halbiert trotzdem die Suche.",
    scatter_detail: "{target} enthält bereits {held} davon und hat Platz für die übrigen {room}.",
    outlier_title: "{label} ist zu {percent} % {type}",
    outlier_detail: {
        one: "Eine Flasche gehört nicht zu dieser Gruppe. Nichts besagt, dass dieses Fach nur für {type} ist — aber fast.",
        other: "{count} Flaschen gehören nicht zu dieser Gruppe. Nichts besagt, dass dieses Fach nur für {type} ist — aber fast.",
    },
    buried_title_year: "{name} ist bis {year} fällig, aber schwer erreichbar",
    buried_title: "{name} ist fällig, aber schwer erreichbar",
    buried_title_unnamed_year: "Eine Flasche ist bis {year} fällig, aber schwer erreichbar",
    buried_title_unnamed: "Eine Flasche ist fällig, aber schwer erreichbar",
    buried_detail: {
        one: "Sie liegt auf Platz {slot} von {label}, hinter einer Flasche zum Lagern. Tausche sie von Hand, wenn die Tür das nächste Mal offen ist.",
        other: "Sie liegt auf Platz {slot} von {label}, hinter {count} Flaschen zum Lagern. Tausche sie von Hand, wenn die Tür das nächste Mal offen ist.",
    },
};

// de translation of ../en/scanner.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var scanner$1 = {
    camera_needs_https: "Die Live-Kamera braucht eine sichere Verbindung. Home Assistant wird über http:// bereitgestellt, und Browser erlauben den Kamerazugriff nur über https:// (oder auf localhost).",
    camera_unsupported: "Dieser Browser bietet keinen Live-Kamerazugriff.",
    camera_denied: "Der Kamerazugriff wurde verweigert. Erlaube ihn für diese Seite in deinen Browsereinstellungen.",
    camera_not_found: "Keine Kamera auf diesem Gerät gefunden.",
    camera_busy: "Die Kamera ist belegt oder nicht verfügbar — vielleicht nutzt sie gerade eine andere App.",
    camera_failed: "Auf die Kamera konnte nicht zugegriffen werden.",
    camera_failed_named: "Auf die Kamera konnte nicht zugegriffen werden ({name}).",
    barcode_unsupported: "Barcode-Scannen wird in diesem Browser nicht unterstützt. Bitte gib den Barcode unten manuell ein.",
    barcode_enter_manually: "{reason} Gib den Barcode unten manuell ein.",
    barcode_hint: "Richte die Kamera auf den Barcode der Flasche",
    captured_label_alt: "Erfasstes Etikett",
    device_camera_hint: "Die Schaltfläche unten öffnet die Kamera deines Geräts, die in jedem Fall funktioniert.",
    take_photo_title: "Foto aufnehmen",
    label_hint: "Richte die Kamera auf das Weinetikett",
    take_a_photo: "📷 Foto aufnehmen",
    upload_from_gallery: "📁 Aus Galerie hochladen",
};

// de translation of ../en/search.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var search$1 = {
    placeholder: "Weine suchen...",
    clear: "Suche löschen",
};

// de translation of ../en/suggest.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var suggest$1 = {
    same_wine_exact: {
        one: "{count} Flasche genau dieses Weins liegt schon hier",
        other: "{count} Flaschen genau dieses Weins liegen schon hier",
    },
    same_wine_years: {
        one: "{count} Flasche dieses Weins hier ({years})",
        other: "{count} Flaschen dieses Weins hier ({years})",
    },
    same_wine: {
        one: "{count} Flasche dieses Weins liegt schon hier",
        other: "{count} Flaschen dieses Weins liegen schon hier",
    },
    same_winery: {
        one: "{count} Flasche von {winery} hier",
        other: "{count} Flaschen von {winery} hier",
    },
    same_winery_unnamed: {
        one: "{count} Flasche von diesem Weingut hier",
        other: "{count} Flaschen von diesem Weingut hier",
    },
    same_family: {
        one: "{count} Flasche {type} aus {region} hier",
        other: "{count} Flaschen {type} aus {region} hier",
    },
    same_family_one: {
        one: "{count} Flasche {family} hier",
        other: "{count} Flaschen {family} hier",
    },
};

// de translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var csv$1 = {
    error: {
        no_rows: "Die Datei braucht eine Kopfzeile und mindestens eine Zeile mit Weinen.",
        no_name_column: "Keine Spalte mit dem Weinnamen gefunden. Nenne sie „Name“, „Wine Name“ oder „Wine“.",
        all_consumed: "Jede Zeile ist als getrunken markiert oder hat keine Flaschen mehr, es gibt also nichts zu importieren.",
        no_wines: "Keine Weine in der Datei gefunden.",
    },
    import_failed: "Import fehlgeschlagen: {error}",
    skipped_consumed: {
        one: "{count} Zeile übersprungen, da bereits getrunken oder ohne verbleibende Flaschen.",
        other: "{count} Zeilen übersprungen, da bereits getrunken oder ohne verbleibende Flaschen.",
    },
    capped_rows: {
        one: "{count} Zeile enthielt mehr als {max} Flaschen; {max} wurden dafür importiert.",
        other: "{count} Zeilen enthielten mehr als {max} Flaschen; jeweils {max} wurden importiert.",
    },
    result_imported: {
        one: "{count} Wein erfolgreich importiert!",
        other: "{count} Weine erfolgreich importiert!",
    },
    result_updated: {
        one: "{count} Wein aktualisiert.",
        other: "{count} Weine aktualisiert.",
    },
    result_updated_added: {
        one: "{count} Wein aktualisiert, {added} neu hinzugefügt.",
        other: "{count} Weine aktualisiert, {added} neu hinzugefügt.",
    },
    location_skipped: {
        one: "{count} Zeile behielt ihren bisherigen Platz — der angegebene Ort war unbekannt, außerhalb des Bereichs oder bereits belegt.",
        other: "{count} Zeilen behielten ihren bisherigen Platz — der angegebene Ort war unbekannt, außerhalb des Bereichs oder bereits belegt.",
    },
};

// de translation of ../en/location.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var location$1 = {
    unassigned: "Nicht zugeordnet",
    storage: "Ablage",
    bulk_bin: "Sammelfach",
    box: "Kiste",
    slot: "Platz {n}",
    grid_cell: "R{row}S{col}",
    in_slot: "{cabinet} · {slot}",
    in_zone_slot: "{cabinet} · {zone} · Platz {n}",
    in_zone: "{cabinet} · {zone}",
};

// de: one file per area of the card, so translators and code changes
// in different areas never touch the same file.
var de = { common: common$1, card: card$1, inventory: inventory$1, addWine: addWine$1, detail: detail$1, rack: rack$1, grid: grid$1, wineList: wineList$1, settings: settings$1, arrange: arrange$1, scanner: scanner$1, search: search$1, suggest: suggest$1, csv: csv$1, location: location$1 };

// da translation of ../en/common.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var common = {
    type: {
        red: "Rødvin",
        white: "Hvidvin",
        rosé: "Rosé",
        sparkling: "Mousserende",
        dessert: "Dessertvin",
        spirit: "Spiritus",
    },
    reason: {
        drank: "Drukket",
        gifted: "Givet væk",
        sold: "Solgt",
        broken: "Knust",
        spoiled: "Fordærvet",
        other: "Andet",
        removed_on_vivino: "Fjernet på Vivino",
    },
    grape_label: "Druesort",
    grape_short: "Drue",
    style_label: "Stil",
    all: "Alle",
    save: "Gem",
    cancel: "Annuller",
    close: "Luk",
    delete: "Slet",
    edit: "Rediger",
    back: "Tilbage",
    next: "Næste",
    done: "Færdig",
    add: "Tilføj",
    remove: "Fjern",
    yes: "Ja",
    no: "Nej",
    ok: "OK",
    loading: "Indlæser…",
    saving: "Gemmer…",
    unknown: "Ukendt",
    bottles: { one: "{count} flaske", other: "{count} flasker" },
    wines: { one: "{count} vin", other: "{count} vine" },
};

// da translation of ../en/card.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var card = {
    config_cabinets_per_row: "cabinets_per_row skal være et helt tal fra 1 til 12",
    loading: "Indlæser vinkælder...",
    credit: "oprindeligt lavet af {author}",
    zone_fallback: "Zone",
    storage_fallback: "Opbevaring",
    slot: "Plads {n}",
    slot_empty: "Tom",
    nv: "NV",
    add_slot: "Tilføj plads",
    delete_slot_title: "Slet denne plads",
    depth: {
        front: "Forrest",
        second: "2.",
        third: "3.",
        fourth: "4.",
        fifth: "5.",
        sixth: "6.",
        nth: "{n}.",
    },
    header: {
        ai_batch_title: "Fuld AI-analyse af alle vine (vurdering, bedømmelser, pris, beskrivelse)",
        ai_scanning: "AI-scanner...",
        ai_batch_scan: "AI-massescanning",
        vivino_batch_title: "Opdater alle vine fra Vivino (bedømmelser, pris, beskrivelse)",
        vivino_scanning: "Vivino-scanner...",
        vivino_batch_scan: "Vivino-massescanning",
        vivino_sync_title: "Tovejssynkronisering: importer fra Vivino og send dine Cork Dork-ændringer tilbage",
        vivino_import_title: "Importer din Vivino-kælder og ønskeliste til Cork Dork (skriver aldrig til Vivino)",
        vivino_syncing: "Synkroniserer Vivino...",
        vivino_importing: "Importerer fra Vivino...",
        vivino_sync: "Vivino-synk",
        vivino_import: "Vivino-import",
        scan_list_title: "Scan et vinkort eller en kvittering for bedømmelser og værdi",
        scan_list: "Scan liste",
        inventory_title: "Gennemse hele kælderens beholdning",
        inventory: "Beholdning",
        add_wine: "Tilføj vin",
    },
    banner: {
        copying: "Kopierer \"{name}\" — tryk på tomme pladser eller bulk-/kassezoner for at placere kopier",
        moving: "Flytter \"{name}\" — tryk på en plads for at placere den",
        placing: "Placerer \"{name}\" — tryk på en plads i din kælder",
    },
    stats: {
        bottles: { one: "flaske", other: "flasker" },
        capacity: "kapacitet",
        available: "ledige",
        value: "værdi",
        tidy_ups: { one: "oprydning", other: "oprydninger" },
        tidy_ups_title: "Forslag ud fra, hvor dine flasker allerede står",
    },
    tabs: {
        all_sections: "Alle sektioner",
        unassigned: "Uplacerede ({count})",
        buy_list: "Købsliste ({count})",
        manage_racks: "Administrer reoler",
        settings: "Vivino/AI-indstillinger",
    },
    removal: {
        title: "Vivino har fjernet flasker — vælg her, hvilke der skal fjernes",
        unknown_wine: "Ukendt vin",
        choose: "vælg {count}",
        hint: "Kandidaterne er markeret med orange ring nedenfor — klik på den flaske, der faktisk er væk.",
    },
    removal_confirm: {
        title: "Fjern denne flaske?",
        position: "{position} · fjernet på Vivino, arkiveret i historikken her",
        button: "Fjern denne flaske",
    },
    position: {
        cabinet_fallback: "Skab",
        zone: "zone {zone}",
        row_slot: "række {row}, plads {slot}",
    },
    conflict: {
        title: "Synkroniseringskonflikter — begge sider er ændret; du bestemmer, hvad der er rigtigt",
        label_fallback: "Vivino-vin {id}",
        counts: "Vivino: {vivino} · her: {here}",
        hint: "Dine flasker er markeret med ring nedenfor. Ret dem om nødvendigt (åbn en flaske for at fjerne den, indsæt for at tilføje), og bekræft derefter:",
        syncing: "Synkroniserer til Vivino...",
        confirm_button: "Cork Dork har ret — sæt Vivino til {count}",
        confirm_title: "Synkroniser dette antal til Vivino?",
        confirm_body: {
            one: "Vivino sættes til {count} flaske — det antal, Cork Dork har lige nu. Justeringen vises i historikken for din Vivino-kælder og kan fortrydes der.",
            other: "Vivino sættes til {count} flasker — det antal, Cork Dork har lige nu. Justeringen vises i historikken for din Vivino-kælder og kan fortrydes der.",
        },
        confirm_yes: "Ja — opdater Vivino",
    },
    buy_list: {
        empty: "Din købsliste er tom",
        empty_hint: "Brug 🛒 Købsliste i Tilføj vin eller 🛒 Køb i listescanneren",
        move_to_cellar_title: "Flyt til kælder",
        cellar_button: "Kælder",
        remove_title: "Fjern fra købsliste",
    },
    unassigned_hint: "Disse vine er ikke placeret i nogen reol. Tryk på en vin for at se detaljer, og brug derefter Flyt for at placere den.",
    disposition: {
        drink: "Drik nu",
        hold: "Gem",
        past_peak: "Over toppen",
    },
    no_matches: "Ingen vine matcher din søgning",
    empty_title: "Din kælder er tom",
    empty_hint: "Tryk på \"Tilføj vin\" for at begynde at opbygge din samling",
    vivino_batch: {
        photos_question: "Nogle vine har allerede et billede. Hvad skal der ske med de billeder?",
        ai_fallback: "Prøv AI for vine uden et sikkert Vivino-match",
        keep_photos: "Behold mine billeder",
        replace_photos: "Erstat med Vivino-billeder",
    },
    ai_batch: {
        confirm_title: "Kør AI-massescanning?",
        confirm_body: {
            one: "Dette kører en fuld AI-analyse af {count} vin, ét API-kald pr. flaske. Det kan tage et stykke tid og bruge en betydelig del af din AI-kvote.",
            other: "Dette kører en fuld AI-analyse af alle {count} vine, ét API-kald pr. flaske. Det kan tage et stykke tid og bruge en betydelig del af din AI-kvote.",
        },
        run: { one: "Kør på {count} vin", other: "Kør på {count} vine" },
    },
    depth_panel: {
        title: "Række {row}, kol. {col}",
        deep: "{count}/{max} i dybden",
    },
    zone_panel: {
        bottles: "{count}/{capacity} flasker",
        stored: "{count}/{capacity} opbevaret",
        sort_title: "Omnummerer pladserne efter, hvornår flaskerne blev tilføjet",
        sorting: "Sorterer…",
        sort_by_date: "Sorter efter dato",
        sort_confirm_title: "Omsorter efter tilføjelsesdato?",
        sort_confirm_body: "Alle flasker i {zone} flyttes til en plads, der svarer til, hvornår de blev tilføjet. En rækkefølge, du selv har lavet, går tabt. Plads 1 er den mest tilgængelige position.",
        oldest_first: "Ældste først",
        oldest_first_title: "Plads 1 har den flaske, der har ligget længst i rummet — til et rum, du fylder på række",
        newest_first: "Nyeste først",
        newest_first_title: "Plads 1 har den flaske, du tilføjede sidst — til et rum, du stabler, hvor den nyeste ligger øverst",
        box_header: "Kasse {n} ({size}-pak)",
        box_size_option: "{size}-pak",
        add_box: "Tilføj kasse",
    },
    rack_panel: {
        bottles: "{count}/{total} flasker",
        deep: "{count} i dybden",
    },
    confirm: {
        delete_zone_slot: "Slet plads {n}?",
        delete_zone_slot_wine: "Slet plads {n}? \"{name}\" flyttes til Uplacerede.",
        delete_rack_slot: "Slet denne plads?",
        delete_rack_slot_wine: "Slet denne plads? \"{name}\" flyttes til Uplacerede.",
    },
    toast: {
        zone_full_paste: "\"{name}\" er fuld — kan ikke indsætte her.",
        zone_full_move: "\"{name}\" er fuld — kan ikke flytte hertil.",
        resize_zone_failed: "Kunne ikke ændre zonens størrelse",
        resize_rack_failed: "Kunne ikke ændre reolens størrelse",
        rack_min_size: "Reolen kan ikke blive mindre",
        slot_deleted: "Plads slettet",
        slot_deleted_unassigned: "Plads slettet, vinen er nu uplaceret",
        delete_slot_failed: "Kunne ikke slette pladsen",
        wine_reordered: "Vin flyttet i rækkefølgen",
        reorder_failed: "Kunne ikke ændre rækkefølgen",
        sorted_newest: "Nyeste flasker først",
        sorted_oldest: "Ældste flasker først",
        sort_failed: "Kunne ikke sortere",
        wine_unassigned: "Denne vin er ikke placeret",
        located_in: "I {location}",
        moved_wine: "Flyttede \"{name}\"",
        wine_moved: "Vin flyttet",
        wines_swapped: "Vine byttet om",
        move_failed: "Kunne ikke flytte vinen",
        move_undo_failed: "Flytningen mislykkedes og kunne ikke fortrydes — tjek begge pladser",
        tap_to_move: "Tryk på en plads for at flytte \"{name}\"",
        tap_to_place: "Tryk på en plads for at placere \"{name}\"",
        copied: "Kopierede \"{name}\" — tryk på tomme pladser eller bulk-/kassezoner for at indsætte",
        pasted: "Vin indsat! Tryk på flere tomme pladser, eller klik på ✕ for at stoppe.",
        paste_failed: "Kunne ikke indsætte vinen.",
        moved_to_cellar: "Flyttede \"{name}\" til kælderen",
        move_to_cellar_failed: "Kunne ikke flytte til kælderen",
        removed_from_buy_list: "Fjernet fra købslisten",
        remove_from_buy_list_failed: "Kunne ikke fjerne fra købslisten",
        dismiss_failed: "Kunne ikke afvise forslaget",
        language_failed: "Kunne ikke skifte sprog",
        currency_failed: "Kunne ikke skifte valuta",
        ai_fallback_failed: "Kunne ikke ændre indstillingen for AI-reserve",
        errors: { one: "({count} fejl)", other: "({count} fejl)" },
        ai_batch_running: "Kører fuld AI-analyse af alle vine...",
        ai_batch_failed_reason: "AI-massescanning mislykkedes: {error}",
        ai_batch_complete: "AI-massescanning færdig! {updated}/{total} opdateret",
        ai_batch_failed: "AI-masseanalyse mislykkedes.",
        vivino_batch_running: "Opdaterer alle vine fra Vivino...",
        vivino_batch_failed_reason: "Vivino-massescanning mislykkedes: {error}",
        vivino_batch_complete: "Vivino-massescanning færdig! {updated}/{total} opdateret",
        photos_updated: { one: "{count} billede opdateret", other: "{count} billeder opdateret" },
        photos_kept: { one: "{count} beholdt", other: "{count} beholdt" },
        ai_used: { one: "{count} brugte AI i stedet", other: "{count} brugte AI i stedet" },
        no_match: { one: "{count} uden noget match", other: "{count} uden noget match" },
        vivino_batch_failed: "Vivino-masseopdatering mislykkedes.",
        vivino_updated: { one: "Vivino opdateret til {count} flaske.", other: "Vivino opdateret til {count} flasker." },
        vivino_update_failed: "Kunne ikke opdatere Vivino.",
        bottle_removed_more: { one: "Flaske fjernet — {count} mere at vælge", other: "Flaske fjernet — {count} mere at vælge" },
        bottle_removed_all: "Flaske fjernet — alle Vivino-fjernelser er løst",
        remove_bottle_failed: "Kunne ikke fjerne flasken.",
        vivino_syncing: "Synkroniserer din Vivino-kælder og ønskeliste...",
        vivino_importing: "Importerer din Vivino-kælder og ønskeliste...",
        vivino_sync_failed_reason: "Vivino-synkronisering mislykkedes: {error}",
        vivino_import_failed_reason: "Vivino-import mislykkedes: {error}",
        vivino_sync_failed: "Vivino-synkronisering mislykkedes.",
        vivino_import_failed: "Vivino-import mislykkedes.",
        vivino_sync_complete: { one: "Vivino-synkronisering færdig! {count} flaske importeret", other: "Vivino-synkronisering færdig! {count} flasker importeret" },
        vivino_import_complete: { one: "Vivino-import færdig! {count} flaske importeret", other: "Vivino-import færdig! {count} flasker importeret" },
        sync_removed: { one: "· {count} flaske fjernet", other: "· {count} flasker fjernet" },
        sync_wishlist: { one: "+ {count} til købslisten", other: "+ {count} til købslisten" },
        sync_pushed: { one: "({count} sendt til Vivino)", other: "({count} sendt til Vivino)" },
        sync_removal_choices: { one: "— {count} fjernelse kræver dit valg", other: "— {count} fjernelser kræver dit valg" },
        sync_conflicts: { one: "— {count} konflikt kræver din afgørelse", other: "— {count} konflikter kræver din afgørelse" },
    },
};

// da translation of ../en/inventory.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var inventory = {
    title: "Beholdning",
    tab_inventory: "Beholdning",
    tab_history: "Historik",
    stat_bottles: { one: "{count} flaske", other: "{count} flasker" },
    stat_bottles_of: { one: "{shown} af {count} flaske", other: "{shown} af {count} flasker" },
    stat_value: "{value} anslået værdi",
    search_placeholder: "Søg i vine...",
    sort: {
        name: "Navn",
        winery: "Vingård",
        vintage: "Årgang",
        type: "Type",
        rating: "Bedømmelse",
        user_rating: "Min bedømmelse",
        price: "Pris",
        drink_by: "Drikkes senest",
        urgency: "Hast",
        purchase_date: "Købsdato",
        added_at: "Tilføjet",
        cabinet: "Skab",
    },
    sort_ascending: "Stigende",
    sort_descending: "Faldende",
    filters: "Filtre",
    more_filters: "Flere filtre",
    preset: {
        all: "Alle",
        all_hint: "Alle vine i kælderen",
        drink_this_year: "Drik i år",
        drink_this_year_hint: "Drikkes senest i {year} eller før, eller markeret \"Drik nu\" uden år. Vine over toppen er udeladt.",
        past_peak: "Over toppen",
        past_peak_hint: "Markeret \"Over toppen\" af AI-analysen",
        unrated: "Ikke bedømt",
        unrated_hint: "Du har ikke givet disse en personlig stjernebedømmelse",
        incomplete: "Manglende data",
        incomplete_hint: "Mangler mindst ét af: madparringer, beskrivelse, drikkevindue, etiketbillede",
        recent: "Nyligt tilføjet",
        recent_hint: "Tilføjet til kælderen inden for de sidste 30 dage",
    },
    filter_ready: "Klar til at drikke",
    any: "Alle",
    drink_now: "Drik nu",
    hold: "Gem",
    past_peak: "Over toppen",
    not_analyzed: "Ikke analyseret",
    filter_pairs_with: "Passer til",
    any_food: "Alt slags mad",
    missing_pairings_hint: {
        one: "{count} vin har ingen data om madparring. Kun Vivino leverer madparringer — brug “{button}” under listen.",
        other: "{count} vine har ingen data om madparring. Kun Vivino leverer madparringer — brug “{button}” under listen.",
    },
    filter_country: "Land",
    filter_cabinet: "Skab",
    filter_min_rating: "Min. bedømmelse",
    filter_max_price: "Maks. pris",
    priced_only: "Kun vine med pris.",
    filter_vintage: "Årgang",
    vintage_from: "Fra",
    vintage_to: "Til",
    shown_of_total: { one: "{shown} af {count} vin vist", other: "{shown} af {count} vine vist" },
    filters_active: { one: "{count} filter aktivt", other: "{count} filtre aktive" },
    clear_all: "Ryd alle",
    no_match: "Ingen vine matcher din søgning",
    shown_of_total_short: { one: "{shown} af {count} vin", other: "{shown} af {count} vine" },
    disposition_drink: "Drik nu",
    disposition_hold: "Gem",
    disposition_past_peak: "Over toppen",
    drink_by_year: "senest {year}",
    enrich_need_vivino: {
        one: "{count} mangler madparringer eller beskrivelse, aldrig tjekket mod Vivino",
        other: "{count} mangler madparringer eller beskrivelse, aldrig tjekket mod Vivino",
    },
    enrich_need_ai: {
        one: "{count} mangler drikkevindue eller vurdering, aldrig analyseret af AI",
        other: "{count} mangler drikkevindue eller vurdering, aldrig analyseret af AI",
    },
    enrich_miss_vivino: {
        one: "{count} tjekket mod Vivino, stadig intet — Vivino tilføjer dog flasker løbende",
        other: "{count} tjekket mod Vivino, stadig intet — Vivino tilføjer dog flasker løbende",
    },
    enrich_miss_ai: {
        one: "{count} analyseret af AI, stadig uden vurdering",
        other: "{count} analyseret af AI, stadig uden vurdering",
    },
    fill_from_vivino: "Udfyld fra Vivino",
    analyze_with_ai: "Analyser med AI",
    retry_vivino: "Prøv Vivino igen",
    retry_ai: "Prøv AI igen",
    working: "Arbejder…",
    confirm_vivino_title: "Udfyld fra Vivino?",
    confirm_vivino_retry_title: "Prøv Vivino igen?",
    confirm_ai_title: "Analyser med AI?",
    confirm_ai_retry_title: "Prøv AI-analyse igen?",
    enrich_confirm_body: {
        one: "{count} vin slås op én ad gangen. Det er et langsomt netværkskald med hastighedsbegrænsning — regn med, at det tager et stykke tid, og lad dialogen være åben, til det er færdigt.",
        other: "{count} vine slås op én ad gangen. Det er et langsomt netværkskald med hastighedsbegrænsning — regn med, at det tager et stykke tid, og lad dialogen være åben, til det er færdigt.",
    },
    enrich_confirm_retry_note: "Disse er allerede tjekket og kom tilbage tomme. Tjekdatoen opdateres under alle omstændigheder, så du altid kan se, hvornår det sidste forsøg var.",
    enrich_confirm_note_vivino: "Nogle kommer tilbage uden noget nyt — ikke alle flasker findes i Vivinos katalog. De flyttes til linjen for nyt forsøg nedenfor i stedet for at blive her.",
    enrich_confirm_note_ai: "Nogle kommer tilbage uden noget nyt — AI kan ikke udlede noget om alle flasker. De flyttes til linjen for nyt forsøg nedenfor i stedet for at blive her.",
    enrich_fills_vivino: "Udfylder madparringer, beskrivelse, bedømmelse og etiketbillede, hvor Vivino har dem. Eksisterende værdier bevares.",
    enrich_fills_ai: "Udfylder vurdering, drikkevindue og kritikerpoint, hvor AI kan udlede dem. Eksisterende værdier bevares.",
    start: "Start",
    enrich_running_vivino: {
        one: "Opdaterer {count} vin via Vivino…",
        other: "Opdaterer {count} vine via Vivino…",
    },
    enrich_running_ai: {
        one: "Opdaterer {count} vin via AI…",
        other: "Opdaterer {count} vine via AI…",
    },
    refresh_failed: "Opdatering mislykkedes: {error}",
    enrich_updated: { one: "{count} opdateret.", other: "{count} opdateret." },
    enrich_unchanged_vivino: {
        one: "{count} havde intet nyt på Vivino.",
        other: "{count} havde intet nyt på Vivino.",
    },
    enrich_unchanged_ai: {
        one: "{count} fik intet nyt fra AI.",
        other: "{count} fik intet nyt fra AI.",
    },
    enrich_unreachable: { one: "{count} kunne ikke nås.", other: "{count} kunne ikke nås." },
    enrich_try_later: "Deres tjekdato er opdateret — prøv igen senere.",
    enrich_moved_to_retry: "Deres tjekdato er opdateret; de flyttes til linjen for nyt forsøg.",
    history_loading: "Indlæser historik...",
    history_empty: "Ingen fjernede vine endnu",
    history_removed: { one: "{count} vin fjernet", other: "{count} vine fjernet" },
    restore: "Gendan",
    clear_history: "Ryd historik",
    history_cleared: "Historik ryddet",
    wine_restored: "Vin gendannet til Uplacerede",
    wine_restore_failed: "Kunne ikke gendanne vinen",
    storage_info: {
        one: "Database {total} · historik {history} ({share}%) · {count} vin, {archived} arkiveret",
        other: "Database {total} · historik {history} ({share}%) · {count} vine, {archived} arkiveret",
    },
    storage_heavy: "Home Assistant genskriver hele denne fil ved hver ændring — ryd gammel historik for at gøre hver redigering hurtigere.",
    size_b: "{n} B",
    size_kb: "{n} KB",
    size_mb: "{n} MB",
    racks: { one: "{count} reol", other: "{count} reoler" },
    buy_list_items: { one: "{count} vare på købslisten", other: "{count} varer på købslisten" },
    server_backup: "Serverbackup",
    server_backup_title: "Gem backup med tidsstempel på HA-serveren",
    server_restore: "Servergendannelse",
    server_restore_title: "Gendan fra en serverbackup",
    restoring: "Gendanner…",
    download: "Download",
    download_title: "Download fuld backup af kælderen som JSON",
    upload: "Upload",
    upload_title: "Gendan kælderen fra en JSON-backupfil",
    import_csv: "Importer CSV",
    import_csv_title: "Importer vine fra en CSV- eller TSV-fil — en Cork Dork-eksport, en CellarTracker-eksport eller et regneark med en Name-kolonne",
    importing: "Importerer…",
    export_csv: "Eksporter CSV",
    export_csv_title: "Eksporter vine som CSV",
    backup_saved: "Backup gemt — {contents}",
    backup_failed: "Backup mislykkedes: {error}",
    invalid_backup_no_wines: "Ugyldig backupfil: wines-listen mangler.",
    invalid_backup_no_cabinets: "Ugyldig backupfil: cabinets-listen mangler.",
    invalid_json: "Ugyldig JSON-fil: {error}",
    restore_failed: "Gendannelse mislykkedes: {error}",
    restored: "Gendannede {contents}!",
    restored_from: "Gendannede {contents} fra {filename}",
    server_backup_failed: "Serverbackup mislykkedes: {error}",
    server_backup_saved: "Gemte {contents} på serveren",
    saved: "Gemt!",
    list_backups_failed: "Kunne ikke vise backups: {error}",
    keep_every: "Beholder alle serverbackups.",
    keep_recent: {
        one: "Beholder {count} serverbackup — den seneste.",
        other: "Beholder de {count} seneste serverbackups.",
    },
    keep_save_failed: "Kunne ikke gemme opbevaringsindstilling: {error}",
    delete_failed: "Sletning mislykkedes: {error}",
    deleted_file: "Slettede {filename}",
    server_backups_title: "Serverbackups",
    keep_last: "Behold de seneste",
    keep_all_option: "Alle (slet aldrig)",
    keep_n_option: { one: "{count} backup", other: "{count} backups" },
    no_server_backups: "Ingen serverbackups fundet. Brug \"{button}\" for at oprette en.",
    server_restore_intro: "Vælg en backup at gendanne — dette vil {replace} alle nuværende data.",
    replace_word: "erstatte",
    backups_stored: { one: "{count} gemt, {size} på disken.", other: "{count} gemt, {size} på disken." },
    unreadable_file: "ulæselig fil",
    delete_backup_title: "Slet denne backup",
    update_existing_title: "Opdater eksisterende vine?",
    update_existing_body: "Denne CSV ligner en redigeret eksport — nogle rækker har ID'et på en vin, der allerede er i din kælder.",
    import_matches: { one: "{count} række matcher eksisterende vine", other: "{count} rækker matcher eksisterende vine" },
    import_new: { one: "{count} ny", other: "{count} nye" },
    update_only_columns: "Opdateringen ændrer kun de kolonner, der findes i filen; tomme celler lader den gemte værdi være.",
    add_all_new: "Tilføj alle som nye",
    update_n: { one: "Opdater {count} vin", other: "Opdater {count} vine" },
    restore_title: "Gendan backup?",
    restore_body: "Dette vil {replace} alle dine nuværende kælderdata med backuppen. Handlingen kan ikke fortrydes.",
    backup_contains: "Backuppen indeholder:",
    created: "Oprettet: {date}",
    restore_now: "Gendan nu",
};

// da translation of ../en/addWine.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var addWine = {
    title: "Tilføj vin",
    title_buy_list: "Tilføj til købsliste",
    scan: {
        looking_up_barcode: "Slår stregkode op...",
        cancel_scan: "Annuller scanning",
        analyzing_label: "Analyserer etiket med AI...",
        front_captured: "Forside-etiket fotograferet",
        back_prompt: "Vil du også tilføje et billede af bagetiketten? Den har ofte årgangen (og nogle gange en stregkode).",
        add_back_photo: "Tilføj bagside",
        skip_front_only: "Spring over, brug kun forside",
        photograph_back: "Fotografer nu bagetiketten",
        scan_barcode: "Scan stregkode",
        scan_barcode_desc: "Peg kameraet mod stregkoden på vinflasken",
        recognize_label: "Genkend etiket",
        recognize_label_desc: "Tag et billede af vinetiketten",
        recognize_label_needs_key: "Kræver Gemini API-nøgle i indstillingerne",
        recognize_label_needs_key_title: "Angiv Gemini API-nøgle i integrationens indstillinger",
        or_enter_manually: "eller indtast manuelt",
        barcode_placeholder: "Indtast stregkode...",
        look_up: "Slå op",
        or_search_by_name: "eller søg efter navn",
        search_placeholder: "Søg efter vinnavn...",
        search: "Søg",
        results: { one: "{count} resultat — tryk for at vælge", other: "{count} resultater — tryk for at vælge" },
        skip_manual: "Spring over → Manuel indtastning",
    },
    error: {
        no_match_try_photo: "Intet match for denne stregkode. Tag i stedet et billede af etiketten.",
        no_match_manual: "Intet match for denne stregkode. Du kan indtaste detaljerne manuelt.",
        lookup_failed_try_photo: "Opslag af stregkode mislykkedes. Tag i stedet et billede af etiketten.",
        lookup_failed_manual: "Opslag af stregkode mislykkedes. Du kan indtaste detaljerne manuelt.",
        no_results: "Ingen resultater fundet. Du kan indtaste detaljerne manuelt.",
        search_failed: "Søgningen mislykkedes. Du kan indtaste detaljerne manuelt.",
        unknown_error: "Ukendt fejl",
        label_failed: "Etiketgenkendelse mislykkedes: {error}",
        label_error: "Fejl i etiketgenkendelse: {error}",
        bin_full: "{name} er fuld ({used}/{capacity}). Frigør en plads, eller øg kapaciteten under Administrer reoler.",
        unnamed_box_full: "Denne kasse er fuld ({used}/{capacity}). Frigør en plads, eller øg kapaciteten under Administrer reoler.",
        unnamed_bin_full: "Dette rum er fuldt ({used}/{capacity}). Frigør en plads, eller øg kapaciteten under Administrer reoler.",
        container_full: "{name} er fuld. Frigør en plads, eller øg kapaciteten under Administrer reoler.",
        no_free_slot: "Der er ingen ledige pladser tilbage på den destination.",
        add_buy_list_failed: "Kunne ikke tilføje til købslisten.",
        add_wine_failed: "Kunne ikke tilføje vinen.",
        no_position: "Vælg en zone, eller angiv både række og kolonne, så flasken har en plads, den kan findes på.",
        outside_rack: "Den plads ligger uden for {rack} ({rows} rækker × {cols} kolonner).",
        storage_row: "Den række er et rum eller en kasse, ikke gitterpladser — vælg den på zonelisten ovenfor.",
        slot_full: "Række {row}, kolonne {col} er fuld ({used}/{depth} i dybden).",
    },
    field: {
        name_required: "Vinnavn *",
        name: "Navn",
        winery: "Vingård",
        vintage: "Årgang",
        type: "Type",
        purchase_price: "Købspris",
        current_value: "Nuværende værdi",
        region: "Region",
        country: "Land",
        purchase_date: "Købsdato",
        drink_by: "Drikkes senest",
        drink_by_placeholder: "f.eks. 2030",
        notes: "Noter",
        my_rating: "Min bedømmelse",
        cabinet: "Skab",
        position: "Position",
    },
    buy_list: "Købsliste",
    buy_list_title: "Gem på købslisten i stedet for i kælderen",
    location: {
        title: "Vælg placering",
        hint: "Vælg et skab og en position til denne flaske",
        cabinet_slots: "{rows}×{cols} pladser",
        zone_label: "Bulk-/kassezone",
        no_zone: "Ingen — brug gitterets række/kolonne",
        zone_full_title: "Fuld — frigør en plads eller øg kapaciteten",
        row: "Række (fra 1)",
        column: "Kolonne (fra 1)",
    },
    suggest: {
        title: "Forslag — hvor dens slægtninge står",
        full: "Fuld · {used}/{capacity}",
        room: "Plads",
        free: { one: "{count} ledig", other: "{count} ledige" },
        alternative: "Ingen plads tilbage der — del serien op i {target} ({free}), eller frigør først en plads.",
    },
    confirm: {
        title: "Bekræft og tilføj",
        position_grid: "Række {row}, kol. {col}",
        not_specified: "Ikke angivet",
        rating_value: "{rating}/5",
        qty_label: "Flasker",
        qty_unassigned: "Identiske flasker, tilføjet uplaceret.",
        qty_destination_full: "Den destination er fuld.",
        qty_free_here: { one: "{count} ledig plads her.", other: "{count} ledige pladser her." },
        qty_consecutive: { one: "{count} flaske får en ledig plads.", other: "De {count} flasker får ledige pladser i træk." },
        add_to_buy_list: "Tilføj til købsliste",
        add_wine: "Tilføj vin",
        add_bottles: { one: "Tilføj {count} flaske", other: "Tilføj {count} flasker" },
    },
};

// da translation of ../en/detail.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var detail = {
    field: {
        wine_name: "Vinnavn",
        winery: "Vingård",
        vintage: "Årgang",
        type: "Type",
        price: "Pris",
        purchase_price: "Købspris",
        current_value: "Nuværende værdi",
        region: "Region",
        country: "Land",
        alcohol: "Alkohol",
        alcohol_placeholder: "f.eks. 13,5%",
        purchase_date: "Købsdato",
        purchased: "Købt",
        drink_by: "Drikkes senest",
        drink_by_placeholder: "f.eks. 2030",
        barcode: "Stregkode",
        notes: "Noter",
    },
    image_alt_back: "{name} (bagetiket)",
    front_label: "Forside-etiket",
    back_label: "Bagetiket",
    replace_photo: "Erstat billede",
    replace_back_photo: "Erstat billede af bagetiket",
    delete_photo: "Slet billede",
    delete_back_photo: "Slet billede af bagetiket",
    delete_photo_confirm: "Slet denne flaskes billede?",
    delete_back_photo_confirm: "Slet billedet af denne flaskes bagetiket?",
    tap_to_locate: "Tryk for at finde",
    disposition: {
        drink_now: "Drik nu",
        hold: "Gem",
        past_peak: "Over toppen",
    },
    banner: {
        drink_now: "Drik nu",
        drink_now_window: "Drik nu • {window}",
        hold: "Gem",
        hold_window: "Gem • drik {window}",
        hold_until: "Gem til {date}",
        past_peak: "Over toppen",
        past_peak_window: "Over toppen • var {window}",
    },
    drink_window: "Drikkevindue: {window}",
    vivino_ratings: { one: "Vivino ({count} bedømmelse)", other: "Vivino ({count} bedømmelser)" },
    my_rating: "Min bedømmelse",
    not_rated: "Ikke bedømt",
    ai_scan: "AI-scan",
    copy: "Kopier",
    move: "Flyt",
    source_ai: "AI",
    source_nothing_found: "intet fundet · tjekket {checked}",
    source_rechecked: "{updated} · tjekket igen {checked}, intet nyt",
    tasting_notes: "Smagsnoter",
    aroma: "Aroma",
    aroma_placeholder: "Bær, eg, vanilje...",
    taste: "Smag",
    taste_placeholder: "Fyldig, tanninrig...",
    finish: "Eftersmag",
    finish_placeholder: "Lang, blød...",
    overall: "Samlet",
    overall_placeholder: "Samlet indtryk...",
    no_tasting_notes: "Ingen smagsnoter endnu. Tryk på Rediger for at tilføje dine tanker.",
    remove_title: "Fjern vin",
    remove_prompt: "Hvorfor fjerner du denne flaske?",
    vivino_photo_title: "Vivino-billede tilgængeligt",
    vivino_photo_text: "Vivino fandt et andet billede af flasken. Vil du beholde dit nuværende billede eller bruge Vivinos?",
    vivino_photo_current: "Nuværende",
    keep_my_photo: "Behold mit billede",
    use_vivino_photo: "Brug Vivinos",
    no_vivino_match_title: "Intet Vivino-match",
    no_vivino_match_text: "Vivino kunne ikke finde et sikkert match for denne vin. Vil du prøve AI i stedet?",
    no_price_title: "Ingen pris fundet",
    no_price_text: "Vivino har ingen pris for denne vin i den valgte valuta. Vil du anslå den med AI?",
    use_ai_once: "Brug AI én gang",
    always_use_ai: "Brug altid AI automatisk",
};

// da translation of ../en/rack.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var rack = {
    title_list: "Administrer reoler",
    title_add: "Tilføj reol",
    title_edit: "Rediger reol",
    title_delete: "Slet reol?",
    add_rack_button: "+ Tilføj reol",
    default_name: "Ny reol",
    meta_grid: "{rows} × {cols} gitter",
    meta_grid_deep: "{rows} × {cols} gitter × {depth} i dybden",
    meta_storage: { one: "{count} opbevaring", other: "{count} opbevaringer" },
    move_up: "Flyt op",
    move_down: "Flyt ned",
    delete_short: "Slet",
    rack_name: "Reolens navn",
    position_label: "Placering på kortet",
    position_auto: "Automatisk: ved siden af den forrige reol, når der er plads",
    position_new_line: "Start på en ny linje",
    position_full_width: "Fuld bredde: en linje for sig selv",
    grid_layout: "Gitterlayout",
    rows: "Rækker",
    columns: "Kolonner",
    depth: "Dybde",
    row_short: "R{n}",
    type_slots: "Pladser",
    type_bulk: "Bulkrum",
    type_box: "Vinkasse",
    zone_name_placeholder: "Zonenavn",
    box_size: "{n}-pak",
    row_slots_title: "Pladser i denne række (færre for et stablet lag)",
    row_slots: { one: "plads", other: "pladser" },
    row_slots_deep: { one: "plads × {depth} i dybden", other: "pladser × {depth} i dybden" },
    stacked_shelf: "Stablet hylde",
    stacked_shelf_title: "Hver række én plads kortere end rækken under, centreret over mellemrummene",
    all_rows_full_width: "Alle rækker i fuld bredde",
    displaced_warning: {
        one: "Dette efterlader {count} flaske uden plads. Den flyttes til {unassigned} — intet slettes, og du kan sætte den tilbage hvor som helst.",
        other: "Dette efterlader {count} flasker uden plads. De flyttes til {unassigned} — intet slettes, og du kan sætte dem tilbage hvor som helst.",
    },
    unnamed_wine: "Unavngivet vin",
    and_more: { one: "…og {count} mere", other: "…og {count} mere" },
    delete_confirm: "Er du sikker på, at du vil slette {name}?",
    quoted_name: "\"{name}\"",
    delete_unassigned: { one: "{count} vin bliver uplaceret.", other: "{count} vine bliver uplaceret." },
    deleting: "Sletter…",
    error_add: "Kunne ikke tilføje reol.",
    error_update: "Kunne ikke opdatere reol.",
    error_delete: "Kunne ikke slette reol.",
    error_reorder: "Kunne ikke ændre rækkefølgen af reoler.",
};

// da translation of ../en/grid.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var grid = {
    nv: "NV",
    depth_tooltip: "[{count}/{depth} i dybden]",
    empty_cell_title: "Tom - række {row}, kol. {col}",
    box_size: "{n}-pak",
    rack_title: "Tryk for at se og omsortere denne reol",
};

// da translation of ../en/wineList.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var wineList = {
    title_capture: "Scan liste",
    title_results: "Scannet liste",
    error_no_wines: "Ingen vine fundet på billedet. Prøv et skarpere billede.",
    error_extraction: "Udtrækning mislykkedes: {error}",
    value_great: "Godt køb",
    value_fair: "Fair pris",
    value_typical: "Normal",
    value_premium: "Premium",
    in_cellar: "I KÆLDEREN",
    nv: "NV",
    drink_window: "Drikkevindue:",
    by_the_glass: "Pr. glas:",
    size: "Størrelse:",
    vivino: "Vivino:",
    ratings_count: { one: "({count} bedømmelse)", other: "({count} bedømmelser)" },
    add_button: "+ Tilføj",
    buy_button: "Køb",
    already_scanned: {
        one: "{count} vin er allerede scannet. Tag et billede mere for at tilføje flere.",
        other: "{count} vine er allerede scannet. Tag et billede mere for at tilføje flere.",
    },
    capture_hint: "Tag et billede af et vinkort eller en kvittering for at se bedømmelser, point og værdi.",
    back_to_results: "Tilbage til resultater ({count})",
    analyzing: "Analyserer liste...",
    analyzing_detail: "Gemini læser vinene og giver dem point",
    analyzing_long: "Lange lister kan tage op til 3 minutter",
    wines_found: { one: "{count} vin fundet", other: "{count} vine fundet" },
    prices_in: "Priser i {currency}",
    get_vivino_scores: "Hent Vivino-point",
    scan_another_page: "Scan en side mere",
};

// da translation of ../en/settings.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var settings = {
    title: "Vivino/AI-indstillinger",
    ai_fallback_always: "Prøv altid AI, når Vivino ikke finder et match",
    language: "Sprog for Vivino/AI",
    currency: "Valuta",
    info_title: "🍇 Vivino vs. 🤖 AI — hvad hver især leverer",
    vivino_provides: "🍇 Vivino leverer:",
    vivino_photo: "Flaskebillede",
    vivino_rating: "Brugerbedømmelse (★) og antal bedømmelser",
    vivino_price: "Markedspris",
    vivino_food: "Madparringer",
    vivino_alcohol: "Alkohol %",
    vivino_details: "Druesort, region, land, type (når de findes)",
    ai_provides: "🤖 AI leverer:",
    ai_price: "Anslået pris (udfyldes kun, når Vivino ikke har en)",
    ai_description: "Smagsbeskrivelse",
    ai_critics: "Kritikerpoint (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",
    ai_window: "Drik nu / Gem / Over toppen + drikkevindue",
    ai_details: "Druesort, region, land, type — kun ved scanning af et etiketbillede, ikke ved opdatering",
    ai_note: "AI leverer aldrig et billede, en Vivino-brugerbedømmelse eller madparringer — når Vivino ikke kan finde et sikkert match, udfylder AI det, den kan (primært pris, beskrivelse og kritikerpoint), ikke alt det, Vivino ville have haft.",
};

// da translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var arrange = {
    title: "🧹 Oprydning",
    empty: "Intet værd at flytte. Din kælder er enig med sig selv.",
    intro: "Udledt af, hvor dine flasker allerede står — der er ingen regler at sætte op. Sæt flueben ved en flytning, når du faktisk har lavet den; intet registreres før da.",
    section_consolidate: "Spredte",
    section_consolidate_blurb: "Flasker af samme vin, der står flere steder.",
    section_outlier: "Skiller sig ud",
    section_outlier_blurb: "Rum med næsten kun én slags vin og en enkelt eller to, der ikke passer ind.",
    section_buried: "Svære at nå",
    section_buried_blurb: "Flasker, der snart skal drikkes, men står bag nogle, du ville gemme.",
    bottle: "Flaske",
    recording: "Registrerer...",
    moved: { one: "Jeg har flyttet den", other: "Jeg har flyttet alle {count}" },
    leave_it: "Lad det være",
    noted: "Noteret",
    error_filled_up: "{label} blev fyldt op, før flytningen kunne registreres.",
    error_record: "Kunne ikke registrere flytningen: {error}",
    scatter_title: {
        one: "{name} — {count} flaske fordelt på {places} steder",
        other: "{name} — {count} flasker fordelt på {places} steder",
    },
    scatter_title_unnamed: {
        one: "Denne vin — {count} flaske fordelt på {places} steder",
        other: "Denne vin — {count} flasker fordelt på {places} steder",
    },
    scatter_detail_partial: "{target} har {held} af dem og plads til {room} mere, ikke alle {strays}. At samle det, der kan være der, halverer stadig søgningen.",
    scatter_detail: "{target} har allerede {held} af dem og plads til de øvrige {room}.",
    outlier_title: "{label} er {percent}% {type}",
    outlier_detail: {
        one: "Én flaske hører ikke til i den gruppe. Intet siger, at rummet kun er til {type} — men det er det næsten.",
        other: "{count} flasker hører ikke til i den gruppe. Intet siger, at rummet kun er til {type} — men det er det næsten.",
    },
    buried_title_year: "{name} skal drikkes senest {year}, men er svær at nå",
    buried_title: "{name} skal drikkes snart, men er svær at nå",
    buried_title_unnamed_year: "En flaske skal drikkes senest {year}, men er svær at nå",
    buried_title_unnamed: "En flaske skal drikkes snart, men er svær at nå",
    buried_detail: {
        one: "Den står på plads {slot} i {label}, bag en flaske markeret til at gemme. Byt om på dem, næste gang du alligevel har døren åben.",
        other: "Den står på plads {slot} i {label}, bag {count} flasker markeret til at gemme. Byt om på dem, næste gang du alligevel har døren åben.",
    },
};

// da translation of ../en/scanner.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var scanner = {
    camera_needs_https: "Live-kameraet kræver en sikker forbindelse. Home Assistant serveres over http://, og browsere tillader kun kameraadgang over https:// (eller på localhost).",
    camera_unsupported: "Denne browser understøtter ikke live-kameraadgang.",
    camera_denied: "Kameraadgang blev afvist. Tillad den for dette websted i browserens indstillinger.",
    camera_not_found: "Der blev ikke fundet noget kamera på denne enhed.",
    camera_busy: "Kameraet er optaget eller utilgængeligt — en anden app bruger det muligvis.",
    camera_failed: "Kunne ikke få adgang til kameraet.",
    camera_failed_named: "Kunne ikke få adgang til kameraet ({name}).",
    barcode_unsupported: "Stregkodescanning understøttes ikke i denne browser. Indtast stregkoden manuelt nedenfor.",
    barcode_enter_manually: "{reason} Indtast stregkoden manuelt nedenfor.",
    barcode_hint: "Peg kameraet mod stregkoden på flasken",
    captured_label_alt: "Fotograferet etiket",
    device_camera_hint: "Knappen nedenfor åbner din enheds eget kamera, som virker under alle omstændigheder.",
    take_photo_title: "Tag billede",
    label_hint: "Peg kameraet mod vinetiketten",
    take_a_photo: "📷 Tag et billede",
    upload_from_gallery: "📁 Upload fra galleri",
};

// da translation of ../en/search.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var search = {
    placeholder: "Søg i vine...",
    clear: "Ryd søgning",
};

// da translation of ../en/suggest.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var suggest = {
    same_wine_exact: {
        one: "{count} flaske af præcis denne vin står her allerede",
        other: "{count} flasker af præcis denne vin står her allerede",
    },
    same_wine_years: {
        one: "{count} flaske af denne vin her ({years})",
        other: "{count} flasker af denne vin her ({years})",
    },
    same_wine: {
        one: "{count} flaske af denne vin står her allerede",
        other: "{count} flasker af denne vin står her allerede",
    },
    same_winery: {
        one: "{count} flaske fra {winery} her",
        other: "{count} flasker fra {winery} her",
    },
    same_winery_unnamed: {
        one: "{count} flaske fra denne vingård her",
        other: "{count} flasker fra denne vingård her",
    },
    same_family: {
        one: "{count} flaske {type} fra {region} her",
        other: "{count} flasker {type} fra {region} her",
    },
    same_family_one: {
        one: "{count} flaske {family} her",
        other: "{count} flasker {family} her",
    },
};

// da translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var csv = {
    error: {
        no_rows: "Filen skal have en overskriftsrække og mindst én række med vine.",
        no_name_column: "Ingen kolonne med vinnavn fundet. Kald den \"Name\", \"Wine Name\" eller \"Wine\".",
        all_consumed: "Alle rækker er markeret som drukket eller har ingen flasker tilbage, så der er intet at importere.",
        no_wines: "Ingen vine fundet i filen.",
    },
    import_failed: "Import mislykkedes: {error}",
    skipped_consumed: {
        one: "{count} række sprunget over, fordi den allerede er drukket eller ikke har flere flasker.",
        other: "{count} rækker sprunget over, fordi de allerede er drukket eller ikke har flere flasker.",
    },
    capped_rows: {
        one: "{count} række angav mere end {max} flasker; der blev importeret {max} for den.",
        other: "{count} rækker angav mere end {max} flasker; der blev importeret {max} for hver.",
    },
    result_imported: {
        one: "{count} vin importeret!",
        other: "{count} vine importeret!",
    },
    result_updated: {
        one: "{count} vin opdateret.",
        other: "{count} vine opdateret.",
    },
    result_updated_added: {
        one: "{count} vin opdateret, {added} nye tilføjet.",
        other: "{count} vine opdateret, {added} nye tilføjet.",
    },
    location_skipped: {
        one: "{count} række beholdt sin tidligere plads — den angivne placering var ukendt, uden for området eller allerede optaget.",
        other: "{count} rækker beholdt deres tidligere plads — den angivne placering var ukendt, uden for området eller allerede optaget.",
    },
};

// da translation of ../en/location.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
var location = {
    unassigned: "Uplaceret",
    storage: "Opbevaring",
    bulk_bin: "Bulkrum",
    box: "Kasse",
    slot: "Plads {n}",
    grid_cell: "R{row}K{col}",
    in_slot: "{cabinet} · {slot}",
    in_zone_slot: "{cabinet} · {zone} · Plads {n}",
    in_zone: "{cabinet} · {zone}",
};

// da: one file per area of the card, so translators and code changes
// in different areas never touch the same file.
var da = { common, card, inventory, addWine, detail, rack, grid, wineList, settings, arrange, scanner, search, suggest, csv, location };

// Card translations (#11).
//
// Every user-visible string in the card goes through t() / tn() with a key
// such as "inventory.export_csv". English lives in i18n/en/<namespace>.ts and
// is the reference: every key used in the code must exist there. Other
// languages live in i18n/<lang>/<namespace>.ts with the same keys; a key a
// translation lacks falls back to English, so a partial translation is fine.
//
// The language follows the Home Assistant user's own UI language (Profile ->
// Language), or the card's `language:` option when set.
//
// Run `npm run check:i18n` after changing strings: it fails on a key used in
// the code but missing from English, and on a translation whose {placeholders}
// differ from the English text.
//
// Adding a language: copy i18n/en/ to i18n/<code>/, translate the values
// (never the keys or {placeholders}), and add it to LOCALES below.
const LOCALES = { en, nl, fr, de, da };
let current = "en";
/** The base language code we have a dictionary for ("nl-BE" -> "nl"), else "en". */
function resolveLanguage(lang) {
    const base = String(lang || "en").toLowerCase().split(/[-_]/)[0];
    return base in LOCALES ? base : "en";
}
function setLanguage(lang) {
    current = resolveLanguage(lang);
}
function getLanguage() {
    return current;
}
function lookup(dict, key) {
    let node = dict;
    for (const part of key.split(".")) {
        if (node === undefined || typeof node === "string")
            return undefined;
        node = node[part];
    }
    return typeof node === "string" ? node : undefined;
}
function interpolate(text, params) {
    if (!params)
        return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => name in params ? String(params[name]) : match);
}
/**
 * The translated string for `key`, with {name} placeholders filled from
 * `params`. Falls back to English when the current language lacks the key.
 * A key missing from English too is a bug (check:i18n catches it before a
 * release); it is logged and the key itself shown rather than breaking the
 * whole card.
 */
function t(key, params) {
    const text = lookup(LOCALES[current], key) ?? lookup(LOCALES.en, key);
    if (text === undefined) {
        console.error(`Cork Dork: missing translation key "${key}"`);
        return key;
    }
    return interpolate(text, params);
}
/**
 * Plural-aware t(): looks up `${key}.${category}`, where category is the
 * current language's plural form for `count` ("one", "other", and in some
 * languages "few", "many"...), falling back to `${key}.other`. `count` is
 * also available to the text as {count}.
 */
function tn(key, count, params) {
    const category = new Intl.PluralRules(current).select(count);
    const p = { count, ...params };
    const own = lookup(LOCALES[current], `${key}.${category}`) ?? lookup(LOCALES[current], `${key}.other`);
    if (own !== undefined)
        return interpolate(own, p);
    const enCategory = new Intl.PluralRules("en").select(count);
    return t(lookup(LOCALES.en, `${key}.${enCategory}`) !== undefined ? `${key}.${enCategory}` : `${key}.other`, p);
}

const BOX_SIZES = [1, 3, 6, 12, 24];
const REMOVAL_REASON_IDS = ["drank", "gifted", "sold", "broken", "spoiled", "other"];
// Removal reasons with their label in the current language.
function removalReasons() {
    return REMOVAL_REASON_IDS.map((id) => ({ id, label: t(`common.reason.${id}`) }));
}
function removalReasonLabel(reason) {
    return reason ? t(`common.reason.${reason}`) : "";
}
const WINE_TYPE_COLORS = {
    red: "#722F37",
    white: "#F5E6CA",
    rosé: "#E8A0BF",
    sparkling: "#D4E09B",
    dessert: "#DAA520",
    spirit: "#B5651D",
};
// The types in the order the card offers them.
const WINE_TYPES = ["red", "white", "rosé", "sparkling", "dessert", "spirit"];
// A type's label in the current language (the raw value for an unknown type).
function wineTypeLabel(type) {
    return type && WINE_TYPES.includes(type) ? t(`common.type.${type}`) : type || "";
}
// What the grape_variety field means for a bottle of this type.
function grapeFieldLabel(type) {
    return type === "spirit" ? t("common.style_label") : t("common.grape_label");
}
// Slots in grid row `row`: `cols`, unless `row_cols` shortens it (never more
// than `cols`). Mirrors WineCellarStorage.row_width on the backend.
function rowWidth(cabinet, row) {
    const w = cabinet.row_cols?.[row];
    return w === null || w === undefined ? cabinet.cols : Math.max(0, Math.min(w, cabinet.cols));
}
// Every physical (row, col) grid slot in a cabinet, in display order,
// skipping rows configured as bulk/box storage zones.
function getRackSlots(cabinet) {
    const storageRowSet = new Set((cabinet.storage_rows || []).map((sr) => sr.row));
    const slots = [];
    for (let r = 0; r < cabinet.rows; r++) {
        if (storageRowSet.has(r))
            continue;
        for (let c = 0; c < rowWidth(cabinet, r); c++)
            slots.push({ row: r, col: c });
    }
    return slots;
}
// A precise, human-readable location for a wine: cabinet name, plus the
// zone name and slot number when it's in a bulk bin or wine box, or the
// rack's linear slot number when it's in a grid cell.
function getWineLocation(wine, cabinets) {
    const cabinet = wine.cabinet_id ? cabinets.find((c) => c.id === wine.cabinet_id) || null : null;
    if (!cabinet)
        return { text: t("location.unassigned"), cabinet: null, zone: "", storageRow: null };
    if (wine.row !== null && wine.col !== null) {
        const slotIdx = getRackSlots(cabinet).findIndex((s) => s.row === wine.row && s.col === wine.col);
        const slotLabel = slotIdx >= 0
            ? t("location.slot", { n: slotIdx + 1 })
            : t("location.grid_cell", { row: wine.row + 1, col: wine.col + 1 });
        return { text: t("location.in_slot", { cabinet: cabinet.name, slot: slotLabel }), cabinet, zone: "", storageRow: null };
    }
    if (wine.zone && wine.zone !== "bottom") {
        const rowIdx = parseInt(wine.zone.replace("storage-", ""), 10);
        const storageRow = (cabinet.storage_rows || []).find((sr) => sr.row === rowIdx) || null;
        const zoneName = storageRow?.name || t("location.storage");
        return { text: t("location.in_zone_slot", { cabinet: cabinet.name, zone: zoneName, n: (wine.depth || 0) + 1 }), cabinet, zone: wine.zone, storageRow };
    }
    if (wine.zone === "bottom") {
        return { text: t("location.in_zone", { cabinet: cabinet.name, zone: cabinet.bottom_zone_name || t("location.storage") }), cabinet, zone: "bottom", storageRow: null };
    }
    return { text: cabinet.name, cabinet, zone: "", storageRow: null };
}

// Shared search / filter / sort helpers.
//
// The card and the inventory dialog used to carry two separate, silently
// diverging search implementations (6 fields vs 11). Everything text-search
// related now lives here so a field only ever has to be added once.
// Accent-insensitive lowercase: "Côtes" and "cotes", "Rosé" and "rose" must
// match. Home Assistant users type without accents far more often than with.
function normalizeText(value) {
    if (value === null || value === undefined)
        return "";
    return String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}
// Free-text search terms that map onto a disposition code rather than onto
// any stored text.
const DISPOSITION_TERMS = {
    drink: "D",
    "drink now": "D",
    hold: "H",
    past: "P",
    peak: "P",
    "past peak": "P",
    "past-peak": "P",
};
// Rebuilding the haystack for every wine on every keystroke is wasteful once
// a cellar gets large; wine objects are replaced wholesale on each reload, so
// a WeakMap keyed on the object stays correct without any invalidation.
const haystackCache = new WeakMap();
function buildHaystack(wine, extra) {
    const tn = wine.tasting_notes;
    const parts = [
        wine.name,
        wine.winery,
        wine.region,
        wine.country,
        wine.grape_variety,
        wine.type,
        wine.vintage,
        wine.notes,
        wine.description,
        wine.food_pairings,
        wine.alcohol,
        wine.barcode,
        wine.drink_by,
        wine.drink_window,
        wine.purchase_date,
        tn?.aroma,
        tn?.taste,
        tn?.finish,
        tn?.overall,
        extra,
    ];
    return parts.map(normalizeText).filter(Boolean).join("\n");
}
function haystackFor(wine, extra) {
    const cached = haystackCache.get(wine);
    if (cached && cached.extra === extra)
        return cached.text;
    const text = buildHaystack(wine, extra);
    haystackCache.set(wine, { extra, text });
    return text;
}
// The cabinet name is searchable too ("kitchen" finds everything stored
// there), which means it has to be resolved before matching.
function cabinetNameFor(wine, cabinets) {
    if (!wine.cabinet_id)
        return "";
    return cabinets.find((c) => c.id === wine.cabinet_id)?.name || "";
}
// Every whitespace-separated token must match somewhere, so "bordeaux 2015"
// finally works — the old single-blob `includes` could never match a query
// spanning two different fields.
function matchesQuery(wine, query, cabinets = []) {
    const normalized = normalizeText(query).trim();
    if (!normalized)
        return true;
    const fullCode = DISPOSITION_TERMS[normalized];
    if (fullCode && wine.disposition === fullCode)
        return true;
    const haystack = haystackFor(wine, normalizeText(cabinetNameFor(wine, cabinets)));
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return tokens.every((token) => {
        if (haystack.includes(token))
            return true;
        const code = DISPOSITION_TERMS[token];
        return !!code && wine.disposition === code;
    });
}
// ── Drink-by ───────────────────────────────────────────────────────────
// `drink_by` is a free-text year ("2028", "drink by 2030") and `drink_window`
// a range ("2025-2028"); both come from the AI, so parse defensively and fall
// back to the end of the window when no explicit year was stored.
function drinkByYear(wine) {
    const explicit = String(wine.drink_by || "").match(/\d{4}/);
    if (explicit)
        return parseInt(explicit[0], 10);
    const windowYears = String(wine.drink_window || "").match(/\d{4}/g);
    if (windowYears && windowYears.length) {
        return parseInt(windowYears[windowYears.length - 1], 10);
    }
    return null;
}
// Wines with no drink-by data sort to the bottom in *both* directions —
// otherwise an ascending sort buries the urgent bottles under every wine
// that was never analyzed.
function compareNullable(a, b, dir, cmp) {
    if (a === null && b === null)
        return 0;
    if (a === null)
        return 1;
    if (b === null)
        return -1;
    return dir * cmp(a, b);
}
// ── Facets ─────────────────────────────────────────────────────────────
// Comma-separated fields (grape varieties, food pairings) are exploded into
// individual values so the filter menus only ever offer what the cellar
// actually contains.
function splitMulti(value) {
    return (value || "")
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);
}
function collectFacet(wines, pick) {
    const seen = new Map();
    for (const wine of wines) {
        for (const value of pick(wine)) {
            const key = normalizeText(value);
            if (key && !seen.has(key))
                seen.set(key, value);
        }
    }
    return [...seen.values()].sort((a, b) => a.localeCompare(b));
}

// A bin's real capacity: for a box row the sum of its boxes, otherwise the
// row's own capacity.
function zoneCapacity(sr) {
    return sr.type === "box"
        ? (sr.boxes || []).reduce((sum, b) => sum + b, 0) || sr.capacity || 0
        : sr.capacity || 0;
}
function storageRowFor(cabinet, zone) {
    if (!cabinet || !zone || zone === "bottom")
        return undefined;
    return (cabinet.storage_rows || []).find((sr) => `storage-${sr.row}` === zone);
}
function containerKey(c) {
    return `${c.cabinetId}|${c.zone}|${c.row ?? ""}|${c.col ?? ""}`;
}
function sameContainer(a, b) {
    return containerKey(a) === containerKey(b);
}
// The container a bottle currently sits in, or null when it is unassigned.
function containerOf(wine) {
    if (!wine.cabinet_id)
        return null;
    if (wine.zone === "bottom") {
        return { cabinetId: wine.cabinet_id, kind: "bottom", zone: "bottom", row: null, col: null };
    }
    if (wine.zone) {
        return { cabinetId: wine.cabinet_id, kind: "zone", zone: wine.zone, row: null, col: null };
    }
    if (wine.row !== null && wine.col !== null) {
        return { cabinetId: wine.cabinet_id, kind: "slot", zone: "", row: wine.row, col: wine.col };
    }
    return null;
}
function winesInContainer(c, wines) {
    return wines.filter((w) => {
        const wc = containerOf(w);
        return wc !== null && sameContainer(wc, c);
    });
}
function containerCapacity(c, cabinet) {
    if (!cabinet)
        return 0;
    if (c.kind === "bottom")
        return 0; // unlimited
    if (c.kind === "zone") {
        const sr = storageRowFor(cabinet, c.zone);
        return sr ? zoneCapacity(sr) : 0;
    }
    return cabinet.depth || 1;
}
function containerUsage(c, cabinet, wines) {
    const capacity = containerCapacity(c, cabinet);
    const occupied = new Set(winesInContainer(c, wines).map((w) => w.depth || 0));
    // First free slot rather than "one past the last": a bottle removed from the
    // middle leaves a gap that should be reused, not skipped over.
    let nextDepth = 0;
    while (occupied.has(nextDepth))
        nextDepth++;
    const unlimited = capacity <= 0;
    return {
        used: occupied.size,
        capacity,
        nextDepth,
        free: unlimited ? Infinity : Math.max(0, capacity - occupied.size),
        full: !unlimited && (occupied.size >= capacity || nextDepth >= capacity),
    };
}
// Human-readable name for the container itself — no slot number, since a
// container holds several bottles.
function containerLabel(c, cabinets) {
    const cabinet = cabinets.find((cab) => cab.id === c.cabinetId);
    if (!cabinet)
        return t("location.unassigned");
    if (c.kind === "bottom") {
        return t("location.in_zone", {
            cabinet: cabinet.name,
            zone: cabinet.bottom_zone_name || t("location.storage"),
        });
    }
    if (c.kind === "zone") {
        const sr = storageRowFor(cabinet, c.zone);
        const zone = sr?.name || (sr?.type === "box" ? t("location.box") : t("location.bulk_bin"));
        return t("location.in_zone", { cabinet: cabinet.name, zone });
    }
    const idx = getRackSlots(cabinet).findIndex((s) => s.row === c.row && s.col === c.col);
    const slot = idx >= 0
        ? t("location.slot", { n: idx + 1 })
        : t("location.grid_cell", { row: (c.row ?? 0) + 1, col: (c.col ?? 0) + 1 });
    return t("location.in_slot", { cabinet: cabinet.name, slot });
}
// Every container in a cabinet, in the order the grid draws them: bins and
// boxes first, then the bottom zone, then the grid slots in reading order.
function containersOf(cabinet) {
    const out = [];
    for (const sr of cabinet.storage_rows || []) {
        out.push({ cabinetId: cabinet.id, kind: "zone", zone: `storage-${sr.row}`, row: null, col: null });
    }
    if (cabinet.has_bottom_zone) {
        out.push({ cabinetId: cabinet.id, kind: "bottom", zone: "bottom", row: null, col: null });
    }
    for (const s of getRackSlots(cabinet)) {
        out.push({ cabinetId: cabinet.id, kind: "slot", zone: "", row: s.row, col: s.col });
    }
    return out;
}
// The wine-shaped patch that puts a bottle into `c`, at its first free depth.
// Returns null when the container has no room left.
function placementIn(c, cabinet, wines) {
    const usage = containerUsage(c, cabinet, wines);
    if (usage.full)
        return null;
    return {
        cabinet_id: c.cabinetId,
        zone: c.zone,
        row: c.row,
        col: c.col,
        depth: usage.nextDepth,
    };
}
// Where each of `count` identical bottles would land, given a chosen
// destination. Returns fewer entries than asked when the destination runs out
// of room, so the caller can clamp rather than silently dropping bottles.
function planSlots(target, cabinets, wines, count) {
    const cabinet = cabinets.find((c) => c.id === target.cabinet_id);
    const unplaced = { row: null, col: null, zone: "", depth: 0 };
    // No rack chosen: the bottles go in unassigned, where nothing can clash.
    if (!cabinet)
        return Array.from({ length: count }, () => ({ ...unplaced }));
    const out = [];
    const placed = [];
    const known = () => [...wines, ...placed];
    const fill = (c) => {
        while (out.length < count) {
            const usage = containerUsage(c, cabinet, known());
            if (usage.full)
                break;
            out.push({ row: c.row, col: c.col, zone: c.zone, depth: usage.nextDepth });
            // Feed each placement back in so the next bottle sees the slot as taken.
            placed.push({
                cabinet_id: c.cabinetId,
                zone: c.zone,
                row: c.row,
                col: c.col,
                depth: usage.nextDepth,
            });
        }
    };
    if (target.zone) {
        const c = {
            cabinetId: cabinet.id,
            kind: target.zone === "bottom" ? "bottom" : "zone",
            zone: target.zone,
            row: null,
            col: null,
        };
        // An unlimited container would never stop filling; cap it at the request.
        if (c.kind === "zone" && !storageRowFor(cabinet, target.zone))
            return out;
        fill(c);
        return out;
    }
    // Grid: fill the chosen slot's depths first, then carry on through the
    // rack's remaining slots in reading order — a six-pack should not stop at
    // the first slot just because it only holds one bottle.
    const slots = getRackSlots(cabinet);
    const startIdx = Math.max(0, slots.findIndex((x) => x.row === target.row && x.col === target.col));
    const ordered = [...slots.slice(startIdx), ...slots.slice(0, startIdx)];
    for (const slot of ordered) {
        fill({ cabinetId: cabinet.id, kind: "slot", zone: "", row: slot.row, col: slot.col });
        if (out.length >= count)
            break;
    }
    return out;
}
// Free space at a chosen destination; Infinity when there is no limit.
function freeAt(target, cabinets, wines) {
    const cabinet = cabinets.find((c) => c.id === target.cabinet_id);
    if (!cabinet)
        return Infinity;
    if (target.zone) {
        const c = {
            cabinetId: cabinet.id,
            kind: target.zone === "bottom" ? "bottom" : "zone",
            zone: target.zone,
            row: null,
            col: null,
        };
        if (c.kind === "zone" && !storageRowFor(cabinet, target.zone))
            return 0;
        return containerUsage(c, cabinet, wines).free;
    }
    // No zone: everything still free across the cabinet's grid slots.
    const total = getRackSlots(cabinet).length * (cabinet.depth || 1);
    const used = wines.filter((w) => w.cabinet_id === cabinet.id && w.row !== null && w.col !== null).length;
    return Math.max(0, total - used);
}

const TIER_ORDER = ["same-wine", "same-winery", "same-family"];
const key = (value) => normalizeText(value).trim();
// Names are free text and a good half of them carry the vintage ("Sassicaia
// 2019") or a bottling note ("Margaux 2018 (Case #2)"). Comparing them raw
// would make "same wine, any vintage" almost never fire, which is the one
// tier the user actually cares about.
function cuveeKey(value) {
    return key(value)
        .replace(/\((?:[^()]*)\)/g, " ")
        .replace(/\b(?:19|20)\d{2}\b/g, " ")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}
function tierOf(draft, wine) {
    const dName = cuveeKey(draft.name);
    const dWinery = key(draft.winery);
    const wName = cuveeKey(wine.name);
    const wWinery = key(wine.winery);
    // Same wine, any vintage: the cuvée is what identifies it, not the year.
    // With no winery recorded on either side the name has to carry it alone.
    if (dName && dName === wName && (!dWinery || !wWinery || dWinery === wWinery))
        return "same-wine";
    if (dWinery && dWinery === wWinery)
        return "same-winery";
    const dRegion = key(draft.region);
    if (dRegion && dRegion === key(wine.region) && draft.type && draft.type === wine.type) {
        return "same-family";
    }
    return null;
}
function vintageList(wines) {
    const years = Array.from(new Set(wines.map((w) => w.vintage).filter((v) => typeof v === "number"))).sort((a, b) => a - b);
    return years.join(", ");
}
function reasonFor(tier, draft, matches) {
    const n = matches.length;
    if (tier === "same-wine") {
        const years = vintageList(matches);
        const sameYear = matches.every((w) => w.vintage === draft.vintage);
        if (sameYear)
            return tn("suggest.same_wine_exact", n);
        return years ? tn("suggest.same_wine_years", n, { years }) : tn("suggest.same_wine", n);
    }
    if (tier === "same-winery") {
        const winery = matches[0]?.winery || draft.winery || "";
        return winery
            ? tn("suggest.same_winery", n, { winery })
            : tn("suggest.same_winery_unnamed", n);
    }
    const first = matches[0];
    const region = first?.region || draft.region || "";
    const type = first ? wineTypeLabel(first.type) : "";
    if (region && type)
        return tn("suggest.same_family", n, { region, type });
    return tn("suggest.same_family_one", n, { family: region || type });
}
// The best place to send the bottle instead, when the natural destination is
// full: somewhere in the same cabinet with room, preferring a container that
// already holds relatives, then simply the nearest one with space.
function alternativeFor(full, cabinet, wines, matchIds) {
    const all = containersOf(cabinet);
    const fullIdx = all.findIndex((c) => sameContainer(c, full));
    const scored = all
        .map((c, idx) => ({ c, idx, usage: containerUsage(c, cabinet, wines) }))
        .filter((x) => !sameContainer(x.c, full) && !x.usage.full)
        .map((x) => ({
        ...x,
        relatives: wines.filter((w) => {
            const wc = containerOf(w);
            return wc !== null && sameContainer(wc, x.c) && matchIds.has(w.id);
        }).length,
    }));
    if (!scored.length)
        return null;
    scored.sort((a, b) => b.relatives - a.relatives ||
        Math.abs(a.idx - fullIdx) - Math.abs(b.idx - fullIdx) ||
        b.usage.free - a.usage.free);
    const best = scored[0];
    return {
        container: best.c,
        label: containerLabel(best.c, [cabinet]),
        free: best.usage.free,
    };
}
// Ranked destinations for a bottle about to be added. Empty when the cellar
// holds nothing related — better to say nothing than to invent a reason.
function suggestDestinations(draft, wines, cabinets, limit = 3) {
    const byContainer = new Map();
    for (const wine of wines) {
        const container = containerOf(wine);
        if (!container)
            continue;
        // Never point at a bin the rack layout no longer knows about: bottles can
        // outlive a deleted storage row, but sending a new one there would be
        // sending it nowhere.
        const cabinet = cabinets.find((c) => c.id === container.cabinetId);
        if (!cabinet)
            continue;
        if (container.kind === "zone" && !storageRowFor(cabinet, container.zone))
            continue;
        if (container.kind === "bottom" && !cabinet.has_bottom_zone)
            continue;
        const tier = tierOf(draft, wine);
        if (!tier)
            continue;
        const k = `${containerKey(container)}::${tier}`;
        const entry = byContainer.get(k);
        if (entry)
            entry.matches.push(wine);
        else
            byContainer.set(k, { container, tier, matches: [wine] });
    }
    // A container reached through several tiers is only worth listing once, at
    // its most specific tier.
    const bestPerContainer = new Map();
    for (const entry of byContainer.values()) {
        const k = containerKey(entry.container);
        const current = bestPerContainer.get(k);
        if (!current || TIER_ORDER.indexOf(entry.tier) < TIER_ORDER.indexOf(current.tier)) {
            bestPerContainer.set(k, entry);
        }
    }
    const ranked = Array.from(bestPerContainer.values()).sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier) || b.matches.length - a.matches.length);
    return ranked.slice(0, limit).map((entry) => {
        const cabinet = cabinets.find((c) => c.id === entry.container.cabinetId);
        const usage = containerUsage(entry.container, cabinet, wines);
        const matchIds = new Set(entry.matches.map((w) => w.id));
        return {
            container: entry.container,
            label: containerLabel(entry.container, cabinets),
            usage,
            tier: entry.tier,
            reason: reasonFor(entry.tier, draft, entry.matches),
            matches: entry.matches,
            alternative: usage.full && cabinet ? alternativeFor(entry.container, cabinet, wines, matchIds) : null,
        };
    });
}

const MIN_GROUP_BOTTLES = 3;
const MIN_CONTAINER_BOTTLES = 4;
const DOMINANCE = 0.75;
const MAX_INTRUDERS = 2;
const groupKey = (w) => `${cuveeKey(w.name)}|${normalizeText(w.winery).trim()}`.replace(/^\||\|$/g, "");
// A bottle whose window is closing: explicitly marked drink/past, or carrying a
// drink-by year that has arrived.
function isDrinkSoon(wine) {
    const code = (wine.disposition || "").toUpperCase();
    if (code === "D" || code === "P")
        return true;
    const year = drinkByYear(wine);
    return year !== null && year <= new Date().getFullYear();
}
function isKeeper(wine) {
    return (wine.disposition || "").toUpperCase() === "H" && !isDrinkSoon(wine);
}
// Containers that actually exist in the current rack layout. Bottles can
// outlive a deleted storage row, but proposing a move into one would be
// proposing a move into nothing.
function liveContainers(cabinets) {
    const out = new Map();
    for (const cabinet of cabinets) {
        for (const container of containersOf(cabinet)) {
            out.set(containerKey(container), { container, cabinet });
        }
    }
    return out;
}
function placedWines(wines, live) {
    return wines
        .map((wine) => ({ wine, container: containerOf(wine) }))
        .filter((x) => x.container !== null && live.has(containerKey(x.container)));
}
function dominantType(bottles) {
    const counts = new Map();
    for (const w of bottles)
        counts.set(w.type, (counts.get(w.type) || 0) + 1);
    let best = null;
    let bestCount = 0;
    for (const [type, count] of counts) {
        if (count > bestCount) {
            best = type;
            bestCount = count;
        }
    }
    if (best === null)
        return null;
    return { type: best, share: bestCount / bottles.length };
}
// Bottles of one wine scattered across several places. The fix is real work,
// so only worth raising for a series big enough to be worth gathering.
function findScatter(placed, live, cabinets, wines) {
    const groups = new Map();
    for (const entry of placed) {
        const k = groupKey(entry.wine);
        if (!k)
            continue;
        const list = groups.get(k);
        if (list)
            list.push(entry);
        else
            groups.set(k, [entry]);
    }
    const out = [];
    for (const [key, entries] of groups) {
        if (entries.length < MIN_GROUP_BOTTLES)
            continue;
        const byContainer = new Map();
        for (const e of entries) {
            const ck = containerKey(e.container);
            const list = byContainer.get(ck);
            if (list)
                list.push(e);
            else
                byContainer.set(ck, [e]);
        }
        if (byContainer.size < 2)
            continue;
        // Gather towards wherever most of the series already sits, preferring the
        // one that can actually take the rest.
        const candidates = [...byContainer.entries()]
            .map(([ck, held]) => {
            const entry = live.get(ck);
            const strays = entries.length - held.length;
            const usage = containerUsage(entry.container, entry.cabinet, wines);
            return { ck, held, strays, free: usage.free, container: entry.container };
        })
            .sort((a, b) => (b.free >= b.strays ? 1 : 0) - (a.free >= a.strays ? 1 : 0) || b.held.length - a.held.length || b.free - a.free);
        const target = candidates[0];
        if (!target || target.free < 1)
            continue;
        const strays = entries.filter((e) => containerKey(e.container) !== target.ck);
        const movable = strays.slice(0, Number.isFinite(target.free) ? target.free : strays.length);
        if (!movable.length)
            continue;
        const targetLabel = containerLabel(target.container, cabinets);
        const name = entries[0].wine.name || entries[0].wine.winery || "";
        const partial = movable.length < strays.length;
        out.push({
            id: `consolidate:${key}`,
            kind: "consolidate",
            title: name
                ? tn("arrange.scatter_title", entries.length, { name, places: byContainer.size })
                : tn("arrange.scatter_title_unnamed", entries.length, { places: byContainer.size }),
            detail: partial
                ? t("arrange.scatter_detail_partial", {
                    target: targetLabel,
                    held: target.held.length,
                    room: movable.length,
                    strays: strays.length,
                })
                : t("arrange.scatter_detail", {
                    target: targetLabel,
                    held: target.held.length,
                    room: movable.length,
                }),
            wines: entries.map((e) => e.wine),
            moves: movable.map((e) => ({
                wine: e.wine,
                from: e.container,
                to: target.container,
                fromLabel: containerLabel(e.container, cabinets),
                toLabel: targetLabel,
            })),
        });
    }
    return out;
}
// A bin that is overwhelmingly one kind of wine, with a couple of bottles that
// are not. The bin's purpose was never declared, but at this concentration it
// plainly has one.
function findOutliers(placed, live, cabinets, wines) {
    const byContainer = new Map();
    for (const e of placed) {
        const ck = containerKey(e.container);
        const list = byContainer.get(ck);
        if (list)
            list.push(e.wine);
        else
            byContainer.set(ck, [e.wine]);
    }
    // Where each type feels at home, for suggesting somewhere better.
    const homes = new Map();
    for (const [ck, bottles] of byContainer) {
        const dom = dominantType(bottles);
        if (!dom || dom.share < DOMINANCE)
            continue;
        const entry = live.get(ck);
        const list = homes.get(dom.type) || [];
        list.push({ ...entry, count: bottles.filter((w) => w.type === dom.type).length });
        homes.set(dom.type, list);
    }
    const out = [];
    for (const [ck, bottles] of byContainer) {
        if (bottles.length < MIN_CONTAINER_BOTTLES)
            continue;
        const dom = dominantType(bottles);
        if (!dom || dom.share < DOMINANCE)
            continue;
        const intruders = bottles.filter((w) => w.type !== dom.type);
        if (!intruders.length || intruders.length > MAX_INTRUDERS)
            continue;
        const here = live.get(ck);
        const moves = [];
        for (const wine of intruders) {
            const better = (homes.get(wine.type) || [])
                .filter((h) => containerKey(h.container) !== ck)
                .map((h) => ({ ...h, free: containerUsage(h.container, h.cabinet, wines).free }))
                .filter((h) => h.free > 0)
                .sort((a, b) => b.count - a.count || b.free - a.free)[0];
            if (!better)
                continue;
            moves.push({
                wine,
                from: here.container,
                to: better.container,
                fromLabel: containerLabel(here.container, cabinets),
                toLabel: containerLabel(better.container, cabinets),
            });
        }
        if (!moves.length)
            continue;
        const label = containerLabel(here.container, cabinets);
        const typeName = wineTypeLabel(dom.type);
        out.push({
            id: `outlier:${ck}:${dom.type}`,
            kind: "outlier",
            title: t("arrange.outlier_title", {
                label,
                percent: Math.round(dom.share * 100),
                type: typeName,
            }),
            detail: tn("arrange.outlier_detail", intruders.length, { type: typeName }),
            wines: intruders,
            moves,
        });
    }
    return out;
}
// A bottle whose drinking window is closing, stuck behind or under bottles
// meant to be kept. No move is proposed: freeing it means two bottles trading
// places, and writing that as one-way moves would misdescribe the rack.
function findBuried(placed, cabinets) {
    const byContainer = new Map();
    for (const e of placed) {
        const ck = containerKey(e.container);
        const list = byContainer.get(ck);
        if (list)
            list.push(e);
        else
            byContainer.set(ck, [e]);
    }
    const out = [];
    for (const entries of byContainer.values()) {
        if (entries.length < 2)
            continue;
        for (const e of entries) {
            if (!isDrinkSoon(e.wine))
                continue;
            const depth = e.wine.depth || 0;
            const inFront = entries.filter((o) => (o.wine.depth || 0) < depth && isKeeper(o.wine));
            if (!inFront.length)
                continue;
            const label = containerLabel(e.container, cabinets);
            const year = drinkByYear(e.wine);
            const name = e.wine.name || "";
            let title;
            if (name) {
                title = year
                    ? t("arrange.buried_title_year", { name, year })
                    : t("arrange.buried_title", { name });
            }
            else {
                title = year
                    ? t("arrange.buried_title_unnamed_year", { year })
                    : t("arrange.buried_title_unnamed");
            }
            out.push({
                id: `buried:${e.wine.id}`,
                kind: "buried",
                title,
                detail: tn("arrange.buried_detail", inFront.length, { slot: depth + 1, label }),
                wines: [e.wine, ...inFront.map((o) => o.wine)],
                moves: [],
            });
        }
    }
    return out;
}
const KIND_ORDER = ["consolidate", "outlier", "buried"];
// Everything the cellar's own arrangement disagrees about, minus what the user
// has waved off for good.
function analyzeArrangement(wines, cabinets, dismissed = []) {
    const live = liveContainers(cabinets);
    const placed = placedWines(wines, live);
    const hidden = new Set(dismissed);
    return [
        ...findScatter(placed, live, cabinets, wines),
        ...findOutliers(placed, live, cabinets, wines),
        ...findBuried(placed, cabinets),
    ]
        .filter((f) => !hidden.has(f.id))
        .sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
}

// A function rather than a constant: the language can change after load.
function sections() {
    return [
        {
            kind: "consolidate",
            title: t("arrange.section_consolidate"),
            blurb: t("arrange.section_consolidate_blurb"),
        },
        {
            kind: "outlier",
            title: t("arrange.section_outlier"),
            blurb: t("arrange.section_outlier_blurb"),
        },
        {
            kind: "buried",
            title: t("arrange.section_buried"),
            blurb: t("arrange.section_buried_blurb"),
        },
    ];
}
// The arrangement report. Deliberately a place you visit rarely — after
// scanning a cellar in, mostly — and leave empty once the moves are done.
//
// Every move is applied only when the user says it happened. The database
// follows the bottles, never the other way around: renumbering a rack the
// moment a suggestion is generated would make every later "where is it"
// a lie.
let ArrangementDialog = class ArrangementDialog extends i {
    constructor() {
        super(...arguments);
        this.open = false;
        this.wines = [];
        this.cabinets = [];
        this.dismissed = [];
        this._busy = "";
        this._error = "";
    }
    get _findings() {
        return analyzeArrangement(this.wines, this.cabinets, this.dismissed);
    }
    // Apply every move in a finding, then tell the card to reload. Moves are
    // sequential on purpose: each one consumes a slot the next one might have
    // been aiming at.
    async _applyMoves(finding) {
        this._busy = finding.id;
        this._error = "";
        try {
            let known = [...this.wines];
            for (const move of finding.moves) {
                const cabinet = this.cabinets.find((c) => c.id === move.to.cabinetId);
                // Re-derive the landing slot per move rather than trusting the depth
                // the analysis saw: earlier moves in this same batch have taken slots
                // since, and the cellar may have changed under us.
                const patch = placementIn(move.to, cabinet, known.filter((w) => w.id !== move.wine.id));
                if (!patch) {
                    this._error = t("arrange.error_filled_up", { label: move.toLabel });
                    break;
                }
                await this.hass.callWS({
                    type: "wine_cellar/move_wine",
                    wine_id: move.wine.id,
                    cabinet_id: patch.cabinet_id,
                    row: patch.row ?? undefined,
                    col: patch.col ?? undefined,
                    zone: patch.zone,
                    depth: patch.depth,
                });
                known = known.map((w) => (w.id === move.wine.id ? { ...w, ...patch } : w));
            }
            this.dispatchEvent(new CustomEvent("moves-applied", { bubbles: true, composed: true }));
        }
        catch (err) {
            this._error = t("arrange.error_record", { error: err?.message || err });
        }
        finally {
            this._busy = "";
        }
    }
    _dismiss(finding) {
        this.dispatchEvent(new CustomEvent("dismiss-finding", {
            detail: { id: finding.id },
            bubbles: true,
            composed: true,
        }));
    }
    _renderMove(move) {
        return b `
      <div class="arr-move">
        <span>${move.wine.name || t("arrange.bottle")}${move.wine.vintage ? ` ${move.wine.vintage}` : ""}</span>
        <span class="arr-move-where">${move.fromLabel}</span>
        <span class="arr-move-arrow">→</span>
        <span class="arr-move-where">${move.toLabel}</span>
      </div>
    `;
    }
    _renderFinding(finding) {
        const busy = this._busy === finding.id;
        return b `
      <div class="arr-finding">
        <div class="arr-title">${finding.title}</div>
        <div class="arr-detail">${finding.detail}</div>
        ${finding.moves.length
            ? b `<div class="arr-moves">${finding.moves.map((m) => this._renderMove(m))}</div>`
            : A}
        <div class="arr-actions">
          ${finding.moves.length
            ? b `
                <button class="btn btn-primary" ?disabled=${busy} @click=${() => this._applyMoves(finding)}>
                  ${busy ? t("arrange.recording") : tn("arrange.moved", finding.moves.length)}
                </button>
              `
            : A}
          <button class="btn btn-outline" ?disabled=${busy} @click=${() => this._dismiss(finding)}>
            ${finding.moves.length ? t("arrange.leave_it") : t("arrange.noted")}
          </button>
        </div>
      </div>
    `;
    }
    render() {
        if (!this.open)
            return A;
        const findings = this._findings;
        return b `
      <div class="dialog-overlay" @click=${() => this.dispatchEvent(new CustomEvent("close"))}>
        <div class="dialog" style="max-width:620px" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">${t("arrange.title")}</div>

          <div class="dialog-body">
            ${findings.length === 0
            ? b `
                  <div class="arr-empty">${t("arrange.empty")}</div>
                `
            : b `
                  <div class="arr-intro">${t("arrange.intro")}</div>
                  ${sections().map((section) => {
                const inSection = findings.filter((f) => f.kind === section.kind);
                if (!inSection.length)
                    return A;
                return b `
                      <div class="arr-section">
                        <div class="arr-section-title">${section.title}</div>
                        <div class="arr-section-blurb">${section.blurb}</div>
                        ${inSection.map((f) => this._renderFinding(f))}
                      </div>
                    `;
            })}
                `}
            ${this._error ? b `<div class="arr-error">${this._error}</div>` : A}
          </div>

          <div class="dialog-footer">
            <button class="btn btn-outline" @click=${() => this.dispatchEvent(new CustomEvent("close"))}>
              ${t("common.close")}
            </button>
          </div>
        </div>
      </div>
    `;
    }
};
ArrangementDialog.styles = [
    sharedStyles,
    i$3 `
      .arr-intro {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-bottom: 14px;
      }

      .arr-section {
        margin-bottom: 18px;
      }

      .arr-section-title {
        font-weight: 600;
        font-size: 0.9em;
        margin-bottom: 2px;
      }

      .arr-section-blurb {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-bottom: 8px;
      }

      .arr-finding {
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 8px;
      }

      .arr-title {
        font-weight: 600;
        font-size: 0.88em;
      }

      .arr-detail {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 3px;
      }

      .arr-moves {
        margin-top: 8px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .arr-move {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.78em;
        flex-wrap: wrap;
      }

      .arr-move-where {
        color: var(--wc-text-secondary);
      }

      .arr-move-arrow {
        opacity: 0.6;
      }

      .arr-actions {
        margin-top: 10px;
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .arr-empty {
        text-align: center;
        padding: 28px 12px;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      .arr-error {
        color: #c62828;
        font-size: 0.8em;
        margin-top: 8px;
      }
    `,
];
__decorate([
    n({ type: Boolean })
], ArrangementDialog.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], ArrangementDialog.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], ArrangementDialog.prototype, "wines", void 0);
__decorate([
    n({ attribute: false })
], ArrangementDialog.prototype, "cabinets", void 0);
__decorate([
    n({ attribute: false })
], ArrangementDialog.prototype, "dismissed", void 0);
__decorate([
    r()
], ArrangementDialog.prototype, "_busy", void 0);
__decorate([
    r()
], ArrangementDialog.prototype, "_error", void 0);
ArrangementDialog = __decorate([
    t$1("arrangement-dialog")
], ArrangementDialog);

let CabinetGrid = class CabinetGrid extends i {
    constructor() {
        super(...arguments);
        this.wines = [];
        // Set briefly by "locate" so the bottle is marked on the rack drawing too,
        // not just in the side panel's slot list.
        this.highlightWineId = null;
        // Candidates for a pending Vivino removal: every listed bottle gets an
        // orange ring so the user can see which ones may be the removed bottle.
        this.removalHighlightIds = [];
        this._dragOverCell = null;
        // --- Long press (mobile move) ---
        this._longPressTimer = null;
    }
    _getWinesAt(row, col) {
        return this.wines.filter((w) => w.cabinet_id === this.cabinet.id && w.row === row && w.col === col);
    }
    _getStorageRowSet() {
        const rows = this.cabinet.storage_rows;
        return new Set((rows || []).map((sr) => sr.row));
    }
    _getStorageRowConfig(row) {
        const rows = this.cabinet.storage_rows;
        return (rows || []).find((s) => s.row === row);
    }
    _getStorageRowName(row) {
        return this._getStorageRowConfig(row)?.name || t("location.storage");
    }
    _getBottomZoneWines() {
        return this.wines.filter((w) => w.cabinet_id === this.cabinet.id && w.zone === "bottom");
    }
    _getStorageRowWines(row) {
        return this.wines
            .filter((w) => w.cabinet_id === this.cabinet.id && w.zone === `storage-${row}`)
            .sort((a, b) => (a.depth || 0) - (b.depth || 0));
    }
    _onCellClick(row, col, wine, wineCount = 0, cabinetDepth = 1, wines = []) {
        this.dispatchEvent(new CustomEvent("cell-click", {
            detail: {
                cabinet: this.cabinet,
                row,
                col,
                wine,
                wines,
                wineCount,
                cabinetDepth,
            },
            bubbles: true,
            composed: true,
        }));
    }
    _onZoneClick(wine, zone = "bottom") {
        this.dispatchEvent(new CustomEvent("zone-click", {
            detail: {
                cabinet: this.cabinet,
                zone,
                wine,
            },
            bubbles: true,
            composed: true,
        }));
    }
    _onZoneContainerClick(zone, storageRow) {
        this.dispatchEvent(new CustomEvent("zone-container-click", {
            detail: {
                cabinet: this.cabinet,
                zone,
                storageRow,
            },
            bubbles: true,
            composed: true,
        }));
    }
    _brightenColor(hex) {
        // Make wine type colors brighter for the ring border
        const brightMap = {
            "#722F37": "#c44d58", // red → brighter red
            "#F5E6CA": "#fff8e8", // white → bright cream
            "#E8A0BF": "#f5c0d8", // rosé → brighter pink
            "#D4E09B": "#e8f0b8", // sparkling → brighter green
            "#DAA520": "#f0c040", // dessert → brighter gold
            "#B5651D": "#d98a3a", // spirit → brighter amber
        };
        return brightMap[hex] || hex;
    }
    _onTouchStart(wine) {
        this._longPressTimer = window.setTimeout(() => {
            this._longPressTimer = null;
            this.dispatchEvent(new CustomEvent("wine-longpress", {
                detail: { wine, cabinet: this.cabinet },
                bubbles: true,
                composed: true,
            }));
        }, 500);
    }
    _onTouchEnd() {
        if (this._longPressTimer !== null) {
            clearTimeout(this._longPressTimer);
            this._longPressTimer = null;
        }
    }
    _onTouchMove() {
        if (this._longPressTimer !== null) {
            clearTimeout(this._longPressTimer);
            this._longPressTimer = null;
        }
    }
    // --- Drag and drop ---
    _onDragStart(e, wine, row, col, zone) {
        if (!e.dataTransfer)
            return;
        e.dataTransfer.setData("text/plain", JSON.stringify({
            wineId: wine.id,
            cabinetId: this.cabinet.id,
            row: row ?? null,
            col: col ?? null,
            zone: zone || "",
        }));
        e.dataTransfer.effectAllowed = "move";
        e.currentTarget.classList.add("drag-source");
    }
    _onDragEnd(e) {
        e.currentTarget.classList.remove("drag-source");
        this._dragOverCell = null;
    }
    _onDragOver(e, key) {
        e.preventDefault();
        if (e.dataTransfer)
            e.dataTransfer.dropEffect = "move";
        this._dragOverCell = key;
    }
    _onDragLeave(_e) {
        this._dragOverCell = null;
    }
    _onDrop(e, targetRow, targetCol, targetZone, targetWine) {
        e.preventDefault();
        this._dragOverCell = null;
        if (!e.dataTransfer)
            return;
        try {
            const source = JSON.parse(e.dataTransfer.getData("text/plain"));
            // Bulk-zone reordering: figure out which bottle the drop landed
            // nearest to (and which half of it), so dropping anywhere in the zone
            // reorders sensibly instead of only working when the cursor lands
            // exactly on a chip — small chips are hard to hit precisely.
            let effectiveTargetWine = targetWine;
            let insertBefore = true;
            if (effectiveTargetWine) {
                const rect = e.currentTarget.getBoundingClientRect();
                insertBefore = e.clientX < rect.left + rect.width / 2;
            }
            else if (targetZone) {
                const container = e.currentTarget;
                const chips = Array.from(container.querySelectorAll(".zone-bottle"));
                let nearest = null;
                let nearestDist = Infinity;
                for (const chip of chips) {
                    if (chip.dataset.wineId === source.wineId)
                        continue;
                    const rect = chip.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const dist = Math.abs(e.clientX - cx);
                    if (dist < nearestDist) {
                        nearestDist = dist;
                        nearest = chip;
                    }
                }
                if (nearest) {
                    const rect = nearest.getBoundingClientRect();
                    insertBefore = e.clientX < rect.left + rect.width / 2;
                    effectiveTargetWine = this.wines.find((w) => w.id === nearest.dataset.wineId);
                }
            }
            this.dispatchEvent(new CustomEvent("wine-drop", {
                detail: {
                    wineId: source.wineId,
                    sourceCabinetId: source.cabinetId,
                    sourceRow: source.row,
                    sourceCol: source.col,
                    sourceZone: source.zone,
                    targetCabinetId: this.cabinet.id,
                    targetRow: targetRow ?? null,
                    targetCol: targetCol ?? null,
                    targetZone: targetZone || "",
                    // When dropping on/near another bottle within the same bulk
                    // zone, carry its id + which side the drop landed on, so the
                    // card can insert relative to it instead of treating it as a
                    // same-zone no-op.
                    targetWineId: effectiveTargetWine?.id ?? null,
                    targetDepth: effectiveTargetWine ? (effectiveTargetWine.depth ?? 0) : null,
                    insertBefore,
                },
                bubbles: true,
                composed: true,
            }));
        }
        catch { /* ignore bad data */ }
    }
    _renderStorageZone(row) {
        const sr = this._getStorageRowConfig(row);
        const zoneName = sr?.name || t("location.storage");
        const zoneType = sr?.type || "bulk";
        const capacity = sr?.capacity || 20;
        const zoneId = `storage-${row}`;
        const wines = this._getStorageRowWines(row);
        const zoneKey = `zone-${zoneId}`;
        const isDragOver = this._dragOverCell === zoneKey;
        if (zoneType === "box") {
            return this._renderBoxZone(zoneId, zoneKey, zoneName, capacity, wines, isDragOver, sr);
        }
        // Default: bulk
        return this._renderBulkZone(zoneId, zoneKey, zoneName, capacity, wines, isDragOver, sr);
    }
    _renderBulkZone(zoneId, zoneKey, name, capacity, wines, isDragOver, sr) {
        return b `
      <div class="bottom-zone ${isDragOver ? "drag-over" : ""}"
        @click=${() => sr ? this._onZoneContainerClick(zoneId, sr) : this._onZoneClick(undefined, zoneId)}
        @dragover=${(e) => this._onDragOver(e, zoneKey)}
        @dragleave=${(e) => this._onDragLeave(e)}
        @drop=${(e) => this._onDrop(e, undefined, undefined, zoneId)}>
        <div class="bottom-zone-label">◇ ${name} <span class="zone-count">${wines.length}/${capacity}</span></div>
        ${wines.map((wine) => {
            const disp = wine.disposition || "";
            const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
            const bottleKey = `${zoneKey}-${wine.id}`;
            return b `
            <div
              class="zone-bottle ${this._dragOverCell === bottleKey ? "drag-over" : ""} ${wine.id === this.highlightWineId ? "locate-highlight" : ""} ${this.removalHighlightIds.includes(wine.id) ? "removal-highlight" : ""}"
              style="background: ${WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red}"
              data-wine-id="${wine.id}"
              draggable="true"
              @click=${(e) => {
                e.stopPropagation();
                this._onZoneClick(wine, zoneId);
            }}
              @dragstart=${(e) => { e.stopPropagation(); this._onDragStart(e, wine, undefined, undefined, zoneId); }}
              @dragend=${(e) => this._onDragEnd(e)}
              @dragover=${(e) => { e.stopPropagation(); this._onDragOver(e, bottleKey); }}
              @dragleave=${(e) => { e.stopPropagation(); this._onDragLeave(e); }}
              @drop=${(e) => { e.stopPropagation(); this._onDrop(e, undefined, undefined, zoneId, wine); }}
              @touchstart=${(e) => { e.stopPropagation(); this._onTouchStart(wine); }}
              @touchend=${() => this._onTouchEnd()}
              @touchmove=${() => this._onTouchMove()}
              title="${wine.name} (${wine.vintage || t("grid.nv")})"
            >
              ${wine.vintage ? wine.vintage.toString().slice(-2) : t("grid.nv")}
              ${dispClass ? b `<span class="disposition ${dispClass}">${disp}</span>` : A}
            </div>
          `;
        })}
      </div>
    `;
    }
    _renderBoxZone(zoneId, zoneKey, name, capacity, wines, isDragOver, sr) {
        const boxes = sr.boxes || [capacity];
        let offset = 0;
        const boxSegments = boxes.map((boxSize) => {
            const start = offset;
            offset += boxSize;
            const boxWines = wines.filter((w) => {
                const d = w.depth || 0;
                return d >= start && d < start + boxSize;
            });
            return {
                size: boxSize,
                start,
                wineCount: boxWines.length,
                hasHighlight: !!this.highlightWineId && boxWines.some((w) => w.id === this.highlightWineId),
                hasRemoval: this.removalHighlightIds.length > 0 &&
                    boxWines.some((w) => this.removalHighlightIds.includes(w.id)),
            };
        });
        return b `
      <div class="bottom-zone zone-box-row ${isDragOver ? "drag-over" : ""}"
        @click=${() => this._onZoneContainerClick(zoneId, sr)}
        @dragover=${(e) => this._onDragOver(e, zoneKey)}
        @dragleave=${(e) => this._onDragLeave(e)}
        @drop=${(e) => this._onDrop(e, undefined, undefined, zoneId)}>
        <div class="bottom-zone-label">📦 ${name} <span class="zone-count">${wines.length}/${capacity}</span></div>
        <div class="zone-box-grid">
          ${boxSegments.map((seg) => b `
            <div class="zone-box-item ${seg.wineCount > 0 ? "has-wine" : ""} ${seg.hasHighlight ? "locate-highlight" : ""} ${seg.hasRemoval ? "removal-highlight" : ""}">
              <div class="zone-box-shape">
                <div class="box-lid"></div>
                <div class="box-body"><span class="box-count">${seg.wineCount}/${seg.size}</span></div>
              </div>
              <div class="zone-box-size">${t("grid.box_size", { n: seg.size })}</div>
            </div>
          `)}
        </div>
      </div>
    `;
    }
    _renderGridRow(row, width) {
        const cabinetDepth = this.cabinet.depth || 1;
        // A shorter (stacked) row is centred, so each of its bottles sits in
        // the gap between two bottles of the row below.
        return b `
      <div class="row ${width < this.cabinet.cols ? "short" : ""}">
        ${Array.from({ length: width }, (_, col) => {
            const wines = this._getWinesAt(row, col);
            const wineCount = wines.length;
            const frontWine = wines.length > 0
                ? wines.sort((a, b) => (a.depth || 0) - (b.depth || 0))[0]
                : undefined;
            const bgColor = frontWine
                ? WINE_TYPE_COLORS[frontWine.type] || WINE_TYPE_COLORS.red
                : "transparent";
            const disp = frontWine?.disposition || "";
            const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
            const ratingDisplay = frontWine?.rating ? frontWine.rating.toFixed(1) : "";
            const ringColor = frontWine ? this._brightenColor(bgColor) : "";
            const cellKey = `${row}-${col}`;
            const isDragOver = this._dragOverCell === cellKey;
            const isHighlighted = !!this.highlightWineId && wines.some((w) => w.id === this.highlightWineId);
            const isRemovalCandidate = this.removalHighlightIds.length > 0 &&
                wines.some((w) => this.removalHighlightIds.includes(w.id));
            return b `
            <div
              class="cell ${frontWine ? "filled" : "empty"} ${isDragOver ? "drag-over" : ""} ${isHighlighted ? "locate-highlight" : ""} ${isRemovalCandidate ? "removal-highlight" : ""}"
              style=${frontWine ? `background: ${bgColor}; --bottle-type-color: ${ringColor}` : ""}
              draggable=${frontWine ? "true" : "false"}
              @click=${() => this._onCellClick(row, col, frontWine, wineCount, cabinetDepth, wines)}
              @touchstart=${frontWine ? () => this._onTouchStart(frontWine) : A}
              @touchend=${frontWine ? () => this._onTouchEnd() : A}
              @touchmove=${frontWine ? () => this._onTouchMove() : A}
              @dragstart=${frontWine ? (e) => this._onDragStart(e, frontWine, row, col) : A}
              @dragend=${frontWine ? (e) => this._onDragEnd(e) : A}
              @dragover=${(e) => this._onDragOver(e, cellKey)}
              @dragleave=${(e) => this._onDragLeave(e)}
              @drop=${(e) => this._onDrop(e, row, col)}
              title=${frontWine
                ? `${frontWine.name} (${frontWine.vintage || t("grid.nv")})${frontWine.rating ? ` ★${frontWine.rating}` : ""}${wineCount > 1 ? ` ${t("grid.depth_tooltip", { count: wineCount, depth: cabinetDepth })}` : ""}`
                : t("grid.empty_cell_title", { row: row + 1, col: col + 1 })}
            >
              ${frontWine
                ? b `
                    ${frontWine.image_url ? b `<img class="wine-thumb" src="${frontWine.image_url}" alt="" />` : A}
                    <span class="bottle-label">${frontWine.vintage || t("grid.nv")}</span>
                    ${dispClass ? b `<span class="disposition ${dispClass}">${disp}</span>` : A}
                    ${ratingDisplay ? b `<span class="rating-badge">★${ratingDisplay}</span>` : A}
                    ${wineCount > 1 ? b `<span class="depth-badge">${wineCount}</span>` : A}
                    ${cabinetDepth >= 2
                    ? b `
                          <span class="depth-dots">
                            ${Array.from({ length: cabinetDepth }, (_, d) => {
                        const wineAtDepth = wines.find((w) => (w.depth || 0) === d);
                        const dotColor = wineAtDepth
                            ? WINE_TYPE_COLORS[wineAtDepth.type] || WINE_TYPE_COLORS.red
                            : "";
                        return b `<span
                                class="depth-dot ${wineAtDepth ? "" : "empty"}"
                                style=${wineAtDepth ? `background: ${dotColor}` : ""}
                              ></span>`;
                    })}
                          </span>
                        `
                    : A}
                  `
                : cabinetDepth >= 2 && wineCount === 0
                    ? b `
                      <span class="depth-dots">
                        ${Array.from({ length: cabinetDepth }, () => b `<span class="depth-dot empty"></span>`)}
                      </span>
                    `
                    : A}
            </div>
          `;
        })}
      </div>
    `;
    }
    _renderCell(row, col) {
        const cabinetDepth = this.cabinet.depth || 1;
        const wines = this._getWinesAt(row, col);
        const wineCount = wines.length;
        const frontWine = wines.length > 0
            ? wines.sort((a, b) => (a.depth || 0) - (b.depth || 0))[0]
            : undefined;
        const bgColor = frontWine
            ? WINE_TYPE_COLORS[frontWine.type] || WINE_TYPE_COLORS.red
            : "transparent";
        const disp = frontWine?.disposition || "";
        const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
        const ratingDisplay = frontWine?.rating ? frontWine.rating.toFixed(1) : "";
        const ringColor = frontWine ? this._brightenColor(bgColor) : "";
        const cellKey = `${row}-${col}`;
        const isDragOver = this._dragOverCell === cellKey;
        return b `
      <div
        class="cell ${frontWine ? "filled" : "empty"} ${isDragOver ? "drag-over" : ""}"
        style=${frontWine ? `background: ${bgColor}; --bottle-type-color: ${ringColor}` : ""}
        draggable=${frontWine ? "true" : "false"}
        @click=${() => this._onCellClick(row, col, frontWine, wineCount, cabinetDepth, wines)}
        @touchstart=${frontWine ? () => this._onTouchStart(frontWine) : A}
        @touchend=${frontWine ? () => this._onTouchEnd() : A}
        @touchmove=${frontWine ? () => this._onTouchMove() : A}
        @dragstart=${frontWine ? (e) => this._onDragStart(e, frontWine, row, col) : A}
        @dragend=${frontWine ? (e) => this._onDragEnd(e) : A}
        @dragover=${(e) => this._onDragOver(e, cellKey)}
        @dragleave=${(e) => this._onDragLeave(e)}
        @drop=${(e) => this._onDrop(e, row, col)}
        title=${frontWine
            ? `${frontWine.name} (${frontWine.vintage || t("grid.nv")})${frontWine.rating ? ` ★${frontWine.rating}` : ""}${wineCount > 1 ? ` ${t("grid.depth_tooltip", { count: wineCount, depth: cabinetDepth })}` : ""}`
            : t("grid.empty_cell_title", { row: row + 1, col: col + 1 })}
      >
        ${frontWine
            ? b `
              ${frontWine.image_url ? b `<img class="wine-thumb" src="${frontWine.image_url}" alt="" />` : A}
              <span class="bottle-label">${frontWine.vintage || t("grid.nv")}</span>
              ${dispClass ? b `<span class="disposition ${dispClass}">${disp}</span>` : A}
              ${ratingDisplay ? b `<span class="rating-badge">★${ratingDisplay}</span>` : A}
              ${wineCount > 1 ? b `<span class="depth-badge">${wineCount}</span>` : A}
              ${cabinetDepth >= 2
                ? b `
                    <span class="depth-dots">
                      ${Array.from({ length: cabinetDepth }, (_, d) => {
                    const wineAtDepth = wines.find((w) => (w.depth || 0) === d);
                    const dotColor = wineAtDepth
                        ? WINE_TYPE_COLORS[wineAtDepth.type] || WINE_TYPE_COLORS.red
                        : "";
                    return b `<span
                          class="depth-dot ${wineAtDepth ? "" : "empty"}"
                          style=${wineAtDepth ? `background: ${dotColor}` : ""}
                        ></span>`;
                })}
                    </span>
                  `
                : A}
            `
            : cabinetDepth >= 2 && wineCount === 0
                ? b `
                <span class="depth-dots">
                  ${Array.from({ length: cabinetDepth }, () => b `<span class="depth-dot empty"></span>`)}
                </span>
              `
                : A}
      </div>
    `;
    }
    _onRackClick() {
        this.dispatchEvent(new CustomEvent("rack-click", {
            detail: { cabinet: this.cabinet },
            bubbles: true,
            composed: true,
        }));
    }
    render() {
        const { rows, cols } = this.cabinet;
        const storageRows = this._getStorageRowSet();
        const hasGridRows = Array.from({ length: rows }, (_, row) => row).some((row) => !storageRows.has(row));
        return b `
      <div class="cabinet">
        <div
          class="cabinet-name ${hasGridRows ? "clickable" : ""}"
          @click=${hasGridRows ? () => this._onRackClick() : A}
          title=${hasGridRows ? t("grid.rack_title") : ""}
        >${this.cabinet.name}</div>
        <div class="grid-inner" style="--wc-cols: ${cols}">
          ${Array.from({ length: rows }, (_, row) => storageRows.has(row)
            ? this._renderStorageZone(row)
            : this._renderGridRow(row, rowWidth(this.cabinet, row)))}
        </div>
        ${this.cabinet.has_bottom_zone
            ? b `
              <div class="bottom-zone ${this._dragOverCell === "zone-bottom" ? "drag-over" : ""}"
                @click=${() => this._onZoneClick()}
                @dragover=${(e) => this._onDragOver(e, "zone-bottom")}
                @dragleave=${(e) => this._onDragLeave(e)}
                @drop=${(e) => this._onDrop(e, undefined, undefined, "bottom")}>
                <div class="bottom-zone-label">
                  ${this.cabinet.bottom_zone_name}
                </div>
                ${this._getBottomZoneWines().map((wine) => b `
                    <div
                      class="zone-bottle"
                      style="background: ${WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red}"
                      draggable="true"
                      @click=${(e) => {
                e.stopPropagation();
                this._onZoneClick(wine);
            }}
                      @dragstart=${(e) => { e.stopPropagation(); this._onDragStart(e, wine, undefined, undefined, "bottom"); }}
                      @dragend=${(e) => this._onDragEnd(e)}
                      title="${wine.name}"
                    >
                      ${wine.vintage ? wine.vintage.toString().slice(-2) : t("grid.nv")}
                    </div>
                  `)}
              </div>
            `
            : A}
      </div>
    `;
    }
};
CabinetGrid.styles = [
    sharedStyles,
    i$3 `
      :host {
        display: block;
      }

      .cabinet {
        background: linear-gradient(135deg, #8b6914 0%, #c4973b 50%, #8b6914 100%);
        border-radius: 12px;
        padding: 8px;
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.3),
          0 4px 12px rgba(0, 0, 0, 0.2);
      }

      .cabinet-name {
        text-align: center;
        color: #f5e6ca;
        font-size: 0.8em;
        font-weight: 600;
        padding: 4px 0;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }

      .cabinet-name.clickable {
        cursor: pointer;
        border-radius: 6px;
      }

      .cabinet-name.clickable:hover {
        background: rgba(255, 255, 255, 0.08);
      }

      .grid-inner {
        background: linear-gradient(180deg, #1a1a3a 0%, #0d0d2b 100%);
        border-radius: 8px;
        padding: 6px;
        position: relative;
        /* Wide racks scroll sideways rather than shrinking bottles to dots. */
        overflow-x: auto;
        overflow-y: hidden;
      }

      /* Blue LED glow effect */
      .grid-inner::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: radial-gradient(
          ellipse at center,
          rgba(50, 100, 255, 0.15) 0%,
          transparent 70%
        );
        pointer-events: none;
      }

      .row {
        display: flex;
        justify-content: center;
        gap: 2px;
        margin-bottom: 2px;
        position: relative;
        /* Grow to fit the cells' minimum width so the shelf spans them all. */
        min-width: min-content;
      }

      /* A stacked (short) row rests on the bottles below, not on a shelf. */
      .row.short::after {
        display: none;
      }

      /* Scalloped shelf appearance */
      .row::after {
        content: "";
        position: absolute;
        bottom: -1px;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #6b5010 0%, #a07828 50%, #6b5010 100%);
        border-radius: 0 0 2px 2px;
      }

      .cell {
        /* Every cell is one column of the full-width row, so a shorter
           (stacked) row keeps the same bottle size and sits centred. */
        flex: 0 0 calc((100% - (var(--wc-cols, 1) - 1) * 2px) / var(--wc-cols, 1));
        /* The basis must include the border, or a full row overflows. */
        box-sizing: border-box;
        aspect-ratio: 1;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
        position: relative;
        /* A floor so a 50-column rack stays tappable; it scrolls instead. */
        min-width: 18px;
        z-index: 1;
        container-type: inline-size;
      }

      .cell.empty {
        background: rgba(255, 255, 255, 0.05);
        border: 1px dashed rgba(255, 255, 255, 0.15);
      }

      .cell.empty:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .cell.filled {
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4),
          inset 0 -2px 4px rgba(0, 0, 0, 0.3),
          0 0 8px rgba(50, 100, 255, 0.15);
        border: 2px solid var(--bottle-type-color, rgba(255, 255, 255, 0.1));
        overflow: hidden;
      }

      .cell .wine-thumb {
        position: absolute;
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }

      .cell.filled:hover {
        transform: scale(1.15);
        z-index: 10;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5),
          0 0 16px rgba(50, 100, 255, 0.3);
      }

      .cell .bottle-label {
        position: absolute;
        bottom: -14px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 6px;
        color: rgba(255, 255, 255, 0.6);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 40px;
        display: none;
        pointer-events: none;
      }

      .cell.filled:hover .bottle-label {
        display: block;
      }

      /* "Locate" marker: a pulsing ring drawn outside the element so it
         reads on a filled bottle, an empty slot and a box alike. */
      .locate-highlight {
        position: relative;
        z-index: 3;
        outline: 2px solid rgba(255, 193, 7, 0.9);
        outline-offset: 1px;
        animation: locatePulse 1.2s ease-in-out 3;
        border-radius: inherit;
      }

      @keyframes locatePulse {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(255, 193, 7, 0);
          outline: 2px solid rgba(255, 193, 7, 0.9);
          outline-offset: 1px;
        }
        50% {
          box-shadow: 0 0 10px 4px rgba(255, 193, 7, 0.65);
          outline: 2px solid rgba(255, 193, 7, 1);
          outline-offset: 2px;
        }
      }

      /* Pending-Vivino-removal candidate: a steady orange ring that pulses
         for as long as the choice is active (unlike the 3-cycle locate). */
      .removal-highlight {
        position: relative;
        z-index: 3;
        outline: 2px solid rgba(255, 109, 0, 0.95);
        outline-offset: 1px;
        animation: removalPulse 1.2s ease-in-out infinite;
        border-radius: inherit;
      }

      @keyframes removalPulse {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(255, 109, 0, 0);
        }
        50% {
          box-shadow: 0 0 10px 4px rgba(255, 109, 0, 0.65);
        }
      }

      .cell .disposition {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 65%;
        height: 65%;
        border-radius: 50%;
        font-size: clamp(7px, 30cqi, 14px);
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        z-index: 2;
        pointer-events: none;
        line-height: 1;
        border: 2px solid rgba(255, 255, 255, 0.5);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
      }

      .cell .disposition.drink,
      .zone-bottle .disposition.drink {
        background: #2e7d32;
      }

      .cell .disposition.hold,
      .zone-bottle .disposition.hold {
        background: #1565c0;
      }

      .cell .disposition.past,
      .zone-bottle .disposition.past {
        background: #c62828;
      }

      .cell .rating-badge {
        position: absolute;
        bottom: -2px;
        right: -2px;
        font-size: 6px;
        font-weight: 700;
        color: #fff;
        background: rgba(0,0,0,0.6);
        border-radius: 4px;
        padding: 1px 3px;
        z-index: 2;
        pointer-events: none;
        line-height: 1;
        display: none;
      }

      .cell.filled:hover .rating-badge {
        display: block;
      }

      .cell .depth-badge {
        position: absolute;
        top: -2px;
        left: -2px;
        font-size: 7px;
        font-weight: 700;
        color: #fff;
        background: rgba(30, 136, 229, 0.85);
        border-radius: 50%;
        width: 14px;
        height: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3;
        pointer-events: none;
        border: 1px solid rgba(255, 255, 255, 0.5);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
      }

      .depth-dots {
        position: absolute;
        bottom: 16%;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 3px;
        z-index: 3;
        pointer-events: none;
      }

      .depth-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.6);
        box-shadow: 0 0 3px rgba(0, 0, 0, 0.6);
      }

      .depth-dot.empty {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.25);
      }

      .bottom-zone {
        margin-top: 8px;
        background: linear-gradient(135deg, #6b5010 0%, #8b6914 100%);
        border-radius: 6px;
        padding: 8px;
        min-height: 40px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        cursor: pointer;
        position: relative;
        z-index: 1;
      }

      .bottom-zone-label {
        font-size: 0.65em;
        color: rgba(255, 255, 255, 0.6);
        width: 100%;
        text-align: center;
      }

      .zone-bottle {
        position: relative;
        width: 28px;
        height: 28px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 8px;
        color: #fff;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s;
      }

      .zone-bottle .disposition {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 68%;
        height: 68%;
        border-radius: 50%;
        font-size: 9px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        z-index: 2;
        pointer-events: none;
        line-height: 1;
        border: 1.5px solid rgba(255, 255, 255, 0.5);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
      }

      .zone-bottle:hover {
        transform: scale(1.1);
      }

      /* Drag and drop */
      .cell.drag-source {
        opacity: 0.35;
        transform: scale(0.9);
      }

      .cell.drag-over {
        box-shadow: 0 0 0 3px rgba(66, 165, 245, 0.8);
        transform: scale(1.1);
        background: rgba(66, 165, 245, 0.15) !important;
        z-index: 10;
      }

      .cell[draggable="true"] {
        cursor: grab;
      }

      .cell[draggable="true"]:active {
        cursor: grabbing;
      }

      .zone-bottle.drag-over {
        box-shadow: 0 0 0 2px rgba(66, 165, 245, 0.8);
        transform: scale(1.15);
      }

      .bottom-zone.drag-over {
        box-shadow: inset 0 0 0 2px rgba(66, 165, 245, 0.8);
        background: rgba(66, 165, 245, 0.1);
      }

      .zone-count {
        font-weight: 400;
        opacity: 0.7;
        margin-left: 4px;
      }

      .zone-fill-dots {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        align-items: center;
      }

      .zone-fill-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.4);
        box-shadow: 0 0 2px rgba(0, 0, 0, 0.4);
      }

      .zone-fill-dot.empty {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.2);
      }

      .zone-box-row {
        cursor: pointer;
        padding: 4px 8px;
        min-height: 0;
        flex-direction: column;
        align-items: center;
      }

      .zone-box-row:hover {
        background: linear-gradient(135deg, #7a5a12 0%, #9a7820 100%);
      }

      .zone-box-grid {
        display: flex;
        gap: 8px;
        align-items: flex-end;
        justify-content: center;
        padding: 2px 0;
        width: 100%;
      }

      .zone-box-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
      }

      .zone-box-shape {
        width: 56px;
        height: 36px;
        position: relative;
      }

      .zone-box-shape .box-lid {
        position: absolute;
        top: 0;
        left: -2px;
        right: -2px;
        height: 28%;
        background: linear-gradient(180deg, #a08040 0%, #7a6020 100%);
        border-radius: 2px 2px 0 0;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-bottom: none;
      }

      .zone-box-shape .box-body {
        position: absolute;
        top: 28%;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(180deg, #8b6914 0%, #6b5010 100%);
        border-radius: 0 0 2px 2px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-top: 1px solid rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .zone-box-shape .box-count {
        font-size: 0.7em;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.5);
        line-height: 1;
      }

      .zone-box-item.has-wine .box-count {
        color: #fff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }

      .zone-box-size {
        font-size: 0.55em;
        color: rgba(255, 255, 255, 0.5);
      }

      /* Phone: tighter spacing, smaller elements */
      @media (max-width: 599px) {
        .cabinet {
          padding: 6px;
          border-radius: 10px;
        }
        .cabinet-name {
          font-size: 0.75em;
          padding: 3px 0;
        }
        .grid-inner {
          padding: 4px;
        }
        .row {
          gap: 1px;
          margin-bottom: 1px;
        }
        .row::after {
          height: 2px;
        }
        .cell .bottle-label {
          font-size: 5px;
          max-width: 30px;
        }
        .bottom-zone {
          margin-top: 6px;
          padding: 6px;
          gap: 4px;
          min-height: 32px;
        }
        .bottom-zone-label {
          font-size: 0.6em;
        }
        .zone-bottle {
          width: 22px;
          height: 22px;
          font-size: 7px;
        }
      }

      /* Tablet: moderate sizing */
      @media (min-width: 600px) and (max-width: 1023px) {
        .cabinet {
          padding: 6px;
        }
        .grid-inner {
          padding: 5px;
        }
        .row {
          gap: 2px;
          margin-bottom: 1px;
        }
      }
    `,
];
__decorate([
    n({ attribute: false })
], CabinetGrid.prototype, "cabinet", void 0);
__decorate([
    n({ attribute: false })
], CabinetGrid.prototype, "wines", void 0);
__decorate([
    n({ attribute: false })
], CabinetGrid.prototype, "highlightWineId", void 0);
__decorate([
    n({ attribute: false })
], CabinetGrid.prototype, "removalHighlightIds", void 0);
__decorate([
    r()
], CabinetGrid.prototype, "_dragOverCell", void 0);
CabinetGrid = __decorate([
    t$1("cabinet-grid")
], CabinetGrid);

/** Resize a base64 JPEG (no data: prefix) to a thumbnail data URL for storage.
 *  640px/0.78 keeps back-label text (small print, appellation info) legible
 *  while staying well within reason for a JSON-embedded data URI — roughly
 *  10x the pixels of the old 200px/0.6 default, still only tens of KB. */
function resizeImageForStorage(base64, maxDim = 640, quality = 0.78) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement("canvas");
            let w = img.width, h = img.height;
            if (w > h) {
                h = Math.round(h * maxDim / w);
                w = maxDim;
            }
            else {
                w = Math.round(w * maxDim / h);
                h = maxDim;
            }
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL("image/jpeg", quality);
            resolve(dataUrl);
        };
        img.onerror = () => resolve("");
        img.src = `data:image/jpeg;base64,${base64}`;
    });
}

let StarRating = class StarRating extends i {
    constructor() {
        super(...arguments);
        this.value = 0;
        this.readonly = false;
        this.size = 24;
    }
    _onClick(starIndex, e) {
        if (this.readonly)
            return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const half = x < rect.width / 2;
        const newValue = half ? starIndex + 0.5 : starIndex + 1;
        // Toggle off if clicking same value
        const finalValue = newValue === this.value ? 0 : newValue;
        this.dispatchEvent(new CustomEvent("rating-change", {
            detail: { value: finalValue },
            bubbles: true,
            composed: true,
        }));
    }
    _renderStar(index) {
        const fill = this.value - index;
        const s = this.size;
        let starSvg;
        if (fill >= 1) {
            // Full star
            starSvg = b `
        <svg width=${s} height=${s} viewBox="0 0 24 24">
          <path fill="#f5a623" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `;
        }
        else if (fill >= 0.5) {
            // Half star
            starSvg = b `
        <svg width=${s} height=${s} viewBox="0 0 24 24">
          <defs>
            <linearGradient id="half-${index}">
              <stop offset="50%" stop-color="#f5a623"/>
              <stop offset="50%" stop-color="transparent"/>
            </linearGradient>
          </defs>
          <path fill="url(#half-${index})" stroke="#f5a623" stroke-width="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `;
        }
        else {
            // Empty star
            starSvg = b `
        <svg width=${s} height=${s} viewBox="0 0 24 24">
          <path fill="none" stroke="#ccc" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `;
        }
        return b `
      <span
        class="star ${this.readonly ? "readonly" : ""}"
        @click=${(e) => this._onClick(index, e)}
      >
        ${starSvg}
      </span>
    `;
    }
    render() {
        return b `
      ${[0, 1, 2, 3, 4].map((i) => this._renderStar(i))}
      ${this.value > 0
            ? b `<span class="rating-text">${this.value.toFixed(1)}</span>`
            : ""}
    `;
    }
};
StarRating.styles = i$3 `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    .star {
      cursor: pointer;
      position: relative;
      user-select: none;
      transition: transform 0.15s;
    }

    .star:hover {
      transform: scale(1.2);
    }

    .star.readonly {
      cursor: default;
    }

    .star.readonly:hover {
      transform: none;
    }

    .star svg {
      display: block;
    }

    .rating-text {
      margin-left: 6px;
      font-size: 0.9em;
      font-weight: 600;
      color: var(--wc-text, #212121);
    }
  `;
__decorate([
    n({ type: Number })
], StarRating.prototype, "value", void 0);
__decorate([
    n({ type: Boolean })
], StarRating.prototype, "readonly", void 0);
__decorate([
    n({ type: Number })
], StarRating.prototype, "size", void 0);
StarRating = __decorate([
    t$1("star-rating")
], StarRating);

// Shared camera diagnostics.
//
// Both camera components used to decide what went wrong by substring-matching
// err.message ("NotAllowed", "Permission"). The name is in err.name, and
// Safari's message text ("The request is not allowed by the user agent or the
// platform in the current context.") matches neither, so on iOS every failure
// fell through to a generic "could not access camera" that told the user
// nothing about the actual cause.
// Why the live camera cannot even be attempted, or "" when it can be.
//
// Over plain http:// the page is not a secure context and the browser does not
// expose navigator.mediaDevices at all — calling getUserMedia throws a
// TypeError that reads like a mysterious failure. There is no code-side fix
// for that, so the honest move is to say it up front and point at the device's
// own camera, which needs no secure context.
function cameraBlockedReason() {
    if (typeof window !== "undefined" && !window.isSecureContext) {
        return t("scanner.camera_needs_https");
    }
    if (!navigator.mediaDevices?.getUserMedia) {
        return t("scanner.camera_unsupported");
    }
    return "";
}
// A getUserMedia failure, in words that suggest what to do about it.
function describeCameraError(err) {
    switch (err?.name) {
        case "NotAllowedError":
        case "SecurityError":
            return t("scanner.camera_denied");
        case "NotFoundError":
        case "OverconstrainedError":
            return t("scanner.camera_not_found");
        case "NotReadableError":
        case "AbortError":
            return t("scanner.camera_busy");
        default:
            return err?.name
                ? t("scanner.camera_failed_named", { name: err.name })
                : t("scanner.camera_failed");
    }
}

let LabelCamera = class LabelCamera extends i {
    constructor() {
        super(...arguments);
        this.active = false;
        this._stream = null;
        this._error = "";
        this._captured = false;
        this._capturedImage = "";
    }
    updated(changedProps) {
        if (changedProps.has("active")) {
            if (this.active && !this._captured) {
                this._startCamera();
            }
            else if (!this.active) {
                this._stopCamera();
                this._captured = false;
                this._capturedImage = "";
            }
        }
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._stopCamera();
    }
    async _startCamera() {
        this._error = "";
        // Ask why before asking for the camera: over http:// there is nothing to
        // ask, and a TypeError from a missing navigator.mediaDevices would read as
        // a generic failure.
        const blocked = cameraBlockedReason();
        if (blocked) {
            this._error = blocked;
            return;
        }
        try {
            this._stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "environment",
                    width: { ideal: 960 },
                    height: { ideal: 1280 },
                    aspectRatio: { ideal: 3 / 4 },
                },
                audio: false,
            });
            await this.updateComplete;
            const video = this.renderRoot.querySelector("video");
            if (video && this._stream) {
                video.srcObject = this._stream;
            }
        }
        catch (err) {
            this._error = describeCameraError(err);
        }
    }
    _stopCamera() {
        if (this._stream) {
            this._stream.getTracks().forEach((t) => t.stop());
            this._stream = null;
        }
    }
    async _capture() {
        const video = this.renderRoot.querySelector("video");
        if (!video)
            return;
        const canvas = document.createElement("canvas");
        const maxDim = 1024;
        let w = video.videoWidth;
        let h = video.videoHeight;
        if (w > maxDim || h > maxDim) {
            const scale = maxDim / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        const base64 = dataUrl.split(",")[1];
        this._stopCamera();
        this._captured = true;
        this._capturedImage = dataUrl;
        this.dispatchEvent(new CustomEvent("photo-captured", {
            detail: { image: base64 },
            bubbles: true,
            composed: true,
        }));
    }
    _onFileSelected(e) {
        const input = e.target;
        const file = input.files?.[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result;
            // Resize if needed
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                const maxDim = 1024;
                let w = img.width;
                let h = img.height;
                if (w > maxDim || h > maxDim) {
                    const scale = maxDim / Math.max(w, h);
                    w = Math.round(w * scale);
                    h = Math.round(h * scale);
                }
                canvas.width = w;
                canvas.height = h;
                canvas.getContext("2d").drawImage(img, 0, 0, w, h);
                const resizedDataUrl = canvas.toDataURL("image/jpeg", 0.8);
                const resizedBase64 = resizedDataUrl.split(",")[1];
                this._stopCamera();
                this._captured = true;
                this._capturedImage = resizedDataUrl;
                this.dispatchEvent(new CustomEvent("photo-captured", {
                    detail: { image: resizedBase64 },
                    bubbles: true,
                    composed: true,
                }));
            };
            img.src = dataUrl;
        };
        reader.readAsDataURL(file);
    }
    retake() {
        this._captured = false;
        this._capturedImage = "";
        this._startCamera();
    }
    render() {
        if (!this.active)
            return A;
        if (this._captured) {
            return b `
        <img class="captured-preview" src=${this._capturedImage} alt=${t("scanner.captured_label_alt")} />
      `;
        }
        return b `
      ${this._error
            ? b `
            <div class="error-message">${this._error}</div>
            <div class="hint">
              ${t("scanner.device_camera_hint")}
            </div>
          `
            : b `
            <div class="camera-container">
              <video autoplay playsinline muted></video>
            </div>
            <div class="capture-btn-area">
              <button class="capture-btn" @click=${this._capture} title=${t("scanner.take_photo_title")}></button>
            </div>
            <div class="hint">${t("scanner.label_hint")}</div>
          `}

      <div class="fallback-area">
        <label class="file-input-label">
          ${this._error ? t("scanner.take_a_photo") : t("scanner.upload_from_gallery")}
          <input type="file" accept="image/*" capture="environment" @change=${this._onFileSelected} />
        </label>
      </div>
    `;
    }
};
LabelCamera.styles = [
    sharedStyles,
    i$3 `
      :host {
        display: block;
      }

      .camera-container {
        position: relative;
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
        aspect-ratio: 3 / 4;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .captured-preview {
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
        display: block;
        border-radius: 12px;
        object-fit: contain;
        max-height: 300px;
      }

      .capture-btn-area {
        display: flex;
        justify-content: center;
        padding: 12px 0;
      }

      .capture-btn {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        border: 4px solid var(--wc-primary, #722f37);
        background: transparent;
        cursor: pointer;
        position: relative;
        transition: all 0.2s;
      }

      .capture-btn::after {
        content: "";
        position: absolute;
        top: 4px;
        left: 4px;
        right: 4px;
        bottom: 4px;
        border-radius: 50%;
        background: var(--wc-primary, #722f37);
        transition: all 0.15s;
      }

      .capture-btn:hover::after {
        top: 2px;
        left: 2px;
        right: 2px;
        bottom: 2px;
      }

      .capture-btn:active::after {
        top: 8px;
        left: 8px;
        right: 8px;
        bottom: 8px;
      }

      .fallback-area {
        text-align: center;
        padding: 8px 0;
      }

      .file-input-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.85em;
        transition: all 0.2s;
      }

      .file-input-label:hover {
        background: rgba(114, 47, 55, 0.08);
      }

      input[type="file"] {
        display: none;
      }

      .error-message {
        padding: 16px;
        text-align: center;
        color: #ef5350;
        font-size: 0.9em;
      }

      .actions-row {
        display: flex;
        gap: 8px;
        justify-content: center;
        padding: 8px 0;
      }

      .hint {
        text-align: center;
        padding: 4px 0 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }
    `,
];
__decorate([
    n({ type: Boolean })
], LabelCamera.prototype, "active", void 0);
__decorate([
    r()
], LabelCamera.prototype, "_stream", void 0);
__decorate([
    r()
], LabelCamera.prototype, "_error", void 0);
__decorate([
    r()
], LabelCamera.prototype, "_captured", void 0);
__decorate([
    r()
], LabelCamera.prototype, "_capturedImage", void 0);
LabelCamera = __decorate([
    t$1("label-camera")
], LabelCamera);

let WineDetailDialog = class WineDetailDialog extends i {
    constructor() {
        super(...arguments);
        this.wine = null;
        this.cabinets = [];
        this.open = false;
        this.mode = "cellar";
        this._editing = false;
        this._editingFields = false;
        this._editData = {};
        this._userRating = 0;
        this._tastingNotes = { aroma: "", taste: "", finish: "", overall: "" };
        this._saving = false;
        this._refreshing = false;
        this._analyzing = false;
        this._showRemoveConfirm = false;
        this._pendingVivinoImage = null;
        this._showPhotoCamera = false;
        this._photoBusy = false;
        this._photoSide = "front";
        this._photoSwipeStartX = null;
        this._aiFallbackReason = null;
        this.hasGemini = false;
        this.aiFallbackAlways = false;
        this.currency = "USD";
    }
    updated(changedProps) {
        if (changedProps.has("wine") && this.wine) {
            this._userRating = this.wine.user_rating ?? 0;
            this._tastingNotes = this.wine.tasting_notes
                ? { ...this.wine.tasting_notes }
                : { aroma: "", taste: "", finish: "", overall: "" };
            this._editing = false;
            this._editingFields = false;
            this._photoSide = "front";
        }
    }
    _close() {
        this.open = false;
        this._editing = false;
        this._editingFields = false;
        this.dispatchEvent(new CustomEvent("close"));
    }
    _startEditingFields() {
        if (!this.wine)
            return;
        this._editData = {
            name: this.wine.name || "",
            winery: this.wine.winery || "",
            vintage: this.wine.vintage,
            type: this.wine.type || "red",
            region: this.wine.region || "",
            country: this.wine.country || "",
            grape_variety: this.wine.grape_variety || "",
            price: this.wine.price,
            retail_price: this.wine.retail_price,
            purchase_date: this.wine.purchase_date || "",
            drink_by: this.wine.drink_by || "",
            notes: this.wine.notes || "",
            alcohol: this.wine.alcohol || "",
        };
        this._editingFields = true;
    }
    _cancelEditingFields() {
        this._editingFields = false;
        this._editData = {};
    }
    _updateEditField(field, value) {
        this._editData = { ...this._editData, [field]: value };
    }
    // Applying a result to whatever is on screen now is only correct if it is
    // still the same bottle. A Vivino refresh takes a second or two — long
    // enough to close the dialog and open another wine — and the old result
    // would then overwrite the new bottle wholesale, id included, silently
    // showing the previous wine under the new one's name.
    _applyIfStillShowing(wineId, patch) {
        if (!this.wine || this.wine.id !== wineId)
            return false;
        this.wine = { ...this.wine, ...patch };
        return true;
    }
    async _saveFields() {
        const wineId = this.wine?.id ?? "";
        if (!this.wine || !this.hass)
            return;
        this._saving = true;
        try {
            const updates = { ...this._editData };
            // Convert empty strings to null for numeric fields
            if (updates.vintage === "" || updates.vintage === null)
                updates.vintage = null;
            else
                updates.vintage = parseInt(updates.vintage) || null;
            if (updates.price === "" || updates.price === null)
                updates.price = null;
            else
                updates.price = parseFloat(updates.price) || null;
            if (updates.retail_price === "" || updates.retail_price === null)
                updates.retail_price = null;
            else
                updates.retail_price = parseFloat(updates.retail_price) || null;
            if (this.mode === "buylist") {
                await this.hass.callWS({
                    type: "wine_cellar/update_buy_list_item",
                    item_id: this.wine.id,
                    updates,
                });
                if (!this._applyIfStillShowing(wineId, updates))
                    return;
                this._editingFields = false;
                this._editData = {};
                this.dispatchEvent(new CustomEvent("buy-list-updated", { bubbles: true, composed: true }));
            }
            else {
                await this.hass.callWS({
                    type: "wine_cellar/update_wine",
                    wine_id: this.wine.id,
                    updates,
                });
                if (!this._applyIfStillShowing(wineId, updates))
                    return;
                this._editingFields = false;
                this._editData = {};
                this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
            }
        }
        catch (err) {
            console.error("Failed to save wine fields", err);
        }
        this._saving = false;
    }
    _onRemove() {
        if (!this.wine)
            return;
        if (this.mode === "buylist") {
            this.dispatchEvent(new CustomEvent("remove-buy-list-item", {
                detail: { item_id: this.wine.id },
                bubbles: true,
                composed: true,
            }));
            this._close();
        }
        else {
            // Show reason prompt for cellar wines
            this._showRemoveConfirm = true;
        }
    }
    _confirmRemove(reason) {
        if (!this.wine)
            return;
        this.dispatchEvent(new CustomEvent("remove-wine", {
            detail: { wine_id: this.wine.id, reason },
            bubbles: true,
            composed: true,
        }));
        this._showRemoveConfirm = false;
        this._close();
    }
    _onLocate() {
        if (this.wine) {
            this.dispatchEvent(new CustomEvent("locate-wine", {
                detail: { wine: this.wine },
                bubbles: true,
                composed: true,
            }));
            this._close();
        }
    }
    _onMove() {
        if (this.wine) {
            this.dispatchEvent(new CustomEvent("move-wine", {
                detail: { wine: this.wine },
                bubbles: true,
                composed: true,
            }));
            this._close();
        }
    }
    _onCopy() {
        if (this.wine) {
            this.dispatchEvent(new CustomEvent("copy-wine", {
                detail: { wine: this.wine },
                bubbles: true,
                composed: true,
            }));
            this._close();
        }
    }
    _onRatingChange(e) {
        this._userRating = e.detail.value;
    }
    _onTastingChange(field, e) {
        const value = e.target.value;
        this._tastingNotes = { ...this._tastingNotes, [field]: value };
    }
    async _saveRating() {
        const wineId = this.wine?.id ?? "";
        if (!this.wine || !this.hass)
            return;
        this._saving = true;
        try {
            const updates = {
                user_rating: this._userRating || null,
                tasting_notes: this._hasTastingNotes() ? this._tastingNotes : null,
            };
            if (this.mode === "buylist") {
                await this.hass.callWS({
                    type: "wine_cellar/update_buy_list_item",
                    item_id: this.wine.id,
                    updates,
                });
            }
            else {
                await this.hass.callWS({
                    type: "wine_cellar/update_wine",
                    wine_id: this.wine.id,
                    updates,
                });
            }
            if (!this._applyIfStillShowing(wineId, updates))
                return;
            this._editing = false;
            this.dispatchEvent(new CustomEvent(this.mode === "buylist" ? "buy-list-updated" : "wine-updated", { bubbles: true, composed: true }));
        }
        catch (err) {
            console.error("Failed to save rating/notes", err);
        }
        this._saving = false;
    }
    async _refreshFromVivino() {
        const wineId = this.wine?.id ?? "";
        if (!this.wine || !this.hass)
            return;
        this._refreshing = true;
        try {
            const resp = await this.hass.callWS({
                type: "wine_cellar/refresh_wine",
                wine_id: this.wine.id,
            });
            if (resp.no_vivino_match) {
                this._refreshing = false;
                if (!resp.ai_available) {
                    alert(resp.error);
                    return;
                }
                if (this.aiFallbackAlways) {
                    await this._analyzeWithAI();
                }
                else {
                    this._aiFallbackReason = "no_match";
                }
                return;
            }
            if (resp.error) {
                alert(resp.error);
            }
            else if (resp.wine) {
                if (!this._applyIfStillShowing(wineId, resp.wine))
                    return;
                this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
                if (resp.vivino_image_url) {
                    this._pendingVivinoImage = resp.vivino_image_url;
                }
                if (resp.price_needs_ai) {
                    this._aiFallbackReason = "no_price";
                }
            }
        }
        catch (err) {
            console.error("Vivino refresh failed", err);
        }
        this._refreshing = false;
    }
    async _confirmAiFallback(remember) {
        this._aiFallbackReason = null;
        if (remember) {
            this.dispatchEvent(new CustomEvent("set-ai-fallback-always", {
                detail: { value: true },
                bubbles: true,
                composed: true,
            }));
        }
        await this._analyzeWithAI();
    }
    _dismissAiFallback() {
        this._aiFallbackReason = null;
    }
    async _updatePhoto(image_url, field = "image_url") {
        const wineId = this.wine?.id ?? "";
        if (!this.wine || !this.hass)
            return;
        this._photoBusy = true;
        try {
            const updates = { [field]: image_url };
            if (this.mode === "buylist") {
                await this.hass.callWS({ type: "wine_cellar/update_buy_list_item", item_id: this.wine.id, updates });
            }
            else {
                await this.hass.callWS({ type: "wine_cellar/update_wine", wine_id: this.wine.id, updates });
            }
            if (!this._applyIfStillShowing(wineId, { [field]: image_url }))
                return;
            this.dispatchEvent(new CustomEvent(this.mode === "buylist" ? "buy-list-updated" : "wine-updated", { bubbles: true, composed: true }));
        }
        catch (err) {
            console.error("Failed to update photo", err);
        }
        this._photoBusy = false;
    }
    _onImageSwipeStart(e) {
        this._photoSwipeStartX = e.clientX;
    }
    _onImageSwipeEnd(e) {
        if (this._photoSwipeStartX === null)
            return;
        const dx = e.clientX - this._photoSwipeStartX;
        this._photoSwipeStartX = null;
        const THRESHOLD = 30;
        if (dx <= -THRESHOLD) {
            this._photoSide = "back";
        }
        else if (dx >= THRESHOLD) {
            this._photoSide = "front";
        }
    }
    _applyVivinoPhoto() {
        if (!this._pendingVivinoImage)
            return;
        const image_url = this._pendingVivinoImage;
        this._pendingVivinoImage = null;
        this._updatePhoto(image_url);
    }
    _dismissVivinoPhoto() {
        this._pendingVivinoImage = null;
    }
    _onDeletePhoto() {
        const field = this._photoSide === "back" ? "back_image_url" : "image_url";
        if (!this.wine?.[field])
            return;
        if (!window.confirm(this._photoSide === "back" ? t("detail.delete_back_photo_confirm") : t("detail.delete_photo_confirm")))
            return;
        this._updatePhoto("", field);
    }
    async _onPhotoReplaced(e) {
        this._showPhotoCamera = false;
        const thumbUrl = await resizeImageForStorage(e.detail.image);
        if (thumbUrl) {
            this._updatePhoto(thumbUrl, this._photoSide === "back" ? "back_image_url" : "image_url");
        }
    }
    async _analyzeWithAI() {
        const wineId = this.wine?.id ?? "";
        if (!this.wine || !this.hass)
            return;
        this._analyzing = true;
        try {
            const resp = await this.hass.callWS({
                type: "wine_cellar/analyze_single_wine",
                wine_id: this.wine.id,
            });
            if (resp.error) {
                alert(resp.error);
            }
            else if (resp.wine) {
                if (!this._applyIfStillShowing(wineId, resp.wine))
                    return;
                this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
            }
        }
        catch (err) {
            console.error("AI analysis failed", err);
        }
        this._analyzing = false;
    }
    _splitPairings(text) {
        const result = [];
        let depth = 0;
        let current = "";
        for (const ch of text) {
            if (ch === "(")
                depth++;
            else if (ch === ")")
                depth--;
            if (ch === "," && depth === 0) {
                if (current.trim())
                    result.push(current.trim());
                current = "";
            }
            else {
                current += ch;
            }
        }
        if (current.trim())
            result.push(current.trim());
        return result;
    }
    _hasTastingNotes() {
        const n = this._tastingNotes;
        return !!(n.aroma || n.taste || n.finish || n.overall);
    }
    // A check later than the last update means that attempt found nothing —
    // worth showing, so a fruitless retry stays visibly different from never
    // having tried at all.
    _renderSourceDates(updatedAt, checkedAt) {
        if (!updatedAt) {
            return t("detail.source_nothing_found", { checked: this._formatUpdatedAt(checkedAt) });
        }
        if (checkedAt && checkedAt > updatedAt) {
            return t("detail.source_rechecked", {
                updated: this._formatUpdatedAt(updatedAt),
                checked: this._formatUpdatedAt(checkedAt),
            });
        }
        return b `${this._formatUpdatedAt(updatedAt)}`;
    }
    _formatUpdatedAt(iso) {
        if (!iso)
            return "";
        const d = new Date(iso);
        if (isNaN(d.getTime()))
            return "";
        return d.toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short",
        });
    }
    _renderEditForm() {
        const d = this._editData;
        return b `
      <div class="edit-form">
        <div class="form-group">
          <label>${t("detail.field.wine_name")}</label>
          <input type="text" .value=${d.name}
            @input=${(e) => this._updateEditField("name", e.target.value)} />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("detail.field.winery")}</label>
            <input type="text" .value=${d.winery}
              @input=${(e) => this._updateEditField("winery", e.target.value)} />
          </div>
          <div class="form-group">
            <label>${t("detail.field.vintage")}</label>
            <input type="number" .value=${d.vintage?.toString() || ""}
              @input=${(e) => this._updateEditField("vintage", e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("detail.field.type")}</label>
            <select .value=${d.type}
              @change=${(e) => this._updateEditField("type", e.target.value)}>
              ${WINE_TYPES.map((type) => [type, wineTypeLabel(type)]).map(([value, label]) => b `<option value=${value} ?selected=${d.type === value}>${label}</option>`)}
            </select>
          </div>
          <div class="form-group">
            <label>${t("detail.field.purchase_price")}</label>
            <input type="number" step="0.01" .value=${d.price?.toString() || ""}
              @input=${(e) => this._updateEditField("price", e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("detail.field.current_value")}</label>
            <input type="number" step="0.01" .value=${d.retail_price?.toString() || ""}
              @input=${(e) => this._updateEditField("retail_price", e.target.value)} />
          </div>
          <div class="form-group">
            <label>${t("detail.field.region")}</label>
            <input type="text" .value=${d.region}
              @input=${(e) => this._updateEditField("region", e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("detail.field.country")}</label>
            <input type="text" .value=${d.country}
              @input=${(e) => this._updateEditField("country", e.target.value)} />
          </div>
          <div class="form-group">
            <label>${grapeFieldLabel(d.type)}</label>
            <input type="text" .value=${d.grape_variety}
              @input=${(e) => this._updateEditField("grape_variety", e.target.value)} />
          </div>
          <div class="form-group">
            <label>${t("detail.field.alcohol")}</label>
            <input type="text" .value=${d.alcohol} placeholder=${t("detail.field.alcohol_placeholder")}
              @input=${(e) => this._updateEditField("alcohol", e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("detail.field.purchase_date")}</label>
            <input type="date" .value=${d.purchase_date}
              @input=${(e) => this._updateEditField("purchase_date", e.target.value)} />
          </div>
          <div class="form-group">
            <label>${t("detail.field.drink_by")}</label>
            <input type="text" placeholder=${t("detail.field.drink_by_placeholder")} .value=${d.drink_by}
              @input=${(e) => this._updateEditField("drink_by", e.target.value)} />
          </div>
        </div>

        <div class="form-group">
          <label>${t("detail.field.notes")}</label>
          <textarea .value=${d.notes}
            @input=${(e) => this._updateEditField("notes", e.target.value)}></textarea>
        </div>
      </div>

      <div class="edit-actions">
        <button class="btn btn-outline" @click=${this._cancelEditingFields}>${t("common.cancel")}</button>
        <button class="btn btn-primary" ?disabled=${this._saving} @click=${this._saveFields}>
          ${this._saving ? t("common.saving") : t("common.save")}
        </button>
      </div>
    `;
    }
    render() {
        if (!this.open || !this.wine)
            return A;
        const wine = this.wine;
        const typeColor = WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red;
        const typeLabel = wineTypeLabel(wine.type);
        const showingBack = this._photoSide === "back";
        const currentImageUrl = showingBack ? wine.back_image_url : wine.image_url;
        return b `
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="position:relative" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-top-bar">
            ${this.mode !== "winelist"
            ? b `<button class="icon-btn" title=${t("common.edit")} @click=${this._startEditingFields}>✏️</button>`
            : A}
            <button class="icon-btn close-btn" title=${t("common.close")} @click=${this._close}>✕</button>
          </div>
          <div class="wine-header">
            <div class="wine-image-col">
              <div
                class="wine-image-wrap"
                @pointerdown=${this._onImageSwipeStart}
                @pointerup=${this._onImageSwipeEnd}
              >
                ${currentImageUrl
            ? b `<img class="wine-image" src="${currentImageUrl}" alt=${showingBack ? t("detail.image_alt_back", { name: wine.name }) : wine.name} />`
            : b `
                      <div class="wine-image-placeholder" style="background: ${typeColor}">
                        🍷
                      </div>
                    `}
                ${showingBack ? b `<div class="photo-side-badge">${t("detail.back_label")}</div>` : A}
                <div class="photo-dots">
                  <span
                    class="photo-dot ${this._photoSide === "front" ? "active" : ""}"
                    title=${t("detail.front_label")}
                    @click=${() => (this._photoSide = "front")}
                  ></span>
                  <span
                    class="photo-dot ${showingBack ? "active" : ""}"
                    title=${t("detail.back_label")}
                    @click=${() => (this._photoSide = "back")}
                  ></span>
                </div>
                ${this.mode !== "winelist"
            ? b `
                      <div class="photo-actions">
                        <button
                          class="photo-action-btn"
                          title=${showingBack ? t("detail.replace_back_photo") : t("detail.replace_photo")}
                          ?disabled=${this._photoBusy}
                          @click=${() => (this._showPhotoCamera = true)}
                        >📷</button>
                        ${currentImageUrl
                ? b `<button
                              class="photo-action-btn"
                              title=${showingBack ? t("detail.delete_back_photo") : t("detail.delete_photo")}
                              ?disabled=${this._photoBusy}
                              @click=${this._onDeletePhoto}
                            >🗑️</button>`
                : A}
                      </div>
                    `
            : A}
              </div>
              ${this.mode === "cellar"
            ? b `
                    <div class="wine-location" title=${t("detail.tap_to_locate")} @click=${this._onLocate}>
                      📍 ${getWineLocation(wine, this.cabinets).text}
                    </div>
                  `
            : A}
            </div>
            <div class="wine-title">
              <div class="wine-name">${wine.name}</div>
              <div class="wine-winery">${wine.winery}</div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                <span class="wine-type-badge" style="background: ${typeColor}">
                  ${typeLabel}
                </span>
                ${wine.disposition
            ? b `<span class="wine-type-badge" style="background: ${wine.disposition === "D" ? "#2e7d32" :
                wine.disposition === "H" ? "#1565c0" :
                    wine.disposition === "P" ? "#c62828" : "#666"}">${wine.disposition === "D" ? t("detail.disposition.drink_now") :
                wine.disposition === "H" ? t("detail.disposition.hold") :
                    wine.disposition === "P" ? t("detail.disposition.past_peak") : wine.disposition}</span>`
            : A}
              </div>
              ${wine.rating
            ? b `
                    <div class="wine-rating">
                      <span class="rating-star">★</span>
                      ${wine.rating.toFixed(1)}
                      <span style="font-size:0.8em;color:var(--wc-text-secondary)">
                        ${wine.ratings_count
                ? tn("detail.vivino_ratings", wine.ratings_count, { count: wine.ratings_count.toLocaleString() })
                : "Vivino"}
                      </span>
                    </div>
                  `
            : A}
              ${this.mode !== "winelist"
            ? b `
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;font-size:0.9em">
                      <span style="font-size:0.8em;color:var(--wc-text-secondary)">${t("detail.my_rating")}</span>
                      <star-rating
                        .value=${this._userRating}
                        .readonly=${!this._editing}
                        .size=${20}
                        @rating-change=${this._onRatingChange}
                      ></star-rating>
                      ${!this._editing && this._userRating === 0
                ? b `<span class="no-rating" style="font-size:0.8em">${t("detail.not_rated")}</span>`
                : A}
                      <button class="edit-toggle" style="font-size:0.75em;padding:2px 6px" @click=${() => (this._editing = !this._editing)}>
                        ${this._editing ? t("common.cancel") : t("common.edit")}
                      </button>
                    </div>
                  `
            : A}
            </div>
          </div>

          ${!this._editingFields && (this.mode === "cellar" || this.mode === "buylist")
            ? b `
                <div class="actions">
                  <button class="btn btn-primary" style="background:#8e24aa"
                    ?disabled=${this._refreshing} @click=${this._refreshFromVivino}>
                    ${this._refreshing ? "..." : "🍇 Vivino"}
                  </button>
                  ${this.hasGemini
                ? b `<button class="btn btn-primary" style="background:#1565c0"
                        ?disabled=${this._analyzing} @click=${this._analyzeWithAI}>
                        ${this._analyzing ? "..." : `🤖 ${t("detail.ai_scan")}`}
                      </button>`
                : A}
                  ${this.mode === "cellar"
                ? b `
                        <button class="btn btn-primary" style="background:#546e7a" @click=${this._onCopy}>📋 ${t("detail.copy")}</button>
                        <button class="btn btn-primary" style="background:#6d4c41" @click=${this._onMove}>↔ ${t("detail.move")}</button>
                      `
                : A}
                  <button class="btn btn-primary" style="background:#c62828"
                    @click=${this._onRemove}>✕ ${t("common.remove")}</button>
                </div>
                ${wine.vivino_checked_at || wine.ai_checked_at || wine.vivino_updated_at || wine.ai_updated_at
                ? b `
                      <div style="text-align:center;font-size:0.68em;color:var(--wc-text-secondary);margin-top:-6px;padding-bottom:10px">
                        ${wine.vivino_checked_at || wine.vivino_updated_at
                    ? b `${wine.vivino_id
                        ? b `<a
                                  href="https://www.vivino.com/w/${wine.vivino_id}"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style="color:inherit;text-decoration:underline"
                                  @click=${(e) => e.stopPropagation()}
                                >Vivino</a>`
                        : b `Vivino`}: ${this._renderSourceDates(wine.vivino_updated_at, wine.vivino_checked_at)}`
                    : A}
                        ${(wine.vivino_checked_at || wine.vivino_updated_at) &&
                    (wine.ai_checked_at || wine.ai_updated_at)
                    ? " · "
                    : A}
                        ${wine.ai_checked_at || wine.ai_updated_at
                    ? b `${t("detail.source_ai")}: ${this._renderSourceDates(wine.ai_updated_at, wine.ai_checked_at)}`
                    : A}
                      </div>
                    `
                : A}
              `
            : A}

          ${this._editingFields
            ? this._renderEditForm()
            : b `
                <!-- Drink by banner for disposition wines -->
                ${wine.disposition
                ? b `
                      <div class="drink-by-banner ${wine.disposition === 'D' ? 'drink' : wine.disposition === 'H' ? 'hold' : wine.disposition === 'P' ? 'past' : ''}">
                        ${wine.disposition === "D"
                    ? (wine.drink_window ? t("detail.banner.drink_now_window", { window: wine.drink_window }) : t("detail.banner.drink_now"))
                    : wine.disposition === "H"
                        ? (wine.drink_window ? t("detail.banner.hold_window", { window: wine.drink_window }) : wine.drink_by ? t("detail.banner.hold_until", { date: wine.drink_by }) : t("detail.banner.hold"))
                        : (wine.drink_window ? t("detail.banner.past_peak_window", { window: wine.drink_window }) : t("detail.banner.past_peak"))}
                      </div>
                    `
                : A}

                <!-- Description -->
                ${wine.description
                ? b `<div class="wine-description">${wine.description}</div>`
                : A}

                <!-- Info chips (grape, food, alcohol, etc.) -->
                ${wine.food_pairings || wine.alcohol || wine.grape_variety
                ? b `
                      <div class="info-chips">
                        ${wine.grape_variety
                    ? b `<span class="info-chip"><span class="info-chip-icon">🍇</span> ${wine.grape_variety}</span>`
                    : A}
                        ${wine.alcohol
                    ? b `<span class="info-chip"><span class="info-chip-icon">%</span> ${wine.alcohol}</span>`
                    : A}
                        ${wine.food_pairings
                    ? this._splitPairings(wine.food_pairings).map((food) => b `<span class="info-chip">${food}</span>`)
                    : A}
                      </div>
                    `
                : A}

                <!-- AI Ratings -->
                ${wine.ai_ratings && Object.keys(wine.ai_ratings).length > 0
                ? b `
                      <div class="ai-ratings">
                        ${wine.ai_ratings.rating_ws ? b `<span class="ai-rating-chip">${wine.ai_ratings.rating_ws} <span class="source">WS</span></span>` : A}
                        ${wine.ai_ratings.rating_rp ? b `<span class="ai-rating-chip">${wine.ai_ratings.rating_rp} <span class="source">RP</span></span>` : A}
                        ${wine.ai_ratings.rating_jd ? b `<span class="ai-rating-chip">${wine.ai_ratings.rating_jd} <span class="source">JD</span></span>` : A}
                        ${wine.ai_ratings.rating_ag ? b `<span class="ai-rating-chip">${wine.ai_ratings.rating_ag} <span class="source">AG</span></span>` : A}
                      </div>
                    `
                : A}

                <!-- Drink window (shown when no disposition banner) -->
                ${!(wine.disposition) && wine.drink_window
                ? b `<div class="drink-window">${t("detail.drink_window", { window: wine.drink_window })}</div>`
                : A}

                <div class="details-grid">
                  ${wine.vintage
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.vintage")}</span><span class="detail-value">${wine.vintage}</span></div>`
                : A}
                  ${wine.region
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.region")}</span><span class="detail-value">${wine.region}</span></div>`
                : A}
                  ${wine.country
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.country")}</span><span class="detail-value">${wine.country}</span></div>`
                : A}
                  ${wine.grape_variety
                ? b `<div class="detail-item"><span class="detail-label">${wine.type === "spirit" ? t("common.style_label") : t("common.grape_short")}</span><span class="detail-value">${wine.grape_variety}</span></div>`
                : A}
                  ${wine.price
                ? b `<div class="detail-item"><span class="detail-label">${this.mode === "winelist" ? t("detail.field.price") : t("detail.field.purchase_price")}</span><span class="detail-value">${this.currency} ${wine.price.toFixed(2)}</span></div>`
                : A}
                  ${wine.retail_price
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.current_value")}</span><span class="detail-value">${wine.retail_price_currency || this.currency} ${wine.retail_price.toFixed(2)}</span></div>`
                : A}
                  ${wine.purchase_date && this.mode === "cellar"
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.purchased")}</span><span class="detail-value">${wine.purchase_date}</span></div>`
                : A}
                  ${wine.drink_by
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.drink_by")}</span><span class="detail-value">${wine.drink_by}</span></div>`
                : A}
                  ${wine.barcode && this.mode === "cellar"
                ? b `<div class="detail-item"><span class="detail-label">${t("detail.field.barcode")}</span><span class="detail-value">${wine.barcode}</span></div>`
                : A}
                </div>

                ${wine.notes
                ? b `
                      <div class="wine-notes">
                        <div class="detail-label" style="margin-bottom: 4px">${t("detail.field.notes")}</div>
                        <div class="wine-notes-text">${wine.notes}</div>
                      </div>
                    `
                : A}

                ${this.mode !== "winelist" ? b `
                <div class="divider"></div>

                <!-- Tasting Notes section -->
                <div class="section">
                  <div class="section-header">
                    <span class="section-title">${t("detail.tasting_notes")}</span>
                  </div>
                  ${this._editing
                ? b `
                        <div class="tasting-grid">
                          <div class="tasting-field">
                            <label>${t("detail.aroma")}</label>
                            <textarea
                              .value=${this._tastingNotes.aroma}
                              placeholder=${t("detail.aroma_placeholder")}
                              @input=${(e) => this._onTastingChange("aroma", e)}
                            ></textarea>
                          </div>
                          <div class="tasting-field">
                            <label>${t("detail.taste")}</label>
                            <textarea
                              .value=${this._tastingNotes.taste}
                              placeholder=${t("detail.taste_placeholder")}
                              @input=${(e) => this._onTastingChange("taste", e)}
                            ></textarea>
                          </div>
                          <div class="tasting-field">
                            <label>${t("detail.finish")}</label>
                            <textarea
                              .value=${this._tastingNotes.finish}
                              placeholder=${t("detail.finish_placeholder")}
                              @input=${(e) => this._onTastingChange("finish", e)}
                            ></textarea>
                          </div>
                          <div class="tasting-field">
                            <label>${t("detail.overall")}</label>
                            <textarea
                              .value=${this._tastingNotes.overall}
                              placeholder=${t("detail.overall_placeholder")}
                              @input=${(e) => this._onTastingChange("overall", e)}
                            ></textarea>
                          </div>
                        </div>
                        <div style="margin-top: 12px; text-align: right">
                          <button
                            class="btn btn-primary"
                            ?disabled=${this._saving}
                            @click=${this._saveRating}
                          >
                            ${this._saving ? t("common.saving") : t("common.save")}
                          </button>
                        </div>
                      `
                : this._hasTastingNotes()
                    ? b `
                          <div class="tasting-grid">
                            ${this._tastingNotes.aroma
                        ? b `<div class="tasting-field"><label>${t("detail.aroma")}</label><div class="tasting-value">${this._tastingNotes.aroma}</div></div>`
                        : A}
                            ${this._tastingNotes.taste
                        ? b `<div class="tasting-field"><label>${t("detail.taste")}</label><div class="tasting-value">${this._tastingNotes.taste}</div></div>`
                        : A}
                            ${this._tastingNotes.finish
                        ? b `<div class="tasting-field"><label>${t("detail.finish")}</label><div class="tasting-value">${this._tastingNotes.finish}</div></div>`
                        : A}
                            ${this._tastingNotes.overall
                        ? b `<div class="tasting-field full-width"><label>${t("detail.overall")}</label><div class="tasting-value">${this._tastingNotes.overall}</div></div>`
                        : A}
                          </div>
                        `
                    : b `<div class="no-rating">${t("detail.no_tasting_notes")}</div>`}
                </div>
                ` : A}

              `}
          ${this._showRemoveConfirm ? b `
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center" @click=${(e) => e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${t("detail.remove_title")}</h3>
                <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">${t("detail.remove_prompt")}</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
                  ${removalReasons().map(r => b `
                    <button
                      style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em;transition:all 0.15s"
                      @click=${() => this._confirmRemove(r.id)}
                    >${r.label}</button>
                  `)}
                </div>
                <button
                  style="margin-top:12px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${() => (this._showRemoveConfirm = false)}
                >${t("common.cancel")}</button>
              </div>
            </div>
          ` : A}
          ${this._pendingVivinoImage ? b `
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center" @click=${(e) => e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${t("detail.vivino_photo_title")}</h3>
                <p style="margin:0 0 12px;font-size:0.85em;color:var(--wc-text-secondary)">${t("detail.vivino_photo_text")}</p>
                <div style="display:flex;gap:12px;justify-content:center;margin-bottom:16px">
                  <div style="text-align:center">
                    <img src="${wine.image_url}" style="width:70px;height:100px;object-fit:cover;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,0.2)" />
                    <div style="font-size:0.7em;color:var(--wc-text-secondary);margin-top:4px">${t("detail.vivino_photo_current")}</div>
                  </div>
                  <div style="text-align:center">
                    <img src="${this._pendingVivinoImage}" style="width:70px;height:100px;object-fit:cover;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,0.2)" />
                    <div style="font-size:0.7em;color:var(--wc-text-secondary);margin-top:4px">Vivino</div>
                  </div>
                </div>
                <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                  <button
                    style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                    @click=${this._dismissVivinoPhoto}
                  >${t("detail.keep_my_photo")}</button>
                  <button class="btn btn-primary" style="background:#8e24aa" @click=${this._applyVivinoPhoto}>${t("detail.use_vivino_photo")}</button>
                </div>
              </div>
            </div>
          ` : A}
          ${this._showPhotoCamera ? b `
            <div
              style="position:absolute;inset:0;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px;padding:16px"
              @click=${() => (this._showPhotoCamera = false)}
            >
              <div style="width:100%" @click=${(e) => e.stopPropagation()}>
                <label-camera .active=${this._showPhotoCamera} @photo-captured=${this._onPhotoReplaced}></label-camera>
                <div style="text-align:center;margin-top:12px">
                  <button
                    style="padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.85em"
                    @click=${() => (this._showPhotoCamera = false)}
                  >${t("common.cancel")}</button>
                </div>
              </div>
            </div>
          ` : A}
          ${this._aiFallbackReason ? b `
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center" @click=${(e) => e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._aiFallbackReason === "no_match" ? t("detail.no_vivino_match_title") : t("detail.no_price_title")}</h3>
                <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">${this._aiFallbackReason === "no_match"
            ? t("detail.no_vivino_match_text")
            : t("detail.no_price_text")}</p>
                <div style="display:flex;flex-direction:column;gap:8px">
                  <button class="btn btn-primary" style="background:#1565c0" @click=${() => this._confirmAiFallback(false)}>${t("detail.use_ai_once")}</button>
                  <button
                    style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                    @click=${() => this._confirmAiFallback(true)}
                  >${t("detail.always_use_ai")}</button>
                  <button
                    style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                    @click=${this._dismissAiFallback}
                  >${t("common.cancel")}</button>
                </div>
              </div>
            </div>
          ` : A}
        </div>
      </div>
    `;
    }
};
WineDetailDialog.styles = [
    sharedStyles,
    i$3 `
      .dialog-top-bar {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
        padding: 8px 12px 0;
      }

      .icon-btn {
        background: none;
        border: none;
        cursor: pointer;
        font-size: 1.1em;
        padding: 6px 8px;
        border-radius: 6px;
        color: var(--wc-text-secondary);
        transition: background 0.2s;
        line-height: 1;
      }

      .icon-btn:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .icon-btn.close-btn {
        font-size: 1.3em;
        font-weight: 600;
      }

      .wine-header {
        display: flex;
        gap: 16px;
        padding: 4px 20px 20px;
      }

      .wine-image {
        width: 135px;
        height: 195px;
        border-radius: 8px;
        object-fit: cover;
        background: #f0f0f0;
        flex-shrink: 0;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      }

      .wine-image-wrap {
        position: relative;
        flex-shrink: 0;
        touch-action: pan-y;
      }

      .photo-dots {
        position: absolute;
        top: 6px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 4px;
      }

      .photo-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        border: 1px solid rgba(0, 0, 0, 0.25);
        cursor: pointer;
      }

      .photo-dot.active {
        background: #fff;
      }

      .photo-side-badge {
        position: absolute;
        bottom: 6px;
        left: 6px;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
        font-size: 0.6em;
        padding: 2px 6px;
        border-radius: 10px;
        pointer-events: none;
      }

      .photo-actions {
        position: absolute;
        bottom: 6px;
        right: 6px;
        display: flex;
        gap: 6px;
      }

      .photo-action-btn {
        border: 1px solid rgba(0, 0, 0, 0.15);
        border-radius: 50%;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.95);
        color: #333;
        cursor: pointer;
        font-size: 1em;
        line-height: 1;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        transition: background 0.15s, transform 0.15s;
      }

      .photo-action-btn:hover {
        background: #fff;
        transform: scale(1.06);
      }

      .photo-action-btn:disabled {
        opacity: 0.5;
        cursor: default;
        transform: none;
      }

      .wine-image-placeholder {
        width: 135px;
        height: 195px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2em;
        flex-shrink: 0;
        color: #fff;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      }

      .wine-image-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .wine-location {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
        width: 90px;
        font-size: 0.68em;
        line-height: 1.3;
        text-align: center;
        color: var(--wc-text-secondary, #888);
        cursor: pointer;
      }

      .wine-location:hover {
        color: var(--wc-primary-text);
        text-decoration: underline;
      }

      .wine-title {
        flex: 1;
        min-width: 0;
      }

      .wine-name {
        font-size: 1.2em;
        font-weight: 600;
        color: var(--wc-text);
        margin-bottom: 4px;
      }

      .wine-winery {
        font-size: 0.9em;
        color: var(--wc-text-secondary);
        margin-bottom: 8px;
      }

      .wine-type-badge {
        display: inline-block;
        padding: 2px 10px;
        border-radius: 12px;
        font-size: 0.75em;
        font-weight: 600;
        color: #fff;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .wine-rating {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 8px;
        font-size: 0.9em;
      }

      .rating-star {
        color: #f5a623;
      }

      .drink-by-banner {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 20px;
        font-size: 0.9em;
        font-weight: 500;
      }

      .drink-by-banner.drink {
        background: rgba(46, 125, 50, 0.12);
        color: #2e7d32;
      }

      .drink-by-banner.hold {
        background: rgba(21, 101, 192, 0.12);
        color: #1565c0;
      }

      .drink-by-banner.past {
        background: rgba(198, 40, 40, 0.12);
        color: #c62828;
      }

      .wine-description {
        padding: 0 20px 12px;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
        font-style: italic;
      }

      .info-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 0 20px 12px;
      }

      .info-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 16px;
        font-size: 0.75em;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid var(--wc-border);
        color: var(--wc-text-secondary);
      }

      .info-chip-icon {
        font-size: 1.1em;
      }

      .details-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        padding: 0 20px 16px;
      }

      .detail-item {
        display: flex;
        flex-direction: column;
      }

      .detail-label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 2px;
      }

      .detail-value {
        font-size: 0.95em;
        color: var(--wc-text);
        font-weight: 500;
      }

      .wine-notes {
        padding: 0 20px 16px;
      }

      .wine-notes-text {
        font-size: 0.9em;
        color: var(--wc-text-secondary);
        font-style: italic;
        background: rgba(128, 128, 128, 0.08);
        padding: 10px;
        border-radius: 8px;
      }

      /* Rating & Tasting Notes section */
      .section {
        padding: 0 20px 16px;
      }

      .section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }

      .section-title {
        font-size: 0.85em;
        font-weight: 600;
        color: var(--wc-text);
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .edit-toggle {
        background: none;
        border: none;
        color: var(--wc-primary-text);
        cursor: pointer;
        font-size: 0.85em;
        font-weight: 500;
        padding: 4px 8px;
        border-radius: 6px;
        transition: background 0.2s;
      }

      .edit-toggle:hover {
        background: rgba(109, 76, 65, 0.1);
      }

      .rating-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 6px;
      }

      .rating-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        min-width: 70px;
      }

      .no-rating {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }

      .tasting-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .tasting-field {
        display: flex;
        flex-direction: column;
      }

      .tasting-field.full-width {
        grid-column: 1 / -1;
      }

      .tasting-field label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
      }

      .tasting-field textarea {
        font-family: inherit;
        font-size: 0.85em;
        padding: 8px;
        border: 1px solid var(--wc-border, #e0e0e0);
        border-radius: 8px;
        resize: vertical;
        min-height: 50px;
        background: var(--wc-bg);
        color: var(--wc-text);
      }

      .tasting-field textarea:focus {
        outline: none;
        border-color: var(--wc-primary-text);
      }

      .tasting-value {
        font-size: 0.85em;
        color: var(--wc-text);
        background: rgba(128, 128, 128, 0.08);
        padding: 8px;
        border-radius: 8px;
        min-height: 20px;
      }

      .ai-ratings {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 20px 12px;
      }

      .ai-rating-chip {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 16px;
        font-size: 0.75em;
        background: rgba(245, 166, 35, 0.12);
        border: 1px solid rgba(245, 166, 35, 0.3);
        color: #f5a623;
        font-weight: 600;
      }

      .ai-rating-chip .source {
        font-weight: 400;
        opacity: 0.8;
      }

      .drink-window {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        padding: 0 20px 8px;
      }

      .divider {
        height: 1px;
        background: var(--wc-border, #e0e0e0);
        margin: 0 20px 16px;
      }

      .actions {
        display: flex;
        gap: 6px;
        padding: 0 16px 16px;
        border-bottom: 1px solid var(--wc-border);
        justify-content: center;
        flex-wrap: wrap;
      }

      .actions .btn {
        font-size: 0.8em;
        padding: 6px 10px;
        white-space: nowrap;
      }

      /* Edit form styles */
      .edit-form {
        padding: 0 20px 16px;
      }

      .edit-form .form-group {
        margin-bottom: 12px;
      }

      .edit-form .form-group label {
        display: block;
        font-size: 0.75em;
        font-weight: 500;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
      }

      .edit-form .form-group input,
      .edit-form .form-group select,
      .edit-form .form-group textarea {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        font-size: 0.9em;
        background: var(--wc-bg);
        color: var(--wc-text);
        box-sizing: border-box;
        font-family: inherit;
      }

      .edit-form .form-group textarea {
        min-height: 60px;
        resize: vertical;
      }

      .edit-form .form-group input:focus,
      .edit-form .form-group select:focus,
      .edit-form .form-group textarea:focus {
        outline: none;
        border-color: var(--wc-primary);
      }

      .edit-form .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .edit-actions {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
        padding: 12px 20px 20px;
        border-top: 1px solid var(--wc-border);
      }

      @media (max-width: 599px) {
        .tasting-grid {
          grid-template-columns: 1fr;
        }
        .tasting-field.full-width {
          grid-column: 1;
        }
        .edit-form .form-row {
          grid-template-columns: 1fr;
        }
      }
    `,
];
__decorate([
    n({ attribute: false })
], WineDetailDialog.prototype, "wine", void 0);
__decorate([
    n({ attribute: false })
], WineDetailDialog.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], WineDetailDialog.prototype, "cabinets", void 0);
__decorate([
    n({ type: Boolean })
], WineDetailDialog.prototype, "open", void 0);
__decorate([
    n({ type: String })
], WineDetailDialog.prototype, "mode", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_editing", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_editingFields", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_editData", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_userRating", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_tastingNotes", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_saving", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_refreshing", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_analyzing", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_showRemoveConfirm", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_pendingVivinoImage", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_showPhotoCamera", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_photoBusy", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_photoSide", void 0);
__decorate([
    r()
], WineDetailDialog.prototype, "_aiFallbackReason", void 0);
__decorate([
    n({ type: Boolean })
], WineDetailDialog.prototype, "hasGemini", void 0);
__decorate([
    n({ type: Boolean })
], WineDetailDialog.prototype, "aiFallbackAlways", void 0);
__decorate([
    n({ type: String })
], WineDetailDialog.prototype, "currency", void 0);
WineDetailDialog = __decorate([
    t$1("wine-detail-dialog")
], WineDetailDialog);

let BarcodeScanner = class BarcodeScanner extends i {
    constructor() {
        super(...arguments);
        this.active = false;
        this._error = "";
        this._scanning = false;
        this._stream = null;
        this._detector = null;
        this._rafId = 0;
    }
    updated(changedProps) {
        if (changedProps.has("active")) {
            if (this.active) {
                this._startScanning();
            }
            else {
                this._stopScanning();
            }
        }
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._stopScanning();
    }
    async _startScanning() {
        if (this._scanning)
            return;
        this._error = "";
        // Check for BarcodeDetector support
        if (!("BarcodeDetector" in window)) {
            this._error = t("scanner.barcode_unsupported");
            this.dispatchEvent(new CustomEvent("scanner-error", {
                detail: { error: this._error },
                bubbles: true,
                composed: true,
            }));
            return;
        }
        const blocked = cameraBlockedReason();
        if (blocked) {
            this._error = t("scanner.barcode_enter_manually", { reason: blocked });
            this.dispatchEvent(new CustomEvent("scanner-error", {
                detail: { error: this._error },
                bubbles: true,
                composed: true,
            }));
            return;
        }
        try {
            this._stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
                audio: false,
            });
            await this.updateComplete;
            const video = this.renderRoot.querySelector("video");
            if (video && this._stream) {
                video.srcObject = this._stream;
                await video.play();
            }
            this._detector = new window.BarcodeDetector({
                formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"],
            });
            this._scanning = true;
            this._scanFrame();
        }
        catch (err) {
            this._error = t("scanner.barcode_enter_manually", { reason: describeCameraError(err) });
            this.dispatchEvent(new CustomEvent("scanner-error", {
                detail: { error: this._error },
                bubbles: true,
                composed: true,
            }));
        }
    }
    async _scanFrame() {
        if (!this._scanning || !this._detector)
            return;
        const video = this.renderRoot.querySelector("video");
        if (!video || video.readyState < 2) {
            this._rafId = requestAnimationFrame(() => this._scanFrame());
            return;
        }
        try {
            const barcodes = await this._detector.detect(video);
            if (barcodes.length > 0) {
                this._onDetected(barcodes[0].rawValue);
                return;
            }
        }
        catch {
            // Detection error on this frame, continue
        }
        this._rafId = requestAnimationFrame(() => this._scanFrame());
    }
    _stopScanning() {
        this._scanning = false;
        if (this._rafId) {
            cancelAnimationFrame(this._rafId);
            this._rafId = 0;
        }
        if (this._stream) {
            this._stream.getTracks().forEach((t) => t.stop());
            this._stream = null;
        }
        this._detector = null;
    }
    _onDetected(barcode) {
        this._stopScanning();
        this.dispatchEvent(new CustomEvent("barcode-detected", {
            detail: { barcode },
            bubbles: true,
            composed: true,
        }));
    }
    render() {
        if (!this.active)
            return A;
        return b `
      ${this._error
            ? b `<div class="error-message">${this._error}</div>`
            : b `
            <div class="scanner-container">
              <video autoplay playsinline muted></video>
              <div class="scan-overlay">
                <div class="scan-corners"></div>
                <div class="scan-line"></div>
              </div>
            </div>
            <div class="hint">${t("scanner.barcode_hint")}</div>
          `}
    `;
    }
};
BarcodeScanner.styles = [
    sharedStyles,
    i$3 `
      :host {
        display: block;
      }

      .scanner-container {
        position: relative;
        width: 100%;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
        max-height: 300px;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        max-height: 300px;
      }

      .scan-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
        z-index: 10;
      }

      .scan-line {
        position: absolute;
        left: 10%;
        right: 10%;
        height: 2px;
        background: rgba(255, 50, 50, 0.8);
        box-shadow: 0 0 8px rgba(255, 50, 50, 0.5);
        animation: scanMove 2s ease-in-out infinite;
      }

      @keyframes scanMove {
        0%, 100% { top: 20%; }
        50% { top: 80%; }
      }

      .scan-corners {
        position: absolute;
        top: 15%;
        left: 15%;
        right: 15%;
        bottom: 15%;
        border: 2px solid rgba(255, 255, 255, 0.6);
        border-radius: 8px;
      }

      .error-message {
        padding: 16px;
        text-align: center;
        color: #ef5350;
        font-size: 0.9em;
      }

      .hint {
        text-align: center;
        padding: 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .fallback-note {
        text-align: center;
        padding: 12px;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }
    `,
];
__decorate([
    n({ type: Boolean })
], BarcodeScanner.prototype, "active", void 0);
__decorate([
    r()
], BarcodeScanner.prototype, "_error", void 0);
__decorate([
    r()
], BarcodeScanner.prototype, "_scanning", void 0);
BarcodeScanner = __decorate([
    t$1("barcode-scanner")
], BarcodeScanner);

let AddWineDialog = class AddWineDialog extends i {
    constructor() {
        super(...arguments);
        this.open = false;
        this.cabinets = [];
        this.wines = [];
        this.preselectedCabinet = "";
        this.preselectedRow = null;
        this.preselectedCol = null;
        this.preselectedZone = "";
        this.preselectedDepth = 0;
        this.buyListMode = false;
        this._step = "scan";
        this._scanMode = "idle";
        this._barcode = "";
        this._loading = false;
        this._quantity = 1;
        this._addProgress = 0;
        this._lookupResult = null;
        this._wineData = {};
        this._error = "";
        this._hasGemini = false;
        this._labelLoading = false;
        this._captureStage = "front";
        this._frontImageRaw = "";
        this._showBackPrompt = false;
        this._searchResults = [];
        // Bumped every time the dialog opens. Label recognition waits up to 45
        // seconds on the AI, which is long enough to cancel, close, and start
        // adding a different bottle — and the late reply would then overwrite that
        // bottle's form with the previous one's reading and jump to the details
        // step. Every async handler here checks the session it started in.
        this._session = 0;
    }
    get _steps() {
        return this.buyListMode
            ? ["scan", "details", "confirm"]
            : ["scan", "details", "location", "confirm"];
    }
    updated(changedProps) {
        if (changedProps.has("open")) {
            if (this.open) {
                this._step = "scan";
                this._scanMode = "idle";
                this._barcode = "";
                this._lookupResult = null;
                this._error = "";
                this._loading = false;
                this._quantity = 1;
                this._addProgress = 0;
                this._session++;
                this._labelLoading = false;
                this._searchResults = [];
                this._captureStage = "front";
                this._frontImageRaw = "";
                this._showBackPrompt = false;
                this._wineData = {
                    name: "",
                    winery: "",
                    type: "red",
                    vintage: null,
                    region: "",
                    country: "",
                    grape_variety: "",
                    price: null,
                    retail_price: null,
                    notes: "",
                    user_rating: null,
                    tasting_notes: null,
                    cabinet_id: this.preselectedCabinet || "",
                    row: this.preselectedRow,
                    col: this.preselectedCol,
                    depth: this.preselectedDepth || 0,
                    zone: this.preselectedZone || "",
                };
                this._checkCapabilities();
            }
            else {
                // Ensure cameras stop when dialog closes
                this._scanMode = "idle";
            }
        }
    }
    async _checkCapabilities() {
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/get_capabilities",
            });
            this._hasGemini = result?.has_gemini || false;
        }
        catch {
            this._hasGemini = false;
        }
    }
    _close() {
        this._scanMode = "idle";
        this.open = false;
        this.dispatchEvent(new CustomEvent("close"));
    }
    async _lookupBarcode() {
        if (!this._barcode.trim())
            return;
        const session = this._session;
        this._loading = true;
        this._error = "";
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/lookup_barcode",
                barcode: this._barcode.trim(),
            });
            if (session !== this._session)
                return;
            if (result.result) {
                this._lookupResult = result.result;
                this._wineData = {
                    ...this._wineData,
                    barcode: this._barcode.trim(),
                    name: result.result.name || "",
                    winery: result.result.winery || "",
                    type: result.result.type || "red",
                    vintage: result.result.vintage,
                    region: result.result.region || "",
                    country: result.result.country || "",
                    grape_variety: result.result.grape_variety || "",
                    rating: result.result.rating,
                    ratings_count: result.result.ratings_count || null,
                    image_url: result.result.image_url || "",
                    description: result.result.description || "",
                    food_pairings: result.result.food_pairings || "",
                    alcohol: result.result.alcohol || "",
                    vivino_updated_at: result.result.source === "vivino" ? new Date().toISOString() : this._wineData.vivino_updated_at,
                    vivino_checked_at: result.result.source === "vivino" ? new Date().toISOString() : this._wineData.vivino_checked_at,
                };
                this._step = "details";
            }
            else {
                this._wineData = { ...this._wineData, barcode: this._barcode.trim() };
                this._onBarcodeLookupFailed("no_match");
            }
        }
        catch (err) {
            if (session !== this._session)
                return;
            this._wineData = { ...this._wineData, barcode: this._barcode.trim() };
            this._onBarcodeLookupFailed("lookup_failed");
        }
        this._loading = false;
    }
    _onBarcodeLookupFailed(reason) {
        // Not every bottle has a scannable/known barcode — fall back to AI
        // label recognition automatically instead of dead-ending on "enter
        // details manually" when it's available.
        if (this._hasGemini) {
            this._scanMode = "label";
            this._labelLoading = false;
            this._showBackPrompt = false;
            this._captureStage = "front";
            this._frontImageRaw = "";
            this._error = reason === "no_match"
                ? t("addWine.error.no_match_try_photo")
                : t("addWine.error.lookup_failed_try_photo");
        }
        else {
            this._error = reason === "no_match"
                ? t("addWine.error.no_match_manual")
                : t("addWine.error.lookup_failed_manual");
        }
    }
    async _searchWine() {
        const session = this._session;
        const input = this.shadowRoot?.querySelector(".search-input");
        if (!input?.value.trim())
            return;
        this._loading = true;
        this._error = "";
        this._searchResults = [];
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/search_wine",
                query: input.value.trim(),
            });
            if (session !== this._session)
                return;
            if (result.results && result.results.length > 0) {
                this._searchResults = result.results;
            }
            else {
                this._error = t("addWine.error.no_results");
            }
        }
        catch {
            this._error = t("addWine.error.search_failed");
        }
        this._loading = false;
    }
    _selectSearchResult(item) {
        this._lookupResult = item;
        this._wineData = {
            ...this._wineData,
            name: item.name || "",
            winery: item.winery || "",
            type: item.type || "red",
            vintage: item.vintage,
            region: item.region || "",
            country: item.country || "",
            grape_variety: item.grape_variety || "",
            rating: item.rating,
            ratings_count: item.ratings_count || null,
            image_url: item.image_url || "",
            description: item.description || "",
            food_pairings: item.food_pairings || "",
            alcohol: item.alcohol || "",
            vivino_updated_at: new Date().toISOString(),
            vivino_checked_at: new Date().toISOString(),
        };
        this._searchResults = [];
        this._step = "details";
    }
    _onBarcodeDetected(e) {
        this._barcode = e.detail.barcode;
        this._scanMode = "idle";
        this._lookupBarcode();
    }
    _onLabelPhotoCaptured(e) {
        if (this._captureStage === "front") {
            this._frontImageRaw = e.detail.image;
            this._showBackPrompt = true;
        }
        else {
            this._finishLabelScan(e.detail.image);
        }
    }
    async _finishLabelScan(backImageRaw) {
        const session = this._session;
        this._showBackPrompt = false;
        this._labelLoading = true;
        this._error = "";
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/recognize_label",
                image: this._frontImageRaw,
                ...(backImageRaw ? { back_image: backImageRaw } : {}),
            });
            // The slowest wait in the app. If the dialog was reopened meanwhile,
            // this reading belongs to a bottle the user has moved on from.
            if (session !== this._session)
                return;
            if (result.result) {
                // Resize captured photos to thumbnails for storage
                const thumbUrl = await resizeImageForStorage(this._frontImageRaw);
                const backThumbUrl = backImageRaw ? await resizeImageForStorage(backImageRaw) : "";
                const r = result.result;
                this._wineData = {
                    ...this._wineData,
                    name: r.name || "",
                    winery: r.winery || "",
                    type: r.type || "red",
                    vintage: r.vintage,
                    region: r.region || "",
                    country: r.country || "",
                    grape_variety: r.grape_variety || "",
                    disposition: r.disposition || "",
                    drink_by: r.drink_by || "",
                    drink_window: r.drink_window || "",
                    description: r.description || "",
                    retail_price: r.estimated_price || null,
                    ai_ratings: r.ai_ratings || null,
                    notes: r.notes || "",
                    barcode: r.barcode || this._wineData.barcode || "",
                    image_url: thumbUrl,
                    back_image_url: backThumbUrl,
                    ai_updated_at: new Date().toISOString(),
                    ai_checked_at: new Date().toISOString(),
                };
                this._scanMode = "idle";
                this._step = "details";
                this._captureStage = "front";
                this._frontImageRaw = "";
            }
            else {
                // Show specific error from backend if available
                const errorDetail = result.error || t("addWine.error.unknown_error");
                this._error = t("addWine.error.label_failed", { error: errorDetail });
                console.error("Wine Cellar: label recognition failed:", errorDetail);
            }
        }
        catch (err) {
            if (session !== this._session)
                return;
            const msg = err?.message || String(err);
            console.error("Wine Cellar: label recognition error:", msg);
            this._error = t("addWine.error.label_error", { error: msg });
        }
        this._labelLoading = false;
    }
    _goToStep(step) {
        this._step = step;
    }
    _updateField(field, value) {
        this._wineData = { ...this._wineData, [field]: value };
    }
    _zoneUsage(sr) {
        const cabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
        const container = {
            cabinetId: this._wineData.cabinet_id || "",
            kind: "zone",
            zone: `storage-${sr.row}`,
            row: null,
            col: null,
        };
        return containerUsage(container, cabinet, this.wines);
    }
    _selectZone(sr) {
        // Adding a bottle used to append past the end of a full bin, silently
        // growing it beyond its configured capacity. Refuse instead, the way
        // drag-and-drop and paste already do.
        const { used, capacity, nextDepth, full } = this._zoneUsage(sr);
        if (full) {
            this._error = sr.name
                ? t("addWine.error.bin_full", { name: sr.name, used, capacity })
                : sr.type === "box"
                    ? t("addWine.error.unnamed_box_full", { used, capacity })
                    : t("addWine.error.unnamed_bin_full", { used, capacity });
            return;
        }
        this._error = "";
        this._wineData = {
            ...this._wineData,
            zone: `storage-${sr.row}`,
            row: null,
            col: null,
            depth: nextDepth,
        };
    }
    // Send the bottle to a container the suggestion strip proposed, landing on
    // its first free depth.
    _applyContainer(c) {
        const cabinet = this.cabinets.find((cab) => cab.id === c.cabinetId);
        const patch = placementIn(c, cabinet, this.wines);
        if (!patch) {
            this._error = t("addWine.error.container_full", { name: containerLabel(c, this.cabinets) });
            return;
        }
        this._error = "";
        this._wineData = { ...this._wineData, ...patch };
    }
    _planSlots(count) {
        return planSlots(this._wineData, this.cabinets, this.wines, count);
    }
    // Free space at the chosen destination; null when there is no limit.
    _availableSlots() {
        const free = freeAt(this._wineData, this.cabinets, this.wines);
        return Number.isFinite(free) ? free : null;
    }
    _setQuantity(value) {
        const available = this._availableSlots();
        const max = available === null ? 99 : Math.max(1, Math.min(99, available));
        this._quantity = Math.max(1, Math.min(max, Math.round(value) || 1));
    }
    async _addWine() {
        this._loading = true;
        try {
            if (this.buyListMode) {
                await this.hass.callWS({
                    type: "wine_cellar/add_to_buy_list",
                    wine: this._wineData,
                });
                this.dispatchEvent(new CustomEvent("buy-list-updated", { bubbles: true, composed: true }));
            }
            else {
                const slots = this._planSlots(this._quantity);
                if (!slots.length) {
                    this._error = t("addWine.error.no_free_slot");
                    this._loading = false;
                    return;
                }
                // Each bottle is added at its own slot, so identical bottles never
                // stack on top of each other.
                const addedIds = [];
                for (let i = 0; i < slots.length; i++) {
                    this._addProgress = i + 1;
                    const result = await this.hass.callWS({
                        type: "wine_cellar/add_wine",
                        wine: { ...this._wineData, ...slots[i] },
                    });
                    if (result?.wine?.id)
                        addedIds.push(result.wine.id);
                }
                // A bin is a pile: what you just put in sits on top, so the new
                // bottles take the first slots and the rest shift down. One call
                // renumbers the bin; listing only the new ids is enough, the backend
                // appends the others in their existing order.
                if (this._wineData.zone && addedIds.length) {
                    await this.hass.callWS({
                        type: "wine_cellar/reorder_zone",
                        cabinet_id: this._wineData.cabinet_id,
                        zone: this._wineData.zone,
                        wine_ids: addedIds,
                    });
                }
                this.dispatchEvent(new CustomEvent("wine-added", { bubbles: true, composed: true }));
            }
            this._close();
        }
        catch (err) {
            this._error = this.buyListMode ? t("addWine.error.add_buy_list_failed") : t("addWine.error.add_wine_failed");
        }
        this._addProgress = 0;
        this._loading = false;
    }
    async _quickAddToBuyList() {
        if (!this._wineData.name)
            return;
        this._loading = true;
        try {
            await this.hass.callWS({
                type: "wine_cellar/add_to_buy_list",
                wine: this._wineData,
            });
            this.dispatchEvent(new CustomEvent("buy-list-updated", { bubbles: true, composed: true }));
            this._close();
        }
        catch (err) {
            this._error = t("addWine.error.add_buy_list_failed");
        }
        this._loading = false;
    }
    _renderStepIndicator() {
        const currentIdx = this._steps.indexOf(this._step);
        return b `
      <div class="step-indicator">
        ${this._steps.map((s, i) => b `
            <div
              class="step-dot ${i === currentIdx ? "active" : ""} ${i < currentIdx ? "done" : ""}"
            ></div>
          `)}
      </div>
    `;
    }
    _renderScanStep() {
        // Barcode camera mode
        if (this._scanMode === "barcode") {
            return b `
        <div class="scan-section">
          <barcode-scanner
            .active=${true}
            @barcode-detected=${this._onBarcodeDetected}
            @scanner-error=${(e) => { this._error = e.detail.error; this._scanMode = "idle"; }}
          ></barcode-scanner>
          ${this._loading
                ? b `<div class="label-loading"><span class="loading-spinner"></span><div style="margin-top: 8px">${t("addWine.scan.looking_up_barcode")}</div></div>`
                : A}
          ${this._error ? b `<div class="error-msg">${this._error}</div>` : A}
          <div class="camera-actions">
            <button class="btn btn-outline" @click=${() => { this._scanMode = "idle"; this._error = ""; }}>${t("addWine.scan.cancel_scan")}</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-outline" @click=${this._close}>${t("common.cancel")}</button>
        </div>
      `;
        }
        // Label camera mode
        if (this._scanMode === "label") {
            return b `
        <div class="scan-section">
          ${this._labelLoading
                ? b `
                <div class="label-loading">
                  <span class="loading-spinner"></span>
                  <div style="margin-top: 8px">${t("addWine.scan.analyzing_label")}</div>
                </div>
              `
                : this._showBackPrompt
                    ? b `
                  <div style="text-align:center;padding:24px 12px">
                    <div style="font-size:2em;margin-bottom:8px">✅</div>
                    <div style="margin-bottom:12px;font-weight:500">${t("addWine.scan.front_captured")}</div>
                    <p style="font-size:0.85em;color:var(--wc-text-secondary);margin-bottom:16px">
                      ${t("addWine.scan.back_prompt")}
                    </p>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                      <button class="btn btn-primary" @click=${() => { this._showBackPrompt = false; this._captureStage = "back"; }}>📷 ${t("addWine.scan.add_back_photo")}</button>
                      <button class="btn btn-outline" @click=${() => this._finishLabelScan()}>${t("addWine.scan.skip_front_only")}</button>
                    </div>
                  </div>
                `
                    : b `
                  ${this._captureStage === "back"
                        ? b `<div class="hint" style="text-align:center;margin-bottom:6px">${t("addWine.scan.photograph_back")}</div>`
                        : A}
                  <label-camera
                    .active=${true}
                    @photo-captured=${this._onLabelPhotoCaptured}
                  ></label-camera>
                `}
          ${this._error ? b `<div class="error-msg">${this._error}</div>` : A}
          <div class="camera-actions">
            <button class="btn btn-outline" @click=${() => {
                this._scanMode = "idle";
                this._error = "";
                this._labelLoading = false;
                this._showBackPrompt = false;
                this._captureStage = "front";
                this._frontImageRaw = "";
            }}>${t("common.cancel")}</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-outline" @click=${this._close}>${t("common.cancel")}</button>
        </div>
      `;
        }
        // Idle mode - show options
        return b `
      <div class="scan-section">
        <div class="scan-options">
          <button class="scan-option" @click=${() => { this._scanMode = "barcode"; this._error = ""; }}>
            <span class="scan-option-icon">📷</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${t("addWine.scan.scan_barcode")}</div>
              <div class="scan-option-desc">${t("addWine.scan.scan_barcode_desc")}</div>
            </div>
          </button>

          <button
            class="scan-option ${this._hasGemini ? "" : "disabled"}"
            @click=${() => this._hasGemini && (() => { this._scanMode = "label"; this._error = ""; })()}
            title=${this._hasGemini ? "" : t("addWine.scan.recognize_label_needs_key_title")}
          >
            <span class="scan-option-icon">🤖</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${t("addWine.scan.recognize_label")}</div>
              <div class="scan-option-desc">
                ${this._hasGemini
            ? t("addWine.scan.recognize_label_desc")
            : t("addWine.scan.recognize_label_needs_key")}
              </div>
            </div>
          </button>
        </div>

        <div class="or-divider">${t("addWine.scan.or_enter_manually")}</div>

        <div class="barcode-input-row">
          <input
            type="text"
            placeholder=${t("addWine.scan.barcode_placeholder")}
            .value=${this._barcode}
            @input=${(e) => (this._barcode = e.target.value)}
            @keypress=${(e) => e.key === "Enter" && this._lookupBarcode()}
          />
          <button class="btn btn-primary" @click=${this._lookupBarcode}>
            ${this._loading
            ? b `<span class="loading-spinner"></span>`
            : t("addWine.scan.look_up")}
          </button>
        </div>

        ${this._lookupResult
            ? b `
              <div class="lookup-result">
                <div class="result-name">${this._lookupResult.name}</div>
                <div class="result-detail">
                  ${this._lookupResult.winery}
                  ${this._lookupResult.vintage
                ? ` · ${this._lookupResult.vintage}`
                : ""}
                </div>
              </div>
            `
            : A}

        <div class="or-divider">${t("addWine.scan.or_search_by_name")}</div>

        <div class="barcode-input-row">
          <input
            class="search-input"
            type="text"
            placeholder=${t("addWine.scan.search_placeholder")}
            @keypress=${(e) => e.key === "Enter" && this._searchWine()}
          />
          <button class="btn btn-outline" @click=${this._searchWine}>
            ${this._loading
            ? b `<span class="loading-spinner"></span>`
            : t("addWine.scan.search")}
          </button>
        </div>

        ${this._searchResults.length > 0
            ? b `
              <div class="search-results">
                <div class="search-results-label">
                  ${tn("addWine.scan.results", this._searchResults.length)}
                </div>
                ${this._searchResults.map((item) => b `
                    <button
                      class="search-result-item"
                      @click=${() => this._selectSearchResult(item)}
                    >
                      ${item.image_url
                ? b `<img class="search-result-thumb" src="${item.image_url}" alt="" />`
                : b `<div class="search-result-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.2em;">🍷</div>`}
                      <div class="search-result-info">
                        <div class="search-result-name">${item.name || t("common.unknown")}</div>
                        <div class="search-result-meta">
                          ${item.winery || ""}${item.vintage ? ` · ${item.vintage}` : ""}${item.region ? ` · ${item.region}` : ""}
                        </div>
                      </div>
                      ${item.rating
                ? b `<span class="search-result-rating">★ ${item.rating.toFixed(1)}</span>`
                : A}
                    </button>
                  `)}
              </div>
            `
            : A}

        ${this._error
            ? b `<div class="error-msg">${this._error}</div>`
            : A}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${this._close}>${t("common.cancel")}</button>
        <button
          class="btn btn-outline"
          @click=${() => this._goToStep("details")}
        >
          ${t("addWine.scan.skip_manual")}
        </button>
      </div>
    `;
    }
    _renderDetailsStep() {
        return b `
      <div class="dialog-body">
        <div class="form-group">
          <label>${t("addWine.field.name_required")}</label>
          <input
            type="text"
            .value=${this._wineData.name || ""}
            @input=${(e) => this._updateField("name", e.target.value)}
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("addWine.field.winery")}</label>
            <input
              type="text"
              .value=${this._wineData.winery || ""}
              @input=${(e) => this._updateField("winery", e.target.value)}
            />
          </div>
          <div class="form-group">
            <label>${t("addWine.field.vintage")}</label>
            <input
              type="number"
              .value=${this._wineData.vintage?.toString() || ""}
              @input=${(e) => this._updateField("vintage", parseInt(e.target.value) || null)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("addWine.field.type")}</label>
            <select
              @change=${(e) => this._updateField("type", e.target.value)}
            >
              ${WINE_TYPES.map((type) => [type, wineTypeLabel(type)]).map(([value, label]) => b `<option value=${value} ?selected=${(this._wineData.type || "red") === value}>${label}</option>`)}
            </select>
          </div>
          <div class="form-group">
            <label>${t("addWine.field.purchase_price")}</label>
            <input
              type="number"
              step="0.01"
              .value=${this._wineData.price?.toString() || ""}
              @input=${(e) => this._updateField("price", parseFloat(e.target.value) || null)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("addWine.field.current_value")}</label>
            <input
              type="number"
              step="0.01"
              .value=${this._wineData.retail_price?.toString() || ""}
              @input=${(e) => this._updateField("retail_price", parseFloat(e.target.value) || null)}
            />
          </div>
          <div class="form-group">
            <label>${t("addWine.field.region")}</label>
            <input
              type="text"
              .value=${this._wineData.region || ""}
              @input=${(e) => this._updateField("region", e.target.value)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("addWine.field.country")}</label>
            <input
              type="text"
              .value=${this._wineData.country || ""}
              @input=${(e) => this._updateField("country", e.target.value)}
            />
          </div>
        </div>

        <div class="form-group">
          <label>${grapeFieldLabel(this._wineData.type)}</label>
          <input
            type="text"
            .value=${this._wineData.grape_variety || ""}
            @input=${(e) => this._updateField("grape_variety", e.target.value)}
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${t("addWine.field.purchase_date")}</label>
            <input
              type="date"
              .value=${this._wineData.purchase_date || ""}
              @input=${(e) => this._updateField("purchase_date", e.target.value)}
            />
          </div>
          <div class="form-group">
            <label>${t("addWine.field.drink_by")}</label>
            <input
              type="text"
              placeholder=${t("addWine.field.drink_by_placeholder")}
              .value=${this._wineData.drink_by || ""}
              @input=${(e) => this._updateField("drink_by", e.target.value)}
            />
          </div>
        </div>

        <div class="form-group">
          <label>${t("addWine.field.notes")}</label>
          <textarea
            .value=${this._wineData.notes || ""}
            @input=${(e) => this._updateField("notes", e.target.value)}
          ></textarea>
        </div>

        <div class="rating-section">
          <div class="rating-label">${t("addWine.field.my_rating")}</div>
          <star-rating
            .value=${this._wineData.user_rating || 0}
            @rating-change=${(e) => this._updateField("user_rating", e.detail.value || null)}
          ></star-rating>
        </div>
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => this._goToStep("scan")}>
          ← ${t("common.back")}
        </button>
        ${!this.buyListMode
            ? b `
              <button
                class="btn btn-primary"
                style="background: #e65100;"
                @click=${this._quickAddToBuyList}
                ?disabled=${!this._wineData.name || this._loading}
                title=${t("addWine.buy_list_title")}
              >
                ${this._loading ? b `<span class="loading-spinner"></span>` : `🛒 ${t("addWine.buy_list")}`}
              </button>
            `
            : A}
        <button
          class="btn btn-primary"
          @click=${() => this._goToStep(this.buyListMode ? "confirm" : "location")}
          ?disabled=${!this._wineData.name}
        >
          ${t("common.next")} →
        </button>
      </div>
    `;
    }
    // Destinations deduced from where this bottle's relatives already sit. The
    // cellar has no declared zone rules, so its own layout is the only signal:
    // every suggestion says which bottles are already there and why they match.
    _renderSuggestions() {
        const suggestions = suggestDestinations(this._wineData, this.wines, this.cabinets, 3);
        if (!suggestions.length)
            return A;
        const current = containerOf(this._wineData);
        const spaceText = (s) => {
            if (s.usage.full)
                return t("addWine.suggest.full", { used: s.usage.used, capacity: s.usage.capacity });
            if (!Number.isFinite(s.usage.free))
                return t("addWine.suggest.room");
            return tn("addWine.suggest.free", s.usage.free);
        };
        // The sentence around the "split into" button: {target} marks where the
        // button goes, so translations can place it anywhere in the sentence.
        const alternativeText = (free) => t("addWine.suggest.alternative", { free: tn("addWine.suggest.free", free) }).split("{target}");
        return b `
      <div class="suggest-strip">
        <div class="suggest-title">${t("addWine.suggest.title")}</div>
        ${suggestions.map((s) => {
            const selected = !!current && sameContainer(current, s.container);
            return b `
            <button
              class="suggest-item ${s.usage.full ? "full" : ""} ${selected ? "selected" : ""}"
              ?disabled=${s.usage.full}
              @click=${() => this._applyContainer(s.container)}
            >
              <span class="suggest-where">${s.label}</span>
              <span class="suggest-why">${s.reason}</span>
              <span class="suggest-space ${s.usage.full || s.usage.free <= 1 ? "tight" : ""}">
                ${spaceText(s)}
              </span>
            </button>
            ${s.alternative
                ? (() => {
                    const [before, after] = alternativeText(s.alternative.free);
                    return b `
                    <div class="suggest-alt">
                      ${before}<button @click=${() => this._applyContainer(s.alternative.container)}>
                        ${s.alternative.label}
                      </button>${after}
                    </div>
                  `;
                })()
                : A}
          `;
        })}
      </div>
    `;
    }
    _renderLocationStep() {
        const selectedCabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
        const zones = selectedCabinet?.storage_rows || [];
        const hasZone = !!this._wineData.zone;
        return b `
      <div class="dialog-body">
        <div style="font-weight: 500; margin-bottom: 8px">${t("addWine.location.title")}</div>
        <div style="font-size: 0.85em; color: var(--wc-text-secondary); margin-bottom: 12px">
          ${t("addWine.location.hint")}
        </div>

        ${this._renderSuggestions()}

        <div class="location-grid">
          ${this.cabinets.map((cab) => b `
              <div
                class="location-cabinet ${this._wineData.cabinet_id === cab.id ? "selected" : ""}"
                @click=${() => {
            this._wineData = { ...this._wineData, cabinet_id: cab.id, row: null, col: null, zone: "" };
        }}
              >
                <div class="cab-name">${cab.name}</div>
                <div class="cab-info">${t("addWine.location.cabinet_slots", { rows: cab.rows, cols: cab.cols })}</div>
              </div>
            `)}
        </div>

        ${selectedCabinet && zones.length > 0 ? b `
          <div style="margin-top:12px">
            <label style="display:block;font-size:0.8em;color:var(--wc-text-secondary);margin-bottom:6px">${t("addWine.location.zone_label")}</label>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button
                class="btn ${!hasZone ? "btn-primary" : "btn-outline"}"
                style="font-size:0.8em;padding:6px 10px"
                @click=${() => this._updateField("zone", "")}
              >${t("addWine.location.no_zone")}</button>
              ${zones.map((sr) => {
            const usage = this._zoneUsage(sr);
            const selected = this._wineData.zone === `storage-${sr.row}`;
            return b `
                  <button
                    class="btn ${selected ? "btn-primary" : "btn-outline"}"
                    style="font-size:0.8em;padding:6px 10px${usage.full ? ";opacity:0.5" : ""}"
                    title=${usage.full ? t("addWine.location.zone_full_title") : ""}
                    @click=${() => this._selectZone(sr)}
                  >
                    ${sr.name || (sr.type === "box" ? t("location.box") : t("location.bulk_bin"))}
                    <span style="opacity:0.75">${usage.used}/${usage.capacity}</span>
                  </button>
                `;
        })}
            </div>
          </div>
        ` : A}

        ${this._wineData.cabinet_id && !hasZone
            ? b `
              <div class="pos-inputs">
                <div class="form-group">
                  <label>${t("addWine.location.row")}</label>
                  <input
                    type="number"
                    min="1"
                    .value=${this._wineData.row != null ? (this._wineData.row + 1).toString() : ""}
                    @input=${(e) => this._updateField("row", parseInt(e.target.value) - 1)}
                  />
                </div>
                <div class="form-group">
                  <label>${t("addWine.location.column")}</label>
                  <input
                    type="number"
                    min="1"
                    .value=${this._wineData.col != null ? (this._wineData.col + 1).toString() : ""}
                    @input=${(e) => this._updateField("col", parseInt(e.target.value) - 1)}
                  />
                </div>
              </div>
            `
            : A}
        ${this._error ? b `<div class="error-msg">${this._error}</div>` : A}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => this._goToStep("details")}>
          ← ${t("common.back")}
        </button>
        <button class="btn btn-primary" @click=${() => this._onLocationNext()}>
          ${t("common.next")} →
        </button>
      </div>
    `;
    }
    _onLocationNext() {
        const d = this._wineData;
        // A cabinet with no zone and no complete row/col is a wine with no
        // findable position — it silently vanishes (assigned to the cabinet,
        // but rendered nowhere). Catch that here instead of at save time.
        if (d.cabinet_id && !d.zone && (d.row == null || d.col == null || isNaN(d.row) || isNaN(d.col))) {
            this._error = t("addWine.error.no_position");
            return;
        }
        const cabinet = this.cabinets.find((c) => c.id === d.cabinet_id);
        if (cabinet && !d.zone && d.row != null && d.col != null) {
            if (d.row < 0 || d.row >= cabinet.rows || d.col < 0 || d.col >= rowWidth(cabinet, d.row)) {
                this._error = t("addWine.error.outside_rack", { rack: cabinet.name, rows: cabinet.rows, cols: cabinet.cols });
                return;
            }
            const isStorageRow = (cabinet.storage_rows || []).some((sr) => sr.row === d.row);
            if (isStorageRow) {
                this._error = t("addWine.error.storage_row");
                return;
            }
            // Stack behind whatever is already in the slot, up to the rack's depth,
            // instead of landing on top of another bottle at depth 0.
            const occupied = new Set(this.wines
                .filter((w) => w.cabinet_id === d.cabinet_id && w.row === d.row && w.col === d.col)
                .map((w) => w.depth || 0));
            const rackDepth = cabinet.depth || 1;
            let depth = 0;
            while (occupied.has(depth))
                depth++;
            if (depth >= rackDepth) {
                this._error = t("addWine.error.slot_full", {
                    row: d.row + 1,
                    col: d.col + 1,
                    used: occupied.size,
                    depth: rackDepth,
                });
                return;
            }
            this._wineData = { ...this._wineData, depth };
        }
        this._error = "";
        this._goToStep("confirm");
    }
    _renderQuantityPicker() {
        const available = this._availableSlots();
        const max = available === null ? 99 : Math.max(1, Math.min(99, available));
        const destination = this._wineData.cabinet_id
            ? this._planSlots(this._quantity)
            : null;
        return b `
      <div class="qty-row">
        <span class="qty-label">${t("addWine.confirm.qty_label")}</span>
        <div class="qty-stepper">
          <button
            class="qty-btn"
            ?disabled=${this._quantity <= 1}
            @click=${() => this._setQuantity(this._quantity - 1)}
          >−</button>
          <input
            class="qty-input"
            type="number"
            min="1"
            max=${max}
            .value=${String(this._quantity)}
            @change=${(e) => this._setQuantity(Number(e.target.value))}
          />
          <button
            class="qty-btn"
            ?disabled=${this._quantity >= max}
            @click=${() => this._setQuantity(this._quantity + 1)}
          >+</button>
        </div>
      </div>
      <div class="qty-hint">
        ${available === null
            ? t("addWine.confirm.qty_unassigned")
            : available === 0
                ? t("addWine.confirm.qty_destination_full")
                : b `${tn("addWine.confirm.qty_free_here", available)}
              ${destination && destination.length > 1
                    ? tn("addWine.confirm.qty_consecutive", destination.length)
                    : ""}`}
      </div>
    `;
    }
    _renderConfirmStep() {
        const cabinetName = this.cabinets.find((c) => c.id === this._wineData.cabinet_id)?.name ||
            t("location.unassigned");
        const zoneCabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
        const zoneRow = this._wineData.zone
            ? zoneCabinet?.storage_rows.find((sr) => `storage-${sr.row}` === this._wineData.zone)
            : undefined;
        const posLabel = zoneRow
            ? zoneRow.name || (zoneRow.type === "box" ? t("location.box") : t("location.bulk_bin"))
            : this._wineData.row != null && this._wineData.col != null
                ? t("addWine.confirm.position_grid", {
                    row: (this._wineData.row ?? 0) + 1,
                    col: (this._wineData.col ?? 0) + 1,
                })
                : t("addWine.confirm.not_specified");
        return b `
      <div class="dialog-body">
        <div style="font-weight: 500; margin-bottom: 12px">${t("addWine.confirm.title")}</div>

        <div class="confirm-summary">
          <div class="summary-row">
            <span class="summary-label">${t("addWine.field.name")}</span>
            <span class="summary-value">${this._wineData.name}</span>
          </div>
          ${this._wineData.winery
            ? b `
                <div class="summary-row">
                  <span class="summary-label">${t("addWine.field.winery")}</span>
                  <span class="summary-value">${this._wineData.winery}</span>
                </div>
              `
            : A}
          ${this._wineData.vintage
            ? b `
                <div class="summary-row">
                  <span class="summary-label">${t("addWine.field.vintage")}</span>
                  <span class="summary-value">${this._wineData.vintage}</span>
                </div>
              `
            : A}
          <div class="summary-row">
            <span class="summary-label">${t("addWine.field.type")}</span>
            <span class="summary-value">
              ${wineTypeLabel(this._wineData.type || "red")}
            </span>
          </div>
          ${this.buyListMode
            ? A
            : b `
                <div class="summary-row">
                  <span class="summary-label">${t("addWine.field.cabinet")}</span>
                  <span class="summary-value">${cabinetName}</span>
                </div>
                <div class="summary-row">
                  <span class="summary-label">${t("addWine.field.position")}</span>
                  <span class="summary-value">${posLabel}</span>
                </div>
              `}
          ${this._wineData.user_rating
            ? b `
                <div class="summary-row">
                  <span class="summary-label">${t("addWine.field.my_rating")}</span>
                  <span class="summary-value">${t("addWine.confirm.rating_value", { rating: this._wineData.user_rating })}</span>
                </div>
              `
            : A}
        </div>

        ${this.buyListMode ? A : this._renderQuantityPicker()}

        ${this._error
            ? b `<div class="error-msg">${this._error}</div>`
            : A}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => this._goToStep(this.buyListMode ? "details" : "location")}>
          ← ${t("common.back")}
        </button>
        <button class="btn btn-primary" @click=${this._addWine}>
          ${this._loading
            ? b `<span class="loading-spinner"></span>${this._addProgress && this._quantity > 1
                ? b ` ${this._addProgress}/${this._quantity}`
                : A}`
            : this.buyListMode
                ? t("addWine.confirm.add_to_buy_list")
                : this._quantity > 1
                    ? tn("addWine.confirm.add_bottles", this._quantity)
                    : t("addWine.confirm.add_wine")}
        </button>
      </div>
    `;
    }
    render() {
        if (!this.open)
            return A;
        return b `
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">${this.buyListMode ? t("addWine.title_buy_list") : t("addWine.title")}</div>
          ${this._renderStepIndicator()}
          ${this._step === "scan" ? this._renderScanStep() : A}
          ${this._step === "details" ? this._renderDetailsStep() : A}
          ${this._step === "location" ? this._renderLocationStep() : A}
          ${this._step === "confirm" ? this._renderConfirmStep() : A}
        </div>
      </div>
    `;
    }
};
AddWineDialog.styles = [
    sharedStyles,
    i$3 `
      .step-indicator {
        display: flex;
        justify-content: center;
        gap: 8px;
        padding: 12px 20px;
      }

      .step-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--wc-border);
        transition: all 0.2s;
      }

      .step-dot.active {
        background: var(--wc-primary);
        width: 24px;
        border-radius: 4px;
      }

      .step-dot.done {
        background: var(--wc-primary);
      }

      .scan-section {
        padding: 16px 20px;
      }

      .scan-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 16px;
      }

      .scan-option {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px;
        border: 2px solid rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s;
        background: rgba(255, 255, 255, 0.06);
        color: var(--wc-text);
        text-align: left;
        font-size: 0.95em;
        width: 100%;
      }

      .scan-option:hover {
        border-color: var(--wc-primary);
        background: rgba(255, 255, 255, 0.12);
      }

      .scan-option-icon {
        font-size: 1.5em;
        flex-shrink: 0;
      }

      .scan-option-text {
        flex: 1;
      }

      .scan-option-title {
        font-weight: 600;
        margin-bottom: 2px;
      }

      .scan-option-desc {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .scan-option.disabled {
        opacity: 0.5;
        cursor: default;
      }

      .barcode-input-row {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }

      .barcode-input-row input {
        flex: 1;
        padding: 10px 14px;
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        font-size: 1em;
        text-align: center;
        letter-spacing: 2px;
        background: var(--wc-bg);
        color: var(--wc-text);
        box-sizing: border-box;
      }

      .barcode-input-row input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      .or-divider {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 14px 0;
        color: var(--wc-text-secondary);
        font-size: 0.85em;
      }

      .or-divider::before,
      .or-divider::after {
        content: "";
        flex: 1;
        height: 1px;
        background: var(--wc-border);
      }

      .search-input {
        width: 100%;
        padding: 10px 14px;
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        font-size: 1em;
        box-sizing: border-box;
        background: var(--wc-bg);
        color: var(--wc-text);
      }

      .search-input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      .lookup-result {
        background: rgba(114, 47, 55, 0.05);
        border: 1px solid rgba(114, 47, 55, 0.2);
        border-radius: 10px;
        padding: 12px;
        margin-top: 12px;
        text-align: left;
      }

      .lookup-result .result-name {
        font-weight: 600;
        font-size: 1em;
      }

      .lookup-result .result-detail {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .location-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }

      .suggest-strip {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 14px;
        padding: 10px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        background: rgba(114, 47, 55, 0.04);
      }

      .suggest-title {
        font-size: 0.75em;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--wc-text-secondary);
      }

      .suggest-item {
        display: flex;
        align-items: baseline;
        gap: 8px;
        width: 100%;
        text-align: left;
        font: inherit;
        color: inherit;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-card-bg, transparent);
        padding: 8px 10px;
        cursor: pointer;
        transition: all 0.15s;
      }

      .suggest-item:hover:not(.full) {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.08);
      }

      .suggest-item.selected {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.12);
      }

      .suggest-item.full {
        cursor: default;
        opacity: 0.65;
      }

      .suggest-item.full .suggest-where {
        text-decoration: line-through;
      }

      .suggest-where {
        font-weight: 600;
        font-size: 0.85em;
        white-space: nowrap;
      }

      .suggest-why {
        flex: 1;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
      }

      .suggest-space {
        font-size: 0.75em;
        white-space: nowrap;
        color: var(--wc-text-secondary);
      }

      .suggest-space.tight {
        color: #c62828;
      }

      .suggest-alt {
        margin: -2px 0 2px 10px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .suggest-alt button {
        font: inherit;
        color: var(--wc-primary);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        text-decoration: underline;
      }

      .location-cabinet {
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        padding: 12px;
        text-align: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .location-cabinet:hover {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      .location-cabinet.selected {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.1);
      }

      .location-cabinet .cab-name {
        font-weight: 600;
        font-size: 0.9em;
      }

      .location-cabinet .cab-info {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        margin-top: 4px;
      }

      .pos-inputs {
        display: flex;
        gap: 12px;
        margin-top: 12px;
      }

      .pos-inputs .form-group {
        flex: 1;
      }

      .error-msg {
        color: #c62828;
        font-size: 0.85em;
        margin-top: 8px;
      }

      .loading-spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 2px solid var(--wc-border);
        border-top-color: var(--wc-primary);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .qty-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 14px;
      }

      .qty-label {
        font-size: 0.85em;
        font-weight: 500;
        color: var(--wc-text-secondary);
      }

      .qty-stepper {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .qty-btn {
        width: 32px;
        height: 32px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-bg);
        color: var(--wc-text);
        font-size: 1.1em;
        line-height: 1;
        cursor: pointer;
      }

      .qty-btn:hover:not(:disabled) {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
      }

      .qty-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .qty-input {
        width: 56px;
        padding: 6px 4px;
        text-align: center;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-bg);
        color: var(--wc-text);
        font-size: 1em;
        font-weight: 600;
      }

      .qty-hint {
        margin-top: 6px;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .confirm-summary {
        background: rgba(128, 128, 128, 0.08);
        border-radius: 10px;
        padding: 16px;
      }

      .confirm-summary .summary-row {
        display: flex;
        justify-content: space-between;
        padding: 4px 0;
        font-size: 0.9em;
      }

      .confirm-summary .summary-label {
        color: var(--wc-text-secondary);
      }

      .confirm-summary .summary-value {
        font-weight: 500;
      }

      .label-loading {
        text-align: center;
        padding: 20px;
      }

      .label-loading .loading-spinner {
        width: 32px;
        height: 32px;
        border-width: 3px;
      }

      .camera-actions {
        display: flex;
        gap: 8px;
        justify-content: center;
        padding: 8px 0;
      }

      .rating-section {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--wc-border);
      }

      .rating-label {
        font-size: 0.85em;
        font-weight: 500;
        color: var(--wc-text-secondary);
        margin-bottom: 6px;
      }

      .search-results {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 280px;
        overflow-y: auto;
      }

      .search-results-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-bottom: 2px;
      }

      .search-result-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.15s;
        background: transparent;
        text-align: left;
        color: var(--wc-text);
        width: 100%;
        box-sizing: border-box;
      }

      .search-result-item:hover {
        border-color: var(--wc-primary);
        background: var(--wc-hover);
      }

      .search-result-thumb {
        width: 36px;
        height: 48px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
        background: rgba(128, 128, 128, 0.1);
      }

      .search-result-info {
        flex: 1;
        min-width: 0;
      }

      .search-result-name {
        font-weight: 600;
        font-size: 0.9em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .search-result-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .search-result-rating {
        font-size: 0.8em;
        font-weight: 600;
        color: #f5a623;
        flex-shrink: 0;
      }
    `,
];
__decorate([
    n({ type: Boolean })
], AddWineDialog.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "cabinets", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "wines", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "preselectedCabinet", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "preselectedRow", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "preselectedCol", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "preselectedZone", void 0);
__decorate([
    n({ attribute: false })
], AddWineDialog.prototype, "preselectedDepth", void 0);
__decorate([
    n({ type: Boolean })
], AddWineDialog.prototype, "buyListMode", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_step", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_scanMode", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_barcode", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_loading", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_quantity", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_addProgress", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_lookupResult", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_wineData", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_error", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_hasGemini", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_labelLoading", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_captureStage", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_frontImageRaw", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_showBackPrompt", void 0);
__decorate([
    r()
], AddWineDialog.prototype, "_searchResults", void 0);
AddWineDialog = __decorate([
    t$1("add-wine-dialog")
], AddWineDialog);

let WineSearchBar = class WineSearchBar extends i {
    constructor() {
        super(...arguments);
        this.value = "";
        this.filter = "all";
    }
    _onInput(e) {
        const value = e.target.value;
        this.dispatchEvent(new CustomEvent("search-change", {
            detail: { query: value, filter: this.filter },
            bubbles: true,
            composed: true,
        }));
    }
    // Emptying the field by hand is fiddly on a phone even once it is wide
    // enough to see. One tap, and the caret stays where the user can keep typing.
    _clear() {
        this.dispatchEvent(new CustomEvent("search-change", {
            detail: { query: "", filter: this.filter },
            bubbles: true,
            composed: true,
        }));
        const input = this.shadowRoot?.querySelector("input");
        if (input) {
            input.value = "";
            input.focus();
        }
    }
    _onFilterChange(filter) {
        this.filter = filter;
        const input = this.shadowRoot?.querySelector("input");
        this.dispatchEvent(new CustomEvent("search-change", {
            detail: { query: input?.value || "", filter },
            bubbles: true,
            composed: true,
        }));
    }
    render() {
        const filters = [
            { id: "all", label: t("common.all") },
            ...WINE_TYPES.map((type) => ({ id: type, label: wineTypeLabel(type) })),
        ];
        return b `
      <div class="search-container">
        <div class="search-input-wrapper">
          <span class="search-icon">🔍</span>
          <input
            type="search"
            placeholder=${t("search.placeholder")}
            enterkeyhint="search"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${this.value}
            @input=${this._onInput}
          />
          ${this.value
            ? b `
                <button class="search-clear" title=${t("search.clear")} aria-label=${t("search.clear")} @click=${this._clear}>
                  ✕
                </button>
              `
            : A}
        </div>
        <div class="filter-chips">
          ${filters.map((f) => b `
              <button
                class="chip ${this.filter === f.id ? "active" : ""}"
                @click=${() => this._onFilterChange(f.id)}
              >
                ${f.label}
              </button>
            `)}
        </div>
      </div>
    `;
    }
};
WineSearchBar.styles = [
    sharedStyles,
    i$3 `
      :host {
        display: block;
      }

      /* The chips and the field used to share one non-wrapping row. Six chips
         that refuse to break left the input 46px wide on a phone, of which two
         were usable for text. The field keeps a floor and the chips drop to
         their own line rather than crushing it. */
      .search-container {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 16px 8px;
        align-items: center;
      }

      .search-input-wrapper {
        flex: 1 1 220px;
        min-width: 0;
        position: relative;
      }

      .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--wc-text-secondary);
        font-size: 0.9em;
        pointer-events: none;
      }

      input {
        width: 100%;
        padding: 8px 38px 8px 32px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        font-size: 0.9em;
        background: var(--wc-bg);
        color: var(--wc-text);
        box-sizing: border-box;
        transition: border-color 0.2s;
      }

      input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      /* Safari zooms the whole page when a focused field computes under 16px,
         which is the other half of "the search box is unusable on my phone".
         Touch pointers only, so the desktop field keeps its size. */
      @media (pointer: coarse) {
        input {
          font-size: 16px;
        }
      }

      /* One clear button, ours: WebKit's own only appears on some platforms
         and would sit on top of this one where it does. */
      input::-webkit-search-cancel-button,
      input::-webkit-search-decoration {
        -webkit-appearance: none;
        appearance: none;
      }

      /* 30px rather than the icon's visual size: this is a thumb target on the
         device where the field was unusable in the first place. */
      .search-clear {
        position: absolute;
        right: 5px;
        top: 50%;
        transform: translateY(-50%);
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.8em;
        line-height: 1;
        cursor: pointer;
        padding: 0;
      }

      .search-clear:hover {
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-text);
      }

      .filter-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }

      .chip {
        padding: 4px 10px;
        border-radius: 14px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.75em;
        transition: all 0.2s;
        white-space: nowrap;
      }

      .chip:hover {
        background: rgba(114, 47, 55, 0.08);
      }

      .chip.active {
        background: var(--wc-primary);
        color: #fff;
        border-color: var(--wc-primary);
      }
    `,
];
__decorate([
    n({ type: String })
], WineSearchBar.prototype, "value", void 0);
__decorate([
    n({ type: String })
], WineSearchBar.prototype, "filter", void 0);
WineSearchBar = __decorate([
    t$1("wine-search-bar")
], WineSearchBar);

var RackSettingsDialog_1;
// Largest rack the editor offers; matches the backend's _CABINET_LIMITS.
const MAX_GRID = 50;
// Default name of a new storage row of the given type.
function storageRowTypeLabel(type) {
    return type === "box" ? t("rack.type_box") : t("rack.type_bulk");
}
// Translated text with some {markers} replaced by templates (e.g. a bold
// word), so the sentence stays whole for translators.
function withMarkup(text, parts) {
    return text.split(/(\{\w+\})/).map((piece) => {
        const m = /^\{(\w+)\}$/.exec(piece);
        return m && m[1] in parts ? parts[m[1]] : piece;
    });
}
let RackSettingsDialog = RackSettingsDialog_1 = class RackSettingsDialog extends i {
    constructor() {
        super(...arguments);
        this.open = false;
        this.cabinets = [];
        this.wines = [];
        this._mode = "list";
        this._editCabinet = {};
        this._editStorageRows = [];
        this._deleteCabinet = null;
        this._loading = false;
        this._error = "";
    }
    updated(changedProps) {
        if (changedProps.has("open") && this.open) {
            this._mode = "list";
            this._error = "";
        }
    }
    _close() {
        this._mode = "list";
        this._error = "";
        this.dispatchEvent(new CustomEvent("close"));
    }
    _notifyUpdate() {
        this.dispatchEvent(new CustomEvent("racks-updated", { bubbles: true, composed: true }));
    }
    _winesInCabinet(cabinetId) {
        return this.wines.filter((w) => w.cabinet_id === cabinetId).length;
    }
    // Storage rows that survive the pending row count — a bin on a row that no
    // longer exists is gone, whatever the editor still holds.
    _survivingStorageRows() {
        const newRows = this._editCabinet.rows || 1;
        return this._editStorageRows.filter((sr) => sr.row < newRows);
    }
    static _capacityOf(sr) {
        return sr.type === "box"
            ? (sr.boxes || []).reduce((sum, b) => sum + b, 0)
            : sr.capacity || 0;
    }
    // Every bottle the pending edit would leave without a slot that exists.
    //
    // The warning and the save both read this, so what the user is promised
    // and what actually happens cannot drift apart. It used to consider only
    // rows and columns, which meant three ways of losing a bottle's position
    // went unwarned and unhandled: making a rack shallower, shrinking a bin
    // past its contents, and deleting a bin outright. None of them ever
    // deleted a bottle — they left it pointing at a slot the rack no longer
    // had, counted in the total and drawn nowhere.
    _displacedWines() {
        const cabinetId = this._editCabinet.id;
        if (!cabinetId)
            return [];
        const newRows = this._editCabinet.rows || 1;
        const newCols = this._editCabinet.cols || 8;
        const newDepth = this._editCabinet.depth || 1;
        const rows = this._survivingStorageRows();
        return this.wines.filter((w) => {
            if (w.cabinet_id !== cabinetId)
                return false;
            if (w.zone) {
                const sr = rows.find((s) => `storage-${s.row}` === w.zone);
                if (!sr)
                    return true;
                return (w.depth || 0) >= RackSettingsDialog_1._capacityOf(sr);
            }
            if (w.row == null || w.col == null)
                return false;
            if (w.row >= newRows)
                return true;
            if (w.col >= rowWidth({ cols: newCols, row_cols: this._editCabinet.row_cols }, w.row))
                return true;
            if ((w.depth || 0) >= newDepth)
                return true;
            return rows.some((sr) => sr.row === w.row);
        });
    }
    // ── Stacked shelves (#4): per-row slot counts ─────────────────
    _editRowWidth(row) {
        return rowWidth({ cols: this._editCabinet.cols || 8, row_cols: this._editCabinet.row_cols }, row);
    }
    _setRowWidth(row, width) {
        const cols = this._editCabinet.cols || 8;
        const next = [...(this._editCabinet.row_cols || [])];
        while (next.length <= row)
            next.push(null);
        next[row] = width >= cols ? null : Math.max(1, width);
        this._editCabinet = { ...this._editCabinet, row_cols: next };
    }
    // Bottom grid row full, each grid row above one slot shorter (bins are
    // skipped), so every layer sits in the gaps of the one below.
    _stackRows() {
        const rows = this._editCabinet.rows || 1;
        const cols = this._editCabinet.cols || 8;
        const next = Array.from({ length: rows }, () => null);
        let below = 0;
        for (let r = rows - 1; r >= 0; r--) {
            if (this._isStorageRow(r))
                continue;
            next[r] = below === 0 ? null : Math.max(1, cols - below);
            below++;
        }
        this._editCabinet = { ...this._editCabinet, row_cols: next };
    }
    _flattenRows() {
        this._editCabinet = { ...this._editCabinet, row_cols: [] };
    }
    // What gets saved: one entry per current row, null for full rows, and []
    // when every row is full.
    _normalizedRowCols() {
        const rows = this._editCabinet.rows || 1;
        const out = Array.from({ length: rows }, (_, r) => {
            const w = this._editRowWidth(r);
            return w >= (this._editCabinet.cols || 8) ? null : w;
        });
        return out.some((w) => w !== null) ? out : [];
    }
    _startAdd() {
        this._mode = "add";
        this._error = "";
        this._editCabinet = {
            name: "",
            rows: 1,
            cols: 8,
            depth: 1,
            has_bottom_zone: false,
            bottom_zone_name: "",
        };
        this._editStorageRows = [];
    }
    _startEdit(cabinet) {
        this._mode = "edit";
        this._error = "";
        this._editCabinet = { ...cabinet };
        // Initialize storage rows from cabinet data, ensuring boxes arrays exist
        this._editStorageRows = (cabinet.storage_rows || []).map((sr) => {
            if (sr.type === "box" && !sr.boxes) {
                return { ...sr, boxes: [sr.capacity || 12] };
            }
            return { ...sr };
        });
    }
    _startDelete(cabinet) {
        this._mode = "delete-confirm";
        this._error = "";
        this._deleteCabinet = cabinet;
    }
    _setRowType(row, type) {
        if (type === "slots") {
            // Remove from storage rows
            this._editStorageRows = this._editStorageRows.filter((sr) => sr.row !== row);
        }
        else {
            const existing = this._editStorageRows.find((sr) => sr.row === row);
            const isBox = type === "box";
            const defaultCapacity = isBox ? 12 : 20;
            const newRow = {
                row,
                name: existing?.name || storageRowTypeLabel(type),
                type,
                capacity: defaultCapacity,
                ...(isBox ? { boxes: [12] } : {}),
            };
            if (existing) {
                this._editStorageRows = this._editStorageRows.map((sr) => sr.row === row ? newRow : sr);
            }
            else {
                this._editStorageRows = [...this._editStorageRows, newRow];
            }
        }
    }
    _updateStorageRowName(row, name) {
        this._editStorageRows = this._editStorageRows.map((sr) => sr.row === row ? { ...sr, name } : sr);
    }
    _updateStorageRowCapacity(row, capacity) {
        this._editStorageRows = this._editStorageRows.map((sr) => sr.row === row ? { ...sr, capacity } : sr);
    }
    _updateBoxCount(row, count) {
        this._editStorageRows = this._editStorageRows.map((sr) => {
            if (sr.row !== row || sr.type !== "box")
                return sr;
            const boxes = [...(sr.boxes || [12])];
            while (boxes.length < count)
                boxes.push(12);
            while (boxes.length > count)
                boxes.pop();
            const capacity = boxes.reduce((sum, s) => sum + s, 0);
            return { ...sr, boxes, capacity };
        });
    }
    _updateBoxSize(row, boxIndex, size) {
        this._editStorageRows = this._editStorageRows.map((sr) => {
            if (sr.row !== row || sr.type !== "box")
                return sr;
            const boxes = [...(sr.boxes || [12])];
            boxes[boxIndex] = size;
            const capacity = boxes.reduce((sum, s) => sum + s, 0);
            return { ...sr, boxes, capacity };
        });
    }
    _isStorageRow(row) {
        return this._editStorageRows.some((sr) => sr.row === row);
    }
    _getStorageRow(row) {
        return this._editStorageRows.find((sr) => sr.row === row);
    }
    _addRow() {
        const current = this._editCabinet.rows || 1;
        if (current >= MAX_GRID)
            return;
        this._editCabinet = { ...this._editCabinet, rows: current + 1 };
    }
    _removeRow() {
        const current = this._editCabinet.rows || 1;
        if (current <= 1)
            return;
        const newRows = current - 1;
        // Remove storage row if last row was storage
        this._editStorageRows = this._editStorageRows.filter((sr) => sr.row < newRows);
        this._editCabinet = { ...this._editCabinet, rows: newRows };
    }
    _addCol() {
        const current = this._editCabinet.cols || 1;
        if (current >= MAX_GRID)
            return;
        this._editCabinet = { ...this._editCabinet, cols: current + 1 };
    }
    _removeCol() {
        const current = this._editCabinet.cols || 1;
        if (current <= 1)
            return;
        this._editCabinet = { ...this._editCabinet, cols: current - 1 };
    }
    _addDepth() {
        const current = this._editCabinet.depth || 1;
        if (current >= 6)
            return;
        this._editCabinet = { ...this._editCabinet, depth: current + 1 };
    }
    _removeDepth() {
        const current = this._editCabinet.depth || 1;
        if (current <= 1)
            return;
        this._editCabinet = { ...this._editCabinet, depth: current - 1 };
    }
    async _saveAdd() {
        this._loading = true;
        this._error = "";
        try {
            await this.hass.callWS({
                type: "wine_cellar/add_cabinet",
                cabinet: {
                    name: this._editCabinet.name || t("rack.default_name"),
                    rows: this._editCabinet.rows || 1,
                    cols: this._editCabinet.cols || 8,
                    depth: this._editCabinet.depth || 1,
                    has_bottom_zone: false,
                    bottom_zone_name: "",
                    storage_rows: this._editStorageRows,
                    order: this.cabinets.length,
                    orientation: "vertical",
                    layout: this._editCabinet.layout || "auto",
                    row_cols: this._normalizedRowCols(),
                },
            });
            this._notifyUpdate();
            this._mode = "list";
        }
        catch {
            this._error = t("rack.error_add");
        }
        this._loading = false;
    }
    async _saveEdit() {
        this._loading = true;
        this._error = "";
        try {
            const cabinetId = this._editCabinet.id;
            const newRows = this._editCabinet.rows || 1;
            const newCols = this._editCabinet.cols || 8;
            // Filter out storage rows beyond the new row count
            const validStorageRows = this._survivingStorageRows();
            // Worked out before the rack changes shape: afterwards the old slot
            // is unrecoverable, and this is the same list the warning showed.
            const displaced = this._displacedWines();
            await this.hass.callWS({
                type: "wine_cellar/update_cabinet",
                cabinet_id: cabinetId,
                updates: {
                    name: this._editCabinet.name,
                    rows: newRows,
                    cols: newCols,
                    depth: this._editCabinet.depth || 1,
                    has_bottom_zone: false,
                    bottom_zone_name: "",
                    storage_rows: validStorageRows,
                    orientation: "vertical",
                    layout: this._editCabinet.layout || "auto",
                    row_cols: this._normalizedRowCols(),
                },
            });
            for (const wine of displaced) {
                await this.hass.callWS({
                    type: "wine_cellar/update_wine",
                    wine_id: wine.id,
                    updates: { cabinet_id: "", row: null, col: null, zone: "", depth: 0 },
                });
            }
            this._notifyUpdate();
            this._mode = "list";
        }
        catch {
            this._error = t("rack.error_update");
        }
        this._loading = false;
    }
    async _confirmDelete() {
        if (!this._deleteCabinet)
            return;
        this._loading = true;
        this._error = "";
        try {
            await this.hass.callWS({
                type: "wine_cellar/remove_cabinet",
                cabinet_id: this._deleteCabinet.id,
            });
            this._notifyUpdate();
            this._mode = "list";
            this._deleteCabinet = null;
        }
        catch {
            this._error = t("rack.error_delete");
        }
        this._loading = false;
    }
    async _moveUp(cabinet) {
        const sorted = [...this.cabinets].sort((a, b) => a.order - b.order);
        const idx = sorted.findIndex((c) => c.id === cabinet.id);
        if (idx <= 0)
            return;
        const prev = sorted[idx - 1];
        try {
            await Promise.all([
                this.hass.callWS({
                    type: "wine_cellar/update_cabinet",
                    cabinet_id: cabinet.id,
                    updates: { order: prev.order },
                }),
                this.hass.callWS({
                    type: "wine_cellar/update_cabinet",
                    cabinet_id: prev.id,
                    updates: { order: cabinet.order },
                }),
            ]);
            this._notifyUpdate();
        }
        catch {
            this._error = t("rack.error_reorder");
        }
    }
    async _moveDown(cabinet) {
        const sorted = [...this.cabinets].sort((a, b) => a.order - b.order);
        const idx = sorted.findIndex((c) => c.id === cabinet.id);
        if (idx < 0 || idx >= sorted.length - 1)
            return;
        const next = sorted[idx + 1];
        try {
            await Promise.all([
                this.hass.callWS({
                    type: "wine_cellar/update_cabinet",
                    cabinet_id: cabinet.id,
                    updates: { order: next.order },
                }),
                this.hass.callWS({
                    type: "wine_cellar/update_cabinet",
                    cabinet_id: next.id,
                    updates: { order: cabinet.order },
                }),
            ]);
            this._notifyUpdate();
        }
        catch {
            this._error = t("rack.error_reorder");
        }
    }
    _renderList() {
        const sorted = [...this.cabinets].sort((a, b) => a.order - b.order);
        return b `
      <div class="dialog-body">
        <div class="rack-list">
          ${sorted.map((cab, idx) => {
            const storageCount = (cab.storage_rows || []).length;
            return b `
                <div class="rack-item">
                  <div class="rack-info">
                    <div class="rack-name">${cab.name}</div>
                    <div class="rack-meta">
                      ${(cab.depth || 1) > 1
                ? t("rack.meta_grid_deep", { rows: cab.rows, cols: cab.cols, depth: cab.depth })
                : t("rack.meta_grid", { rows: cab.rows, cols: cab.cols })}
                      · ${tn("common.bottles", this._winesInCabinet(cab.id))}
                      ${storageCount > 0 ? ` · ${tn("rack.meta_storage", storageCount)}` : ""}
                    </div>
                  </div>
                  <div class="rack-actions">
                    <button
                      class="small-btn"
                      @click=${() => this._moveUp(cab)}
                      ?disabled=${idx === 0}
                      title=${t("rack.move_up")}
                    >↑</button>
                    <button
                      class="small-btn"
                      @click=${() => this._moveDown(cab)}
                      ?disabled=${idx === sorted.length - 1}
                      title=${t("rack.move_down")}
                    >↓</button>
                    <button
                      class="small-btn"
                      @click=${() => this._startEdit(cab)}
                    >${t("common.edit")}</button>
                    <button
                      class="small-btn danger"
                      @click=${() => this._startDelete(cab)}
                    >${t("rack.delete_short")}</button>
                  </div>
                </div>
              `;
        })}

          <button class="add-rack-btn" @click=${this._startAdd}>
            ${t("rack.add_rack_button")}
          </button>
        </div>
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${this._close}>${t("common.close")}</button>
      </div>
    `;
    }
    _renderForm() {
        const isEdit = this._mode === "edit";
        const numRows = this._editCabinet.rows || 1;
        const numCols = this._editCabinet.cols || 8;
        const numDepth = this._editCabinet.depth || 1;
        // Which bottles this edit would displace, whichever way it shrinks.
        const displaced = isEdit ? this._displacedWines() : [];
        return b `
      <div class="dialog-body">
        <div class="form-group">
          <label>${t("rack.rack_name")}</label>
          <input
            type="text"
            .value=${this._editCabinet.name || ""}
            @input=${(e) => (this._editCabinet = {
            ...this._editCabinet,
            name: e.target.value,
        })}
          />
        </div>

        <div class="form-group">
          <label>${t("rack.position_label")}</label>
          <select
            .value=${this._editCabinet.layout || "auto"}
            @change=${(e) => (this._editCabinet = {
            ...this._editCabinet,
            layout: e.target.value,
        })}
          >
            <option value="auto">${t("rack.position_auto")}</option>
            <option value="new_line">${t("rack.position_new_line")}</option>
            <option value="full_width">${t("rack.position_full_width")}</option>
          </select>
        </div>

        <!-- Grid Editor -->
        <div class="grid-editor">
          <div class="grid-editor-title">${t("rack.grid_layout")}</div>

          <!-- Stepper controls -->
          <div class="stepper-row">
            <div class="stepper-wrap">
              <div class="stepper-label">${t("rack.rows")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${this._removeRow} ?disabled=${numRows <= 1}>−</button>
                <span class="stepper-value">${numRows}</span>
                <button class="stepper-btn" @click=${this._addRow} ?disabled=${numRows >= MAX_GRID}>+</button>
              </div>
            </div>
            <div class="stepper-wrap">
              <div class="stepper-label">${t("rack.columns")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${this._removeCol} ?disabled=${numCols <= 1}>−</button>
                <span class="stepper-value">${numCols}</span>
                <button class="stepper-btn" @click=${this._addCol} ?disabled=${numCols >= MAX_GRID}>+</button>
              </div>
            </div>
            <div class="stepper-wrap">
              <div class="stepper-label">${t("rack.depth")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${this._removeDepth} ?disabled=${numDepth <= 1}>−</button>
                <span class="stepper-value">${numDepth}</span>
                <button class="stepper-btn" @click=${this._addDepth} ?disabled=${numDepth >= 6}>+</button>
              </div>
            </div>
          </div>

          <!-- Visual grid preview -->
          <div class="grid-preview">
            ${Array.from({ length: numRows }, (_, row) => {
            const isStorage = this._isStorageRow(row);
            const sr = this._getStorageRow(row);
            const typeIcon = sr?.type === "box" ? "📦" : "◇";
            return b `
                <div class="grid-preview-row ${isStorage ? "storage" : ""}">
                  <span class="grid-preview-label">${t("rack.row_short", { n: row + 1 })}</span>
                  ${isStorage
                ? b `<div class="grid-preview-cell"></div><span class="grid-preview-storage-label">${typeIcon} ${sr?.name || t("location.storage")}</span>`
                : Array.from({ length: Math.min(this._editRowWidth(row), 15) }, () => b `<div class="grid-preview-cell"></div>`)}
                  ${!isStorage && this._editRowWidth(row) > 15
                ? b `<span style="font-size:0.65em;color:var(--wc-text-secondary)">+${this._editRowWidth(row) - 15}</span>`
                : A}
                </div>
              `;
        })}
          </div>

          <!-- Row list with type selectors -->
          <div class="row-list">
            ${Array.from({ length: numRows }, (_, row) => {
            const isStorage = this._isStorageRow(row);
            const sr = this._getStorageRow(row);
            const currentType = sr?.type || "slots";
            return b `
                <div class="row-entry ${isStorage ? "storage" : ""}">
                  <span class="row-num">${t("rack.row_short", { n: row + 1 })}</span>
                  <select
                    class="row-type-select"
                    @change=${(e) => {
                const val = e.target.value;
                this._setRowType(row, val);
            }}
                    @click=${(e) => e.stopPropagation()}
                  >
                    <option value="slots" ?selected=${!isStorage}>${t("rack.type_slots")}</option>
                    <option value="bulk" ?selected=${currentType === "bulk"}>${t("rack.type_bulk")}</option>
                    <option value="box" ?selected=${currentType === "box"}>${t("rack.type_box")}</option>
                  </select>
                  ${isStorage
                ? b `
                        <input
                          type="text"
                          class="row-name-input"
                          .value=${sr?.name ?? ""}
                          @input=${(e) => this._updateStorageRowName(row, e.target.value)}
                          @click=${(e) => e.stopPropagation()}
                          placeholder=${t("rack.zone_name_placeholder")}
                        />
                        ${sr?.type === "box"
                    ? b `
                              <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                                <div class="row-cap-stepper">
                                  <button class="stepper-btn-sm" @click=${(e) => { e.stopPropagation(); this._updateBoxCount(row, Math.max(1, (sr?.boxes || [12]).length - 1)); }}>−</button>
                                  <span class="stepper-val-sm">${(sr?.boxes || [12]).length}</span>
                                  <button class="stepper-btn-sm" @click=${(e) => { e.stopPropagation(); this._updateBoxCount(row, Math.min(10, (sr?.boxes || [12]).length + 1)); }}>+</button>
                                </div>
                                ${(sr?.boxes || [12]).map((boxSize, bi) => b `
                                  <select
                                    class="row-cap-select"
                                    @change=${(e) => this._updateBoxSize(row, bi, parseInt(e.target.value))}
                                    @click=${(e) => e.stopPropagation()}
                                  >
                                    ${BOX_SIZES.map((s) => b `<option value=${s} ?selected=${boxSize === s}>${t("rack.box_size", { n: s })}</option>`)}
                                  </select>
                                `)}
                                <span style="font-size:0.7em;color:var(--wc-text-secondary);">= ${sr?.capacity || 12}</span>
                              </div>
                            `
                    : b `
                              <div class="row-cap-stepper">
                                <button class="stepper-btn-sm" @click=${(e) => { e.stopPropagation(); this._updateStorageRowCapacity(row, Math.max(1, (sr?.capacity || 20) - 1)); }}>−</button>
                                <span class="stepper-val-sm">${sr?.capacity || 20}</span>
                                <button class="stepper-btn-sm" @click=${(e) => { e.stopPropagation(); this._updateStorageRowCapacity(row, Math.min(100, (sr?.capacity || 20) + 1)); }}>+</button>
                              </div>
                            `}
                      `
                : b `
                        <div class="row-cap-stepper" title=${t("rack.row_slots_title")}>
                          <button class="stepper-btn-sm" ?disabled=${this._editRowWidth(row) <= 1}
                            @click=${(e) => { e.stopPropagation(); this._setRowWidth(row, this._editRowWidth(row) - 1); }}>−</button>
                          <span class="stepper-val-sm">${this._editRowWidth(row)}</span>
                          <button class="stepper-btn-sm" ?disabled=${this._editRowWidth(row) >= numCols}
                            @click=${(e) => { e.stopPropagation(); this._setRowWidth(row, this._editRowWidth(row) + 1); }}>+</button>
                        </div>
                        <span class="row-type-info">${numDepth > 1
                    ? tn("rack.row_slots_deep", this._editRowWidth(row), { depth: numDepth })
                    : tn("rack.row_slots", this._editRowWidth(row))}</span>
                      `}
                </div>
              `;
        })}
          </div>
          <!-- Use the Rows stepper above to add/remove rows -->
          <div class="stack-actions">
            <button class="btn btn-outline" @click=${this._stackRows}
              title=${t("rack.stacked_shelf_title")}>
              ${t("rack.stacked_shelf")}
            </button>
            <button class="btn btn-outline" @click=${this._flattenRows}
              ?disabled=${!this._normalizedRowCols().length}>
              ${t("rack.all_rows_full_width")}
            </button>
          </div>
        </div>

        ${displaced.length > 0
            ? b `
              <div class="warning-msg">
                ${withMarkup(tn("rack.displaced_warning", displaced.length), {
                unassigned: b `<strong>${t("location.unassigned")}</strong>`,
            })}
                <div class="warning-list">
                  ${displaced.slice(0, 6).map((w) => b `<div>${w.name || t("rack.unnamed_wine")}</div>`)}
                  ${displaced.length > 6
                ? b `<div>${tn("rack.and_more", displaced.length - 6)}</div>`
                : A}
                </div>
              </div>
            `
            : A}

        ${this._error
            ? b `<div class="error-msg" style="color:#ef5350;margin-top:8px">${this._error}</div>`
            : A}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => (this._mode = "list")}>
          ${t("common.cancel")}
        </button>
        <button
          class="btn btn-primary"
          @click=${isEdit ? this._saveEdit : this._saveAdd}
          ?disabled=${this._loading}
        >
          ${this._loading ? t("common.saving") : t("common.save")}
        </button>
      </div>
    `;
    }
    _renderDeleteConfirm() {
        if (!this._deleteCabinet)
            return A;
        const count = this._winesInCabinet(this._deleteCabinet.id);
        return b `
      <div class="dialog-body">
        <div class="delete-info">
          ${withMarkup(t("rack.delete_confirm"), {
            name: b `<strong>${t("rack.quoted_name", { name: this._deleteCabinet.name })}</strong>`,
        })}
          ${count > 0
            ? b `<br /><span class="delete-count"
                >${tn("rack.delete_unassigned", count)}</span
              >`
            : A}
        </div>
        ${this._error
            ? b `<div style="color:#ef5350;font-size:0.85em">${this._error}</div>`
            : A}
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => (this._mode = "list")}>
          ${t("common.cancel")}
        </button>
        <button
          class="btn btn-primary"
          style="background:#c62828"
          @click=${this._confirmDelete}
          ?disabled=${this._loading}
        >
          ${this._loading ? t("rack.deleting") : t("common.delete")}
        </button>
      </div>
    `;
    }
    render() {
        if (!this.open)
            return A;
        const titles = {
            list: t("rack.title_list"),
            add: t("rack.title_add"),
            edit: t("rack.title_edit"),
            "delete-confirm": t("rack.title_delete"),
        };
        return b `
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">${titles[this._mode]}</div>
          ${this._mode === "list" ? this._renderList() : A}
          ${this._mode === "add" || this._mode === "edit"
            ? this._renderForm()
            : A}
          ${this._mode === "delete-confirm"
            ? this._renderDeleteConfirm()
            : A}
        </div>
      </div>
    `;
    }
};
RackSettingsDialog.styles = [
    sharedStyles,
    i$3 `
      .rack-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .rack-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        transition: background 0.2s;
      }

      .rack-item:hover {
        background: var(--wc-hover);
      }

      .rack-info {
        flex: 1;
        min-width: 0;
      }

      .rack-name {
        font-weight: 600;
        font-size: 0.95em;
      }

      .rack-meta {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .rack-actions {
        display: flex;
        gap: 4px;
        align-items: center;
        flex-shrink: 0;
      }

      .small-btn {
        background: transparent;
        border: 1px solid var(--wc-border);
        border-radius: 6px;
        cursor: pointer;
        padding: 4px 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        transition: all 0.2s;
      }

      .small-btn:hover {
        background: var(--wc-hover);
      }

      .small-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }

      .small-btn.danger {
        color: #c62828;
        border-color: rgba(198, 40, 40, 0.3);
      }

      .small-btn.danger:hover {
        background: rgba(198, 40, 40, 0.08);
      }

      .warning-msg {
        background: rgba(255, 152, 0, 0.1);
        border: 1px solid rgba(255, 152, 0, 0.3);
        border-radius: 8px;
        padding: 10px;
        font-size: 0.85em;
        color: #e65100;
        margin-top: 12px;
      }

      .warning-list {
        margin-top: 6px;
        padding-left: 10px;
        font-size: 0.95em;
        opacity: 0.85;
      }

      .delete-info {
        font-size: 0.95em;
        margin: 12px 0;
        line-height: 1.5;
      }

      .delete-count {
        color: #c62828;
        font-weight: 600;
      }

      .add-rack-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 10px;
        border: 2px dashed var(--wc-border);
        border-radius: 10px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.9em;
        transition: all 0.2s;
        width: 100%;
      }

      .add-rack-btn:hover {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      /* Grid editor */
      .grid-editor {
        margin-top: 12px;
      }

      .grid-editor-title {
        font-size: 0.85em;
        font-weight: 600;
        color: var(--wc-text);
        margin-bottom: 12px;
      }

      /* Stepper controls for cols/depth */
      .stepper-row {
        display: flex;
        gap: 12px;
        margin-bottom: 12px;
      }

      .stepper {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 0;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        overflow: hidden;
      }

      .stepper-label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
        font-weight: 500;
      }

      .stepper-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .stepper-btn {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        border: none;
        cursor: pointer;
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text-secondary);
        transition: all 0.15s;
        flex-shrink: 0;
      }

      .stepper-btn:hover:not(:disabled) {
        background: rgba(114, 47, 55, 0.1);
        color: var(--wc-primary);
      }

      .stepper-btn:disabled {
        opacity: 0.25;
        cursor: default;
      }

      .stepper-value {
        flex: 1;
        text-align: center;
        font-size: 0.9em;
        font-weight: 600;
        color: var(--wc-text);
        padding: 6px 0;
        min-width: 40px;
      }

      /* Visual grid preview */
      .grid-preview {
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        padding: 8px;
        margin-bottom: 8px;
        overflow-x: auto;
      }

      .grid-preview-row {
        display: flex;
        gap: 3px;
        margin-bottom: 3px;
        align-items: center;
      }

      .grid-preview-row:last-child {
        margin-bottom: 0;
      }

      .grid-preview-label {
        width: 28px;
        font-size: 0.65em;
        font-weight: 600;
        color: var(--wc-text-secondary);
        text-align: center;
        flex-shrink: 0;
      }

      .grid-preview-cell {
        width: 20px;
        height: 16px;
        border-radius: 3px;
        background: rgba(114, 47, 55, 0.15);
        border: 1px solid rgba(114, 47, 55, 0.25);
        flex-shrink: 0;
      }

      .grid-preview-row.storage .grid-preview-cell {
        background: rgba(139, 105, 20, 0.15);
        border-color: rgba(139, 105, 20, 0.3);
      }

      .grid-preview-storage-label {
        font-size: 0.6em;
        color: #8b6914;
        font-weight: 600;
        white-space: nowrap;
        padding-left: 4px;
      }

      .grid-preview-row.storage .grid-preview-cell {
        width: unset;
        flex: 1;
        max-width: none;
      }

      /* Row list */
      .row-list {
        display: flex;
        flex-direction: column;
        gap: 3px;
        max-height: 200px;
        overflow-y: auto;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        padding: 6px;
      }

      .row-entry {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 4px 6px;
        border-radius: 6px;
        font-size: 0.8em;
        transition: background 0.15s;
      }

      .row-entry:hover {
        background: var(--wc-hover);
      }

      .row-entry.storage {
        background: rgba(139, 105, 20, 0.1);
        border: 1px solid rgba(139, 105, 20, 0.3);
      }

      .row-entry .row-num {
        width: 28px;
        font-weight: 600;
        color: var(--wc-text-secondary);
        font-size: 0.85em;
      }

      .stack-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 8px;
      }

      .row-type-select {
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .row-name-input {
        width: 80px;
        padding: 2px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-bg);
        color: var(--wc-text);
        flex-shrink: 1;
        min-width: 60px;
      }

      .row-cap-select {
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .row-cap-stepper {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      .stepper-btn-sm {
        width: 20px;
        height: 20px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        background: var(--wc-bg);
        color: var(--wc-text);
        cursor: pointer;
        font-size: 0.8em;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      .stepper-btn-sm:hover {
        background: var(--wc-hover);
      }

      .stepper-val-sm {
        font-size: 0.8em;
        font-weight: 600;
        min-width: 22px;
        text-align: center;
      }

      .row-type-info {
        flex: 1;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .row-entry input[type="text"] {
        width: 100px;
        padding: 2px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.85em;
        background: var(--wc-bg);
        color: var(--wc-text);
      }

      .row-controls {
        display: flex;
        gap: 6px;
        margin-top: 6px;
      }

      .row-ctrl-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 6px 0;
        border: 1px dashed var(--wc-border);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.8em;
        transition: all 0.15s;
      }

      .row-ctrl-btn:hover:not(:disabled) {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      .row-ctrl-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }

      .row-ctrl-btn.danger:hover:not(:disabled) {
        border-color: #c62828;
        color: #c62828;
        background: rgba(198, 40, 40, 0.05);
      }
    `,
];
__decorate([
    n({ type: Boolean })
], RackSettingsDialog.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], RackSettingsDialog.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], RackSettingsDialog.prototype, "cabinets", void 0);
__decorate([
    n({ attribute: false })
], RackSettingsDialog.prototype, "wines", void 0);
__decorate([
    r()
], RackSettingsDialog.prototype, "_mode", void 0);
__decorate([
    r()
], RackSettingsDialog.prototype, "_editCabinet", void 0);
__decorate([
    r()
], RackSettingsDialog.prototype, "_editStorageRows", void 0);
__decorate([
    r()
], RackSettingsDialog.prototype, "_deleteCabinet", void 0);
__decorate([
    r()
], RackSettingsDialog.prototype, "_loading", void 0);
__decorate([
    r()
], RackSettingsDialog.prototype, "_error", void 0);
RackSettingsDialog = RackSettingsDialog_1 = __decorate([
    t$1("rack-settings-dialog")
], RackSettingsDialog);

let WineListDialog = class WineListDialog extends i {
    constructor() {
        super(...arguments);
        this.open = false;
        this.cellarWines = [];
        // Market prices (Vivino and the AI estimate) come back in the configured
        // metadata currency; list prices are in whatever the menu was printed in.
        this.metadataCurrency = "USD";
        this._phase = "capture";
        this._wines = [];
        this._restaurantName = null;
        this._currency = "USD";
        this._error = "";
        this._enriching = false;
        // _aiEnriching removed — AI analysis now included in extraction call
        this._expandedIndex = null;
        this._addedIndices = new Set();
        this._cancelEnrichment = false;
        this._buyListIndices = new Set();
        this._detailWine = null;
        this._showDetail = false;
        this.hasGemini = false;
    }
    updated(changedProps) {
        if (changedProps.has("open") && this.open) {
            // Reset when opening
            this._phase = "capture";
            this._wines = [];
            this._restaurantName = null;
            this._currency = "USD";
            this._error = "";
            this._enriching = false;
            this._expandedIndex = null;
            this._addedIndices = new Set();
            this._buyListIndices = new Set();
            this._cancelEnrichment = false;
        }
    }
    _close() {
        this._cancelEnrichment = true;
        this.open = false;
        this.dispatchEvent(new CustomEvent("close"));
    }
    async _onPhotoCaptured(e) {
        this._phase = "extracting";
        this._error = "";
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/extract_wine_list",
                image: e.detail.image,
            });
            if (result.error) {
                this._error = result.error;
                this._phase = "capture";
                return;
            }
            const data = result;
            if (!data || !Array.isArray(data.wines)) {
                this._error = t("wineList.error_no_wines");
                this._phase = "capture";
                return;
            }
            const baseIndex = this._wines.length;
            const newWines = data.wines.map((w, i) => ({
                ...w,
                index: baseIndex + i,
                vivino_rating: null,
                vivino_ratings_count: null,
                vivino_price: null,
                vivino_image_url: "",
                ai_ratings: w.ai_ratings || null,
                ai_description: w.description || "",
                ai_disposition: w.disposition || "",
                ai_drink_window: w.drink_window || "",
                ai_estimated_price: w.estimated_retail_price || null,
                vivino_status: "pending",
                ai_status: (w.ai_ratings || w.disposition || w.description) ? "done" : "skipped",
            }));
            this._wines = [...this._wines, ...newWines];
            this._restaurantName = data.restaurant_name || this._restaurantName;
            this._currency = data.currency || "USD";
            this._phase = "results";
        }
        catch (err) {
            this._error = t("wineList.error_extraction", { error: String(err?.message || err) });
            this._phase = "capture";
        }
    }
    async _startVivinoEnrichment() {
        this._enriching = true;
        this._cancelEnrichment = false;
        for (const wine of this._wines) {
            if (this._cancelEnrichment)
                break;
            if (wine.vivino_status !== "pending")
                continue;
            wine.vivino_status = "loading";
            this._wines = [...this._wines];
            try {
                const resp = await this.hass.callWS({
                    type: "wine_cellar/enrich_wine_vivino",
                    wine: {
                        name: wine.name,
                        winery: wine.winery,
                        vintage: wine.vintage,
                        type: wine.type,
                    },
                });
                if (resp.result) {
                    wine.vivino_rating = resp.result.rating;
                    wine.vivino_ratings_count = resp.result.ratings_count;
                    wine.vivino_price = resp.result.price || null;
                    wine.vivino_image_url = resp.result.image_url || "";
                }
                wine.vivino_status = "done";
            }
            catch {
                wine.vivino_status = "error";
            }
            this._wines = [...this._wines];
            // Rate limit
            await new Promise((r) => setTimeout(r, 1000));
        }
        this._enriching = false;
    }
    // AI enrichment is now included in the Gemini extraction call
    // (disposition, ratings, description, drink_window are returned per wine)
    // The _startAIEnrichment method is no longer needed.
    async _addToCellar(wine) {
        try {
            await this.hass.callWS({
                type: "wine_cellar/add_wine",
                wine: {
                    name: wine.name,
                    winery: wine.winery,
                    vintage: wine.vintage,
                    type: wine.type,
                    region: wine.region,
                    country: wine.country,
                    grape_variety: wine.grape_variety,
                    rating: wine.vivino_rating,
                    ratings_count: wine.vivino_ratings_count,
                    image_url: wine.vivino_image_url,
                    price: wine.list_price,
                    retail_price: wine.vivino_price || wine.ai_estimated_price,
                    description: wine.ai_description,
                    ai_ratings: wine.ai_ratings,
                    disposition: wine.ai_disposition,
                    drink_window: wine.ai_drink_window,
                },
            });
            this._addedIndices = new Set([...this._addedIndices, wine.index]);
            this.dispatchEvent(new CustomEvent("wine-added", { bubbles: true, composed: true }));
        }
        catch (err) {
            console.error("Failed to add wine from list", err);
        }
    }
    async _addToBuyList(wine) {
        try {
            await this.hass.callWS({
                type: "wine_cellar/add_to_buy_list",
                wine: {
                    name: wine.name,
                    winery: wine.winery,
                    vintage: wine.vintage,
                    type: wine.type,
                    region: wine.region,
                    country: wine.country,
                    grape_variety: wine.grape_variety,
                    rating: wine.vivino_rating,
                    ratings_count: wine.vivino_ratings_count,
                    image_url: wine.vivino_image_url,
                    price: wine.list_price,
                    retail_price: wine.vivino_price || wine.ai_estimated_price,
                    description: wine.ai_description,
                    ai_ratings: wine.ai_ratings,
                    disposition: wine.ai_disposition,
                    drink_window: wine.ai_drink_window,
                },
            });
            this._buyListIndices = new Set([...this._buyListIndices, wine.index]);
            this.dispatchEvent(new CustomEvent("buy-list-updated", { bubbles: true, composed: true }));
        }
        catch (err) {
            console.error("Failed to add wine to buy list", err);
        }
    }
    _scanAnotherPage() {
        this._phase = "capture";
        this._error = "";
    }
    _formatPrice(amount, currency = "USD") {
        if (amount === null || amount === undefined)
            return "---";
        const symbols = {
            USD: "$", EUR: "\u20AC", GBP: "\u00A3", JPY: "\u00A5",
            CHF: "CHF ", AUD: "A$", CAD: "C$", DKK: "kr ",
        };
        const sym = symbols[currency] || `${currency} `;
        return `${sym}${amount.toFixed(0)}`;
    }
    _calcMarkup(listPrice, marketPrice) {
        // A ratio across two currencies is meaningless without conversion.
        if (this._currency !== this.metadataCurrency)
            return null;
        if (!listPrice || !marketPrice || marketPrice <= 0)
            return null;
        const pct = ((listPrice - marketPrice) / marketPrice) * 100;
        const text = `${pct >= 0 ? "+" : ""}${Math.round(pct)}%`;
        const ratio = listPrice / marketPrice;
        const color = ratio <= 1.5 ? "#2e7d32" : ratio <= 2.5 ? "#f57f17" : "#c62828";
        return { text, color };
    }
    _getValueBadge(wine) {
        const listPrice = wine.list_price;
        const marketPrice = wine.vivino_price || wine.ai_estimated_price;
        if (!listPrice || !marketPrice)
            return null;
        if (this._currency !== this.metadataCurrency)
            return null;
        const ratio = listPrice / marketPrice;
        if (ratio <= 1.5)
            return { label: t("wineList.value_great"), color: "#2e7d32" };
        if (ratio <= 2.0)
            return { label: t("wineList.value_fair"), color: "#558b2f" };
        if (ratio <= 3.0)
            return { label: t("wineList.value_typical"), color: "#f57f17" };
        return { label: t("wineList.value_premium"), color: "#c62828" };
    }
    _showWineDetail(wine) {
        // Convert WineListItem to Wine-like object for the detail dialog
        this._detailWine = {
            id: `winelist-${wine.index}`,
            barcode: "",
            name: wine.name,
            winery: wine.winery,
            region: wine.region,
            country: wine.country,
            vintage: wine.vintage || 0,
            type: wine.type || "red",
            grape_variety: wine.grape_variety,
            rating: wine.vivino_rating || 0,
            ratings_count: wine.vivino_ratings_count || 0,
            image_url: wine.vivino_image_url || "",
            price: wine.list_price || 0,
            retail_price: wine.vivino_price || wine.ai_estimated_price || 0,
            purchase_date: "",
            drink_by: "",
            drink_window: wine.ai_drink_window || "",
            notes: "",
            description: wine.ai_description || "",
            food_pairings: "",
            alcohol: "",
            cabinet_id: "",
            row: null,
            col: null,
            depth: 0,
            zone: "",
            disposition: wine.ai_disposition || "",
            ai_ratings: wine.ai_ratings,
            added_at: "",
        };
        this._showDetail = true;
    }
    _findCellarMatch(wine) {
        if (!this.cellarWines?.length)
            return null;
        const wName = (wine.name || "").toLowerCase().trim();
        const wWinery = (wine.winery || "").toLowerCase().trim();
        const wVintage = wine.vintage;
        return this.cellarWines.find((c) => {
            const cName = (c.name || "").toLowerCase().trim();
            const cWinery = (c.winery || "").toLowerCase().trim();
            // Match by name + winery (both must partially match)
            const nameMatch = cName.includes(wName) || wName.includes(cName);
            const wineryMatch = !wWinery || !cWinery || cWinery.includes(wWinery) || wWinery.includes(cWinery);
            const vintageMatch = !wVintage || !c.vintage || wVintage === c.vintage;
            return nameMatch && wineryMatch && vintageMatch;
        }) || null;
    }
    _renderWineItem(wine) {
        const typeColor = WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red;
        const expanded = this._expandedIndex === wine.index;
        const added = this._addedIndices.has(wine.index);
        const marketPrice = wine.vivino_price || wine.ai_estimated_price;
        const markup = this._calcMarkup(wine.list_price, marketPrice);
        const valueBadge = this._getValueBadge(wine);
        const cellarMatch = this._findCellarMatch(wine);
        return b `
      <div
        class="wine-list-item ${expanded ? "expanded" : ""}"
        @click=${() => this._showWineDetail(wine)}
      >
        <div class="wl-type-dot" style="background: ${typeColor}"></div>
        ${wine.vivino_image_url
            ? b `<img class="wl-thumb" src="${wine.vivino_image_url}" alt="" />`
            : A}
        <div class="wl-info">
          <div class="wl-name">
            ${wine.winery ? `${wine.winery} ` : ""}${wine.name}
            ${cellarMatch ? b `<span class="wl-cellar-badge">${t("wineList.in_cellar")}</span>` : A}
          </div>
          <div class="wl-meta">
            ${wine.vintage || t("wineList.nv")} ${wine.region ? `\u2022 ${wine.region}` : ""}
            ${wine.grape_variety ? `\u2022 ${wine.grape_variety}` : ""}
          </div>

          <!-- Prices + Scores combined row -->
          <div class="wl-price-row">
            ${wine.list_price !== null
            ? b `<span class="wl-list-price">${this._formatPrice(wine.list_price, this._currency)}</span>`
            : A}
            ${marketPrice
            ? b `<span class="wl-market-price">${this._formatPrice(marketPrice, this.metadataCurrency)}</span>`
            : A}
            ${markup
            ? b `<span class="wl-markup-badge" style="background:${markup.color}">${markup.text}</span>`
            : A}
            ${valueBadge
            ? b `<span class="wl-value-badge" style="background:${valueBadge.color}">${valueBadge.label}</span>`
            : A}
            ${wine.vivino_status === "loading"
            ? b `<span class="wl-loading-dot"></span>`
            : wine.vivino_rating
                ? b `<span class="wl-vivino-rating">\u2605 ${wine.vivino_rating.toFixed(1)}</span>`
                : A}
            ${wine.ai_status === "loading"
            ? b `<span class="wl-loading-dot"></span>`
            : A}
            ${cellarMatch?.user_rating
            ? b `<span class="wl-user-score">\uD83C\uDF77 ${cellarMatch.user_rating}/100</span>`
            : A}
            ${wine.ai_ratings?.rating_ws ? b `<span class="wl-ai-chip">WS ${wine.ai_ratings.rating_ws}</span>` : A}
            ${wine.ai_ratings?.rating_rp ? b `<span class="wl-ai-chip">RP ${wine.ai_ratings.rating_rp}</span>` : A}
            ${wine.ai_ratings?.rating_jd ? b `<span class="wl-ai-chip">JD ${wine.ai_ratings.rating_jd}</span>` : A}
            ${wine.ai_ratings?.rating_ag ? b `<span class="wl-ai-chip">AG ${wine.ai_ratings.rating_ag}</span>` : A}
          </div>

          <!-- Expanded details -->
          ${expanded
            ? b `
                <div class="wl-expanded-detail">
                  ${wine.ai_description
                ? b `<div class="wl-detail-row" style="font-style:italic">${wine.ai_description}</div>`
                : A}
                  ${wine.ai_drink_window
                ? b `<div class="wl-detail-row"><span class="wl-detail-label">${t("wineList.drink_window")}</span>${wine.ai_drink_window}</div>`
                : A}
                  ${wine.glass_price
                ? b `<div class="wl-detail-row"><span class="wl-detail-label">${t("wineList.by_the_glass")}</span>${this._formatPrice(wine.glass_price, this._currency)}</div>`
                : A}
                  ${wine.bottle_size && wine.bottle_size !== "750ml"
                ? b `<div class="wl-detail-row"><span class="wl-detail-label">${t("wineList.size")}</span>${wine.bottle_size}</div>`
                : A}
                  ${wine.vivino_rating
                ? b `<div class="wl-detail-row"><span class="wl-detail-label">${t("wineList.vivino")}</span>${wine.vivino_rating.toFixed(1)}${wine.vivino_ratings_count ? ` ${tn("wineList.ratings_count", wine.vivino_ratings_count, { count: wine.vivino_ratings_count.toLocaleString() })}` : ""}</div>`
                : A}
                </div>
              `
            : A}
        </div>

        <div class="wl-actions" @click=${(e) => e.stopPropagation()}>
          <button
            class="wl-add-btn ${added ? "added" : ""}"
            ?disabled=${added}
            @click=${() => !added && this._addToCellar(wine)}
          >
            ${added ? "\u2713" : t("wineList.add_button")}
          </button>
          <button
            class="wl-buy-btn ${this._buyListIndices.has(wine.index) ? "added" : ""}"
            ?disabled=${this._buyListIndices.has(wine.index)}
            @click=${() => !this._buyListIndices.has(wine.index) && this._addToBuyList(wine)}
          >
            ${this._buyListIndices.has(wine.index) ? "\u2713" : `\uD83D\uDED2 ${t("wineList.buy_button")}`}
          </button>
        </div>
      </div>
    `;
    }
    render() {
        if (!this.open)
            return A;
        const vivinoDone = this._wines.filter((w) => w.vivino_status === "done" || w.vivino_status === "error").length;
        const total = this._wines.length;
        return b `
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:600px" @click=${(e) => e.stopPropagation()}>
          <div class="header">
            <span class="header-title">
              ${this._phase === "capture"
            ? `\uD83C\uDF7D\uFE0F ${t("wineList.title_capture")}`
            : this._restaurantName
                ? `\uD83C\uDF7D\uFE0F ${this._restaurantName}`
                : `\uD83C\uDF7D\uFE0F ${t("wineList.title_results")}`}
            </span>
            <button class="close-btn" @click=${this._close}>\u2715</button>
          </div>

          ${this._phase === "capture"
            ? b `
                ${this._error
                ? b `<div class="error-msg">${this._error}</div>`
                : A}
                ${this._wines.length > 0
                ? b `<div class="header-subtitle">${tn("wineList.already_scanned", this._wines.length)}</div>`
                : b `<div class="header-subtitle">${t("wineList.capture_hint")}</div>`}
                <div style="padding: 0 16px 16px">
                  <label-camera .active=${this._phase === "capture"} @photo-captured=${this._onPhotoCaptured}></label-camera>
                </div>
                ${this._wines.length > 0
                ? b `
                      <div class="footer-actions">
                        <button class="btn btn-primary" @click=${() => (this._phase = "results")}>
                          ${t("wineList.back_to_results", { count: this._wines.length })}
                        </button>
                      </div>
                    `
                : A}
              `
            : A}

          ${this._phase === "extracting"
            ? b `
                <div class="extracting">
                  <div class="spinner"></div>
                  <div>${t("wineList.analyzing")}</div>
                  <div style="font-size:0.85em">${t("wineList.analyzing_detail")}</div>
                  <div style="font-size:0.78em; color: var(--secondary-text-color); margin-top: 8px;">${t("wineList.analyzing_long")}</div>
                </div>
              `
            : A}

          ${this._phase === "results"
            ? b `
                <div class="header-subtitle">
                  ${tn("wineList.wines_found", total)}
                  ${this._currency !== "USD" ? ` \u2022 ${t("wineList.prices_in", { currency: this._currency })}` : ""}
                </div>

                <!-- Vivino enrichment progress -->
                ${this._enriching
                ? b `
                      <div class="enrichment-bar">
                        <span>\uD83C\uDF47 Vivino ${vivinoDone}/${total}</span>
                        <div class="progress-track">
                          <div
                            class="progress-fill vivino"
                            style="width: ${total ? (vivinoDone / total) * 100 : 0}%"
                          ></div>
                        </div>
                      </div>
                    `
                : A}

                <div class="wine-list-results">
                  ${this._wines.map((w) => this._renderWineItem(w))}
                </div>

                <div class="footer-actions">
                  ${!this._enriching && this._wines.some((w) => w.vivino_status === "pending")
                ? b `
                        <button
                          class="btn btn-primary"
                          style="background:#8e24aa"
                          @click=${this._startVivinoEnrichment}
                        >
                          \uD83C\uDF47 ${t("wineList.get_vivino_scores")}
                        </button>
                      `
                : A}
                  <button
                    class="btn btn-primary"
                    style="background:#00695c"
                    @click=${this._scanAnotherPage}
                  >
                    \uD83D\uDCF7 ${t("wineList.scan_another_page")}
                  </button>
                </div>
              `
            : A}
        </div>
      </div>

      <!-- Wine detail dialog for wine list items -->
      <wine-detail-dialog
        .wine=${this._detailWine}
        .hass=${this.hass}
        .open=${this._showDetail}
        .hasGemini=${this.hasGemini}
        .mode=${"winelist"}
        @close=${() => (this._showDetail = false)}
      ></wine-detail-dialog>
    `;
    }
};
WineListDialog.styles = [
    sharedStyles,
    i$3 `
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px 8px;
      }

      .header-title {
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text);
      }

      .header-subtitle {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        padding: 0 20px 12px;
      }

      .close-btn {
        background: none;
        border: none;
        font-size: 1.3em;
        cursor: pointer;
        color: var(--wc-text-secondary);
        padding: 4px 8px;
        border-radius: 6px;
        line-height: 1;
      }

      .close-btn:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .extracting {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        padding: 40px 20px;
        color: var(--wc-text-secondary);
      }

      .spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--wc-border);
        border-top: 3px solid var(--wc-primary, #6d4c41);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .error-msg {
        padding: 12px 20px;
        color: #c62828;
        font-size: 0.85em;
        background: rgba(198, 40, 40, 0.08);
        border-radius: 8px;
        margin: 0 20px 12px;
      }

      .enrichment-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 20px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .progress-track {
        flex: 1;
        height: 4px;
        background: var(--wc-border);
        border-radius: 2px;
        overflow: hidden;
      }

      .progress-fill {
        height: 100%;
        border-radius: 2px;
        transition: width 0.3s;
      }

      .progress-fill.vivino { background: #8e24aa; }
      .progress-fill.ai { background: #1565c0; }

      .wine-list-results {
        max-height: 55vh;
        overflow-y: auto;
        padding: 0 16px 16px;
      }

      .wine-list-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 5px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        margin-bottom: 3px;
        transition: background 0.2s;
        cursor: pointer;
      }

      .wine-list-item:hover {
        background: rgba(255, 255, 255, 0.04);
      }

      .wine-list-item.expanded {
        background: rgba(255, 255, 255, 0.06);
      }

      .wl-type-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
        margin-top: 5px;
      }

      .wl-thumb {
        width: 22px;
        height: 32px;
        border-radius: 3px;
        object-fit: cover;
        flex-shrink: 0;
      }

      .wl-info {
        flex: 1;
        min-width: 0;
      }

      .wl-name {
        font-weight: 600;
        font-size: 0.82em;
        color: var(--wc-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wl-cellar-badge {
        font-size: 0.65em;
        font-weight: 700;
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(46, 125, 50, 0.2);
        border: 1px solid rgba(46, 125, 50, 0.4);
        color: #4caf50;
        margin-left: 4px;
        vertical-align: middle;
      }

      .wl-meta {
        font-size: 0.72em;
        color: var(--wc-text-secondary);
        margin-top: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wl-vivino-rating {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 0.78em;
        font-weight: 600;
        color: #f5a623;
      }

      .wl-user-score {
        font-size: 0.78em;
        font-weight: 600;
        color: #4caf50;
      }

      .wl-price-row {
        display: flex;
        gap: 4px;
        align-items: center;
        margin-top: 1px;
        font-size: 0.78em;
        flex-wrap: wrap;
      }

      .wl-list-price {
        font-weight: 600;
        color: var(--wc-text);
      }

      .wl-market-price {
        color: var(--wc-text-secondary);
        text-decoration: line-through;
      }

      .wl-markup-badge {
        font-size: 0.68em;
        font-weight: 600;
        padding: 1px 5px;
        border-radius: 6px;
        color: #fff;
      }

      .wl-value-badge {
        font-size: 0.66em;
        font-weight: 500;
        padding: 1px 5px;
        border-radius: 6px;
        color: #fff;
      }

      .wl-ai-chip {
        font-size: 0.65em;
        padding: 1px 4px;
        border-radius: 8px;
        background: rgba(245, 166, 35, 0.12);
        border: 1px solid rgba(245, 166, 35, 0.3);
        color: #f5a623;
        font-weight: 600;
      }

      .wl-expanded-detail {
        margin-top: 4px;
        padding-top: 4px;
        border-top: 1px solid var(--wc-border);
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        line-height: 1.3;
      }

      .wl-detail-row {
        margin-bottom: 2px;
      }

      .wl-detail-label {
        font-weight: 600;
        color: var(--wc-text);
        margin-right: 4px;
      }

      .wl-loading-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border: 2px solid var(--wc-border);
        border-top: 2px solid var(--wc-primary, #6d4c41);
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }

      .wl-actions {
        flex-shrink: 0;
      }

      .wl-add-btn {
        background: #2e7d32;
        color: #fff;
        border: none;
        border-radius: 5px;
        font-size: 0.7em;
        padding: 3px 6px;
        cursor: pointer;
        white-space: nowrap;
      }

      .wl-add-btn:hover { background: #1b5e20; }

      .wl-add-btn.added {
        background: #546e7a;
        cursor: default;
      }

      .wl-buy-btn {
        background: #e65100;
        color: #fff;
        border: none;
        border-radius: 5px;
        font-size: 0.7em;
        padding: 3px 6px;
        cursor: pointer;
        white-space: nowrap;
        margin-top: 2px;
      }

      .wl-buy-btn:hover { background: #bf360c; }

      .wl-buy-btn.added {
        background: #546e7a;
        cursor: default;
      }

      .footer-actions {
        display: flex;
        gap: 8px;
        padding: 12px 16px 16px;
        border-top: 1px solid var(--wc-border);
        justify-content: center;
        flex-wrap: wrap;
      }

      .footer-actions .btn {
        font-size: 0.8em;
        padding: 6px 12px;
      }

      @media (max-width: 599px) {
        .wine-list-results {
          max-height: 65vh;
        }
      }
    `,
];
__decorate([
    n({ type: Boolean })
], WineListDialog.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], WineListDialog.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], WineListDialog.prototype, "cellarWines", void 0);
__decorate([
    n({ type: String })
], WineListDialog.prototype, "metadataCurrency", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_phase", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_wines", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_restaurantName", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_currency", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_error", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_enriching", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_expandedIndex", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_addedIndices", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_cancelEnrichment", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_buyListIndices", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_detailWine", void 0);
__decorate([
    r()
], WineListDialog.prototype, "_showDetail", void 0);
__decorate([
    n({ type: Boolean })
], WineListDialog.prototype, "hasGemini", void 0);
WineListDialog = __decorate([
    t$1("wine-list-dialog")
], WineListDialog);

/**
 * CSV / TSV wine import: pure parsing, kept apart from the dialog so it can be
 * tested on its own.
 *
 * Reads three kinds of file:
 *  - Cork Dork's own export (Inventory -> Export CSV), including ID and
 *    Cabinet/Row/Col/Zone/Depth, so an edited export round-trips;
 *  - CellarTracker exports (Inventory, Bottles, Available);
 *  - generic spreadsheets with common column names.
 *
 * The CellarTracker handling is ported from Cellar Door (same author), where
 * it was verified on 2026-09-10 against real Inventory, Bottles and Available
 * exports. CellarTracker quirks handled here:
 *  - Type, Color and Category columns. Category holds a style ("Dry",
 *    "Sweet/Dessert", "Sparkling", "Fortified"), never a color, so it must not
 *    overwrite Type/Color.
 *  - "Unknown" is its placeholder for an empty text field.
 *  - Vintage 1001 means non-vintage; 9999 means "no drinking window".
 *  - Drink-window columns hold years ("2024") or dates ("12/31/2027").
 *  - Scores use a 100-point scale; Cork Dork's own rating is 0-5.
 *  - Dates are M/D/YYYY.
 *  - Letters outside Latin-1 arrive as HTML numeric entities ("&#259;").
 *  - Files may be Windows-1252 rather than UTF-8, and tab-separated.
 *  - The Bottles export includes bottles already drunk (BottleState 0).
 *  - Inventory rows carry a quantity; Cork Dork keeps one record per bottle.
 */
/** A single CSV row never expands to more bottles than this. */
const MAX_BOTTLES_PER_ROW = 100;
// Column header (lower-cased, trimmed) -> field key. Cork Dork's own export
// names come first and win: "Rating" is the Vivino community score there and
// "User Rating" is already on Cork Dork's 0-5 scale.
const COLUMN_MAP = {
    // Cork Dork export / storage names
    id: "id",
    name: "name",
    winery: "winery",
    vintage: "vintage",
    type: "type",
    region: "region",
    country: "country",
    "grape variety": "grape_variety",
    grape_variety: "grape_variety",
    rating: "rating",
    "ratings count": "ratings_count",
    ratings_count: "ratings_count",
    "purchase price": "price",
    price: "price",
    "retail price": "retail_price",
    retail_price: "retail_price",
    "purchase date": "purchase_date",
    purchase_date: "purchase_date",
    "drink by": "drink_by",
    drink_by: "drink_by",
    "drink window": "drink_window",
    drink_window: "drink_window",
    disposition: "disposition",
    notes: "notes",
    description: "description",
    "food pairings": "food_pairings",
    food_pairings: "food_pairings",
    alcohol: "alcohol",
    barcode: "barcode",
    cabinet: "cabinet",
    row: "row",
    col: "col",
    zone: "zone",
    depth: "depth",
    "user rating": "user_rating",
    user_rating: "user_rating",
    "added at": "added_at",
    added_at: "added_at",
    // CellarTracker and common spreadsheet names
    "wine name": "name",
    wine: "name",
    producer: "winery",
    "wine producer": "winery",
    year: "vintage",
    "wine type": "type",
    color: "color",
    category: "category",
    grape: "grape_variety",
    grapes: "grape_variety",
    varietal: "grape_variety",
    appellation: "region",
    subregion: "sub_region",
    "sub-region": "sub_region",
    locale: "locale",
    origin: "country",
    cost: "price",
    bottlecost: "price", // CellarTracker Bottles export
    "my rating": "user_rating",
    score: "user_rating",
    "my score": "user_rating",
    myscore: "user_rating",
    my: "user_rating", // CellarTracker Inventory export
    pscore: "user_rating", // CellarTracker Available export
    "tasting notes": "tasting_notes",
    "public tasting note": "tasting_notes",
    comments: "notes",
    "bottle note": "notes",
    bottlenote: "notes", // CellarTracker
    "private note": "notes",
    "purchase note": "purchase_note",
    purchasenote: "purchase_note", // CellarTracker
    abv: "alcohol",
    upc: "barcode",
    ean: "barcode",
    winebarcode: "barcode",
    maturity: "drink_window",
    begin: "begin_drink",
    end: "end_drink",
    "begin consumption": "begin_drink",
    "end consumption": "end_drink",
    begindrink: "begin_drink",
    enddrink: "end_drink",
    "begin drinking": "begin_drink",
    "end drinking": "end_drink",
    beginconsume: "begin_drink", // CellarTracker
    endconsume: "end_drink", // CellarTracker
    location: "location",
    bin: "bin",
    shelf: "location",
    quantity: "quantity",
    qty: "quantity",
    inventory: "quantity", // CellarTracker Available export: bottles on hand
    size: "size",
    "bottle size": "size",
    bottlesize: "size",
    store: "store",
    storename: "store", // CellarTracker Inventory export
    purchasedate: "purchase_date",
    "delivery date": "purchase_date",
    bottlestate: "bottle_state", // CellarTracker Bottles export: 0 = consumed
};
const NOTE_FIELDS = new Set(["notes", "tasting_notes"]);
// Plain numbers, written as-is.
const NUMERIC_FIELDS = new Set(["ratings_count", "row", "col", "depth"]);
/** Values CellarTracker writes instead of leaving a field empty. */
const PLACEHOLDER_VALUES = new Set(["unknown"]);
const NAMED_ENTITIES = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: String.fromCharCode(0xa0),
};
/** Decode HTML character references (CellarTracker writes "ă" as "&#259;"). */
function decodeHtmlEntities(s) {
    if (!s.includes("&"))
        return s;
    return s.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (match, body) => {
        if (body[0] === "#") {
            const hex = body[1] === "x" || body[1] === "X";
            const code = hex ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
            return Number.isFinite(code) && code > 0 && code <= 0x10ffff
                ? String.fromCodePoint(code)
                : match;
        }
        return NAMED_ENTITIES[body.toLowerCase()] ?? match;
    });
}
function cleanValue(raw) {
    const value = decodeHtmlEntities(raw.trim()).trim();
    return PLACEHOLDER_VALUES.has(value.toLowerCase()) ? "" : value;
}
/**
 * Decode a file's bytes: strict UTF-8 first (a byte-order mark is dropped),
 * then Windows-1252, which CellarTracker and Excel commonly produce.
 */
function decodeCsvBytes(bytes) {
    const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    try {
        return new TextDecoder("utf-8", { fatal: true }).decode(view);
    }
    catch {
        return new TextDecoder("windows-1252").decode(view);
    }
}
/**
 * Parse a price in US (1,234.56) or European (1.234,56 / 12,50) format. The
 * decimal separator is whichever of "." or "," comes last and is followed by
 * one or two digits. Null for blank or unparseable input.
 */
function parsePrice(raw) {
    let s = raw.replace(/[^0-9.,]/g, "");
    if (!s)
        return null;
    const lastComma = s.lastIndexOf(",");
    const lastDot = s.lastIndexOf(".");
    const decimalsAfterComma = lastComma >= 0 ? s.length - lastComma - 1 : -1;
    if (lastComma > lastDot && decimalsAfterComma >= 1 && decimalsAfterComma <= 2) {
        s = s.replace(/\./g, "").replace(",", ".");
    }
    else {
        s = s.replace(/,/g, "");
    }
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : null;
}
/** A 5-, 10- or 100-point score on Cork Dork's 0-5 scale (one decimal). */
function toFiveStarRating(raw) {
    const n = parseFloat(raw);
    if (!Number.isFinite(n) || n <= 0)
        return null;
    if (n <= 5)
        return Math.round(n * 10) / 10;
    if (n <= 10)
        return Math.round(n * 5) / 10;
    if (n <= 100)
        return Math.round(n / 2) / 10;
    return null;
}
/** First plausible 4-digit year in a value ("2027", "12/31/2027"); ignores 9999. */
function yearOf(raw) {
    if (!raw)
        return "";
    const m = raw.match(/\b(1[89]\d{2}|2[01]\d{2})\b/);
    return m ? m[1] : "";
}
/** Normalize US M/D/YYYY dates (CellarTracker) to ISO YYYY-MM-DD. */
function normalizeDate(raw) {
    const s = raw.trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s))
        return s.slice(0, 10);
    const us = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s.*)?$/);
    if (us) {
        const [, m, d, y] = us;
        if (+m >= 1 && +m <= 12 && +d >= 1 && +d <= 31) {
            return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
        }
    }
    return s;
}
const SPARKLING_RE = /spark|champ|prosecco|\bcava\b|cr[eé]mant|franciacorta|p[eé]t[- ]?nat|frizzante|\bsekt\b/;
/** U+FFFD, left behind when a Windows-1252 file was decoded as UTF-8. */
const REPLACEMENT_CHAR = String.fromCharCode(0xfffd);
const SPIRIT_RE = /\bspirits?\b|whisk(?:e)?y|bourbon|scotch|\brum\b|\bgin\b|vodka|brandy|cognac|armagnac|calvados|tequila|mezcal|liqueur|grappa|eau[- ]de[- ]vie|schnapps|\bpisco\b/;
function colorOf(raw) {
    if (!raw)
        return null;
    const l = raw.toLowerCase();
    if (/\bred\b|rouge|rosso|tinto/.test(l))
        return "red";
    if (/\bwhite\b|blanc|bianco|blanco/.test(l))
        return "white";
    if (/ros[eé]|rosado|rosato|blush/.test(l) || l.includes("ros" + REPLACEMENT_CHAR))
        return "rosé";
    if (/\borange\b|amber|skin[- ]contact/.test(l))
        return "orange";
    return null;
}
/**
 * Cork Dork's wine type from Type / Color / Category. Spirits (whisky, rum,
 * gin, brandy...) are "spirit"; then style words win (fortified and sweet
 * wines are "dessert", sparkling whites "sparkling");
 * otherwise the color comes from Type, then Color, never from a style-only
 * Category such as "Dry". Orange wine has no type of its own here and is
 * filed under white. Nothing recognisable means "red", the add form's default.
 */
function resolveWineType(typeRaw, colorRaw, categoryRaw) {
    const all = [typeRaw, colorRaw, categoryRaw].filter(Boolean).join(" ").toLowerCase();
    if (!all)
        return "red";
    // Spirits first: "brandy" or "liqueur" must not fall through to a wine.
    if (SPIRIT_RE.test(all))
        return "spirit";
    if (/fortified|sherry|madeira|dessert|sweet|sauternes|\bport\b/.test(all))
        return "dessert";
    const color = colorOf(typeRaw) ?? colorOf(colorRaw) ?? colorOf(categoryRaw);
    if (SPARKLING_RE.test(all) && (color === null || color === "white"))
        return "sparkling";
    if (color === "orange")
        return "white";
    return color ?? "red";
}
/** Tab vs comma, from the header line. */
function detectDelimiter(text) {
    const firstLine = text.split(/\r?\n/)[0] || "";
    const tabs = (firstLine.match(/\t/g) || []).length;
    const commas = (firstLine.match(/,/g) || []).length;
    return tabs > commas ? "\t" : ",";
}
/**
 * Quote-aware: a delimiter or newline inside a quoted field (as written for
 * multi-line notes) does not end the field or row. Blank rows are dropped.
 */
function parseDelimited(text) {
    const delimiter = detectDelimiter(text);
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    const endField = () => {
        row.push(field);
        field = "";
    };
    const endRow = () => {
        endField();
        if (row.some((v) => v.trim() !== ""))
            rows.push(row);
        row = [];
    };
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (inQuotes) {
            if (ch === '"') {
                if (text[i + 1] === '"') {
                    field += '"';
                    i++;
                }
                else {
                    inQuotes = false;
                }
            }
            else {
                field += ch;
            }
        }
        else if (ch === '"') {
            inQuotes = true;
        }
        else if (ch === delimiter) {
            endField();
        }
        else if (ch === "\r") ;
        else if (ch === "\n") {
            endRow();
        }
        else {
            field += ch;
        }
    }
    if (field !== "" || row.length > 0)
        endRow();
    return rows;
}
function mapRow(headers, values) {
    const row = {};
    headers.forEach((h, i) => {
        const key = COLUMN_MAP[h.toLowerCase().trim()];
        if (!key || values[i] == null)
            return;
        const val = cleanValue(values[i]);
        if (!val)
            return;
        if (NOTE_FIELDS.has(key) && row[key]) {
            row[key] = `${row[key]}\n${val}`;
        }
        else {
            // When two columns map to one field, the later one wins: in a
            // CellarTracker export Appellation (more specific) follows Region.
            row[key] = val;
        }
    });
    return row;
}
function joinLines(...parts) {
    return parts.filter((p) => p && p.trim()).join("\n");
}
/** Parse CSV/TSV text into wines ready for `wine_cellar/import_wines`. */
function parseWineCsv(text) {
    const result = (error, wines = [], skipped = 0, capped = 0) => ({
        wines,
        skippedConsumed: skipped,
        cappedRows: capped,
        error,
    });
    const rows = parseDelimited(text.charCodeAt(0) === 0xfeff ? text.slice(1) : text);
    if (rows.length < 2) {
        return result("no_rows");
    }
    const headers = rows[0];
    if (!headers.some((h) => COLUMN_MAP[h.toLowerCase().trim()] === "name")) {
        return result("no_name_column");
    }
    const wines = [];
    let skippedConsumed = 0;
    let cappedRows = 0;
    for (let i = 1; i < rows.length; i++) {
        const row = mapRow(headers, rows[i]);
        if (!row.name)
            continue;
        // Bottles already drunk (CellarTracker Bottles export) or none left.
        if (row.bottle_state === "0") {
            skippedConsumed++;
            continue;
        }
        const qtyParsed = row.quantity ? parseInt(row.quantity, 10) : NaN;
        if (Number.isFinite(qtyParsed) && qtyParsed <= 0) {
            skippedConsumed++;
            continue;
        }
        let quantity = Number.isFinite(qtyParsed) ? qtyParsed : 1;
        if (quantity > MAX_BOTTLES_PER_ROW) {
            quantity = MAX_BOTTLES_PER_ROW;
            cappedRows++;
        }
        const wine = {};
        // Columns that carry straight over.
        for (const key of [
            "id", "barcode", "country", "grape_variety", "disposition", "description",
            "food_pairings", "alcohol", "cabinet", "zone", "added_at", "drink_by",
            "tasting_notes",
        ]) {
            if (row[key])
                wine[key] = row[key];
        }
        for (const key of NUMERIC_FIELDS) {
            if (!row[key])
                continue;
            const n = Number(row[key]);
            if (Number.isFinite(n))
                wine[key] = n;
        }
        // Name: CellarTracker's Wine column repeats the producer; keep the wine.
        const winery = row.winery || "";
        let name = row.name;
        if (winery && name.toLowerCase().startsWith(`${winery.toLowerCase()} `)) {
            const rest = name.slice(winery.length + 1).trim();
            if (rest)
                name = rest;
        }
        wine.name = name;
        if (winery)
            wine.winery = winery;
        // Non-vintage: CellarTracker writes the sentinel year 1001.
        const vintage = row.vintage ? parseInt(row.vintage, 10) : NaN;
        if (Number.isFinite(vintage) && vintage !== 1001)
            wine.vintage = vintage;
        wine.type = resolveWineType(row.type, row.color, row.category);
        // Region (+ sub-region), or CellarTracker's Locale as a last resort.
        let region = row.region || "";
        if (row.sub_region && row.sub_region !== region) {
            region = region ? `${region}, ${row.sub_region}` : row.sub_region;
        }
        if (!region && row.locale)
            region = row.locale;
        if (region)
            wine.region = region;
        // Prices: 0 is CellarTracker's "unknown".
        const price = row.price ? parsePrice(row.price) : null;
        if (price && price > 0)
            wine.price = price;
        const retail = row.retail_price ? parsePrice(row.retail_price) : null;
        if (retail && retail > 0)
            wine.retail_price = retail;
        // Ratings: the community score is already 0-5; personal scores may be
        // 10- or 100-point and are converted.
        if (row.rating) {
            const r = parseFloat(row.rating);
            if (Number.isFinite(r) && r > 0)
                wine.rating = r;
        }
        if (row.user_rating) {
            const r = toFiveStarRating(row.user_rating);
            if (r !== null)
                wine.user_rating = r;
        }
        if (row.purchase_date)
            wine.purchase_date = normalizeDate(row.purchase_date);
        // Drink window: given directly, or from Begin/End (years or full dates).
        const begin = yearOf(row.begin_drink);
        const end = yearOf(row.end_drink);
        if (row.drink_window) {
            wine.drink_window = row.drink_window;
        }
        else if (begin || end) {
            wine.drink_window = begin && end ? `${begin}-${end}` : end || `${begin}+`;
        }
        if (!wine.drink_by && end)
            wine.drink_by = end;
        // Details with no field of their own are kept in the notes rather than
        // dropped: where it sat in CellarTracker, purchase note, store, odd sizes.
        const size = row.size && !/^750\s*ml$/i.test(row.size.replace(/\s+/g, " ")) ? row.size : "";
        const where = [row.location, row.bin && `bin ${row.bin}`].filter(Boolean).join(", ");
        const notes = joinLines(row.notes, row.purchase_note, row.store && `Purchased from: ${row.store}`, where && `Location: ${where}`, size && `Bottle size: ${size}`);
        if (notes)
            wine.notes = notes;
        // Cork Dork keeps one record per bottle. An exported Cork Dork row is
        // already one bottle and carries an ID, which must not be duplicated.
        const copies = wine.id ? 1 : quantity;
        for (let q = 0; q < copies; q++)
            wines.push({ ...wine });
    }
    if (wines.length === 0) {
        return result(skippedConsumed > 0 ? "all_consumed" : "no_wines", [], skippedConsumed, cappedRows);
    }
    return result(null, wines, skippedConsumed, cappedRows);
}

// Persisted so the inventory reopens the way it was left; the search query is
// deliberately excluded — a stale query silently hiding the cellar is far more
// confusing than a stale sort order.
const PREFS_KEY = "wine_cellar_inventory_prefs_v1";
const DEFAULT_FILTERS = {
    typeFilter: "all",
    dispositionFilter: "all",
    countryFilter: "all",
    grapeFilter: "all",
    foodFilter: "all",
    cabinetFilter: "all",
    minRating: 0,
    maxPrice: null,
    vintageMin: null,
    vintageMax: null,
    preset: "all",
};
// Removal reasons with a translated label; any other reason is shown as stored.
const KNOWN_REASONS = new Set([...REMOVAL_REASON_IDS, "removed_on_vivino"]);
// Stands in for a number in a translated sentence so the number can be
// rendered with markup (bold) wherever the translation puts it.
const MARK = "\u0000";
// A translated sentence containing MARK, with `value` rendered in its place.
function withValue(text, value) {
    const [before, after = ""] = text.split(MARK);
    return b `${before}${value}${after}`;
}
let InventoryDialog = class InventoryDialog extends i {
    constructor() {
        super(...arguments);
        this.open = false;
        this.wines = [];
        this.cabinets = [];
        this.hasGemini = false;
        this.currency = "USD";
        this._searchQuery = "";
        this._typeFilter = DEFAULT_FILTERS.typeFilter;
        this._dispositionFilter = DEFAULT_FILTERS.dispositionFilter;
        this._countryFilter = DEFAULT_FILTERS.countryFilter;
        this._grapeFilter = DEFAULT_FILTERS.grapeFilter;
        this._foodFilter = DEFAULT_FILTERS.foodFilter;
        this._cabinetFilter = DEFAULT_FILTERS.cabinetFilter;
        this._minRating = DEFAULT_FILTERS.minRating;
        this._maxPrice = DEFAULT_FILTERS.maxPrice;
        this._vintageMin = DEFAULT_FILTERS.vintageMin;
        this._vintageMax = DEFAULT_FILTERS.vintageMax;
        this._preset = DEFAULT_FILTERS.preset;
        this._showFilters = false;
        this._sortField = "name";
        this._sortDir = "asc";
        this._detailWine = null;
        this._showDetail = false;
        this._backingUp = false;
        this._importing = false;
        this._restoring = false;
        this._confirmRestore = false;
        this._restoreData = null;
        this._confirmImport = false;
        this._pendingImport = null;
        // Parse-time remarks (skipped / capped rows) shown with the import result.
        this._importNotes = "";
        this._importMatches = 0;
        this._statusMsg = "";
        this._serverBackingUp = false;
        this._serverBackupLabel = "";
        this._showServerRestore = false;
        this._serverBackups = [];
        this._serverRestoring = false;
        this._backupKeep = 10;
        this._backupKeepChoices = [0, 5, 10, 20, 50];
        this._storageInfo = null;
        this._enriching = "";
        this._confirmEnrich = "";
        this._confirmEnrichRetry = false;
        this._viewMode = "inventory";
        this._historyItems = [];
        this._historyLoading = false;
    }
    updated(changedProps) {
        if (changedProps.has("open") && this.open) {
            // Only the search query is transient. Sort order and filters are
            // restored from localStorage on connect and must survive a reopen —
            // resetting them here would silently undo the saved preferences.
            this._searchQuery = "";
            this._showDetail = false;
            this._detailWine = null;
            this._statusMsg = "";
            this._confirmRestore = false;
            this._confirmEnrich = "";
            this._confirmEnrichRetry = false;
            this._confirmImport = false;
            this._pendingImport = null;
            this._showServerRestore = false;
            this._restoreData = null;
            this._viewMode = "inventory";
            this._historyItems = [];
        }
    }
    _close() {
        this.open = false;
        this.dispatchEvent(new CustomEvent("close"));
    }
    // ── Preferences (sort + filters survive a reopen) ─────────────
    connectedCallback() {
        super.connectedCallback();
        this._loadPrefs();
    }
    _loadPrefs() {
        try {
            const raw = localStorage.getItem(PREFS_KEY);
            if (!raw)
                return;
            const p = JSON.parse(raw);
            if (p.sortField)
                this._sortField = p.sortField;
            if (p.sortDir)
                this._sortDir = p.sortDir;
            if (p.typeFilter)
                this._typeFilter = p.typeFilter;
            if (p.dispositionFilter)
                this._dispositionFilter = p.dispositionFilter;
            if (p.countryFilter)
                this._countryFilter = p.countryFilter;
            if (p.grapeFilter)
                this._grapeFilter = p.grapeFilter;
            if (p.foodFilter)
                this._foodFilter = p.foodFilter;
            if (p.cabinetFilter)
                this._cabinetFilter = p.cabinetFilter;
            if (typeof p.minRating === "number")
                this._minRating = p.minRating;
            if (p.maxPrice !== undefined)
                this._maxPrice = p.maxPrice;
            if (p.vintageMin !== undefined)
                this._vintageMin = p.vintageMin;
            if (p.vintageMax !== undefined)
                this._vintageMax = p.vintageMax;
            if (p.preset)
                this._preset = p.preset;
        }
        catch {
            // A corrupt or unavailable localStorage must never keep the dialog
            // from opening — fall back to defaults silently.
        }
    }
    _savePrefs() {
        try {
            localStorage.setItem(PREFS_KEY, JSON.stringify({
                sortField: this._sortField,
                sortDir: this._sortDir,
                typeFilter: this._typeFilter,
                dispositionFilter: this._dispositionFilter,
                countryFilter: this._countryFilter,
                grapeFilter: this._grapeFilter,
                foodFilter: this._foodFilter,
                cabinetFilter: this._cabinetFilter,
                minRating: this._minRating,
                maxPrice: this._maxPrice,
                vintageMin: this._vintageMin,
                vintageMax: this._vintageMax,
                preset: this._preset,
            }));
        }
        catch {
            // Private browsing / full quota — not worth surfacing.
        }
    }
    _clearFilters() {
        this._typeFilter = DEFAULT_FILTERS.typeFilter;
        this._dispositionFilter = DEFAULT_FILTERS.dispositionFilter;
        this._countryFilter = DEFAULT_FILTERS.countryFilter;
        this._grapeFilter = DEFAULT_FILTERS.grapeFilter;
        this._foodFilter = DEFAULT_FILTERS.foodFilter;
        this._cabinetFilter = DEFAULT_FILTERS.cabinetFilter;
        this._minRating = DEFAULT_FILTERS.minRating;
        this._maxPrice = DEFAULT_FILTERS.maxPrice;
        this._vintageMin = DEFAULT_FILTERS.vintageMin;
        this._vintageMax = DEFAULT_FILTERS.vintageMax;
        this._preset = DEFAULT_FILTERS.preset;
        this._searchQuery = "";
        this._savePrefs();
    }
    // Everything that is currently narrowing the list, so a persisted filter
    // can never silently hide half the cellar.
    _activeFilterCount() {
        let n = 0;
        if (this._typeFilter !== "all")
            n++;
        if (this._dispositionFilter !== "all")
            n++;
        if (this._countryFilter !== "all")
            n++;
        if (this._grapeFilter !== "all")
            n++;
        if (this._foodFilter !== "all")
            n++;
        if (this._cabinetFilter !== "all")
            n++;
        if (this._minRating > 0)
            n++;
        if (this._maxPrice !== null)
            n++;
        if (this._vintageMin !== null)
            n++;
        if (this._vintageMax !== null)
            n++;
        if (this._preset !== "all")
            n++;
        return n;
    }
    // ── Facets ────────────────────────────────────────────────────
    _countryOptions() {
        return collectFacet(this.wines, (w) => (w.country ? [w.country] : []));
    }
    _grapeOptions() {
        return collectFacet(this.wines, (w) => splitMulti(w.grape_variety));
    }
    // Vivino returns pairings from a closed vocabulary ("Beef", "Blue cheese",
    // "Spicy food"…), so offering the ones actually present in the cellar beats
    // hoping the user guesses the exact wording.
    _foodOptions() {
        return collectFacet(this.wines, (w) => splitMulti(w.food_pairings));
    }
    _winesWithoutPairings() {
        return this.wines.filter((w) => !splitMulti(w.food_pairings).length).length;
    }
    // ── Enrichment ────────────────────────────────────────────────
    // Vivino is the *only* source of food pairings; it also supplies the
    // description. Rating and photo are deliberately not part of the test —
    // Vivino has no match for plenty of bottles, and a wine that will never
    // gain a photo must not sit in this list forever nagging the user.
    _missingVivinoData(w) {
        return !w.food_pairings || !w.description;
    }
    // The AI supplies the drinking verdict and window; it never returns food
    // pairings. Critic scores are excluded for the same reason as the photo
    // above — the AI legitimately has none for many wines.
    _missingAIData(w) {
        return !w.disposition || !w.drink_window;
    }
    // Never consulted: the source has genuinely not been asked yet.
    _winesNeedingVivino() {
        return this.wines.filter((w) => !w.vivino_checked_at && this._missingVivinoData(w));
    }
    _winesNeedingAI() {
        return this.wines.filter((w) => !w.ai_checked_at && this._missingAIData(w));
    }
    // Asked, and the source had nothing. Kept apart from the counts above so a
    // retry is a deliberate act rather than an endless nag: Vivino does add
    // bottles to its catalogue over time, so retrying later is worth offering,
    // just not automatically.
    _winesVivinoNotFound() {
        return this.wines.filter((w) => !!w.vivino_checked_at && this._missingVivinoData(w));
    }
    _winesAINotFound() {
        return this.wines.filter((w) => !!w.ai_checked_at && this._missingAIData(w));
    }
    async _runEnrich(source, retry = false) {
        const wines = retry
            ? source === "vivino"
                ? this._winesVivinoNotFound()
                : this._winesAINotFound()
            : source === "vivino"
                ? this._winesNeedingVivino()
                : this._winesNeedingAI();
        this._confirmEnrich = "";
        this._confirmEnrichRetry = false;
        if (!wines.length)
            return;
        this._enriching = source;
        this._statusMsg = tn(source === "vivino" ? "inventory.enrich_running_vivino" : "inventory.enrich_running_ai", wines.length);
        try {
            const result = await this.hass.callWS({
                type: source === "vivino" ? "wine_cellar/batch_refresh_vivino" : "wine_cellar/batch_analyze_wines",
                wine_ids: wines.map((w) => w.id),
            });
            if (result?.error) {
                this._statusMsg = t("inventory.refresh_failed", { error: result.error });
            }
            else {
                const updated = result?.updated ?? 0;
                const unchanged = result?.unchanged ?? 0;
                const errors = result?.errors ?? 0;
                const parts = [tn("inventory.enrich_updated", updated)];
                if (unchanged) {
                    parts.push(tn(source === "vivino" ? "inventory.enrich_unchanged_vivino" : "inventory.enrich_unchanged_ai", unchanged));
                }
                if (errors)
                    parts.push(tn("inventory.enrich_unreachable", errors));
                if (unchanged) {
                    parts.push(retry ? t("inventory.enrich_try_later") : t("inventory.enrich_moved_to_retry"));
                }
                this._statusMsg = parts.join(" ");
                this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
            }
        }
        catch (err) {
            this._statusMsg = t("inventory.refresh_failed", { error: err.message || err });
        }
        this._enriching = "";
    }
    // ── Filtering & sorting ───────────────────────────────────────
    _matchesPreset(wine, currentYear, recentCutoff) {
        switch (this._preset) {
            case "drink_this_year": {
                if (wine.disposition === "P")
                    return false;
                const year = drinkByYear(wine);
                return year !== null ? year <= currentYear : wine.disposition === "D";
            }
            case "past_peak":
                return wine.disposition === "P";
            case "unrated":
                return !wine.user_rating;
            case "incomplete":
                return (!wine.food_pairings || !wine.description || !wine.drink_window || !wine.image_url);
            case "recent":
                return !!wine.added_at && wine.added_at >= recentCutoff;
            default:
                return true;
        }
    }
    _getFilteredAndSortedWines() {
        let wines = [...this.wines];
        if (this._typeFilter !== "all") {
            wines = wines.filter((w) => w.type === this._typeFilter);
        }
        if (this._dispositionFilter !== "all") {
            const want = this._dispositionFilter;
            wines = wines.filter((w) => want === "none" ? !w.disposition : w.disposition === want);
        }
        if (this._countryFilter !== "all") {
            const want = normalizeText(this._countryFilter);
            wines = wines.filter((w) => normalizeText(w.country) === want);
        }
        if (this._grapeFilter !== "all") {
            const want = normalizeText(this._grapeFilter);
            wines = wines.filter((w) => normalizeText(w.grape_variety).includes(want));
        }
        if (this._foodFilter !== "all") {
            const want = normalizeText(this._foodFilter);
            wines = wines.filter((w) => normalizeText(w.food_pairings).includes(want));
        }
        if (this._cabinetFilter !== "all") {
            const known = new Set(this.cabinets.map((c) => c.id));
            wines = wines.filter((w) => this._cabinetFilter === "unassigned"
                ? !w.cabinet_id || !known.has(w.cabinet_id)
                : w.cabinet_id === this._cabinetFilter);
        }
        if (this._minRating > 0) {
            wines = wines.filter((w) => (w.rating || 0) >= this._minRating);
        }
        // "Under X" can only be answered for wines that actually carry a price —
        // an unpriced bottle is unknown, not cheap.
        if (this._maxPrice !== null) {
            const max = this._maxPrice;
            wines = wines.filter((w) => {
                const price = w.retail_price || w.price;
                return !!price && price <= max;
            });
        }
        if (this._vintageMin !== null) {
            const min = this._vintageMin;
            wines = wines.filter((w) => w.vintage !== null && w.vintage >= min);
        }
        if (this._vintageMax !== null) {
            const max = this._vintageMax;
            wines = wines.filter((w) => w.vintage !== null && w.vintage <= max);
        }
        if (this._preset !== "all") {
            const currentYear = new Date().getFullYear();
            const cutoff = new Date(Date.now() - 30 * 86400000).toISOString();
            wines = wines.filter((w) => this._matchesPreset(w, currentYear, cutoff));
        }
        if (this._searchQuery) {
            wines = wines.filter((w) => matchesQuery(w, this._searchQuery, this.cabinets));
        }
        const dir = this._sortDir === "asc" ? 1 : -1;
        wines.sort((a, b) => {
            switch (this._sortField) {
                case "name":
                    return dir * a.name.localeCompare(b.name);
                case "winery":
                    return dir * (a.winery || "").localeCompare(b.winery || "");
                case "vintage":
                    return dir * ((a.vintage || 0) - (b.vintage || 0));
                case "type":
                    return dir * (a.type || "").localeCompare(b.type || "");
                case "rating":
                    return dir * ((a.rating || 0) - (b.rating || 0));
                case "user_rating":
                    return dir * ((a.user_rating || 0) - (b.user_rating || 0));
                case "price":
                    return dir * ((a.retail_price || a.price || 0) - (b.retail_price || b.price || 0));
                case "drink_by":
                    return compareNullable(drinkByYear(a), drinkByYear(b), dir, (x, y) => x - y);
                case "urgency": {
                    // Past peak first, then drink-now, then hold, then unanalyzed —
                    // within a bucket, the soonest drink-by year leads.
                    const rank = (w) => w.disposition === "P" ? 0 : w.disposition === "D" ? 1 : w.disposition === "H" ? 2 : 3;
                    const byRank = rank(a) - rank(b);
                    if (byRank !== 0)
                        return dir * byRank;
                    return compareNullable(drinkByYear(a), drinkByYear(b), dir, (x, y) => x - y);
                }
                case "purchase_date":
                    return compareNullable(a.purchase_date || null, b.purchase_date || null, dir, (x, y) => x.localeCompare(y));
                case "added_at":
                    return dir * (a.added_at || "").localeCompare(b.added_at || "");
                case "cabinet": {
                    const cabA = this.cabinets.find((c) => c.id === a.cabinet_id)?.name || "";
                    const cabB = this.cabinets.find((c) => c.id === b.cabinet_id)?.name || "";
                    return dir * cabA.localeCompare(cabB);
                }
                default:
                    return 0;
            }
        });
        return wines;
    }
    _computeStats(wines) {
        const count = wines.length;
        let totalValue = 0;
        const byType = {};
        for (const w of wines) {
            if (w.retail_price)
                totalValue += w.retail_price;
            else if (w.price)
                totalValue += w.price;
            const type = w.type || "unknown";
            byType[type] = (byType[type] || 0) + 1;
        }
        return { count, totalValue, byType };
    }
    // ── History ──────────────────────────────────────────────────
    async _switchToHistory() {
        this._viewMode = "history";
        this._historyLoading = true;
        this._loadStorageInfo();
        try {
            const result = await this.hass.callWS({ type: "wine_cellar/get_wine_history" });
            this._historyItems = (result?.history || []).sort((a, b) => (b.removed_at || "").localeCompare(a.removed_at || ""));
        }
        catch (err) {
            console.error("Failed to load wine history", err);
            this._historyItems = [];
        }
        this._historyLoading = false;
    }
    async _clearHistory() {
        try {
            await this.hass.callWS({ type: "wine_cellar/clear_wine_history" });
            this._historyItems = [];
            this._loadStorageInfo();
            this._statusMsg = t("inventory.history_cleared");
        }
        catch (err) {
            console.error("Failed to clear history", err);
        }
    }
    async _restoreFromHistory(historyId) {
        try {
            await this.hass.callWS({ type: "wine_cellar/restore_wine", history_id: historyId });
            this._historyItems = this._historyItems.filter((i) => i.id !== historyId);
            this._statusMsg = t("inventory.wine_restored");
            this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
        }
        catch (err) {
            console.error("Failed to restore wine from history", err);
            this._statusMsg = t("inventory.wine_restore_failed");
        }
    }
    _formatReason(reason) {
        return KNOWN_REASONS.has(reason) ? removalReasonLabel(reason) : reason;
    }
    _formatDate(iso) {
        if (!iso)
            return "";
        try {
            return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
        }
        catch {
            return iso;
        }
    }
    _renderHistory() {
        if (this._historyLoading) {
            return b `<div class="inv-empty">${t("inventory.history_loading")}</div>`;
        }
        if (this._historyItems.length === 0) {
            return b `
        ${this._renderStorageInfo()}
        <div class="inv-empty">${t("inventory.history_empty")}</div>
        <div class="inv-footer">
          <span class="inv-count">${tn("inventory.history_removed", 0)}</span>
        </div>
      `;
        }
        return b `
      ${this._renderStorageInfo()}
      <div class="inv-list">
        ${this._historyItems.map(item => b `
          <div class="inv-history-item">
            ${item.image_url
            ? b `<img class="inv-thumb" src="${item.image_url}" alt="" loading="lazy" />`
            : b `<div class="inv-dot" style="background:${WINE_TYPE_COLORS[item.type] || "#999"}"></div>`}
            <div class="inv-info">
              <div class="inv-name">${item.name}</div>
              <div class="inv-meta">
                ${item.winery}${item.vintage ? ` · ${item.vintage}` : ""}
                · <span class="inv-reason-badge">${this._formatReason(item.reason)}</span>
              </div>
            </div>
            <div class="inv-right">
              ${item.price ? b `<div class="inv-price">${this.currency} ${item.price.toFixed(0)}</div>` : A}
              <div class="inv-location">${this._formatDate(item.removed_at)}</div>
              <button class="inv-btn" style="margin-top:4px" @click=${() => this._restoreFromHistory(item.id)}>${t("inventory.restore")}</button>
            </div>
          </div>
        `)}
      </div>
      <div class="inv-footer">
        <span class="inv-count">${tn("inventory.history_removed", this._historyItems.length)}</span>
        ${this._statusMsg
            ? b `<div class="inv-status">${this._statusMsg}</div>`
            : A}
        <div class="inv-footer-btns">
          <button class="inv-btn" @click=${this._clearHistory}>${t("inventory.clear_history")}</button>
        </div>
      </div>
    `;
    }
    // A plural sentence (tn) with its {count} in bold.
    _boldCount(key, n) {
        return withValue(tn(key, n, { count: MARK }), b `<strong>${n}</strong>`);
    }
    // Sits under the list: how many bottles are still missing data, and the two
    // actions that can fill it. Each source is labelled with what it actually
    // supplies, so nobody runs AI hoping for food pairings.
    _renderEnrichRow(source, wines, retry, text, label) {
        if (!wines.length)
            return A;
        if (source === "ai" && !this.hasGemini)
            return A;
        const busy = !!this._enriching;
        return b `
      <div class="inv-enrich-row ${retry ? "retry" : ""}">
        <span class="inv-enrich-text">${text}</span>
        <button
          class="inv-btn"
          ?disabled=${busy}
          @click=${() => {
            this._confirmEnrich = source;
            this._confirmEnrichRetry = retry;
        }}
        >
          ${this._enriching === source ? t("inventory.working") : `${label} (${wines.length})`}
        </button>
      </div>
    `;
    }
    _renderEnrichBar() {
        const needVivino = this._winesNeedingVivino();
        const needAI = this._winesNeedingAI();
        const missVivino = this._winesVivinoNotFound();
        const missAI = this._winesAINotFound();
        if (!needVivino.length && !needAI.length && !missVivino.length && !missAI.length) {
            return A;
        }
        return b `
      <div class="inv-enrich">
        ${this._renderEnrichRow("vivino", needVivino, false, this._boldCount("inventory.enrich_need_vivino", needVivino.length), t("inventory.fill_from_vivino"))}
        ${this._renderEnrichRow("ai", needAI, false, this._boldCount("inventory.enrich_need_ai", needAI.length), t("inventory.analyze_with_ai"))}
        ${this._renderEnrichRow("vivino", missVivino, true, this._boldCount("inventory.enrich_miss_vivino", missVivino.length), t("inventory.retry_vivino"))}
        ${this._renderEnrichRow("ai", missAI, true, this._boldCount("inventory.enrich_miss_ai", missAI.length), t("inventory.retry_ai"))}
      </div>
    `;
    }
    _renderEnrichConfirm() {
        if (!this._confirmEnrich)
            return A;
        const source = this._confirmEnrich;
        const retry = this._confirmEnrichRetry;
        const count = retry
            ? source === "vivino"
                ? this._winesVivinoNotFound().length
                : this._winesAINotFound().length
            : source === "vivino"
                ? this._winesNeedingVivino().length
                : this._winesNeedingAI().length;
        return b `
      <div class="inv-confirm-overlay" @click=${() => (this._confirmEnrich = "")}>
        <div class="inv-confirm-box" @click=${(e) => e.stopPropagation()}>
          <h3>
            ${source === "vivino"
            ? retry
                ? `🍇 ${t("inventory.confirm_vivino_retry_title")}`
                : `🍇 ${t("inventory.confirm_vivino_title")}`
            : retry
                ? `🤖 ${t("inventory.confirm_ai_retry_title")}`
                : `🤖 ${t("inventory.confirm_ai_title")}`}
          </h3>
          <p>${tn("inventory.enrich_confirm_body", count)}</p>
          <div class="inv-confirm-stats">
            ${retry
            ? t("inventory.enrich_confirm_retry_note")
            : source === "vivino"
                ? t("inventory.enrich_confirm_note_vivino")
                : t("inventory.enrich_confirm_note_ai")}
          </div>
          <div class="inv-confirm-stats">
            ${source === "vivino"
            ? t("inventory.enrich_fills_vivino")
            : t("inventory.enrich_fills_ai")}
          </div>
          <div class="inv-confirm-btns">
            <button class="inv-confirm-cancel" @click=${() => (this._confirmEnrich = "")}>
              ${t("common.cancel")}
            </button>
            <button class="inv-confirm-go" @click=${() => this._runEnrich(source, retry)}>
              ${t("inventory.start")}
            </button>
          </div>
        </div>
      </div>
    `;
    }
    _renderStorageInfo() {
        const info = this._storageInfo;
        if (!info)
            return A;
        const share = info.total_bytes
            ? Math.round((info.history_bytes / info.total_bytes) * 100)
            : 0;
        const heavy = info.history_bytes > 512 * 1024;
        return b `
      <div class="inv-storage-info ${heavy ? "heavy" : ""}">
        ${tn("inventory.storage_info", info.wines_count, {
            total: this._formatBytes(info.total_bytes),
            history: this._formatBytes(info.history_bytes),
            share,
            archived: info.history_count,
        })}
        ${heavy
            ? b `<br /><small>${t("inventory.storage_heavy")}</small>`
            : A}
      </div>
    `;
    }
    // ── Export CSV ─────────────────────────────────────────────────
    _exportCSV() {
        const wines = this._getFilteredAndSortedWines();
        const headers = [
            "ID",
            "Name", "Winery", "Vintage", "Type", "Region", "Country",
            "Grape Variety", "Rating", "Ratings Count", "Purchase Price",
            "Retail Price", "Purchase Date", "Drink By", "Drink Window",
            "Disposition", "Notes", "Description", "Food Pairings",
            "Alcohol", "Cabinet", "Row", "Col", "Zone", "Depth",
            "User Rating", "Added At",
        ];
        const escapeCSV = (val) => {
            if (val === null || val === undefined)
                return "";
            const str = String(val);
            if (str.includes(",") || str.includes('"') || str.includes("\n") || str.includes("\r")) {
                return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
        };
        const rows = wines.map((w) => [
            w.id,
            w.name, w.winery, w.vintage, w.type, w.region, w.country,
            w.grape_variety, w.rating, w.ratings_count, w.price,
            w.retail_price, w.purchase_date, w.drink_by, w.drink_window,
            w.disposition, w.notes, w.description, w.food_pairings,
            w.alcohol,
            this.cabinets.find((c) => c.id === w.cabinet_id)?.name || "",
            w.row !== null ? w.row + 1 : "",
            w.col !== null ? w.col + 1 : "",
            w.zone, w.depth, w.user_rating, w.added_at,
        ]
            .map(escapeCSV)
            .join(","));
        // Excel only recognizes a CSV as UTF-8 when it starts with a BOM;
        // without it every accented wine name comes back mangled.
        const csv = "\ufeff" + [headers.join(","), ...rows].join("\n");
        this._downloadFile(csv, `wine-cellar-inventory-${new Date().toISOString().slice(0, 10)}.csv`, "text/csv;charset=utf-8;");
    }
    // ── Backup JSON ───────────────────────────────────────────────
    async _backupJSON() {
        this._backingUp = true;
        this._statusMsg = "";
        try {
            const result = await this.hass.callWS({ type: "wine_cellar/get_backup" });
            const json = JSON.stringify(result, null, 2);
            this._downloadFile(json, `wine-cellar-backup-${new Date().toISOString().slice(0, 10)}.json`, "application/json");
            this._statusMsg = t("inventory.backup_saved", {
                contents: this._contents(result.wines?.length || 0, result.cabinets?.length || 0, result.buy_list?.length || 0),
            });
        }
        catch (err) {
            this._statusMsg = t("inventory.backup_failed", { error: err.message || err });
        }
        this._backingUp = false;
    }
    // ── Import CSV ────────────────────────────────────────────────
    _triggerImportCSV() {
        const input = this.shadowRoot?.querySelector("#inv-csv-input");
        if (input) {
            input.value = "";
            input.click();
        }
    }
    async _handleImportCSV(e) {
        const file = e.target.files?.[0];
        if (!file)
            return;
        this._statusMsg = "";
        // Bytes, not file.text(): CellarTracker and Excel often write
        // Windows-1252, which text() would turn into replacement characters.
        const parsed = parseWineCsv(decodeCsvBytes(await file.arrayBuffer()));
        if (parsed.error) {
            this._statusMsg = t("csv.import_failed", { error: t(`csv.error.${parsed.error}`) });
            return;
        }
        const wines = parsed.wines;
        this._importNotes = [
            parsed.skippedConsumed ? tn("csv.skipped_consumed", parsed.skippedConsumed) : "",
            parsed.cappedRows
                ? tn("csv.capped_rows", parsed.cappedRows, { max: MAX_BOTTLES_PER_ROW })
                : "",
        ].filter(Boolean).join(" ");
        // A CSV exported from here carries each bottle's ID. When those IDs match
        // wines already in the cellar the user almost certainly edited an export
        // (bulk price or drinking-window changes) and wants those bottles
        // updated, not duplicated — so ask instead of silently doubling the cellar.
        const knownIds = new Set(this.wines.map((w) => w.id));
        this._importMatches = wines.filter((w) => typeof w.id === "string" && knownIds.has(w.id)).length;
        if (this._importMatches > 0) {
            this._pendingImport = wines;
            this._confirmImport = true;
            return;
        }
        await this._runImport(wines, "add");
    }
    async _runImport(wines, mode) {
        this._confirmImport = false;
        this._pendingImport = null;
        this._importing = true;
        this._statusMsg = "";
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/import_wines",
                wines,
                mode,
            });
            const added = result.imported || 0;
            const updated = result.updated || 0;
            const skipped = result.location_skipped || 0;
            const base = updated
                ? added
                    ? tn("csv.result_updated_added", updated, { added })
                    : tn("csv.result_updated", updated)
                : tn("csv.result_imported", added);
            const placed = skipped ? `${base} ${tn("csv.location_skipped", skipped)}` : base;
            this._statusMsg = this._importNotes ? `${placed} ${this._importNotes}` : placed;
            this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
        }
        catch (err) {
            this._statusMsg = t("csv.import_failed", { error: err.message || err });
        }
        this._importing = false;
    }
    // ── Restore JSON ──────────────────────────────────────────────
    _triggerRestore() {
        const input = this.shadowRoot?.querySelector("#inv-json-input");
        if (input) {
            input.value = "";
            input.click();
        }
    }
    async _handleRestoreFile(e) {
        const file = e.target.files?.[0];
        if (!file)
            return;
        try {
            const text = await file.text();
            const data = JSON.parse(text);
            if (!data.wines || !Array.isArray(data.wines)) {
                this._statusMsg = t("inventory.invalid_backup_no_wines");
                return;
            }
            if (!data.cabinets || !Array.isArray(data.cabinets)) {
                this._statusMsg = t("inventory.invalid_backup_no_cabinets");
                return;
            }
            this._restoreData = data;
            this._confirmRestore = true;
        }
        catch (err) {
            this._statusMsg = t("inventory.invalid_json", { error: err.message || err });
        }
    }
    async _executeRestore() {
        if (!this._restoreData)
            return;
        this._confirmRestore = false;
        this._restoring = true;
        this._statusMsg = "";
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/restore_backup",
                backup: this._restoreData,
            });
            if (result.error) {
                this._statusMsg = t("inventory.restore_failed", { error: result.error });
            }
            else {
                this._statusMsg = t("inventory.restored", {
                    contents: this._contents(result.wines, result.cabinets, result.buy_list),
                });
                this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
            }
        }
        catch (err) {
            this._statusMsg = t("inventory.restore_failed", { error: err.message || err });
        }
        this._restoring = false;
        this._restoreData = null;
    }
    // ── Cloud Sync (Google Drive / file system) ──────────────────
    async _serverBackupSave() {
        this._serverBackingUp = true;
        this._serverBackupLabel = t("common.saving");
        this._statusMsg = "";
        try {
            const result = await this.hass.callWS({ type: "wine_cellar/server_backup_save" });
            if (result && result.error) {
                this._statusMsg = t("inventory.server_backup_failed", { error: result.error });
                this._serverBackupLabel = "";
            }
            else {
                this._statusMsg = t("inventory.server_backup_saved", {
                    contents: this._contents(result?.wines, result?.cabinets),
                });
                this._serverBackupLabel = `✅ ${t("inventory.saved")}`;
                setTimeout(() => { this._serverBackupLabel = ""; }, 4000);
            }
        }
        catch (err) {
            this._statusMsg = t("inventory.server_backup_failed", { error: err.message || err });
            this._serverBackupLabel = "";
        }
        this._serverBackingUp = false;
    }
    async _serverBackupShowRestore() {
        this._showServerRestore = true;
        this._statusMsg = "";
        try {
            const result = await this.hass.callWS({ type: "wine_cellar/server_backup_list" });
            this._serverBackups = result?.backups || [];
            if (typeof result?.keep === "number")
                this._backupKeep = result.keep;
            if (Array.isArray(result?.keep_choices))
                this._backupKeepChoices = result.keep_choices;
        }
        catch (err) {
            this._statusMsg = t("inventory.list_backups_failed", { error: err.message || err });
            this._serverBackups = [];
        }
    }
    _formatBytes(bytes) {
        if (!bytes)
            return t("inventory.size_kb", { n: 0 });
        if (bytes < 1024)
            return t("inventory.size_b", { n: bytes });
        if (bytes < 1024 * 1024)
            return t("inventory.size_kb", { n: Math.round(bytes / 1024) });
        return t("inventory.size_mb", { n: (bytes / (1024 * 1024)).toFixed(1) });
    }
    // "12 wines, 2 racks[, 3 buy list items]" for backup and restore messages.
    // A count the server did not report is shown as "?".
    _contents(wines, racks, buyList) {
        const count = (key, n) => typeof n === "number" ? tn(key, n) : tn(key, NaN, { count: "?" });
        const parts = [count("common.wines", wines), count("inventory.racks", racks)];
        if (buyList !== undefined)
            parts.push(count("inventory.buy_list_items", buyList));
        return parts.join(", ");
    }
    async _setBackupKeep(keep) {
        this._backupKeep = keep;
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_settings",
                updates: { server_backup_keep: keep },
            });
            this._statusMsg =
                keep === 0 ? t("inventory.keep_every") : tn("inventory.keep_recent", keep);
        }
        catch (err) {
            this._statusMsg = t("inventory.keep_save_failed", { error: err.message || err });
        }
    }
    async _serverBackupDelete(filename) {
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/server_backup_delete",
                filename,
            });
            if (result?.error) {
                this._statusMsg = t("inventory.delete_failed", { error: result.error });
                return;
            }
            this._serverBackups = this._serverBackups.filter((b) => b.filename !== filename);
            this._statusMsg = t("inventory.deleted_file", { filename });
        }
        catch (err) {
            this._statusMsg = t("inventory.delete_failed", { error: err.message || err });
        }
    }
    async _loadStorageInfo() {
        try {
            this._storageInfo = await this.hass.callWS({ type: "wine_cellar/get_storage_info" });
        }
        catch {
            this._storageInfo = null;
        }
    }
    async _serverBackupRestore(filename) {
        this._showServerRestore = false;
        this._serverRestoring = true;
        this._statusMsg = "";
        try {
            const result = await this.hass.callWS({ type: "wine_cellar/server_backup_restore", filename });
            if (result.error) {
                this._statusMsg = t("inventory.restore_failed", { error: result.error });
            }
            else {
                this._statusMsg = t("inventory.restored_from", {
                    contents: this._contents(result.wines, result.cabinets),
                    filename,
                });
                this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
            }
        }
        catch (err) {
            this._statusMsg = t("inventory.restore_failed", { error: err.message || err });
        }
        this._serverRestoring = false;
    }
    // ── Helpers ───────────────────────────────────────────────────
    _downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    _showWineDetail(wine) {
        this._detailWine = wine;
        this._showDetail = true;
    }
    // Parses a number input back to `null` when emptied, so clearing a bound
    // actually removes the filter instead of turning it into 0.
    _numberOrNull(e) {
        const raw = e.target.value.trim();
        if (!raw)
            return null;
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? parsed : null;
    }
    _renderFilterPanel(missingPairings) {
        const foodOptions = this._foodOptions();
        const countryOptions = this._countryOptions();
        const grapeOptions = this._grapeOptions();
        return b `
      <div class="inv-filter-panel">
        <label class="inv-filter-field">
          <span>${t("inventory.filter_ready")}</span>
          <select
            @change=${(e) => {
            this._dispositionFilter = e.target.value;
            this._savePrefs();
        }}
          >
            <option value="all" ?selected=${this._dispositionFilter === "all"}>${t("inventory.any")}</option>
            <option value="D" ?selected=${this._dispositionFilter === "D"}>${t("inventory.drink_now")}</option>
            <option value="H" ?selected=${this._dispositionFilter === "H"}>${t("inventory.hold")}</option>
            <option value="P" ?selected=${this._dispositionFilter === "P"}>${t("inventory.past_peak")}</option>
            <option value="none" ?selected=${this._dispositionFilter === "none"}>
              ${t("inventory.not_analyzed")}
            </option>
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${t("inventory.filter_pairs_with")}</span>
          <select
            @change=${(e) => {
            this._foodFilter = e.target.value;
            this._savePrefs();
        }}
          >
            <option value="all" ?selected=${this._foodFilter === "all"}>${t("inventory.any_food")}</option>
            ${foodOptions.map((f) => b `<option value=${f} ?selected=${this._foodFilter === f}>${f}</option>`)}
          </select>
          ${missingPairings
            ? b `<small class="inv-filter-hint"
                >${tn("inventory.missing_pairings_hint", missingPairings, {
                button: t("inventory.fill_from_vivino"),
            })}</small
              >`
            : A}
        </label>

        <label class="inv-filter-field">
          <span>${t("inventory.filter_country")}</span>
          <select
            @change=${(e) => {
            this._countryFilter = e.target.value;
            this._savePrefs();
        }}
          >
            <option value="all" ?selected=${this._countryFilter === "all"}>${t("inventory.any")}</option>
            ${countryOptions.map((c) => b `<option value=${c} ?selected=${this._countryFilter === c}>${c}</option>`)}
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${t("common.grape_short")}</span>
          <select
            @change=${(e) => {
            this._grapeFilter = e.target.value;
            this._savePrefs();
        }}
          >
            <option value="all" ?selected=${this._grapeFilter === "all"}>${t("inventory.any")}</option>
            ${grapeOptions.map((g) => b `<option value=${g} ?selected=${this._grapeFilter === g}>${g}</option>`)}
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${t("inventory.filter_cabinet")}</span>
          <select
            @change=${(e) => {
            this._cabinetFilter = e.target.value;
            this._savePrefs();
        }}
          >
            <option value="all" ?selected=${this._cabinetFilter === "all"}>${t("inventory.any")}</option>
            ${this.cabinets.map((c) => b `<option value=${c.id} ?selected=${this._cabinetFilter === c.id}>
                  ${c.name}
                </option>`)}
            <option value="unassigned" ?selected=${this._cabinetFilter === "unassigned"}>
              ${t("location.unassigned")}
            </option>
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${t("inventory.filter_min_rating")}</span>
          <select
            @change=${(e) => {
            this._minRating = Number(e.target.value);
            this._savePrefs();
        }}
          >
            ${[0, 3, 3.5, 4, 4.5].map((r) => b `<option value=${r} ?selected=${this._minRating === r}>
                  ${r === 0 ? t("inventory.any") : `★ ${r}+`}
                </option>`)}
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${t("inventory.filter_max_price")}</span>
          <input
            type="number"
            min="0"
            placeholder=${t("inventory.any")}
            .value=${this._maxPrice === null ? "" : String(this._maxPrice)}
            @change=${(e) => {
            this._maxPrice = this._numberOrNull(e);
            this._savePrefs();
        }}
          />
          <small class="inv-filter-hint">${t("inventory.priced_only")}</small>
        </label>

        <label class="inv-filter-field">
          <span>${t("inventory.filter_vintage")}</span>
          <div class="inv-filter-range">
            <input
              type="number"
              placeholder=${t("inventory.vintage_from")}
              .value=${this._vintageMin === null ? "" : String(this._vintageMin)}
              @change=${(e) => {
            this._vintageMin = this._numberOrNull(e);
            this._savePrefs();
        }}
            />
            <input
              type="number"
              placeholder=${t("inventory.vintage_to")}
              .value=${this._vintageMax === null ? "" : String(this._vintageMax)}
              @change=${(e) => {
            this._vintageMax = this._numberOrNull(e);
            this._savePrefs();
        }}
            />
          </div>
        </label>
      </div>
    `;
    }
    _renderWineItem(wine) {
        const typeColor = WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red;
        const location = getWineLocation(wine, this.cabinets).text;
        // Sorting by drink-by is useless if the value stays invisible.
        const drinkBy = drinkByYear(wine);
        const displayPrice = wine.retail_price || wine.price;
        // A retail_price keeps the currency it was actually captured in — show
        // that instead of the globally selected one, or a stale price ends up
        // mislabeled as if it were in the new currency.
        const displayCurrency = wine.retail_price ? (wine.retail_price_currency || this.currency) : this.currency;
        return b `
      <div class="inv-item" @click=${() => this._showWineDetail(wine)}>
        ${wine.image_url
            ? b `<img class="inv-thumb" src="${wine.image_url}" alt="" loading="lazy" />`
            : b `<div class="inv-dot" style="background: ${typeColor}"></div>`}
        <div class="inv-info">
          <div class="inv-name">${wine.name}</div>
          <div class="inv-meta">
            ${wine.winery}${wine.vintage ? ` · ${wine.vintage}` : ""}${wine.rating
            ? ` · ★${wine.rating.toFixed(1)}`
            : ""}${wine.disposition
            ? b ` ·
                  <span
                    style="color: ${wine.disposition === "D"
                ? "#2e7d32"
                : wine.disposition === "H"
                    ? "#1565c0"
                    : wine.disposition === "P"
                        ? "#c62828"
                        : "inherit"}"
                    >${wine.disposition === "D"
                ? t("inventory.disposition_drink")
                : wine.disposition === "H"
                    ? t("inventory.disposition_hold")
                    : wine.disposition === "P"
                        ? t("inventory.disposition_past_peak")
                        : ""}</span
                  >`
            : A}${drinkBy
            ? b ` · <span class="inv-drink-by">${t("inventory.drink_by_year", { year: drinkBy })}</span>`
            : A}
          </div>
        </div>
        <div class="inv-right">
          ${displayPrice ? b `<div class="inv-price">${displayCurrency} ${displayPrice.toFixed(0)}</div>` : A}
          <div class="inv-location">${location}</div>
        </div>
      </div>
    `;
    }
    render() {
        if (!this.open)
            return A;
        const filteredWines = this._getFilteredAndSortedWines();
        const activeFilters = this._activeFilterCount();
        const narrowed = activeFilters > 0 || !!this._searchQuery;
        // With a filter on, cellar-wide totals are the wrong answer: the point of
        // narrowing is to know what the *selection* holds and what it is worth.
        const allStats = this._computeStats(narrowed ? filteredWines : this.wines);
        const missingPairings = this._winesWithoutPairings();
        const sortFields = [
            "name",
            "winery",
            "vintage",
            "type",
            "rating",
            "user_rating",
            "price",
            "drink_by",
            "urgency",
            "purchase_date",
            "added_at",
            "cabinet",
        ];
        const sortOptions = sortFields.map((value) => ({ value, label: t(`inventory.sort.${value}`) }));
        const presetIds = ["all", "drink_this_year", "past_peak", "unrated", "incomplete", "recent"];
        const presets = presetIds.map((id) => ({
            id,
            label: t(`inventory.preset.${id}`),
            hint: t(`inventory.preset.${id}_hint`, { year: new Date().getFullYear() }),
        }));
        const filters = [
            { id: "all", label: t("common.all") },
            ...WINE_TYPES.map((type) => ({ id: type, label: wineTypeLabel(type) })),
        ];
        const busy = this._importing || this._restoring || this._backingUp || this._serverBackingUp || this._serverRestoring;
        return b `
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:800px;position:relative" @click=${(e) => e.stopPropagation()}>
          <!-- Header -->
          <div class="inv-header">
            <span class="inv-header-title">📦 ${t("inventory.title")}</span>
            <button class="inv-close" @click=${this._close}>✕</button>
          </div>

          <!-- Inventory / History Toggle -->
          <div class="inv-toggle">
            <button
              class="${this._viewMode === "inventory" ? "active" : ""}"
              @click=${() => { this._viewMode = "inventory"; }}
            >${t("inventory.tab_inventory")}</button>
            <button
              class="${this._viewMode === "history" ? "active" : ""}"
              @click=${() => this._switchToHistory()}
            >${t("inventory.tab_history")}</button>
          </div>

          ${this._viewMode === "history" ? this._renderHistory() : b `
          <!-- Summary Stats -->
          <div class="inv-stats">
            <div class="stat">
              ${narrowed
            ? withValue(tn("inventory.stat_bottles_of", this.wines.length, { shown: MARK }), b `<span class="stat-value">${allStats.count}</span>`)
            : withValue(tn("inventory.stat_bottles", allStats.count, { count: MARK }), b `<span class="stat-value">${allStats.count}</span>`)}
            </div>
            ${allStats.totalValue
            ? b `
                  <div class="stat">
                    ${withValue(t("inventory.stat_value", { value: MARK }), b `<span class="stat-value"
                        >${this.currency} ${allStats.totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span
                      >`)}
                  </div>
                `
            : A}
            ${Object.entries(allStats.byType).map(([type, count]) => b `
                <div class="stat">
                  <span
                    class="inv-type-dot-sm"
                    style="background:${WINE_TYPE_COLORS[type] || "#999"}"
                  ></span>
                  <span class="stat-value">${count}</span>
                  ${type === "unknown" ? t("common.unknown") : wineTypeLabel(type)}
                </div>
              `)}
          </div>

          <!-- Search + Sort -->
          <div class="inv-controls">
            <div class="inv-search-wrapper">
              <span class="inv-search-icon">🔍</span>
              <input
                type="text"
                placeholder=${t("inventory.search_placeholder")}
                .value=${this._searchQuery}
                @input=${(e) => {
            this._searchQuery = e.target.value;
        }}
              />
            </div>
            <div class="inv-sort">
              <select
                @change=${(e) => {
            this._sortField = e.target.value;
            this._savePrefs();
        }}
              >
                ${sortOptions.map((o) => b `<option value=${o.value} ?selected=${this._sortField === o.value}>
                      ${o.label}
                    </option>`)}
              </select>
              <button
                class="inv-sort-dir"
                @click=${() => {
            this._sortDir = this._sortDir === "asc" ? "desc" : "asc";
            this._savePrefs();
        }}
                title="${this._sortDir === "asc" ? t("inventory.sort_ascending") : t("inventory.sort_descending")}"
              >
                ${this._sortDir === "asc" ? "↑" : "↓"}
              </button>
              <button
                class="inv-filter-toggle ${activeFilters ? "active" : ""}"
                @click=${() => {
            this._showFilters = !this._showFilters;
        }}
                title=${t("inventory.more_filters")}
              >
                ⚙︎ ${t("inventory.filters")}${activeFilters
            ? b `<span class="inv-filter-badge">${activeFilters}</span>`
            : A}
              </button>
            </div>
          </div>

          <!-- Quick views -->
          <div class="inv-chips">
            ${presets.map((p) => b `
                <button
                  class="inv-chip preset ${this._preset === p.id ? "active" : ""}"
                  title=${p.hint}
                  @click=${() => {
            this._preset = p.id;
            this._savePrefs();
        }}
                >
                  ${p.label}
                </button>
              `)}
          </div>

          <!-- Type Filter Chips -->
          <div class="inv-chips">
            ${filters.map((f) => b `
                <button
                  class="inv-chip ${this._typeFilter === f.id ? "active" : ""}"
                  @click=${() => {
            this._typeFilter = f.id;
            this._savePrefs();
        }}
                >
                  ${f.label}
                </button>
              `)}
          </div>

          ${this._showFilters ? this._renderFilterPanel(missingPairings) : A}

          ${narrowed
            ? b `
                <div class="inv-active-filters">
                  <span
                    >${tn("inventory.shown_of_total", this.wines.length, {
                shown: filteredWines.length,
            })}${activeFilters
                ? ` · ${tn("inventory.filters_active", activeFilters)}`
                : ""}</span
                  >
                  <button class="inv-clear-filters" @click=${this._clearFilters}>
                    ${t("inventory.clear_all")}
                  </button>
                </div>
              `
            : A}

          ${this._renderEnrichBar()}

          <!-- Wine List -->
          <div class="inv-list">
            ${filteredWines.length === 0
            ? b `<div class="inv-empty">${t("inventory.no_match")}</div>`
            : filteredWines.map((w) => this._renderWineItem(w))}
          </div>

          <!-- Footer -->
          <div class="inv-footer">
            <span class="inv-count">
              ${filteredWines.length === this.wines.length
            ? tn("common.wines", filteredWines.length)
            : tn("inventory.shown_of_total_short", this.wines.length, { shown: filteredWines.length })}
            </span>
            ${this._statusMsg
            ? b `<div class="inv-status">${this._statusMsg}</div>`
            : A}
            <div class="inv-footer-btns">
              <button
                class="inv-btn"
                @click=${this._serverBackupSave}
                ?disabled=${busy}
                title=${t("inventory.server_backup_title")}
              >
                ${this._serverBackupLabel || t("inventory.server_backup")}
              </button>
              <button
                class="inv-btn"
                @click=${this._serverBackupShowRestore}
                ?disabled=${busy}
                title=${t("inventory.server_restore_title")}
              >
                ${this._serverRestoring ? t("inventory.restoring") : t("inventory.server_restore")}
              </button>
              <button
                class="inv-btn"
                @click=${this._backupJSON}
                ?disabled=${busy}
                title=${t("inventory.download_title")}
              >
                ${this._backingUp ? t("common.saving") : t("inventory.download")}
              </button>
              <button
                class="inv-btn"
                @click=${this._triggerRestore}
                ?disabled=${busy}
                title=${t("inventory.upload_title")}
              >
                ${this._restoring ? t("inventory.restoring") : t("inventory.upload")}
              </button>
              <button
                class="inv-btn"
                @click=${this._triggerImportCSV}
                ?disabled=${busy}
                title=${t("inventory.import_csv_title")}
              >
                ${this._importing ? t("inventory.importing") : t("inventory.import_csv")}
              </button>
              <button
                class="inv-btn"
                @click=${this._exportCSV}
                ?disabled=${busy}
                title=${t("inventory.export_csv_title")}
              >
                ${t("inventory.export_csv")}
              </button>
            </div>
          </div>

          `}

          <!-- Hidden file inputs -->
          <input
            type="file"
            id="inv-csv-input"
            accept=".csv,.tsv,.txt"
            style="display:none"
            @change=${this._handleImportCSV}
          />
          <input
            type="file"
            id="inv-json-input"
            accept=".json"
            style="display:none"
            @change=${this._handleRestoreFile}
          />

          <!-- Server Restore Picker Overlay -->
          ${this._showServerRestore
            ? b `
                <div class="inv-confirm-overlay" @click=${() => (this._showServerRestore = false)}>
                  <div class="inv-confirm-box" style="max-width:420px" @click=${(e) => e.stopPropagation()}>
                    <h3>${t("inventory.server_backups_title")}</h3>
                    <label class="inv-keep-row">
                      <span>${t("inventory.keep_last")}</span>
                      <select
                        @change=${(e) => this._setBackupKeep(Number(e.target.value))}
                      >
                        ${this._backupKeepChoices.map((n) => b `<option value=${n} ?selected=${this._backupKeep === n}>
                            ${n === 0 ? t("inventory.keep_all_option") : tn("inventory.keep_n_option", n)}
                          </option>`)}
                      </select>
                    </label>
                    ${this._serverBackups.length === 0
                ? b `<p>${t("inventory.no_server_backups", { button: t("inventory.server_backup") })}</p>`
                : b `
                        <p>
                          ${withValue(t("inventory.server_restore_intro", { replace: MARK }), b `<strong>${t("inventory.replace_word")}</strong>`)}
                          ${tn("inventory.backups_stored", this._serverBackups.length, {
                    size: this._formatBytes(this._serverBackups.reduce((sum, b) => sum + (b.size || 0), 0)),
                })}
                        </p>
                        <div class="inv-backup-list">
                          ${this._serverBackups.map((b$1) => b `
                              <div class="inv-backup-row">
                                <button
                                  class="inv-btn inv-backup-pick"
                                  @click=${() => this._serverBackupRestore(b$1.filename)}
                                >
                                  <div>${b$1.timestamp ? new Date(b$1.timestamp).toLocaleString() : b$1.filename}</div>
                                  <div class="inv-backup-meta">
                                    ${b$1.error
                    ? t("inventory.unreadable_file")
                    : `${this._contents(b$1.wines, b$1.cabinets)} · ${this._formatBytes(b$1.size || 0)}`}
                                  </div>
                                </button>
                                <button
                                  class="inv-backup-del"
                                  title=${t("inventory.delete_backup_title")}
                                  @click=${() => this._serverBackupDelete(b$1.filename)}
                                >
                                  🗑
                                </button>
                              </div>
                            `)}
                        </div>
                      `}
                    <div class="inv-confirm-btns">
                      <button class="inv-confirm-cancel" @click=${() => (this._showServerRestore = false)}>
                        ${t("common.close")}
                      </button>
                    </div>
                  </div>
                </div>
              `
            : A}

          ${this._renderEnrichConfirm()}

          <!-- CSV Import Mode Overlay -->
          ${this._confirmImport && this._pendingImport
            ? b `
                <div class="inv-confirm-overlay" @click=${() => (this._confirmImport = false)}>
                  <div class="inv-confirm-box" @click=${(e) => e.stopPropagation()}>
                    <h3>📄 ${t("inventory.update_existing_title")}</h3>
                    <p>${t("inventory.update_existing_body")}</p>
                    <div class="inv-confirm-stats">
                      ${this._boldCount("inventory.import_matches", this._importMatches)} ·
                      ${this._boldCount("inventory.import_new", this._pendingImport.length - this._importMatches)}
                      <br />
                      <small>${t("inventory.update_only_columns")}</small>
                    </div>
                    <div class="inv-confirm-btns">
                      <button
                        class="inv-confirm-cancel"
                        @click=${() => this._runImport(this._pendingImport, "add")}
                      >
                        ${t("inventory.add_all_new")}
                      </button>
                      <button
                        class="inv-confirm-go"
                        @click=${() => this._runImport(this._pendingImport, "update")}
                      >
                        ${tn("inventory.update_n", this._importMatches)}
                      </button>
                    </div>
                  </div>
                </div>
              `
            : A}

          <!-- Restore Confirmation Overlay -->
          ${this._confirmRestore && this._restoreData
            ? b `
                <div class="inv-confirm-overlay" @click=${() => (this._confirmRestore = false)}>
                  <div class="inv-confirm-box" @click=${(e) => e.stopPropagation()}>
                    <h3>🔄 ${t("inventory.restore_title")}</h3>
                    <p>
                      ${withValue(t("inventory.restore_body", { replace: MARK }), b `<strong>${t("inventory.replace_word")}</strong>`)}
                    </p>
                    <div class="inv-confirm-stats">
                      ${t("inventory.backup_contains")}<br />
                      ${this._boldCount("common.wines", this._restoreData.wines?.length || 0)} ·
                      ${this._boldCount("inventory.racks", this._restoreData.cabinets?.length || 0)} ·
                      ${this._boldCount("inventory.buy_list_items", this._restoreData.buy_list?.length || 0)}
                      ${this._restoreData.timestamp
                ? b `<br /><small>${t("inventory.created", {
                    date: new Date(this._restoreData.timestamp).toLocaleString(),
                })}</small>`
                : A}
                    </div>
                    <div class="inv-confirm-btns">
                      <button class="inv-confirm-cancel" @click=${() => (this._confirmRestore = false)}>
                        ${t("common.cancel")}
                      </button>
                      <button class="inv-confirm-go" @click=${this._executeRestore}>
                        ${t("inventory.restore_now")}
                      </button>
                    </div>
                  </div>
                </div>
              `
            : A}
        </div>
      </div>

      <!-- Sub-dialog: Wine Detail -->
      <wine-detail-dialog
        .wine=${this._detailWine}
        .hass=${this.hass}
        .cabinets=${this.cabinets}
        .open=${this._showDetail}
        .hasGemini=${this.hasGemini}
        .mode=${"cellar"}
        @close=${() => (this._showDetail = false)}
        @wine-updated=${() => {
            this.dispatchEvent(new CustomEvent("wine-updated", { bubbles: true, composed: true }));
        }}
        @locate-wine=${(e) => {
            this._showDetail = false;
            this.dispatchEvent(new CustomEvent("locate-wine", { detail: e.detail, bubbles: true, composed: true }));
        }}
        @copy-wine=${(e) => {
            this._showDetail = false;
            this.dispatchEvent(new CustomEvent("copy-wine", { detail: e.detail, bubbles: true, composed: true }));
        }}
        @move-wine=${(e) => {
            this._showDetail = false;
            this.dispatchEvent(new CustomEvent("move-wine", { detail: e.detail, bubbles: true, composed: true }));
        }}
        @remove-wine=${(e) => {
            this._showDetail = false;
            this.dispatchEvent(new CustomEvent("remove-wine", { detail: e.detail, bubbles: true, composed: true }));
        }}
      ></wine-detail-dialog>
    `;
    }
};
InventoryDialog.styles = [
    sharedStyles,
    i$3 `
      .inv-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px 8px;
      }

      .inv-header-title {
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text);
      }

      .inv-close {
        background: none;
        border: none;
        font-size: 1.3em;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 8px;
        color: var(--wc-text-secondary);
      }

      .inv-close:hover {
        background: var(--wc-hover);
      }

      .inv-stats {
        display: flex;
        gap: 16px;
        padding: 4px 20px 10px;
        flex-wrap: wrap;
        font-size: 0.82em;
        color: var(--wc-text-secondary);
      }

      .inv-stats .stat {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .inv-stats .stat-value {
        font-weight: 600;
        color: var(--wc-text);
      }

      .inv-type-dot-sm {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 2px;
      }

      .inv-controls {
        display: flex;
        gap: 8px;
        padding: 0 16px 8px;
        align-items: center;
        flex-wrap: wrap;
      }

      .inv-search-wrapper {
        flex: 1;
        min-width: 140px;
        position: relative;
      }

      .inv-search-wrapper input {
        width: 100%;
        padding: 8px 12px 8px 30px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        font-size: 0.88em;
        background: var(--wc-bg);
        color: var(--wc-text);
        box-sizing: border-box;
      }

      .inv-search-wrapper input:focus {
        outline: none;
        border-color: var(--wc-primary);
      }

      .inv-search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 0.85em;
        pointer-events: none;
      }

      .inv-sort {
        display: flex;
        gap: 4px;
        align-items: center;
      }

      .inv-sort select {
        padding: 6px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 14px;
        background: var(--wc-bg);
        color: var(--wc-text);
        font-size: 0.8em;
        cursor: pointer;
      }

      .inv-sort-dir {
        background: none;
        border: 1px solid var(--wc-border);
        border-radius: 14px;
        padding: 5px 9px;
        cursor: pointer;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1;
      }

      .inv-sort-dir:hover {
        background: var(--wc-hover);
      }

      .inv-filter-toggle {
        background: none;
        border: 1px solid var(--wc-border);
        border-radius: 14px;
        padding: 5px 10px;
        cursor: pointer;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1;
        display: flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }

      .inv-filter-toggle:hover {
        background: var(--wc-hover);
      }

      .inv-filter-toggle.active {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
      }

      .inv-filter-badge {
        background: var(--wc-primary);
        color: #fff;
        border-radius: 9px;
        padding: 1px 6px;
        font-size: 0.85em;
        font-weight: 600;
      }

      .inv-filter-panel {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px 12px;
        padding: 12px 16px;
        margin: 0 16px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        background: var(--wc-bg);
      }

      .inv-filter-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .inv-filter-field select,
      .inv-filter-field input {
        padding: 6px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-card-bg, var(--wc-bg));
        color: var(--wc-text);
        font-size: 1.05em;
        width: 100%;
        box-sizing: border-box;
      }

      .inv-filter-field select:focus,
      .inv-filter-field input:focus {
        outline: none;
        border-color: var(--wc-primary);
      }

      .inv-filter-range {
        display: flex;
        gap: 6px;
      }

      .inv-filter-hint {
        font-size: 0.9em;
        opacity: 0.75;
        line-height: 1.3;
      }

      .inv-active-filters {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 0 16px 10px;
        padding: 6px 10px;
        border-radius: 8px;
        background: rgba(114, 47, 55, 0.08);
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .inv-clear-filters {
        background: none;
        border: none;
        color: var(--wc-primary);
        cursor: pointer;
        font-size: 1em;
        font-weight: 600;
        padding: 2px 4px;
        white-space: nowrap;
      }

      .inv-clear-filters:hover {
        text-decoration: underline;
      }

      .inv-drink-by {
        opacity: 0.8;
      }

      .inv-enrich {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0 16px 10px;
        padding: 8px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .inv-enrich-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .inv-enrich-row.retry {
        opacity: 0.75;
        border-top: 1px solid var(--wc-border);
        padding-top: 6px;
      }

      .inv-enrich-text {
        line-height: 1.4;
      }

      .inv-enrich-text strong {
        color: var(--wc-text);
      }

      .inv-enrich-btns {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .inv-storage-info {
        margin: 0 16px 8px;
        padding: 6px 10px;
        border-radius: 8px;
        background: var(--wc-bg);
        border: 1px solid var(--wc-border);
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .inv-storage-info.heavy {
        border-color: #c98a00;
      }

      .inv-keep-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-bottom: 8px;
      }

      .inv-keep-row select {
        padding: 5px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-bg);
        color: var(--wc-text);
        font-size: 1em;
        cursor: pointer;
      }

      .inv-backup-list {
        max-height: 250px;
        overflow-y: auto;
        margin: 8px 0;
      }

      .inv-backup-row {
        display: flex;
        gap: 4px;
        margin-bottom: 4px;
      }

      .inv-backup-pick {
        flex: 1;
        text-align: left;
        font-size: 0.82em;
        padding: 8px 12px;
      }

      .inv-backup-meta {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
      }

      .inv-backup-del {
        background: none;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        color: var(--wc-text-secondary);
        cursor: pointer;
        padding: 0 10px;
        font-size: 0.9em;
      }

      .inv-backup-del:hover {
        border-color: #c62828;
        color: #c62828;
      }

      .inv-chips {
        display: flex;
        gap: 4px;
        padding: 0 16px 10px;
        flex-wrap: wrap;
      }

      .inv-chip.preset.active {
        background: var(--wc-text-secondary);
        border-color: var(--wc-text-secondary);
      }

      .inv-chip {
        padding: 4px 10px;
        border-radius: 14px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.75em;
        transition: all 0.2s;
        white-space: nowrap;
      }

      .inv-chip:hover {
        background: rgba(114, 47, 55, 0.08);
      }

      .inv-chip.active {
        background: var(--wc-primary);
        color: #fff;
        border-color: var(--wc-primary);
      }

      .inv-list {
        max-height: 55vh;
        overflow-y: auto;
        padding: 0 16px 8px;
      }

      .inv-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-bottom: 1px solid var(--wc-border);
        cursor: pointer;
        transition: background 0.15s;
      }

      .inv-item:hover {
        background: var(--wc-hover);
      }

      .inv-item:last-child {
        border-bottom: none;
      }

      .inv-thumb {
        width: 48px;
        height: 66px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
      }

      .inv-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .inv-info {
        flex: 1;
        min-width: 0;
      }

      .inv-name {
        font-weight: 600;
        font-size: 0.88em;
        color: var(--wc-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .inv-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .inv-right {
        text-align: right;
        flex-shrink: 0;
        min-width: 60px;
      }

      .inv-price {
        font-weight: 600;
        font-size: 0.85em;
        color: var(--wc-text);
      }

      .inv-location {
        font-size: 0.72em;
        color: var(--wc-text-secondary);
      }

      .inv-empty {
        text-align: center;
        padding: 40px 20px;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      .inv-footer {
        display: flex;
        gap: 8px;
        padding: 10px 16px 16px;
        border-top: 1px solid var(--wc-border);
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
      }

      .inv-count {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .inv-footer-btns {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .inv-btn {
        font-size: 0.76em;
        padding: 5px 12px;
        border-radius: 16px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s;
      }

      .inv-btn:hover {
        background: var(--wc-hover);
        border-color: var(--wc-text-secondary);
      }

      .inv-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .inv-status {
        width: 100%;
        text-align: center;
        font-size: 0.78em;
        padding: 4px 0 0;
        color: #2e7d32;
        font-weight: 500;
      }

      /* Restore confirm overlay */
      .inv-confirm-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        border-radius: 16px;
      }

      .inv-confirm-box {
        background: var(--wc-bg);
        border-radius: 12px;
        padding: 24px;
        max-width: 380px;
        width: 90%;
        text-align: center;
      }

      .inv-confirm-box h3 {
        margin: 0 0 8px;
        font-size: 1em;
        color: var(--wc-text);
      }

      .inv-confirm-box p {
        margin: 0 0 16px;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .inv-confirm-stats {
        font-size: 0.82em;
        color: var(--wc-text);
        margin: 0 0 16px;
        padding: 10px;
        background: rgba(0, 0, 0, 0.05);
        border-radius: 8px;
      }

      .inv-confirm-btns {
        display: flex;
        gap: 8px;
        justify-content: center;
      }

      .inv-confirm-btns button {
        padding: 8px 20px;
        border-radius: 20px;
        border: none;
        font-size: 0.85em;
        cursor: pointer;
        font-weight: 500;
      }

      .inv-confirm-cancel {
        background: var(--wc-hover);
        color: var(--wc-text);
      }

      .inv-confirm-go {
        background: #e65100;
        color: #fff;
      }

      .inv-toggle {
        display: flex;
        margin: 0 16px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        overflow: hidden;
      }

      .inv-toggle button {
        flex: 1;
        padding: 6px 0;
        border: none;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.82em;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
      }

      .inv-toggle button.active {
        background: var(--wc-primary);
        color: #fff;
      }

      .inv-history-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-bottom: 1px solid var(--wc-border);
      }

      .inv-history-item:last-child {
        border-bottom: none;
      }

      .inv-reason-badge {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 10px;
        font-size: 0.72em;
        font-weight: 500;
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-primary);
      }

      @media (max-width: 599px) {
        .inv-controls {
          flex-direction: column;
          gap: 6px;
        }
        .inv-search-wrapper {
          width: 100%;
        }
        .inv-stats {
          gap: 8px;
          font-size: 0.78em;
          padding: 4px 16px 8px;
        }
        .inv-list {
          max-height: 60vh;
        }
        .inv-footer {
          justify-content: center;
        }
        .inv-footer-btns {
          justify-content: center;
        }
      }
    `,
];
__decorate([
    n({ type: Boolean })
], InventoryDialog.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], InventoryDialog.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], InventoryDialog.prototype, "wines", void 0);
__decorate([
    n({ attribute: false })
], InventoryDialog.prototype, "cabinets", void 0);
__decorate([
    n({ type: Boolean })
], InventoryDialog.prototype, "hasGemini", void 0);
__decorate([
    n({ type: String })
], InventoryDialog.prototype, "currency", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_searchQuery", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_typeFilter", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_dispositionFilter", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_countryFilter", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_grapeFilter", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_foodFilter", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_cabinetFilter", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_minRating", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_maxPrice", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_vintageMin", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_vintageMax", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_preset", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_showFilters", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_sortField", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_sortDir", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_detailWine", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_showDetail", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_backingUp", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_importing", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_restoring", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_confirmRestore", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_restoreData", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_confirmImport", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_pendingImport", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_importNotes", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_importMatches", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_statusMsg", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_serverBackingUp", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_serverBackupLabel", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_showServerRestore", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_serverBackups", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_serverRestoring", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_backupKeep", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_backupKeepChoices", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_storageInfo", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_enriching", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_confirmEnrich", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_confirmEnrichRetry", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_viewMode", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_historyItems", void 0);
__decorate([
    r()
], InventoryDialog.prototype, "_historyLoading", void 0);
InventoryDialog = __decorate([
    t$1("inventory-dialog")
], InventoryDialog);

let VivinoAiSettingsDialog = class VivinoAiSettingsDialog extends i {
    constructor() {
        super(...arguments);
        this.open = false;
        this.aiFallbackAlways = false;
        this.metadataLanguage = "en";
        this.supportedLanguages = ["en", "fr", "de", "da"];
        this.metadataCurrency = "USD";
        this.supportedCurrencies = ["USD", "EUR", "GBP", "CHF", "AUD", "DKK"];
    }
    _close() {
        this.dispatchEvent(new CustomEvent("close"));
    }
    _setFallback(value) {
        this.dispatchEvent(new CustomEvent("set-ai-fallback-always", { detail: { value } }));
    }
    _setLanguage(lang) {
        this.dispatchEvent(new CustomEvent("set-metadata-language", { detail: { value: lang } }));
    }
    _setCurrency(currency) {
        this.dispatchEvent(new CustomEvent("set-metadata-currency", { detail: { value: currency } }));
    }
    render() {
        if (!this.open)
            return A;
        return b `
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:420px;padding:20px 24px" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-top-bar" style="justify-content:space-between;padding:0 0 8px">
            <span style="font-weight:600;color:var(--wc-text)">${t("settings.title")}</span>
            <button class="icon-btn close-btn" title=${t("common.close")} @click=${this._close}>✕</button>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.aiFallbackAlways}
                @change=${(e) => this._setFallback(e.target.checked)}
              />
              ${t("settings.ai_fallback_always")}
            </label>
          </div>

          <div class="settings-row">
            <span class="settings-label">${t("settings.language")}</span>
            <div class="pill-group">
              ${this.supportedLanguages.map((lang) => b `
                <button
                  class="pill ${this.metadataLanguage === lang ? "active" : ""}"
                  @click=${() => this._setLanguage(lang)}
                >${lang.toUpperCase()}</button>
              `)}
            </div>
          </div>

          <div class="settings-row">
            <span class="settings-label">${t("settings.currency")}</span>
            <div class="pill-group">
              ${this.supportedCurrencies.map((cur) => b `
                <button
                  class="pill ${this.metadataCurrency === cur ? "active" : ""}"
                  @click=${() => this._setCurrency(cur)}
                >${cur}</button>
              `)}
            </div>
          </div>

          <div class="info-section">
            <h3 class="info-title">${t("settings.info_title")}</h3>

            <div class="info-block">
              <div class="info-block-title">${t("settings.vivino_provides")}</div>
              <ul>
                <li>${t("settings.vivino_photo")}</li>
                <li>${t("settings.vivino_rating")}</li>
                <li>${t("settings.vivino_price")}</li>
                <li>${t("settings.vivino_food")}</li>
                <li>${t("settings.vivino_alcohol")}</li>
                <li>${t("settings.vivino_details")}</li>
              </ul>
            </div>

            <div class="info-block">
              <div class="info-block-title">${t("settings.ai_provides")}</div>
              <ul>
                <li>${t("settings.ai_price")}</li>
                <li>${t("settings.ai_description")}</li>
                <li>${t("settings.ai_critics")}</li>
                <li>${t("settings.ai_window")}</li>
                <li>${t("settings.ai_details")}</li>
              </ul>
            </div>

            <p class="info-note">
              ${t("settings.ai_note")}
            </p>
          </div>
        </div>
      </div>
    `;
    }
};
VivinoAiSettingsDialog.styles = [
    sharedStyles,
    i$3 `
      .settings-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px solid var(--wc-border);
        font-size: 0.85em;
      }

      .settings-row:last-of-type {
        border-bottom: none;
      }

      .settings-label {
        color: var(--wc-text);
      }

      .pill-group {
        display: flex;
        gap: 4px;
      }

      .pill {
        padding: 3px 10px;
        border-radius: 12px;
        border: 1px solid var(--wc-border);
        cursor: pointer;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      .pill.active {
        background: var(--wc-primary-text);
        color: #fff;
        border-color: var(--wc-primary-text);
      }

      .fallback-label {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        color: var(--wc-text);
      }

      .info-section {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid var(--wc-border);
      }

      .info-title {
        margin: 0 0 12px;
        font-size: 0.95em;
        color: var(--wc-text);
      }

      .info-block {
        margin-bottom: 16px;
      }

      .info-block-title {
        font-weight: 600;
        font-size: 0.85em;
        color: var(--wc-text);
        margin-bottom: 6px;
      }

      .info-block ul {
        margin: 0;
        padding-left: 20px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1.7;
      }

      .info-note {
        margin: 0;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }
    `,
];
__decorate([
    n({ type: Boolean })
], VivinoAiSettingsDialog.prototype, "open", void 0);
__decorate([
    n({ type: Boolean })
], VivinoAiSettingsDialog.prototype, "aiFallbackAlways", void 0);
__decorate([
    n({ type: String })
], VivinoAiSettingsDialog.prototype, "metadataLanguage", void 0);
__decorate([
    n({ attribute: false })
], VivinoAiSettingsDialog.prototype, "supportedLanguages", void 0);
__decorate([
    n({ type: String })
], VivinoAiSettingsDialog.prototype, "metadataCurrency", void 0);
__decorate([
    n({ attribute: false })
], VivinoAiSettingsDialog.prototype, "supportedCurrencies", void 0);
VivinoAiSettingsDialog = __decorate([
    t$1("vivino-ai-settings-dialog")
], VivinoAiSettingsDialog);

// How long an incoming change waits before the card re-fetches, and the floor
// on how often it may do so at all.
const REFRESH_DEBOUNCE_MS = 400;
const REFRESH_MIN_INTERVAL_MS = 3000;
// CSS placement for a rack's chosen position on the card.
function cabinetPlacement(cab) {
    if (cab.layout === "full_width")
        return "grid-column: 1 / -1;";
    if (cab.layout === "new_line")
        return "grid-column-start: 1;";
    return "";
}
let WineCellarCard = class WineCellarCard extends i {
    constructor() {
        super(...arguments);
        this._languageChanged = false;
        this._wines = [];
        this._cabinets = [];
        this._stats = null;
        this._activeTab = "all";
        this._searchQuery = "";
        this._searchFilter = "all";
        this._selectedWine = null;
        this._showDetail = false;
        this._detailMode = "cellar";
        this._showAddDialog = false;
        this._addPreselect = { cabinet: "", row: null, col: null, zone: "", depth: 0 };
        this._loading = true;
        this._showRackSettings = false;
        this._copiedWine = null;
        this._movingWine = null;
        this._analyzing = false;
        this._batchVivino = false;
        this._vivinoSyncing = false;
        this._showBatchVivinoConfirm = false;
        this._showBatchAiConfirm = false;
        this._batchAiFallback = false;
        this._toast = "";
        this._hasGemini = false;
        this._hasVivinoAccount = false;
        this._vivinoMode = "import";
        // Vivino-side removals awaiting the user's bottle choice (vivino_id -> entry)
        this._pendingRemovals = {};
        this._removalFocusVid = null;
        this._removalConfirmWine = null;
        // Sync conflicts (both sides changed a wine differently) awaiting manual
        // resolution: the user reviews Cork Dork's bottles and declares them truth.
        this._vivinoConflicts = [];
        this._conflictFocusVid = null;
        this._conflictConfirmVid = null;
        // vivino_id currently being pushed to Vivino (the write plus its
        // verification can take several seconds)
        this._conflictResolving = null;
        this._metadataLanguage = "en";
        this._supportedLanguages = ["en", "fr", "de", "da"];
        this._metadataCurrency = "USD";
        this._supportedCurrencies = ["USD", "EUR", "GBP", "CHF", "AUD", "DKK"];
        this._aiFallbackAlways = false;
        this._showVivinoAiSettings = false;
        this._showWineList = false;
        this._showInventory = false;
        this._findingsCache = null;
        this._unsubscribe = null;
        this._subscribing = false;
        this._connectionGeneration = 0;
        this._refreshTimer = 0;
        this._lastRefresh = 0;
        this._toastTimer = 0;
        this._showArrangement = false;
        this._dismissedArrangements = [];
        this._buyList = [];
        this._addToBuyListMode = false;
        this._movingBuyListItem = null;
        // Depth side panel
        this._depthPanelOpen = false;
        this._depthPanelCabinet = null;
        this._depthPanelRow = null;
        this._depthPanelCol = null;
        this._depthPanelWines = [];
        this._depthPanelMaxDepth = 1;
        // Zone side panel (boxes, bulk bins)
        this._zonePanelOpen = false;
        this._zonePanelCabinet = null;
        this._zonePanelZone = "";
        this._zonePanelType = "bulk";
        this._zonePanelCapacity = 20;
        this._zonePanelName = "";
        this._zonePanelWines = [];
        this._zonePanelStorageRow = null;
        this._zonePanelDragWineId = null;
        this._zonePanelDragOverKey = null;
        this._zonePanelNewBoxSize = 6;
        // Rack panel (grid-slot cabinets: list + reorder)
        this._rackPanelOpen = false;
        this._rackPanelCabinet = null;
        this._rackPanelWines = [];
        this._rackPanelDragWineId = null;
        this._rackPanelDragOverKey = null;
        // Briefly highlights a wine's slot after "locate" is used from the detail dialog.
        this._highlightWineId = null;
        this._confirmZoneSort = false;
        this._zoneSorting = false;
    }
    // The language is set before every render, from the card's `language`
    // option or the HA user's language, so every child renders in it too.
    willUpdate(changed) {
        if (changed.has("hass") || changed.has("_config")) {
            const before = getLanguage();
            setLanguage(this._config?.language || this.hass?.locale?.language || this.hass?.language);
            this._languageChanged = getLanguage() !== before;
        }
    }
    // Child components re-render only when their own properties change, so a
    // language switch after load (the HA profile language, or the card's
    // `language` option) would leave them in the old language. Ask every
    // Lit element inside the card to render again.
    updated(changed) {
        super.updated(changed);
        if (!this._languageChanged)
            return;
        this._languageChanged = false;
        const refresh = (root) => {
            if (!root)
                return;
            for (const el of Array.from(root.querySelectorAll("*"))) {
                if (el instanceof i) {
                    el.requestUpdate();
                    refresh(el.shadowRoot);
                }
            }
        };
        refresh(this.shadowRoot);
    }
    setConfig(config) {
        // Home Assistant shows a thrown error as a config error on the card.
        const perRow = config.cabinets_per_row;
        if (perRow !== undefined && (!Number.isInteger(perRow) || perRow < 1 || perRow > 12)) {
            throw new Error(t("card.config_cabinets_per_row"));
        }
        this._config = config;
    }
    static getConfigElement() {
        return document.createElement("wine-cellar-card-editor");
    }
    static getStubConfig() {
        return { type: "custom:wine-cellar-card" };
    }
    connectedCallback() {
        super.connectedCallback();
        this._loadData();
        this._subscribeToUpdates();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        // Invalidates any subscription still being set up.
        this._connectionGeneration++;
        this._unsubscribe?.();
        this._unsubscribe = null;
        if (this._refreshTimer) {
            clearTimeout(this._refreshTimer);
            this._refreshTimer = 0;
        }
        if (this._toastTimer) {
            clearTimeout(this._toastTimer);
            this._toastTimer = 0;
        }
    }
    // The backend announces every change it makes on the event bus, and nobody
    // was listening. Work it does on its own — the Vivino lookup fired after a
    // wine is added, most visibly — landed in storage and stayed invisible
    // until the user happened to do something that reloaded the card. That is
    // why an added bottle could look like Vivino had never been consulted.
    async _subscribeToUpdates() {
        if (!this.hass?.connection || this._unsubscribe || this._subscribing) {
            if (!this.hass)
                setTimeout(() => this._subscribeToUpdates(), 500);
            return;
        }
        this._subscribing = true;
        const generation = this._connectionGeneration;
        try {
            const unsubscribe = await this.hass.connection.subscribeEvents(() => this._scheduleRefresh(), "wine_cellar_updated");
            // Home Assistant detaches and reattaches a dashboard view when the user
            // switches tabs, which can happen while this is still in flight. Storing
            // the handle now would leave a subscription nothing can ever cancel,
            // reloading a card that is no longer on screen — once per tab switch.
            //
            // Keyed on a counter the detach bumps rather than on isConnected, so it
            // holds however the element was taken down.
            if (generation !== this._connectionGeneration) {
                unsubscribe();
                return;
            }
            this._unsubscribe = unsubscribe;
        }
        catch (err) {
            // Without this the card still works, it just will not notice background
            // work. Not worth an error the user has to dismiss.
            console.warn("Wine Cellar: could not subscribe to updates", err);
        }
        finally {
            this._subscribing = false;
        }
    }
    // Batch operations fire one event per bottle, and they pace themselves with
    // a sleep of half a second to a second between wines. A plain debounce is
    // the wrong shape for that: the gaps are longer than any sensible debounce,
    // so every event would still get its own full reload. What is needed is a
    // floor on how often the cellar is re-fetched.
    //
    // An already-pending refresh absorbs anything that arrives before it fires,
    // so a tight burst still costs one reload. An isolated change still shows up
    // within REFRESH_DEBOUNCE_MS.
    _scheduleRefresh() {
        if (this._refreshTimer)
            return;
        const since = Date.now() - this._lastRefresh;
        const wait = Math.max(REFRESH_DEBOUNCE_MS, REFRESH_MIN_INTERVAL_MS - since);
        this._refreshTimer = window.setTimeout(() => {
            this._refreshTimer = 0;
            this._loadData();
        }, wait);
    }
    async _loadData() {
        if (!this.hass) {
            // Retry after hass is set
            setTimeout(() => this._loadData(), 500);
            return;
        }
        // Counts against the refresh floor: the card's own actions already reload,
        // and the event they cause must not reload a second time straight after.
        this._lastRefresh = Date.now();
        const isInitialLoad = this._wines.length === 0 && this._cabinets.length === 0;
        if (isInitialLoad)
            this._loading = true;
        try {
            const [winesResult, cabinetsResult, statsResult, capResult, buyListResult, pendingRemovalsResult] = await Promise.all([
                this.hass.callWS({ type: "wine_cellar/get_wines" }),
                this.hass.callWS({ type: "wine_cellar/get_cabinets" }),
                this.hass.callWS({ type: "wine_cellar/get_stats" }),
                this.hass.callWS({ type: "wine_cellar/get_capabilities" }).catch(() => ({ has_gemini: false })),
                this.hass.callWS({ type: "wine_cellar/get_buy_list" }).catch(() => ({ buy_list: [] })),
                this.hass.callWS({ type: "wine_cellar/get_pending_removals" }).catch(() => ({ pending_removals: {} })),
            ]);
            this._wines = winesResult.wines || [];
            this._cabinets = (cabinetsResult.cabinets || []).sort((a, b) => a.order - b.order);
            this._stats = statsResult;
            this._hasGemini = capResult?.has_gemini || false;
            this._hasVivinoAccount = capResult?.has_vivino_account || false;
            this._vivinoMode = capResult?.vivino_mode || "import";
            this._metadataLanguage = capResult?.metadata_language || "en";
            this._supportedLanguages = capResult?.supported_languages || ["en", "fr", "de", "da"];
            this._metadataCurrency = capResult?.metadata_currency || "USD";
            this._supportedCurrencies = capResult?.supported_currencies || ["USD", "EUR", "GBP", "CHF", "AUD", "DKK"];
            this._aiFallbackAlways = capResult?.ai_fallback_always || false;
            this._dismissedArrangements = capResult?.dismissed_arrangements || [];
            this._buyList = buyListResult?.buy_list || [];
            this._pendingRemovals = pendingRemovalsResult?.pending_removals || {};
            if (this._removalFocusVid && !this._pendingRemovals[this._removalFocusVid]) {
                this._removalFocusVid = null;
            }
            this._vivinoConflicts = pendingRemovalsResult?.conflicts || [];
            if (this._conflictFocusVid &&
                !this._vivinoConflicts.some((c) => String(c.vintage_id) === this._conflictFocusVid)) {
                this._conflictFocusVid = null;
            }
            // Refresh selected wine if detail dialog is open
            if (this._selectedWine) {
                const updated = this._wines.find((w) => w.id === this._selectedWine.id);
                if (updated)
                    this._selectedWine = updated;
            }
            // Refresh depth panel if open
            this._refreshDepthPanel();
            // Refresh zone panel if open
            this._refreshZonePanel();
            // Refresh rack panel if open
            this._refreshRackPanel();
        }
        catch (err) {
            console.error("Cork Dork: Failed to load data", err);
        }
        this._loading = false;
    }
    _getFilteredWines() {
        let wines = [...this._wines];
        // Filter by active tab (cabinet)
        if (this._activeTab !== "all") {
            wines = wines.filter((w) => w.cabinet_id === this._activeTab);
        }
        // Filter by wine type
        if (this._searchFilter !== "all") {
            wines = wines.filter((w) => w.type === this._searchFilter);
        }
        // Filter by search query — same matcher as the inventory dialog, so a
        // query never gives different results depending on which screen it was
        // typed into.
        if (this._searchQuery) {
            wines = wines.filter((w) => matchesQuery(w, this._searchQuery, this._cabinets));
        }
        return wines;
    }
    _showToast(message) {
        this._toast = message;
        // Each toast gets its own full 2.5s: the previous timer would otherwise
        // still be running and cut the new message short.
        if (this._toastTimer)
            clearTimeout(this._toastTimer);
        this._toastTimer = window.setTimeout(() => {
            this._toastTimer = 0;
            this._toast = "";
        }, 2500);
    }
    // --- Copy/Paste wine ---
    _onCellClick(e) {
        const { wine, wines = [], cabinet, row, col, wineCount = 0, cabinetDepth = 1 } = e.detail;
        const hasRoom = wineCount < cabinetDepth;
        const nextDepth = wineCount;
        // Picking the bottle for a pending Vivino removal takes precedence
        if (this._removalFocusVid && wine && this._removalHighlightIds.includes(wine.id)) {
            this._removalConfirmWine = wine;
            return;
        }
        // If we have a copied wine and cell has room, paste it
        if (this._copiedWine && hasRoom) {
            this._pasteWine(cabinet.id, row, col, nextDepth);
            return;
        }
        // If we're moving a wine and cell has room, place it here
        if (this._movingWine && hasRoom) {
            this._executeMoveWine(cabinet.id, row, col, "", nextDepth);
            return;
        }
        // If we're placing a buy list item and cell has room, move it to cellar
        if (this._movingBuyListItem && hasRoom) {
            this._executeMoveTocellar(cabinet.id, row, col, "", nextDepth);
            return;
        }
        // For deep cabinets (depth >= 2), open side panel instead of detail
        if (cabinetDepth >= 2) {
            this._openDepthPanel(cabinet, row, col, wines, cabinetDepth);
            return;
        }
        if (wine) {
            this._selectedWine = wine;
            this._detailMode = "cellar";
            this._showDetail = true;
        }
        else {
            this._addPreselect = { cabinet: cabinet.id, row, col, zone: "", depth: 0 };
            this._showAddDialog = true;
        }
    }
    // --- Depth side panel ---
    _openDepthPanel(cabinet, row, col, wines, maxDepth) {
        this._depthPanelCabinet = cabinet;
        this._depthPanelRow = row;
        this._depthPanelCol = col;
        this._depthPanelWines = [...wines].sort((a, b) => (a.depth || 0) - (b.depth || 0));
        this._depthPanelMaxDepth = maxDepth;
        this._depthPanelOpen = true;
    }
    _closeDepthPanel() {
        this._depthPanelOpen = false;
    }
    _refreshDepthPanel() {
        if (!this._depthPanelOpen || !this._depthPanelCabinet || this._depthPanelRow === null || this._depthPanelCol === null)
            return;
        const wines = this._wines.filter((w) => w.cabinet_id === this._depthPanelCabinet.id && w.row === this._depthPanelRow && w.col === this._depthPanelCol);
        this._depthPanelWines = [...wines].sort((a, b) => (a.depth || 0) - (b.depth || 0));
    }
    _onDepthSlotClick(depthIndex, wine) {
        if (wine) {
            this._selectedWine = wine;
            this._detailMode = "cellar";
            this._showDetail = true;
        }
        else {
            this._addPreselect = {
                cabinet: this._depthPanelCabinet.id,
                row: this._depthPanelRow,
                col: this._depthPanelCol,
                zone: "",
                depth: depthIndex,
            };
            this._showAddDialog = true;
        }
    }
    _getDepthLabel(index) {
        const labels = [
            t("card.depth.front"),
            t("card.depth.second"),
            t("card.depth.third"),
            t("card.depth.fourth"),
            t("card.depth.fifth"),
            t("card.depth.sixth"),
        ];
        return labels[index] || t("card.depth.nth", { n: index + 1 });
    }
    _onZoneClick(e) {
        const { wine, cabinet, zone } = e.detail;
        // Picking the bottle for a pending Vivino removal takes precedence
        if (this._removalFocusVid && wine && this._removalHighlightIds.includes(wine.id)) {
            this._removalConfirmWine = wine;
            return;
        }
        // If we have a copied wine and clicked empty zone space, paste it here
        if (this._copiedWine && !wine) {
            const nextDepth = this._wines.filter((w) => w.cabinet_id === cabinet.id && w.zone === (zone || "bottom")).length;
            this._pasteWine(cabinet.id, null, null, nextDepth, zone || "bottom");
            return;
        }
        // If we're moving a wine, place it in this zone
        if (this._movingWine && !wine) {
            this._executeMoveWine(cabinet.id, null, null, zone || "bottom");
            return;
        }
        // If we're placing a buy list item, move it to cellar
        if (this._movingBuyListItem && !wine) {
            this._executeMoveTocellar(cabinet.id, null, null, zone || "bottom");
            return;
        }
        if (wine) {
            this._selectedWine = wine;
            this._detailMode = "cellar";
            this._showDetail = true;
        }
        else {
            this._addPreselect = { cabinet: cabinet.id, row: null, col: null, zone: zone || "bottom", depth: 0 };
            this._showAddDialog = true;
        }
    }
    // The slot a new bottle takes in a bin: the first free one, so a gap left
    // by a removed bottle is reused rather than skipped. Every path into a bin
    // — add dialog, click-to-place, drag-and-drop — must agree, or two bottles
    // end up sharing a depth and the order becomes undefined.
    _firstFreeDepth(cabinetId, zone, excludeWineId) {
        const occupied = new Set(this._wines
            .filter((w) => w.cabinet_id === cabinetId && w.zone === zone && w.id !== excludeWineId)
            .map((w) => w.depth || 0));
        let depth = 0;
        while (occupied.has(depth))
            depth++;
        return depth;
    }
    // Renumber a bin's slots in a single backend call. Looping a move per
    // bottle rewrote the whole store each time, which made shifting a full bin
    // far too slow to do on every add.
    async _reorderZone(cabinetId, zone, wineIds) {
        await this.hass.callWS({
            type: "wine_cellar/reorder_zone",
            cabinet_id: cabinetId,
            zone,
            wine_ids: wineIds,
        });
    }
    // A bottle put into a bin lands on top of the pile, so slot 1 holds the one
    // added last — slot 1 being the most accessible position, the same
    // convention as depth 0 on a grid cell. Only the new bottles are listed:
    // the backend appends every other bottle in the bin in its current order,
    // which keeps this correct even when the card's copy of the cellar is a
    // moment out of date.
    async _placeOnTopOfBin(cabinetId, zone, newWineIds) {
        if (!zone || !newWineIds.length)
            return;
        await this._reorderZone(cabinetId, zone, newWineIds);
    }
    // --- Zone side panel (boxes, bulk bins) ---
    _onZoneContainerClick(e) {
        const { cabinet, zone, storageRow } = e.detail;
        const occupantCount = this._wines.filter((w) => w.cabinet_id === cabinet.id && w.zone === zone).length;
        const nextDepth = this._firstFreeDepth(cabinet.id, zone);
        const capacity = storageRow.capacity || 20;
        const hasRoom = occupantCount < capacity && nextDepth < capacity;
        // If we have a copied wine, paste it in this zone instead of opening panel
        if (this._copiedWine) {
            if (!hasRoom) {
                this._showToast(t("card.toast.zone_full_paste", { name: storageRow.name || t("card.zone_fallback") }));
                return;
            }
            this._pasteWine(cabinet.id, null, null, nextDepth, zone);
            return;
        }
        // If moving wine, drop it in this zone instead of opening panel
        if (this._movingWine) {
            if (!hasRoom) {
                this._showToast(t("card.toast.zone_full_move", { name: storageRow.name || t("card.zone_fallback") }));
                return;
            }
            this._executeMoveWine(cabinet.id, null, null, zone);
            return;
        }
        if (this._movingBuyListItem) {
            if (!hasRoom) {
                this._showToast(t("card.toast.zone_full_move", { name: storageRow.name || t("card.zone_fallback") }));
                return;
            }
            this._executeMoveTocellar(cabinet.id, null, null, zone);
            return;
        }
        this._openZonePanel(cabinet, zone, storageRow);
    }
    _openZonePanel(cabinet, zone, storageRow) {
        this._zonePanelCabinet = cabinet;
        this._zonePanelZone = zone;
        this._zonePanelType = storageRow.type || "bulk";
        this._zonePanelCapacity = storageRow.capacity || 20;
        this._zonePanelName = storageRow.name || t("card.storage_fallback");
        this._zonePanelStorageRow = storageRow;
        this._zonePanelWines = this._wines
            .filter((w) => w.cabinet_id === cabinet.id && w.zone === zone)
            .sort((a, b) => (a.depth || 0) - (b.depth || 0));
        this._zonePanelOpen = true;
    }
    _closeZonePanel() {
        this._zonePanelOpen = false;
    }
    _refreshZonePanel() {
        if (!this._zonePanelOpen || !this._zonePanelCabinet)
            return;
        // Re-derive from the freshly loaded cabinet so capacity/box changes show up.
        const freshCabinet = this._cabinets.find((c) => c.id === this._zonePanelCabinet.id);
        if (freshCabinet) {
            this._zonePanelCabinet = freshCabinet;
            const rowIdx = parseInt(this._zonePanelZone.replace("storage-", ""), 10);
            const sr = (freshCabinet.storage_rows || []).find((s) => s.row === rowIdx);
            if (sr) {
                this._zonePanelType = sr.type || "bulk";
                this._zonePanelCapacity = sr.capacity || 20;
                this._zonePanelName = sr.name || t("card.storage_fallback");
                this._zonePanelStorageRow = sr;
            }
        }
        this._zonePanelWines = this._wines
            .filter((w) => w.cabinet_id === this._zonePanelCabinet.id && w.zone === this._zonePanelZone)
            .sort((a, b) => (a.depth || 0) - (b.depth || 0));
    }
    // Grow a bulk/box zone's capacity by editing its StorageRow entry.
    async _updateStorageRow(updates) {
        if (!this._zonePanelCabinet || !this._zonePanelStorageRow)
            return;
        const newStorageRows = (this._zonePanelCabinet.storage_rows || []).map((sr) => sr.row === this._zonePanelStorageRow.row ? { ...sr, ...updates } : sr);
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_cabinet",
                cabinet_id: this._zonePanelCabinet.id,
                updates: { storage_rows: newStorageRows },
            });
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to resize zone:", err);
            this._showToast(t("card.toast.resize_zone_failed"));
        }
    }
    _addBulkSlot() {
        if (!this._zonePanelStorageRow)
            return;
        this._updateStorageRow({ capacity: (this._zonePanelStorageRow.capacity || 0) + 1 });
    }
    _addBoxSlot() {
        if (!this._zonePanelStorageRow)
            return;
        // Append a whole new box of the chosen preset size, so box sizes always
        // stay one of BOX_SIZES (1/3/6/12/24) — the Manage Racks dialog's size
        // dropdown can only display values from that list.
        const boxes = [...(this._zonePanelStorageRow.boxes || [this._zonePanelStorageRow.capacity || 0]), this._zonePanelNewBoxSize];
        this._updateStorageRow({ boxes, capacity: boxes.reduce((sum, b) => sum + b, 0) });
    }
    // Delete a single bulk/box slot: unassign its wine (if any) rather than
    // deleting it, shift every later slot down to close the gap, and shrink
    // the zone's capacity (or the specific box, for box mode) by one.
    async _deleteZoneSlot(slotIndex) {
        if (!this._zonePanelCabinet || !this._zonePanelStorageRow)
            return;
        const wineAtSlot = this._zonePanelWines[slotIndex];
        const warning = wineAtSlot
            ? t("card.confirm.delete_zone_slot_wine", { n: slotIndex + 1, name: wineAtSlot.name })
            : t("card.confirm.delete_zone_slot", { n: slotIndex + 1 });
        if (!window.confirm(warning))
            return;
        try {
            if (wineAtSlot) {
                await this.hass.callWS({
                    type: "wine_cellar/update_wine",
                    wine_id: wineAtSlot.id,
                    updates: { cabinet_id: "", row: null, col: null, zone: "", depth: 0 },
                });
            }
            // Closing the gap is one renumbering of the zone, not one round trip per
            // bottle behind the deleted slot — emptying slot 1 of a full 20-bottle
            // bin used to mean nineteen calls, each with its own disk write.
            const remaining = this._zonePanelWines
                .filter((_, i) => i !== slotIndex)
                .map((w) => w.id);
            if (remaining.length) {
                await this.hass.callWS({
                    type: "wine_cellar/reorder_zone",
                    cabinet_id: this._zonePanelCabinet.id,
                    zone: this._zonePanelZone,
                    wine_ids: remaining,
                });
            }
            if (this._zonePanelType === "box") {
                const boxes = [...(this._zonePanelStorageRow.boxes || [this._zonePanelStorageRow.capacity || 0])];
                let offset = 0;
                for (let i = 0; i < boxes.length; i++) {
                    if (slotIndex < offset + boxes[i]) {
                        boxes[i] -= 1;
                        if (boxes[i] <= 0)
                            boxes.splice(i, 1);
                        break;
                    }
                    offset += boxes[i];
                }
                await this._updateStorageRow({ boxes, capacity: boxes.reduce((sum, b) => sum + b, 0) });
            }
            else {
                await this._updateStorageRow({ capacity: Math.max(0, (this._zonePanelStorageRow.capacity || 1) - 1) });
            }
            this._showToast(wineAtSlot ? t("card.toast.slot_deleted_unassigned") : t("card.toast.slot_deleted"));
        }
        catch (err) {
            console.error("Failed to delete slot:", err);
            this._showToast(t("card.toast.delete_slot_failed"));
        }
    }
    _onZonePanelSlotClick(slotIndex, wine) {
        if (wine) {
            this._selectedWine = wine;
            this._detailMode = "cellar";
            this._showDetail = true;
            return;
        }
        if (this._copiedWine) {
            this._pasteWine(this._zonePanelCabinet.id, null, null, slotIndex, this._zonePanelZone);
            return;
        }
        if (this._movingWine) {
            this._executeMoveWine(this._zonePanelCabinet.id, null, null, this._zonePanelZone, slotIndex);
            return;
        }
        this._addPreselect = {
            cabinet: this._zonePanelCabinet.id,
            row: null,
            col: null,
            zone: this._zonePanelZone,
            depth: slotIndex,
        };
        this._showAddDialog = true;
    }
    // --- Zone side panel: drag-to-reorder ---
    _onZonePanelDragStart(e, wine) {
        this._zonePanelDragWineId = wine.id;
        if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            // Same payload shape cabinet-grid's _onDrop expects, so dragging out
            // of the panel onto any rack/zone in the main grid works too.
            e.dataTransfer.setData("text/plain", JSON.stringify({
                wineId: wine.id,
                cabinetId: wine.cabinet_id,
                row: wine.row ?? null,
                col: wine.col ?? null,
                zone: wine.zone || "",
            }));
        }
    }
    _onZonePanelDragEnd() {
        this._zonePanelDragWineId = null;
        this._zonePanelDragOverKey = null;
    }
    _onZonePanelDragOver(e, key) {
        e.preventDefault();
        if (e.dataTransfer)
            e.dataTransfer.dropEffect = "move";
        this._zonePanelDragOverKey = key;
    }
    // Bulk mode: reflow to sequential depths matching the new visual order.
    async _onZonePanelBulkReorder(e, targetIndex) {
        e.preventDefault();
        this._zonePanelDragOverKey = null;
        const draggedId = this._zonePanelDragWineId;
        this._zonePanelDragWineId = null;
        if (!draggedId || !this._zonePanelCabinet)
            return;
        const wines = [...this._zonePanelWines];
        const fromIndex = wines.findIndex((w) => w.id === draggedId);
        if (fromIndex === -1 || fromIndex === targetIndex)
            return;
        const [moved] = wines.splice(fromIndex, 1);
        wines.splice(targetIndex, 0, moved);
        try {
            await this._reorderZone(this._zonePanelCabinet.id, this._zonePanelZone, wines.map((w) => w.id));
            this._showToast(t("card.toast.wine_reordered"));
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to reorder wine:", err);
            this._showToast(t("card.toast.reorder_failed"));
        }
    }
    // Box mode: move/swap into a specific slot depth.
    async _onZonePanelBoxReorder(e, targetDepth, targetWine) {
        e.preventDefault();
        this._zonePanelDragOverKey = null;
        const draggedId = this._zonePanelDragWineId;
        this._zonePanelDragWineId = null;
        if (!draggedId || !this._zonePanelCabinet || draggedId === targetWine?.id)
            return;
        const draggedWine = this._zonePanelWines.find((w) => w.id === draggedId);
        if (!draggedWine)
            return;
        try {
            await this.hass.callWS({
                type: "wine_cellar/move_wine",
                wine_id: draggedWine.id,
                cabinet_id: this._zonePanelCabinet.id,
                zone: this._zonePanelZone,
                depth: targetDepth,
            });
            if (targetWine) {
                await this.hass.callWS({
                    type: "wine_cellar/move_wine",
                    wine_id: targetWine.id,
                    cabinet_id: this._zonePanelCabinet.id,
                    zone: this._zonePanelZone,
                    depth: draggedWine.depth || 0,
                });
            }
            this._showToast(t("card.toast.wine_reordered"));
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to reorder wine:", err);
            this._showToast(t("card.toast.reorder_failed"));
        }
    }
    // Renumber the bin's slots to match when bottles were added.
    //
    // Direction matters physically. Slot 1 is the most accessible position —
    // the same convention as depth 0 being the front bottle of a grid cell —
    // so "newest first" matches dropping each new bottle on top of the pile,
    // and "oldest first" matches lining bottles up in a row from one end.
    // Only the user knows which of the two their bin really is.
    //
    // `added_at` is the only entry timestamp stored; bottles without one keep
    // their relative position at the end in *both* directions rather than
    // sorting to the front, which is what an empty string would otherwise do.
    async _sortZoneByDateAdded(direction) {
        this._confirmZoneSort = false;
        if (!this._zonePanelCabinet)
            return;
        const ordered = [...this._zonePanelWines].sort((a, b) => {
            const aDate = a.added_at || "";
            const bDate = b.added_at || "";
            if (!aDate && !bDate)
                return (a.depth || 0) - (b.depth || 0);
            if (!aDate)
                return 1;
            if (!bDate)
                return -1;
            return direction === "newest" ? bDate.localeCompare(aDate) : aDate.localeCompare(bDate);
        });
        this._zoneSorting = true;
        try {
            await this._reorderZone(this._zonePanelCabinet.id, this._zonePanelZone, ordered.map((w) => w.id));
            this._showToast(direction === "newest" ? t("card.toast.sorted_newest") : t("card.toast.sorted_oldest"));
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to sort zone:", err);
            this._showToast(t("card.toast.sort_failed"));
        }
        this._zoneSorting = false;
    }
    _getZoneSlotLabel(_type, index) {
        return t("card.slot", { n: index + 1 });
    }
    // Opens the right side panel for a wine's location and highlights its slot,
    // both in the panel and on the rack drawing.
    _locateWine(wine) {
        const loc = getWineLocation(wine, this._cabinets);
        if (!loc.cabinet) {
            this._showToast(t("card.toast.wine_unassigned"));
            return;
        }
        // An active search replaces the rack drawing with a flat result list, so
        // locating while searching would point at a rack that isn't on screen.
        // Locating means "show me where it is" — clear the search and open the
        // bottle's own rack.
        this._searchQuery = "";
        this._searchFilter = "all";
        this._activeTab = loc.cabinet.id;
        // Mark the bottle on the rack drawing regardless of whether a side panel
        // opens — for a plain bottom-zone bottle the drawing is the only place it
        // can be pointed at.
        this._highlightWineId = wine.id;
        if (wine.row !== null && wine.col !== null) {
            this._openRackPanel(loc.cabinet);
        }
        else if (loc.zone && loc.zone !== "bottom" && loc.storageRow) {
            this._openZonePanel(loc.cabinet, loc.zone, loc.storageRow);
        }
        else {
            this._showToast(t("card.toast.located_in", { location: loc.text }));
        }
        this.updateComplete.then(async () => {
            // The panel slot and the rack cell live in different scroll containers,
            // so both can be brought into view without fighting each other.
            this.shadowRoot?.getElementById("highlight-slot")?.scrollIntoView({ behavior: "smooth", block: "center" });
            // Each cabinet-grid runs its own update cycle, so the marked cell does
            // not exist yet when this element's update resolves — wait for the
            // children before looking for it.
            const grids = [...(this.shadowRoot?.querySelectorAll("cabinet-grid") || [])];
            await Promise.all(grids.map((g) => g.updateComplete));
            for (const grid of grids) {
                const marked = grid.shadowRoot?.querySelector(".locate-highlight");
                if (marked) {
                    // Instant, not smooth: a smooth scroll is silently dropped in some
                    // environments (reduced-motion, embedded webviews), and landing on
                    // the bottle matters more than the animation.
                    marked.scrollIntoView({ block: "center" });
                    break;
                }
            }
        });
        setTimeout(() => {
            if (this._highlightWineId === wine.id)
                this._highlightWineId = null;
        }, 4000);
    }
    // --- Rack panel (grid-slot cabinets: list + reorder) ---
    _onRackClick(e) {
        this._openRackPanel(e.detail.cabinet);
    }
    _openRackPanel(cabinet) {
        this._rackPanelCabinet = cabinet;
        this._rackPanelWines = this._wines.filter((w) => w.cabinet_id === cabinet.id && w.row !== null && w.col !== null);
        this._rackPanelOpen = true;
    }
    _closeRackPanel() {
        this._rackPanelOpen = false;
    }
    _refreshRackPanel() {
        if (!this._rackPanelOpen || !this._rackPanelCabinet)
            return;
        const fresh = this._cabinets.find((c) => c.id === this._rackPanelCabinet.id);
        if (fresh)
            this._rackPanelCabinet = fresh;
        this._rackPanelWines = this._wines.filter((w) => w.cabinet_id === this._rackPanelCabinet.id && w.row !== null && w.col !== null);
    }
    // Every physical (row, col) slot in the rack, skipping bulk/box storage rows.
    _getRackSlots() {
        return this._rackPanelCabinet ? getRackSlots(this._rackPanelCabinet) : [];
    }
    // Adds exactly one new slot. A rack is a strict rows×cols rectangle, so
    // growing either axis by 1 adds that many slots (all of the other axis).
    // Grow whichever axis is smaller to add as few slots as possible — for the
    // common single-row rack (rows=1) this always adds exactly 1 slot.
    _addRackSlot() {
        if (!this._rackPanelCabinet)
            return;
        const { rows, cols } = this._rackPanelCabinet;
        if (rows <= cols) {
            this._resizeRack({ cols: cols + 1 });
        }
        else {
            this._resizeRack({ rows: rows + 1 });
        }
    }
    async _resizeRack(updates) {
        if (!this._rackPanelCabinet)
            return;
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_cabinet",
                cabinet_id: this._rackPanelCabinet.id,
                updates,
            });
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to resize rack:", err);
            this._showToast(t("card.toast.resize_rack_failed"));
        }
    }
    // A rack is a strict rows×cols rectangle, so only the trailing slot can be
    // removed without leaving a hole the grid can't represent.
    _isLastRackSlot(row, col) {
        const slots = this._getRackSlots();
        if (slots.length === 0)
            return false;
        const last = slots[slots.length - 1];
        return last.row === row && last.col === col;
    }
    async _deleteRackSlot(row, col) {
        if (!this._rackPanelCabinet)
            return;
        const { rows, cols } = this._rackPanelCabinet;
        if (rows <= 1 && cols <= 1) {
            this._showToast(t("card.toast.rack_min_size"));
            return;
        }
        const wine = this._rackPanelWines.find((w) => w.row === row && w.col === col);
        const warning = wine
            ? t("card.confirm.delete_rack_slot_wine", { name: wine.name })
            : t("card.confirm.delete_rack_slot");
        if (!window.confirm(warning))
            return;
        try {
            if (wine) {
                await this.hass.callWS({
                    type: "wine_cellar/update_wine",
                    wine_id: wine.id,
                    updates: { cabinet_id: "", row: null, col: null, zone: "", depth: 0 },
                });
            }
            if (cols >= rows && cols > 1) {
                await this._resizeRack({ cols: cols - 1 });
            }
            else {
                await this._resizeRack({ rows: rows - 1 });
            }
            this._showToast(wine ? t("card.toast.slot_deleted_unassigned") : t("card.toast.slot_deleted"));
        }
        catch (err) {
            console.error("Failed to delete slot:", err);
            this._showToast(t("card.toast.delete_slot_failed"));
        }
    }
    _onRackPanelSlotClick(row, col, wine) {
        const cabinet = this._rackPanelCabinet;
        if (!cabinet)
            return;
        const cabinetDepth = cabinet.depth || 1;
        if (cabinetDepth >= 2) {
            // Multi-depth cells are handled by the existing depth panel.
            const wines = this._rackPanelWines.filter((w) => w.row === row && w.col === col);
            this._closeRackPanel();
            this._openDepthPanel(cabinet, row, col, wines, cabinetDepth);
            return;
        }
        if (wine) {
            this._selectedWine = wine;
            this._detailMode = "cellar";
            this._showDetail = true;
            return;
        }
        if (this._copiedWine) {
            this._pasteWine(cabinet.id, row, col, 0);
            return;
        }
        if (this._movingWine) {
            this._executeMoveWine(cabinet.id, row, col, "", 0);
            return;
        }
        if (this._movingBuyListItem) {
            this._executeMoveTocellar(cabinet.id, row, col, "", 0);
            return;
        }
        this._addPreselect = { cabinet: cabinet.id, row, col, zone: "", depth: 0 };
        this._showAddDialog = true;
    }
    _onRackPanelDragStart(e, wine) {
        this._rackPanelDragWineId = wine.id;
        if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", JSON.stringify({
                wineId: wine.id,
                cabinetId: wine.cabinet_id,
                row: wine.row ?? null,
                col: wine.col ?? null,
                zone: wine.zone || "",
            }));
        }
    }
    _onRackPanelDragEnd() {
        this._rackPanelDragWineId = null;
        this._rackPanelDragOverKey = null;
    }
    _onRackPanelDragOver(e, key) {
        e.preventDefault();
        if (e.dataTransfer)
            e.dataTransfer.dropEffect = "move";
        this._rackPanelDragOverKey = key;
    }
    // Swap/move the dragged wine into the target (row, col) slot.
    async _onRackPanelReorder(e, targetRow, targetCol, targetWine) {
        e.preventDefault();
        this._rackPanelDragOverKey = null;
        const draggedId = this._rackPanelDragWineId;
        this._rackPanelDragWineId = null;
        if (!draggedId || !this._rackPanelCabinet || draggedId === targetWine?.id)
            return;
        const draggedWine = this._rackPanelWines.find((w) => w.id === draggedId);
        if (!draggedWine || (draggedWine.row === targetRow && draggedWine.col === targetCol))
            return;
        try {
            await this.hass.callWS({
                type: "wine_cellar/move_wine",
                wine_id: draggedWine.id,
                cabinet_id: this._rackPanelCabinet.id,
                row: targetRow,
                col: targetCol,
                zone: "",
            });
            if (targetWine) {
                await this.hass.callWS({
                    type: "wine_cellar/move_wine",
                    wine_id: targetWine.id,
                    cabinet_id: this._rackPanelCabinet.id,
                    row: draggedWine.row,
                    col: draggedWine.col,
                    zone: "",
                });
            }
            this._showToast(t("card.toast.wine_reordered"));
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to reorder wine:", err);
            this._showToast(t("card.toast.reorder_failed"));
        }
    }
    async _executeMoveWine(cabinetId, row, col, zone, depth = 0) {
        if (!this._movingWine)
            return;
        try {
            await this.hass.callWS({
                type: "wine_cellar/move_wine",
                wine_id: this._movingWine.id,
                cabinet_id: cabinetId,
                zone,
                depth,
                // Bulk/zone moves have no X/Y; the backend schema rejects row/col
                // sent as null, so only include them when they're actually set.
                ...(row !== null ? { row } : {}),
                ...(col !== null ? { col } : {}),
            });
            if (zone)
                await this._placeOnTopOfBin(cabinetId, zone, [this._movingWine.id]);
            this._showToast(t("card.toast.moved_wine", { name: this._movingWine.name }));
            this._movingWine = null;
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to move wine:", err);
            this._showToast(t("card.toast.move_failed"));
        }
    }
    async _onWineDrop(e) {
        const d = e.detail;
        // Reordering within the same bulk zone: dropped on/near another bottle
        // there, so insert before/after it (whichever side the drop landed on)
        // and reflow the whole zone to sequential depths — a straight two-item
        // depth swap couldn't move a bottle to the front/back of a longer bin.
        if (d.targetWineId &&
            d.targetWineId !== d.wineId &&
            d.sourceCabinetId === d.targetCabinetId &&
            d.sourceZone &&
            d.sourceZone === d.targetZone) {
            try {
                const zoneWines = this._wines
                    .filter((w) => w.cabinet_id === d.targetCabinetId && w.zone === d.targetZone)
                    .sort((a, b) => (a.depth || 0) - (b.depth || 0));
                const fromIdx = zoneWines.findIndex((w) => w.id === d.wineId);
                if (fromIdx === -1)
                    return;
                const [moved] = zoneWines.splice(fromIdx, 1);
                const toIdx = zoneWines.findIndex((w) => w.id === d.targetWineId);
                if (toIdx === -1)
                    return;
                zoneWines.splice(d.insertBefore ? toIdx : toIdx + 1, 0, moved);
                // One renumbering rather than a move per bottle: dragging within a
                // full twenty-bottle bin used to fire up to twenty calls, each with
                // its own disk write on the other side.
                await this.hass.callWS({
                    type: "wine_cellar/reorder_zone",
                    cabinet_id: d.targetCabinetId,
                    zone: d.targetZone,
                    wine_ids: zoneWines.map((w) => w.id),
                });
                this._showToast(t("card.toast.wine_reordered"));
                await this._loadData();
            }
            catch (err) {
                console.error("Failed to reorder wine:", err);
                this._showToast(t("card.toast.reorder_failed"));
            }
            return;
        }
        // Don't drop on same position. Only meaningful for grid slots — bulk/box
        // zones have no row/col (always null), so this would always match and
        // silently block reordering within the same zone.
        if (!d.targetZone && d.sourceCabinetId === d.targetCabinetId && d.sourceRow === d.targetRow && d.sourceCol === d.targetCol && d.sourceZone === d.targetZone)
            return;
        // Set once the first half of a swap has happened, so a failure in the
        // second half can be undone.
        let swappedBack = null;
        try {
            // Check if target cell has a wine (swap)
            let targetWine;
            if (d.targetRow !== null && d.targetCol !== null && !d.targetZone) {
                targetWine = this._wines.find((w) => w.cabinet_id === d.targetCabinetId && w.row === d.targetRow && w.col === d.targetCol);
            }
            if (targetWine) {
                // Swap: move target wine to source position first
                await this.hass.callWS({
                    type: "wine_cellar/move_wine",
                    wine_id: targetWine.id,
                    cabinet_id: d.sourceCabinetId,
                    zone: d.sourceZone || "",
                    // Slot targets carry real X/Y coordinates; Bulk/zone targets have
                    // none, and the backend schema rejects row/col sent as null, so
                    // only include them when they're actually set.
                    ...(d.sourceRow !== null && d.sourceRow !== undefined ? { row: d.sourceRow } : {}),
                    ...(d.sourceCol !== null && d.sourceCol !== undefined ? { col: d.sourceCol } : {}),
                });
                // Half of a swap is not a state the rack can be in: the target bottle
                // is now sitting where the dragged one still is. If the second half
                // fails, put it back before reporting the failure.
                swappedBack = () => this.hass.callWS({
                    type: "wine_cellar/move_wine",
                    wine_id: targetWine.id,
                    cabinet_id: d.targetCabinetId,
                    zone: d.targetZone || "",
                    ...(d.targetRow !== null && d.targetRow !== undefined ? { row: d.targetRow } : {}),
                    ...(d.targetCol !== null && d.targetCol !== undefined ? { col: d.targetCol } : {}),
                });
            }
            // Dropped into a bulk/box zone's general area (not swapped onto a
            // specific bottle above): land past the last occupied depth instead
            // of defaulting to 0, which would collide with whatever wine is
            // already at depth 0 and — since depth-sorting is stable — look like
            // the drop silently did nothing.
            let targetDepth;
            if (d.targetZone) {
                const occupants = this._wines.filter((w) => w.cabinet_id === d.targetCabinetId && w.zone === d.targetZone && w.id !== d.wineId);
                const targetCabinet = this._cabinets.find((c) => c.id === d.targetCabinetId);
                const rowIdx = parseInt(d.targetZone.replace("storage-", ""), 10);
                const storageRow = targetCabinet?.storage_rows?.find((s) => s.row === rowIdx);
                const capacity = storageRow?.capacity || 20;
                targetDepth = this._firstFreeDepth(d.targetCabinetId, d.targetZone, d.wineId);
                if (storageRow && (occupants.length >= capacity || targetDepth >= capacity)) {
                    this._showToast(t("card.toast.zone_full_move", { name: storageRow.name || t("card.zone_fallback") }));
                    return;
                }
            }
            // Move dragged wine to target
            await this.hass.callWS({
                type: "wine_cellar/move_wine",
                wine_id: d.wineId,
                cabinet_id: d.targetCabinetId,
                zone: d.targetZone || "",
                ...(d.targetRow !== null && d.targetRow !== undefined ? { row: d.targetRow } : {}),
                ...(d.targetCol !== null && d.targetCol !== undefined ? { col: d.targetCol } : {}),
                ...(targetDepth !== undefined ? { depth: targetDepth } : {}),
            });
            // Dropped into a bin's open area rather than onto a specific bottle:
            // that is putting it on the pile, so it lands on top. A drop *onto* a
            // bottle is a deliberate position and is left exactly where it fell.
            if (d.targetZone && !targetWine) {
                await this._placeOnTopOfBin(d.targetCabinetId, d.targetZone, [d.wineId]);
            }
            // Same container (rack/bin/box) = reordering; a different one = an
            // actual move between containers.
            const sameContainer = d.sourceCabinetId === d.targetCabinetId;
            this._showToast(sameContainer ? t("card.toast.wine_reordered") : targetWine ? t("card.toast.wines_swapped") : t("card.toast.wine_moved"));
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to move wine:", err);
            if (swappedBack) {
                try {
                    await swappedBack();
                }
                catch (undoErr) {
                    console.error("Failed to undo half-completed swap:", undoErr);
                    this._showToast(t("card.toast.move_undo_failed"));
                    await this._loadData();
                    return;
                }
            }
            this._showToast(t("card.toast.move_failed"));
            await this._loadData();
        }
    }
    _copyWine(wine) {
        this._copiedWine = wine;
        this._showToast(t("card.toast.copied", { name: wine.name }));
        this._showDetail = false;
        // Close any open side panel and show every rack, so the whole cellar is reachable to paste into.
        this._zonePanelOpen = false;
        this._rackPanelOpen = false;
        this._depthPanelOpen = false;
        this._activeTab = "all";
    }
    async _pasteWine(cabinetId, row, col, depth = 0, zone = "") {
        if (!this._copiedWine)
            return;
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/add_wine",
                wine: {
                    barcode: this._copiedWine.barcode,
                    name: this._copiedWine.name,
                    winery: this._copiedWine.winery,
                    region: this._copiedWine.region,
                    country: this._copiedWine.country,
                    vintage: this._copiedWine.vintage,
                    type: this._copiedWine.type,
                    grape_variety: this._copiedWine.grape_variety,
                    rating: this._copiedWine.rating,
                    image_url: this._copiedWine.image_url,
                    back_image_url: this._copiedWine.back_image_url,
                    price: this._copiedWine.price,
                    retail_price: this._copiedWine.retail_price,
                    retail_price_currency: this._copiedWine.retail_price_currency,
                    purchase_date: this._copiedWine.purchase_date,
                    drink_by: this._copiedWine.drink_by,
                    notes: this._copiedWine.notes,
                    description: this._copiedWine.description,
                    food_pairings: this._copiedWine.food_pairings,
                    alcohol: this._copiedWine.alcohol,
                    ratings_count: this._copiedWine.ratings_count,
                    cabinet_id: cabinetId,
                    row,
                    col,
                    depth,
                    zone,
                    user_rating: this._copiedWine.user_rating,
                    tasting_notes: this._copiedWine.tasting_notes,
                    disposition: this._copiedWine.disposition,
                    drink_window: this._copiedWine.drink_window,
                    ai_ratings: this._copiedWine.ai_ratings,
                    vivino_updated_at: this._copiedWine.vivino_updated_at,
                    vivino_checked_at: this._copiedWine.vivino_checked_at,
                    ai_updated_at: this._copiedWine.ai_updated_at,
                    ai_checked_at: this._copiedWine.ai_checked_at,
                    vivino_id: this._copiedWine.vivino_id,
                    // Keep the source: a copy of a Vivino-synced bottle must stay part
                    // of the reconciliation (count pushes, removal candidates), or it
                    // becomes an invisible manual bottle with a vivino_id.
                    source: this._copiedWine.source,
                },
            });
            const pasted = result?.wine?.id;
            if (zone && pasted)
                await this._placeOnTopOfBin(cabinetId, zone, [pasted]);
            this._showToast(t("card.toast.pasted"));
            await this._loadData();
        }
        catch {
            this._showToast(t("card.toast.paste_failed"));
        }
    }
    // --- Batch AI Analysis ---
    _batchAnalyzeWines() {
        if (this._wines.length > 5) {
            this._showBatchAiConfirm = true;
            return;
        }
        this._runBatchAnalyzeWines();
    }
    async _runBatchAnalyzeWines() {
        this._showBatchAiConfirm = false;
        this._analyzing = true;
        this._showToast(t("card.toast.ai_batch_running"));
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/batch_analyze_wines",
            });
            if (result.error) {
                this._showToast(t("card.toast.ai_batch_failed_reason", { error: result.error }));
            }
            else {
                const parts = [t("card.toast.ai_batch_complete", { updated: result.updated, total: result.total })];
                if (result.errors > 0)
                    parts.push(tn("card.toast.errors", result.errors));
                this._showToast(parts.join(" "));
                await this._loadData();
            }
        }
        catch (err) {
            this._showToast(t("card.toast.ai_batch_failed"));
        }
        this._analyzing = false;
    }
    // --- Arrangement ---
    // Recomputed on render rather than cached: it reads the same wines and
    // cabinets the card already holds, and a stale count would point at moves
    // that have since been made.
    get _arrangementFindings() {
        // Read from render(), so it ran on every keystroke in the search box even
        // though typing cannot change how the cellar is arranged. Cached against
        // the three things it actually depends on — all replaced wholesale rather
        // than mutated, so identity is a sound key.
        if (this._findingsCache &&
            this._findingsCache.wines === this._wines &&
            this._findingsCache.cabinets === this._cabinets &&
            this._findingsCache.dismissed === this._dismissedArrangements) {
            return this._findingsCache.findings;
        }
        const findings = analyzeArrangement(this._wines, this._cabinets, this._dismissedArrangements);
        this._findingsCache = {
            wines: this._wines,
            cabinets: this._cabinets,
            dismissed: this._dismissedArrangements,
            findings,
        };
        return findings;
    }
    // "Leave it as it is" has to stick, or the count becomes a badge people
    // learn to ignore. Applied locally first so the finding disappears at once.
    async _dismissArrangement(id) {
        if (this._dismissedArrangements.includes(id))
            return;
        const previous = this._dismissedArrangements;
        const next = [...previous, id];
        this._dismissedArrangements = next;
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_settings",
                updates: { dismissed_arrangements: next },
            });
        }
        catch (err) {
            this._dismissedArrangements = previous;
            this._showToast(t("card.toast.dismiss_failed"));
        }
    }
    // --- Metadata language (Vivino/AI) ---
    async _setMetadataLanguage(lang) {
        if (lang === this._metadataLanguage)
            return;
        const previous = this._metadataLanguage;
        this._metadataLanguage = lang;
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_settings",
                updates: { metadata_language: lang },
            });
        }
        catch (err) {
            this._metadataLanguage = previous;
            this._showToast(t("card.toast.language_failed"));
        }
    }
    async _setMetadataCurrency(currency) {
        if (currency === this._metadataCurrency)
            return;
        const previous = this._metadataCurrency;
        this._metadataCurrency = currency;
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_settings",
                updates: { metadata_currency: currency },
            });
        }
        catch (err) {
            this._metadataCurrency = previous;
            this._showToast(t("card.toast.currency_failed"));
        }
    }
    async _setAiFallbackAlways(value) {
        if (value === this._aiFallbackAlways)
            return;
        const previous = this._aiFallbackAlways;
        this._aiFallbackAlways = value;
        try {
            await this.hass.callWS({
                type: "wine_cellar/update_settings",
                updates: { ai_fallback_always: value },
            });
        }
        catch (err) {
            this._aiFallbackAlways = previous;
            this._showToast(t("card.toast.ai_fallback_failed"));
        }
    }
    // --- Batch Vivino Refresh ---
    _batchRefreshVivino() {
        this._batchAiFallback = this._aiFallbackAlways;
        this._showBatchVivinoConfirm = true;
    }
    async _runBatchVivino(photoMode) {
        this._showBatchVivinoConfirm = false;
        this._batchVivino = true;
        this._showToast(t("card.toast.vivino_batch_running"));
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/batch_refresh_vivino",
                photo_mode: photoMode,
                ai_fallback: this._batchAiFallback ? "use" : "skip",
            });
            if (result.error) {
                this._showToast(t("card.toast.vivino_batch_failed_reason", { error: result.error }));
            }
            else {
                const parts = [t("card.toast.vivino_batch_complete", { updated: result.updated, total: result.total })];
                if (result.photos_updated)
                    parts.push(tn("card.toast.photos_updated", result.photos_updated));
                if (result.photos_kept)
                    parts.push(tn("card.toast.photos_kept", result.photos_kept));
                if (result.ai_fallback_used)
                    parts.push(tn("card.toast.ai_used", result.ai_fallback_used));
                const unresolvedMismatch = (result.mismatched || 0) - (result.ai_fallback_used || 0);
                if (unresolvedMismatch > 0)
                    parts.push(tn("card.toast.no_match", unresolvedMismatch));
                if (result.errors > 0)
                    parts.push(tn("card.toast.errors", result.errors));
                this._showToast(parts.join(", "));
                await this._loadData();
            }
        }
        catch (err) {
            this._showToast(t("card.toast.vivino_batch_failed"));
        }
        this._batchVivino = false;
    }
    // --- Vivino Account Sync ---
    get _vivinoSyncMode() {
        return this._vivinoMode === "sync";
    }
    // --- Pending Vivino removals: the user picks the actual bottle ---
    _removalCandidates(vid) {
        return this._wines.filter((w) => String(w.vivino_id || "") === vid &&
            String(w.source || "").startsWith("vivino"));
    }
    get _removalHighlightIds() {
        const vid = this._removalFocusVid || this._conflictFocusVid;
        return vid ? this._removalCandidates(vid).map((w) => w.id) : [];
    }
    _conflictLabel(vid) {
        const w = this._removalCandidates(vid)[0];
        if (!w)
            return t("card.conflict.label_fallback", { id: vid });
        return `${w.winery ? `${w.winery} — ` : ""}${w.name}${w.vintage ? ` (${w.vintage})` : ""}`;
    }
    async _confirmConflictResolution() {
        const vid = this._conflictConfirmVid;
        if (!vid || this._conflictResolving)
            return;
        this._conflictConfirmVid = null;
        this._conflictResolving = vid;
        const target = this._removalCandidates(vid).length;
        try {
            const res = await this.hass.callWS({
                type: "wine_cellar/resolve_vivino_conflict",
                vivino_id: vid,
            });
            if (res.error) {
                this._showToast(res.error);
                return;
            }
            this._vivinoConflicts = res.conflicts || [];
            this._conflictFocusVid = null;
            this._showToast(tn("card.toast.vivino_updated", target));
            await this._loadData();
        }
        catch {
            this._showToast(t("card.toast.vivino_update_failed"));
        }
        finally {
            this._conflictResolving = null;
        }
    }
    _bottlePosition(wine) {
        if (!wine.cabinet_id)
            return t("location.unassigned");
        const cab = this._cabinets.find((c) => c.id === wine.cabinet_id);
        const parts = [cab?.name || t("card.position.cabinet_fallback")];
        if (wine.zone)
            parts.push(t("card.position.zone", { zone: wine.zone }));
        else if (wine.row != null && wine.col != null) {
            parts.push(t("card.position.row_slot", { row: Number(wine.row) + 1, slot: Number(wine.col) + 1 }));
        }
        return parts.join(", ");
    }
    async _confirmRemovalChoice() {
        const wine = this._removalConfirmWine;
        if (!wine)
            return;
        this._removalConfirmWine = null;
        try {
            const res = await this.hass.callWS({
                type: "wine_cellar/resolve_vivino_removal",
                wine_id: wine.id,
            });
            if (res.error) {
                this._showToast(res.error);
                return;
            }
            this._pendingRemovals = res.pending_removals || {};
            if (this._removalFocusVid && !this._pendingRemovals[this._removalFocusVid]) {
                this._removalFocusVid = null;
            }
            const left = Object.values(this._pendingRemovals).reduce((a, e) => a + (e.count || 0), 0);
            this._showToast(left > 0
                ? tn("card.toast.bottle_removed_more", left)
                : t("card.toast.bottle_removed_all"));
            await this._loadData();
        }
        catch {
            this._showToast(t("card.toast.remove_bottle_failed"));
        }
    }
    async _syncVivino() {
        this._vivinoSyncing = true;
        const sync = this._vivinoSyncMode;
        this._showToast(sync
            ? t("card.toast.vivino_syncing")
            : t("card.toast.vivino_importing"));
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/sync_vivino",
            });
            if (result.error) {
                this._showToast(sync
                    ? t("card.toast.vivino_sync_failed_reason", { error: result.error })
                    : t("card.toast.vivino_import_failed_reason", { error: result.error }));
            }
            else {
                const bottles = (result.cellar_imported || 0) + (result.my_wines_imported || 0);
                const parts = [
                    sync ? tn("card.toast.vivino_sync_complete", bottles) : tn("card.toast.vivino_import_complete", bottles),
                ];
                if (result.cellar_removed > 0) {
                    parts.push(tn("card.toast.sync_removed", result.cellar_removed));
                }
                if (result.wishlist_imported > 0)
                    parts.push(tn("card.toast.sync_wishlist", result.wishlist_imported));
                if (result.cellar_pushed > 0)
                    parts.push(tn("card.toast.sync_pushed", result.cellar_pushed));
                if (result.cellar_removal_choices > 0) {
                    parts.push(tn("card.toast.sync_removal_choices", result.cellar_removal_choices));
                }
                if (result.cellar_conflicts > 0) {
                    parts.push(tn("card.toast.sync_conflicts", result.cellar_conflicts));
                }
                if (result.errors?.length)
                    parts.push(tn("card.toast.errors", result.errors.length));
                this._showToast(parts.join(" "));
                await this._loadData();
            }
        }
        catch (err) {
            this._showToast(sync ? t("card.toast.vivino_sync_failed") : t("card.toast.vivino_import_failed"));
        }
        this._vivinoSyncing = false;
    }
    // --- Buy List ---
    _showBuyListDetail(item) {
        this._selectedWine = item;
        this._detailMode = "buylist";
        this._showDetail = true;
    }
    async _removeBuyListItem(itemId) {
        try {
            await this.hass.callWS({
                type: "wine_cellar/remove_from_buy_list",
                item_id: itemId,
            });
            this._showToast(t("card.toast.removed_from_buy_list"));
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to remove from buy list", err);
            this._showToast(t("card.toast.remove_from_buy_list_failed"));
        }
    }
    _startMoveBuyListItem(item) {
        this._movingBuyListItem = item;
        this._activeTab = "all";
        this._showToast(t("card.toast.tap_to_place", { name: item.name }));
    }
    async _executeMoveTocellar(cabinetId, row, col, zone, depth = 0) {
        if (!this._movingBuyListItem)
            return;
        try {
            const result = await this.hass.callWS({
                type: "wine_cellar/move_to_cellar",
                item_id: this._movingBuyListItem.id,
                cabinet_id: cabinetId,
                row,
                col,
                zone,
                depth,
            });
            const moved = result?.wine?.id;
            if (zone && moved)
                await this._placeOnTopOfBin(cabinetId, zone, [moved]);
            this._showToast(t("card.toast.moved_to_cellar", { name: this._movingBuyListItem.name }));
            this._movingBuyListItem = null;
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to move to cellar:", err);
            this._showToast(t("card.toast.move_to_cellar_failed"));
        }
    }
    async _onRemoveWine(e) {
        try {
            await this.hass.callWS({
                type: "wine_cellar/remove_wine",
                wine_id: e.detail.wine_id,
                reason: e.detail.reason || "other",
            });
            await this._loadData();
        }
        catch (err) {
            console.error("Failed to remove wine", err);
        }
    }
    async _onWineAdded() {
        await this._loadData();
    }
    _onSearch(e) {
        this._searchQuery = e.detail.query;
        this._searchFilter = e.detail.filter;
    }
    _getCabinetWines(cabinetId) {
        return this._wines.filter((w) => w.cabinet_id === cabinetId);
    }
    _getUnassignedWines() {
        const cabinetIds = new Set(this._cabinets.map((c) => c.id));
        return this._wines.filter((w) => !w.cabinet_id || !cabinetIds.has(w.cabinet_id));
    }
    render() {
        if (this._loading) {
            return b `
        <ha-card>
          <div class="loading">${t("card.loading")}</div>
        </ha-card>
      `;
        }
        const title = this._config?.title || "Cork Dork";
        const filteredWines = this._getFilteredWines();
        const isSearching = !!(this._searchQuery || this._searchFilter !== "all");
        const unassignedWines = this._getUnassignedWines();
        const showGrid = !isSearching && this._activeTab !== "buy-list" && this._activeTab !== "unassigned" && (this._activeTab === "all" || this._cabinets.some((c) => c.id === this._activeTab));
        const showBuyList = this._activeTab === "buy-list" && !isSearching;
        const showUnassigned = this._activeTab === "unassigned" && !isSearching;
        return b `
      <ha-card>
        <div class="header-row">
          <div class="title">
            <span class="title-icon">🍷</span>
            <div class="title-text">
              <div>${title}</div>
              <div class="title-credit">${t("card.credit", { author: "@BaconWappedBitcoin" })}</div>
            </div>
          </div>
          <div class="header-actions">
            ${this._hasGemini ? b `
              <button
                class="btn btn-primary"
                style="font-size: 0.8em; padding: 5px 10px; background: #1565c0;"
                @click=${this._batchAnalyzeWines}
                title=${t("card.header.ai_batch_title")}
                ?disabled=${this._analyzing || this._batchVivino}
              >
                ${this._analyzing ? t("card.header.ai_scanning") : `🤖 ${t("card.header.ai_batch_scan")}`}
              </button>
            ` : A}
            <button
              class="btn btn-primary"
              style="font-size: 0.8em; padding: 5px 10px; background: #8e24aa;"
              @click=${this._batchRefreshVivino}
              title=${t("card.header.vivino_batch_title")}
              ?disabled=${this._batchVivino || this._analyzing}
            >
              ${this._batchVivino ? t("card.header.vivino_scanning") : `🍇 ${t("card.header.vivino_batch_scan")}`}
            </button>
            ${this._hasVivinoAccount ? b `
              <button
                class="btn btn-primary"
                style="font-size: 0.8em; padding: 5px 10px; background: #b71c1c;"
                @click=${this._syncVivino}
                title=${this._vivinoSyncMode
            ? t("card.header.vivino_sync_title")
            : t("card.header.vivino_import_title")}
                ?disabled=${this._vivinoSyncing || this._batchVivino || this._analyzing}
              >
                ${this._vivinoSyncing
            ? (this._vivinoSyncMode ? t("card.header.vivino_syncing") : t("card.header.vivino_importing"))
            : (this._vivinoSyncMode ? `🔄 ${t("card.header.vivino_sync")}` : `⬇️ ${t("card.header.vivino_import")}`)}
              </button>
            ` : A}
            ${this._hasGemini ? b `
              <button
                class="btn btn-primary"
                style="font-size: 0.8em; padding: 5px 10px; background: #00695c;"
                @click=${() => (this._showWineList = true)}
                title=${t("card.header.scan_list_title")}
              >
                🍽️ ${t("card.header.scan_list")}
              </button>
            ` : A}
            <button
              class="btn btn-primary"
              style="font-size: 0.8em; padding: 5px 10px; background: #37474f;"
              @click=${() => (this._showInventory = true)}
              title=${t("card.header.inventory_title")}
            >
              📦 ${t("card.header.inventory")}
            </button>
            <button
              class="btn btn-primary"
              @click=${() => {
            this._addPreselect = { cabinet: "", row: null, col: null, zone: "", depth: 0 };
            this._showAddDialog = true;
        }}
            >
              + ${t("card.header.add_wine")}
            </button>
          </div>
        </div>

        <!-- Copy mode banner -->
        ${this._copiedWine
            ? b `
              <div class="copy-banner">
                <span>📋 ${t("card.banner.copying", { name: this._copiedWine.name })}</span>
                <button @click=${() => (this._copiedWine = null)}>✕ ${t("common.done")}</button>
              </div>
            `
            : A}

        <!-- Move mode banner -->
        ${this._movingWine
            ? b `
              <div class="copy-banner">
                <span>📦 ${t("card.banner.moving", { name: this._movingWine.name })}</span>
                <button @click=${() => (this._movingWine = null)}>✕ ${t("common.cancel")}</button>
              </div>
            `
            : A}

        <!-- Buy list move mode banner -->
        ${this._movingBuyListItem
            ? b `
              <div class="buy-list-banner">
                <span>🛒 ${t("card.banner.placing", { name: this._movingBuyListItem.name })}</span>
                <button @click=${() => (this._movingBuyListItem = null)}>✕ ${t("common.cancel")}</button>
              </div>
            `
            : A}

        <!-- Stats bar -->
        ${this._stats
            ? b `
              <div class="stats-bar">
                <div class="stat">
                  <span class="stat-value">${this._stats.total_bottles}</span>
                  ${tn("card.stats.bottles", this._stats.total_bottles)}
                </div>
                <div class="stat">
                  <span class="stat-value">${this._stats.total_capacity}</span>
                  ${t("card.stats.capacity")}
                </div>
                <div class="stat">
                  <span class="stat-value">${this._stats.available_slots}</span>
                  ${t("card.stats.available")}
                </div>
                ${this._arrangementFindings.length
                ? b `
                      <div
                        class="stat stat-action"
                        title=${t("card.stats.tidy_ups_title")}
                        @click=${() => (this._showArrangement = true)}
                      >
                        <span class="stat-value">🧹 ${this._arrangementFindings.length}</span>
                        ${tn("card.stats.tidy_ups", this._arrangementFindings.length)}
                      </div>
                    `
                : A}
                ${this._stats.total_value
                ? b `
                      <div class="stat">
                        <span class="stat-value">${this._metadataCurrency} ${this._stats.total_value.toLocaleString()}</span>
                        ${t("card.stats.value")}
                        ${this._stats.total_cost
                    ? b `<span style="font-size:0.75em;color:${this._stats.total_value - this._stats.total_cost >= 0 ? '#2e7d32' : '#c62828'}">${this._stats.total_value - this._stats.total_cost >= 0 ? '+' : ''}${this._metadataCurrency} ${(this._stats.total_value - this._stats.total_cost).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>`
                    : A}
                      </div>
                    `
                : A}
              </div>
            `
            : A}

        <!-- Tab bar -->
        <div class="tab-bar">
          <button
            class="tab ${this._activeTab === "all" ? "active" : ""}"
            @click=${() => (this._activeTab = "all")}
          >
            ${t("card.tabs.all_sections")}
          </button>
          ${this._cabinets.map((cab) => b `
              <button
                class="tab ${this._activeTab === cab.id ? "active" : ""}"
                @click=${() => (this._activeTab = cab.id)}
              >
                ${cab.name}
                (${this._getCabinetWines(cab.id).length})
              </button>
            `)}
          ${unassignedWines.length > 0
            ? b `
                <button
                  class="tab ${this._activeTab === "unassigned" ? "active" : ""}"
                  @click=${() => (this._activeTab = "unassigned")}
                  style="${this._activeTab !== "unassigned" ? "border-color: #e65100; color: #e65100;" : ""}"
                >
                  ${t("card.tabs.unassigned", { count: unassignedWines.length })}
                </button>
              `
            : A}
          <button
            class="tab ${this._activeTab === "buy-list" ? "active" : ""}"
            @click=${() => (this._activeTab = "buy-list")}
            style="${this._activeTab === "buy-list" ? "border-color: #e65100; color: #e65100;" : ""}"
          >
            ${t("card.tabs.buy_list", { count: this._buyList.length })}
          </button>
          <button
            class="tab manage-racks-btn"
            @click=${() => (this._showRackSettings = true)}
          >
            ${t("card.tabs.manage_racks")}
          </button>
          <button
            class="tab settings-tab-btn"
            @click=${() => (this._showVivinoAiSettings = true)}
          >
            ⚙️ ${t("card.tabs.settings")}
          </button>
        </div>

        <!-- Search bar -->
        <wine-search-bar
          .value=${this._searchQuery}
          .filter=${this._searchFilter}
          @search-change=${this._onSearch}
        ></wine-search-bar>

        <!-- Cabinet grids -->
        ${Object.keys(this._pendingRemovals).length > 0 || this._vivinoConflicts.length > 0 ? b `
          <div class="removal-panel">
            ${Object.keys(this._pendingRemovals).length > 0 ? b `
              <div class="removal-panel-title">🍷 ${t("card.removal.title")}</div>
              ${Object.entries(this._pendingRemovals).map(([vid, entry]) => b `
                <div
                  class="removal-entry ${this._removalFocusVid === vid ? "active" : ""}"
                  @click=${() => {
            this._removalFocusVid = this._removalFocusVid === vid ? null : vid;
            if (this._removalFocusVid)
                this._conflictFocusVid = null;
        }}
                >
                  <span>${entry.winery ? `${entry.winery} — ` : ""}${entry.name || t("card.removal.unknown_wine")}${entry.vintage ? ` (${entry.vintage})` : ""}</span>
                  <span class="removal-count">${t("card.removal.choose", { count: entry.count })}</span>
                </div>
              `)}
              ${this._removalFocusVid ? b `
                <div class="removal-hint">${t("card.removal.hint")}</div>
              ` : A}
            ` : A}
            ${this._vivinoConflicts.length > 0 ? b `
              <div class="removal-panel-title conflict-title">⚠️ ${t("card.conflict.title")}</div>
              ${this._vivinoConflicts.map((c) => {
            const vid = String(c.vintage_id);
            const cdNow = this._removalCandidates(vid).length;
            const active = this._conflictFocusVid === vid;
            return b `
                  <div
                    class="removal-entry conflict ${active ? "active" : ""}"
                    @click=${() => {
                this._conflictFocusVid = active ? null : vid;
                if (this._conflictFocusVid)
                    this._removalFocusVid = null;
            }}
                  >
                    <span>${this._conflictLabel(vid)}</span>
                    <span class="removal-count">${t("card.conflict.counts", { vivino: c.vivino, here: cdNow })}</span>
                  </div>
                  ${active ? b `
                    <div class="removal-hint">
                      ${t("card.conflict.hint")}
                    </div>
                    <button
                      class="btn btn-primary conflict-confirm"
                      ?disabled=${this._conflictResolving !== null}
                      @click=${(e) => {
                e.stopPropagation();
                this._conflictConfirmVid = vid;
            }}
                    >${this._conflictResolving === vid
                ? t("card.conflict.syncing")
                : t("card.conflict.confirm_button", { count: cdNow })}</button>
                  ` : A}
                `;
        })}
            ` : A}
          </div>
        ` : A}
        ${showGrid
            ? b `
              <div class="cabinets-row" style=${this._cabinetColumnsStyle()}>
                ${this._activeTab === "all"
                ? this._cabinets.map((cab) => b `
                        <cabinet-grid
                          style=${cabinetPlacement(cab)}
                          .cabinet=${cab}
                          .wines=${this._getCabinetWines(cab.id)}
                          .highlightWineId=${this._highlightWineId}
                          .removalHighlightIds=${this._removalHighlightIds}
                          @cell-click=${this._onCellClick}
                          @zone-click=${this._onZoneClick}
                          @zone-container-click=${this._onZoneContainerClick}
                          @rack-click=${this._onRackClick}
                          @wine-drop=${this._onWineDrop}
                          @wine-longpress=${(e) => {
                    this._movingWine = e.detail.wine;
                    this._showToast(t("card.toast.tap_to_move", { name: e.detail.wine.name }));
                }}
                        ></cabinet-grid>
                      `)
                : this._cabinets
                    .filter((c) => c.id === this._activeTab)
                    .map((cab) => b `
                          <cabinet-grid
                            .cabinet=${cab}
                            .wines=${this._getCabinetWines(cab.id)}
                            .highlightWineId=${this._highlightWineId}
                            .removalHighlightIds=${this._removalHighlightIds}
                            @cell-click=${this._onCellClick}
                            @zone-click=${this._onZoneClick}
                            @zone-container-click=${this._onZoneContainerClick}
                            @rack-click=${this._onRackClick}
                            @wine-drop=${this._onWineDrop}
                            @wine-longpress=${(e) => {
                    this._activeTab = "all";
                    this._movingWine = e.detail.wine;
                    this._showToast(t("card.toast.tap_to_move", { name: e.detail.wine.name }));
                }}
                          ></cabinet-grid>
                        `)}
              </div>
              ${this._activeTab === "all" && unassignedWines.length > 0
                ? b `
                    <div style="padding: 8px 16px 2px">
                      <div style="font-size: 0.9em; font-weight: 600; color: var(--wc-text-secondary); margin-bottom: 4px">
                        📦 ${t("card.tabs.unassigned", { count: unassignedWines.length })}
                      </div>
                    </div>
                    <div class="wine-list" style="border-top: 1px solid var(--wc-border)">
                      ${unassignedWines.map((wine) => {
                    const typeColor = WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red;
                    return b `
                            <div
                              class="wine-list-item"
                              @click=${() => {
                        this._selectedWine = wine;
                        this._detailMode = "cellar";
                        this._showDetail = true;
                    }}
                            >
                              ${wine.image_url
                        ? b `<img class="wine-list-thumb" src="${wine.image_url}" alt="" />`
                        : b `<div class="wine-list-dot" style="background: ${typeColor}"></div>`}
                              <div class="wine-list-info">
                                <div class="wine-list-name">${wine.name}</div>
                                <div class="wine-list-meta">
                                  ${wine.winery}${wine.vintage ? ` · ${wine.vintage}` : ""}
                                  ${wine.rating ? ` · ★${wine.rating}` : ""}
                                </div>
                              </div>
                              <div class="wine-list-location" style="color:#e65100">${t("location.unassigned")}</div>
                            </div>
                          `;
                })}
                    </div>
                  `
                : A}
            `
            : A}

        <!-- Buy List view -->
        ${showBuyList
            ? b `
              <div class="buy-list-view">
                ${this._buyList.length === 0
                ? b `
                      <div class="empty-state">
                        <div class="empty-state-icon">🛒</div>
                        <div style="font-weight: 500; margin-bottom: 4px">
                          ${t("card.buy_list.empty")}
                        </div>
                        <div style="font-size: 0.9em">
                          ${t("card.buy_list.empty_hint")}
                        </div>
                      </div>
                    `
                : this._buyList.map((item) => {
                    const typeColor = item.type === "red" ? "#722F37"
                        : item.type === "white" ? "#F5E6CA"
                            : item.type === "rosé" ? "#E8A0BF"
                                : item.type === "sparkling" ? "#D4E09B"
                                    : "#DAA520";
                    return b `
                        <div class="buy-list-card" @click=${() => this._showBuyListDetail(item)} style="cursor:pointer">
                          ${item.image_url
                        ? b `<img class="wine-list-thumb" src="${item.image_url}" alt="" />`
                        : b `<div class="wine-list-dot" style="background: ${typeColor}"></div>`}
                          <div class="bl-info">
                            <div class="bl-name">${item.name}</div>
                            <div class="bl-meta">
                              ${item.winery}${item.vintage ? ` · ${item.vintage}` : ""}
                              ${item.rating ? ` · ★${item.rating.toFixed(1)}` : ""}
                              ${item.retail_price ? ` · ${this._metadataCurrency} ${item.retail_price}` : ""}
                            </div>
                          </div>
                          <div class="bl-actions">
                            <button
                              class="bl-cellar-btn"
                              @click=${(e) => { e.stopPropagation(); this._startMoveBuyListItem(item); }}
                              title=${t("card.buy_list.move_to_cellar_title")}
                            >
                              + ${t("card.buy_list.cellar_button")}
                            </button>
                            <button
                              class="bl-remove-btn"
                              @click=${(e) => { e.stopPropagation(); this._removeBuyListItem(item.id); }}
                              title=${t("card.buy_list.remove_title")}
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      `;
                })}
              </div>
            `
            : A}

        <!-- Unassigned wines view -->
        ${showUnassigned
            ? b `
              <div class="wine-list">
                <div style="padding: 12px 16px 4px; font-size: 0.85em; color: var(--wc-text-secondary)">
                  ${t("card.unassigned_hint")}
                </div>
                ${unassignedWines.map((wine) => {
                const typeColor = WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red;
                return b `
                      <div
                        class="wine-list-item"
                        @click=${() => {
                    if (this._movingBuyListItem)
                        return;
                    this._selectedWine = wine;
                    this._detailMode = "cellar";
                    this._showDetail = true;
                }}
                      >
                        ${wine.image_url
                    ? b `<img class="wine-list-thumb" src="${wine.image_url}" alt="" />`
                    : b `<div class="wine-list-dot" style="background: ${typeColor}"></div>`}
                        <div class="wine-list-info">
                          <div class="wine-list-name">${wine.name}</div>
                          <div class="wine-list-meta">
                            ${wine.winery}${wine.vintage ? ` · ${wine.vintage}` : ""}
                            ${wine.rating ? ` · ★${wine.rating}` : ""}
                            ${wine.disposition
                    ? b ` · <span style="color: ${wine.disposition === "D" ? "#2e7d32" :
                        wine.disposition === "H" ? "#1565c0" :
                            wine.disposition === "P" ? "#c62828" : "inherit"}">${wine.disposition === "D" ? t("card.disposition.drink") :
                        wine.disposition === "H" ? t("card.disposition.hold") :
                            wine.disposition === "P" ? t("card.disposition.past_peak") : ""}</span>`
                    : A}
                          </div>
                        </div>
                        <div class="wine-list-location">${t("location.unassigned")}</div>
                      </div>
                    `;
            })}
              </div>
            `
            : A}

        <!-- Filtered wine list (shown when searching or filtering) -->
        ${isSearching
            ? b `
              <div class="wine-list">
                ${filteredWines.length === 0
                ? b `
                      <div class="empty-state">
                        <div>${t("card.no_matches")}</div>
                      </div>
                    `
                : filteredWines.map((wine) => {
                    const cabinetName = this._cabinets.find((c) => c.id === wine.cabinet_id)
                        ?.name || t("location.unassigned");
                    return b `
                        <div
                          class="wine-list-item"
                          @click=${() => {
                        this._selectedWine = wine;
                        this._detailMode = "cellar";
                        this._showDetail = true;
                    }}
                        >
                          ${wine.image_url
                        ? b `<img class="wine-list-thumb" src="${wine.image_url}" alt="" />`
                        : b `<div
                                class="wine-list-dot"
                                style="background: ${wine.type === "red"
                            ? "#722F37"
                            : wine.type === "white"
                                ? "#F5E6CA"
                                : wine.type === "rosé"
                                    ? "#E8A0BF"
                                    : wine.type === "sparkling"
                                        ? "#D4E09B"
                                        : "#DAA520"}"
                              ></div>`}
                          <div class="wine-list-info">
                            <div class="wine-list-name">${wine.name}</div>
                            <div class="wine-list-meta">
                              ${wine.winery}${wine.vintage ? ` · ${wine.vintage}` : ""}
                              ${wine.rating ? ` · ★${wine.rating}` : ""}
                              ${wine.disposition
                        ? b ` · <span style="color: ${wine.disposition === "D" ? "#2e7d32" :
                            wine.disposition === "H" ? "#1565c0" :
                                wine.disposition === "P" ? "#c62828" : "inherit"}">${wine.disposition === "D" ? t("card.disposition.drink") :
                            wine.disposition === "H" ? t("card.disposition.hold") :
                                wine.disposition === "P" ? t("card.disposition.past_peak") : ""}</span>`
                        : A}
                            </div>
                          </div>
                          <div class="wine-list-location">${cabinetName}</div>
                        </div>
                      `;
                })}
              </div>
            `
            : A}

        <!-- Empty state -->
        ${this._wines.length === 0
            ? b `
              <div class="empty-state">
                <div class="empty-state-icon">🍾</div>
                <div style="font-weight: 500; margin-bottom: 4px">
                  ${t("card.empty_title")}
                </div>
                <div style="font-size: 0.9em">
                  ${t("card.empty_hint")}
                </div>
              </div>
            `
            : A}

        <!-- Batch Vivino Photo Mode Confirm -->
        ${this._removalConfirmWine ? b `
          <div class="dialog-overlay" @click=${() => (this._removalConfirmWine = null)}>
            <div class="dialog" style="max-width:340px;padding:24px;text-align:center" @click=${(e) => e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${t("card.removal_confirm.title")}</h3>
              <p style="margin:0 0 4px;font-size:0.9em;color:var(--wc-text)">
                ${this._removalConfirmWine.winery ? `${this._removalConfirmWine.winery} — ` : ""}${this._removalConfirmWine.name}${this._removalConfirmWine.vintage ? ` (${this._removalConfirmWine.vintage})` : ""}
              </p>
              <p style="margin:0 0 16px;font-size:0.8em;color:var(--wc-text-secondary)">
                ${t("card.removal_confirm.position", { position: this._bottlePosition(this._removalConfirmWine) })}
              </p>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#e65100" @click=${this._confirmRemovalChoice}>
                  ${t("card.removal_confirm.button")}
                </button>
                <button
                  style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                  @click=${() => (this._removalConfirmWine = null)}
                >${t("common.cancel")}</button>
              </div>
            </div>
          </div>
        ` : A}
        ${this._conflictConfirmVid ? b `
          <div class="dialog-overlay" @click=${() => (this._conflictConfirmVid = null)}>
            <div class="dialog" style="max-width:360px;padding:24px;text-align:center" @click=${(e) => e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${t("card.conflict.confirm_title")}</h3>
              <p style="margin:0 0 4px;font-size:0.9em;color:var(--wc-text)">
                ${this._conflictLabel(this._conflictConfirmVid)}
              </p>
              <p style="margin:0 0 16px;font-size:0.8em;color:var(--wc-text-secondary)">
                ${tn("card.conflict.confirm_body", this._removalCandidates(this._conflictConfirmVid).length)}
              </p>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#e65100" @click=${this._confirmConflictResolution}>
                  ${t("card.conflict.confirm_yes")}
                </button>
                <button
                  style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                  @click=${() => (this._conflictConfirmVid = null)}
                >${t("common.cancel")}</button>
              </div>
            </div>
          </div>
        ` : A}
        ${this._showBatchVivinoConfirm ? b `
          <div class="dialog-overlay" @click=${() => (this._showBatchVivinoConfirm = false)}>
            <div class="dialog" style="max-width:340px;padding:24px;text-align:center" @click=${(e) => e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${t("card.header.vivino_batch_scan")}</h3>
              <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">
                ${t("card.vivino_batch.photos_question")}
              </p>
              ${this._hasGemini ? b `
                <label style="display:flex;align-items:center;gap:6px;justify-content:center;font-size:0.8em;color:var(--wc-text-secondary);margin-bottom:16px;cursor:pointer">
                  <input
                    type="checkbox"
                    .checked=${this._batchAiFallback}
                    @change=${(e) => (this._batchAiFallback = e.target.checked)}
                  />
                  ${t("card.vivino_batch.ai_fallback")}
                </label>
              ` : A}
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#8e24aa" @click=${() => this._runBatchVivino("keep")}>
                  ${t("card.vivino_batch.keep_photos")}
                </button>
                <button
                  style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                  @click=${() => this._runBatchVivino("replace")}
                >${t("card.vivino_batch.replace_photos")}</button>
                <button
                  style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${() => (this._showBatchVivinoConfirm = false)}
                >${t("common.cancel")}</button>
              </div>
            </div>
          </div>
        ` : A}

        <!-- Batch AI Analysis Confirm -->
        ${this._showBatchAiConfirm ? b `
          <div class="dialog-overlay" @click=${() => (this._showBatchAiConfirm = false)}>
            <div class="dialog" style="max-width:340px;padding:24px;text-align:center" @click=${(e) => e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${t("card.ai_batch.confirm_title")}</h3>
              <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">
                ${tn("card.ai_batch.confirm_body", this._wines.length)}
              </p>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#1565c0" @click=${this._runBatchAnalyzeWines}>
                  ${tn("card.ai_batch.run", this._wines.length)}
                </button>
                <button
                  style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${() => (this._showBatchAiConfirm = false)}
                >${t("common.cancel")}</button>
              </div>
            </div>
          </div>
        ` : A}

        <!-- Wine Detail Dialog -->
        <wine-detail-dialog
          .wine=${this._selectedWine}
          .hass=${this.hass}
          .cabinets=${this._cabinets}
          .open=${this._showDetail}
          .hasGemini=${this._hasGemini}
          .aiFallbackAlways=${this._aiFallbackAlways}
          .currency=${this._metadataCurrency}
          .mode=${this._detailMode}
          @close=${() => (this._showDetail = false)}
          @remove-wine=${this._onRemoveWine}
          @remove-buy-list-item=${(e) => {
            this._removeBuyListItem(e.detail.item_id);
        }}
          @wine-updated=${() => this._loadData()}
          @buy-list-updated=${() => this._loadData()}
          @copy-wine=${(e) => this._copyWine(e.detail.wine)}
          @locate-wine=${(e) => this._locateWine(e.detail.wine)}
          @set-ai-fallback-always=${(e) => this._setAiFallbackAlways(e.detail.value)}
          @move-wine=${(e) => {
            this._showDetail = false;
            // Close any open side panel and show every rack, so any rack/zone in the cellar is reachable as a target.
            this._zonePanelOpen = false;
            this._rackPanelOpen = false;
            this._depthPanelOpen = false;
            this._activeTab = "all";
            this._movingWine = e.detail.wine;
            this._showToast(t("card.toast.tap_to_move", { name: e.detail.wine.name }));
        }}
        ></wine-detail-dialog>

        <!-- Add Wine Dialog -->
        <add-wine-dialog
          .open=${this._showAddDialog}
          .hass=${this.hass}
          .cabinets=${this._cabinets}
          .wines=${this._wines}
          .preselectedCabinet=${this._addPreselect.cabinet}
          .preselectedRow=${this._addPreselect.row}
          .preselectedCol=${this._addPreselect.col}
          .preselectedZone=${this._addPreselect.zone}
          .preselectedDepth=${this._addPreselect.depth || 0}
          .buyListMode=${this._addToBuyListMode}
          @close=${() => { this._showAddDialog = false; this._addToBuyListMode = false; }}
          @wine-added=${this._onWineAdded}
          @buy-list-updated=${() => this._loadData()}
        ></add-wine-dialog>

        <!-- Wine List Scanner Dialog -->
        <wine-list-dialog
          .open=${this._showWineList}
          .hass=${this.hass}
          .hasGemini=${this._hasGemini}
          .cellarWines=${this._wines}
          .metadataCurrency=${this._metadataCurrency}
          @close=${() => (this._showWineList = false)}
          @wine-added=${this._onWineAdded}
          @buy-list-updated=${() => this._loadData()}
        ></wine-list-dialog>

        <!-- Arrangement report -->
        <arrangement-dialog
          .open=${this._showArrangement}
          .hass=${this.hass}
          .wines=${this._wines}
          .cabinets=${this._cabinets}
          .dismissed=${this._dismissedArrangements}
          @close=${() => (this._showArrangement = false)}
          @moves-applied=${() => this._loadData()}
          @dismiss-finding=${(e) => this._dismissArrangement(e.detail.id)}
        ></arrangement-dialog>

        <!-- Inventory Dialog -->
        <inventory-dialog
          .open=${this._showInventory}
          .hass=${this.hass}
          .wines=${this._wines}
          .cabinets=${this._cabinets}
          .hasGemini=${this._hasGemini}
          .currency=${this._metadataCurrency}
          @close=${() => (this._showInventory = false)}
          @wine-updated=${() => this._loadData()}
          @locate-wine=${(e) => {
            this._showInventory = false;
            this._locateWine(e.detail.wine);
        }}
          @copy-wine=${(e) => {
            this._showInventory = false;
            this._copyWine(e.detail.wine);
        }}
          @move-wine=${(e) => {
            this._showInventory = false;
            this._zonePanelOpen = false;
            this._rackPanelOpen = false;
            this._depthPanelOpen = false;
            this._activeTab = "all";
            this._movingWine = e.detail.wine;
            this._showToast(t("card.toast.tap_to_move", { name: e.detail.wine.name }));
        }}
          @remove-wine=${this._onRemoveWine}
        ></inventory-dialog>

        <!-- Rack Settings Dialog -->
        <rack-settings-dialog
          .open=${this._showRackSettings}
          .hass=${this.hass}
          .cabinets=${this._cabinets}
          .wines=${this._wines}
          @close=${() => (this._showRackSettings = false)}
          @racks-updated=${() => this._loadData()}
        ></rack-settings-dialog>

        <vivino-ai-settings-dialog
          .open=${this._showVivinoAiSettings}
          .aiFallbackAlways=${this._aiFallbackAlways}
          .metadataLanguage=${this._metadataLanguage}
          .supportedLanguages=${this._supportedLanguages}
          .metadataCurrency=${this._metadataCurrency}
          .supportedCurrencies=${this._supportedCurrencies}
          @close=${() => (this._showVivinoAiSettings = false)}
          @set-ai-fallback-always=${(e) => this._setAiFallbackAlways(e.detail.value)}
          @set-metadata-language=${(e) => this._setMetadataLanguage(e.detail.value)}
          @set-metadata-currency=${(e) => this._setMetadataCurrency(e.detail.value)}
        ></vivino-ai-settings-dialog>

        <!-- Depth Side Panel -->
        ${this._depthPanelOpen
            ? b `
              <div class="depth-panel-backdrop" @click=${this._closeDepthPanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${t("card.depth_panel.title", { row: (this._depthPanelRow ?? 0) + 1, col: (this._depthPanelCol ?? 0) + 1 })}
                    <span class="depth-panel-subtitle">
                      ${t("card.depth_panel.deep", { count: this._depthPanelWines.length, max: this._depthPanelMaxDepth })}
                    </span>
                  </span>
                  <button class="depth-panel-close" @click=${this._closeDepthPanel}>✕</button>
                </div>
                <div class="depth-panel-slots">
                  ${Array.from({ length: this._depthPanelMaxDepth }, (_, i) => {
                const wine = this._depthPanelWines.find((w) => (w.depth || 0) === i);
                const typeColor = wine ? WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red : "";
                const disp = wine?.disposition || "";
                const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
                return b `
                      <div
                        class="depth-slot ${wine ? "filled" : "empty"}"
                        @click=${() => this._onDepthSlotClick(i, wine)}
                      >
                        <div class="depth-slot-label">${this._getDepthLabel(i)}</div>
                        ${wine
                    ? b `
                              <div class="depth-slot-wine" style="border-left: 4px solid ${typeColor}">
                                <div class="depth-slot-avatar">
                                  ${wine.image_url
                        ? b `<img class="depth-slot-thumb" src="${wine.image_url}" alt="" />`
                        : b `<div class="depth-slot-dot" style="background: ${typeColor}"></div>`}
                                  ${dispClass ? b `<span class="depth-slot-disposition ${dispClass}">${disp}</span>` : A}
                                </div>
                                <div class="depth-slot-info">
                                  <div class="depth-slot-name">${wine.name}</div>
                                  <div class="depth-slot-meta">
                                    ${wine.vintage || t("card.nv")}
                                    ${wine.rating ? b ` · ★${wine.rating}` : A}
                                    ${wine.price ? b ` · ${this._metadataCurrency} ${wine.price}` : A}
                                  </div>
                                </div>
                              </div>
                            `
                    : b `
                              <div class="depth-slot-empty">
                                <span class="depth-slot-plus">+</span>
                                <span>${t("card.slot_empty")}</span>
                              </div>
                            `}
                      </div>
                    `;
            })}
                </div>
              </div>
            `
            : A}

        <!-- Zone Side Panel (Boxes, Bulk Bins) -->
        ${this._zonePanelOpen
            ? b `
              <div class="depth-panel-backdrop ${this._zonePanelDragWineId ? "drag-through" : ""}" @click=${this._closeZonePanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${this._zonePanelCabinet
                ? b `<span class="depth-panel-rack">${this._zonePanelCabinet.name}</span>`
                : A}
                    ${this._zonePanelName}
                    <span class="depth-panel-subtitle">
                      ${this._zonePanelType === "box"
                ? t("card.zone_panel.bottles", { count: this._zonePanelWines.length, capacity: this._zonePanelCapacity })
                : t("card.zone_panel.stored", { count: this._zonePanelWines.length, capacity: this._zonePanelCapacity })}
                    </span>
                  </span>
                  <span class="depth-panel-actions">
                    ${this._zonePanelWines.length > 1
                ? b `<button
                          class="depth-panel-sort"
                          ?disabled=${this._zoneSorting}
                          title=${t("card.zone_panel.sort_title")}
                          @click=${() => (this._confirmZoneSort = true)}
                        >
                          ${this._zoneSorting ? t("card.zone_panel.sorting") : `↕ ${t("card.zone_panel.sort_by_date")}`}
                        </button>`
                : A}
                    <button class="depth-panel-close" @click=${this._closeZonePanel}>✕</button>
                  </span>
                </div>
                ${this._confirmZoneSort
                ? b `
                      <div class="depth-panel-confirm">
                        <strong>${t("card.zone_panel.sort_confirm_title")}</strong>
                        <span>
                          ${t("card.zone_panel.sort_confirm_body", { zone: this._zonePanelName })}
                        </span>
                        <span class="depth-panel-confirm-btns">
                          <button @click=${() => (this._confirmZoneSort = false)}>${t("common.cancel")}</button>
                          <button
                            title=${t("card.zone_panel.oldest_first_title")}
                            @click=${() => this._sortZoneByDateAdded("oldest")}
                          >
                            ${t("card.zone_panel.oldest_first")}
                          </button>
                          <button
                            class="primary"
                            title=${t("card.zone_panel.newest_first_title")}
                            @click=${() => this._sortZoneByDateAdded("newest")}
                          >
                            ${t("card.zone_panel.newest_first")}
                          </button>
                        </span>
                      </div>
                    `
                : A}
                <div class="depth-panel-slots">
                  ${this._zonePanelType === "bulk"
                ? b `
                        <!-- Bulk mode: numbered slots, harmonized with Box mode -->
                        ${Array.from({ length: this._zonePanelCapacity }, (_, slotIdx) => {
                    const wine = this._zonePanelWines[slotIdx];
                    const typeColor = wine ? WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red : "";
                    const disp = wine?.disposition || "";
                    const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
                    const dragKey = `bulk-${slotIdx}`;
                    const highlighted = wine?.id === this._highlightWineId;
                    return b `
                            <div
                              id=${highlighted ? "highlight-slot" : A}
                              class="depth-slot ${wine ? "filled" : "empty"} ${this._zonePanelDragOverKey === dragKey ? "drag-over" : ""} ${highlighted ? "highlight" : ""}"
                              draggable=${wine ? "true" : "false"}
                              @click=${() => this._onZonePanelSlotClick(slotIdx, wine)}
                              @dragstart=${wine ? (e) => this._onZonePanelDragStart(e, wine) : A}
                              @dragend=${wine ? () => this._onZonePanelDragEnd() : A}
                              @dragover=${(e) => this._onZonePanelDragOver(e, dragKey)}
                              @dragleave=${() => (this._zonePanelDragOverKey = null)}
                              @drop=${(e) => this._onZonePanelBulkReorder(e, slotIdx)}
                            >
                              <span
                                class="depth-slot-delete"
                                title=${t("card.delete_slot_title")}
                                @click=${(e) => { e.stopPropagation(); this._deleteZoneSlot(slotIdx); }}
                              >✕</span>
                              <div class="depth-slot-label">${t("card.slot", { n: slotIdx + 1 })}</div>
                              ${wine
                        ? b `
                                    <div class="depth-slot-wine" style="border-left: 4px solid ${typeColor}">
                                      <div class="depth-slot-avatar">
                                        ${wine.image_url
                            ? b `<img class="depth-slot-thumb" src="${wine.image_url}" alt="" />`
                            : b `<div class="depth-slot-dot" style="background: ${typeColor}"></div>`}
                                        ${dispClass ? b `<span class="depth-slot-disposition ${dispClass}">${disp}</span>` : A}
                                      </div>
                                      <div class="depth-slot-info">
                                        <div class="depth-slot-name">${wine.name}</div>
                                        <div class="depth-slot-meta">
                                          ${wine.vintage || t("card.nv")}
                                          ${wine.rating ? b ` · ★${wine.rating}` : A}
                                          ${wine.price ? b ` · ${this._metadataCurrency} ${wine.price}` : A}
                                        </div>
                                      </div>
                                    </div>
                                  `
                        : b `
                                    <div class="depth-slot-empty">
                                      <span class="depth-slot-plus">+</span>
                                      <span>${t("card.slot_empty")}</span>
                                    </div>
                                  `}
                            </div>
                          `;
                })}
                        <div class="depth-panel-grow" @click=${this._addBulkSlot}>
                          <span class="depth-slot-plus">+</span> ${t("card.add_slot")}
                        </div>
                      `
                : b `
                        <!-- Box mode: slots grouped by box -->
                        ${(() => {
                    const boxes = this._zonePanelStorageRow?.boxes || [this._zonePanelCapacity];
                    let offset = 0;
                    return boxes.map((boxSize, bi) => {
                        const start = offset;
                        offset += boxSize;
                        return b `
                              ${boxes.length > 1
                            ? b `<div style="font-size:0.75em;font-weight:600;color:var(--wc-text-secondary);padding:8px 0 2px;${bi > 0 ? "border-top:1px solid var(--wc-border);margin-top:4px;" : ""}">
                                    ${t("card.zone_panel.box_header", { n: bi + 1, size: boxSize })}
                                  </div>`
                            : A}
                              ${Array.from({ length: boxSize }, (_, slotInBox) => {
                            const depthIdx = start + slotInBox;
                            const wine = this._zonePanelWines.find((w) => (w.depth || 0) === depthIdx);
                            const typeColor = wine ? WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red : "";
                            const disp = wine?.disposition || "";
                            const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
                            const dragKey = `box-${depthIdx}`;
                            const highlighted = wine?.id === this._highlightWineId;
                            return b `
                                  <div
                                    id=${highlighted ? "highlight-slot" : A}
                                    class="depth-slot ${wine ? "filled" : "empty"} ${this._zonePanelDragOverKey === dragKey ? "drag-over" : ""} ${highlighted ? "highlight" : ""}"
                                    draggable=${wine ? "true" : "false"}
                                    @click=${() => this._onZonePanelSlotClick(depthIdx, wine)}
                                    @dragstart=${wine ? (e) => this._onZonePanelDragStart(e, wine) : A}
                                    @dragend=${wine ? () => this._onZonePanelDragEnd() : A}
                                    @dragover=${(e) => this._onZonePanelDragOver(e, dragKey)}
                                    @dragleave=${() => (this._zonePanelDragOverKey = null)}
                                    @drop=${(e) => this._onZonePanelBoxReorder(e, depthIdx, wine)}
                                  >
                                    <span
                                      class="depth-slot-delete"
                                      title=${t("card.delete_slot_title")}
                                      @click=${(e) => { e.stopPropagation(); this._deleteZoneSlot(depthIdx); }}
                                    >✕</span>
                                    <div class="depth-slot-label">${t("card.slot", { n: slotInBox + 1 })}</div>
                                    ${wine
                                ? b `
                                          <div class="depth-slot-wine" style="border-left: 4px solid ${typeColor}">
                                            <div class="depth-slot-avatar">
                                              ${wine.image_url
                                    ? b `<img class="depth-slot-thumb" src="${wine.image_url}" alt="" />`
                                    : b `<div class="depth-slot-dot" style="background: ${typeColor}"></div>`}
                                              ${dispClass ? b `<span class="depth-slot-disposition ${dispClass}">${disp}</span>` : A}
                                            </div>
                                            <div class="depth-slot-info">
                                              <div class="depth-slot-name">${wine.name}</div>
                                              <div class="depth-slot-meta">
                                                ${wine.vintage || t("card.nv")}
                                                ${wine.rating ? b ` · ★${wine.rating}` : A}
                                                ${wine.price ? b ` · ${this._metadataCurrency} ${wine.price}` : A}
                                              </div>
                                            </div>
                                          </div>
                                        `
                                : b `
                                          <div class="depth-slot-empty">
                                            <span class="depth-slot-plus">+</span>
                                            <span>${t("card.slot_empty")}</span>
                                          </div>
                                        `}
                                  </div>
                                `;
                        })}
                            `;
                    });
                })()}
                        <div class="depth-panel-add-box">
                          <select
                            .value=${String(this._zonePanelNewBoxSize)}
                            @change=${(e) => (this._zonePanelNewBoxSize = parseInt(e.target.value, 10))}
                          >
                            ${BOX_SIZES.map((s) => b `<option value=${s} ?selected=${s === this._zonePanelNewBoxSize}>${t("card.zone_panel.box_size_option", { size: s })}</option>`)}
                          </select>
                          <div class="depth-panel-grow" @click=${this._addBoxSlot}>
                            <span class="depth-slot-plus">+</span> ${t("card.zone_panel.add_box")}
                          </div>
                        </div>
                      `}
                </div>
              </div>
            `
            : A}

        <!-- Rack Panel (grid-slot cabinets: list + reorder), harmonized with Bulk/Box -->
        ${this._rackPanelOpen
            ? b `
              <div class="depth-panel-backdrop ${this._rackPanelDragWineId ? "drag-through" : ""}" @click=${this._closeRackPanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${this._rackPanelCabinet?.name}
                    <span class="depth-panel-subtitle">
                      ${t("card.rack_panel.bottles", { count: this._rackPanelWines.length, total: this._getRackSlots().length })}
                    </span>
                  </span>
                  <button class="depth-panel-close" @click=${this._closeRackPanel}>✕</button>
                </div>
                <div class="depth-panel-slots">
                  ${this._getRackSlots().map(({ row, col }, slotIdx) => {
                const wines = this._rackPanelWines.filter((w) => w.row === row && w.col === col);
                const wine = wines.length > 0 ? wines.sort((a, b) => (a.depth || 0) - (b.depth || 0))[0] : undefined;
                const typeColor = wine ? WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red : "";
                const disp = wine?.disposition || "";
                const dispClass = disp === "D" ? "drink" : disp === "H" ? "hold" : disp === "P" ? "past" : "";
                const dragKey = `rack-${row}-${col}`;
                const highlighted = wines.some((w) => w.id === this._highlightWineId);
                return b `
                      <div
                        id=${highlighted ? "highlight-slot" : A}
                        class="depth-slot ${wine ? "filled" : "empty"} ${this._rackPanelDragOverKey === dragKey ? "drag-over" : ""} ${highlighted ? "highlight" : ""}"
                        draggable=${wine ? "true" : "false"}
                        @click=${() => this._onRackPanelSlotClick(row, col, wine)}
                        @dragstart=${wine ? (e) => this._onRackPanelDragStart(e, wine) : A}
                        @dragend=${wine ? () => this._onRackPanelDragEnd() : A}
                        @dragover=${(e) => this._onRackPanelDragOver(e, dragKey)}
                        @dragleave=${() => (this._rackPanelDragOverKey = null)}
                        @drop=${(e) => this._onRackPanelReorder(e, row, col, wine)}
                      >
                        ${this._isLastRackSlot(row, col)
                    ? b `
                              <span
                                class="depth-slot-delete"
                                title=${t("card.delete_slot_title")}
                                @click=${(e) => { e.stopPropagation(); this._deleteRackSlot(row, col); }}
                              >✕</span>
                            `
                    : A}
                        <div class="depth-slot-label">${t("card.slot", { n: slotIdx + 1 })}</div>
                        ${wine
                    ? b `
                              <div class="depth-slot-wine" style="border-left: 4px solid ${typeColor}">
                                <div class="depth-slot-avatar">
                                  ${wine.image_url
                        ? b `<img class="depth-slot-thumb" src="${wine.image_url}" alt="" />`
                        : b `<div class="depth-slot-dot" style="background: ${typeColor}"></div>`}
                                  ${dispClass ? b `<span class="depth-slot-disposition ${dispClass}">${disp}</span>` : A}
                                </div>
                                <div class="depth-slot-info">
                                  <div class="depth-slot-name">${wine.name}</div>
                                  <div class="depth-slot-meta">
                                    ${wine.vintage || t("card.nv")}
                                    ${wine.rating ? b ` · ★${wine.rating}` : A}
                                    ${wines.length > 1 ? b ` · ${t("card.rack_panel.deep", { count: wines.length })}` : A}
                                  </div>
                                </div>
                              </div>
                            `
                    : b `
                              <div class="depth-slot-empty">
                                <span class="depth-slot-plus">+</span>
                                <span>${t("card.slot_empty")}</span>
                              </div>
                            `}
                      </div>
                    `;
            })}
                  <div class="depth-panel-grow" @click=${this._addRackSlot}>
                    <span class="depth-slot-plus">+</span> ${t("card.add_slot")}
                  </div>
                </div>
              </div>
            `
            : A}

        <!-- Toast -->
        ${this._toast ? b `<div class="toast">${this._toast}</div>` : A}
      </ha-card>
    `;
    }
    // Inline custom property that fixes the racks-per-line count, or "" to
    // keep the responsive default (setConfig has validated it).
    _cabinetColumnsStyle() {
        const n = this._config?.cabinets_per_row;
        return n === undefined ? "" : `--wc-cabinet-columns: repeat(${n}, minmax(0, 1fr));`;
    }
    getCardSize() {
        return 6;
    }
};
WineCellarCard.styles = [
    sharedStyles,
    i$3 `
      :host {
        display: block;
      }

      ha-card {
        overflow: hidden;
      }

      /* Pending Vivino removals: pick-a-bottle panel */
      .removal-panel {
        border: 1px solid #ff6d00;
        background: rgba(255, 109, 0, 0.08);
        border-radius: 8px;
        padding: 10px 12px;
        margin: 8px 16px;
      }

      .removal-panel-title {
        font-weight: 600;
        font-size: 0.85em;
        margin-bottom: 6px;
        color: var(--wc-text);
      }

      .removal-entry {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.85em;
        color: var(--wc-text);
      }

      .removal-entry:hover {
        background: rgba(255, 109, 0, 0.15);
      }

      .removal-entry.active {
        background: rgba(255, 109, 0, 0.25);
        box-shadow: inset 0 0 0 1px #ff6d00;
      }

      .removal-count {
        color: #ff6d00;
        font-weight: 600;
        white-space: nowrap;
      }

      .removal-hint {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        margin-top: 6px;
      }

      .conflict-title {
        margin-top: 8px;
        color: #d32f2f;
      }

      .removal-entry.conflict.active {
        background: rgba(211, 47, 47, 0.15);
        box-shadow: inset 0 0 0 1px #d32f2f;
      }

      .conflict-confirm {
        background: #e65100;
        font-size: 0.8em;
        padding: 6px 12px;
        margin: 4px 0 6px;
      }

      .conflict-confirm:disabled {
        opacity: 0.6;
        cursor: wait;
      }

      .header-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 16px 8px;
      }

      .title {
        font-size: 1.3em;
        font-weight: 600;
        color: var(--wc-text);
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .title-icon {
        font-size: 1.2em;
      }

      .title-text {
        display: flex;
        flex-direction: column;
        gap: 0;
      }

      .title-credit {
        font-size: 0.45em;
        font-weight: 400;
        color: var(--wc-text-secondary);
      }

      .header-actions {
        display: flex;
        gap: 4px;
        align-items: center;
        flex-wrap: wrap;
        justify-content: flex-end;
      }

      .cabinets-row {
        display: grid;
        grid-template-columns: var(--wc-cabinet-columns, repeat(auto-fit, minmax(200px, 1fr)));
        gap: 12px;
        padding: 12px 16px 16px;
      }

      /* A wide rack scrolls inside its own frame instead of widening the
         whole column (grid items otherwise refuse to shrink below their
         content). */
      .cabinets-row > cabinet-grid {
        min-width: 0;
      }

      .wine-list {
        padding: 0 16px 16px;
      }

      .wine-list-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px;
        border-radius: 10px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .wine-list-item:hover {
        background: var(--wc-hover);
      }

      .wine-list-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .wine-list-thumb {
        width: 36px;
        height: 48px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
      }

      .wine-list-info {
        flex: 1;
        min-width: 0;
      }

      .wine-list-name {
        font-weight: 500;
        font-size: 0.95em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wine-list-meta {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .wine-list-location {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-align: right;
      }

      .empty-state {
        text-align: center;
        padding: 40px 20px;
        color: var(--wc-text-secondary);
      }

      .empty-state-icon {
        font-size: 3em;
        margin-bottom: 8px;
      }

      .loading {
        text-align: center;
        padding: 40px;
        color: var(--wc-text-secondary);
      }

      .copy-banner {
        background: rgba(46, 125, 50, 0.1);
        border: 1px solid rgba(46, 125, 50, 0.3);
        color: #2e7d32;
        font-size: 0.85em;
        padding: 6px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .copy-banner button {
        background: transparent;
        border: 1px solid rgba(46, 125, 50, 0.4);
        color: #2e7d32;
        border-radius: 6px;
        padding: 2px 10px;
        cursor: pointer;
        font-size: 0.9em;
      }

      .toast {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: #fff;
        padding: 10px 20px;
        border-radius: 8px;
        font-size: 0.9em;
        z-index: 1000;
        animation: fadeIn 0.2s;
        pointer-events: none;
      }

      .buy-list-view {
        padding: 0 16px 16px;
      }

      .buy-list-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        margin-bottom: 8px;
        transition: background 0.2s;
      }

      .buy-list-card:hover {
        background: rgba(255, 255, 255, 0.04);
      }

      .bl-info {
        flex: 1;
        min-width: 0;
      }

      .bl-name {
        font-weight: 600;
        font-size: 0.9em;
        color: var(--wc-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .bl-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .bl-actions {
        display: flex;
        gap: 6px;
        flex-shrink: 0;
      }

      .bl-cellar-btn {
        background: #2e7d32;
        color: #fff;
        border: none;
        border-radius: 6px;
        font-size: 0.75em;
        padding: 4px 8px;
        cursor: pointer;
        white-space: nowrap;
      }

      .bl-cellar-btn:hover { background: #1b5e20; }

      .bl-remove-btn {
        background: #c62828;
        color: #fff;
        border: none;
        border-radius: 6px;
        font-size: 0.75em;
        padding: 4px 8px;
        cursor: pointer;
        white-space: nowrap;
      }

      .bl-remove-btn:hover { background: #b71c1c; }

      .buy-list-banner {
        background: rgba(230, 81, 0, 0.1);
        border: 1px solid rgba(230, 81, 0, 0.3);
        color: #e65100;
        font-size: 0.85em;
        padding: 6px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .buy-list-banner button {
        background: transparent;
        border: 1px solid rgba(230, 81, 0, 0.4);
        color: #e65100;
        border-radius: 6px;
        padding: 2px 10px;
        cursor: pointer;
        font-size: 0.9em;
      }

      /* The arrangement count is the only stat you can act on, and it is only
         there at all when the cellar has something to say. */
      .stat-action {
        cursor: pointer;
        border-radius: 6px;
        padding: 2px 8px;
        margin: -2px 0;
        border: 1px solid var(--wc-border);
        transition: all 0.15s;
      }

      .stat-action:hover {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.08);
      }

      /* Phone: stack cabinets vertically */
      @media (max-width: 599px) {
        .header-row {
          padding: 12px 12px 6px;
        }
        .title {
          font-size: 1.1em;
        }
        .stats-bar {
          flex-wrap: wrap;
          gap: 8px;
          padding: 6px 12px;
          font-size: 0.8em;
        }
        .cabinets-row {
          grid-template-columns: 1fr;
          gap: 10px;
          padding: 8px 12px 12px;
        }
        .wine-list-item {
          padding: 8px;
          gap: 8px;
        }
        .btn-primary {
          padding: 6px 12px;
          font-size: 0.85em;
        }
      }

      /* Tablet: 2 cabinets side by side */
      @media (min-width: 600px) and (max-width: 1023px) {
        .cabinets-row {
          grid-template-columns: var(--wc-cabinet-columns, repeat(2, 1fr));
          gap: 12px;
        }
      }

      /* Desktop: all cabinets side by side */
      @media (min-width: 1024px) {
        .cabinets-row {
          grid-template-columns: var(--wc-cabinet-columns, repeat(auto-fit, minmax(280px, 1fr)));
          gap: 16px;
        }
      }
    `,
];
__decorate([
    n({ attribute: false })
], WineCellarCard.prototype, "hass", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_config", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_wines", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_cabinets", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_stats", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_activeTab", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_searchQuery", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_searchFilter", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_selectedWine", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showDetail", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_detailMode", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showAddDialog", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_addPreselect", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_loading", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showRackSettings", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_copiedWine", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_movingWine", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_analyzing", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_batchVivino", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_vivinoSyncing", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showBatchVivinoConfirm", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showBatchAiConfirm", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_batchAiFallback", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_toast", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_hasGemini", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_hasVivinoAccount", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_vivinoMode", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_pendingRemovals", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_removalFocusVid", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_removalConfirmWine", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_vivinoConflicts", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_conflictFocusVid", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_conflictConfirmVid", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_conflictResolving", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_metadataLanguage", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_supportedLanguages", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_metadataCurrency", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_supportedCurrencies", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_aiFallbackAlways", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showVivinoAiSettings", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showWineList", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showInventory", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_showArrangement", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_dismissedArrangements", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_buyList", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_addToBuyListMode", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_movingBuyListItem", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_depthPanelOpen", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_depthPanelCabinet", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_depthPanelRow", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_depthPanelCol", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_depthPanelWines", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_depthPanelMaxDepth", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelOpen", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelCabinet", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelZone", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelType", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelCapacity", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelName", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelWines", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelStorageRow", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelDragWineId", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelDragOverKey", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zonePanelNewBoxSize", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_rackPanelOpen", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_rackPanelCabinet", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_rackPanelWines", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_rackPanelDragWineId", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_rackPanelDragOverKey", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_highlightWineId", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_confirmZoneSort", void 0);
__decorate([
    r()
], WineCellarCard.prototype, "_zoneSorting", void 0);
WineCellarCard = __decorate([
    t$1("wine-cellar-card")
], WineCellarCard);
// Register the card with Home Assistant
window.customCards = window.customCards || [];
window.customCards.push({
    type: "wine-cellar-card",
    name: "Cork Dork",
    description: "Track your wine collection with visual cabinet layout",
    preview: true,
});

export { WineCellarCard };
//# sourceMappingURL=wine-cellar-card.js.map
