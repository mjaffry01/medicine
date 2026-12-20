(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.nJ(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.io(b)
return new s(c,this)}:function(){if(s===null)s=A.io(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.io(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
iw(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ir(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.is==null){A.nq()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.je("Return interceptor for "+A.n(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.f6
if(o==null)o=$.f6=A.fV(n)
p=q[o]}if(p!=null)return p
p=A.nw(a)
if(p!=null)return p
if(typeof a=="function")return B.S
s=Object.getPrototypeOf(a)
if(s==null)return B.E
if(s===Object.prototype)return B.E
if(typeof q=="function"){o=$.f6
if(o==null)o=$.f6=A.fV(n)
Object.defineProperty(q,o,{value:B.q,enumerable:false,writable:true,configurable:true})
return B.q}return B.q},
iT(a,b){if(a<0||a>4294967295)throw A.e(A.a0(a,0,4294967295,"length",null))
return J.lj(new Array(a),b)},
iU(a,b){if(a<0)throw A.e(A.aB("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.h("v<0>"))},
lj(a,b){var s=A.f(a,b.h("v<0>"))
s.$flags=1
return s},
lk(a,b){var s=t.e8
return J.iH(s.a(a),s.a(b))},
iV(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ll(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.iV(r))break;++b}return b},
lm(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.d(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.iV(q))break}return b},
br(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c0.prototype
return J.dd.prototype}if(typeof a=="string")return J.aR.prototype
if(a==null)return J.c1.prototype
if(typeof a=="boolean")return J.dc.prototype
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.am.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bx.prototype
return a}if(a instanceof A.p)return a
return J.ir(a)},
X(a){if(typeof a=="string")return J.aR.prototype
if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.am.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bx.prototype
return a}if(a instanceof A.p)return a
return J.ir(a)},
aw(a){if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.am.prototype
if(typeof a=="symbol")return J.by.prototype
if(typeof a=="bigint")return J.bx.prototype
return a}if(a instanceof A.p)return a
return J.ir(a)},
nl(a){if(typeof a=="number")return J.bw.prototype
if(typeof a=="string")return J.aR.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.bk.prototype
return a},
k9(a){if(typeof a=="string")return J.aR.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.bk.prototype
return a},
a6(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.br(a).X(a,b)},
b7(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.nu(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.X(a).j(a,b)},
iF(a,b,c){return J.aw(a).q(a,b,c)},
e0(a,b){return J.aw(a).n(a,b)},
iG(a,b){return J.k9(a).a0(a,b)},
kS(a,b,c){return J.k9(a).ao(a,b,c)},
hT(a,b){return J.aw(a).H(a,b)},
cT(a,b){return J.aw(a).ap(a,b)},
iH(a,b){return J.nl(a).Y(a,b)},
e1(a,b){return J.X(a).u(a,b)},
cU(a,b){return J.aw(a).C(a,b)},
kT(a){return J.X(a).ga5(a)},
bQ(a){return J.aw(a).gI(a)},
aA(a){return J.br(a).gD(a)},
hU(a){return J.X(a).gB(a)},
iI(a){return J.X(a).gT(a)},
D(a){return J.aw(a).gt(a)},
ae(a){return J.X(a).gk(a)},
kU(a){return J.br(a).gF(a)},
bR(a){return J.aw(a).gU(a)},
kV(a){return J.aw(a).ad(a)},
e2(a,b){return J.aw(a).v(a,b)},
cV(a,b,c){return J.aw(a).a6(a,b,c)},
kW(a,b){return J.X(a).sk(a,b)},
e3(a,b){return J.aw(a).P(a,b)},
aO(a){return J.br(a).m(a)},
A:function A(){},
dc:function dc(){},
c1:function c1(){},
M:function M(){},
aT:function aT(){},
dv:function dv(){},
bk:function bk(){},
am:function am(){},
bx:function bx(){},
by:function by(){},
v:function v(a){this.$ti=a},
db:function db(){},
ee:function ee(a){this.$ti=a},
b8:function b8(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bw:function bw(){},
c0:function c0(){},
dd:function dd(){},
aR:function aR(){}},A={hW:function hW(){},
iQ(a,b,c){if(t.W.b(a))return new A.cs(a,b.h("@<0>").A(c).h("cs<1,2>"))
return new A.b9(a,b.h("@<0>").A(c).h("b9<1,2>"))},
iY(a){return new A.dh("Field '"+a+"' has been assigned during initialization.")},
fW(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
aW(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
i5(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
b4(a,b,c){return a},
iu(a){var s,r
for(s=$.ak.length,r=0;r<s;++r)if(a===$.ak[r])return!0
return!1},
ah(a,b,c,d){A.az(b,"start")
if(c!=null){A.az(c,"end")
if(b>c)A.a4(A.a0(b,0,c,"start",null))}return new A.a9(a,b,c,d.h("a9<0>"))},
i_(a,b,c,d){if(t.W.b(a))return new A.bc(a,b,c.h("@<0>").A(d).h("bc<1,2>"))
return new A.bi(a,b,c.h("@<0>").A(d).h("bi<1,2>"))},
ja(a,b,c){if(t.W.b(a)){A.cN(b)
return void 1}A.cN(b)
return void 1},
cN(a){A.kX(a,"count",t.S)},
d9(a,b,c){return new A.bV(a,b,c.h("bV<0>"))},
O(){return new A.bB("No element")},
da(){return new A.bB("Too many elements")},
aJ:function aJ(){},
bS:function bS(a,b){this.a=a
this.$ti=b},
b9:function b9(a,b){this.a=a
this.$ti=b},
cs:function cs(a,b){this.a=a
this.$ti=b},
cr:function cr(){},
aC:function aC(a,b){this.a=a
this.$ti=b},
dh:function dh(a){this.a=a},
eE:function eE(){},
m:function m(){},
z:function z(){},
a9:function a9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a2:function a2(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bi:function bi(a,b,c){this.a=a
this.b=b
this.$ti=c},
bc:function bc(a,b,c){this.a=a
this.b=b
this.$ti=c},
c5:function c5(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
H:function H(a,b,c){this.a=a
this.b=b
this.$ti=c},
x:function x(a,b,c){this.a=a
this.b=b
this.$ti=c},
cp:function cp(a,b,c){this.a=a
this.b=b
this.$ti=c},
bY:function bY(a,b,c){this.a=a
this.b=b
this.$ti=c},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
e7:function e7(a,b,c){this.a=a
this.b=b
this.$ti=c},
cl:function cl(a,b,c){this.a=a
this.b=b
this.$ti=c},
bd:function bd(a){this.$ti=a},
bW:function bW(a){this.$ti=a},
cb:function cb(a,b){this.a=a
this.$ti=b},
cc:function cc(a,b){this.a=a
this.b=null
this.$ti=b},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bV:function bV(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
J:function J(){},
ci:function ci(a,b){this.a=a
this.$ti=b},
cL:function cL(){},
l4(){throw A.e(A.bC("Cannot modify constant Set"))},
kl(a){var s=A.kk(a)
if(s!=null)return s
return"minified:"+a},
nu(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
n(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.aO(a)
return s},
ce(a){var s,r=$.j2
if(r==null)r=$.j2=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
j6(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.d(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
lu(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.a.J(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
dw(a){var s,r,q,p
if(a instanceof A.p)return A.aj(A.ap(a),null)
s=J.br(a)
if(s===B.R||s===B.T||t.ak.b(a)){r=B.u(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aj(A.ap(a),null)},
j7(a){var s,r,q
if(a==null||typeof a=="number"||A.ig(a))return J.aO(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aP)return a.m(0)
if(a instanceof A.ai)return a.bo(!0)
s=$.kM()
for(r=0;r<1;++r){q=s[r].cU(a)
if(q!=null)return q}return"Instance of '"+A.dw(a)+"'"},
lv(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
S(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.aR(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.a0(a,0,1114111,null,null))},
bA(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
j5(a){var s=A.bA(a).getFullYear()+0
return s},
j4(a){var s=A.bA(a).getMonth()+1
return s},
j3(a){var s=A.bA(a).getDate()+0
return s},
lq(a){var s=A.bA(a).getHours()+0
return s},
ls(a){var s=A.bA(a).getMinutes()+0
return s},
lt(a){var s=A.bA(a).getSeconds()+0
return s},
lr(a){var s=A.bA(a).getMilliseconds()+0
return s},
lp(a){var s=a.$thrownJsError
if(s==null)return null
return A.b5(s)},
j8(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.U(a,s)
a.$thrownJsError=s
s.stack=b.m(0)}},
no(a){throw A.e(A.k1(a))},
d(a,b){if(a==null)J.ae(a)
throw A.e(A.dX(a,b))},
dX(a,b){var s,r="index"
if(!A.fB(b))return new A.aq(!0,b,r,null)
s=J.ae(a)
if(b<0||b>=s)return A.d8(b,s,a,null,r)
return A.i2(b,r)},
ng(a,b,c){if(a>c)return A.a0(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a0(b,a,c,"end",null)
return new A.aq(!0,b,"end",null)},
k1(a){return new A.aq(!0,a,null,null)},
e(a){return A.U(a,new Error())},
U(a,b){var s
if(a==null)a=new A.aG()
b.dartException=a
s=A.nL
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
nL(){return J.aO(this.dartException)},
a4(a,b){throw A.U(a,b==null?new Error():b)},
ad(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.a4(A.mr(a,b,c),s)},
mr(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.co("'"+s+"': Cannot "+o+" "+l+k+n)},
I(a){throw A.e(A.V(a))},
aH(a){var s,r,q,p,o,n
a=A.bt(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.eG(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
eH(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
jd(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hX(a,b){var s=b==null,r=s?null:b.method
return new A.de(a,r,s?null:b.receiver)},
aN(a){var s
if(a==null)return new A.eD(a)
if(a instanceof A.bX){s=a.a
return A.b6(a,s==null?A.aZ(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.b6(a,a.dartException)
return A.n6(a)},
b6(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
n6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.aR(r,16)&8191)===10)switch(q){case 438:return A.b6(a,A.hX(A.n(s)+" (Error "+q+")",null))
case 445:case 5007:A.n(s)
return A.b6(a,new A.cd())}}if(a instanceof TypeError){p=$.kn()
o=$.ko()
n=$.kp()
m=$.kq()
l=$.kt()
k=$.ku()
j=$.ks()
$.kr()
i=$.kw()
h=$.kv()
g=p.Z(s)
if(g!=null)return A.b6(a,A.hX(A.k(s),g))
else{g=o.Z(s)
if(g!=null){g.method="call"
return A.b6(a,A.hX(A.k(s),g))}else if(n.Z(s)!=null||m.Z(s)!=null||l.Z(s)!=null||k.Z(s)!=null||j.Z(s)!=null||m.Z(s)!=null||i.Z(s)!=null||h.Z(s)!=null){A.k(s)
return A.b6(a,new A.cd())}}return A.b6(a,new A.dC(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cm()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b6(a,new A.aq(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cm()
return a},
b5(a){var s
if(a instanceof A.bX)return a.b
if(a==null)return new A.cD(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cD(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
ix(a){if(a==null)return J.aA(a)
if(typeof a=="object")return A.ce(a)
return J.aA(a)},
nc(a){if(typeof a=="number")return B.n.gD(a)
if(a instanceof A.dV)return A.ce(a)
if(a instanceof A.ai)return a.gD(a)
return A.ix(a)},
k8(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.q(0,a[s],a[r])}return b},
nj(a,b){var s,r=a.length
for(s=0;s<r;++s)b.n(0,a[s])
return b},
mC(a,b,c,d,e,f){t.Z.a(a)
switch(A.C(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.eT("Unsupported number of arguments for wrapped closure"))},
bM(a,b){var s=a.$identity
if(!!s)return s
s=A.nd(a,b)
a.$identity=s
return s},
nd(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.mC)},
l3(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dz().constructor.prototype):Object.create(new A.bu(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.iR(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.l_(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.iR(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
l_(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.kY)}throw A.e("Error in functionType of tearoff")},
l0(a,b,c,d){var s=A.iO
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
iR(a,b,c,d){if(c)return A.l2(a,b,d)
return A.l0(b.length,d,a,b)},
l1(a,b,c,d){var s=A.iO,r=A.kZ
switch(b?-1:a){case 0:throw A.e(new A.dx("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
l2(a,b,c){var s,r
if($.iM==null)$.iM=A.iL("interceptor")
if($.iN==null)$.iN=A.iL("receiver")
s=b.length
r=A.l1(s,c,a,b)
return r},
io(a){return A.l3(a)},
kY(a,b){return A.cI(v.typeUniverse,A.ap(a.a),b)},
iO(a){return a.a},
kZ(a){return a.b},
iL(a){var s,r,q,p=new A.bu("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aB("Field name "+a+" not found.",null))},
fV(a){return v.getIsolateTag(a)},
nw(a){var s,r,q,p,o,n=A.k($.ka.$1(a)),m=$.fQ[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.h_[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.cM($.k0.$2(a,n))
if(q!=null){m=$.fQ[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.h_[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.h9(s)
$.fQ[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.h_[n]=s
return s}if(p==="-"){o=A.h9(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.kd(a,s)
if(p==="*")throw A.e(A.je(n))
if(v.leafTags[n]===true){o=A.h9(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.kd(a,s)},
kd(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.iw(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
h9(a){return J.iw(a,!1,null,!!a.$iag)},
ny(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.h9(s)
else return J.iw(s,c,null,null)},
nq(){if(!0===$.is)return
$.is=!0
A.nr()},
nr(){var s,r,q,p,o,n,m,l
$.fQ=Object.create(null)
$.h_=Object.create(null)
A.np()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.kf.$1(o)
if(n!=null){m=A.ny(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
np(){var s,r,q,p,o,n,m=B.I()
m=A.bK(B.J,A.bK(B.K,A.bK(B.t,A.bK(B.t,A.bK(B.L,A.bK(B.M,A.bK(B.N(B.u),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.ka=new A.fX(p)
$.k0=new A.fY(o)
$.kf=new A.fZ(n)},
bK(a,b){return a(b)||b},
nf(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iW(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.W("Illegal RegExp pattern ("+String(o)+")",a,null))},
nF(a,b,c){var s=a.indexOf(b,c)
return s>=0},
ip(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
nI(a,b,c,d){var s=b.bb(a,d)
if(s==null)return a
return A.iA(a,s.b.index,s.ga1(),c)},
bt(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
t(a,b,c){var s
if(typeof b=="string")return A.nH(a,b,c)
if(b instanceof A.aS){s=b.gbe()
s.lastIndex=0
return a.replace(s,A.ip(c))}return A.nG(a,b,c)},
nG(a,b,c){var s,r,q,p
for(s=J.iG(b,a),s=s.gt(s),r=0,q="";s.i();){p=s.gl()
q=q+a.substring(r,p.gah())+c
r=p.ga1()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
nH(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.bt(b),"g"),A.ip(c))},
mQ(a){var s=a.j(0,0)
s.toString
return s},
k_(a){return a},
bO(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.mO()
for(s=b.a0(0,a),s=new A.aI(s.a,s.b,s.c),r=t.F,q=0,p="";s.i();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.n(A.k_(B.a.p(a,q,m)))+A.n(c.$1(o))
q=m+n[0].length}s=p+A.n(A.k_(B.a.V(a,q)))
return s.charCodeAt(0)==0?s:s},
iz(a,b,c,d){var s,r,q,p
if(typeof b=="string"){s=a.indexOf(b,d)
if(s<0)return a
return A.iA(a,s,s+b.length,c)}if(b instanceof A.aS)return d===0?a.replace(b.b,A.ip(c)):A.nI(a,b,c,d)
r=J.kS(b,a,d)
q=r.gt(r)
if(!q.i())return a
p=q.gl()
return B.a.a3(a,p.gah(),p.ga1(),c)},
iA(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
i:function i(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.b=b},
bF:function bF(a,b){this.a=a
this.b=b},
cB:function cB(a,b){this.a=a
this.b=b},
r:function r(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(){},
a7:function a7(a,b,c){this.a=a
this.b=b
this.$ti=c},
cu:function cu(a,b){this.a=a
this.$ti=b},
bn:function bn(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ar:function ar(a,b){this.a=a
this.$ti=b},
bT:function bT(){},
bU:function bU(a,b,c){this.a=a
this.b=b
this.$ti=c},
cj:function cj(){},
eG:function eG(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cd:function cd(){},
de:function de(a,b,c){this.a=a
this.b=b
this.c=c},
dC:function dC(a){this.a=a},
eD:function eD(a){this.a=a},
bX:function bX(a,b){this.a=a
this.b=b},
cD:function cD(a){this.a=a
this.b=null},
aP:function aP(){},
d0:function d0(){},
d1:function d1(){},
dA:function dA(){},
dz:function dz(){},
bu:function bu(a,b){this.a=a
this.b=b},
dx:function dx(a){this.a=a},
aE:function aE(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ef:function ef(a){this.a=a},
ei:function ei(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
Z:function Z(a,b){this.a=a
this.$ti=b},
bg:function bg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bh:function bh(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aF:function aF(a,b){this.a=a
this.$ti=b},
bf:function bf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c2:function c2(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fX:function fX(a){this.a=a},
fY:function fY(a){this.a=a},
fZ:function fZ(a){this.a=a},
ai:function ai(){},
aL:function aL(){},
bE:function bE(){},
aS:function aS(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cv:function cv(a){this.b=a},
dG:function dG(a,b,c){this.a=a
this.b=b
this.c=c},
aI:function aI(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cn:function cn(a,b){this.a=a
this.c=b},
dS:function dS(a,b,c){this.a=a
this.b=b
this.c=c},
dT:function dT(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
ms(a){return a},
aM(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.dX(b,a))},
mn(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.ng(a,b,c))
if(b==null)return c
return b},
bz:function bz(){},
c8:function c8(){},
dk:function dk(){},
a3:function a3(){},
c6:function c6(){},
c7:function c7(){},
dl:function dl(){},
dm:function dm(){},
dn:function dn(){},
dp:function dp(){},
dq:function dq(){},
dr:function dr(){},
ds:function ds(){},
c9:function c9(){},
ca:function ca(){},
cw:function cw(){},
cx:function cx(){},
cy:function cy(){},
cz:function cz(){},
i3(a,b){var s=b.c
return s==null?b.c=A.cG(a,"aa",[b.x]):s},
j9(a){var s=a.w
if(s===6||s===7)return A.j9(a.x)
return s===11||s===12},
lx(a){return a.as},
al(a){return A.ff(v.typeUniverse,a,!1)},
bp(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bp(a1,s,a3,a4)
if(r===s)return a2
return A.jq(a1,r,!0)
case 7:s=a2.x
r=A.bp(a1,s,a3,a4)
if(r===s)return a2
return A.jp(a1,r,!0)
case 8:q=a2.y
p=A.bJ(a1,q,a3,a4)
if(p===q)return a2
return A.cG(a1,a2.x,p)
case 9:o=a2.x
n=A.bp(a1,o,a3,a4)
m=a2.y
l=A.bJ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.ia(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bJ(a1,j,a3,a4)
if(i===j)return a2
return A.jr(a1,k,i)
case 11:h=a2.x
g=A.bp(a1,h,a3,a4)
f=a2.y
e=A.n3(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.jo(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bJ(a1,d,a3,a4)
o=a2.x
n=A.bp(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.ib(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.cX("Attempted to substitute unexpected RTI kind "+a0))}},
bJ(a,b,c,d){var s,r,q,p,o=b.length,n=A.fo(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bp(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
n4(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fo(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bp(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
n3(a,b,c,d){var s,r=b.a,q=A.bJ(a,r,c,d),p=b.b,o=A.bJ(a,p,c,d),n=b.c,m=A.n4(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dM()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
k3(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.nn(s)
return a.$S()}return null},
ns(a,b){var s
if(A.j9(b))if(a instanceof A.aP){s=A.k3(a)
if(s!=null)return s}return A.ap(a)},
ap(a){if(a instanceof A.p)return A.l(a)
if(Array.isArray(a))return A.w(a)
return A.ie(J.br(a))},
w(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
l(a){var s=a.$ti
return s!=null?s:A.ie(a)},
ie(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.mz(a,s)},
mz(a,b){var s=a instanceof A.aP?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.m5(v.typeUniverse,s.name)
b.$ccache=r
return r},
nn(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.ff(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
nm(a){return A.bq(A.l(a))},
im(a){var s
if(a instanceof A.ai)return A.nh(a.$r,a.aJ())
s=a instanceof A.aP?A.k3(a):null
if(s!=null)return s
if(t.dm.b(a))return J.kU(a).a
if(Array.isArray(a))return A.w(a)
return A.ap(a)},
bq(a){var s=a.r
return s==null?a.r=new A.dV(a):s},
nh(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.d(q,0)
s=A.cI(v.typeUniverse,A.im(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.d(q,r)
s=A.jt(v.typeUniverse,s,A.im(q[r]))}return A.cI(v.typeUniverse,s,a)},
ax(a){return A.bq(A.ff(v.typeUniverse,a,!1))},
my(a){var s=this
s.b=A.n1(s)
return s.b(a)},
n1(a){var s,r,q,p,o
if(a===t.K)return A.mI
if(A.bs(a))return A.mM
s=a.w
if(s===6)return A.mw
if(s===1)return A.jT
if(s===7)return A.mD
r=A.n0(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bs)){a.f="$i"+q
if(q==="j")return A.mG
if(a===t.m)return A.mF
return A.mL}}else if(s===10){p=A.nf(a.x,a.y)
o=p==null?A.jT:p
return o==null?A.aZ(o):o}return A.mu},
n0(a){if(a.w===8){if(a===t.S)return A.fB
if(a===t.i||a===t.r)return A.mH
if(a===t.N)return A.mK
if(a===t.y)return A.ig}return null},
mx(a){var s=this,r=A.mt
if(A.bs(s))r=A.mj
else if(s===t.K)r=A.aZ
else if(A.bN(s)){r=A.mv
if(s===t.h6)r=A.mh
else if(s===t.dk)r=A.cM
else if(s===t.fQ)r=A.mf
else if(s===t.cg)r=A.jM
else if(s===t.B)r=A.mg
else if(s===t.an)r=A.mi}else if(s===t.S)r=A.C
else if(s===t.N)r=A.k
else if(s===t.y)r=A.me
else if(s===t.r)r=A.jL
else if(s===t.i)r=A.jK
else if(s===t.m)r=A.fp
s.a=r
return s.a(a)},
mu(a){var s=this
if(a==null)return A.bN(s)
return A.nv(v.typeUniverse,A.ns(a,s),s)},
mw(a){if(a==null)return!0
return this.x.b(a)},
mL(a){var s,r=this
if(a==null)return A.bN(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.br(a)[s]},
mG(a){var s,r=this
if(a==null)return A.bN(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.br(a)[s]},
mF(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
jS(a){if(typeof a=="object"){if(a instanceof A.p)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
mt(a){var s=this
if(a==null){if(A.bN(s))return a}else if(s.b(a))return a
throw A.U(A.jO(a,s),new Error())},
mv(a){var s=this
if(a==null||s.b(a))return a
throw A.U(A.jO(a,s),new Error())},
jO(a,b){return new A.cE("TypeError: "+A.ji(a,A.aj(b,null)))},
ji(a,b){return A.d6(a)+": type '"+A.aj(A.im(a),null)+"' is not a subtype of type '"+b+"'"},
ao(a,b){return new A.cE("TypeError: "+A.ji(a,b))},
mD(a){var s=this
return s.x.b(a)||A.i3(v.typeUniverse,s).b(a)},
mI(a){return a!=null},
aZ(a){if(a!=null)return a
throw A.U(A.ao(a,"Object"),new Error())},
mM(a){return!0},
mj(a){return a},
jT(a){return!1},
ig(a){return!0===a||!1===a},
me(a){if(!0===a)return!0
if(!1===a)return!1
throw A.U(A.ao(a,"bool"),new Error())},
mf(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.U(A.ao(a,"bool?"),new Error())},
jK(a){if(typeof a=="number")return a
throw A.U(A.ao(a,"double"),new Error())},
mg(a){if(typeof a=="number")return a
if(a==null)return a
throw A.U(A.ao(a,"double?"),new Error())},
fB(a){return typeof a=="number"&&Math.floor(a)===a},
C(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.U(A.ao(a,"int"),new Error())},
mh(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.U(A.ao(a,"int?"),new Error())},
mH(a){return typeof a=="number"},
jL(a){if(typeof a=="number")return a
throw A.U(A.ao(a,"num"),new Error())},
jM(a){if(typeof a=="number")return a
if(a==null)return a
throw A.U(A.ao(a,"num?"),new Error())},
mK(a){return typeof a=="string"},
k(a){if(typeof a=="string")return a
throw A.U(A.ao(a,"String"),new Error())},
cM(a){if(typeof a=="string")return a
if(a==null)return a
throw A.U(A.ao(a,"String?"),new Error())},
fp(a){if(A.jS(a))return a
throw A.U(A.ao(a,"JSObject"),new Error())},
mi(a){if(a==null)return a
if(A.jS(a))return a
throw A.U(A.ao(a,"JSObject?"),new Error())},
jX(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aj(a[q],b)
return s},
mU(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.jX(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aj(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
jP(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.n(a4,"T"+(r+q))
for(p=t.V,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.d(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aj(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aj(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aj(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aj(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aj(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aj(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aj(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aj(a.x,b)+">"
if(l===8){p=A.n5(a.x)
o=a.y
return o.length>0?p+("<"+A.jX(o,b)+">"):p}if(l===10)return A.mU(a,b)
if(l===11)return A.jP(a,b,null)
if(l===12)return A.jP(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.d(b,n)
return b[n]}return"?"},
n5(a){var s=A.kk(a)
if(s!=null)return s
return"minified:"+a},
m6(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
m5(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.ff(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cH(a,5,"#")
q=A.fo(s)
for(p=0;p<s;++p)q[p]=r
o=A.cG(a,b,q)
n[b]=o
return o}else return m},
m4(a,b){return A.jI(a.tR,b)},
m3(a,b){return A.jI(a.eT,b)},
ff(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.js(a,null,b,!1)
r.set(b,s)
return s},
cI(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.js(a,b,c,!0)
q.set(c,r)
return r},
jt(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.ia(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
js(a,b,c,d){return A.lW(A.lQ(a,b,c,d))},
aY(a,b){b.a=A.mx
b.b=A.my
return b},
cH(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.at(null,null)
s.w=b
s.as=c
r=A.aY(a,s)
a.eC.set(c,r)
return r},
jq(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.m1(a,b,r,c)
a.eC.set(r,s)
return s},
m1(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bs(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.bN(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.at(null,null)
q.w=6
q.x=b
q.as=c
return A.aY(a,q)},
jp(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.m_(a,b,r,c)
a.eC.set(r,s)
return s},
m_(a,b,c,d){var s,r
if(d){s=b.w
if(A.bs(b)||b===t.K)return b
else if(s===1)return A.cG(a,"aa",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.at(null,null)
r.w=7
r.x=b
r.as=c
return A.aY(a,r)},
m2(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.at(null,null)
s.w=13
s.x=b
s.as=q
r=A.aY(a,s)
a.eC.set(q,r)
return r},
cF(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
lZ(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cG(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cF(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.at(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aY(a,r)
a.eC.set(p,q)
return q},
ia(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cF(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.at(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aY(a,o)
a.eC.set(q,n)
return n},
jr(a,b,c){var s,r,q="+"+(b+"("+A.cF(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.at(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aY(a,s)
a.eC.set(q,r)
return r},
jo(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cF(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cF(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.lZ(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.at(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aY(a,p)
a.eC.set(r,o)
return o},
ib(a,b,c,d){var s,r=b.as+("<"+A.cF(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.m0(a,b,c,r,d)
a.eC.set(r,s)
return s},
m0(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fo(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bp(a,b,r,0)
m=A.bJ(a,c,r,0)
return A.ib(a,n,m,c!==m)}}l=new A.at(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aY(a,l)},
lQ(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
lW(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.lS(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.jk(a,r,l,k,!1)
else if(q===46)r=A.jk(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bo(a.u,a.e,k.pop()))
break
case 94:k.push(A.m2(a.u,k.pop()))
break
case 35:k.push(A.cH(a.u,5,"#"))
break
case 64:k.push(A.cH(a.u,2,"@"))
break
case 126:k.push(A.cH(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.lU(a,k)
break
case 38:A.lT(a,k)
break
case 63:p=a.u
k.push(A.jq(p,A.bo(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.jp(p,A.bo(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.lR(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.jl(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.lX(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.bo(a.u,a.e,m)},
lS(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
jk(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.m6(s,o.x)[p]
if(n==null)A.a4('No "'+p+'" in "'+A.lx(o)+'"')
d.push(A.cI(s,o,n))}else d.push(p)
return m},
lU(a,b){var s,r=a.u,q=A.jj(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cG(r,p,q))
else{s=A.bo(r,a.e,p)
switch(s.w){case 11:b.push(A.ib(r,s,q,a.n))
break
default:b.push(A.ia(r,s,q))
break}}},
lR(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.jj(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bo(p,a.e,o)
q=new A.dM()
q.a=s
q.b=n
q.c=m
b.push(A.jo(p,r,q))
return
case-4:b.push(A.jr(p,b.pop(),s))
return
default:throw A.e(A.cX("Unexpected state under `()`: "+A.n(o)))}},
lT(a,b){var s=b.pop()
if(0===s){b.push(A.cH(a.u,1,"0&"))
return}if(1===s){b.push(A.cH(a.u,4,"1&"))
return}throw A.e(A.cX("Unexpected extended operation "+A.n(s)))},
jj(a,b){var s=b.splice(a.p)
A.jl(a.u,a.e,s)
a.p=b.pop()
return s},
bo(a,b,c){if(typeof c=="string")return A.cG(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.lV(a,b,c)}else return c},
jl(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bo(a,b,c[s])},
lX(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bo(a,b,c[s])},
lV(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.cX("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.cX("Bad index "+c+" for "+b.m(0)))},
nv(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.T(a,b,null,c,null)
r.set(c,s)}return s},
T(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bs(d))return!0
s=b.w
if(s===4)return!0
if(A.bs(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.T(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.T(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.T(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.T(a,b.x,c,d,e))return!1
return A.T(a,A.i3(a,b),c,d,e)}if(s===6)return A.T(a,p,c,d,e)&&A.T(a,b.x,c,d,e)
if(q===7){if(A.T(a,b,c,d.x,e))return!0
return A.T(a,b,c,A.i3(a,d),e)}if(q===6)return A.T(a,b,c,p,e)||A.T(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.O)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.T(a,j,c,i,e)||!A.T(a,i,e,j,c))return!1}return A.jR(a,b.x,c,d.x,e)}if(q===11){if(b===t.O)return!0
if(p)return!1
return A.jR(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.mE(a,b,c,d,e)}if(o&&q===10)return A.mJ(a,b,c,d,e)
return!1},
jR(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.T(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.T(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.T(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.T(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.T(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
mE(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cI(a,b,r[o])
return A.jJ(a,p,null,c,d.y,e)}return A.jJ(a,b.y,null,c,d.y,e)},
jJ(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.T(a,b[s],d,e[s],f))return!1
return!0},
mJ(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.T(a,r[s],c,q[s],e))return!1
return!0},
bN(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.bs(a))if(s!==6)r=s===7&&A.bN(a.x)
return r},
bs(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.V},
jI(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fo(a){return a>0?new Array(a):v.typeUniverse.sEA},
at:function at(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dM:function dM(){this.c=this.b=this.a=null},
dV:function dV(a){this.a=a},
dL:function dL(){},
cE:function cE(a){this.a=a},
lI(){var s,r,q
if(self.scheduleImmediate!=null)return A.n8()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.bM(new A.eP(s),1)).observe(r,{childList:true})
return new A.eO(s,r,q)}else if(self.setImmediate!=null)return A.n9()
return A.na()},
lJ(a){self.scheduleImmediate(A.bM(new A.eQ(t.M.a(a)),0))},
lK(a){self.setImmediate(A.bM(new A.eR(t.M.a(a)),0))},
lL(a){A.jc(B.Q,t.M.a(a))},
jc(a,b){return A.lY(a.a/1000|0,b)},
lY(a,b){var s=new A.fd()
s.bV(a,b)
return s},
b2(a){return new A.dH(new A.Q($.G,a.h("Q<0>")),a.h("dH<0>"))},
b1(a,b){a.$2(0,null)
b.b=!0
return b.a},
ac(a,b){A.mk(a,b)},
b0(a,b){b.aT(a)},
b_(a,b){b.aU(A.aN(a),A.b5(a))},
mk(a,b){var s,r,q=new A.fq(b),p=new A.fr(b)
if(a instanceof A.Q)a.bn(q,p,t.z)
else{s=t.z
if(a instanceof A.Q)a.a7(q,p,s)
else{r=new A.Q($.G,t._)
r.a=8
r.c=a
r.bn(q,p,s)}}},
b3(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.G
return r.bh(r,t.as.a(new A.fP(s)),t.H,t.S,t.z)},
jn(a,b,c){return 0},
cY(a){var s
if(t.C.b(a)){s=a.ga8()
if(s!=null)return s}return B.o},
lb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h={},g=null,f=!1,e=new A.Q($.G,b.h("Q<j<0>>"))
h.a=null
h.b=0
h.c=h.d=null
s=new A.ec(h,g,f,e)
try{for(n=a.length,m=t.b,l=0,k=0;l<a.length;a.length===n||(0,A.I)(a),++l){r=a[l]
q=k
r.a7(new A.eb(h,q,e,b,g,f),s,m)
k=++h.b}if(k===0){n=e
n.a9(A.f([],b.h("v<0>")))
return n}h.a=A.di(k,null,!1,b.h("0?"))}catch(j){p=A.aN(j)
o=A.b5(j)
if(h.b===0||f){n=e
m=p
k=o
i=A.jQ(m,k)
m=new A.Y(m,k==null?A.cY(m):k)
n.aj(m)
return n}else{h.d=p
h.c=o}}return e},
jQ(a,b){var s=$.G
if(s===B.i)return null
s.c7(s,a,b)
return null},
mA(a,b){if($.G!==B.i)A.jQ(a,b)
if(b==null)if(t.C.b(a)){b=a.ga8()
if(b==null){A.j8(a,B.o)
b=B.o}}else b=B.o
else if(t.C.b(a))A.j8(a,b)
return new A.Y(a,b)},
i8(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.jb()
b.aj(new A.Y(new A.aq(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.d.a(b.c)
b.a=b.a&1|4
b.c=m
m.bg(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.am()
b.ak(n.a)
A.bD(b,p)
return}b.a^=2
o=b.b
o.ab(o,new A.eX(n,b))},
bD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.d;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aK(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bD(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.G
if(h!==i)$.G=i
else h=null
d=d.c
if((d&15)===8)new A.f0(q,e,n).$0()
else if(o){if((d&1)!==0)new A.f_(q,j).$0()}else if((d&2)!==0)new A.eZ(e,q).$0()
if(h!=null)$.G=h
d=q.c
if(d instanceof A.Q){p=q.a.$ti
p=p.h("aa<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.an(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.i8(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.an(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
mV(a,b){var s=t.Y
if(s.b(a))return b.bh(b,s.a(a),t.z,t.K,t.l)
s=t.x
if(s.b(a))return b.bj(b,s.a(a),t.z,t.K)
throw A.e(A.iJ(a,"onError",u.c))},
mR(){var s,r
for(s=$.bI;s!=null;s=$.bI){$.cQ=null
r=s.b
$.bI=r
if(r==null)$.cP=null
s.a.$0()}},
n2(){$.ih=!0
try{A.mR()}finally{$.cQ=null
$.ih=!1
if($.bI!=null)$.iB().$1(A.k2())}},
jZ(a){var s=new A.dI(a),r=$.cP
if(r==null){$.bI=$.cP=s
if(!$.ih)$.iB().$1(A.k2())}else $.cP=r.b=s},
n_(a){var s,r,q,p=$.bI
if(p==null){A.jZ(a)
$.cQ=$.cP
return}s=new A.dI(a)
r=$.cQ
if(r==null){s.b=p
$.bI=$.cQ=s}else{q=r.b
s.b=q
$.cQ=r.b=s
if(q==null)$.cP=s}},
nT(a,b){A.b4(a,"stream",t.K)
return new A.dR(b.h("dR<0>"))},
lB(a,b){var s=$.G
if(s===B.i)return s.ba(s,a,t.M.a(b))
return s.ba(s,a,t.M.a(s.cp(b)))},
mW(a,b){A.n_(new A.fJ(a,b))},
mX(a,b){if(B.i!==a)b=a.bp(b,t.H)
A.jZ(b)},
eP:function eP(a){this.a=a},
eO:function eO(a,b,c){this.a=a
this.b=b
this.c=c},
eQ:function eQ(a){this.a=a},
eR:function eR(a){this.a=a},
fd:function fd(){this.b=null},
fe:function fe(a,b){this.a=a
this.b=b},
dH:function dH(a,b){this.a=a
this.b=!1
this.$ti=b},
fq:function fq(a){this.a=a},
fr:function fr(a){this.a=a},
fP:function fP(a){this.a=a},
av:function av(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bG:function bG(a,b){this.a=a
this.$ti=b},
Y:function Y(a,b){this.a=a
this.b=b},
ec:function ec(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eb:function eb(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eF:function eF(a,b){this.a=a
this.b=b},
dJ:function dJ(){},
cq:function cq(a,b){this.a=a
this.$ti=b},
bm:function bm(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
Q:function Q(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
eU:function eU(a,b){this.a=a
this.b=b},
eY:function eY(a,b){this.a=a
this.b=b},
eX:function eX(a,b){this.a=a
this.b=b},
eW:function eW(a,b){this.a=a
this.b=b},
eV:function eV(a,b){this.a=a
this.b=b},
f0:function f0(a,b,c){this.a=a
this.b=b
this.c=c},
f1:function f1(a,b){this.a=a
this.b=b},
f2:function f2(a){this.a=a},
f_:function f_(a,b){this.a=a
this.b=b},
eZ:function eZ(a,b){this.a=a
this.b=b},
f3:function f3(a,b){this.a=a
this.b=b},
f4:function f4(a,b,c){this.a=a
this.b=b
this.c=c},
f5:function f5(a,b){this.a=a
this.b=b},
dI:function dI(a){this.a=a
this.b=null},
dR:function dR(a){this.$ti=a},
eL:function eL(){},
eN:function eN(a,b,c){this.a=a
this.b=b
this.c=c},
eM:function eM(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
F(a,b,c){return b.h("@<0>").A(c).h("hY<1,2>").a(A.k8(a,new A.aE(b.h("@<0>").A(c).h("aE<1,2>"))))},
ab(a,b){return new A.aE(a.h("@<0>").A(b).h("aE<1,2>"))},
j_(a){return new A.aK(a.h("aK<0>"))},
ej(a){return new A.aK(a.h("aK<0>"))},
j0(a,b){return b.h("iZ<0>").a(A.nj(a,new A.aK(b.h("aK<0>"))))},
i9(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
lP(a,b,c){var s=new A.au(a,b,c.h("au<0>"))
s.c=a.e
return s},
ed(a,b){var s=J.D(a)
if(s.i())return s.gl()
return null},
lg(a,b){var s,r,q=new A.aI(a.a,a.b,a.c)
if(!q.i())return null
s=t.F
do{r=q.d
if(r==null)r=s.a(r)}while(q.i())
return r},
lf(a,b,c){var s
A.az(b,"index")
s=J.X(a)
if(b>=s.gk(a))return null
return s.C(a,b)},
hZ(a){var s,r
if(A.iu(a))return"{...}"
s=new A.a1("")
try{r={}
B.b.n($.ak,a)
s.a+="{"
r.a=!0
a.N(0,new A.el(r,s))
s.a+="}"}finally{if(0>=$.ak.length)return A.d($.ak,-1)
$.ak.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
aK:function aK(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dP:function dP(a){this.a=a
this.b=null},
au:function au(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
u:function u(){},
L:function L(){},
ek:function ek(a){this.a=a},
el:function el(a,b){this.a=a
this.b=b},
aV:function aV(){},
cC:function cC(){},
mT(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aN(r)
q=A.W(String(s),null,null)
throw A.e(q)}q=A.fA(p)
return q},
fA(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dN(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.fA(a[s])
return a},
iK(a,b,c,d,e,f){if(B.c.az(f,4)!==0)throw A.e(A.W("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.e(A.W("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.e(A.W("Invalid base64 padding, more than two '=' characters",a,b))},
iX(a,b,c){return new A.c3(a,b)},
mq(a){return a.cR()},
lN(a,b){return new A.f7(a,[],A.ne())},
lO(a,b,c){var s,r=new A.a1(""),q=A.lN(r,b)
q.aw(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dN:function dN(a,b){this.a=a
this.b=b
this.c=null},
dO:function dO(a){this.a=a},
cZ:function cZ(){},
e4:function e4(){},
ba:function ba(){},
d3:function d3(){},
d5:function d5(){},
c3:function c3(a,b){this.a=a
this.b=b},
dg:function dg(a,b){this.a=a
this.b=b},
df:function df(){},
eh:function eh(a){this.b=a},
eg:function eg(a){this.a=a},
f8:function f8(){},
f9:function f9(a,b){this.a=a
this.b=b},
f7:function f7(a,b,c){this.c=a
this.a=b
this.b=c},
dF:function dF(){},
eK:function eK(){},
fn:function fn(a){this.b=0
this.c=a},
it(a){var s=A.j6(a,null)
if(s!=null)return s
throw A.e(A.W(a,null,null))},
k6(a){var s=A.lu(a)
if(s!=null)return s
throw A.e(A.W("Invalid double",a,null))},
l6(a,b){a=A.U(a,new Error())
if(a==null)a=A.aZ(a)
a.stack=b.m(0)
throw a},
di(a,b,c,d){var s,r=c?J.iU(a,d):J.iT(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
ln(a,b,c){var s,r,q=A.f([],c.h("v<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r)B.b.n(q,c.a(a[r]))
q.$flags=1
return q},
P(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.h("v<0>"))
s=A.f([],b.h("v<0>"))
for(r=J.D(a);r.i();)B.b.n(s,r.gl())
return s},
lz(a){var s
A.az(0,"start")
s=A.lA(a,0,null)
return s},
lA(a,b,c){var s=a.length
if(b>=s)return""
return A.lv(a,b,s)},
h(a,b,c,d){return new A.aS(a,A.iW(a,d,b,!1,c,""))},
lw(a){return A.bt(A.k(a))},
i4(a,b,c){var s=J.D(b)
if(!s.i())return a
if(c.length===0){do a+=A.n(s.gl())
while(s.i())}else{a+=A.n(s.gl())
while(s.i())a=a+c+A.n(s.gl())}return a},
fm(a,b,c,d){var s,r,q,p,o,n="0123456789ABCDEF"
if(c===B.m){s=$.kB()
s=s.b.test(b)}else s=!1
if(s)return b
r=B.P.cq(b)
for(s=r.length,q=0,p="";q<s;++q){o=r[q]
if(o<128&&(u.v.charCodeAt(o)&a)!==0)p+=A.S(o)
else p=d&&o===32?p+"+":p+"%"+n[o>>>4&15]+n[o&15]}return p.charCodeAt(0)==0?p:p},
ma(a){var s,r,q
if(!$.kC())return A.mb(a)
s=new URLSearchParams()
a.N(0,new A.fl(s))
r=s.toString()
q=r.length
if(q>0&&r[q-1]==="=")r=B.a.p(r,0,q-1)
return r.replace(/=&|\*|%7E/g,b=>b==="=&"?"&":b==="*"?"%2A":"~")},
jb(){return A.b5(new Error())},
l5(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
iS(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
d4(a){if(a>=10)return""+a
return"0"+a},
d6(a){if(typeof a=="number"||A.ig(a)||a==null)return J.aO(a)
if(typeof a=="string")return JSON.stringify(a)
return A.j7(a)},
l7(a,b){A.b4(a,"error",t.K)
A.b4(b,"stackTrace",t.l)
A.l6(a,b)},
cX(a){return new A.cW(a)},
aB(a,b){return new A.aq(!1,null,b,a)},
iJ(a,b,c){return new A.aq(!0,a,b,c)},
kX(a,b,c){return a},
i2(a,b){return new A.cf(null,null,!0,a,b,"Value not in range")},
a0(a,b,c,d,e){return new A.cf(b,c,!0,a,d,"Invalid value")},
cg(a,b,c){if(0>a||a>c)throw A.e(A.a0(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.a0(b,a,c,"end",null))
return b}return c},
az(a,b){if(a<0)throw A.e(A.a0(a,0,null,b,null))
return a},
d8(a,b,c,d,e){return new A.d7(b,!0,a,e,"Index out of range")},
bC(a){return new A.co(a)},
je(a){return new A.dB(a)},
dy(a){return new A.bB(a)},
V(a){return new A.d2(a)},
W(a,b,c){return new A.aD(a,b,c)},
lh(a,b){if(a<=0)return new A.bd(b.h("bd<0>"))
if(!b.h("0(b)").b(A.k5()))throw A.e(A.aB("Generator must be supplied or element type must allow integers","generator"))
return new A.ct(a,A.k5(),b.h("ct<0>"))},
li(a,b,c){var s,r
if(A.iu(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.b.n($.ak,a)
try{A.mN(a,s)}finally{if(0>=$.ak.length)return A.d($.ak,-1)
$.ak.pop()}r=A.i4(b,t.R.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hV(a,b,c){var s,r
if(A.iu(a))return b+"..."+c
s=new A.a1(b)
B.b.n($.ak,a)
try{r=s
r.a=A.i4(r.a,a,", ")}finally{if(0>=$.ak.length)return A.d($.ak,-1)
$.ak.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lM(a){return A.C(a)},
mN(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.i())return
s=A.n(l.gl())
B.b.n(b,s)
k+=s.length+2;++j}if(!l.i()){if(j<=5)return
if(0>=b.length)return A.d(b,-1)
r=b.pop()
if(0>=b.length)return A.d(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.i()){if(j<=4){B.b.n(b,A.n(p))
return}r=A.n(p)
if(0>=b.length)return A.d(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.i();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.d(b,-1)
k-=b.pop().length+2;--j}B.b.n(b,"...")
return}}q=A.n(p)
r=A.n(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.d(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.n(b,m)
B.b.n(b,q)
B.b.n(b,r)},
i1(a,b,c,d){var s
if(B.l===c){s=B.c.gD(a)
b=J.aA(b)
return A.i5(A.aW(A.aW($.hQ(),s),b))}if(B.l===d){s=B.c.gD(a)
b=J.aA(b)
c=J.aA(c)
return A.i5(A.aW(A.aW(A.aW($.hQ(),s),b),c))}s=B.c.gD(a)
b=J.aA(b)
c=J.aA(c)
d=J.aA(d)
d=A.i5(A.aW(A.aW(A.aW(A.aW($.hQ(),s),b),c),d))
return d},
lH(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.length
if(a4>=5){if(4>=a4)return A.d(a5,4)
s=((a5.charCodeAt(4)^58)*3|a5.charCodeAt(0)^100|a5.charCodeAt(1)^97|a5.charCodeAt(2)^116|a5.charCodeAt(3)^97)>>>0
if(s===0)return A.jf(a4<a4?B.a.p(a5,0,a4):a5,5,a3).gbL()
else if(s===32)return A.jf(B.a.p(a5,5,a4),0,a3).gbL()}r=A.di(8,0,!1,t.S)
B.b.q(r,0,0)
B.b.q(r,1,-1)
B.b.q(r,2,-1)
B.b.q(r,7,-1)
B.b.q(r,3,0)
B.b.q(r,4,0)
B.b.q(r,5,a4)
B.b.q(r,6,a4)
if(A.jY(a5,0,a4,0,r)>=14)B.b.q(r,7,a4)
q=r[1]
if(q>=0)if(A.jY(a5,0,q,20,r)===20)r[7]=q
p=r[2]+1
o=r[3]
n=r[4]
m=r[5]
l=r[6]
if(l<m)m=l
if(n<p)n=m
else if(n<=q)n=q+1
if(o<p)o=n
k=r[7]<0
j=a3
if(k){k=!1
if(!(p>q+3)){i=o>0
if(!(i&&o+1===n)){if(!B.a.G(a5,"\\",n))if(p>0)h=B.a.G(a5,"\\",p-1)||B.a.G(a5,"\\",p-2)
else h=!1
else h=!0
if(!h){if(!(m<a4&&m===n+2&&B.a.G(a5,"..",n)))h=m>n+2&&B.a.G(a5,"/..",m-3)
else h=!0
if(!h)if(q===4){if(B.a.G(a5,"file",0)){if(p<=0){if(!B.a.G(a5,"/",n)){g="file:///"
s=3}else{g="file://"
s=2}a5=g+B.a.p(a5,n,a4)
m+=s
l+=s
a4=a5.length
p=7
o=7
n=7}else if(n===m){++l
f=m+1
a5=B.a.a3(a5,n,m,"/");++a4
m=f}j="file"}else if(B.a.G(a5,"http",0)){if(i&&o+3===n&&B.a.G(a5,"80",o+1)){l-=3
e=n-3
m-=3
a5=B.a.a3(a5,o,n,"")
a4-=3
n=e}j="http"}}else if(q===5&&B.a.G(a5,"https",0)){if(i&&o+4===n&&B.a.G(a5,"443",o+1)){l-=4
e=n-4
m-=4
a5=B.a.a3(a5,o,n,"")
a4-=3
n=e}j="https"}k=!h}}}}if(k)return new A.dQ(a4<a5.length?B.a.p(a5,0,a4):a5,q,p,o,n,m,l,j)
if(j==null)if(q>0)j=A.jB(a5,0,q)
else{if(q===0)A.bH(a5,0,"Invalid empty scheme")
j=""}d=a3
if(p>0){c=q+3
b=c<p?A.jC(a5,c,p-1):""
a=A.jy(a5,p,o,!1)
i=o+1
if(i<n){a0=A.j6(B.a.p(a5,i,n),a3)
d=A.jA(a0==null?A.a4(A.W("Invalid port",a5,i)):a0,j)}}else{a=a3
b=""}a1=A.jz(a5,n,m,a3,j,a!=null)
a2=m<l?A.fi(a5,m+1,l,a3):a3
return A.fg(j,b,a,d,a1,a2,l<a4?A.jx(a5,l+1,a4):a3)},
dE(a,b,c){throw A.e(A.W("Illegal IPv4 address, "+a,b,c))},
lF(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j="invalid character"
for(s=a.length,r=b,q=r,p=0,o=0;;){if(q>=c)n=0
else{if(!(q>=0&&q<s))return A.d(a,q)
n=a.charCodeAt(q)}m=n^48
if(m<=9){if(o!==0||q===r){o=o*10+m
if(o<=255){++q
continue}A.dE("each part must be in the range 0..255",a,r)}A.dE("parts must not have leading zeros",a,r)}if(q===r){if(q===c)break
A.dE(j,a,q)}l=p+1
k=e+p
d.$flags&2&&A.ad(d)
if(!(k<16))return A.d(d,k)
d[k]=o
if(n===46){if(l<4){++q
p=l
r=q
o=0
continue}break}if(q===c){if(l===4)return
break}A.dE(j,a,q)
p=l}A.dE("IPv4 address should contain exactly 4 parts",a,q)},
jg(a,b,c){var s
if(b===c)throw A.e(A.W("Empty IP address",a,b))
if(!(b>=0&&b<a.length))return A.d(a,b)
if(a.charCodeAt(b)===118){s=A.lG(a,b,c)
if(s!=null)throw A.e(s)
return!1}A.jh(a,b,c)
return!0},
lG(a,b,c){var s,r,q,p,o,n="Missing hex-digit in IPvFuture address",m=u.v;++b
for(s=a.length,r=b;;r=q){if(r<c){q=r+1
if(!(r>=0&&r<s))return A.d(a,r)
p=a.charCodeAt(r)
if((p^48)<=9)continue
o=p|32
if(o>=97&&o<=102)continue
if(p===46){if(q-1===b)return new A.aD(n,a,q)
r=q
break}return new A.aD("Unexpected character",a,q-1)}if(r-1===b)return new A.aD(n,a,r)
return new A.aD("Missing '.' in IPvFuture address",a,r)}if(r===c)return new A.aD("Missing address in IPvFuture address, host, cursor",null,null)
for(;;){if(!(r>=0&&r<s))return A.d(a,r)
p=a.charCodeAt(r)
if(!(p<128))return A.d(m,p)
if((m.charCodeAt(p)&16)!==0){++r
if(r<c)continue
return null}return new A.aD("Invalid IPvFuture address character",a,r)}},
jh(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="an address must contain at most 8 parts",a1=new A.eJ(a2)
if(a4-a3<2)a1.$2("address is too short",null)
s=new Uint8Array(16)
r=a2.length
if(!(a3>=0&&a3<r))return A.d(a2,a3)
q=-1
p=0
if(a2.charCodeAt(a3)===58){o=a3+1
if(!(o<r))return A.d(a2,o)
if(a2.charCodeAt(o)===58){n=a3+2
m=n
q=0
p=1}else{a1.$2("invalid start colon",a3)
n=a3
m=n}}else{n=a3
m=n}for(l=0,k=!0;;){if(n>=a4)j=0
else{if(!(n<r))return A.d(a2,n)
j=a2.charCodeAt(n)}A:{i=j^48
if(i<=9)h=i
else{g=j|32
if(g>=97&&g<=102)h=g-87
else break A
k=!1}if(n<m+4){l=l*16+h;++n
continue}a1.$2("an IPv6 part can contain a maximum of 4 hex digits",m)}if(n>m){if(j===46){if(k){if(p<=6){A.lF(a2,m,a4,s,p*2)
p+=2
n=a4
break}a1.$2(a0,m)}break}o=p*2
f=B.c.aR(l,8)
if(!(o<16))return A.d(s,o)
s[o]=f;++o
if(!(o<16))return A.d(s,o)
s[o]=l&255;++p
if(j===58){if(p<8){++n
m=n
l=0
k=!0
continue}a1.$2(a0,n)}break}if(j===58){if(q<0){e=p+1;++n
q=p
p=e
m=n
continue}a1.$2("only one wildcard `::` is allowed",n)}if(q!==p-1)a1.$2("missing part",n)
break}if(n<a4)a1.$2("invalid character",n)
if(p<8){if(q<0)a1.$2("an address without a wildcard must contain exactly 8 parts",a4)
d=q+1
c=p-d
if(c>0){b=d*2
a=16-c*2
B.C.bP(s,a,16,s,b)
B.C.cu(s,b,a,0)}}return s},
fg(a,b,c,d,e,f,g){return new A.cJ(a,b,c,d,e,f,g)},
ju(a){if(a==="http")return 80
if(a==="https")return 443
return 0},
bH(a,b,c){throw A.e(A.W(c,a,b))},
m9(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.length,c="",b=e
if(d!==0){r=0
for(;;){if(!(r<d)){s=0
break}if(a0.charCodeAt(r)===64){c=B.a.p(a0,0,r)
s=r+1
break}++r}if(s<d&&a0.charCodeAt(s)===91){for(q=s,p=-1;q<d;++q){o=a0.charCodeAt(q)
if(o===37&&p<0){n=B.a.G(a0,"25",q+1)?q+2:q
p=q
q=n}else if(o===93)break}if(q===d)throw A.e(A.W("Invalid IPv6 host entry.",a0,s))
m=p<0?q:p
A.jg(a0,s+1,m);++q
if(q!==d){if(!(q<d))return A.d(a0,q)
m=a0.charCodeAt(q)!==58}else m=!1
if(m)throw A.e(A.W("Invalid end of authority",a0,q))}else q=s
for(;q<d;++q)if(a0.charCodeAt(q)===58){l=B.a.V(a0,q+1)
b=l.length!==0?A.it(l):e
break}k=B.a.p(a0,s,q)}else k=e
d=A.f(a1.split("/"),t.s)
a=A.jB(a,0,a.length)
c=A.jC(c,0,c.length)
k=A.jy(k,0,k==null?0:k.length,!1)
j=A.fi(e,0,0,a2)
i=A.jx(e,0,0)
b=A.jA(b,a)
h=a==="file"
if(k==null)m=c.length!==0||b!=null||h
else m=!1
if(m)k=""
m=k==null
g=!m
f=A.jz(e,0,0,d,a,g)
d=a.length===0
if(d&&m&&!B.a.E(f,"/"))f=A.jF(f,!d||g)
else f=A.jH(f)
return A.fg(a,c,m&&B.a.E(f,"//")?"":k,b,f,j,i)},
jA(a,b){if(a!=null&&a===A.ju(b))return null
return a},
jy(a,b,c,d){var s,r,q,p,o,n,m,l,k
if(a==null)return null
if(b===c)return""
s=a.length
if(!(b>=0&&b<s))return A.d(a,b)
if(a.charCodeAt(b)===91){r=c-1
if(!(r>=0&&r<s))return A.d(a,r)
if(a.charCodeAt(r)!==93)A.bH(a,b,"Missing end `]` to match `[` in host")
q=b+1
if(!(q<s))return A.d(a,q)
p=""
if(a.charCodeAt(q)!==118){o=A.m8(a,q,r)
if(o<r){n=o+1
p=A.jG(a,B.a.G(a,"25",n)?o+3:n,r,"%25")}}else o=r
m=A.jg(a,q,o)
l=B.a.p(a,q,o)
return"["+(m?l.toLowerCase():l)+p+"]"}for(k=b;k<c;++k){if(!(k<s))return A.d(a,k)
if(a.charCodeAt(k)===58){o=B.a.ac(a,"%",b)
o=o>=b&&o<c?o:c
if(o<c){n=o+1
p=A.jG(a,B.a.G(a,"25",n)?o+3:n,c,"%25")}else p=""
A.jh(a,b,o)
return"["+B.a.p(a,b,o)+p+"]"}}return A.md(a,b,c)},
m8(a,b,c){var s=B.a.ac(a,"%",b)
return s>=b&&s<c?s:c},
jG(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h=d!==""?new A.a1(d):null
for(s=a.length,r=b,q=r,p=!0;r<c;){if(!(r>=0&&r<s))return A.d(a,r)
o=a.charCodeAt(r)
if(o===37){n=A.id(a,r,!0)
m=n==null
if(m&&p){r+=3
continue}if(h==null)h=new A.a1("")
l=h.a+=B.a.p(a,q,r)
if(m)n=B.a.p(a,r,r+3)
else if(n==="%")A.bH(a,r,"ZoneID should not contain % anymore")
h.a=l+n
r+=3
q=r
p=!0}else if(o<127&&(u.v.charCodeAt(o)&1)!==0){if(p&&65<=o&&90>=o){if(h==null)h=new A.a1("")
if(q<r){h.a+=B.a.p(a,q,r)
q=r}p=!1}++r}else{k=1
if((o&64512)===55296&&r+1<c){m=r+1
if(!(m<s))return A.d(a,m)
j=a.charCodeAt(m)
if((j&64512)===56320){o=65536+((o&1023)<<10)+(j&1023)
k=2}}i=B.a.p(a,q,r)
if(h==null){h=new A.a1("")
m=h}else m=h
m.a+=i
l=A.ic(o)
m.a+=l
r+=k
q=r}}if(h==null)return B.a.p(a,b,c)
if(q<c){i=B.a.p(a,q,c)
h.a+=i}s=h.a
return s.charCodeAt(0)==0?s:s},
md(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=u.v
for(s=a.length,r=b,q=r,p=null,o=!0;r<c;){if(!(r>=0&&r<s))return A.d(a,r)
n=a.charCodeAt(r)
if(n===37){m=A.id(a,r,!0)
l=m==null
if(l&&o){r+=3
continue}if(p==null)p=new A.a1("")
k=B.a.p(a,q,r)
if(!o)k=k.toLowerCase()
j=p.a+=k
i=3
if(l)m=B.a.p(a,r,r+3)
else if(m==="%"){m="%25"
i=1}p.a=j+m
r+=i
q=r
o=!0}else if(n<127&&(g.charCodeAt(n)&32)!==0){if(o&&65<=n&&90>=n){if(p==null)p=new A.a1("")
if(q<r){p.a+=B.a.p(a,q,r)
q=r}o=!1}++r}else if(n<=93&&(g.charCodeAt(n)&1024)!==0)A.bH(a,r,"Invalid character")
else{i=1
if((n&64512)===55296&&r+1<c){l=r+1
if(!(l<s))return A.d(a,l)
h=a.charCodeAt(l)
if((h&64512)===56320){n=65536+((n&1023)<<10)+(h&1023)
i=2}}k=B.a.p(a,q,r)
if(!o)k=k.toLowerCase()
if(p==null){p=new A.a1("")
l=p}else l=p
l.a+=k
j=A.ic(n)
l.a+=j
r+=i
q=r}}if(p==null)return B.a.p(a,b,c)
if(q<c){k=B.a.p(a,q,c)
if(!o)k=k.toLowerCase()
p.a+=k}s=p.a
return s.charCodeAt(0)==0?s:s},
jB(a,b,c){var s,r,q,p
if(b===c)return""
s=a.length
if(!(b<s))return A.d(a,b)
if(!A.jw(a.charCodeAt(b)))A.bH(a,b,"Scheme not starting with alphabetic character")
for(r=b,q=!1;r<c;++r){if(!(r<s))return A.d(a,r)
p=a.charCodeAt(r)
if(!(p<128&&(u.v.charCodeAt(p)&8)!==0))A.bH(a,r,"Illegal scheme character")
if(65<=p&&p<=90)q=!0}a=B.a.p(a,b,c)
return A.m7(q?a.toLowerCase():a)},
m7(a){if(a==="http")return"http"
if(a==="file")return"file"
if(a==="https")return"https"
if(a==="package")return"package"
return a},
jC(a,b,c){return A.cK(a,b,c,16,!1,!1)},
jz(a,b,c,d,e,f){var s,r,q=e==="file",p=q||f
if(a==null){if(d==null)return q?"/":""
s=A.w(d)
r=new A.H(d,s.h("a(1)").a(new A.fh()),s.h("H<1,a>")).v(0,"/")}else if(d!=null)throw A.e(A.aB("Both path and pathSegments specified",null))
else r=A.cK(a,b,c,128,!0,!0)
if(r.length===0){if(q)return"/"}else if(p&&!B.a.E(r,"/"))r="/"+r
return A.mc(r,e,f)},
mc(a,b,c){var s=b.length===0
if(s&&!c&&!B.a.E(a,"/")&&!B.a.E(a,"\\"))return A.jF(a,!s||c)
return A.jH(a)},
fi(a,b,c,d){if(a!=null){if(d!=null)throw A.e(A.aB("Both query and queryParameters specified",null))
return A.cK(a,b,c,256,!0,!1)}if(d==null)return null
return A.ma(d)},
mb(a){var s={},r=new A.a1("")
s.a=""
a.N(0,new A.fj(new A.fk(s,r)))
s=r.a
return s.charCodeAt(0)==0?s:s},
jx(a,b,c){if(a==null)return null
return A.cK(a,b,c,256,!0,!1)},
id(a,b,c){var s,r,q,p,o,n,m=u.v,l=b+2,k=a.length
if(l>=k)return"%"
s=b+1
if(!(s>=0&&s<k))return A.d(a,s)
r=a.charCodeAt(s)
if(!(l>=0))return A.d(a,l)
q=a.charCodeAt(l)
p=A.fW(r)
o=A.fW(q)
if(p<0||o<0)return"%"
n=p*16+o
if(n<127){if(!(n>=0))return A.d(m,n)
l=(m.charCodeAt(n)&1)!==0}else l=!1
if(l)return A.S(c&&65<=n&&90>=n?(n|32)>>>0:n)
if(r>=97||q>=97)return B.a.p(a,b,b+3).toUpperCase()
return null},
ic(a){var s,r,q,p,o,n,m,l,k="0123456789ABCDEF"
if(a<=127){s=new Uint8Array(3)
s[0]=37
r=a>>>4
if(!(r<16))return A.d(k,r)
s[1]=k.charCodeAt(r)
s[2]=k.charCodeAt(a&15)}else{if(a>2047)if(a>65535){q=240
p=4}else{q=224
p=3}else{q=192
p=2}r=3*p
s=new Uint8Array(r)
for(o=0;--p,p>=0;q=128){n=B.c.ck(a,6*p)&63|q
if(!(o<r))return A.d(s,o)
s[o]=37
m=o+1
l=n>>>4
if(!(l<16))return A.d(k,l)
if(!(m<r))return A.d(s,m)
s[m]=k.charCodeAt(l)
l=o+2
if(!(l<r))return A.d(s,l)
s[l]=k.charCodeAt(n&15)
o+=3}}return A.lz(s)},
cK(a,b,c,d,e,f){var s=A.jE(a,b,c,d,e,f)
return s==null?B.a.p(a,b,c):s},
jE(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i=null,h=u.v
for(s=!e,r=a.length,q=b,p=q,o=i;q<c;){if(!(q>=0&&q<r))return A.d(a,q)
n=a.charCodeAt(q)
if(n<127&&(h.charCodeAt(n)&d)!==0)++q
else{m=1
if(n===37){l=A.id(a,q,!1)
if(l==null){q+=3
continue}if("%"===l)l="%25"
else m=3}else if(n===92&&f)l="/"
else if(s&&n<=93&&(h.charCodeAt(n)&1024)!==0){A.bH(a,q,"Invalid character")
m=i
l=m}else{if((n&64512)===55296){k=q+1
if(k<c){if(!(k<r))return A.d(a,k)
j=a.charCodeAt(k)
if((j&64512)===56320){n=65536+((n&1023)<<10)+(j&1023)
m=2}}}l=A.ic(n)}if(o==null){o=new A.a1("")
k=o}else k=o
k.a=(k.a+=B.a.p(a,p,q))+l
if(typeof m!=="number")return A.no(m)
q+=m
p=q}}if(o==null)return i
if(p<c){s=B.a.p(a,p,c)
o.a+=s}s=o.a
return s.charCodeAt(0)==0?s:s},
jD(a){if(B.a.E(a,"."))return!0
return B.a.cD(a,"/.")!==-1},
jH(a){var s,r,q,p,o,n,m
if(!A.jD(a))return a
s=A.f([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(n===".."){m=s.length
if(m!==0){if(0>=m)return A.d(s,-1)
s.pop()
if(s.length===0)B.b.n(s,"")}p=!0}else{p="."===n
if(!p)B.b.n(s,n)}}if(p)B.b.n(s,"")
return B.b.v(s,"/")},
jF(a,b){var s,r,q,p,o,n
if(!A.jD(a))return!b?A.jv(a):a
s=A.f([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(".."===n){if(s.length!==0&&B.b.gb0(s)!==".."){if(0>=s.length)return A.d(s,-1)
s.pop()}else B.b.n(s,"..")
p=!0}else{p="."===n
if(!p)B.b.n(s,n.length===0&&s.length===0?"./":n)}}if(s.length===0)return"./"
if(p)B.b.n(s,"")
if(!b){if(0>=s.length)return A.d(s,0)
B.b.q(s,0,A.jv(s[0]))}return B.b.v(s,"/")},
jv(a){var s,r,q,p=u.v,o=a.length
if(o>=2&&A.jw(a.charCodeAt(0)))for(s=1;s<o;++s){r=a.charCodeAt(s)
if(r===58)return B.a.p(a,0,s)+"%3A"+B.a.V(a,s+1)
if(r<=127){if(!(r<128))return A.d(p,r)
q=(p.charCodeAt(r)&8)===0}else q=!0
if(q)break}return a},
jw(a){var s=a|32
return 97<=s&&s<=122},
jf(a,b,c){var s,r,q,p,o,n,m,l,k="Invalid MIME type",j=A.f([b-1],t.t)
for(s=a.length,r=b,q=-1,p=null;r<s;++r){p=a.charCodeAt(r)
if(p===44||p===59)break
if(p===47){if(q<0){q=r
continue}throw A.e(A.W(k,a,r))}}if(q<0&&r>b)throw A.e(A.W(k,a,r))
while(p!==44){B.b.n(j,r);++r
for(o=-1;r<s;++r){if(!(r>=0))return A.d(a,r)
p=a.charCodeAt(r)
if(p===61){if(o<0)o=r}else if(p===59||p===44)break}if(o>=0)B.b.n(j,o)
else{n=B.b.gb0(j)
if(p!==44||r!==n+7||!B.a.G(a,"base64",n+1))throw A.e(A.W("Expecting '='",a,r))
break}}B.b.n(j,r)
m=r+1
if((j.length&1)===1)a=B.H.cH(a,m,s)
else{l=A.jE(a,m,s,256,!0,!1)
if(l!=null)a=B.a.a3(a,m,s,l)}return new A.eI(a,j,c)},
jY(a,b,c,d,e){var s,r,q,p,o,n='\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe3\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0e\x03\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\n\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\xeb\xeb\x8b\xeb\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x83\xeb\xeb\x8b\xeb\x8b\xeb\xcd\x8b\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x92\x83\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x8b\xeb\x8b\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xebD\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12D\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe8\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\x07\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\x05\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x10\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\f\xec\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\xec\f\xec\f\xec\xcd\f\xec\f\f\f\f\f\f\f\f\f\xec\f\f\f\f\f\f\f\f\f\f\xec\f\xec\f\xec\f\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\r\xed\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\xed\r\xed\r\xed\xed\r\xed\r\r\r\r\r\r\r\r\r\xed\r\r\r\r\r\r\r\r\r\r\xed\r\xed\r\xed\r\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0f\xea\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe9\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\t\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x11\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xe9\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\t\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x13\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\xf5\x15\x15\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5'
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.d(a,r)
q=a.charCodeAt(r)^96
if(q>95)q=31
p=d*96+q
if(!(p<2112))return A.d(n,p)
o=n.charCodeAt(p)
d=o&31
B.b.q(e,o>>>5,r)}return d},
fl:function fl(a){this.a=a},
bb:function bb(a,b,c){this.a=a
this.b=b
this.c=c},
aQ:function aQ(a){this.a=a},
eS:function eS(){},
E:function E(){},
cW:function cW(a){this.a=a},
aG:function aG(){},
aq:function aq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cf:function cf(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d7:function d7(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
co:function co(a){this.a=a},
dB:function dB(a){this.a=a},
bB:function bB(a){this.a=a},
d2:function d2(a){this.a=a},
dt:function dt(){},
cm:function cm(){},
eT:function eT(a){this.a=a},
aD:function aD(a,b,c){this.a=a
this.b=b
this.c=c},
c:function c(){},
ct:function ct(a,b,c){this.a=a
this.b=b
this.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
R:function R(){},
p:function p(){},
dU:function dU(){},
a1:function a1(a){this.a=a},
eJ:function eJ(a){this.a=a},
cJ:function cJ(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
fh:function fh(){},
fk:function fk(a,b){this.a=a
this.b=b},
fj:function fj(a){this.a=a},
eI:function eI(a,b,c){this.a=a
this.b=b
this.c=c},
dQ:function dQ(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=null},
dK:function dK(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
mp(a,b){var s,r,q
if(t.gd.b(a))return a
s=t.O.a(v.G.Error)
r=A.n(a)
r=A.nb(s,["Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+r],t.m)
if(t.aX.b(a))A.a4("Attempting to box non-Dart object.")
q={}
q[$.kK()]=a
r.error=q
r.stack=b.m(0)
return r},
la(a,b){var s,r=v.G.Promise,q=new A.ea(a)
if(typeof q=="function")A.a4(A.aB("Attempting to rewrap a JS function.",null))
s=function(c,d){return function(e,f){return c(d,e,f,arguments.length)}}(A.mm,q)
s[$.hP()]=q
return A.fp(new r(s))},
eC:function eC(a){this.a=a},
ea:function ea(a){this.a=a},
e8:function e8(a){this.a=a},
e9:function e9(a){this.a=a},
dW(a){var s
if(typeof a=="function")throw A.e(A.aB("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.ml,a)
s[$.hP()]=a
return s},
ml(a,b,c){t.Z.a(a)
if(A.C(c)>=1)return a.$1(b)
return a.$0()},
mm(a,b,c,d){t.Z.a(a)
A.C(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
nb(a,b,c){var s,r
if(b==null)return c.a(new a())
if(b instanceof Array)switch(b.length){case 0:return c.a(new a())
case 1:return c.a(new a(b[0]))
case 2:return c.a(new a(b[0],b[1]))
case 3:return c.a(new a(b[0],b[1],b[2]))
case 4:return c.a(new a(b[0],b[1],b[2],b[3]))}s=[null]
B.b.M(s,b)
r=a.bind.apply(a,s)
String(r)
return c.a(new r())},
ke(a,b){var s=new A.Q($.G,b.h("Q<0>")),r=new A.cq(s,b.h("cq<0>"))
a.then(A.bM(new A.hc(r,b),1),A.bM(new A.hd(r),1))
return s},
hc:function hc(a,b){this.a=a
this.b=b},
hd:function hd(a){this.a=a},
n7(a){var s
A.k(a)
s=B.A.j(0,a)
return s==null?a:s},
hm(a){var s,r,q,p,o,n=a.toLowerCase()
for(s=t.s,s=[new A.i("\\beyes?\\b|op[ht]*halmic|ocular",A.f(["OPHTHALMIC"],s)),new A.i("\\bears?\\b|otic\\b",A.f(["AURICULAR (OTIC)"],s)),new A.i("nasal",A.f(["NASAL"],s)),new A.i("vaginal|pessar",A.f(["VAGINAL"],s)),new A.i("rectal|supposit|enema",A.f(["RECTAL"],s)),new A.i("inhal|respul|rotacap|nebuli",A.f(["RESPIRATORY (INHALATION)"],s)),new A.i("inject|infusion|\\bvial|ampoule|insulin",A.f(["INTRAVENOUS","INTRAMUSCULAR","SUBCUTANEOUS"],s)),new A.i("cream|ointment|\\bgel\\b|lotion|cutaneous|topical|shampoo|soap",A.f(["TOPICAL","CUTANEOUS"],s)),new A.i("tab|cap(s|\\b)|oral|syrup|suspension|sachet|lozenge|granule|drops",A.f(["ORAL"],s))],r=s.length,q=0;q<r;++q){p=s[q]
o=p.b
p=A.h(p.a,!0,!1,!1)
if(p.b.test(n))return o}return B.e},
bL(a){var s=0,r=A.b2(t.h),q,p,o,n
var $async$bL=A.b3(function(b,c){if(b===1)return A.b_(c,r)
for(;;)switch(s){case 0:s=3
return A.ac(A.cR(A.lH("https://api.fda.gov/drug/label.json").bH(a)),$async$bL)
case 3:p=c
o=p.a
n=p.b
if(o===404){q=null
s=1
break}if(o!==200)throw A.e("openFDA said "+o)
q=t.P.a(B.j.aV(n,null))
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$bL,r)},
jW(a){var s=B.a.L(a.toLowerCase(),A.h("\\s+and\\s+|\\s*[,;/+&]\\s*(?:and\\s+)?|\\s+with\\s+",!0,!1,!1)),r=A.w(s),q=r.h("x<1>")
s=A.P(new A.x(s,r.h("o(1)").a(new A.fH()),q),q.h("c.E"))
return s},
kc(a){var s,r,q,p=A.f([],t.s)
for(s=J.D(a);s.i();){r=B.a.L(s.gl().toLowerCase(),A.h("\\s+",!0,!1,!1))
q=A.w(r)
p.push(new A.x(r,q.h("o(1)").a(new A.h1()),q.h("x<1>")).v(0," "))}B.b.ag(p)
return B.b.v(p,"|")},
kh(a,b){var s,r,q,p,o=A.jW(a)
if(o.length!==b.length)return!1
s=A.P(b,t.N)
for(r=o.length,q=0;q<o.length;o.length===r||(0,A.I)(o),++q){p=B.b.bz(s,new A.ho(o[q]))
if(p<0)return!1
B.b.cL(s,p)}return!0},
kg(a){var s=$.kO().S(a.toLowerCase())
if(s==null)s=null
else{s=s.b
if(0>=s.length)return A.d(s,0)
s=s[0]}return s},
ki(a){var s
if(a==null||a<=0)return null
s=new A.hr()
return a<0.5?A.n(s.$1(A.k6(B.n.cT(a*1000,3))))+" mcg":A.n(s.$1(a))+" mg"},
cO(a5,a6,a7,a8){var s=0,r=A.b2(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$cO=A.b3(function(a9,b0){if(a9===1)return A.b_(b0,r)
for(;;)switch(s){case 0:a2=A.w(a6)
a3=t.N
s=3
return A.ac(A.bL(A.F(["search",new A.H(a6,a2.h("a(1)").a(new A.fC()),a2.h("H<1,a>")).v(0," AND "),"count","openfda.generic_name.exact","limit","1000"],a3,a3)),$async$cO)
case 3:a4=b0
a2=t.s
p=A.f([],a2)
o=a4==null?null:a4.j(0,"results")
if(o==null)o=B.d
o=J.D(t.R.a(o))
while(o.i()){n=o.gl()
m=J.X(n)
if(A.kh(A.k(m.j(n,"term")),a6))p.push(A.k(m.j(n,"term")))}l=A.ah(p,0,A.b4(6,"count",t.S),a3).bK(0)
if(l.length===0){q=null
s=1
break}p=A.w(l)
k="("+new A.H(l,p.h("a(1)").a(new A.fD()),p.h("H<1,a>")).v(0," OR ")+") AND _exists_:openfda.application_number"
p=J.X(a7)
j=p.gB(a7)?"":" AND ("+p.a6(a7,new A.fE(),a3).v(0," OR ")+")"
i=A.ki(a8)
if(i==null)h=""
else{p=A.f([],a2)
for(o=["active_ingredient","dosage_forms_and_strengths","package_label_principal_display_panel","how_supplied"],m=o.length,g=0;g<m;++g){f=o[g]
e=A.j0([i,A.t(i," ","")],a3)
a8.toString
if(a8>=1000)e.n(0,A.iz(A.n(a8/1000)+" g",".0 "," ",0))
d=e.$ti
c=new A.au(e,e.r,d.h("au<1>"))
c.c=e.e
e=f+':"'
d=d.c
while(c.i()){b=c.d
p.push(e+(b==null?d.a(b):b)+'"')}}h=" AND ("+B.b.v(p," OR ")+")"}a=a6.length===1?A.kg(a5):null
a2=A.f([],a2)
if(a!=null)a2.push(' AND openfda.substance_name:"'+a+'"')
p=A.h(u.A,!0,!1,!1)
if(p.b.test(a5.toLowerCase()))a2.push(' AND (openfda.generic_name:"extended" OR openfda.brand_name:"extended" OR dosage_forms_and_strengths:"extended")')
a0=B.b.ad(a2)
a2=a0+h+j,p=a0+j,o=h+j,o=A.j0([a2+u.g,a2,p+u.g,p,o+u.g,o,j+u.g,j,u.g,""],a3),o=A.lP(o,o.r,o.$ti.c),p=o.$ti.c
case 4:if(!o.i()){s=5
break}a2=o.d
s=6
return A.ac(A.bL(A.F(["search",k+(a2==null?p.a(a2):a2),"sort","effective_time:desc","limit","1"],a3,a3)),$async$cO)
case 6:a1=b0
if(a1!=null){q=t.P.a(J.b7(a1.j(0,"results"),0))
s=1
break}s=4
break
case 5:q=null
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$cO,r)},
dY(a2){var s=0,r=A.b2(t.P),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$dY=A.b3(function(a3,a4){if(a3===1)return A.b_(a4,r)
for(;;)switch(s){case 0:a=t.N
a0=t.B
a1=A.ab(a,a0)
for(p=A.kb(a2),p=new A.aF(p,A.l(p).h("aF<1,2>")).gt(0);p.i();){o=p.d
n=o.a
m=o.b
if(n==="sulfamethoxazole trimethoprim")a1.M(0,A.F(["sulfamethoxazole",null,"trimethoprim",null],a,a0))
else if(B.a.E(n,"amoxicillin clavulan"))a1.M(0,A.F(["amoxicillin",null,"clavulan",null],a,a0))
else{o=$.iE()
o=A.t(n,o," ")
l=A.h("\\s+",!0,!1,!1)
a1.q(0,B.a.J(A.t(o,l," ")),m)}}a1.cK(0,"")
a0=a1.$ti
p=a0.h("Z<1>")
k=A.P(new A.Z(a1,p),p.h("c.E"))
j=A.hm(a2)
p=t.s
o=A.f([],p)
for(l=k.length,i=0;i<k.length;k.length===l||(0,A.I)(k),++i){h=k[i]
g=B.A.j(0,h)
o.push(g==null?h:g)}l=o.length
if(l===0){q=A.F(["labels",[],"missing",A.f([a2],p),"apart",!1],a,t.z)
s=1
break}f=l===1?new A.bh(a1,a0.h("bh<2>")).gU(0):null
s=3
return A.ac(A.cO(a2,o,j,f),$async$dY)
case 3:e=a4
if(e!=null){q=A.F(["labels",A.f([A.kj(a2,e,B.b.v(o," + "),j,f)],t.X),"missing",[],"apart",!1],a,t.z)
s=1
break}if(o.length===1){q=A.F(["labels",[],"missing",k,"apart",!1],a,t.z)
s=1
break}d=A.f([],t.X)
c=A.f([],p)
h=0
case 4:a0=o.length
if(!(h<a0&&h<6)){s=5
break}if(!(h<a0)){q=A.d(o,h)
s=1
break}a0=A.f([o[h]],p)
if(!(h<k.length)){q=A.d(k,h)
s=1
break}s=6
return A.ac(A.cO(a2,a0,j,a1.j(0,k[h])),$async$dY)
case 6:b=a4
a0=k.length
if(b==null){if(!(h<a0)){q=A.d(k,h)
s=1
break}B.b.n(c,k[h])}else{if(!(h<o.length)){q=A.d(o,h)
s=1
break}l=o[h]
if(!(h<a0)){q=A.d(k,h)
s=1
break}B.b.n(d,A.kj(a2,b,l,j,a1.j(0,k[h])))}++h
s=4
break
case 5:B.b.M(c,A.ah(k,6,null,A.w(k).c))
q=A.F(["labels",d,"missing",c,"apart",!0],a,t.z)
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$dY,r)},
kj(c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6="generic_name",b7="brand_name",b8=u.A,b9="extended",c0=t.h.a(c2.j(0,"openfda"))
if(c0==null)c0=B.dD
s=new A.hy(c0)
r=t.g
q=r.a(c0.j(0,"route"))
if(q==null)q=B.d
p=t.N
o=J.cT(q,p)
q=c2.j(0,"effective_time")
n=A.n(q==null?"":q)
m=A.ki(c5)
q=A.f([],t.s)
for(l=["active_ingredient","dosage_forms_and_strengths","package_label_principal_display_panel","how_supplied"],k=l.length,j=t.j,i=0;i<k;++i){h=c2.j(0,l[i])
if(j.b(h))q.push(J.e2(h," "))}q=B.b.v(q," ")
l=A.h("\\s+",!0,!1,!1)
q=A.t(q,l,"")
g=A.t(q,",","").toLowerCase()
q=m!=null
if(q){c5.toString
l=c5>=1000&&B.a.u(g,B.a.av(A.n(c5/1000)+"g",".0g","g"))}else l=!1
if(l)c5=null
l=A.n(s.$1(b6))
k=A.n(s.$1(b7))
f=r.a(c0.j(0,"substance_name"))
e=(l+" "+k+" "+J.e2(f==null?B.d:f," ")).toLowerCase()
d=B.a.u(c3," + ")?null:A.kg(c1)
l=A.h(b8,!0,!1,!1)
c=l.b.test(c1.toLowerCase())
if(!B.a.u(e,b9)){l=A.h(b8,!0,!1,!1)
b=l.b.test(e.toLowerCase())}else b=!0
l=d!=null&&!B.a.u(e,d)?d:""
if(c)k=b||B.a.u(g,b9)?"":"slow"
else k=b?"plain":""
f=!1
if(q)if(c5!=null){q=A.h("(?<![\\d.])"+A.bt(A.t(m," ","")),!0,!1,!1)
q=!q.b.test(g)}else q=f
else q=f
q=q?m:""
f=s.$1(b7)
a=A.h("child|infant|pediatric|junior|\\bkids?\\b",!1,!1,!1)
a0=A.k(s.$1(b7))
a=a.b.test(a0)
a0=s.$1(b6)
a1=s.$1("manufacturer_name")
a2=o.v(o,", ")
a3=J.X(c4)
a3=a3.gT(c4)&&!o.gB(o)&&!o.H(o,a3.ga5(c4))
a4=n.length===8?B.a.V(n,6)+"-"+B.a.p(n,4,6)+"-"+B.a.p(n,0,4):""
a5=A.n(c2.j(0,"set_id"))
a6=A.f([],t.J)
for(a7=t.X,a8=t.K,i=0;i<12;++i){a9=B.aG[i]
b0=A.f([],a7)
for(b1=J.D(a9.b);b1.i();){b2=b1.gl()
b3=c2.j(0,b2)
if(j.b(b3)){b4=J.e2(b3," ")
b5=r.a(c2.j(0,b2+"_table"))
B.b.M(b0,A.nK(b4,b2,J.cT(b5==null?B.d:b5,p)))}}b1=b0.length
if(b1!==0)a6.push(A.F(["title",a9.a,"blocks",b0],p,a8))}return A.F(["asked",c3,"otherSalt",l,"otherRelease",k,"otherStrength",q,"brand",f,"children",a,"generic",a0,"maker",a1,"route",a2.toLowerCase(),"otherRoute",a3,"date",a4,"url","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid="+a5,"sections",a6],p,t.z)},
ij(a){var s,r=A.h("<[^>]*>",!0,!1,!1)
r=A.t(a,r," ")
r=A.t(r,"&lt;","<")
r=A.t(r,"&gt;",">")
s=A.h("&(nbsp|#160);",!0,!1,!1)
r=A.t(r,s," ")
r=A.t(r,"&amp;","&")
s=A.h("\\s+",!0,!1,!1)
return B.a.J(A.t(r,s," "))},
ii(a){var s,r
A.k(a)
s=A.h("\\[\\s*see[^\\]]*\\]",!1,!1,!1)
s=A.t(a,s,"")
r=A.h("\\(\\s*see[^()]*(\\([^()]*\\)[^()]*)*\\)",!1,!1,!1)
s=A.t(s,r,"")
r=A.h("[(\\[]\\s*\\d{1,2}(\\.\\d+)?(\\s*(,|and|-)\\s*\\d{1,2}(\\.\\d+)?)*\\s*[)\\]](?!\\s*(mg|mcg|%|days))",!0,!1,!1)
s=A.bO(A.t(s,r,""),A.h("\\s+([.,;:)])",!0,!1,!1),t.A.a(t.L.a(new A.fG())),null)
r=A.h("\\s+",!0,!1,!1)
return B.a.J(A.t(s,r," "))},
nK(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=A.h("\\s+",!0,!1,!1)
c1=B.a.J(A.t(c1,c0," "))
s=A.f([],t.gL)
for(c0=c3.$ti,r=new A.a2(c3,c3.gk(0),c0.h("a2<u.E>")),q=t.N,p=t.E,o=t.s,n=t.Q,m=t.U,l=m.h("c.E"),k=t.ah,j=t.ce,i=j.h("c.E"),h=t.F,c0=c0.h("u.E");r.i();){g=r.d
if(g==null)g=c0.a(g)
f=A.f([],p)
for(e=A.h("<tr[\\s>].*?</tr>",!0,!0,!1).a0(0,g),e=new A.aI(e.a,e.b,e.c);e.i();){d=e.d
if(d==null)d=h.a(d)
c=A.f([],o)
b=A.h("<t[dh](?:\\s[^>]*)?(?:/>|>(.*?)</t[dh]>)",!0,!0,!1)
a=d.b
if(0>=a.length)return A.d(a,0)
a=a[0]
a.toString
a=b.a0(0,a)
a=new A.aI(a.a,a.b,a.c)
while(a.i()){a0=a.d
b=(a0==null?h.a(a0):a0).b
if(1>=b.length)return A.d(b,1)
b=b[1]
c.push(A.ij(b==null?"":b))}f.push(c)}a1=A.P(new A.x(f,k.a(new A.hB()),j),i)
if(a1.length===0)continue
a2=A.P(new A.x(A.f(A.ij(g).split(" "),o),n.a(new A.hC()),m),l)
a3=new A.hL()
a4=A.h(a3.$1(a2),!0,!1,!1).S(c1)
if(a4==null)if(a2.length<16)a4=b9
else{f=A.w(a2)
e=f.c
f=f.h("a9<1>")
c=new A.a9(a2,0,6,f)
c.a4(a2,0,6,e)
c=A.n(a3.$1(c))
g=A.ij(g)
b=a2.length-5
f=new A.a9(a2,b,b9,f)
f.a4(a2,b,b9,e)
f=A.h(c+".{0,"+(g.length+60)+"}?"+A.n(a3.$1(f)),!0,!1,!1).S(c1)
a4=f}g=a4==null
if(!g){f=a4.b
e=f.index
f=f[0].length
c=s.length
a5=A.cg(e,e+f,c1.length)
c1=c1.substring(0,e)+(" \x03"+c+"\x03 ")+c1.substring(a5)}f=A.f([],p)
for(e=a1.length,a6=0;a6<a1.length;a1.length===e||(0,A.I)(a1),++a6){c=J.cV(a1[a6],A.ni(),q)
c=A.P(c,c.$ti.h("z.E"))
f.push(c)}B.b.n(s,f)
if(g)c1=c1+" \x03"+(s.length-1)+"\x03"}c0=A.h("To report SUSPECTED ADVERSE.*?(medwatch\\b\\.?|1088\\b\\.?)",!1,!1,!1)
c0=A.t(c1,c0,"")
r=A.h("See full prescribing information for complete boxed warning\\.?",!1,!1,!1)
c1=A.t(c0,r,"")
if(c2!=="stop_use"&&c2!=="do_not_use"&&!B.a.E(c2,"ask_")&&c2!=="when_using")c1=B.a.av(c1,A.h("^\\d{0,2}(?:\\.\\d+)?\\s*(?:"+B.a.av(A.t(c2,"_","[\\s_]+"),"contraindications","contraindications?")+"|(?:boxed )?warnings?(?: and precautions)?|uses?|directions|purposes?)\\b\\s*:?\\s*(?:Risk Summary\\s)?",!1,!1,!1),"")
c0=t.X
a7=A.f([],c0)
a8=new A.a1("")
a9=new A.hA()
b0=new A.hF(a9,new A.hG(a9,a8,A.ej(q)),a8,a7)
r=A.h("(?:^|\\s)\\d{1,2}\\.\\d{1,2}\\s+(?=[A-Z])",!0,!1,!1).a0(0,c1)
p=t.dL
n=A.l(r)
r=A.P(A.i_(r,n.h("+(b,b)(c.E)").a(new A.hD()),n.h("c.E"),p),p)
n=c1.length
r.push(new A.i(n,n))
for(r=A.d9(r,0,p),p=J.D(r.a),n=r.b,r=new A.a8(p,n,A.l(r).h("a8<1>")),m=t.z,l=t.ec,b1=0;r.i();b1=b3){k=r.c
k=k>=0?new A.i(n+k,p.gl()):A.a4(A.O())
b2=k.b
b3=b2.b
b4=B.a.p(c1,b1,b2.a)
if(k.a>0){b5=A.f(b4.split(" "),o)
a3=0
for(;;){k=!1
if(a3<b5.length)if(a3<14){k=A.h("^([(\\[]?[A-Z0-9].*|and|or|of|in|with|for|the|to|on|by|from|&|\u2013|-)$",!0,!1,!1)
if(!(a3<b5.length))return A.d(b5,a3)
j=b5[a3]
k=k.b.test(j)}if(!k)break;++a3}b6=a3-1
for(;;){k=b6>0
if(k){j=A.h("^[(\\[]?[A-Z]",!0,!1,!1)
if(!(b6<b5.length))return A.d(b5,b6)
i=b5[b6]
j=!j.b.test(i)}else j=!1
if(!j)break;--b6}j=!1
if(k)if(b6<12){k=new A.a9(b5,0,b6,l)
k.a4(b5,0,b6,q)
k=!k.H(0,new A.hE())}else k=j
else k=j
if(k){k=new A.a9(b5,0,b6,l)
k.a4(b5,0,b6,q)
B.b.n(a7,A.F(["h",A.ii(k.v(0," "))],q,m))
k=new A.a9(b5,b6,b9,l)
k.a4(b5,b6,b9,q)
b4=k.v(0," ")}}for(k=A.d9(A.f(b4.split("\x03"),o),0,q),j=J.D(k.a),i=k.b,k=new A.a8(j,i,A.l(k).h("a8<1>"));k.i();){h=k.c
h=h>=0?new A.i(i+h,j.gl()):A.a4(A.O())
b7=h.b
if((h.a&1)===1){h=A.it(b7)
if(!(h>=0&&h<s.length))return A.d(s,h)
B.b.n(a7,A.F(["table",s[h]],q,m))}else b0.$1(b7)}}c0=A.f([],c0)
for(r=A.d9(a7,0,t.P),q=J.D(r.a),p=r.b,r=new A.a8(q,p,A.l(r).h("a8<1>"));r.i();){o=r.c
o=o>=0?new A.i(p+o,q.gl()):A.a4(A.O())
b8=o.b
if(b8.R("h")){o=o.a+1
n=a7.length
if(o<n){if(!(o>=0))return A.d(a7,o)
o=!a7[o].R("h")}else o=!1}else o=!0
if(o)c0.push(b8)}return c0},
fH:function fH(){},
h1:function h1(){},
ho:function ho(a){this.a=a},
hn:function hn(){},
hr:function hr(){},
fC:function fC(){},
fD:function fD(){},
fE:function fE(){},
hy:function hy(a){this.a=a},
fG:function fG(){},
hB:function hB(){},
hz:function hz(){},
hC:function hC(){},
hL:function hL(){},
hA:function hA(){},
hG:function hG(a,b,c){this.a=a
this.b=b
this.c=c},
hH:function hH(){},
hI:function hI(){},
hJ:function hJ(a){this.a=a},
hK:function hK(){},
hF:function hF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hD:function hD(){},
hE:function hE(){},
i0(a,b,c){return new A.em(b,c,a)},
em:function em(a,b,c){this.a=a
this.b=b
this.d=c},
iv(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.t,d=A.f([],e),c=A.f([],e)
for(s=b.length,r=0;r<=s;++r)c.push(r)
for(q=a.length,p=c,o=1;o<=q;++o,d=p,p=n){n=A.f([o],e)
for(c=o>1,m=o-1,l=o-2,r=1;r<=s;++r){k=p.length
if(!(r<k))return A.d(p,r)
j=p[r]
i=r-1
if(!(i<n.length))return A.d(n,i)
h=n[i]
if(!(i<k))return A.d(p,i)
k=p[i]
g=a[m]===b[i]?0:1
f=B.b.cJ(A.f([j+1,h+1,k+g],e),new A.h0())
k=!1
if(c)if(r>1){j=r-2
if(a[m]===b[j]){if(!(l>=0))return A.d(a,l)
if(a[l]===b[i]){if(!(j<d.length))return A.d(d,j)
k=d[j]+1<f}}}if(k){k=r-2
if(!(k>=0&&k<d.length))return A.d(d,k)
f=d[k]+1}B.b.n(n,f)}}return B.b.gb0(p)},
j1(a){var s=t.N,r=t.I
r=new A.er(a,A.ab(s,r),A.ab(s,r),A.f([],t.f7),A.f([],t.t))
r.bT(a)
return r},
h0:function h0(){},
er:function er(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ev:function ev(){},
ew:function ew(){},
ex:function ex(){},
es:function es(a){this.a=a},
et:function et(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ey:function ey(){},
ez:function ez(){},
eB:function eB(a,b){this.a=a
this.b=b},
eA:function eA(a,b){this.a=a
this.b=b},
nB(a){var s,r
A.k(a)
s=$.iE()
s=A.t(a,s," ")
r=A.h("\\s+",!0,!1,!1)
return B.a.J(A.t(s,r," "))},
hM(a2){var s=0,r=A.b2(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$hM=A.b3(function(a3,a4){if(a3===1)return A.b_(a4,r)
for(;;)switch(s){case 0:if(0>=a2.length){q=A.d(a2,0)
s=1
break}p=t.N
o=t.z
s=3
return A.ac(A.cR(A.m9("https","en.wikipedia.org","/w/api.php",A.F(["action","query","format","json","formatversion","2","redirects","1","titles",a2[0].toUpperCase()+B.a.V(a2,1),"prop","extracts","explaintext","1","origin","*"],p,o))),$async$hM)
case 3:n=a4
m=n.a
l=n.b
if(m!==200)throw A.e("Wikipedia said "+m)
k=J.b7(B.j.aV(l,null),"query")
k=k==null?null:J.b7(k,"pages")
t.g.a(k)
k=k==null?null:A.ed(k,o)
t.h.a(k)
j=k==null
i=A.cM(j?null:k.j(0,"extract"))
if(i==null)i=""
h=A.cM(j?null:k.j(0,"title"))
if(h==null)h=""
g=B.a.J(B.b.gI(B.a.L(i,A.h("\\n=",!0,!1,!1))))
k=A.h("medic|drug|antibiotic|treat|vitamin|supplement|vaccine|hormone|enzyme|relaxant|inhibitor|agonist|antagonist|pharma",!1,!1,!1)
if(!k.b.test(g)){q=null
s=1
break}f=new A.hO(i)
e=new A.hN()
k=A.fm(2,A.t(h," ","_"),B.m,!1)
j=e.$1(g)
d=t.K
j=A.f([A.F(["title","In short","blocks",A.ah(j,0,A.b4(3,"count",t.S),A.w(j).c).bK(0)],p,d)],t.J)
for(c=B.dy.ga2(),b=c.$ti,c=new A.av(c.a(),b.h("av<1>")),b=b.c;c.i();){a=c.b
if(a==null)a=b.a(a)
a0=a.a
a1=f.$1(a.b)
if(a1!=null)j.push(A.F(["title",a0,"blocks",e.$1(a1)],p,d))}q=A.F(["title",h,"url","https://en.wikipedia.org/wiki/"+k,"sections",j],p,o)
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$hM,r)},
hO:function hO(a){this.a=a},
hN:function hN(){},
i7(a,b,c,d){return new A.bl(a,b,c,d,A.jm(a))},
jN(a){var s,r,q,p,o=A.ab(t.N,t.ej)
for(s=$.kI(),r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
J.e0(o.bF(a.$1(p.e),new A.fv()),p)}return o},
jm(a){var s=A.f([],t.s)
s=new A.aX(A.cS(a),s,A.ab(t.N,t.q))
s.bU(a)
return s},
mo(a,b,c){var s,r,q,p=b.e,o=A.f([],t.s),n=b.d
if(n.length!==0)o.push(n)
if(!c)o.push("The name or the notification does not say which salt of the mineral it is.")
n=p.gbB()
if(n&&!a.gbB())o.push("The notification is for a kit of separate tablets.")
s=b.a
if(B.a.E(s,"S(+)")){r=a.a
r=!B.a.u(r,"s(+)")&&!B.a.u(r,"s-etodolac")}else r=!1
if(r)o.push("The notification is for S(+)-etodolac, and the name does not say which etodolac this is.")
if(!n){n=p.gO()
n=n.length!==0&&n!==a.gO()&&!B.a.u(s,"(as ")}else n=!1
if(n){if(a.gO().length!==0)return null
B.b.n(o,"The notification is only for this form: "+p.gO()+".")}if(p.gaf()&&!a.gaf()){if(a.gO().length!==0&&a.c.a!==0)return null
B.b.n(o,"The notification is only for a slow-release product.")}q=p.c
if(q.a!==0){n=A.l(q)
if(new A.Z(q,n.h("Z<1>")).H(0,new A.fw(a)))B.b.n(o,"The notification is only for certain strengths, and the name does not give them all.")
else{s=t.S
if(!A.lh(new A.bh(q,n.h("bh<2>")).cz(0,1,new A.fx(),s),s).H(0,new A.fy(q,a)))return null}}return o.length===0?B.dO:new A.i(B.f,B.b.v(o," "))},
ik(a){if($.il.a>2000)$.il.br(0)
return $.il.bF(a,new A.fI(a))},
kb(a){var s,r,q,p,o,n,m=A.h("(?<=\\d),(?=\\d{3}\\b)",!0,!1,!1),l=A.ik(A.t(a,m,""))
m=A.ab(t.N,t.B)
for(s=l.b,r=s.length,q=l.c,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
n=q.j(0,o)
if((n==null?null:J.ae(n))===1){n=q.j(0,o)
n.toString
n=J.bR(n)}else n=null
m.q(0,o,n)}return m},
iy(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="G.S.R. 82(E)",a5="2011-02-10",a6="nimesulide",a7="prochlorperazine",a8="2018-09-07",a9="pioglitazone",b0="metformin",b1={},b2=B.a.J(b3.b)
if(b2.length===0)return B.bK
s=b1.a=A.ik(b2)
r=s.gO().length===0&&b3.d==="capsule"?b1.a=A.ik(b2+" capsule"):s
q=r.b.length>1
p=A.f([],t.c)
o=new A.he(p)
n=new A.hj(b1)
m=new A.hk(b1)
if(q){l=$.kF().j(0,r.gbA())
r=l==null
k=r?$.kG().j(0,b1.a.gbC()):l
k=J.D(k==null?B.bL:k)
j=!r
i=t.N
while(k.i()){h=k.gl()
if(r){g=A.P(b1.a.b,i)
B.b.M(g,h.e.b)
g=!B.b.H(g,new A.hh())}else g=!1
if(g)continue
f=A.mo(b1.a,h,j)
if(f!=null){e=f.a
d=f.b
o.$5(e,h.a,d,h.b,h.c)}}}for(c=0;c<18;++c){r=B.au[c]
b=r.a
if(m.$1(b))o.$5(B.h,A.n(J.bQ(b))+" and its formulations","This medicine is prohibited for human use.",r.b,r.c)}if(n.$1("phenylpropanolamine"))o.$5(B.f,"Phenylpropanolamine and its formulations","Prohibited for human use, but stayed by the Madras High Court in CDSCO's list of November 2021.",a4,a5)
if(n.$1("gatifloxacin")&&!B.b.u(B.bN,b1.a.gO())){a=B.b.u(B.du,b1.a.gO())
r=a?B.h:B.f
o.$5(r,"Gatifloxacin formulation for systemic use by any route, including oral and injectable",a?"It is prohibited by mouth and by injection.":"It is prohibited by mouth and by injection, not as eye drops. The name does not say which this is.","G.S.R. 218(E)","2011-03-16")}for(c=0;c<3;++c){r=B.co[c]
a0=r.a
if(n.$1(a0)&&b1.a.gO()==="liquid")o.$5(B.h,a0+" liquid oral preparations","Liquid preparations by mouth are prohibited.",r.b,r.c)}if(m.$1(B.bA))o.$5(B.k,"Dextropropoxyphene","For cancer pain only, and not more than 300 mg a day.","G.S.R. 367(E)","2017-04-13")
if(m.$1(B.bd))if(q)o.$5(B.h,"Analgin with any other drug","A fixed-dose combination of analgin with any other drug is prohibited.","G.S.R. 405(E)","1996-06-03")
else o.$5(B.k,"Analgin","Allowed again in 2014 under conditions that are not recorded here.","G.S.R. 86(E)","2014-02-13")
if(m.$1(B.bU)&&n.$1("melitracen")&&b1.a.b.length===2)o.$5(B.f,"Flupentixol + Melitracen","Prohibited in 2013. Later orders on it are not recorded here.","G.S.R. 377(E)","2013-06-18")
if(n.$1("letrozole"))o.$5(B.f,"Letrozole for induction of ovulation in anovulatory infertility","Prohibited for this use in CDSCO's list of November 2021. Other uses are not affected.","G.S.R. 752(E)","2011-10-12")
if(n.$1("buclizine"))o.$5(B.k,"Buclizine","Not to be used as an appetite stimulant.","S.O. 6161(E)","2018-12-13")
if(n.$1(a6)){o.$5(B.k,"Nimesulide formulations for human use in children","Nimesulide is prohibited in children below 12 years.",a4,a5)
r=b1.a.c.j(0,a6)
a1=r==null?null:A.ed(r,t.i)
r=!1
if(b1.a.gbD())if(!b1.a.gaf())r=a1==null||a1>100
if(r){r=a1==null
if(!r){k=b1.a
j=A.h("\\b(immediate)\\b",!0,!1,!1)
a=j.b.test(k.a)||b1.a.gO()==="dispersible"||b1.a.gO()==="liquid"}else a=!1
k=a?B.h:B.f
if(a)r=""
else r=r?" The name does not give the strength.":" The name does not say whether this is slow release."
o.$5(k,"All oral formulations containing Nimesulide above 100 mg in immediate release dosage form","Products by mouth above 100 mg in immediate release form are prohibited."+r,"S.O. 6091(E)","2025-12-29")}}r=!1
if(n.$1("chlorpheniramine"))if(n.$1("phenylephrine"))r=!0
if(r)o.$5(B.k,"All formulations of fixed dose combinations containing Chlorpheniramine Maleate and Phenylephrine Hydrochloride","It shall not be used in children below four years of age.","S.O. 4595(E)","2026-08-18")
a1=new A.hl(b1)
a2=new A.hf(b1,n,null,o)
r=t.s
k=A.f(["paracetamol",a7],r)
j=t.u
a2.$6$adults$fits(k,"Only as paracetamol 500 or 650 mg with prochlorperazine 5 mg, for acute migraine with nausea or vomiting, in adults.","S.O. 4710(E)",a8,!0,a1.$2("paracetamol",A.f([500,650],j))&&a1.$2(a7,A.f([5],j)))
k=A.f(["glimepiride","pioglitazone","metformin"],r)
a2.$5$fits(k,"Only as glimepiride 1 or 2 mg, pioglitazone 15 mg and metformin 500 mg tablets, for type 2 diabetes when diet, exercise and treatment with one or two medicines are not enough.","S.O. 4711(E)",a8,a1.$2("glimepiride",A.f([1,2],j))&&a1.$2(a9,A.f([15],j))&&a1.$2(b0,A.f([500],j)))
k=A.f(["glibenclamide","metformin","pioglitazone"],r)
a2.$5$fits(k,"Only as glibenclamide 5 mg, slow-release metformin 500 mg and pioglitazone 15 mg, for type 2 diabetes when diet, exercise and treatment with one or two medicines are not enough.","S.O. 4712(E)",a8,a1.$2("glibenclamide",A.f([5],j))&&a1.$2(a9,A.f([15],j))&&a1.$2(b0,A.f([500],j))&&b1.a.gaf())
for(c=0;c<2;++c){k=B.aH[c]
a3=k.a
i=A.f(["naproxen",a3],r)
h=a1.$2("naproxen",k.b)&&a1.$2(a3,B.a_)
a2.$6$adults$fits(i,"Only with enteric-coated naproxen, for arthritis in adults at risk of a stomach ulcer from painkillers.",k.c,"2024-08-12",!0,h)}if(b1.a.b.length===2&&a1.$2("amoxicillin",A.f([250],j))&&a1.$2("clavulan",A.f([62.5],j))&&b1.a.gO()!=="liquid")o.$5(B.f,"Amoxicillin 250 mg + Potassium Clavulanate Diluted 62.5 mg","This strength is allowed as a suspension only.","S.O. 4709(E)",a8)
if(q&&b1.a.gbD()&&B.b.H(b1.a.b,$.kR().gbw()))o.$5(B.f,"Fixed dose combinations of Corticosteroids with any other drug for internal use","Such combinations are prohibited, apart from inhalers and one combination of deflazacort with tamsulosin.","G.S.R. 255(E)","2021-04-07")
B.b.aB(p,new A.hi())
return p},
aU:function aU(a,b){this.a=a
this.b=b},
as:function as(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bl:function bl(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fv:function fv(){},
fs:function fs(){},
fu:function fu(){},
aX:function aX(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.x=_.w=_.r=_.f=_.e=_.d=$},
fa:function fa(a){this.a=a},
fb:function fb(){},
fw:function fw(a){this.a=a},
fx:function fx(){},
fy:function fy(a,b){this.a=a
this.b=b},
fz:function fz(a,b){this.a=a
this.b=b},
fI:function fI(a){this.a=a},
he:function he(a){this.a=a},
hj:function hj(a){this.a=a},
hk:function hk(a){this.a=a},
hh:function hh(){},
hl:function hl(a){this.a=a},
hf:function hf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hg:function hg(){},
hi:function hi(){},
cS(a){return A.bO(a.toLowerCase(),$.kQ(),t.A.a(t.L.a(new A.hb())),null)},
iq(a){var s,r,q=a.toLowerCase(),p=A.h("\\btab",!0,!1,!1),o=p.b.test(q)
p=A.h("\\bcap(s\\b|su|ul|\\b)",!0,!1,!1)
s=p.b.test(q)
p=A.h("vaginal|\\bkit\\b|combikit|inhal|rotacap|cutaneous",!0,!1,!1)
if(!p.b.test(q))p=o&&s
else p=!0
if(p)return"other"
if(o)return"tablet"
if(s)return"capsule"
r=A.h("injection|syrup|suspension|cream|ointment|\\bgel\\b|drop|powder|solution|lotion|respul|spray|sachet|granules|liquid|soap|shampoo|infusion|vaccine|insulin|tonic|strip|lozenge|wash|w/w|w/v|suppositor|pessary|patch|film|foam|emulsion|paste|implant|elixir|lyophilisate|chewing gum|stick|\\boil\\b|\\bring\\b|delivery system|nebuli|bathing",!0,!1,!1)
return r.b.test(q)?"other":"tablet"},
hb:function hb(){},
jV(a,b){return J.hT(a,new A.fF(b))},
lo(a){var s,r,q,p,o,n,m=B.a.L(A.cS(a),A.h("\\s+",!0,!1,!1)),l=A.w(m),k=l.h("x<1>"),j=A.P(new A.x(m,l.h("o(1)").a(new A.en()),k),k.h("c.E"))
for(m=B.p.ga2(),l=m.$ti,m=new A.av(m.a(),l.h("av<1>")),l=l.c;m.i();){k=m.b
if(k==null)k=l.a(k)
s=k.a
r=k.b
for(k=j.length,q=0;q<j.length;j.length===k||(0,A.I)(j),++q){p=j[q]
if(!A.jV(s,p))continue
o=new A.ep()
A.h("\\b("+J.cV(r,new A.eo(),t.N).v(0,"|")+")",!0,!1,!1)
m=A.f([],t.s)
for(l=j.length,q=0;q<j.length;j.length===l||(0,A.I)(j),++q){n=j[q]
if(!o.$1(n))m.push(n)}return new A.dj(p)}}return new A.dj(null)},
fF:function fF(a){this.a=a},
dj:function dj(a){this.b=a},
en:function en(){},
ep:function ep(){},
eq:function eq(a){this.a=a},
eo:function eo(){},
nx(){var s=new A.h7()
v.G.site={use:A.dW(new A.h2()),read:A.dW(new A.h3()),search:A.dW(new A.h4()),medicine:A.dW(new A.h5(s)),symptom:A.dW(new A.h6(s))}},
nM(a){var s,r,q,p,o,n,m
$.mS=A.j1(a)
$.mP=A.iP(a)
$.ft.br(0)
for(s=$.hR().a,s=new A.bg(s,s.r,s.e,A.l(s).h("bg<1>")),r=t.s,q=t.dG,p=t.e;s.i();){o=s.d
n=A.kc(new A.H(A.f(o.split("|"),r),q.a(A.k7()),p))
m=$.ft.j(0,n)
if(m==null){m=A.f([],r)
$.ft.q(0,n,m)
n=m}else n=m
B.b.n(n,o)}},
mY(a){var s,r,q,p,o,n=A.f([],t.E),m=new A.a1(""),l=t.s,k=A.f([],l)
for(s=a.length,r=!1,q=0;q<s;++q){p=a[q]
if(r)if(p!=='"'){m.a+=p
r=!0}else{o=q+1
r=o<s&&a[o]==='"'
if(r){if(!(o<s))return A.d(a,o)
m.a+=a[o]
q=o}}else{r=p==='"'
if(!r)if(p===","||p==="\n"){B.b.n(k,B.a.J(m.m(0)))
m.a=""
if(p==="\n"){B.b.n(n,k)
k=A.f([],l)}}else m.a+=p}}if(m.a.length!==0||k.length!==0){l=A.P(k,t.N)
l.push(B.a.J(m.m(0)))
B.b.n(n,l)}return n},
nz(a){var s,r,q,p,o,n,m=A.mY(B.a.av(a,"\ufeff",""))
if(m.length===0)return B.e
s=B.b.bz(B.b.gI(m),new A.ha())
if(s<0)return B.e
r=A.ej(t.N)
for(q=A.ah(m,1,null,A.w(m).c),p=q.$ti,q=new A.a2(q,q.gk(0),p.h("a2<z.E>")),p=p.h("z.E");q.i();){o=q.d
if(o==null)o=p.a(o)
n=J.X(o)
if(n.gk(o)>s&&n.j(o,s).length!==0){o=n.j(o,s)
n=A.h("\\s+",!0,!1,!1)
r.n(0,A.t(o,n," "))}}r=A.P(r,r.$ti.c)
return r},
nD(a){var s,r,q,p,o,n,m=$.kL().cv(a,40),l=A.f([],t.J)
for(s=m.a,r=s.length,q=t.N,p=t.K,o=0;o<s.length;s.length===r||(0,A.I)(s),++o){n=s[o]
l.push(A.F(["name",n.b,"guess",n.a],q,p))}return A.F(["total",m.b,"hits",l],q,t.z)},
dZ(a9){var s=0,r=A.b2(t.P),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$dZ=A.b3(function(b0,b1){if(b0===1){o.push(b1)
s=p}for(;;)switch(s){case 0:a7=$.jU.j(0,a9)
if(a7!=null){q=a7
s=1
break}s=3
return A.ac(A.dY(a9),$async$dZ)
case 3:i=b1
h=new A.bb(Date.now(),0,!1)
n=!0
m=A.f([],t.X)
g=t.N,f=J.cT(t.j.a(i.j(0,"missing")),g),f=A.ah(f,0,A.b4(4,"count",t.S),f.$ti.h("u.E")),e=f.$ti,f=new A.a2(f,f.gk(0),e.h("a2<z.E>")),e=e.h("z.E")
case 4:if(!f.i()){s=5
break}d=f.d
l=d==null?e.a(d):d
p=7
s=10
return A.ac(A.hM(l),$async$dZ)
case 10:k=b1
j=null
if(k!=null){j=k
J.e0(m,j)}p=2
s=9
break
case 7:p=6
a8=o.pop()
n=!1
s=9
break
case 6:s=2
break
case 9:s=4
break
case 5:f=A.ab(g,t.z)
f.q(0,"name",a9)
f.q(0,"guides",B.d)
f.q(0,"india",B.d)
f.q(0,"indiaParts",B.d)
e=A.f([],t.J)
for(d=A.iy(A.i0(A.iq(a9),"x",a9)),b=d.length,a=t.K,a0=t.s,a1=t.bJ,a2=0;a2<d.length;d.length===b||(0,A.I)(d),++a2){a3=d[a2]
a4=a3.gcQ()
a5=new A.ci(A.f(a3.e.split("-"),a0),a1).v(0,"-")
a6=a3.a
a6=a6===B.h||a6===B.F
e.push(A.F(["text",a4+". "+a3.c+" Notification: "+a3.d+", dated "+a5+". It names: "+a3.b+".","serious",a6],g,a))}f.q(0,"alerts",e)
f.q(0,"read",""+A.j3(h)+"-"+A.j4(h)+"-"+A.j5(h))
f.q(0,"wikipedia",m)
f.M(0,i)
if(n)$.jU.q(0,a9,f)
q=f
s=1
break
case 1:return A.b0(q,r)
case 2:return A.b_(o.at(-1),r)}})
return A.b1($async$dZ,r)},
e_(a){var s=0,r=A.b2(t.P),q,p,o,n
var $async$e_=A.b3(function(b,c){if(b===1)return A.b_(c,r)
for(;;)switch(s){case 0:o=new A.hs()
s=3
return A.ac(o.$2(a,null),$async$e_)
case 3:n=c
s=n==null?4:5
break
case 4:p=A.nE(a)
s=p!=null?6:7
break
case 6:s=8
return A.ac(o.$2(p,p),$async$e_)
case 8:n=c
case 7:case 5:q=n==null?A.F(["total",0,"hits",B.d],t.N,t.z):n
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$e_,r)},
mZ(a,b){var s,r,q,p,o,n,m,l=new A.fK(),k=A.h("\\s+",!0,!1,!1),j=B.a.L(A.t(a,k," "),A.h("(?<=[.;:\u2022])\\s+(?=[A-Z\u2022(])",!0,!1,!1))
k=t.N
s=A.ej(k)
for(r=b.length,q=A.w(j),p=q.h("o(1)"),q=q.h("x<1>"),o=0;o<b.length;b.length===r||(0,A.I)(b),++o){n=A.ed(new A.x(j,p.a(new A.fL(l.$1(b[o]))),q),k)
if(n==null)return null
s.n(0,n)}k=A.w(b)
r=k.h("bY<1,a>")
k=A.P(new A.bY(b,k.h("c<a>(1)").a(new A.fM()),r),r.h("c.E"))
m=l.$1(k)
k=s.$ti
return A.bO(new A.bc(s,k.h("a(1)").a(new A.fN(m)),k.h("bc<1,a>")).v(0," "),m,t.A.a(t.L.a(new A.fO())),null)},
h7:function h7(){},
h8:function h8(){},
h2:function h2(){},
h3:function h3(){},
h4:function h4(){},
h5:function h5(a){this.a=a},
h6:function h6(a){this.a=a},
ha:function ha(){},
hs:function hs(){},
hu:function hu(){},
hv:function hv(){},
hw:function hw(){},
hx:function hx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ht:function ht(){},
fK:function fK(){},
fL:function fL(a){this.a=a},
fM:function fM(){},
fN:function fN(a){this.a=a},
fO:function fO(){},
nC(a){var s,r,q,p,o,n=A.h("[^a-z0-9]+",!0,!1,!1),m=" "+A.t(a.toLowerCase(),n," ")+" ",l=A.f([],t.E)
for(n=$.kN(),s=n.length,r=0;r<n.length;n.length===s||(0,A.I)(n),++r){q=n[r]
p=q.a
if(!p.b.test(m))continue
m=A.t(m,p," ")
B.b.n(l,q.b)}n=A.f([],t.s)
s=$.kD()
s=A.t(m,s," ").split(" ")
q=s.length
r=0
for(;r<q;++r){o=s[r]
if(o.length>2)n.push(o)}return new A.cB(n,l)},
nE(a){var s,r,q,p,o,n,m,l,k,j,i={}
i.a=!1
s=A.f([],t.s)
for(r=B.a.L(a.toLowerCase(),A.h("[^a-z0-9]+",!0,!1,!1)),q=r.length,p=t.Q,o=t.U,n=t.N,m=0;m<r.length;r.length===q||(0,A.I)(r),++m){l=r[m]
if(l.length<5||B.b.u(B.w,l))s.push(l)
else{k=A.ed(new A.x(B.w,p.a(new A.hp(l)),o),n)
j={}
j.a=null
if(k!=null){j.a=k
s.push(new A.hq(i,j).$0())}else s.push(l)}}return i.a?B.b.v(s," "):null},
nk(a){var s=new A.fT(),r=t.L,q=t.A
return s.$3(s.$3(s.$3(s.$3(s.$3(A.bO(s.$3(s.$3(s.$3(A.bO(s.$3(s.$3(s.$3(a,"\\bhay fever","hayfever"),"\\bfever blisters?","coldsore"),"\\bjock itch","jockitch"),A.h("\\b(typhoid|enteric|yellow|rheumatic|dengue|scarlet|paratyphoid|q)[ -]*(\\([^)]*\\))?[ -]*fever",!1,!1,!1),q.a(r.a(new A.fR())),null),"\\bpulmonary (arterial |osterial )?hypertension","pulmonaryhypertension"),"\\b(intra-?)?ocular (hypertension|pressure)|\\bhypertension of the eye","eyehypertension"),"\\b(portal|intracranial) hypertension","otherhypertension"),A.h("(?<!(treatment|management|therapy|control) (of|in) (\\w+ )?)\\b(patients?|adults?|people|individuals|those|children|and older) with (established |known |underlying )?(type[ -]*\\w+ )?(diabetes( mellitus)?|hypertension)",!1,!1,!1),q.a(r.a(new A.fS())),null),"\\bdiabetes insipidus","insipidus"),"\\bhypoglyc[a]?emi(a|c (reactions?|episodes?|coma|attacks?))","lowsugar"),"\\b(?<!anti[- ]?)diabetic(?! mellitus)","withdiabetes"),"\\brespiratory depression","slowbreathing"),"\\b(not (indicated|recommended|approved|intended|to be (used|given|prescribed)|for( use)?)|contra-?indicated|without|excluding|except|other than|gentler on|rarely causes)\\b[^.;]*"," ")},
nt(a,b){var s,r,q,p,o,n,m=$.kE()
if(m.b.test(a))return!1
a=A.nk(a)
for(m=b.a0(0,a),m=new A.aI(m.a,m.b,m.c),s=t.F;m.i();){r=m.d
q=(r==null?s.a(r):r).b.index
p=B.a.p(a,q>260?q-260:0,q)
o=A.lg($.kJ().a0(0,p),s)
if(o!=null){q=$.kH()
n=B.a.V(p,o.b.index)
q=!q.b.test(n)}else q=!1
if(q)return!0}return!1},
iP(a){var s=t.N
s=new A.d_(A.ab(s,t.a),A.ab(s,t.y))
s.bS(a)
return s},
hp:function hp(a){this.a=a},
hq:function hq(a,b){this.a=a
this.b=b},
fT:function fT(){},
fU:function fU(a){this.a=a},
fR:function fR(){},
fS:function fS(){},
d_:function d_(a,b){this.a=a
this.b=b},
e5:function e5(){},
e6:function e6(a){this.a=a},
kk(a){return v.mangledGlobalNames[a]},
nJ(a){throw A.U(A.iY(a),new Error())},
bP(){throw A.U(A.iY(""),new Error())},
cR(a){var s=0,r=A.b2(t.g6),q,p,o,n
var $async$cR=A.b3(function(b,c){if(b===1)return A.b_(c,r)
for(;;)switch(s){case 0:s=3
return A.ac(A.ke(A.fp(v.G.fetch(a.m(0),{referrerPolicy:"no-referrer",credentials:"omit"})),t.m).bJ(B.v),$async$cR)
case 3:p=c
o=A
n=A.C(p.status)
s=4
return A.ac(A.ke(A.fp(p.text()),t.N).bJ(B.v),$async$cR)
case 4:q=new o.i(n,c)
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$cR,r)}},B={}
var w=[A,J,B]
var $={}
A.hW.prototype={}
J.A.prototype={
X(a,b){return a===b},
gD(a){return A.ce(a)},
m(a){return"Instance of '"+A.dw(a)+"'"},
gF(a){return A.bq(A.ie(this))}}
J.dc.prototype={
m(a){return String(a)},
gD(a){return a?519018:218159},
gF(a){return A.bq(t.y)},
$iB:1,
$io:1}
J.c1.prototype={
X(a,b){return null==b},
m(a){return"null"},
gD(a){return 0},
$iB:1,
$iR:1}
J.M.prototype={$iK:1}
J.aT.prototype={
gD(a){return 0},
m(a){return String(a)}}
J.dv.prototype={}
J.bk.prototype={}
J.am.prototype={
m(a){var s=a[$.km()]
if(s==null)s=a[$.hP()]
if(s==null)return this.bR(a)
return"JavaScript function for "+J.aO(s)},
$ibe:1}
J.bx.prototype={
gD(a){return 0},
m(a){return String(a)}}
J.by.prototype={
gD(a){return 0},
m(a){return String(a)}}
J.v.prototype={
ap(a,b){return new A.aC(a,A.w(a).h("@<1>").A(b).h("aC<1,2>"))},
n(a,b){A.w(a).c.a(b)
a.$flags&1&&A.ad(a,29)
a.push(b)},
cL(a,b){a.$flags&1&&A.ad(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.i2(b,null))
return a.splice(b,1)[0]},
M(a,b){var s
A.w(a).h("c<1>").a(b)
a.$flags&1&&A.ad(a,"addAll",2)
if(Array.isArray(b)){this.bX(a,b)
return}for(s=J.D(b);s.i();)a.push(s.gl())},
bX(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.V(a))
for(r=0;r<s;++r)a.push(b[r])},
a6(a,b,c){var s=A.w(a)
return new A.H(a,s.A(c).h("1(2)").a(b),s.h("@<1>").A(c).h("H<1,2>"))},
v(a,b){var s,r=A.di(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.q(r,s,A.n(a[s]))
return r.join(b)},
ad(a){return this.v(a,"")},
P(a,b){return A.ah(a,b,null,A.w(a).c)},
cJ(a,b){var s,r,q
A.w(a).h("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.O())
if(0>=s)return A.d(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.V(a))}return r},
C(a,b){if(!(b>=0&&b<a.length))return A.d(a,b)
return a[b]},
gI(a){if(a.length>0)return a[0]
throw A.e(A.O())},
gb0(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.O())},
gU(a){var s=a.length
if(s===1){if(0>=s)return A.d(a,0)
return a[0]}if(s===0)throw A.e(A.O())
throw A.e(A.da())},
H(a,b){var s,r
A.w(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.V(a))}return!1},
aq(a,b){var s,r
A.w(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.V(a))}return!0},
aB(a,b){var s,r,q,p,o,n=A.w(a)
n.h("b(1,1)?").a(b)
a.$flags&2&&A.ad(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.mB()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.cZ()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.bM(b,2))
if(p>0)this.cf(a,p)},
ag(a){return this.aB(a,null)},
cf(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
u(a,b){var s
for(s=0;s<a.length;++s)if(J.a6(a[s],b))return!0
return!1},
gB(a){return a.length===0},
gT(a){return a.length!==0},
m(a){return A.hV(a,"[","]")},
gt(a){return new J.b8(a,a.length,A.w(a).h("b8<1>"))},
gD(a){return A.ce(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.ad(a,"set length","change the length of")
if(b<0)throw A.e(A.a0(b,0,null,"newLength",null))
if(b>a.length)A.w(a).c.a(null)
a.length=b},
j(a,b){A.C(b)
if(!(b>=0&&b<a.length))throw A.e(A.dX(a,b))
return a[b]},
q(a,b,c){A.w(a).c.a(c)
a.$flags&2&&A.ad(a)
if(!(b>=0&&b<a.length))throw A.e(A.dX(a,b))
a[b]=c},
bz(a,b){var s
A.w(a).h("o(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$im:1,
$ic:1,
$ij:1}
J.db.prototype={
cU(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dw(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.ee.prototype={}
J.b8.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.I(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iy:1}
J.bw.prototype={
Y(a,b){var s
A.jL(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gar(b)
if(this.gar(a)===s)return 0
if(this.gar(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gar(a){return a===0?1/a<0:a<0},
cM(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.bC(""+a+".round()"))},
cN(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
cT(a,b){var s
if(b>20)throw A.e(A.a0(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gar(a))return"-"+s
return s},
m(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ae(a,b){return a+b},
ai(a,b){return a-b},
az(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bl(a,b){return(a|0)===a?a/b|0:this.cm(a,b)},
cm(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.bC("Result of truncating division is "+A.n(s)+": "+A.n(a)+" ~/ "+b))},
aR(a,b){var s
if(a>0)s=this.bk(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
ck(a,b){if(0>b)throw A.e(A.k1(b))
return this.bk(a,b)},
bk(a,b){return b>31?0:a>>>b},
gF(a){return A.bq(t.r)},
$iaf:1,
$iq:1,
$ia5:1}
J.c0.prototype={
gF(a){return A.bq(t.S)},
$iB:1,
$ib:1}
J.dd.prototype={
gF(a){return A.bq(t.i)},
$iB:1}
J.aR.prototype={
ao(a,b,c){var s=b.length
if(c>s)throw A.e(A.a0(c,0,s,null,null))
return new A.dS(b,a,c)},
a0(a,b){return this.ao(a,b,0)},
av(a,b,c){return A.iz(a,b,c,0)},
L(a,b){var s
if(typeof b=="string")return A.f(a.split(b),t.s)
else{if(b instanceof A.aS){s=b.e
s=!(s==null?b.e=b.c1():s)}else s=!1
if(s)return A.f(a.split(b.b),t.s)
else return this.c4(a,b)}},
a3(a,b,c,d){var s=A.cg(b,c,a.length)
return A.iA(a,b,s,d)},
c4(a,b){var s,r,q,p,o,n,m=A.f([],t.s)
for(s=J.iG(b,a),s=s.gt(s),r=0,q=1;s.i();){p=s.gl()
o=p.gah()
n=p.ga1()
q=n-o
if(q===0&&r===o)continue
B.b.n(m,this.p(a,r,o))
r=n}if(r<a.length||q>0)B.b.n(m,this.V(a,r))
return m},
G(a,b,c){var s
if(c<0||c>a.length)throw A.e(A.a0(c,0,a.length,null,null))
s=c+b.length
if(s>a.length)return!1
return b===a.substring(c,s)},
E(a,b){return this.G(a,b,0)},
p(a,b,c){return a.substring(b,A.cg(b,c,a.length))},
V(a,b){return this.p(a,b,null)},
J(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.d(p,0)
if(p.charCodeAt(0)===133){s=J.ll(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.d(p,r)
q=p.charCodeAt(r)===133?J.lm(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
b2(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.O)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cI(a,b,c){var s=b-a.length
if(s<=0)return a
return this.b2(c,s)+a},
ac(a,b,c){var s
if(c<0||c>a.length)throw A.e(A.a0(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
cD(a,b){return this.ac(a,b,0)},
cF(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.e(A.a0(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
u(a,b){return A.nF(a,b,0)},
Y(a,b){var s
A.k(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
m(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gF(a){return A.bq(t.N)},
gk(a){return a.length},
j(a,b){A.C(b)
if(!(b>=0&&b<a.length))throw A.e(A.dX(a,b))
return a[b]},
$iB:1,
$iaf:1,
$idu:1,
$ia:1}
A.aJ.prototype={
gt(a){return new A.bS(J.D(this.gW()),A.l(this).h("bS<1,2>"))},
gk(a){return J.ae(this.gW())},
gB(a){return J.hU(this.gW())},
gT(a){return J.iI(this.gW())},
P(a,b){var s=A.l(this)
return A.iQ(J.e3(this.gW(),b),s.c,s.y[1])},
C(a,b){return A.l(this).y[1].a(J.cU(this.gW(),b))},
gI(a){return A.l(this).y[1].a(J.bQ(this.gW()))},
gU(a){return A.l(this).y[1].a(J.bR(this.gW()))},
u(a,b){return J.e1(this.gW(),b)},
m(a){return J.aO(this.gW())}}
A.bS.prototype={
i(){return this.a.i()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iy:1}
A.b9.prototype={
gW(){return this.a}}
A.cs.prototype={$im:1}
A.cr.prototype={
j(a,b){return this.$ti.y[1].a(J.b7(this.a,A.C(b)))},
q(a,b,c){var s=this.$ti
J.iF(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.kW(this.a,b)},
n(a,b){var s=this.$ti
J.e0(this.a,s.c.a(s.y[1].a(b)))},
$im:1,
$ij:1}
A.aC.prototype={
ap(a,b){return new A.aC(this.a,this.$ti.h("@<1>").A(b).h("aC<1,2>"))},
gW(){return this.a}}
A.dh.prototype={
m(a){return"LateInitializationError: "+this.a}}
A.eE.prototype={}
A.m.prototype={}
A.z.prototype={
gt(a){var s=this
return new A.a2(s,s.gk(s),A.l(s).h("a2<z.E>"))},
gB(a){return this.gk(this)===0},
gI(a){if(this.gk(this)===0)throw A.e(A.O())
return this.C(0,0)},
gU(a){var s=this
if(s.gk(s)===0)throw A.e(A.O())
if(s.gk(s)>1)throw A.e(A.da())
return s.C(0,0)},
u(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.a6(r.C(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.V(r))}return!1},
H(a,b){var s,r,q=this
A.l(q).h("o(z.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.C(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.V(q))}return!1},
v(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.n(p.C(0,0))
if(o!==p.gk(p))throw A.e(A.V(p))
for(r=s,q=1;q<o;++q){r=r+b+A.n(p.C(0,q))
if(o!==p.gk(p))throw A.e(A.V(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.n(p.C(0,q))
if(o!==p.gk(p))throw A.e(A.V(p))}return r.charCodeAt(0)==0?r:r}},
a6(a,b,c){var s=A.l(this)
return new A.H(this,s.A(c).h("1(z.E)").a(b),s.h("@<z.E>").A(c).h("H<1,2>"))},
P(a,b){return A.ah(this,b,null,A.l(this).h("z.E"))}}
A.a9.prototype={
a4(a,b,c,d){var s,r=this.b
A.az(r,"start")
s=this.c
if(s!=null){A.az(s,"end")
if(r>s)throw A.e(A.a0(r,0,s,"start",null))}},
gc5(){var s=J.ae(this.a),r=this.c
if(r==null||r>s)return s
return r},
gcl(){var s=J.ae(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.ae(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
C(a,b){var s=this,r=s.gcl()+b
if(b<0||r>=s.gc5())throw A.e(A.d8(b,s.gk(0),s,null,"index"))
return J.cU(s.a,r)},
P(a,b){var s,r,q=this
A.az(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bd(q.$ti.h("bd<1>"))
return A.ah(q.a,s,r,q.$ti.c)},
bI(a,b){var s,r,q,p=this
A.az(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.ah(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.ah(p.a,r,q,p.$ti.c)}},
cS(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.X(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.iU(0,n):J.iT(0,n)}r=A.di(s,m.C(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.q(r,q,m.C(n,o+q))
if(m.gk(n)<l)throw A.e(A.V(p))}return r},
bK(a){return this.cS(0,!0)}}
A.a2.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s,r=this,q=r.a,p=J.X(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.V(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.C(q,s);++r.c
return!0},
$iy:1}
A.bi.prototype={
gt(a){return new A.c5(J.D(this.a),this.b,A.l(this).h("c5<1,2>"))},
gk(a){return J.ae(this.a)},
gB(a){return J.hU(this.a)},
gI(a){return this.b.$1(J.bQ(this.a))},
gU(a){return this.b.$1(J.bR(this.a))},
C(a,b){return this.b.$1(J.cU(this.a,b))}}
A.bc.prototype={$im:1}
A.c5.prototype={
i(){var s=this,r=s.b
if(r.i()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iy:1}
A.H.prototype={
gk(a){return J.ae(this.a)},
C(a,b){return this.b.$1(J.cU(this.a,b))}}
A.x.prototype={
gt(a){return new A.cp(J.D(this.a),this.b,this.$ti.h("cp<1>"))}}
A.cp.prototype={
i(){var s,r
for(s=this.a,r=this.b;s.i();)if(r.$1(s.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iy:1}
A.bY.prototype={
gt(a){return new A.bZ(J.D(this.a),this.b,B.r,this.$ti.h("bZ<1,2>"))}}
A.bZ.prototype={
gl(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
i(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.i();){q.d=null
if(s.i()){q.c=null
p=J.D(r.$1(s.gl()))
q.c=p}else return!1}q.d=q.c.gl()
return!0},
$iy:1}
A.ck.prototype={
P(a,b){this.b.ae(0,A.cN(b))
return void 1},
gt(a){var s=this.a
return new A.cl(s.gt(s),this.b,A.l(this).h("cl<1>"))}}
A.e7.prototype={
gk(a){var s=this.a,r=B.c.ai(s.gk(s),this.b)
if(r>=0)return r
return 0},
P(a,b){this.b.ae(0,A.cN(b))
return void 1},
$im:1}
A.cl.prototype={
i(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.i()
this.b=0
return s.i()},
gl(){return this.a.gl()},
$iy:1}
A.bd.prototype={
gt(a){return B.r},
gB(a){return!0},
gk(a){return 0},
gI(a){throw A.e(A.O())},
gU(a){throw A.e(A.O())},
C(a,b){throw A.e(A.a0(b,0,0,"index",null))},
u(a,b){return!1},
H(a,b){this.$ti.h("o(1)").a(b)
return!1},
P(a,b){A.az(b,"count")
return this}}
A.bW.prototype={
i(){return!1},
gl(){throw A.e(A.O())},
$iy:1}
A.cb.prototype={
gaI(){var s,r
for(s=J.D(this.a);s.i();){r=s.gl()
if(r!=null)return r}return null},
gB(a){return this.gaI()==null},
gT(a){return this.gaI()!=null},
gI(a){var s=this.gaI()
return s==null?A.a4(A.O()):s},
gt(a){return new A.cc(J.D(this.a),this.$ti.h("cc<1>"))}}
A.cc.prototype={
i(){var s,r
this.b=null
for(s=this.a;s.i();){r=s.gl()
if(r!=null){this.b=r
return!0}}return!1},
gl(){var s=this.b
return s==null?A.a4(A.O()):s},
$iy:1}
A.c_.prototype={
gk(a){return J.ae(this.a)},
gB(a){return J.hU(this.a)},
gT(a){return J.iI(this.a)},
gI(a){return new A.i(this.b,J.bQ(this.a))},
gU(a){return new A.i(this.b,J.bR(this.a))},
C(a,b){return new A.i(b+this.b,J.cU(this.a,b))},
u(a,b){var s,r,q=null,p=null,o=!1,n=b.a
if(A.fB(n)){A.C(n)
s=b.b
o=n>=this.b
p=s
q=n}if(o){if(typeof q!=="number")return q.ai()
o=J.e3(this.a,q-this.b)
r=o.gt(o)
return r.i()&&J.a6(r.gl(),p)}return!1},
P(a,b){J.e3(this.a,A.cN(b))
b.ae(0,this.b)
return void 1},
gt(a){return new A.a8(J.D(this.a),this.b,A.l(this).h("a8<1>"))}}
A.bV.prototype={
u(a,b){var s,r,q,p=null,o=null,n=!1,m=b.a
if(A.fB(m)){A.C(m)
s=b.b
n=m>=this.b
o=s
p=m}if(n){if(typeof p!=="number")return p.ai()
r=p-this.b
n=this.a
q=J.X(n)
return r<q.gk(n)&&J.a6(q.C(n,r),o)}return!1},
P(a,b){J.e3(this.a,A.cN(b))
B.c.ae(this.b,b)
return void 1},
$im:1}
A.a8.prototype={
i(){if(++this.c>=0&&this.a.i())return!0
this.c=-2
return!1},
gl(){var s=this.c
return s>=0?new A.i(this.b+s,this.a.gl()):A.a4(A.O())},
$iy:1}
A.J.prototype={
sk(a,b){throw A.e(A.bC("Cannot change the length of a fixed-length list"))},
n(a,b){A.ap(a).h("J.E").a(b)
throw A.e(A.bC("Cannot add to a fixed-length list"))}}
A.ci.prototype={
gk(a){return J.ae(this.a)},
C(a,b){var s=this.a,r=J.X(s)
return r.C(s,r.gk(s)-1-b)}}
A.cL.prototype={}
A.i.prototype={$r:"+(1,2)",$s:1}
A.cA.prototype={$r:"+guess,name(1,2)",$s:2}
A.bF.prototype={$r:"+hits,total(1,2)",$s:3}
A.cB.prototype={$r:"+other,said(1,2)",$s:4}
A.r.prototype={$r:"+(1,2,3)",$s:5}
A.bv.prototype={
gB(a){return this.gk(this)===0},
m(a){return A.hZ(this)},
ga2(){return new A.bG(this.ct(),A.l(this).h("bG<a_<1,2>>"))},
ct(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$ga2(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gK(),o=o.gt(o),n=A.l(s),m=n.y[1],n=n.h("a_<1,2>")
case 2:if(!o.i()){r=3
break}l=o.gl()
k=s.j(0,l)
r=4
return a.b=new A.a_(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iN:1}
A.a7.prototype={
gk(a){return this.b.length},
gbd(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
R(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.R(b))return null
return this.b[this.a[b]]},
N(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbd()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gK(){return new A.cu(this.gbd(),this.$ti.h("cu<1>"))}}
A.cu.prototype={
gk(a){return this.a.length},
gB(a){return 0===this.a.length},
gT(a){return 0!==this.a.length},
gt(a){var s=this.a
return new A.bn(s,s.length,this.$ti.h("bn<1>"))}}
A.bn.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iy:1}
A.ar.prototype={
aa(){var s=this,r=s.$map
if(r==null){r=new A.c2(s.$ti.h("c2<1,2>"))
A.k8(s.a,r)
s.$map=r}return r},
R(a){return this.aa().R(a)},
j(a,b){return this.aa().j(0,b)},
N(a,b){this.$ti.h("~(1,2)").a(b)
this.aa().N(0,b)},
gK(){var s=this.aa()
return new A.Z(s,A.l(s).h("Z<1>"))},
gk(a){return this.aa().a}}
A.bT.prototype={
n(a,b){A.l(this).c.a(b)
A.l4()}}
A.bU.prototype={
gk(a){return this.b},
gB(a){return this.b===0},
gT(a){return this.b!==0},
gt(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bn(s,s.length,r.$ti.h("bn<1>"))},
u(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cj.prototype={}
A.eG.prototype={
Z(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.cd.prototype={
m(a){return"Null check operator used on a null value"}}
A.de.prototype={
m(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dC.prototype={
m(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.eD.prototype={
m(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bX.prototype={}
A.cD.prototype={
m(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ian:1}
A.aP.prototype={
m(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.kl(r==null?"unknown":r)+"'"},
$ibe:1,
gcY(){return this},
$C:"$1",
$R:1,
$D:null}
A.d0.prototype={$C:"$0",$R:0}
A.d1.prototype={$C:"$2",$R:2}
A.dA.prototype={}
A.dz.prototype={
m(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.kl(s)+"'"}}
A.bu.prototype={
X(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bu))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.ix(this.a)^A.ce(this.$_target))>>>0},
m(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dw(this.a)+"'")}}
A.dx.prototype={
m(a){return"RuntimeError: "+this.a}}
A.aE.prototype={
gk(a){return this.a},
gB(a){return this.a===0},
gK(){return new A.Z(this,A.l(this).h("Z<1>"))},
ga2(){return new A.aF(this,A.l(this).h("aF<1,2>"))},
R(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
M(a,b){A.l(this).h("N<1,2>").a(b).N(0,new A.ef(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cE(b)},
cE(a){var s,r,q=this.d
if(q==null)return null
s=this.ca(q,a)
r=this.aZ(s,a)
if(r<0)return null
return s[r].b},
q(a,b,c){var s,r,q,p,o,n,m=this,l=A.l(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.b3(s==null?m.b=m.aM():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.b3(r==null?m.c=m.aM():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.aM()
p=m.aY(b)
o=q[p]
if(o==null)q[p]=[m.aN(b,c)]
else{n=m.aZ(o,b)
if(n>=0)o[n].b=c
else o.push(m.aN(b,c))}}},
bF(a,b){var s,r,q=this,p=A.l(q)
p.c.a(a)
p.h("2()").a(b)
if(q.R(a)){s=q.j(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.q(0,a,r)
return r},
cK(a,b){var s=this.ce(this.b,b)
return s},
br(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aL()}},
N(a,b){var s,r,q=this
A.l(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.V(q))
s=s.c}},
b3(a,b,c){var s,r=A.l(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aN(b,c)
else s.b=c},
ce(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cn(s)
delete a[b]
return s.b},
aL(){this.r=this.r+1&1073741823},
aN(a,b){var s=this,r=A.l(s),q=new A.ei(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.aL()
return q},
cn(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.aL()},
aY(a){return J.aA(a)&1073741823},
ca(a,b){return a[this.aY(b)]},
aZ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a6(a[r].a,b))return r
return-1},
m(a){return A.hZ(this)},
aM(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ihY:1}
A.ef.prototype={
$2(a,b){var s=this.a,r=A.l(s)
s.q(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.l(this.a).h("~(1,2)")}}
A.ei.prototype={}
A.Z.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var s=this.a
return new A.bg(s,s.r,s.e,this.$ti.h("bg<1>"))},
u(a,b){return this.a.R(b)}}
A.bg.prototype={
gl(){return this.d},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.V(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iy:1}
A.bh.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c4(s,s.r,s.e,this.$ti.h("c4<1>"))}}
A.c4.prototype={
gl(){return this.d},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.V(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iy:1}
A.aF.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var s=this.a
return new A.bf(s,s.r,s.e,this.$ti.h("bf<1,2>"))}}
A.bf.prototype={
gl(){var s=this.d
s.toString
return s},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.V(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a_(s.a,s.b,r.$ti.h("a_<1,2>"))
r.c=s.c
return!0}},
$iy:1}
A.c2.prototype={
aY(a){return A.nc(a)&1073741823},
aZ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a6(a[r].a,b))return r
return-1}}
A.fX.prototype={
$1(a){return this.a(a)},
$S:13}
A.fY.prototype={
$2(a,b){return this.a(a,b)},
$S:40}
A.fZ.prototype={
$1(a){return this.a(A.k(a))},
$S:24}
A.ai.prototype={
m(a){return this.bo(!1)},
bo(a){var s,r,q,p,o,n=this.c8(),m=this.aJ(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.d(m,q)
o=m[q]
l=a?l+A.j7(o):l+A.n(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
c8(){var s,r=this.$s
while($.fc.length<=r)B.b.n($.fc,null)
s=$.fc[r]
if(s==null){s=this.c0()
B.b.q($.fc,r,s)}return s},
c0(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.q(k,q,r[s])}}k=A.ln(k,!1,t.K)
k.$flags=3
return k}}
A.aL.prototype={
aJ(){return[this.a,this.b]},
X(a,b){if(b==null)return!1
return b instanceof A.aL&&this.$s===b.$s&&J.a6(this.a,b.a)&&J.a6(this.b,b.b)},
gD(a){return A.i1(this.$s,this.a,this.b,B.l)}}
A.bE.prototype={
aJ(){return[this.a,this.b,this.c]},
X(a,b){var s=this
if(b==null)return!1
return b instanceof A.bE&&s.$s===b.$s&&J.a6(s.a,b.a)&&J.a6(s.b,b.b)&&J.a6(s.c,b.c)},
gD(a){var s=this
return A.i1(s.$s,s.a,s.b,s.c)}}
A.aS.prototype={
m(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbe(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.iW(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
c1(){var s,r=this.a
if(!B.a.u(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
S(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cv(s)},
cC(a){A.k(a)
return this.b.test(a)},
ao(a,b,c){var s=b.length
if(c>s)throw A.e(A.a0(c,0,s,null,null))
return new A.dG(this,b,c)},
a0(a,b){return this.ao(0,b,0)},
bb(a,b){var s,r=this.gbe()
if(r==null)r=A.aZ(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cv(s)},
$idu:1,
$ich:1}
A.cv.prototype={
gah(){return this.b.index},
ga1(){var s=this.b
return s.index+s[0].length},
j(a,b){var s
A.C(b)
s=this.b
if(!(b<s.length))return A.d(s,b)
return s[b]},
$iay:1,
$ibj:1}
A.dG.prototype={
gt(a){return new A.aI(this.a,this.b,this.c)}}
A.aI.prototype={
gl(){var s=this.d
return s==null?t.F.a(s):s},
i(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.bb(l,s)
if(p!=null){m.d=p
o=p.ga1()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.d(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.d(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iy:1}
A.cn.prototype={
ga1(){return this.a+this.c.length},
j(a,b){A.C(b)
if(b!==0)throw A.e(A.i2(b,null))
return this.c},
$iay:1,
gah(){return this.a}}
A.dS.prototype={
gt(a){return new A.dT(this.a,this.b,this.c)},
gI(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.cn(r,s)
throw A.e(A.O())}}
A.dT.prototype={
i(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.cn(s,o)
q.c=r===q.c?r+1:r
return!0},
gl(){var s=this.d
s.toString
return s},
$iy:1}
A.bz.prototype={
gF(a){return B.fB},
$iB:1}
A.c8.prototype={
cb(a,b,c,d){var s=A.a0(b,0,c,d,null)
throw A.e(s)},
b7(a,b,c,d){if(b>>>0!==b||b>c)this.cb(a,b,c,d)}}
A.dk.prototype={
gF(a){return B.fC},
$iB:1}
A.a3.prototype={
gk(a){return a.length},
$iag:1}
A.c6.prototype={
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
q(a,b,c){A.jK(c)
a.$flags&2&&A.ad(a)
A.aM(b,a,a.length)
a[b]=c},
$im:1,
$ic:1,
$ij:1}
A.c7.prototype={
q(a,b,c){A.C(c)
a.$flags&2&&A.ad(a)
A.aM(b,a,a.length)
a[b]=c},
bP(a,b,c,d,e){var s,r,q
t.hb.a(d)
a.$flags&2&&A.ad(a,5)
s=a.length
this.b7(a,b,s,"start")
this.b7(a,c,s,"end")
if(b>c)A.a4(A.a0(b,0,c,null,null))
r=c-b
if(e<0)A.a4(A.aB(e,null))
if(16-e<r)A.a4(A.dy("Not enough elements"))
q=e!==0||16!==r?d.subarray(e,e+r):d
a.set(q,b)
return},
$im:1,
$ic:1,
$ij:1}
A.dl.prototype={
gF(a){return B.fD},
$iB:1}
A.dm.prototype={
gF(a){return B.fE},
$iB:1}
A.dn.prototype={
gF(a){return B.fF},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1}
A.dp.prototype={
gF(a){return B.fG},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1}
A.dq.prototype={
gF(a){return B.fH},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1}
A.dr.prototype={
gF(a){return B.fJ},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1}
A.ds.prototype={
gF(a){return B.fK},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1}
A.c9.prototype={
gF(a){return B.fL},
gk(a){return a.length},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1}
A.ca.prototype={
gF(a){return B.fM},
gk(a){return a.length},
j(a,b){A.C(b)
A.aM(b,a,a.length)
return a[b]},
$iB:1,
$ii6:1}
A.cw.prototype={}
A.cx.prototype={}
A.cy.prototype={}
A.cz.prototype={}
A.at.prototype={
h(a){return A.cI(v.typeUniverse,this,a)},
A(a){return A.jt(v.typeUniverse,this,a)}}
A.dM.prototype={}
A.dV.prototype={
m(a){return A.aj(this.a,null)}}
A.dL.prototype={
m(a){return this.a}}
A.cE.prototype={$iaG:1}
A.eP.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:18}
A.eO.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:23}
A.eQ.prototype={
$0(){this.a.$0()},
$S:9}
A.eR.prototype={
$0(){this.a.$0()},
$S:9}
A.fd.prototype={
bV(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.bM(new A.fe(this,b),0),a)
else throw A.e(A.bC("`setTimeout()` not found."))},
bq(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.e(A.bC("Canceling a timer."))}}
A.fe.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:2}
A.dH.prototype={
aT(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.aD(a)
else{s=r.a
if(q.h("aa<1>").b(a))s.b6(a)
else s.a9(a)}},
aU(a,b){var s
if(b==null)b=A.cY(a)
s=this.a
if(this.b)s.a_(new A.Y(a,b))
else s.aj(new A.Y(a,b))}}
A.fq.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.fr.prototype={
$2(a,b){this.a.$2(1,new A.bX(a,t.l.a(b)))},
$S:47}
A.fP.prototype={
$2(a,b){this.a(A.C(a),b)},
$S:35}
A.av.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
cg(a,b){var s,r,q
a=A.C(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
i(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.i()){o.b=s.gl()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.cg(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.jn
return!1}if(0>=p.length)return A.d(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.jn
throw n
return!1}if(0>=p.length)return A.d(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.dy("sync*"))}return!1},
d0(a){var s,r,q=this
if(a instanceof A.bG){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.n(r,q.a)
q.a=s
return 2}else{q.d=J.D(a)
return 2}},
$iy:1}
A.bG.prototype={
gt(a){return new A.av(this.a(),this.$ti.h("av<1>"))}}
A.Y.prototype={
m(a){return A.n(this.a)},
$iE:1,
ga8(){return this.b}}
A.ec.prototype={
$2(a,b){var s,r,q=this
A.aZ(a)
t.l.a(b)
s=q.a
r=--s.b
if(s.a!=null){s.a=null
s.d=a
s.c=b
if(r===0||q.c)q.d.a_(new A.Y(a,b))}else if(r===0&&!q.c){r=s.d
r.toString
s=s.c
s.toString
q.d.a_(new A.Y(r,s))}},
$S:30}
A.eb.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j=k.d
j.a(a)
o=k.a
s=--o.b
r=o.a
if(r!=null){J.iF(r,k.b,a)
if(J.a6(s,0)){q=A.f([],j.h("v<0>"))
for(o=r,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){p=o[m]
l=p
if(l==null)l=j.a(l)
J.e0(q,l)}k.c.a9(q)}}else if(J.a6(s,0)&&!k.f){q=o.d
q.toString
o=o.c
o.toString
k.c.a_(new A.Y(q,o))}},
$S(){return this.d.h("R(0)")}}
A.eF.prototype={
m(a){var s=this.b.m(0)
return"TimeoutException after "+s+": "+this.a}}
A.dJ.prototype={
aU(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.dy("Future already completed"))
s.aj(A.mA(a,b))},
bs(a){return this.aU(a,null)}}
A.cq.prototype={
aT(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.dy("Future already completed"))
s.aD(r.h("1/").a(a))}}
A.bm.prototype={
cG(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.aP(s,t.al.a(this.d),a.a,t.y,t.K)},
cB(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Y.b(q))p=l.ci(l,q,m,a.b,o,n,t.l)
else p=l.aP(l,t.x.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aN(s))){if((r.c&1)!==0)throw A.e(A.aB("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aB("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Q.prototype={
a7(a,b,c){var s,r,q,p=this.$ti
p.A(c).h("1/(2)").a(a)
s=$.G
if(s===B.i){if(b!=null&&!t.Y.b(b)&&!t.x.b(b))throw A.e(A.iJ(b,"onError",u.c))}else{r=p.c
a=s.bj(s,c.h("@<0/>").A(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.mV(b,s)}q=new A.Q(s,c.h("Q<0>"))
r=b==null?1:3
this.aC(new A.bm(q,r,a,b,p.h("@<1>").A(c).h("bm<1,2>")))
return q},
cP(a,b){return this.a7(a,null,b)},
bn(a,b,c){var s,r=this.$ti
r.A(c).h("1/(2)").a(a)
s=new A.Q($.G,c.h("Q<0>"))
this.aC(new A.bm(s,19,a,b,r.h("@<1>").A(c).h("bm<1,2>")))
return s},
cj(a){this.a=this.a&1|16
this.c=a},
ak(a){this.a=a.a&30|this.a&1
this.c=a.c},
aC(a){var s,r=this,q=r.a
if(q<=3){a.a=t.d.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aC(a)
return}r.ak(s)}q=r.b
q.ab(q,new A.eU(r,a))}},
bg(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.d.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bg(a)
return}m.ak(n)}l.a=m.an(a)
s=m.b
s.ab(s,new A.eY(l,m))}},
am(){var s=t.d.a(this.c)
this.c=null
return this.an(s)},
an(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
a9(a){var s,r=this
r.$ti.c.a(a)
s=r.am()
r.a=8
r.c=a
A.bD(r,s)},
c_(a){var s=this.am()
this.ak(a)
A.bD(this,s)},
a_(a){var s=this.am()
this.cj(a)
A.bD(this,s)},
aD(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("aa<1>").b(a)){this.b6(a)
return}this.bZ(a)},
bZ(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ab(s,new A.eW(r,a))},
b6(a){A.i8(this.$ti.h("aa<1>").a(a),this,!1)
return},
aj(a){var s
this.a^=2
s=this.b
s.ab(s,new A.eV(this,a))},
bJ(a){var s,r=this,q={}
if((r.a&24)!==0){q=new A.Q($.G,r.$ti)
q.aD(r)
return q}s=new A.Q($.G,r.$ti)
q.a=null
q.a=A.lB(a,new A.f3(s,a))
r.a7(new A.f4(q,r,s),new A.f5(q,s),t.b)
return s},
$iaa:1}
A.eU.prototype={
$0(){A.bD(this.a,this.b)},
$S:2}
A.eY.prototype={
$0(){A.bD(this.b,this.a.a)},
$S:2}
A.eX.prototype={
$0(){A.i8(this.a.a,this.b,!0)},
$S:2}
A.eW.prototype={
$0(){this.a.a9(this.b)},
$S:2}
A.eV.prototype={
$0(){this.a.a_(this.b)},
$S:2}
A.f0.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.aQ(p,t.fO.a(q.d),t.z)}catch(o){s=A.aN(o)
r=A.b5(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.cY(q)
n=k.a
n.c=new A.Y(q,p)
q=n}q.b=!0
return}if(j instanceof A.Q&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Q){m=k.b.a
l=new A.Q(m.b,m.$ti)
j.a7(new A.f1(l,m),new A.f2(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:2}
A.f1.prototype={
$1(a){this.a.c_(this.b)},
$S:18}
A.f2.prototype={
$2(a,b){A.aZ(a)
t.l.a(b)
this.a.a_(new A.Y(a,b))},
$S:10}
A.f_.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.aP(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aN(k)
r=A.b5(k)
q=s
p=r
if(p==null)p=A.cY(q)
o=this.a
o.c=new A.Y(q,p)
o.b=!0}},
$S:2}
A.eZ.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.cG(s)&&p.a.e!=null){p.c=p.a.cB(s)
p.b=!1}}catch(o){r=A.aN(o)
q=A.b5(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.cY(p)
m=l.b
m.c=new A.Y(p,n)
p=m}p.b=!0}},
$S:2}
A.f3.prototype={
$0(){var s=A.jb()
this.a.a_(new A.Y(new A.eF("Future not completed",this.b),s))},
$S:2}
A.f4.prototype={
$1(a){var s
this.b.$ti.c.a(a)
s=this.a.a
if(s.b!=null){s.bq()
this.c.a9(a)}},
$S(){return this.b.$ti.h("R(1)")}}
A.f5.prototype={
$2(a,b){var s
A.aZ(a)
t.l.a(b)
s=this.a.a
if(s.b!=null){s.bq()
this.b.a_(new A.Y(a,b))}},
$S:10}
A.dI.prototype={}
A.dR.prototype={}
A.eL.prototype={
cO(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.aQ(o,a,t.H)
return q}catch(p){s=A.aN(p)
r=A.b5(p)
o.aK(o,s,r)}},
bp(a,b){return new A.eN(this,this.bi(this,b.h("0()").a(a),b),b)},
cp(a){return new A.eM(this,this.bi(this,t.M.a(a),t.H))},
j(a,b){var s
while(!1){s=null.gd3(null).j(0,b)
return s}return null},
aK(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.mW(b,c)
return}r=s.gb1()
q=r.gd_()
p=$.G
try{$.G=q
s.cA(r,r.gaO(),a,b,c)
$.G=p}catch(m){o=A.aN(m)
n=A.b5(m)
$.G=p
l=b===o?c:n
q.aK(r,o,l)}},
aQ(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.G
if(r===a)return b.$0()
s=r
$.G=a
try{r=b.$0()
return r}finally{$.G=s}q=null.gb1()
return null.d1(q,q.gaO(),a,b)},
aP(a,b,c,d,e){var s,r,q
d.h("@<0>").A(e).h("1(2)").a(b)
e.a(c)
r=$.G
if(r===a)return b.$1(c)
s=r
$.G=a
try{r=b.$1(c)
return r}finally{$.G=s}q=null.gb1()
return null.cA(q,q.gaO(),a,b,c)},
ci(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").A(f).A(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.G
if(r===a)return b.$2(c,d)
s=r
$.G=a
try{r=b.$2(c,d)
return r}finally{$.G=s}q=null.gb1()
return null.d2(q,q.gaO(),a,b,c,d)},
bi(a,b,c){c.h("0()").a(b)
return b},
bj(a,b,c,d){c.h("@<0>").A(d).h("1(2)").a(b)
return b},
bh(a,b,c,d,e){c.h("@<0>").A(d).A(e).h("1(2,3)").a(b)
return b},
c7(a,b,c){return null},
ab(a,b){A.mX(a,t.M.a(b))
return},
ba(a,b,c){t.M.a(c)
return A.jc(b,B.i!==a?a.bp(c,t.H):c)}}
A.eN.prototype={
$0(){var s=this.a
return s.aQ(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.eM.prototype={
$0(){return this.a.cO(this.b)},
$S:2}
A.fJ.prototype={
$0(){A.l7(this.a,this.b)},
$S:2}
A.aK.prototype={
gt(a){var s=this,r=new A.au(s,s.r,A.l(s).h("au<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gB(a){return this.a===0},
gT(a){return this.a!==0},
u(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.br.a(s[b])!=null}else{r=this.c3(b)
return r}},
c3(a){var s=this.d
if(s==null)return!1
return this.bc(s[this.b9(a)],a)>=0},
gI(a){var s=this.e
if(s==null)throw A.e(A.dy("No elements"))
return A.l(this).c.a(s.a)},
n(a,b){var s,r,q=this
A.l(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.b8(s==null?q.b=A.i9():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.b8(r==null?q.c=A.i9():r,b)}else return q.bW(b)},
bW(a){var s,r,q,p=this
A.l(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.i9()
r=p.b9(a)
q=s[r]
if(q==null)s[r]=[p.aF(a)]
else{if(p.bc(q,a)>=0)return!1
q.push(p.aF(a))}return!0},
b8(a,b){A.l(this).c.a(b)
if(t.br.a(a[b])!=null)return!1
a[b]=this.aF(b)
return!0},
aF(a){var s=this,r=new A.dP(A.l(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
b9(a){return J.aA(a)&1073741823},
bc(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a6(a[r].a,b))return r
return-1},
$iiZ:1}
A.dP.prototype={}
A.au.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.V(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iy:1}
A.u.prototype={
gt(a){return new A.a2(a,this.gk(a),A.ap(a).h("a2<u.E>"))},
C(a,b){return this.j(a,b)},
gB(a){return this.gk(a)===0},
gT(a){return!this.gB(a)},
gI(a){if(this.gk(a)===0)throw A.e(A.O())
return this.j(a,0)},
gU(a){if(this.gk(a)===0)throw A.e(A.O())
if(this.gk(a)>1)throw A.e(A.da())
return this.j(a,0)},
u(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.a6(this.j(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.V(a))}return!1},
H(a,b){var s,r
A.ap(a).h("o(u.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.j(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.V(a))}return!1},
v(a,b){var s
if(this.gk(a)===0)return""
s=A.i4("",a,b)
return s.charCodeAt(0)==0?s:s},
ad(a){return this.v(a,"")},
a6(a,b,c){var s=A.ap(a)
return new A.H(a,s.A(c).h("1(u.E)").a(b),s.h("@<u.E>").A(c).h("H<1,2>"))},
P(a,b){return A.ah(a,b,null,A.ap(a).h("u.E"))},
n(a,b){var s
A.ap(a).h("u.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.q(a,s,b)},
ap(a,b){return new A.aC(a,A.ap(a).h("@<u.E>").A(b).h("aC<1,2>"))},
cu(a,b,c,d){var s,r,q=A.ap(a)
q.h("u.E?").a(d)
s=d==null?q.h("u.E").a(d):d
A.cg(b,c,this.gk(a))
for(r=b;r<c;++r)this.q(a,r,s)},
m(a){return A.hV(a,"[","]")}}
A.L.prototype={
N(a,b){var s,r,q,p=A.l(this)
p.h("~(L.K,L.V)").a(b)
for(s=this.gK(),s=s.gt(s),p=p.h("L.V");s.i();){r=s.gl()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
ga2(){return this.gK().a6(0,new A.ek(this),A.l(this).h("a_<L.K,L.V>"))},
R(a){return this.gK().u(0,a)},
gk(a){var s=this.gK()
return s.gk(s)},
gB(a){var s=this.gK()
return s.gB(s)},
m(a){return A.hZ(this)},
$iN:1}
A.ek.prototype={
$1(a){var s=this.a,r=A.l(s)
r.h("L.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("L.V").a(s)
return new A.a_(a,s,r.h("a_<L.K,L.V>"))},
$S(){return A.l(this.a).h("a_<L.K,L.V>(L.K)")}}
A.el.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.n(a)
r.a=(r.a+=s)+": "
s=A.n(b)
r.a+=s},
$S:11}
A.aV.prototype={
gB(a){return this.gk(this)===0},
gT(a){return this.gk(this)!==0},
M(a,b){var s
for(s=J.D(A.l(this).h("c<1>").a(b));s.i();)this.n(0,s.gl())},
gU(a){var s,r=this
if(r.gk(r)>1)throw A.e(A.da())
s=r.gt(r)
if(!s.i())throw A.e(A.O())
return s.gl()},
m(a){return A.hV(this,"{","}")},
P(a,b){return A.ja(this,b,A.l(this).c)},
gI(a){var s=this.gt(this)
if(!s.i())throw A.e(A.O())
return s.gl()},
C(a,b){var s,r
A.az(b,"index")
s=this.gt(this)
for(r=b;s.i();){if(r===0)return s.gl();--r}throw A.e(A.d8(b,b-r,this,null,"index"))},
$im:1,
$ic:1}
A.cC.prototype={}
A.dN.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cd(b):s}},
gk(a){return this.b==null?this.c.a:this.al().length},
gB(a){return this.gk(0)===0},
gK(){if(this.b==null){var s=this.c
return new A.Z(s,A.l(s).h("Z<1>"))}return new A.dO(this)},
R(a){if(this.b==null)return this.c.R(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
N(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.N(0,b)
s=o.al()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.fA(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.e(A.V(o))}},
al(){var s=t.g.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
cd(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.fA(this.a[a])
return this.b[a]=s}}
A.dO.prototype={
gk(a){return this.a.gk(0)},
C(a,b){var s=this.a
if(s.b==null)s=s.gK().C(0,b)
else{s=s.al()
if(!(b>=0&&b<s.length))return A.d(s,b)
s=s[b]}return s},
gt(a){var s=this.a
if(s.b==null){s=s.gK()
s=s.gt(s)}else{s=s.al()
s=new J.b8(s,s.length,A.w(s).h("b8<1>"))}return s},
u(a,b){return this.a.R(b)}}
A.cZ.prototype={
cH(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",a1="Invalid base64 encoding length ",a2=a3.length
a5=A.cg(a4,a5,a2)
s=$.kx()
for(r=s.length,q=a4,p=q,o=null,n=-1,m=-1,l=0;q<a5;q=k){k=q+1
if(!(q<a2))return A.d(a3,q)
j=a3.charCodeAt(q)
if(j===37){i=k+2
if(i<=a5){if(!(k<a2))return A.d(a3,k)
h=A.fW(a3.charCodeAt(k))
g=k+1
if(!(g<a2))return A.d(a3,g)
f=A.fW(a3.charCodeAt(g))
e=h*16+f-(f&256)
if(e===37)e=-1
k=i}else e=-1}else e=j
if(0<=e&&e<=127){if(!(e>=0&&e<r))return A.d(s,e)
d=s[e]
if(d>=0){if(!(d<64))return A.d(a0,d)
e=a0.charCodeAt(d)
if(e===j)continue
j=e}else{if(d===-1){if(n<0){g=o==null?null:o.a.length
if(g==null)g=0
n=g+(q-p)
m=q}++l
if(j===61)continue}j=e}if(d!==-2){if(o==null){o=new A.a1("")
g=o}else g=o
g.a+=B.a.p(a3,p,q)
c=A.S(j)
g.a+=c
p=k
continue}}throw A.e(A.W("Invalid base64 data",a3,q))}if(o!=null){a2=B.a.p(a3,p,a5)
a2=o.a+=a2
r=a2.length
if(n>=0)A.iK(a3,m,a5,n,l,r)
else{b=B.c.az(r-1,4)+1
if(b===1)throw A.e(A.W(a1,a3,a5))
while(b<4){a2+="="
o.a=a2;++b}}a2=o.a
return B.a.a3(a3,a4,a5,a2.charCodeAt(0)==0?a2:a2)}a=a5-a4
if(n>=0)A.iK(a3,m,a5,n,l,a)
else{b=B.c.az(a,4)
if(b===1)throw A.e(A.W(a1,a3,a5))
if(b>1)a3=B.a.a3(a3,a5,a5,b===2?"==":"=")}return a3}}
A.e4.prototype={}
A.ba.prototype={}
A.d3.prototype={}
A.d5.prototype={}
A.c3.prototype={
m(a){var s=A.d6(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.dg.prototype={
m(a){return"Cyclic error in JSON stringify"}}
A.df.prototype={
aV(a,b){var s=A.mT(a,this.gcr().a)
return s},
aW(a,b){var s=A.lO(a,this.gcs().b,null)
return s},
gcs(){return B.V},
gcr(){return B.U}}
A.eh.prototype={}
A.eg.prototype={}
A.f8.prototype={
bO(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.a.p(a,r,q)
r=q+1
o=A.S(92)
s.a+=o
o=A.S(117)
s.a+=o
o=A.S(100)
s.a+=o
o=p>>>8&15
o=A.S(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.S(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.S(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.a.p(a,r,q)
r=q+1
o=A.S(92)
s.a+=o
switch(p){case 8:o=A.S(98)
s.a+=o
break
case 9:o=A.S(116)
s.a+=o
break
case 10:o=A.S(110)
s.a+=o
break
case 12:o=A.S(102)
s.a+=o
break
case 13:o=A.S(114)
s.a+=o
break
default:o=A.S(117)
s.a+=o
o=A.S(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.S(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.S(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.a.p(a,r,q)
r=q+1
o=A.S(92)
s.a+=o
o=A.S(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.a.p(a,r,m)},
aE(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.e(new A.dg(a,null))}B.b.n(s,a)},
aw(a){var s,r,q,p,o=this
if(o.bN(a))return
o.aE(a)
try{s=o.b.$1(a)
if(!o.bN(s)){q=A.iX(a,null,o.gbf())
throw A.e(q)}q=o.a
if(0>=q.length)return A.d(q,-1)
q.pop()}catch(p){r=A.aN(p)
q=A.iX(a,r,o.gbf())
throw A.e(q)}},
bN(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.n.m(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bO(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aE(a)
q.cW(a)
s=q.a
if(0>=s.length)return A.d(s,-1)
s.pop()
return!0}else if(t.eO.b(a)){q.aE(a)
r=q.cX(a)
s=q.a
if(0>=s.length)return A.d(s,-1)
s.pop()
return r}else return!1},
cW(a){var s,r,q=this.c
q.a+="["
s=J.X(a)
if(s.gT(a)){this.aw(s.j(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.aw(s.j(a,r))}}q.a+="]"},
cX(a){var s,r,q,p,o,n,m=this,l={}
if(a.gB(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.di(s,null,!1,t.V)
q=l.a=0
l.b=!0
a.N(0,new A.f9(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bO(A.k(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.d(r,n)
m.aw(r[n])}p.a+="}"
return!0}}
A.f9.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.q(s,r.a++,a)
B.b.q(s,r.a++,b)},
$S:11}
A.f7.prototype={
gbf(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.dF.prototype={}
A.eK.prototype={
cq(a){var s,r,q,p,o=a.length,n=A.cg(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.fn(r)
if(q.c9(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.d(a,p)
q.aS()}return new Uint8Array(r.subarray(0,A.mn(0,q.b,s)))}}
A.fn.prototype={
aS(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.ad(q)
s=q.length
if(!(p<s))return A.d(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.d(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.d(q,p)
q[p]=189},
co(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.ad(r)
o=r.length
if(!(q<o))return A.d(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.d(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.d(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.d(r,p)
r[p]=s&63|128
return!0}else{n.aS()
return!1}},
c9(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.d(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.d(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.ad(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.d(a,m)
if(k.co(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.aS()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.ad(s)
if(!(m<q))return A.d(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.ad(s)
if(!(m<q))return A.d(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.d(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.d(s,m)
s[m]=n&63|128}}}return o}}
A.fl.prototype={
$2(a,b){var s,r
A.k(a)
if(typeof b=="string")this.a.set(a,b)
else if(b==null)this.a.set(a,"")
else for(s=J.D(t.R.a(b)),r=this.a;s.i();){b=s.gl()
if(typeof b=="string")r.append(a,b)
else if(b==null)r.append(a,"")
else A.cM(b)}},
$S:12}
A.bb.prototype={
X(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.bb)if(this.a===b.a)s=this.b===b.b
return s},
gD(a){return A.i1(this.a,this.b,B.l,B.l)},
Y(a,b){var s
t.dy.a(b)
s=B.c.Y(this.a,b.a)
if(s!==0)return s
return B.c.Y(this.b,b.b)},
m(a){var s=this,r=A.l5(A.j5(s)),q=A.d4(A.j4(s)),p=A.d4(A.j3(s)),o=A.d4(A.lq(s)),n=A.d4(A.ls(s)),m=A.d4(A.lt(s)),l=A.iS(A.lr(s)),k=s.b,j=k===0?"":A.iS(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$iaf:1}
A.aQ.prototype={
X(a,b){if(b==null)return!1
return b instanceof A.aQ&&this.a===b.a},
gD(a){return B.c.gD(this.a)},
Y(a,b){return B.c.Y(this.a,t.fu.a(b).a)},
m(a){var s,r,q,p=this.a,o=p%36e8,n=B.c.bl(o,6e7)
o%=6e7
s=n<10?"0":""
r=B.c.bl(o,1e6)
q=r<10?"0":""
return""+(p/36e8|0)+":"+s+n+":"+q+r+"."+B.a.cI(B.c.m(o%1e6),6,"0")},
$iaf:1}
A.eS.prototype={
m(a){return this.c6()}}
A.E.prototype={
ga8(){return A.lp(this)}}
A.cW.prototype={
m(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.d6(s)
return"Assertion failed"}}
A.aG.prototype={}
A.aq.prototype={
gaH(){return"Invalid argument"+(!this.a?"(s)":"")},
gaG(){return""},
m(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.n(p),n=s.gaH()+q+o
if(!s.a)return n
return n+s.gaG()+": "+A.d6(s.gb_())},
gb_(){return this.b}}
A.cf.prototype={
gb_(){return A.jM(this.b)},
gaH(){return"RangeError"},
gaG(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.n(q):""
else if(q==null)s=": Not greater than or equal to "+A.n(r)
else if(q>r)s=": Not in inclusive range "+A.n(r)+".."+A.n(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.n(r)
return s}}
A.d7.prototype={
gb_(){return A.C(this.b)},
gaH(){return"RangeError"},
gaG(){if(A.C(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.co.prototype={
m(a){return"Unsupported operation: "+this.a}}
A.dB.prototype={
m(a){return"UnimplementedError: "+this.a}}
A.bB.prototype={
m(a){return"Bad state: "+this.a}}
A.d2.prototype={
m(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.d6(s)+"."}}
A.dt.prototype={
m(a){return"Out of Memory"},
ga8(){return null},
$iE:1}
A.cm.prototype={
m(a){return"Stack Overflow"},
ga8(){return null},
$iE:1}
A.eT.prototype={
m(a){return"Exception: "+this.a}}
A.aD.prototype={
m(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.a.p(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.d(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.d(e,n)
m=e.charCodeAt(n)
if(m===10||m===13){r=n
break}}l=""
if(r-p>78){k="..."
if(f-p<75){j=p+75
i=p}else{if(r-f<75){i=r-75
j=r
k=""}else{i=f-36
j=f+36}l="..."}}else{j=r
i=p
k=""}return g+l+B.a.p(e,i,j)+k+"\n"+B.a.b2(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.n(f)+")"):g}}
A.c.prototype={
ap(a,b){return A.iQ(this,A.l(this).h("c.E"),b)},
a6(a,b,c){var s=A.l(this)
return A.i_(this,s.A(c).h("1(c.E)").a(b),s.h("c.E"),c)},
cV(a,b){var s=A.l(this)
return new A.x(this,s.h("o(c.E)").a(b),s.h("x<c.E>"))},
u(a,b){var s
for(s=this.gt(this);s.i();)if(J.a6(s.gl(),b))return!0
return!1},
cz(a,b,c,d){var s,r
d.a(b)
A.l(this).A(d).h("1(1,c.E)").a(c)
for(s=this.gt(this),r=b;s.i();)r=c.$2(r,s.gl())
return r},
aq(a,b){var s
A.l(this).h("o(c.E)").a(b)
for(s=this.gt(this);s.i();)if(!b.$1(s.gl()))return!1
return!0},
v(a,b){var s,r,q=this.gt(this)
if(!q.i())return""
s=J.aO(q.gl())
if(!q.i())return s
if(b.length===0){r=s
do r+=J.aO(q.gl())
while(q.i())}else{r=s
do r=r+b+J.aO(q.gl())
while(q.i())}return r.charCodeAt(0)==0?r:r},
ad(a){return this.v(0,"")},
H(a,b){var s
A.l(this).h("o(c.E)").a(b)
for(s=this.gt(this);s.i();)if(b.$1(s.gl()))return!0
return!1},
gk(a){var s,r=this.gt(this)
for(s=0;r.i();)++s
return s},
gB(a){return!this.gt(this).i()},
gT(a){return!this.gB(this)},
P(a,b){return A.ja(this,b,A.l(this).h("c.E"))},
gI(a){var s=this.gt(this)
if(!s.i())throw A.e(A.O())
return s.gl()},
gU(a){var s,r=this.gt(this)
if(!r.i())throw A.e(A.O())
s=r.gl()
if(r.i())throw A.e(A.da())
return s},
C(a,b){var s,r
A.az(b,"index")
s=this.gt(this)
for(r=b;s.i();){if(r===0)return s.gl();--r}throw A.e(A.d8(b,b-r,this,null,"index"))},
m(a){return A.li(this,"(",")")}}
A.ct.prototype={
C(a,b){var s=this.a
if(0>b||b>=s)A.a4(A.d8(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.a_.prototype={
m(a){return"MapEntry("+A.n(this.a)+": "+A.n(this.b)+")"}}
A.R.prototype={
gD(a){return A.p.prototype.gD.call(this,0)},
m(a){return"null"}}
A.p.prototype={$ip:1,
X(a,b){return this===b},
gD(a){return A.ce(this)},
m(a){return"Instance of '"+A.dw(this)+"'"},
gF(a){return A.nm(this)},
toString(){return this.m(this)}}
A.dU.prototype={
m(a){return""},
$ian:1}
A.a1.prototype={
gk(a){return this.a.length},
m(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ily:1}
A.eJ.prototype={
$2(a,b){throw A.e(A.W("Illegal IPv6 address, "+a,this.a,b))},
$S:26}
A.cJ.prototype={
gbm(){var s,r,q,p,o=this,n=o.w
if(n===$){s=o.a
r=s.length!==0?s+":":""
q=o.c
p=q==null
if(!p||s==="file"){s=r+"//"
r=o.b
if(r.length!==0)s=s+r+"@"
if(!p)s+=q
r=o.d
if(r!=null)s=s+":"+A.n(r)}else s=r
s+=o.e
r=o.f
if(r!=null)s=s+"?"+r
r=o.r
if(r!=null)s=s+"#"+r
n=o.w=s.charCodeAt(0)==0?s:s}return n},
gD(a){var s,r=this,q=r.y
if(q===$){s=B.a.gD(r.gbm())
r.y!==$&&A.bP()
r.y=s
q=s}return q},
gbM(){return this.b},
gaX(){var s=this.c
if(s==null)return""
if(B.a.E(s,"[")&&!B.a.G(s,"v",1))return B.a.p(s,1,s.length-1)
return s},
gau(){var s=this.d
return s==null?A.ju(this.a):s},
gbG(){var s=this.f
return s==null?"":s},
gbt(){var s=this.r
return s==null?"":s},
bH(a){var s,r,q,p,o,n,m,l,k,j=this
t.h.a(a)
s=j.a
r=s==="file"
q=j.b
p=j.d
o=j.c
if(!(o!=null))o=q.length!==0||p!=null||r?"":null
n=j.e
if(!r)m=o!=null&&n.length!==0
else m=!0
if(m&&!B.a.E(n,"/"))n="/"+n
l=n
k=A.fi(null,0,0,a)
return A.fg(s,q,o,p,l,k,j.r)},
gbu(){return this.c!=null},
gby(){return this.f!=null},
gbv(){return this.r!=null},
m(a){return this.gbm()},
X(a,b){var s,r,q,p=this
if(b==null)return!1
if(p===b)return!0
s=!1
if(t.dD.b(b))if(p.a===b.gaA())if(p.c!=null===b.gbu())if(p.b===b.gbM())if(p.gaX()===b.gaX())if(p.gau()===b.gau())if(p.e===b.gbE()){r=p.f
q=r==null
if(!q===b.gby()){if(q)r=""
if(r===b.gbG()){r=p.r
q=r==null
if(!q===b.gbv()){s=q?"":r
s=s===b.gbt()}}}}return s},
$idD:1,
gaA(){return this.a},
gbE(){return this.e}}
A.fh.prototype={
$1(a){return A.fm(64,A.k(a),B.m,!1)},
$S:1}
A.fk.prototype={
$2(a,b){var s=this.b,r=this.a
s.a+=r.a
r.a="&"
r=A.fm(1,a,B.m,!0)
r=s.a+=r
if(b!=null&&b.length!==0){s.a=r+"="
r=A.fm(1,b,B.m,!0)
s.a+=r}},
$S:19}
A.fj.prototype={
$2(a,b){var s,r
A.k(a)
if(b==null||typeof b=="string")this.a.$2(a,A.cM(b))
else for(s=J.D(t.R.a(b)),r=this.a;s.i();)r.$2(a,A.k(s.gl()))},
$S:12}
A.eI.prototype={
gbL(){var s,r,q,p,o=this,n=null,m=o.c
if(m==null){m=o.b
if(0>=m.length)return A.d(m,0)
s=o.a
m=m[0]+1
r=B.a.ac(s,"?",m)
q=s.length
if(r>=0){p=A.cK(s,r+1,q,256,!1,!1)
q=r}else p=n
m=o.c=new A.dK("data","",n,n,A.cK(s,m,q,128,!1,!1),p,n)}return m},
m(a){var s,r=this.b
if(0>=r.length)return A.d(r,0)
s=this.a
return r[0]===-1?"data:"+s:s}}
A.dQ.prototype={
gbu(){return this.c>0},
gbx(){return this.c>0&&this.d+1<this.e},
gby(){return this.f<this.r},
gbv(){return this.r<this.a.length},
gaA(){var s=this.w
return s==null?this.w=this.c2():s},
c2(){var s,r=this,q=r.b
if(q<=0)return""
s=q===4
if(s&&B.a.E(r.a,"http"))return"http"
if(q===5&&B.a.E(r.a,"https"))return"https"
if(s&&B.a.E(r.a,"file"))return"file"
if(q===7&&B.a.E(r.a,"package"))return"package"
return B.a.p(r.a,0,q)},
gbM(){var s=this.c,r=this.b+3
return s>r?B.a.p(this.a,r,s-1):""},
gaX(){var s=this.c
return s>0?B.a.p(this.a,s,this.d):""},
gau(){var s,r=this
if(r.gbx())return A.it(B.a.p(r.a,r.d+1,r.e))
s=r.b
if(s===4&&B.a.E(r.a,"http"))return 80
if(s===5&&B.a.E(r.a,"https"))return 443
return 0},
gbE(){return B.a.p(this.a,this.e,this.f)},
gbG(){var s=this.f,r=this.r
return s<r?B.a.p(this.a,s+1,r):""},
gbt(){var s=this.r,r=this.a
return s<r.length?B.a.V(r,s+1):""},
bH(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
t.h.a(a)
s=i.gaA()
r=s==="file"
q=i.c
p=q>0?B.a.p(i.a,i.b+3,q):""
o=i.gbx()?i.gau():h
q=i.c
if(q>0)n=B.a.p(i.a,q,i.d)
else n=p.length!==0||o!=null||r?"":h
q=i.a
m=B.a.p(q,i.e,i.f)
if(!r)l=n!=null&&m.length!==0
else l=!0
if(l&&!B.a.E(m,"/"))m="/"+m
k=A.fi(h,0,0,a)
l=i.r
j=l<q.length?B.a.V(q,l+1):h
return A.fg(s,p,n,o,m,k,j)},
gD(a){var s=this.x
return s==null?this.x=B.a.gD(this.a):s},
X(a,b){if(b==null)return!1
if(this===b)return!0
return t.dD.b(b)&&this.a===b.m(0)},
m(a){return this.a},
$idD:1}
A.dK.prototype={}
A.eC.prototype={
m(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ea.prototype={
$2(a,b){var s=t.O
this.a.a7(new A.e8(s.a(a)),new A.e9(s.a(b)),t.V)},
$S:28}
A.e8.prototype={
$1(a){var s=this.a
s.call(s,a)
return a},
$S:20}
A.e9.prototype={
$2(a,b){var s=A.mp(A.aZ(a),t.l.a(b)),r=this.a
r.call(r,s)
return s},
$S:21}
A.hc.prototype={
$1(a){return this.a.aT(this.b.h("0/?").a(a))},
$S:7}
A.hd.prototype={
$1(a){if(a==null)return this.a.bs(new A.eC(a===undefined))
return this.a.bs(a)},
$S:7}
A.fH.prototype={
$1(a){return B.a.J(A.k(a)).length!==0},
$S:0}
A.h1.prototype={
$1(a){var s
A.k(a)
if(a.length!==0){s=$.iD()
s=!s.b.test(a)}else s=!1
return s},
$S:0}
A.ho.prototype={
$1(a){var s,r=this.a,q=A.h("(^|\\s)"+A.bt(A.k(a))+"(\\s|$)",!0,!1,!1).S(r)
if(q==null)return!1
r=B.a.L(B.a.a3(r,q.b.index,q.ga1()," "),A.h("\\s+",!0,!1,!1))
s=A.w(r)
return new A.x(r,s.h("o(1)").a(new A.hn()),s.h("x<1>")).aq(0,$.iD().gbw())},
$S:0}
A.hn.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.hr.prototype={
$1(a){return a===B.n.cN(a)?""+B.n.cM(a):A.n(a)},
$S:22}
A.fC.prototype={
$1(a){return'openfda.generic_name:"'+A.k(a)+'"'},
$S:1}
A.fD.prototype={
$1(a){return'openfda.generic_name.exact:"'+A.k(a)+'"'},
$S:1}
A.fE.prototype={
$1(a){return'openfda.route.exact:"'+A.k(a)+'"'},
$S:1}
A.hy.prototype={
$1(a){var s=t.g.a(this.a.j(0,a))
return A.k(J.bQ(s==null?B.a9:s))},
$S:1}
A.fG.prototype={
$1(a){var s=a.j(0,1)
s.toString
return s},
$S:3}
A.hB.prototype={
$1(a){return J.hT(t.a.a(a),new A.hz())},
$S:5}
A.hz.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.hC.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.hL.prototype={
$1(a){return J.cV(t.cs.a(a),A.k4(),t.N).v(0,"\\s*")},
$S:25}
A.hA.prototype={
$1(a){var s=A.h("[^a-z0-9]",!0,!1,!1)
return A.t(a.toLowerCase(),s,"")},
$S:1}
A.hG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a.$1(a)
if(k.length>25){s=this.b.a
s=B.a.u(s.charCodeAt(0)==0?s:s,k)}else s=!1
if(s)return!0
s=B.a.L(a.toLowerCase(),A.h("[^a-z0-9.%]+",!0,!1,!1))
r=A.w(s)
q=r.h("H<1,a>")
q=new A.H(s,r.h("a(1)").a(new A.hH()),q).bQ(0,q.h("o(z.E)").a(new A.hI()))
p=A.P(q,q.$ti.h("c.E"))
s=A.f([],t.s)
for(r=A.w(p),q=r.c,r=r.h("a9<1>"),o=0;o+4<=p.length;++o){n=new A.a9(p,o,null,r)
n.a4(p,o,null,q)
s.push(n.bI(0,4).v(0," "))}r=this.c
m=new A.x(s,t.Q.a(new A.hJ(r)),t.U)
l=s.length>=12&&m.gk(0)<=4&&!m.H(0,new A.hK())
r.M(0,s)
return l},
$S:0}
A.hH.prototype={
$1(a){var s
A.k(a)
s=A.h("\\.$",!0,!1,!1)
return A.t(a,s,"")},
$S:1}
A.hI.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.hJ.prototype={
$1(a){return!this.a.u(0,A.k(a))},
$S:0}
A.hK.prototype={
$1(a){var s
A.k(a)
s=A.h("\\d|\\b(no|not|never|avoid|only|unless|except)\\b",!0,!1,!1)
return s.b.test(a)},
$S:0}
A.hF.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
for(s=t.N,r=A.d9(B.a.L(A.ii(a0),A.h("\\s*[\u2022\u25cf\u25aa\u25e6\u25a0\\uF000-\\uF0FF]\\s*",!0,!1,!1)),0,s),q=J.D(r.a),p=r.b,r=new A.a8(q,p,A.l(r).h("a8<1>")),o=a.d,n=t.ec,m=t.z,l=a.c,k=a.a,j=a.b,i=t.s;r.i();){h=r.c
h=h>=0?new A.i(p+h,q.gl()):A.a4(A.O())
g=A.f([],i)
for(f=B.a.L(B.a.J(h.b),A.h("(?<=[a-z0-9)%][.!?])\\s+(?=[A-Z])",!0,!1,!1)),e=f.length,d=0;d<f.length;f.length===e||(0,A.I)(f),++d){c=f[d]
if(J.ae(k.$1(c))>2&&!j.$1(c))g.push(B.a.J(c))}for(f=g.length,d=0;e=g.length,d<e;g.length===f||(0,A.I)(g),++d){e=A.n(k.$1(g[d]))+"|"
l.a+=e}if(h.a>0){if(e!==0)B.b.n(o,A.F(["li",B.b.v(g," ")],s,m))}else for(b=0;b<g.length;b+=2){h=new A.a9(g,b,null,n)
h.a4(g,b,null,s)
B.b.n(o,A.F(["p",h.bI(0,2).v(0," ")],s,m))}}},
$S:16}
A.hD.prototype={
$1(a){t.F.a(a)
return new A.i(a.b.index,a.ga1())},
$S:27}
A.hE.prototype={
$1(a){var s
A.k(a)
s=A.h("[.:\u2022\\u0003]",!0,!1,!1)
return s.b.test(a)},
$S:0}
A.em.prototype={
cR(){return A.F(["id",this.a,"salt",this.b,"brands",B.e,"form",this.d,"doses",B.e,"days",B.a7,"food","","allergyGroup",null,"sosEn","","sosHi","","fixedEn","","fixedHi",""],t.N,t.z)}}
A.h0.prototype={
$2(a,b){A.C(a)
A.C(b)
return a<b?a:b},
$S:8}
A.er.prototype={
bT(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=A.f([],t.eL)
for(s=B.p.ga2(),r=s.$ti,s=new A.av(s.a(),r.h("av<1>")),q=t.N,r=r.c;s.i();){p=s.b
if(p==null)p=r.a(p)
a1.push(new A.i(p.a,A.h("\\b("+J.cV(p.b,new A.ev(),q).v(0,"|")+")",!0,!1,!1)))}for(s=A.d9(a0.a,0,q),r=J.D(s.a),q=s.b,s=new A.a8(r,q,A.l(s).h("a8<1>")),p=a0.e,o=a0.d,n=a0.c,m=t.t,l=a0.b,k=t.L,j=t.A;s.i();){i=s.c
i=i>=0?new A.i(q+i,r.gl()):A.a4(A.O())
h=i.a
g=i.b
f=A.cS(g)
i=B.a.L(A.bO(f,A.h("(\\d)(mg|mcg|ml|gm|g|iu)\\b",!0,!1,!1),j.a(k.a(new A.ew())),null),A.h("[^a-z0-9.]+",!0,!1,!1))
e=A.w(i)
d=e.h("x<1>")
c=new A.x(i,e.h("o(1)").a(new A.ex()),d)
for(i=A.j_(d.h("c.E")),i.M(0,c),e=A.l(i),d=new A.au(i,i.r,e.h("au<1>")),d.c=i.e,e=e.c;d.i();){i=d.d
if(i==null)i=e.a(i)
b=l.j(0,i)
if(b==null){b=A.f([],m)
l.q(0,i,b)
i=b}else i=b
B.b.n(i,h)}for(i=a1.length,a=0;a<a1.length;a1.length===i||(0,A.I)(a1),++a){e=a1[a]
if(!e.b.b.test(f))continue
for(e=J.D(e.a);e.i();){d=e.gl()
b=n.j(0,d)
if(b==null){b=A.f([],m)
n.q(0,d,b)
d=b}else d=b
B.b.n(d,h)}}i=A.h(" and |[+,&]",!1,!1,!1)
B.b.n(o,i.b.test(g))
B.b.n(p,c.gk(0))}},
cc(a){var s=A.ab(t.S,t.d3),r=new A.es(s),q=A.h("\\d",!0,!1,!1),p=!q.b.test(a),o=p&&a.length>=5
this.c.N(0,new A.et(a,r,o))
this.b.N(0,new A.eu(a,r,p,o))
return s},
cv(a,b){var s,r,q,p,o,n,m,l,k=this,j={},i=B.a.L(A.cS(a),A.h("[\\s+,/()]+",!0,!1,!1)),h=A.w(i),g=h.h("x<1>"),f=A.P(new A.x(i,h.h("o(1)").a(new A.ey()),g),g.h("c.E"))
i=A.w(f)
h=i.h("x<1>")
s=A.P(new A.x(f,i.h("o(1)").a(new A.ez()),h),h.h("c.E"))
if(s.length!==0)f=s
if(B.b.ad(f).length<3)return B.ep
r=j.a=k.b4(f)
q=A.lo(a).b
i=(r.gB(r)&&f.length>1&&q!=null?j.a=k.b4(A.f([q],t.s)):r).gK()
p=A.P(i,A.l(i).h("c.E"))
B.b.aB(p,new A.eA(k,new A.eB(j,k)))
i=A.f([],t.D)
for(h=A.ah(p,0,A.b4(b,"count",t.S),A.w(p).c),g=h.$ti,h=new A.a2(h,h.gk(0),g.h("a2<z.E>")),o=k.a,n=J.X(o),g=g.h("z.E");h.i();){m=h.d
if(m==null)m=g.a(m)
l=n.j(o,m)
i.push(new A.cA(j.a.j(0,m).b,l))}return new A.bF(i,p.length)},
b4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.a.a(a)
for(s=a.length,r=t.S,q=t.d3,p=null,o=0;o<a.length;a.length===s||(0,A.I)(a),++o){n=this.cc(a[o])
if(p==null)p=n
else{m=A.ab(r,q)
for(l=new A.bf(p,p.r,p.e,A.l(p).h("bf<1,2>"));l.i();){k=l.d
j=k.a
i=k.b
h=n.j(0,j)
if(h!=null){k=h.a
g=i.b||h.b
m.q(0,j,new A.i(i.a+k,g))}}p=m}}return p==null?B.dE:p}}
A.ev.prototype={
$1(a){return A.bt(A.cS(A.k(a)))},
$S:1}
A.ew.prototype={
$1(a){return A.n(a.j(0,1))+" "+A.n(a.j(0,2))},
$S:3}
A.ex.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.es.prototype={
$3(a,b,c){var s,r,q,p
for(s=J.D(t.I.a(a)),r=this.a;s.i();){q=s.gl()
p=r.j(0,q)
p=p==null?null:p.a
if((p==null?0:p)<b)r.q(0,q,new A.i(b,c))}},
$S:29}
A.et.prototype={
$2(a,b){var s,r,q=this
A.k(a)
t.I.a(b)
s=q.a
if(a!==s)r=a.length>3&&B.a.E(s,a)
else r=!0
if(r)q.b.$3(b,11,!1)
else{if(q.c){if(0>=a.length)return A.d(a,0)
r=a[0]
if(0>=s.length)return A.d(s,0)
s=r===s[0]&&A.iv(s,a)<=1}else s=!1
if(s)q.b.$3(b,2,!0)}},
$S:15}
A.eu.prototype={
$2(a,b){var s,r,q,p,o,n=this
A.k(a)
t.I.a(b)
s=n.a
if(a===s)n.b.$3(b,10,!1)
else if(n.c&&B.a.E(a,s))n.b.$3(b,7,!1)
else{if(n.d){r=a.length
if(0>=r)return A.d(a,0)
q=a[0]
p=s.length
if(0>=p)return A.d(s,0)
r=q===s[0]&&Math.abs(r-p)<=2}else r=!1
if(r){o=A.iv(s,a)
if(o<=1)n.b.$3(b,4,!0)
else if(o===2&&s.length>=6)n.b.$3(b,3,!0)}}},
$S:15}
A.ey.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.ez.prototype={
$1(a){return!B.G.u(0,A.k(a))},
$S:0}
A.eB.prototype={
$1(a){var s=this.a.a.j(0,a).a,r=this.b.d
if(!(a>=0&&a<r.length))return A.d(r,a)
return s+(r[a]?0:2)},
$S:31}
A.eA.prototype={
$2(a,b){var s,r,q,p,o
A.C(a)
A.C(b)
s=this.b
r=J.iH(s.$1(b),s.$1(a))
if(r!==0)return r
s=this.a.e
q=s.length
if(!(a>=0&&a<q))return A.d(s,a)
p=s[a]
if(!(b>=0&&b<q))return A.d(s,b)
o=B.c.Y(p,s[b])
return o!==0?o:B.c.Y(a,b)},
$S:8}
A.hO.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=J.D(t.a.a(a)),r=this.a;s.i();){q=A.h("^(=+) "+A.bt(s.gl())+" =+$",!1,!1,!0).S(r)
if(q==null)continue
p=q.b
o=B.a.V(r,p.index+p[0].length)
if(1>=p.length)return A.d(p,1)
n=A.h("^={2,"+p[1].length+"} [^=]",!0,!1,!0).S(o)
p=n==null?null:n.b.index
p=B.a.p(o,0,p==null?o.length:p)
m=A.h("^=+.*=+$",!0,!1,!0)
l=B.a.J(A.t(p,m,""))
if(l.length!==0)return l}return null},
$S:32}
A.hN.prototype={
$1(a){var s,r,q,p,o,n=A.f([],t.gE)
for(s=a.split("\n"),r=s.length,q=t.N,p=0;p<r;++p){o=B.a.J(s[p])
if(o.length!==0)n.push(A.F(["p",o],q,q))}return n},
$S:33}
A.aU.prototype={
c6(){return"Ruling."+this.b}}
A.as.prototype={
gcQ(){switch(this.a.a){case 0:var s="Prohibited in India"
break
case 1:s="Not allowed at this patient's age"
break
case 2:s="Regulatory status needs verification"
break
case 3:s="Allowed in India only with conditions"
break
default:s=null}return s}}
A.bl.prototype={}
A.fv.prototype={
$0(){return A.f([],t.G)},
$S:34}
A.fs.prototype={
$1(a){return a.gbA()},
$S:14}
A.fu.prototype={
$1(a){return a.gbC()},
$S:14}
A.aX.prototype={
bU(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=" ",a5="^[\\s/-]+|[\\s/-]+$",a6=A.h("s\\(\\+\\)[ -]*",!0,!1,!1)
a6=A.t(this.a,a6,"")
s=A.h("\\([^)]*\\)",!0,!1,!1)
a6=A.t(a6,s,a4)
s=A.h("\\beq\\.? ?to .*?(?=\\+|$)",!0,!1,!1)
r=A.t(a6,s,a4)
q=A.f([],t.p)
for(a6=B.a.L(r,$.kz()),s=a6.length,p=0;p<a6.length;a6.length===s||(0,A.I)(a6),++p){o=a6[p]
n=$.kA().S(o)
if(n==null)m=null
else{n=n.b
if(0>=n.length)return A.d(n,0)
n=n[0]
m=n}if(m==null)m=""
n=$.iC()
n=A.t(o,n,a4)
l=m.length===0?"#":m
n=A.iz(n,l,"#",0)
l=$.ky()
n=A.t(n,l,a4)
n=A.t(n,"#",m)
l=A.h("[.:]+",!0,!1,!1)
n=A.t(n,l,a4)
l=A.h("\\s+",!0,!1,!1)
n=A.t(n,l,a4)
l=A.h(a5,!0,!1,!1)
k=A.t(n,l,"")
if(k.length===0)continue
j=B.B.j(0,k)
if(j==null)j=k
if(j===k){n=$.hS()
n=!n.b.test(k)||B.a.u(k,"clavulan")}else n=!1
if(n){n=$.kP()
n=A.t(k,n,a4)
l=A.h("[.:]+",!0,!1,!1)
n=A.t(n,l,a4)
l=A.h("\\s+",!0,!1,!1)
n=A.t(n,l,a4)
l=A.h(a5,!0,!1,!1)
i=A.t(n,l,"")
if(i.length!==0){j=B.B.j(0,i)
if(j==null)j=i}}B.b.n(q,new A.r(j,k,o))}for(a6=q.length,s=this.b,n=t.c8,l=t.bv,h=this.c,g=t.u,p=0;p<q.length;q.length===a6||(0,A.I)(q),++p){f={}
e=q[p]
f.a=null
f.a=e.a
k=e.b
a7=new A.x(q,n.a(new A.fa(f)),l).gk(0)>1?k:f.a
if(B.b.u(s,a7))continue
B.b.n(s,a7)
d=$.iC().S(e.c)
if(d!=null){e=d.b
if(2>=e.length)return A.d(e,2)
c=e[2]
A:{if("mg"===c){b=1
break A}if("g"===c||"gm"===c){b=1000
break A}b=0.001
break A}a=A.f([],g)
if(1>=e.length)return A.d(e,1)
e=e[1].split("/")
a0=e.length
a1=0
for(;a1<a0;++a1){a2=e[a1]
a3=A.h("\\d+(\\.\\d+)?",!0,!1,!1).S(a2).b
if(0>=a3.length)return A.d(a3,0)
a3=a3[0]
a3.toString
a.push(A.k6(a3)*b)}h.q(0,a7,a)}}B.b.ag(s)},
gbA(){var s,r=this,q=r.d
if(q===$){s=B.b.v(r.b,"+")
r.d!==$&&A.bP()
r.d=s
q=s}return q},
gbC(){var s,r,q,p,o=this,n=o.e
if(n===$){s=o.b
r=A.w(s)
q=r.h("H<1,a>")
s=A.P(new A.H(s,r.h("a(1)").a(new A.fb()),q),q.h("z.E"))
B.b.ag(s)
p=B.b.v(s,"+")
o.e!==$&&A.bP()
o.e=p
n=p}return n},
gaf(){var s,r,q=this,p=q.f
if(p===$){s=A.h("\\b(sr|er|xr|pr|mr|sustained|extended|prolonged|modified|controlled)\\b",!0,!1,!1)
r=s.b.test(q.a)
q.f!==$&&A.bP()
q.f=r
p=r}return p},
gbB(){var s,r,q=this,p=q.r
if(p===$){s=A.h("\\b(combikit|kit|combipack)\\b",!0,!1,!1)
r=s.b.test(q.a)
q.r!==$&&A.bP()
q.r=r
p=r}return p},
gO(){var s,r,q,p=this,o=p.w
if(o===$){s=A.h("\\b(injections?|infusion|vial|ampoule|intramuscular|intravenous|parenteral)\\b",!0,!1,!1)
r=p.a
if(s.b.test(r))q="injection"
else{s=A.h("\\b(eye|ophthalmic)\\b",!0,!1,!1)
if(s.b.test(r))q="eye"
else{s=A.h("\\b(ear|otic)\\b",!0,!1,!1)
if(s.b.test(r))s="ear"
else{s=A.h("\\b(soap)\\b",!0,!1,!1)
if(s.b.test(r))s="soap"
else{s=A.h("\\b(spray)\\b",!0,!1,!1)
if(s.b.test(r))s="spray"
else{s=A.h("\\b(cream|ointment|gel|lotion|shampoo|cutaneous|topical)\\b",!0,!1,!1)
if(s.b.test(r))s="skin"
else{s=A.h("\\b(suspension|syrup|liquid|solution|drops?|elixir|linctus)\\b",!0,!1,!1)
if(s.b.test(r))s="liquid"
else{s=A.h("\\b(dispersible|mouth dissolving|orodispersible)\\b",!0,!1,!1)
if(s.b.test(r))s="dispersible"
else{s=A.h("\\b(tablets?|tabs?)\\b",!0,!1,!1)
if(s.b.test(r))s="tablet"
else{s=A.h("\\b(capsules?|caps?)\\b",!0,!1,!1)
s=s.b.test(r)?"capsule":""}}}}}}}q=s}}p.w!==$&&A.bP()
o=p.w=q}return o},
gbD(){var s,r=this,q=r.x
if(q===$){s=B.b.u(B.aC,r.gO())
r.x!==$&&A.bP()
r.x=s
q=s}return q}}
A.fa.prototype={
$1(a){return t.bl.a(a).a===this.a.a},
$S:36}
A.fb.prototype={
$1(a){var s
A.k(a)
s=$.hS().S(a)
if(s==null)s=null
else{s=s.b
if(1>=s.length)return A.d(s,1)
s=s[1]}return s==null?a:s},
$S:1}
A.fw.prototype={
$1(a){var s=this.a.c.j(0,A.k(a))
return(s==null?null:J.ae(s))!==1},
$S:0}
A.fx.prototype={
$2(a,b){var s
A.C(a)
t.q.a(b)
s=J.X(b)
return s.gk(b)>a?s.gk(b):a},
$S:57}
A.fy.prototype={
$1(a){var s=this.a
return new A.aF(s,A.l(s).h("aF<1,2>")).aq(0,new A.fz(A.C(a),this.b))},
$S:38}
A.fz.prototype={
$1(a){var s,r,q
t.d8.a(a)
s=a.b
r=J.X(s)
q=r.gk(s)===1?r.gU(s):A.lf(s,this.a,t.i)
if(q!=null){s=this.b.c.j(0,a.a)
s.toString
s=J.bR(s)
if(typeof s!=="number")return s.ai()
s=Math.abs(s-q)<0.001}else s=!1
return s},
$S:39}
A.fI.prototype={
$0(){return A.jm(this.a)},
$S:56}
A.he.prototype={
$5(a,b,c,d,e){return B.b.n(this.a,new A.as(a,b,c,d,e))},
$S:41}
A.hj.prototype={
$1(a){A.k(a)
return B.b.u(this.a.a.b,a)},
$S:0}
A.hk.prototype={
$1(a){t.a.a(a)
return B.b.H(this.a.a.b,J.kT(a))},
$S:5}
A.hh.prototype={
$1(a){var s
A.k(a)
s=$.hS().S(a)
if(s==null)s=null
else{s=s.b
if(0>=s.length)return A.d(s,0)
s=s[0]}return s===a},
$S:0}
A.hl.prototype={
$2(a,b){var s,r
t.q.a(b)
s=this.a
r=s.a.c.j(0,a)
if((r==null?null:J.ae(r))===1){s=s.a.c.j(0,a)
s.toString
s=J.e1(b,J.bR(s))}else s=!1
return s},
$S:42}
A.hf.prototype={
$6$adults$fits(a,b,c,d,e,f){var s,r,q
t.a.a(a)
if(this.a.a.b.length!==a.length||!B.b.aq(a,this.b))return
s=A.w(a)
r=new A.H(a,s.h("a(1)").a(new A.hg()),s.h("H<1,a>")).v(0," + ")
s=f?B.k:B.f
q=f?b:"The name does not show that it meets the conditions. "+b
this.d.$5(s,r,q,c,d)},
$5$fits(a,b,c,d,e){return this.$6$adults$fits(a,b,c,d,!1,e)},
$S:43}
A.hg.prototype={
$1(a){A.k(a)
if(0>=a.length)return A.d(a,0)
return a[0].toUpperCase()+B.a.V(a,1)},
$S:1}
A.hi.prototype={
$2(a,b){var s,r=t.eu
r.a(a)
r.a(b)
r=a.a
s=b.a
return r!==s?r.a-s.a:B.a.Y(b.e,a.e)},
$S:44}
A.hb.prototype={
$1(a){var s=B.z.j(0,a.j(0,0))
s.toString
return s},
$S:3}
A.fF.prototype={
$1(a){var s
A.k(a)
s=this.a
return a.length>3?B.a.E(s,a):s===a},
$S:0}
A.dj.prototype={}
A.en.prototype={
$1(a){return A.k(a).length!==0},
$S:0}
A.ep.prototype={
$1(a){return B.G.u(0,a)||B.p.gK().H(0,new A.eq(a))},
$S:0}
A.eq.prototype={
$1(a){return A.jV(t.a.a(a),this.a)},
$S:5}
A.eo.prototype={
$1(a){return A.bt(A.cS(A.k(a)))},
$S:1}
A.h7.prototype={
$1(a){var s=t.N
return A.la(a.cP(new A.h8(),s),s)},
$S:45}
A.h8.prototype={
$1(a){return B.j.aW(a,null)},
$S:46}
A.h2.prototype={
$1(a){return A.nM(J.cT(t.j.a(B.j.aV(A.k(a),null)),t.N))},
$S:16}
A.h3.prototype={
$1(a){return B.j.aW(A.nz(A.k(a)),null)},
$S:1}
A.h4.prototype={
$1(a){return B.j.aW(A.nD(A.k(a)),null)},
$S:1}
A.h5.prototype={
$1(a){return this.a.$1(A.dZ(A.k(a)))},
$S:17}
A.h6.prototype={
$1(a){return this.a.$1(A.e_(A.k(a)))},
$S:17}
A.ha.prototype={
$1(a){return A.k(a).toLowerCase()==="medicine"},
$S:0}
A.hs.prototype={
$2(a6,a7){var s=0,r=A.b2(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
var $async$$2=A.b3(function(a8,a9){if(a8===1)return A.b_(a9,r)
for(;;)switch(s){case 0:a0=A.nC(a6)
a1=a0.a
a2=t.a
a3=A.P(a0.b,a2)
for(p=a1.length,o=t.s,n=0;n<a1.length;a1.length===p||(0,A.I)(a1),++n)a3.push(A.f([a1[n]],o))
if(a3.length===0){q=null
s=1
break}p=A.f([],o)
for(m=a3.length,n=0;n<a3.length;a3.length===m||(0,A.I)(a3),++n){l=a3[n]
k=A.f([],o)
for(j=J.D(l);j.i();)k.push('indications_and_usage:"'+j.gl()+'"')
p.push("("+B.b.v(k," OR ")+")")}p.push("_exists_:openfda.application_number")
if(!B.b.H(a3,new A.hu()))p.push('NOT indications_and_usage:"comprehensive cardiovascular risk"')
i=B.b.v(p," AND ")
p=t.N
s=3
return A.ac(A.bL(A.F(["search",i,"count","openfda.generic_name.exact","limit","1000"],p,p)),$async$$2)
case 3:h=a9
g=A.ab(p,a2)
a2=h==null?null:h.j(0,"results")
t.g.a(a2)
a2=J.D(a2==null?B.d:a2)
m=t.dG
k=t.e
j=k.h("z.E")
while(a2.i()){f=A.k(J.b7(a2.gl(),"term"))
e=$.ft.j(0,A.kc(A.jW(f)))
if(e==null)e=B.e
d=e.length
n=0
for(;n<e.length;e.length===d||(0,A.I)(e),++n){c=e[n]
b=A.P(new A.H(A.f(c.split("|"),o),m.a(A.k7()),k),j)
if(A.kh(f,b)){b=g.j(0,c)
if(b==null){b=A.f([],o)
g.q(0,c,b)}B.b.n(b,f)}}}if(g.a===0){q=null
s=1
break}a2=g.$ti.h("Z<1>")
o=a2.h("o(c.E)")
m=a2.h("x<c.E>")
k=A.P(new A.x(new A.Z(g,a2),o.a(new A.hv()),m),p)
B.b.M(k,new A.x(new A.Z(g,a2),o.a(new A.hw()),m))
a2=A.f([],t.f9)
for(o=A.ah(k,0,A.b4(20,"count",t.S),A.w(k).c),m=o.$ti,o=new A.a2(o,o.gk(0),m.h("a2<z.E>")),m=m.h("z.E");o.i();){j=o.d
a2.push(new A.hx(i,g,j==null?m.a(j):j,a3).$0())}a3=t.gR
a4=A
a5=A
s=4
return A.ac(A.lb(a2,t.h),$async$$2)
case 4:a=a4.P(new a5.cb(a9,a3),a3.h("c.E"))
a2=a.length
q=a2===0?null:A.F(["total",a2,"more",k.length>20,"all",!0,"meant",a7,"hits",a],p,t.z)
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$$2,r)},
$S:48}
A.hu.prototype={
$1(a){return J.e1(t.a.a(a),"hypertension")},
$S:5}
A.hv.prototype={
$1(a){return!B.a.u(A.k(a),"|")},
$S:0}
A.hw.prototype={
$1(a){return B.a.u(A.k(a),"|")},
$S:0}
A.hx.prototype={
$0(){var s=0,r=A.b2(t.h),q,p=this,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.b3(function(a,b){if(a===1)return A.b_(b,r)
for(;;)switch(s){case 0:g=p.c
f=p.b.j(0,g)
f.toString
f=A.ah(f,0,A.b4(4,"count",t.S),A.w(f).c)
o=f.$ti
n=t.N
s=3
return A.ac(A.bL(A.F(["search",p.a+" AND ("+new A.H(f,o.h("a(z.E)").a(new A.ht()),o.h("H<z.E,a>")).v(0," OR ")+")","sort","effective_time:desc","limit","1"],n,n)),$async$$0)
case 3:m=b
if(m==null)f=null
else{f=m.j(0,"results")
f=f==null?null:J.b7(f,0)}t.h.a(f)
if(f==null){q=null
s=1
break}o=t.j
l=J.e2(o.a(f.j(0,"indications_and_usage"))," ")
k=$.hR()
j=f.j(0,"openfda")
j=j==null?null:J.b7(j,"route")
t.g.a(j)
i=k.cw(g,J.cT(j==null?B.d:j,n))
h=A.mZ(l,p.d)
if(i.length===0||h==null)g=null
else{g=B.b.gI(i)
k=i.length
$.hR()
j=B.b.gI(i)
n=A.F(["name",g,"same",k,"limited",A.iy(A.i0(A.iq(j),"x",j)).length!==0,"use",h,"guide",!1,"date","","made",J.bQ(o.a(J.b7(f.j(0,"openfda"),"generic_name")))],n,t.z)
g=n}q=g
s=1
break
case 1:return A.b0(q,r)}})
return A.b1($async$$0,r)},
$S:49}
A.ht.prototype={
$1(a){return'openfda.generic_name.exact:"'+A.k(a)+'"'},
$S:1}
A.fK.prototype={
$1(a){var s=J.cV(t.a.a(a),A.k4(),t.N).v(0,"|")
return A.h("\\b("+A.t(s," ","[ -]+")+")\\b",!1,!1,!1)},
$S:50}
A.fL.prototype={
$1(a){var s
A.k(a)
s=this.a
if(A.nt(a,s))s=s.b.test(a)
else s=!1
return s},
$S:0}
A.fM.prototype={
$1(a){return t.a.a(a)},
$S:51}
A.fN.prototype={
$1(a){var s,r,q,p,o,n,m
A.k(a)
s=this.a.S(a).b.index
r=a.length
q=r<=260||s<120?0:B.a.ac(a," ",s-100)+1
p=r-q<=260?r:B.a.cF(a," ",q+250)
o=q>0?"\u2026 ":""
n=B.a.p(a,q,p)
m=p<r?" \u2026":""
return o+n+m},
$S:1}
A.fO.prototype={
$1(a){return"\x01"+A.n(a.j(0,0))+"\x02"},
$S:3}
A.hp.prototype={
$1(a){var s,r,q
A.k(a)
if(0>=a.length)return A.d(a,0)
s=a[0]
r=this.a
q=r.length
if(0>=q)return A.d(r,0)
if(s===r[0]){s=A.iv(r,a)
s=s<=(q>8?2:1)}else s=!1
return s},
$S:0}
A.hq.prototype={
$0(){this.a.a=!0
return this.b.a},
$S:52}
A.fT.prototype={
$3(a,b,c){return A.bO(a,A.h(b,!1,!1,!1),t.A.a(t.L.a(new A.fU(c))),null)},
$S:53}
A.fU.prototype={
$1(a){return this.a},
$S:3}
A.fR.prototype={
$1(a){return A.n(a.j(0,1))+"fever"},
$S:3}
A.fS.prototype={
$1(a){var s=a.j(0,7)
s.toString
return"with"+B.a.p(s,0,4)},
$S:3}
A.d_.prototype={
bS(a){var s,r,q,p,o,n,m,l
for(s=J.D(a),r=t.N,q=this.a,p=t.s;s.i();){o=s.gl()
n=A.kb(o)
m=A.l(n).h("Z<1>")
m=A.i_(new A.Z(n,m),m.h("a(c.E)").a(A.nA()),m.h("c.E"),r)
l=A.j_(A.l(m).h("c.E"))
l.M(0,m)
if(l.a!==0){n=A.P(l,A.l(l).c)
B.b.ag(n)
n=B.b.v(n,"|")
m=q.j(0,n)
if(m==null){m=A.f([],p)
q.q(0,n,m)
n=m}else n=m
B.b.n(n,o)}}},
bY(a){var s,r
A.k(a)
s=this.b
r=s.j(0,a)
if(r==null){r=B.b.H(A.iy(A.i0(A.iq(a),"x",a)),new A.e5())
s.q(0,a,r)
s=r}else s=r
return!s},
cw(a,b){var s,r,q,p,o,n,m,l
t.a.a(b)
s=A.f([],t.s)
r=this.a.j(0,a)
if(r==null)r=B.e
q=r.length
p=b.ga5(b)
o=0
for(;o<r.length;r.length===q||(0,A.I)(r),++o){n=r[o]
if(b.gk(0)===0||J.hT(A.hm(n),p))s.push(n)}if(b.gk(0)===0){for(r=["ORAL","INTRAVENOUS"],q=r.length,p=t.Q,m=t.U,o=0;o<q;++o){l=new A.x(s,p.a(new A.e6(r[o])),m)
if(!l.gB(0)){s=m.h("x<c.E>")
s=A.P(new A.x(l,m.h("o(c.E)").a(this.gb5()),s),s.h("c.E"))
return s}}r=A.ej(t.N)
for(q=s.length,o=0;o<s.length;s.length===q||(0,A.I)(s),++o)r.n(0,J.kV(A.hm(s[o])))
if(r.a>1)return B.e}r=t.U
s=A.P(new A.x(s,t.Q.a(this.gb5()),r),r.h("c.E"))
return s}}
A.e5.prototype={
$1(a){var s=t.eu.a(a).a
return s===B.h||s===B.F},
$S:54}
A.e6.prototype={
$1(a){return J.e1(A.hm(A.k(a)),this.a)},
$S:0};(function aliases(){var s=J.aT.prototype
s.bR=s.m
s=A.c.prototype
s.bQ=s.cV})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_1,p=hunkHelpers._instance_1u,o=hunkHelpers._static_0
s(J,"mB","lk",55)
r(J.v.prototype,"ga5","u",4)
r(A.aJ.prototype,"ga5","u",4)
q(A,"mO","mQ",3)
p(A.aS.prototype,"gbw","cC",0)
q(A,"n8","lJ",6)
q(A,"n9","lK",6)
q(A,"na","lL",6)
o(A,"k2","n2",2)
r(A.u.prototype,"ga5","u",4)
q(A,"ne","mq",13)
q(A,"k4","lw",1)
q(A,"k5","lM",37)
r(A.c.prototype,"ga5","u",4)
q(A,"k7","n7",1)
q(A,"ni","ii",1)
q(A,"nA","nB",1)
p(A.d_.prototype,"gb5","bY",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.hW,J.A,A.cj,J.b8,A.c,A.bS,A.E,A.eE,A.a2,A.c5,A.cp,A.bZ,A.cl,A.bW,A.cc,A.a8,A.J,A.ai,A.bv,A.bn,A.aV,A.eG,A.eD,A.bX,A.cD,A.aP,A.L,A.ei,A.bg,A.c4,A.bf,A.aS,A.cv,A.aI,A.cn,A.dT,A.at,A.dM,A.dV,A.fd,A.dH,A.av,A.Y,A.eF,A.dJ,A.bm,A.Q,A.dI,A.dR,A.eL,A.dP,A.au,A.u,A.ba,A.d3,A.f8,A.fn,A.bb,A.aQ,A.eS,A.dt,A.cm,A.eT,A.aD,A.a_,A.R,A.dU,A.a1,A.cJ,A.eI,A.dQ,A.eC,A.em,A.er,A.as,A.bl,A.aX,A.dj,A.d_])
q(J.A,[J.dc,J.c1,J.M,J.bx,J.by,J.bw,J.aR])
q(J.M,[J.aT,J.v,A.bz,A.c8])
q(J.aT,[J.dv,J.bk,J.am])
r(J.db,A.cj)
r(J.ee,J.v)
q(J.bw,[J.c0,J.dd])
q(A.c,[A.aJ,A.m,A.bi,A.x,A.bY,A.ck,A.cb,A.c_,A.cu,A.dG,A.dS,A.bG])
q(A.aJ,[A.b9,A.cL])
r(A.cs,A.b9)
r(A.cr,A.cL)
r(A.aC,A.cr)
q(A.E,[A.dh,A.aG,A.de,A.dC,A.dx,A.dL,A.c3,A.cW,A.aq,A.co,A.dB,A.bB,A.d2])
q(A.m,[A.z,A.bd,A.Z,A.bh,A.aF])
q(A.z,[A.a9,A.H,A.ci,A.dO,A.ct])
r(A.bc,A.bi)
r(A.e7,A.ck)
r(A.bV,A.c_)
q(A.ai,[A.aL,A.bE])
q(A.aL,[A.i,A.cA,A.bF,A.cB])
r(A.r,A.bE)
q(A.bv,[A.a7,A.ar])
q(A.aV,[A.bT,A.cC])
r(A.bU,A.bT)
r(A.cd,A.aG)
q(A.aP,[A.d0,A.d1,A.dA,A.fX,A.fZ,A.eP,A.eO,A.fq,A.eb,A.f1,A.f4,A.ek,A.fh,A.e8,A.hc,A.hd,A.fH,A.h1,A.ho,A.hn,A.hr,A.fC,A.fD,A.fE,A.hy,A.fG,A.hB,A.hz,A.hC,A.hL,A.hA,A.hG,A.hH,A.hI,A.hJ,A.hK,A.hF,A.hD,A.hE,A.ev,A.ew,A.ex,A.es,A.ey,A.ez,A.eB,A.hO,A.hN,A.fs,A.fu,A.fa,A.fb,A.fw,A.fy,A.fz,A.he,A.hj,A.hk,A.hh,A.hf,A.hg,A.hb,A.fF,A.en,A.ep,A.eq,A.eo,A.h7,A.h8,A.h2,A.h3,A.h4,A.h5,A.h6,A.ha,A.hu,A.hv,A.hw,A.ht,A.fK,A.fL,A.fM,A.fN,A.fO,A.hp,A.fT,A.fU,A.fR,A.fS,A.e5,A.e6])
q(A.dA,[A.dz,A.bu])
q(A.L,[A.aE,A.dN])
q(A.d1,[A.ef,A.fY,A.fr,A.fP,A.ec,A.f2,A.f5,A.el,A.f9,A.fl,A.eJ,A.fk,A.fj,A.ea,A.e9,A.h0,A.et,A.eu,A.eA,A.fx,A.hl,A.hi,A.hs])
r(A.c2,A.aE)
q(A.c8,[A.dk,A.a3])
q(A.a3,[A.cw,A.cy])
r(A.cx,A.cw)
r(A.c6,A.cx)
r(A.cz,A.cy)
r(A.c7,A.cz)
q(A.c6,[A.dl,A.dm])
q(A.c7,[A.dn,A.dp,A.dq,A.dr,A.ds,A.c9,A.ca])
r(A.cE,A.dL)
q(A.d0,[A.eQ,A.eR,A.fe,A.eU,A.eY,A.eX,A.eW,A.eV,A.f0,A.f_,A.eZ,A.f3,A.eN,A.eM,A.fJ,A.fv,A.fI,A.hx,A.hq])
r(A.cq,A.dJ)
r(A.aK,A.cC)
q(A.ba,[A.cZ,A.d5,A.df])
q(A.d3,[A.e4,A.eh,A.eg,A.eK])
r(A.dg,A.c3)
r(A.f7,A.f8)
r(A.dF,A.d5)
q(A.aq,[A.cf,A.d7])
r(A.dK,A.cJ)
r(A.aU,A.eS)
s(A.cL,A.u)
s(A.cw,A.u)
s(A.cx,A.J)
s(A.cy,A.u)
s(A.cz,A.J)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",q:"double",a5:"num",a:"String",o:"bool",R:"Null",j:"List",p:"Object",N:"Map",K:"JSObject"},mangledNames:{},types:["o(a)","a(a)","~()","a(ay)","o(p?)","o(j<a>)","~(~())","~(@)","b(b,b)","R()","R(p,an)","~(p?,p?)","~(a,@)","@(@)","a(aX)","~(a,j<b>)","~(a)","K(a)","R(@)","~(a,a?)","p?(p?)","p(p,an)","a(q)","R(~())","@(a)","a(c<a>)","0&(a,b?)","+(b,b)(bj)","R(am,am)","~(j<b>,b,o)","~(p,an)","a5(b)","a?(j<a>)","j<N<a,a>>(a)","j<bl>()","~(b,@)","o(+(a,a,a))","b(b)","o(b)","o(a_<a,j<q>>)","@(@,a)","~(aU,a,a,a,a)","o(a,j<q>)","~(j<a>,a,a,a{adults:o,fits!o})","b(as,as)","K(aa<p?>)","a(p?)","R(@,an)","aa<N<a,@>?>(a,a?)","aa<N<a,@>?>()","ch(j<a>)","j<a>(j<a>)","a()","a(a,a,a)","o(as)","b(@,@)","aX()","b(b,j<q>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.i&&a.b(c.a)&&b.b(c.b),"2;guess,name":(a,b)=>c=>c instanceof A.cA&&a.b(c.a)&&b.b(c.b),"2;hits,total":(a,b)=>c=>c instanceof A.bF&&a.b(c.a)&&b.b(c.b),"2;other,said":(a,b)=>c=>c instanceof A.cB&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.r&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.m4(v.typeUniverse,JSON.parse('{"am":"aT","dv":"aT","bk":"aT","nR":"bz","dc":{"A":[],"o":[],"B":[]},"c1":{"A":[],"R":[],"B":[]},"M":{"A":[],"K":[]},"aT":{"M":[],"A":[],"K":[]},"bx":{"A":[]},"by":{"A":[]},"v":{"j":["1"],"M":[],"m":["1"],"A":[],"K":[],"c":["1"]},"db":{"cj":[]},"ee":{"v":["1"],"j":["1"],"M":[],"m":["1"],"A":[],"K":[],"c":["1"]},"b8":{"y":["1"]},"bw":{"q":[],"a5":[],"A":[],"af":["a5"]},"c0":{"q":[],"b":[],"a5":[],"A":[],"af":["a5"],"B":[]},"dd":{"q":[],"a5":[],"A":[],"af":["a5"],"B":[]},"aR":{"a":[],"A":[],"af":["a"],"du":[],"B":[]},"aJ":{"c":["2"]},"bS":{"y":["2"]},"b9":{"aJ":["1","2"],"c":["2"],"c.E":"2"},"cs":{"b9":["1","2"],"aJ":["1","2"],"m":["2"],"c":["2"],"c.E":"2"},"cr":{"u":["2"],"j":["2"],"aJ":["1","2"],"m":["2"],"c":["2"]},"aC":{"cr":["1","2"],"u":["2"],"j":["2"],"aJ":["1","2"],"m":["2"],"c":["2"],"u.E":"2","c.E":"2"},"dh":{"E":[]},"m":{"c":["1"]},"z":{"m":["1"],"c":["1"]},"a9":{"z":["1"],"m":["1"],"c":["1"],"z.E":"1","c.E":"1"},"a2":{"y":["1"]},"bi":{"c":["2"],"c.E":"2"},"bc":{"bi":["1","2"],"m":["2"],"c":["2"],"c.E":"2"},"c5":{"y":["2"]},"H":{"z":["2"],"m":["2"],"c":["2"],"z.E":"2","c.E":"2"},"x":{"c":["1"],"c.E":"1"},"cp":{"y":["1"]},"bY":{"c":["2"],"c.E":"2"},"bZ":{"y":["2"]},"ck":{"c":["1"],"c.E":"1"},"e7":{"ck":["1"],"m":["1"],"c":["1"],"c.E":"1"},"cl":{"y":["1"]},"bd":{"m":["1"],"c":["1"],"c.E":"1"},"bW":{"y":["1"]},"cb":{"c":["1"],"c.E":"1"},"cc":{"y":["1"]},"c_":{"c":["+(b,1)"],"c.E":"+(b,1)"},"bV":{"c_":["1"],"m":["+(b,1)"],"c":["+(b,1)"],"c.E":"+(b,1)"},"a8":{"y":["+(b,1)"]},"ci":{"z":["1"],"m":["1"],"c":["1"],"z.E":"1","c.E":"1"},"i":{"aL":[],"ai":[]},"cA":{"aL":[],"ai":[]},"bF":{"aL":[],"ai":[]},"cB":{"aL":[],"ai":[]},"r":{"bE":[],"ai":[]},"bv":{"N":["1","2"]},"a7":{"bv":["1","2"],"N":["1","2"]},"cu":{"c":["1"],"c.E":"1"},"bn":{"y":["1"]},"ar":{"bv":["1","2"],"N":["1","2"]},"bT":{"aV":["1"],"m":["1"],"c":["1"]},"bU":{"bT":["1"],"aV":["1"],"m":["1"],"c":["1"]},"cd":{"aG":[],"E":[]},"de":{"E":[]},"dC":{"E":[]},"cD":{"an":[]},"aP":{"be":[]},"d0":{"be":[]},"d1":{"be":[]},"dA":{"be":[]},"dz":{"be":[]},"bu":{"be":[]},"dx":{"E":[]},"aE":{"L":["1","2"],"hY":["1","2"],"N":["1","2"],"L.K":"1","L.V":"2"},"Z":{"m":["1"],"c":["1"],"c.E":"1"},"bg":{"y":["1"]},"bh":{"m":["1"],"c":["1"],"c.E":"1"},"c4":{"y":["1"]},"aF":{"m":["a_<1,2>"],"c":["a_<1,2>"],"c.E":"a_<1,2>"},"bf":{"y":["a_<1,2>"]},"c2":{"aE":["1","2"],"L":["1","2"],"hY":["1","2"],"N":["1","2"],"L.K":"1","L.V":"2"},"aL":{"ai":[]},"bE":{"ai":[]},"aS":{"ch":[],"du":[]},"cv":{"bj":[],"ay":[]},"dG":{"c":["bj"],"c.E":"bj"},"aI":{"y":["bj"]},"cn":{"ay":[]},"dS":{"c":["ay"],"c.E":"ay"},"dT":{"y":["ay"]},"bz":{"M":[],"A":[],"K":[],"B":[]},"c8":{"M":[],"A":[],"K":[]},"dk":{"M":[],"A":[],"K":[],"B":[]},"a3":{"ag":["1"],"M":[],"A":[],"K":[]},"c6":{"u":["q"],"a3":["q"],"j":["q"],"ag":["q"],"M":[],"m":["q"],"A":[],"K":[],"c":["q"],"J":["q"]},"c7":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"]},"dl":{"u":["q"],"a3":["q"],"j":["q"],"ag":["q"],"M":[],"m":["q"],"A":[],"K":[],"c":["q"],"J":["q"],"B":[],"u.E":"q","J.E":"q"},"dm":{"u":["q"],"a3":["q"],"j":["q"],"ag":["q"],"M":[],"m":["q"],"A":[],"K":[],"c":["q"],"J":["q"],"B":[],"u.E":"q","J.E":"q"},"dn":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"dp":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"dq":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"dr":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"ds":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"c9":{"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"ca":{"i6":[],"u":["b"],"a3":["b"],"j":["b"],"ag":["b"],"M":[],"m":["b"],"A":[],"K":[],"c":["b"],"J":["b"],"B":[],"u.E":"b","J.E":"b"},"dL":{"E":[]},"cE":{"aG":[],"E":[]},"av":{"y":["1"]},"bG":{"c":["1"],"c.E":"1"},"Y":{"E":[]},"cq":{"dJ":["1"]},"Q":{"aa":["1"]},"aK":{"aV":["1"],"iZ":["1"],"m":["1"],"c":["1"]},"au":{"y":["1"]},"L":{"N":["1","2"]},"aV":{"m":["1"],"c":["1"]},"cC":{"aV":["1"],"m":["1"],"c":["1"]},"dN":{"L":["a","@"],"N":["a","@"],"L.K":"a","L.V":"@"},"dO":{"z":["a"],"m":["a"],"c":["a"],"z.E":"a","c.E":"a"},"cZ":{"ba":["j<b>","a"]},"d5":{"ba":["a","j<b>"]},"c3":{"E":[]},"dg":{"E":[]},"df":{"ba":["p?","a"]},"dF":{"ba":["a","j<b>"]},"bb":{"af":["bb"]},"q":{"a5":[],"af":["a5"]},"aQ":{"af":["aQ"]},"b":{"a5":[],"af":["a5"]},"j":{"m":["1"],"c":["1"]},"a5":{"af":["a5"]},"ch":{"du":[]},"bj":{"ay":[]},"a":{"af":["a"],"du":[]},"cW":{"E":[]},"aG":{"E":[]},"aq":{"E":[]},"cf":{"E":[]},"d7":{"E":[]},"co":{"E":[]},"dB":{"E":[]},"bB":{"E":[]},"d2":{"E":[]},"dt":{"E":[]},"cm":{"E":[]},"ct":{"z":["1"],"m":["1"],"c":["1"],"z.E":"1","c.E":"1"},"dU":{"an":[]},"a1":{"ly":[]},"cJ":{"dD":[]},"dQ":{"dD":[]},"dK":{"dD":[]},"le":{"j":["b"],"m":["b"],"c":["b"]},"i6":{"j":["b"],"m":["b"],"c":["b"]},"lE":{"j":["b"],"m":["b"],"c":["b"]},"lc":{"j":["b"],"m":["b"],"c":["b"]},"lC":{"j":["b"],"m":["b"],"c":["b"]},"ld":{"j":["b"],"m":["b"],"c":["b"]},"lD":{"j":["b"],"m":["b"],"c":["b"]},"l8":{"j":["q"],"m":["q"],"c":["q"]},"l9":{"j":["q"],"m":["q"],"c":["q"]}}'))
A.m3(v.typeUniverse,JSON.parse('{"cL":2,"a3":1,"cC":1,"d3":2}'))
var u={v:"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00",g:' AND openfda.product_type.exact:"HUMAN PRESCRIPTION DRUG"',y:"Dextromethorphan + Triprolidine + Phenylephrine",c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",C:"The Delhi High Court quashed this notification in 2019. The government appealed, and the outcome is not recorded here.",d:"The Supreme Court left this one open in 2019, and an expert committee was still examining it in November 2021.",A:"\\b(prolonged|extended|sustained|modified|controlled|sr|er|xr|mr|cr)\\b"}
var t=(function rtii(){var s=A.al
return{n:s("Y"),e8:s("af<@>"),w:s("a7<a,a>"),dy:s("bb"),fu:s("aQ"),W:s("m<@>"),C:s("E"),Z:s("be"),v:s("ar<b,a>"),gd:s("A"),cs:s("c<a>"),R:s("c<@>"),hb:s("c<b>"),f9:s("v<aa<N<a,@>?>>"),gL:s("v<j<j<a>>>"),E:s("v<j<a>>"),J:s("v<N<a,p>>"),gE:s("v<N<a,a>>"),X:s("v<N<a,@>>"),f:s("v<p>"),eL:s("v<+(j<a>,ch)>"),k:s("v<+(a,j<a>)>"),D:s("v<+guess,name(o,a)>"),p:s("v<+(a,a,a)>"),c:s("v<as>"),s:s("v<a>"),G:s("v<bl>"),f7:s("v<o>"),u:s("v<q>"),o:s("v<@>"),t:s("v<b>"),T:s("c1"),m:s("K"),O:s("am"),aU:s("ag<@>"),aX:s("M"),a:s("j<a>"),ej:s("j<bl>"),q:s("j<q>"),j:s("j<@>"),I:s("j<b>"),d8:s("a_<a,j<q>>"),P:s("N<a,@>"),eO:s("N<@,@>"),e:s("H<a,a>"),gR:s("cb<N<a,@>>"),b:s("R"),K:s("p"),gT:s("nS"),bQ:s("+()"),g6:s("+(b,a)"),d3:s("+(b,o)"),dL:s("+(b,b)"),bl:s("+(a,a,a)"),eu:s("as"),F:s("bj"),bJ:s("ci<a>"),l:s("an"),N:s("a"),L:s("a(ay)"),dG:s("a(a)"),ec:s("a9<a>"),dm:s("B"),eK:s("aG"),ak:s("bk"),dD:s("dD"),ce:s("x<j<a>>"),bv:s("x<+(a,a,a)>"),U:s("x<a>"),_:s("Q<@>"),y:s("o"),ah:s("o(j<a>)"),al:s("o(p)"),c8:s("o(+(a,a,a))"),Q:s("o(a)"),i:s("q"),z:s("@"),fO:s("@()"),x:s("@(p)"),Y:s("@(p,an)"),S:s("b"),eH:s("aa<R>?"),an:s("K?"),g:s("j<@>?"),h:s("N<a,@>?"),V:s("p?"),dk:s("a?"),A:s("a(ay)?"),d:s("bm<@,@>?"),br:s("dP?"),fQ:s("o?"),B:s("q?"),h6:s("b?"),cg:s("a5?"),r:s("a5"),H:s("~"),M:s("~()"),cA:s("~(a,@)"),as:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.R=J.A.prototype
B.b=J.v.prototype
B.c=J.c0.prototype
B.n=J.bw.prototype
B.a=J.aR.prototype
B.S=J.am.prototype
B.T=J.M.prototype
B.C=A.ca.prototype
B.E=J.dv.prototype
B.q=J.bk.prototype
B.fN=new A.e4()
B.H=new A.cZ()
B.r=new A.bW(A.al("bW<0&>"))
B.u=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.I=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.N=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.J=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.M=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.L=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.K=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.t=function(hooks) { return hooks; }

B.j=new A.df()
B.O=new A.dt()
B.l=new A.eE()
B.m=new A.dF()
B.P=new A.eK()
B.i=new A.eL()
B.o=new A.dU()
B.Q=new A.aQ(0)
B.v=new A.aQ(25e6)
B.U=new A.eg(null)
B.V=new A.eh(null)
B.a_=s([20],t.u)
B.a7=s([3,5,7],t.t)
B.a9=s([""],t.o)
B.bc=s(["amidopyrine","aminopyrine"],t.s)
B.fr=new A.r(B.bc,"G.S.R. 578(E)","1983-07-23")
B.cH=s(["phenacetin"],t.s)
B.fu=new A.r(B.cH,"G.S.R. 578(E)","1983-07-23")
B.cr=s(["nialamide"],t.s)
B.eY=new A.r(B.cr,"G.S.R. 578(E)","1983-07-23")
B.cM=s(["practolol"],t.s)
B.fb=new A.r(B.cM,"G.S.R. 578(E)","1983-07-23")
B.cl=s(["methapyrilene"],t.s)
B.fo=new A.r(B.cl,"G.S.R. 578(E)","1983-07-23")
B.cm=s(["methaqualone"],t.s)
B.f9=new A.r(B.cm,"G.S.R. 49(E)","1984-01-31")
B.a1=s(["chloral hydrate","chloral"],t.s)
B.eZ=new A.r(B.a1,"G.S.R. 304(E)","1991-06-07")
B.bQ=s(["fenfluramine","dexfenfluramine"],t.s)
B.eV=new A.r(B.bQ,"G.S.R. 499(E)","1998-08-14")
B.bh=s(["astemizole"],t.s)
B.f0=new A.r(B.bh,"G.S.R. 191(E)","2003-03-05")
B.dd=s(["terfenadine"],t.s)
B.fw=new A.r(B.dd,"G.S.R. 191(E)","2003-03-05")
B.cI=s(["phenformin"],t.s)
B.f3=new A.r(B.cI,"G.S.R. 780(E)","2003-10-01")
B.cU=s(["rofecoxib"],t.s)
B.fi=new A.r(B.cU,"G.S.R. 810(E)","2004-12-13")
B.dk=s(["valdecoxib"],t.s)
B.fh=new A.r(B.dk,"G.S.R. 510(E)","2005-07-28")
B.cT=s(["rimonabant"],t.s)
B.fm=new A.r(B.cT,"G.S.R. 884(E)","2009-12-11")
B.cV=s(["rosiglitazone"],t.s)
B.f1=new A.r(B.cV,"G.S.R. 910(E)","2010-11-12")
B.bp=s(["cisapride"],t.s)
B.f6=new A.r(B.bp,"G.S.R. 82(E)","2011-02-10")
B.aY=s(["sibutramine","r-sibutramine"],t.s)
B.fc=new A.r(B.aY,"G.S.R. 82(E)","2011-02-10")
B.dc=s(["tegaserod"],t.s)
B.fs=new A.r(B.dc,"G.S.R. 218(E)","2011-03-16")
B.au=s([B.fr,B.fu,B.eY,B.fb,B.fo,B.f9,B.eZ,B.eV,B.f0,B.fw,B.f3,B.fi,B.fh,B.fm,B.f1,B.f6,B.fc,B.fs],A.al("v<+(j<a>,a,a)>"))
B.aC=s(["","tablet","capsule","liquid","dispersible"],t.s)
B.w=s(["vertigo","dizziness","giddiness","vomiting","nausea","itching","acidity","heartburn","bloating","flatulence","indigestion","constipation","diarrhoea","diarrhea","asthma","wheezing","phlegm","cough","allergy","hives","migraine","headache","arthritis","angina","insomnia","anxiety","depression","seizure","epilepsy","worms","fungal","pimples","anaemia","anemia","osteoporosis","swelling","fever","diabetes","hypertension","cholesterol","toothache","motion","stomach","burning","glaucoma","piles","malaria","tuberculosis","psoriasis","eczema","pneumonia"],t.s)
B.bl=s(["boxed_warning"],t.s)
B.em=new A.i("Most serious warnings",B.bl)
B.c4=s(["indications_and_usage","purpose"],t.s)
B.dQ=new A.i("What it is used for",B.c4)
B.bF=s(["dosage_and_administration"],t.s)
B.e2=new A.i("Dose and how to take it",B.bF)
B.bs=s(["contraindications","do_not_use"],t.s)
B.ev=new A.i("Who should not take it",B.bs)
B.b8=s(["adverse_reactions","stop_use"],t.s)
B.eJ=new A.i("Side effects",B.b8)
B.Y=s(["warnings_and_cautions","warnings","ask_doctor","ask_doctor_or_pharmacist","when_using","precautions"],t.s)
B.eN=new A.i("Warnings",B.Y)
B.bI=s(["drug_interactions"],t.s)
B.eL=new A.i("With other medicines",B.bI)
B.aE=s(["pregnancy","pregnancy_or_breast_feeding"],t.s)
B.eI=new A.i("Pregnancy",B.aE)
B.cF=s(["pediatric_use"],t.s)
B.dZ=new A.i("Children",B.cF)
B.bX=s(["geriatric_use"],t.s)
B.eU=new A.i("Older people",B.bX)
B.cy=s(["overdosage"],t.s)
B.e7=new A.i("If too much is taken",B.cy)
B.cj=s(["mechanism_of_action"],t.s)
B.dY=new A.i("How it works",B.cj)
B.aG=s([B.em,B.dQ,B.e2,B.ev,B.eJ,B.eN,B.eL,B.eI,B.dZ,B.eU,B.e7,B.dY],t.k)
B.a5=s([375],t.u)
B.f2=new A.r("esomeprazole",B.a5,"S.O. 3266(E)")
B.a0=s([250,500],t.u)
B.f8=new A.r("pantoprazole",B.a0,"S.O. 3267(E)")
B.aH=s([B.f2,B.f8],A.al("v<+(a,j<q>,a)>"))
B.bd=s(["analgin","metamizole","dipyrone"],t.s)
B.bA=s(["dextropropoxyphene","propoxyphene"],t.s)
B.bK=s([],t.c)
B.e=s([],t.s)
B.bL=s([],t.G)
B.d=s([],t.o)
B.bN=s(["eye","ear","skin"],t.s)
B.bU=s(["flupentixol"],t.s)
B.f_=new A.r("tetracycline","G.S.R. 578(E)","1983-07-23")
B.fl=new A.r("oxytetracycline","G.S.R. 322(E)","1984-05-03")
B.fx=new A.r("demeclocycline","G.S.R. 322(E)","1984-05-03")
B.co=s([B.f_,B.fl,B.fx],t.p)
B.cO=s(["pulmonaryhypertension"],t.s)
B.eT=new A.i("(pulmonary|lung) (arterial )?hypertension",B.cO)
B.b9=s(["glaucoma","eyehypertension","intraocular pressure"],t.s)
B.e4=new A.i("glaucoma|(high )?eye pressure|ocular hypertension",B.b9)
B.aZ=s(["lowsugar","hypoglycemia","hypoglycaemia"],t.s)
B.eb=new A.i("low (blood )?sugar|hypogly[ca]+emia",B.aZ)
B.c2=s(["hypotension"],t.s)
B.ey=new A.i("low (bp|blood pressure)|hypotension",B.c2)
B.cP=s(["hypertension","hypertensive","blood pressure","lowers bp"],t.s)
B.ef=new A.i("high (bp|blood pressure)|bp|blood pressure|hypertension",B.cP)
B.W=s(["diabetes","glycemic control","glycaemic control","anti diabetic","antidiabetic","lowers blood sugar","blood glucose","oral hypoglycemic","oral hypoglycaemic","niddm"],t.s)
B.eK=new A.i("(high )?(blood )?sugar|diabetes|diabetic",B.W)
B.c9=s(["cholesterol","hypercholesterolemia","hypercholesterolaemia","hyperlipidemia","hyperlipidaemia","dyslipidemia","dyslipidaemia"],t.s)
B.er=new A.i("(high )?cholesterol|lipids?",B.c9)
B.ai=s(["diarrhea","diarrhoea","anti diarrhoeal","antidiarrhoeal"],t.s)
B.en=new A.i("loose (motions?|stools?)|diarrh?oea|diarrhea",B.ai)
B.bS=s(["fever","pyrexia","antipyretic"],t.s)
B.ec=new A.i("fever|high temperature",B.bS)
B.dl=s(["vertigo","dizziness","giddiness"],t.s)
B.eG=new A.i("dizziness|dizzy|giddiness|giddy|vertigo|head spinning|spinning head",B.dl)
B.aN=s(["vomiting","nausea","emesis","antiemetic","anti emetic"],t.s)
B.e3=new A.i("vomiting|vomit|nausea|feeling sick",B.aN)
B.c7=s(["itching","itch","pruritus","pruritic"],t.s)
B.eB=new A.i("itching|itchy|itch",B.c7)
B.aS=s(["hyperacidity","acid damage","heartburn","reflux","gerd","gord"],t.s)
B.e1=new A.i("acidity|acid reflux|reflux|heart ?burn|gerd",B.aS)
B.a8=s(["flatulence","bloating","antiflatulent","gaseous distension"],t.s)
B.e5=new A.i("(wind|gas|bloating|bloated|flatulence)",B.a8)
B.c5=s(["indigestion","dyspepsia","dyspeptic"],t.s)
B.dX=new A.i("indigestion|dyspepsia",B.c5)
B.x=s(["constipation","laxative"],t.s)
B.eF=new A.i("constipation|constipated|hard stools?",B.x)
B.cK=s(["piles","haemorrhoids","hemorrhoids"],t.s)
B.ei=new A.i("piles|ha?emorrhoids?",B.cK)
B.b3=s(["rhinitis","nasal decongestant","nasal congestion","common cold"],t.s)
B.e8=new A.i("runny nose|blocked nose|stuffy nose|blocked or runny nose",B.b3)
B.b4=s(["common cold"],t.s)
B.eE=new A.i("common cold|cold",B.b4)
B.ay=s(["asthma","asthmatic","wheezing","bronchospasm"],t.s)
B.ed=new A.i("wheezing|wheeze|asthma",B.ay)
B.az=s(["mucolytic","expectorant","bronchial secretions","sputum"],t.s)
B.eq=new A.i("phlegm|mucus|wet cough",B.az)
B.bu=s(["cough","antitussive"],t.s)
B.eO=new A.i("cough(ing)?",B.bu)
B.cW=s(["allergy","allergic","antihistaminic","anti histaminic"],t.s)
B.ez=new A.i("allergy|allergic|allergies",B.cW)
B.dh=s(["urticaria","hives"],t.s)
B.ew=new A.i("hives",B.dh)
B.y=s(["migraine"],t.s)
B.eH=new A.i("migraines?",B.y)
B.c_=s(["headache"],t.s)
B.dU=new A.i("headaches?",B.c_)
B.d4=s(["arthritis","osteoarthritis","joint pain","joint disorders","arthritic"],t.s)
B.ej=new A.i("joint pains?|arthritis",B.d4)
B.cA=s(["gout","gouty","hyperuricemia","hyperuricaemia","uric acid"],t.s)
B.dT=new A.i("gout|(high )?uric acid",B.cA)
B.c8=s(["muscle spasm","muscle spasms","muscular spasm","musculoskeletal","skeletal muscle","painful spasms"],t.s)
B.eC=new A.i("muscle (spasms?|cramps?|pain)",B.c8)
B.bG=s(["dysmenorrhoea","dysmenorrhea","period pain"],t.s)
B.ea=new A.i("period pains?|painful periods?|menstrual (pain|cramps?)",B.bG)
B.cR=s(["menorrhagia","heavy menstrual bleeding"],t.s)
B.e_=new A.i("heavy periods?|heavy bleeding",B.cR)
B.b2=s(["abdominal pain","colic","abdominal cramps","smooth muscle spasm","antispasmodic"],t.s)
B.dN=new A.i("(stomach|abdominal|tummy|belly) (pain|ache|cramps?)|stomach ?ache",B.b2)
B.cp=s(["angina","angina pectoris","anginal"],t.s)
B.eM=new A.i("chest pain|angina",B.cp)
B.ac=s(["urinary tract infection","urinary tract infections","uti","cystitis","dysuria"],t.s)
B.dR=new A.i("burning (urine|urination|pee)|urine (infection|burning)|uti|painful urination",B.ac)
B.bB=s(["overactive bladder","urinary frequency","urinary incontinence","urge incontinence"],t.s)
B.ee=new A.i("(frequent urination|overactive bladder|urine leak(ing|age)?)",B.bB)
B.aq=s(["renal stones","kidney stones","urolithiasis","nephrolithiasis","renal calculi"],t.s)
B.dW=new A.i("kidney stones?",B.aq)
B.bH=s(["benign prostatic hyperplasia","benign prostatic hypertrophy","bph"],t.s)
B.dM=new A.i("(enlarged )?prostate",B.bH)
B.aP=s(["insomnia","sleep disorders","hypnotic"],t.s)
B.eS=new A.i("can ?t sleep|sleepless(ness)?|insomnia|trouble sleeping|poor sleep",B.aP)
B.bf=s(["anxiety","anxiolytic"],t.s)
B.eo=new A.i("anxiety|anxious|nervousness",B.bf)
B.cL=s(["depression","depressive","antidepressant"],t.s)
B.ex=new A.i("depression|depressed|low mood",B.cL)
B.ab=s(["seizures","epilepsy","epileptic","convulsions","antiepileptic"],t.s)
B.eh=new A.i("fits|seizures?|epilepsy",B.ab)
B.c3=s(["hypothyroidism"],t.s)
B.dP=new A.i("low thyroid|underactive thyroid|hypothyroidism",B.c3)
B.c1=s(["hyperthyroidism","thyrotoxicosis"],t.s)
B.eQ=new A.i("overactive thyroid|high thyroid|hyperthyroidism",B.c1)
B.aF=s(["worms","helminthic","anthelmintic","helminthiasis","roundworm","hookworm","ascariasis"],t.s)
B.et=new A.i("worms?",B.aF)
B.dv=s(["fungal","antifungal","anti fungal","tinea","candidiasis","ringworm"],t.s)
B.e9=new A.i("ring ?worm|fungal( infection)?|fungus",B.dv)
B.b6=s(["acne"],t.s)
B.eR=new A.i("pimples?|acne",B.b6)
B.cw=s(["alopecia","hair loss","baldness"],t.s)
B.eg=new A.i("hair loss|hair fall|baldness",B.cw)
B.aw=s(["anaemia","anemia","iron deficiency"],t.s)
B.dS=new A.i("anaemia|anemia|low blood|low h(a?e)?moglobin|low iron",B.aw)
B.cx=s(["osteoporosis"],t.s)
B.eA=new A.i("weak bones?|osteoporosis",B.cx)
B.br=s(["conjunctivitis"],t.s)
B.eD=new A.i("pink ?eye|red eyes?|eye infection",B.br)
B.a2=s(["dry eye","dry eyes"],t.s)
B.es=new A.i("dry eyes?",B.a2)
B.cb=s(["pharyngitis","tonsillitis","sore throat","throat infection"],t.s)
B.eP=new A.i("sore throat|throat (pain|infection)",B.cb)
B.cv=s(["oedema","edema","swelling","inflammation"],t.s)
B.eu=new A.i("swelling|swollen|water retention",B.cv)
B.am=s(["neuropathic pain","neuralgia","nerve pain"],t.s)
B.e6=new A.i("nerve pain",B.am)
B.aL=s(["dental pain","toothache","dental"],t.s)
B.el=new A.i("tooth ?ache|tooth pain|dental pain",B.aL)
B.cz=s(["motion sickness"],t.s)
B.dV=new A.i("travel sickness|motion sickness",B.cz)
B.ax=s(["tuberculosis","antitubercular","anti tubercular"],t.s)
B.e0=new A.i("tb|tuberculosis",B.ax)
B.cC=s(["pain","painful","analgesic"],t.s)
B.ek=new A.i("pain|painful|body ?ache|aches?",B.cC)
B.cu=s([B.eT,B.e4,B.eb,B.ey,B.ef,B.eK,B.er,B.en,B.ec,B.eG,B.e3,B.eB,B.e1,B.e5,B.dX,B.eF,B.ei,B.e8,B.eE,B.ed,B.eq,B.eO,B.ez,B.ew,B.eH,B.dU,B.ej,B.dT,B.eC,B.ea,B.e_,B.dN,B.eM,B.dR,B.ee,B.dW,B.dM,B.eS,B.eo,B.ex,B.eh,B.dP,B.eQ,B.et,B.e9,B.eR,B.eg,B.dS,B.eA,B.eD,B.es,B.eP,B.eu,B.e6,B.el,B.dV,B.e0,B.ek],t.k)
B.fa=new A.r("Nimesulide + Paracetamol dispersible tablets","S.O. 2394(E)","2023-06-02")
B.f4=new A.r("Amoxicillin + Bromhexine","S.O. 2395(E)","2023-06-02")
B.fz=new A.r("Pholcodine + Promethazine","S.O. 2396(E)","2023-06-02")
B.fy=new A.r("Chlorpheniramine maleate + Dextromethorphan + Guaifenesin + Ammonium Chloride + Menthol","S.O. 2397(E)","2023-06-02")
B.fk=new A.r("Chlorpheniramine Maleate + Codeine Syrup","S.O. 2398(E)","2023-06-02")
B.fq=new A.r("Ammonium Chloride + Bromhexine + Dextromethorphan","S.O. 2399(E)","2023-06-02")
B.fA=new A.r("Bromhexine + Dextromethorphan + Ammonium Chloride + Menthol","S.O. 2400(E)","2023-06-02")
B.fv=new A.r("Dextromethorphan + Chlorpheniramine + Guaifenesin + Ammonium Chloride","S.O. 2401(E)","2023-06-02")
B.fn=new A.r("Paracetamol + Bromhexine + Phenylephrine + Chlorpheniramine + Guaifenesin","S.O. 2402(E)","2023-06-02")
B.f7=new A.r("Salbutamol + Bromhexine","S.O. 2403(E)","2023-06-02")
B.fd=new A.r("Chlorpheniramine + Codeine Phosphate + Menthol Syrup","S.O. 2404(E)","2023-06-02")
B.eX=new A.r("Phenytoin + Phenobarbitone sodium","S.O. 2405(E)","2023-06-02")
B.fg=new A.r("Ammonium Chloride 100/125/110/130 mg + Sodium Citrate 40/55/46/55 mg + Chlorpheniramine Maleate 2.5/4/3/3 mg + Menthol 0.9/1/0.9/0.5 mg syrup","S.O. 2406(E)","2023-06-02")
B.f5=new A.r("Salbutamol + Etofylline + Bromhexine","S.O. 2407(E)","2023-06-02")
B.fp=new A.r("S(+) Etodolac + Paracetamol","S.O. 3284(E)","2024-08-12")
B.fe=new A.r("Nitrofurantoin + Trimethoprim","G.S.R. 170(E)","2001-03-12")
B.ff=new A.r("Diazepam + Diphenhydramine Hydrochloride","G.S.R. 169(E)","2001-03-12")
B.fj=new A.r("Loperamide Hydrochloride + Furazolidone","G.S.R. 170(E)","2001-03-12")
B.eW=new A.r("Cyproheptadine + Lysine","G.S.R. 170(E)","2001-03-12")
B.ft=new A.r("Cyproheptadine + Peptone","G.S.R. 170(E)","2001-03-12")
B.cZ=s([B.fa,B.f4,B.fz,B.fy,B.fk,B.fq,B.fA,B.fv,B.fn,B.f7,B.fd,B.eX,B.fg,B.f5,B.fp,B.fe,B.ff,B.fj,B.eW,B.ft],t.p)
B.du=s(["tablet","capsule","dispersible","injection"],t.s)
B.d6=s(["stone","stones"],t.s)
B.di=s(["uti","urine","urinary","burning"],t.s)
B.cN=s(["prostat"],t.s)
B.cc=s(["kidney","renal","dialysis"],t.s)
B.dg=s(["uric","gout"],t.s)
B.d8=s(["sugar","diabet"],t.s)
B.bm=s(["bp","pressure","hypertens"],t.s)
B.bo=s(["cholesterol","lipid"],t.s)
B.de=s(["thyroid"],t.s)
B.ce=s(["liver","hepat"],t.s)
B.bg=s(["appetite","hunger"],t.s)
B.bD=s(["digest","indigest","enzyme"],t.s)
B.bW=s(["gas","bloating","flatulence"],t.s)
B.b5=s(["acidity","antacid","heartburn"],t.s)
B.cE=s(["parkinson","tremor"],t.s)
B.ck=s(["memory","dementia","alzheimer"],t.s)
B.d7=s(["stroke","paralysis"],t.s)
B.bn=s(["brain","neuro"],t.s)
B.d5=s(["stomach","ulcer"],t.s)
B.cg=s(["lung","lungs","copd","bronch"],t.s)
B.cG=s(["period","menstru","bleeding"],t.s)
B.d9=s(["swelling","oedema","edema"],t.s)
B.bj=s(["bladder"],t.s)
B.bZ=s(["hair","dandruff"],t.s)
B.d0=s(["scabies","lice"],t.s)
B.b7=s(["acne","pimple"],t.s)
B.dn=s(["viral","herpes","chickenpox"],t.s)
B.cn=s(["muscle"],t.s)
B.c0=s(["heart","angina"],t.s)
B.cJ=s(["piles","haemorrhoid","hemorrhoid"],t.s)
B.cf=s(["loose","diarrh","motions"],t.s)
B.dp=s(["vomiting","nausea"],t.s)
B.dt=s(["worm","deworm"],t.s)
B.bi=s(["asthma","wheez","breath"],t.s)
B.bq=s(["cold","runny","sneez"],t.s)
B.bt=s(["cough"],t.s)
B.bb=s(["allergy","itching"],t.s)
B.ci=s(["malaria"],t.s)
B.db=s(["tb","tubercul"],t.s)
B.bV=s(["fungal","fungus","ringworm"],t.s)
B.bO=s(["eye","eyes"],t.s)
B.bJ=s(["ear","ears"],t.s)
B.d2=s(["skin","rash"],t.s)
B.c6=s(["infection","antibiotic"],t.s)
B.dm=s(["vertigo","giddi","dizz"],t.s)
B.d3=s(["sleep","insomnia"],t.s)
B.be=s(["anxiety"],t.s)
B.by=s(["depress"],t.s)
B.bT=s(["fits","epilep","seizure"],t.s)
B.cq=s(["nerve","neuropath","tingling"],t.s)
B.bv=s(["cramp","spasm"],t.s)
B.cB=s(["pain","joint","arthritis","headache"],t.s)
B.bR=s(["fever"],t.s)
B.aV=s(["anaemia","anemia","blood","haemoglobin","hemoglobin"],t.s)
B.bk=s(["bone","bones"],t.s)
B.ba=s(["alkali","alkaly"],t.s)
B.dr=s(["weakness","energy","tonic"],t.s)
B.aO=s(["potassium citrate","citric acid","tamsulosin","allopurinol"],t.s)
B.aI=s(["nitrofurantoin","fosfomycin","disodium hydrogen","potassium citrate","flavoxate","phenazopyridine","norfloxacin","methenamine"],t.s)
B.cY=s(["tamsulosin","alfuzosin","silodosin","dutasteride","finasteride"],t.s)
B.dw=s(["sevelamer","calcium acetate","lanthanum","sodium bicarbonate","ketoanal","alpha ketoanal","calcitriol","cinacalcet","furosemide","torsemide","erythropoietin","epoetin","darbepoetin","finerenone","dapagliflozin","potassium citrate"],t.s)
B.a3=s(["febuxostat","allopurinol","colchicine","probenecid"],t.s)
B.b_=s(["metformin","glimepiride","gliclazide","glipizide","sitagliptin","vildagliptin","teneligliptin","linagliptin","dapagliflozin","empagliflozin","pioglitazone","voglibose","acarbose","insulin"],t.s)
B.cX=s(["amlodipine","cilnidipine","nifedipine","telmisartan","losartan","olmesartan","valsartan","ramipril","enalapril","lisinopril","perindopril","atenolol","metoprolol","nebivolol","bisoprolol","hydrochlorothiazide","chlorthalidone","indapamide","prazosin","clonidine"],t.s)
B.da=s(["atorvastatin","rosuvastatin","simvastatin","fenofibrate","ezetimibe"],t.s)
B.ca=s(["thyroxine","levothyroxine","carbimazole","propylthiouracil","methimazole"],t.s)
B.df=s(["silymarin","ursodeoxycholic","ornithin","tricholine","metadoxine"],t.s)
B.bx=s(["cyproheptadine"],t.s)
B.bC=s(["diastase","pancreatin","pepsin","enzyme"],t.s)
B.ah=s(["simethicone","activated dimethicone","diastase"],t.s)
B.ao=s(["pantoprazole","omeprazole","esomeprazole","rabeprazole","famotidine","magaldrate","megaldrate","dried aluminium","sucralfate 1g","sucralfate suspension"],t.s)
B.aJ=s(["levodopa","carbidopa","trihexyphenidyl","pramipexole","ropinirole","rasagiline","amantadine"],t.s)
B.aQ=s(["donepezil","memantine","rivastigmine","galantamine","piracetam","citicoline"],t.s)
B.ds=s(["aspirin","clopidogrel","citicoline","atorvastatin","edaravone"],t.s)
B.af=s(["levetiracetam","phenytoin","sodium valproate","carbamazepine","citicoline","piracetam","donepezil","memantine","levodopa","cinnarizine","flunarizine","betahistine","mannitol","edaravone"],t.s)
B.b0=s(["pantoprazole","omeprazole","esomeprazole","rabeprazole","famotidine","sucralfate","dicyclomine","drotaverine","domperidone"],t.s)
B.av=s(["salbutamol","levosalbutamol","ipratropium","tiotropium","glycopyrronium","budesonide","formoterol","acetylcysteine","theophylline","doxofylline","acebrophylline"],t.s)
B.aD=s(["tranexamic","norethisterone","norethindrone","medroxyprogesterone","mefenamic","ethamsylate"],t.s)
B.a4=s(["furosemide","torsemide","spironolactone","serratiopeptidase","trypsin"],t.s)
B.aK=s(["oxybutynin","solifenacin","tolterodine","mirabegron","flavoxate","darifenacin"],t.s)
B.b1=s(["minoxidil","finasteride","ketoconazole","biotin"],t.s)
B.bz=s(["permethrin","ivermectin","benzyl benzoate","gama benzene","crotamiton"],t.s)
B.ag=s(["benzoyl peroxide","adapalene","clindamycin","tretinoin","isotretinoin","azelaic"],t.s)
B.ad=s(["acyclovir","valacyclovir","famciclovir","oseltamivir"],t.s)
B.bY=s(["thiocolchicoside","chlorzoxazone","tizanidine","baclofen","methocarbamol","cyclobenzaprine"],t.s)
B.ch=s(["aspirin","clopidogrel","isosorbide","nitroglycerin","metoprolol","bisoprolol","carvedilol","nicorandil","ranolazine","ivabradine","sacubitril","digoxin","atorvastatin"],t.s)
B.d1=s(["diosmin","calcium dobesilate","euphorbia"],t.s)
B.a6=s(["lactulose","bisacodyl","sodium picosulf","ispaghula","lactitol"],t.s)
B.aW=s(["oral rehydration","racecadotril","loperamide","zinc sulfate dispersible"],t.s)
B.cs=s(["ondansetron","domperidone","metoclopramide"],t.s)
B.Z=s(["albendazole","mebendazole","ivermectin"],t.s)
B.cS=s(["salbutamol","levosalbutamol","ipratropium","tiotropium","budesonide","formoterol","salmeterol","fluticasone","montelukast","theophylline","etofylline","etophyllin","doxofylline","acebrophylline"],t.s)
B.aB=s(["phenylephrine","chlorpheniramine","xylometazoline","oxymetazoline","cetirizine"],t.s)
B.al=s(["dextromethorphan","ambroxol","guaifenesin","bromhexine","levocloperastine"],t.s)
B.d_=s(["cetirizine","levocetirizine","fexofenadine","loratadine","desloratadine"],t.s)
B.ap=s(["artemether","artesunate","arteether","chloroquine","hydroxychloroquine","primaquine","quinine","mefloquine"],t.s)
B.aX=s(["rifampicin","isoniazid","ethambutol","pyrazinamide"],t.s)
B.aR=s(["fluconazole","itraconazole","ketoconazole","clotrimazole","terbinafine","luliconazole","miconazole","griseofulvin"],t.s)
B.bP=s(["eye","ophthalmic","opthalmic","ocular"],t.s)
B.as=s(["ear drop","ear solution","ear suspension"],t.s)
B.bw=s(["cutaneous","cream","ointment","lotion"],t.s)
B.bE=s(["amoxicillin","azithromycin","clarithromycin","cefixime","cefuroxime","cefpodoxime","cephalexin","cefadroxil","doxycycline","ciprofloxacin","levofloxacin","ofloxacin","norfloxacin","metronidazole","linezolid","sulfamethoxazole"],t.s)
B.dq=s(["sumatriptan","rizatriptan","zolmitriptan","naratriptan","flunarizine","propranolol","topiramate"],t.s)
B.at=s(["betahistine","cinnarizine","prochlorperazine","meclizine","dimenhydrinate"],t.s)
B.ct=s(["zolpidem","melatonin","eszopiclone","zopiclone","nitrazepam"],t.s)
B.aU=s(["clonazepam","alprazolam","lorazepam","diazepam","etizolam","buspirone","escitalopram","propranolol"],t.s)
B.aA=s(["escitalopram","sertraline","fluoxetine","paroxetine","venlafaxine","duloxetine","mirtazapine","amitriptyline"],t.s)
B.X=s(["phenytoin","levetiracetam","valproate","sodium valproate","divalproex","carbamazepine","oxcarbazepine","lamotrigine","phenobarbital"],t.s)
B.aj=s(["pregabalin","gabapentin","methylcobalamin","duloxetine","amitriptyline"],t.s)
B.an=s(["dicyclomine","drotaverine","hyoscine","mebeverine","mefenamic"],t.s)
B.aM=s(["paracetamol","ibuprofen","diclofenac","aceclofenac","naproxen","etoricoxib","nimesulide","mefenamic","ketorolac","piroxicam","meloxicam","tramadol","tapentadol"],t.s)
B.cD=s(["paracetamol"],t.s)
B.ae=s(["iron","ferrous","haematinic","folic acid"],t.s)
B.cQ=s(["calcium carbonate","calcium citrate","calcium 500","vitamin d3","cholecalciferol"],t.s)
B.aa=s(["disodium hydrogen","potassium citrate"],t.s)
B.aT=s(["multivitamin","multivitamins","vitamin b-complex","b-complex","haematinic"],t.s)
B.p=new A.ar([B.d6,B.aO,B.di,B.aI,B.cN,B.cY,B.cc,B.dw,B.dg,B.a3,B.d8,B.b_,B.bm,B.cX,B.bo,B.da,B.de,B.ca,B.ce,B.df,B.bg,B.bx,B.bD,B.bC,B.bW,B.ah,B.b5,B.ao,B.cE,B.aJ,B.ck,B.aQ,B.d7,B.ds,B.bn,B.af,B.d5,B.b0,B.cg,B.av,B.cG,B.aD,B.d9,B.a4,B.bj,B.aK,B.bZ,B.b1,B.d0,B.bz,B.b7,B.ag,B.dn,B.ad,B.cn,B.bY,B.c0,B.ch,B.cJ,B.d1,B.x,B.a6,B.cf,B.aW,B.dp,B.cs,B.dt,B.Z,B.bi,B.cS,B.bq,B.aB,B.bt,B.al,B.bb,B.d_,B.ci,B.ap,B.db,B.aX,B.bV,B.aR,B.bO,B.bP,B.bJ,B.as,B.d2,B.bw,B.c6,B.bE,B.y,B.dq,B.dm,B.at,B.d3,B.ct,B.be,B.aU,B.by,B.aA,B.bT,B.X,B.cq,B.aj,B.bv,B.an,B.cB,B.aM,B.bR,B.cD,B.aV,B.ae,B.bk,B.cQ,B.ba,B.aa,B.dr,B.aT],A.al("ar<j<a>,j<a>>"))
B.dI={"What it is used for":0,"How it works":1,"Side effects":2,"Who should not take it":3}
B.dj=s(["Medical uses","Medical use","Uses","Indications"],t.s)
B.cd=s(["Mechanism of action","Mechanism"],t.s)
B.ar=s(["Side effects","Adverse effects","Side-effects"],t.s)
B.ak=s(["Contraindications"],t.s)
B.dy=new A.a7(B.dI,[B.dj,B.cd,B.ar,B.ak],A.al("a7<a,j<a>>"))
B.dA=new A.ar([4379,u.C,4429,u.C,4471,u.C,4472,u.C,4479,u.C,4532,u.d,4689,u.d],t.v)
B.dH={"2018-09-07":0,"2019-01-11":1,"2024-08-02":2,"2026-06-11":3}
B.dF=new A.ar([4379,"Aceclofenac + Paracetamol + Rabeprazole",4380,"Nimesulide + Diclofenac",4381,"Nimesulide + Cetirizine + Caffeine",4382,"Nimesulide + Tizanidine",4383,"Paracetamol + Cetirizine + Caffeine",4384,"Diclofenac + Tramadol + Chlorzoxazone",4385,"Dicyclomine + Paracetamol + Domperidone",4386,"Diclofenac + Tramadol + Paracetamol",4387,"Diclofenac + Paracetamol + Chlorzoxazone + Famotidine",4388,"Naproxen + Paracetamol",4389,"Nimesulide + serratiopeptidase",4390,"Paracetamol + Diclofenac + Famotidine",4391,"Nimesulide + Pitofenone + Fenpiverinium + benzyl alcohol",4392,"Omeprazole + Paracetamol + Diclofenac",4393,"Nimesulide + Paracetamol injection",4394,"Tamsulosin + Diclofenac",4395,"Paracetamol + Phenylephrine + Chlorpheniramine + Dextromethorphan + Caffeine",4396,"Diclofenac + Zinc Carnosine",4397,"Diclofenac + paracetamol + chlorpheniramine maleate + magnesium trisilicate",4398,"Paracetamol + Pseudoephedrine + Cetirizine",4399,"Phenylbutazone + Sodium Salicylate",4400,"Lornoxicam + Paracetamol + Trypsin",4401,"Paracetamol + Mefenamic Acid + Ranitidine + Dicyclomine",4402,"Nimesulide + Dicyclomine",4403,"Heparin + Diclofenac",4404,"Glucosamine + Methyl Sulfonyl Methane + Vitamin D3 + Manganese + Boron + Copper + Zinc",4405,"Paracetamol + Tapentadol",4406,"Tranexamic Acid + Proanthocyanidin",4407,"Lornoxicam + Paracetamol + Tramadol",4408,"Lornoxicam + Paracetamol + Serratiopeptidase",4409,"Diclofenac + Paracetamol + Magnesium trisilicate",4410,"Paracetamol + Domperidone + Caffeine",4412,"combikit of 3 tablets of Serratiopeptidase (enteric coated 20000 units) + Diclofenac Potassium & 2 tablets of Doxycycline",4413,"Nimesulide + Paracetamol suspension",4414,"Aceclofenac + Paracetamol + Famotidine",4415,"Aceclofenac + Zinc Carnosine",4416,"Paracetamol + Disodium Hydrogen Citrate + Caffeine",4417,"Paracetamol + DL Methionine",4418,"Disodium Hydrogen citrate + Paracetamol",4419,"Paracetamol + Caffeine + Codeine Phosphate",4420,"Aceclofenac (SR) + Paracetamol",4421,"Diclofenac + Paracetamol injection",4422,"Azithromycin + Cefixime",4423,"Amoxicillin + Dicloxacillin",4424,"Azithromycin + Levofloxacin",4425,"Cefixime + Linezolid",4426,"Amoxicillin + Cefixime + Potassium Clavulanic Acid",4427,"Ofloxacin + Nitazoxanide",4428,"Cefpodoxime Proxetil + Levofloxacin",4429,"Combikit of Azithromycin, Secnidazole and Fluconazole",4430,"Levofloxacin + Ornidazole + Alpha Tocopherol Acetate",4431,"Nimorazole + Ofloxacin",4432,"Azithromycin + ofloxacin",4433,"Amoxicillin + Tinidazole",4434,"Doxycycline + Serratiopeptidase",4435,"Cefixime + levofloxacin",4436,"Ofloxacin + Metronidazole + Zinc Acetate",4437,"Diphenoxylate + Atropine + Furazolidone",4438,"Combikit of Fluconazole Tablet, Azithromycin Tablet and Ornidazole Tablets",4439,"Ciprofloxacin + Phenazopyridine",4440,"Amoxicillin + Dicloxacillin + Serratiopeptidase",4441,"Azithromycin + Cefpodoxime",4442,"Lignocaine + Clotrimazole + Ofloxacin + Beclomethasone",4443,"Cefuroxime + Linezolid",4444,"Ofloxacin + Ornidazole + Zinc bisglycinate",4445,"Metronidazole + Norfloxacin",4446,"Ciprofloxacin + Fluticasone + Clotrimazole + Neomycin",4447,"Metronidazole + Tetracycline",4448,"Cephalexin + Neomycin + Prednisolone",4449,"Azithromycin + Ambroxol",4450,"Cilnidipine + Metoprolol succinate + Metoprolol tartrate",4451,"L-Arginine + Sildenafil",4452,"Atorvastatin + Vitamin D3 + Folic acid + Vitamin B12 + Pyridoxine",4453,"Metformin + Atorvastatin",4454,"Clindamycin + Telmisartan",4455,"Olmesartan + Hydrochlorothiazide + Chlorthalidone",4456,"L-5- Methyltetrahydrofolate calcium + Escitalopram",4457,"Paracetamol + Promethazine",4458,"Betahistine + Ginkgo Biloba Extract + Vinpocetine + Piracetam",4459,"Cetirizine + Diethyl Carbamazine",4460,"Doxylamine + Pyridoxine + Mefenamic Acid + Paracetamol",4461,"Drotaverine + Clidinium + Chlordiazepoxide",4462,"Flupentixol + Escitalopram",4463,"Gabapentin + Mecobalamin + Pyridoxine + Thiamine",4464,"Imipramine + Chlordiazepoxide + Trifluoperazine + Trihexyphenidyl",4465,"Chlorpromazine + Trihexyphenidyl",4466,"Ursodeoxycholic Acid + Silymarin",4467,"Metformin 1000/ 1000/ 500/ 500 mg + Pioglitazone 7.5/ 7.5/ 7.5/ 7.5 mg + Glimepiride 1/ 2/ 1/ 2 mg",4468,"Gliclazide 80 mg + Metformin 325 mg",4469,"Voglibose + Metformin + Chromium Picolinate",4470,"Pioglitazone 7.5/ 7.5 mg + Metformin 500/ 1000 mg",4471,"Glimepiride 1mg/ 2mg/ 3mg + Pioglitazone 15mg/ 15mg/ 15mg + Metformin 1000mg/ 1000mg/ 1000mg",4472,"Glimepiride 1mg/ 2mg + Pioglitazone 15mg/ 15mg + Metformin 850mg/ 850mg",4473,"Metformin 850mg + Pioglitazone 7.5 mg + Glimepiride 2mg",4474,"Metformin 850mg + Pioglitazone 7.5 mg + Glimepiride 1mg",4475,"Metformin 500mg/ 500mg + Gliclazide SR 30mg/ 60mg + Pioglitazone 7.5mg/ 7.5mg",4476,"Voglibose + Pioglitazone + Metformin",4477,"Metformin + Bromocriptine",4478,"Metformin + Glimepiride + Methylcobalamin",4479,"Pioglitazone 30 mg + Metformin 500 mg",4480,"Glipizide 2.5mg + Metformin 400 mg",4481,"Pioglitazone 15 mg + Metformin 850 mg",4482,"Metformin ER + Gliclazide MR + Voglibose",4483,"Chromium Polynicotinate + Metformin",4484,"Metformin + Gliclazide + Pioglitazone + Chromium Polynicotinate",4485,"Metformin + Gliclazide + Chromium Polynicotinate",4486,"Metformin (sustained release) 500mg + Pioglitazone 15 mg + Glimepiride 3mg",4487,"Metformin (SR) 500mg + Pioglitazone 5mg",4488,"Chloramphenicol + Beclomethasone + Clotrimazole + Lignocaine",4489,"Chloramphenicol + Ofloxacin + Lignocaine + Glycerine and Propylene glycol",4490,"Chloramphenicol + Lignocaine + Betamethasone + Clotrimazole + Ofloxacin + Antipyrine",4491,"Ofloxacin + Clotrimazole + Betamethasone + Lignocaine",4492,"Gentamicin Sulphate + Clotrimazole + Betamethasone + Lignocaine",4493,"Ofloxacin + Clotrimazole + Beclomethasone + Lignocaine",4494,"Beclomethasone + Clotrimazole + Chloramphenicol + Gentamicin + Lignocaine ear drop",4495,"Flunarizine + Paracetamol + Domperidone",4496,"Rabeprazole + Zinc carnosine",4497,"Magaldrate + Famotidine + Simethicone",4498,"Cyproheptadine + Thiamine",4499,"Magaldrate + Ranitidine + Pancreatin + Domperidone",4500,"Ranitidine + Magaldrate + Simethicone",4501,"Magaldrate + Papain + Fungal diastase + Simethicone",4502,"Rabeprazole + Zinc + Domperidone",4503,"Famotidine + Oxytacaine + Magaldrate",4504,"Ranitidine + Domperidone + Simethicone",4505,"Alginic Acid + Sodium Bicarbonate + Dried Aluminium Hydroxide + Magnesium Hydroxide",4506,"Clidinium + Paracetamol + Dicyclomine + Activated Dimethicone",4507,"Furazolidone + Metronidazole + Loperamide",4508,"Rabeprazole + Diclofenac + Paracetamol",4509,"Ranitidine + Magaldrate",4510,"Norfloxacin + Metronidazole + Zinc Acetate",4511,"Zinc Carnosine + Oxetacaine",4512,"Oxetacaine + Magaldrate + Famotidine",4513,"Pantoprazole (as Enteric Coated Tablet) + Zinc Carnosine (as Film Coated Tablets)",4514,"Zinc Carnosine + Magnesium Hydroxide + Dried Aluminium Hydroxide + Simethicone",4515,"Zinc Carnosine + Sucralfate",4516,"Mebeverine & Inner HPMC capsule (Streptococcus Faecalis + Clostridium butyricum + Bacillus mesentricus + Lactic Acid Bacillus)",4517,"Clindamycin + Clotrimazole + Lactic Acid Bacillus",4518,"Sildenafil + Estradiol Valerate",4519,"Clomifene Citrate + Ubidecarenone + Zinc + Folic Acid + Methylcobalamin + Pyridoxine + Lycopene + Selenium + Levocarnitine Tartrate + L-Arginine",4520,"Thyroxine + Pyridoxine + Folic Acid",4521,"Gentamicin + Dexamethasone + Chloramphenicol + Tobramycin + Ofloxacin",4522,"Dextromethorphan + Levocetirizine + Phenylephrine + Zinc",4523,"Nimesulide + Loratadine + Phenylephrine + Ambroxol",4524,"Bromhexine + Phenylephrine + Chlorpheniramine Maleate",4525,"Dextromethorphan + Bromhexine + Guaifenesin",4526,"Paracetamol + Loratadine + Phenylephrine + Dextromethorphan + Caffeine",4527,"Nimesulide + Phenylephrine + Caffeine + Levocetirizine",4528,"Azithromycin + Acebrophylline",4529,"Diphenhydramine + Terpine + Ammonium Chloride + Sodium Chloride + Menthol",4530,"Nimesulide + Paracetamol + Cetirizine + Phenylephrine",4531,"Paracetamol + Loratadine + Dextromethorphan + Pseudoephedrine + Caffeine",4532,"Chlorpheniramine Maleate + Ammonium Chloride + Sodium Citrate",4533,"Cetirizine + Phenylephrine + Paracetamol + Zinc Gluconate",4534,"Ambroxol + Guaifenesin + Ammonium Chloride + Phenylephrine + Chlorpheniramine Maleate + Menthol",4535,"Dextromethorphan + Bromhexine + Chlorpheniramine maleate + Guaifenesin",4536,"Levocetirizine + Ambroxol + Phenylephrine + Guaifenesin",4537,"Dextromethorphan + Chlorpheniramine + Chlorpheniramine maleate",4538,"Cetirizine + Ambroxol + Guaifenesin + Ammonium chloride + Phenylephrine + Menthol",4539,"Chlorpheniramine + Phenylephrine + Caffeine",4540,u.y,4541,"Terpin hydrate + Dextromethorphan + Menthol",4542,"Dextromethorphan + Phenylephrine + Zinc Gluconate + Menthol",4543,"Chlorpheniramine + Codeine + Sodium citrate + Menthol syrup",4544,"Enrofloxacin + Bromhexine",4545,"Bromhexine + Dextromethorphan + Phenylephrine + Menthol",4546,"Levofloxacin + Bromhexine",4547,"Levocetirizine + Ranitidine",4548,"Levocetirizine + Phenylephrine + Ambroxol + Guaifenesin + Paracetamol",4549,"Cetirizine + Dextromethorphan + Phenylephrine + Zinc gluconate + Paracetamol + Menthol",4550,"Paracetamol + Pseudoephedrine + Dextromethorphan + Cetirizine",4551,"Diphenhydramine + Guaifenesin + Ammonium chloride + Bromhexine",4552,"Chlorpheniramine + Dextromethorphan + Phenylephrine + Paracetamol",4553,"Dextromethorphan + Promethazine",4554,"Diethylcarbamazine Citrate + Cetirizine + Guaifenesin",4555,"Pseudoephedrine + Dextromethorphan + Cetirizine",4556,"Chlorpheniramine + Phenylephrine + Dextromethorphan + Menthol",4557,"Ambroxol + Terbutaline + Dextromethorphan",4558,"Dextromethorphan + Chlorpheniramine + Guaifenesin",4559,"Terbutaline + Bromhexine + Guaifenesin + Dextromethorphan",4560,u.y,4561,"Paracetamol + Dextromethorphan + Chlorpheniramine",4562,"Pholcodine + Phenylephrine + Promethazine",4563,"Codeine + Levocetirizine + Menthol",4564,"Dextromethorphan + Ambroxol + Guaifenesin + Phenylephrine + Chlorpheniramine",4565,"Cetirizine + Phenylephrine + Dextromethorphan + Menthol",4566,"Roxithromycin + Serratiopeptidase",4567,"Paracetamol + Phenylephrine + Triprolidine",4568,"Acetaminophen + Loratadine + Ambroxol + Phenylephrine",4569,"Cetirizine + Acetaminophen + Dextromethorphan + Phenylephrine + Zinc gluconate",4570,"Diphenhydramine + Guaifenesin + Bromhexine + Ammonium Chloride + Menthol",4571,"Cetirizine + Dextromethorphan + Zinc Gluconate + Menthol",4572,"Paracetamol + Phenylephrine + Desloratadine + Zinc Gluconate + Ambroxol",4573,"Levocetirizine + Montelukast + Acebrophylline",4574,"Dextromethorphan + Phenylephrine + Ammonium chloride + Menthol",4575,"Dextromethorphan + Bromhexine + Guaifenesin + Menthol",4576,"Acrivastine + Paracetamol + Caffeine + Phenylephrine",4577,"Naphazoline + Carboxy Methyl cellulose + Menthol + Camphor + Phenylephrine",4578,"Dextromethorphan + Cetirizine",4579,"Nimesulide + Paracetamol + Levocetirizine + Phenylephrine + Caffeine",4580,"Terbutaline + Ambroxol + Guaifenesin + Zinc + Menthol",4581,"Codeine + Chlorpheniramine + Alcohol syrup",4582,"Dextromethorphan + Phenylephrine + Guaifenesin + Triprolidine",4583,"Diethylcarbamazine + Cetirizine + Ambroxol",4584,"Ethylmorphine + Noscapine + Chlorpheniramine Maleate",4585,"Cetirizine + Dextromethorphan + Ambroxol",4586,"Ambroxol + Guaifenesin + Phenylephrine + Chlorpheniramine",4587,"Paracetamol + Phenylephrine + Chlorpheniramine + Zinc Gluconate",4588,"Dextromethorphan + Phenylephrine + Cetirizine + Paracetamol + Caffeine",4589,"Levocetirizine + Dextromethorphan + Zinc",4590,"Paracetamol + Phenylephrine + Levocetirizine + Caffeine",4591,"Chlorpheniramine + Ammonium Chloride + Sodium Chloride",4592,"Paracetamol + Dextromethorphan + Bromhexine + Phenylephrine + Diphenhydramine",4593,"Salbutamol + Bromhexine + Guaifenesin + Menthol",4594,"Chlorpheniramine + Ammonium Chloride + Noscapine + Sodium Citrate",4595,"Cetirizine + Dextromethorphan + Bromhexine + Guaifenesin",4596,"Diethylcarbamazine + Chlorpheniramine + Guaifenesin",4597,"Ketotifen + Cetirizine",4598,"Terbutaline + Bromhexine + Etofylline",4599,"Ketotifen + Theophylline",4600,"Ambroxol + Salbutamol + Theophylline",4601,"Cetirizine + Nimesulide + Phenylephrine",4602,"Chlorpheniramine + Phenylephrine + Paracetamol + Zinc Gluconate",4603,"Acetaminophen + Guaifenesin + Dextromethorphan + Chlorpheniramine",4604,"Cetirizine + Dextromethorphan + Phenylephrine + Tulsi",4605,"Cetirizine + Phenylephrine + Paracetamol + Ambroxol + Caffeine",4606,"Guaifenesin + Dextromethorphan",4607,"Levocetirizine + Paracetamol + Phenylephrine + Caffeine",4608,"Ketotifen + Levocetirizine",4609,"Paracetamol + Levocetirizine + Phenylephrine + Zinc Gluconate",4610,"Paracetamol + Phenylephrine + Triprolidine + Caffeine",4611,"Caffeine + Paracetamol + Phenylephrine + Cetirizine",4612,"Dextromethorphan + Phenylephrine + Guaifenesin",4613,"Ambroxol + Levocetirizine + Phenylephrine + Guaifenesin + Menthol",4614,"Pseudoephedrine + Cetirizine",4615,"Dextromethorphan + Chlorpheniramine + Ammonium Chloride + Menthol",4617,"Salbutamol + Aminophylline + Guaifenesin",4618,"Salbutamol + Theophylline + Bromhexine",4619,"Chlorpheniramine + Dextromethorphan + Guaifenesin + Phenylephrine",4620,"Caffeine + Paracetamol + Chlorpheniramine",4621,"Ammonium Chloride + Dextromethorphan + Cetirizine + Menthol",4622,"Dextromethorphan + Paracetamol + Cetirizine + Phenylephrine",4623,"Chlorpheniramine + Terpin + Antimony Potassium Tartrate + Ammonium chloride + Sodium Citrate + Menthol",4624,"Terbutaline Sulphate + Etofylline + Ambroxol",4625,"Paracetamol + Codeine + Chlorpheniramine",4626,"Paracetamol + Pseudoephedrine + Cetirizine + Caffeine",4627,"Chlorpheniramine + Ammonium Chloride + Menthol",4628,"N-Acetyl Cysteine + Ambroxol + Phenylephrine + Levocetirizine",4629,"Dextromethorphan + Phenylephrine + Triprolidine + Menthol",4630,"Salbutamol + Cetirizine + Ambroxol",4631,"Dextromethorphan + Phenylephrine + Bromhexine + Guaifenesin + Chlorpheniramine",4632,"Nimesulide + Cetirizine + Phenylephrine",4633,"Naphazoline + Chlorpheniramine + Zinc Sulphate + Boric Acid + Sodium Chloride + Chlorobutol",4634,"Dextromethorphan + Phenylephrine + Guaifenesin + Cetirizine + Acetaminophen",4635,"Guaifenesin + Bromhexine + Chlorpheniramine + Paracetamol",4636,"Chlorpheniramine + Ammonium Chloride + Chloroform + Menthol",4637,"Salbutamol + Choline Theophyllinate + Ambroxol",4638,"Pseudoephedrine + Bromhexine",4639,"Cetirizine + Phenylephrine + Paracetamol + Caffeine + Nimesulide",4640,"Dextromethorphan + Cetirizine + Guaifenesin + Ammonium Chloride",4641,"Ambroxol + Salbutamol + Choline Theophyllinate + Menthol",4642,"Paracetamol + Chlorpheniramine + Ambroxol + Guaifenesin + Phenylephrine",4643,"Chlorpheniramine + Vasaka + Tolubalsam + Ammonium Chloride + Sodium Citrate + Menthol",4644,"Bromhexine + Cetirizine + Phenylephrine + Guaifenesin + Menthol",4645,"Dextromethorphan + Ambroxol + Ammonium Chloride + Chlorpheniramine + Menthol",4646,"Dextromethorphan + Phenylephrine + Cetirizine + Zinc + Menthol",4647,"Terbutaline + N-Acetyl L- Cysteine + Guaifenesin",4648,"Calcium Gluconate + Levocetirizine",4649,"Paracetamol + Levocetirizine + Pseudoephedrine",4650,"Salbutamol + Choline Theophyllinate + Carbocisteine",4651,"Chlorpheniramine + Vitamin C",4652,"Calcium Gluconate + Chlorpheniramine + Vitamin C",4653,"Chlorpheniramine + Paracetamol + Pseudoephedrine + Caffeine",4654,"Guaifenesin + Bromhexine + Chlorpheniramine + Phenylephrine + Paracetamol + Serratiopeptidase (as enteric coated granules)10000 SP Units",4655,"Paracetamol + Pheniramine",4656,"Betamethasone + Fusidic Acid + Gentamicin + Tolnaftate + Iodochlorhydroxyquinoline(ICHQ)",4657,"Clobetasol + Ofloxacin + Miconazole + Zinc Sulphate",4658,"Clobetasol + Gentamicin + Miconazole + Zinc Sulphate",4659,"Levocetirizine + Ambroxol + Phenylephrine + Paracetamol",4660,"Permethrin + Cetrimide + Menthol",4661,"Beclomethasone + clotrimazole + neomycin + iodochlorohydroxyquinone",4662,"Neomycin + Doxycycline",4663,"Ciprofloxacin + Fluocinolone + Clotrimazole + Neomycin + Chlorocresol",4664,"Clobetasol + Ofloxacin + Ketoconazole + Zinc Sulphate",4665,"Betamethasone + Gentamicin + Tolnaftate + Iodochlorhydroxyquinoloine",4666,"Clobetasol + Gentamicin + Tolnaftate + Iodochlorhydroxyquinone + Ketoconazole",4667,"Allantoin + Dimethicone + Urea + Propylene + Glycerin + Liquid paraffin",4668,"Acriflavine + Thymol + Cetrimide",4669,"Betamethasone + Neomycin + Tolnaftate + Iodo Chloro Hydroxy Quinoline + Chlorocresol",4670,"clobetasol + Neomycin + Miconazole + Clotrimazole",4671,"Ketoconazole + Tea Tree oil + Allantoin + zinc Oxide + Aloe Vera + Jojoba oil + Lavender oil + Soap noodles",4672,"Clobetasol + Ofloxacin + Ornidazole + Terbinafine",4673,"Clobetasol + Neomycin + Miconazole + Zinc Sulphate",4674,"Beclomethasone + Neomycin + Tolnaftate + Iodochlorhydroxyquinoline + Chlorocresol",4675,"Betamethasone + Gentamicin + Zinc Sulphate + Clotrimazole + Chlorocresol",4676,"Borax + Boric acid + Naphazoline + Menthol + Camphor + methyl hydroxy benzoate",4677,"Bromhexine + Dextromethorphan",4678,"Dextromethorphan + Chlorpheniramine + Bromhexine",4679,"Menthol + Anesthetic Ether",4680,"Dextromethorphan + Chlorpheniramine + Ammonium Chloride + Sodium Citrate + Menthol",4681,"Ergotamine Tartrate + Belladonna dry extract + Caffeine + Paracetamol",4682,"Gliclazide 40mg + Metformin 400mg",4683,"Paracetamol + Ambroxol + Phenylephrine + Chlorpheniramine",4684,"Ofloxacin + Ornidazole suspension",4685,"Albuterol + Etofylline + Bromhexine + Menthol",4686,"Albuterol + Bromhexine + Theophylline",4688,"Paracetamol + Phenylephrine + Levocetirizine + Sodium Citrate",4689,"Paracetamol + Propyphenazone + Caffeine",4690,"Guaifenesin + Diphenhydramine + Bromhexine + Phenylephrine",4691,"Dried Aluminum Hydroxide Gel + Propantheline + Diazepam",4692,"Bromhexine + Phenylephrine + Chlorpheniramine + Paracetamol",4693,"Beclomethasone + Clotrimazole + Gentamicin + Iodochlorhydroxyquinoline",4694,"Telmisartan + Metformin",4695,"Ammonium Citrate + Vitamin B 12 + Folic Acid + Zinc Sulphate",4696,"Levothyroxine + Pyridoxine + Nicotinamide",4697,"Benfotiamine + Metformin",4698,"Thyroid + Thiamine + Riboflavin + Pyridoxine + Calcium Pantothenate + Tocopheryl Acetate + Nicotinamide",4699,"Ascorbic Acid + Manadione Sodium Bisulphate + Rutin + Dibasic Calcium Phosphate + Adrenochrome mono Semicarbazone",4700,"Phenylephrine + Chlorpheniramine + Paracetamol + Bromhexine + Caffeine",4701,"Clotrimazole + Beclomethasone + Lignocaine + Ofloxacin + Acetic Acid + Sodium Methyl Paraben + Propyl Paraben",4702,"Nimesulide + Levocetirizine",4703,"Ofloxacin + Ornidazole injection",4704,"Gemifloxacin + Ambroxol",4705,"Glucosamine + Ibuprofen"],t.v)
B.dC=new A.ar([180,"5-bromosalicyl- 4-chloranilide + Salicylic acid",181,"Activated charcoal + Fungal diastase + Lactic acid",182,"Allobarbitone + Phospho-dimethyl-isopropyl-pyrazolone",183,"Artesunate + Arteether + Artemether",184,"Atorvastatin + Acetyl Salicylic acid + Caffeine",185,"Chlormezanone + Paracetamol + Diclofenac sodium",186,"Chlormezanone + Paracetamol + Ibuprofen",187,"Chlorzoxazone + Ibuprofen + Paracetamol + Diclofenac + Oxyphenbutazone + Magnesium Hydroxide",188,"Chlorzoxazone + Paracetamol + Ibuprofen + Diclofenac sodium",189,"Ciprofloxacin + Tinidazole + Dicyclomine",190,"Dicyclomine + Dextromethorphan + Paracetamol",191,"Dicyclomine + Paracetamol + Chlordiazepoxide",192,"Dicyclomine + Paracetamol + Phenylisopropyl Pyrazolone",193,"Dicyclomine + Serratiopeptidase",194,"Ibuprofen + Colchicine",195,"Ibuprofen + Dextropropoxyphene + Paracetamol",196,"Ibuprofen + Paracetamol + Colchicine",197,"Ibuprofen + Paracetamol + Magnesium Trisilicate",198,"Mebeverine + Alprazolam",199,"Mecobalamin + Methenamine mandelate",200,"Norfloxacin + Tinidazole + Dicyclomine",201,"Norfloxacin + Tinidazole + Loperamide",202,"Ondansetron + Paracetamol",203,"Paracetamol + Alprazolam",204,"Paracetamol + Diclofenac Sodium + Amoxicillin + Cloxacillin + Pantoprazole + Lactic Acid Bacillus + Serratiopeptidase",205,"Paracetamol + Diclofenac sodium + Magnesium Trisilicate + Chlorpheniramine Maleate",206,"Paracetamol + Ketoprofen + Dextropropoxyphene",207,"Ranitidine + Dicyclomine + Clidinium Bromide",208,"Ranitidine + Omeprazole",209,"Acriflavine + Gentian violet + Brilliant green",210,"Allantoin + Triclosan + Vitamin E + Zinc Oxide",211,"Allantoin + Vitamin E + Camellia Sinensis",212,"Atorvastatin + Omega 3 Fatty Acid 250mg",213,"Atorvastatin + Ubidecarenone",214,"Cefixime + Lactobacillus + Clavulanic Acid",215,"Cefixime + Ornidazole",216,"Ceftriaxone + Vancomycin",217,"Cefuroxime + Ornidazole",218,"Diclofenac + Pitofenone Hydrochloride + Fenpiverinium Bromide + Paracetamol",219,"Dicyclomine + Paracetamol + Dextropropoxyphene + Chlordiazepoxide",220,"Dicyclomine + Paracetamol + Dimethylpolysiloxane",221,"Dicyclomine + Paracetamol + Simethicone",222,"Doxycycline + Tinidazole",223,"Drotaverine + Omeprazole",224,"Fenpiverinium Bromide + Diclofenac Sodium + Pitofenone Hydrochloride",225,"Glucosamine + Ascorbic Acid",226,"Glucosamine + Boswellia Serrata",227,"Glucosamine + Calcium Carbonate",228,"Glucosamine + Cetyl Myristate Oleate",229,"Glucosamine + Chondroitin sulphate + Methyl sulfonyl methane",230,"Glucosamine + Chondroitin sulphate + Vitamin C + Manganese sulphate",231,"Glucosamine + Chondroitin + Vitamin C + Vitamin E + Manganese",232,"Glucosamine + Chondroitin + Vitamin C",233,"Glucosamine + Chondroitin + Vitamin C + Vitamin E + Manganese sulphate + Sodium borate + Selenium dioxide",234,"Glucosamine + Cholecalciferol + Manganese + Ascorbic acid",235,"Glucosamine + Manganese",236,"Glucosamine + Mecobalamin + Dimethyl Sulfone",237,"Glucosamine + Mecobalamin",238,"Glucosamine + Mecobalamin + Milk calcium",239,"Glucosamine + Methyl sulfonyl methane",240,"Glucosamine + Methyl sulfonyl methane + Cetyl Myristate",241,"Glucosamine + Vitamin C + Calcium + Methyl Sulfonyl Methane + Chondroitin + Manganese",242,"Glucosamine + Vitamin C + Vitamin E + Chondroitin sulphate + Methyl sulfonyl methane + Manganese sulphate",243,"Glucosamine sulphate + Chondroitin sulphate + Vitamin E + Manganese",244,"Glucosamine + Calcium + Vitamin D3",245,"Ornidazole + Doxycycline",246,"Ornidazole + Fluconazole + Azithromycin",247,"Propranolol + Hydralazine",248,"Propranolol + Hydrochlorothiazide + Dihydralazine",249,"Ranitidine + Dicyclomine + Nimesulide",250,"Ranitidine + Dicycloverine + Simethicone",251,"Ranitidine + Drotaverine",252,"Telmisartan + Ramipril + Hydrochlorothiazide",253,"Ibuprofen + Paracetamol + Phenylephrine + Chlorpheniramine maleate",254,"Nimesulide + Phenylephrine + Chlorpheniramine maleate + Caffeine",255,"Nimesulide + Pitofenone + Fenpiverinium Bromide",256,"Nimesulide + Pseudoephedrine + Cetirizine",257,"Ofloxacin + Diclofenac + Lignocaine",258,"Ondansetron + Omeprazole",259,"Hydrochlorothiazide + Ramipril + Losartan Potassium"],t.v)
B.dz=new A.ar([3285,"Amylase + Protease + Glucoamylase + Pectinase + Alpha Galactosidase + Lactase + Beta-Gluconase + Cellulase + Lipase + Bromelain + Xylanase + Hemicellulase + Malt diastase + Invertase + Papain",3286,"Antimony Potassium Tartrate + Dried Ferrous Sulphate",3287,"Benfotiamine + Silymarin + L-Ornithine L-aspartate + Sodium Selenite + Folic acid + Pyridoxine hydrochloride",3288,"Bismuth Ammonium Citrate + Papain",3289,"Cyproheptadine HCl + Thiamine HCl + Riboflavine + Pyridoxine HCl + Niacinamide",3290,"Cyproheptadine Hydrochloride + Tricholine Citrate + Thiamine Hydrochloride + Riboflavine + Pyridoxine Hydrochloride",3291,"Rabeprazole Sodium (As enteric coated tablet) + Clidinium Bromide + Dicyclomine HCl + Chlordiazepoxide",3292,"Fungal Diastase + Papain + Nux vomica Tincture + Cardamom Tincture + Casein Hydrolysed + Alcohol",3293,"Mefenamic Acid + Paracetamol Injection",3294,"Omeprazole Magnesium + Dicyclomine HCl",3295,"S-adenosyl methionine + Metadoxine + Ursodeoxycholic acid + L-Methylfolate Calcium eq. to L-Methylfolate + Choline bitartrate + Silymarin + L-ornithine L- aspartate + Inositol + Taurine",3296,"Silymarin + Thiamine Mononitrate + Riboflavin + Pyridoxine HCl + Niacinamide + Calcium pantothenate + Vitamin B12",3297,"Silymarin + Pyridoxine HCl + Cyanocobalamin + Niacinamide + Folic Acid",3298,"Silymarin + Vitamin B6 + Vitamin B12 + Niacinamide + Folic acid + Tricholine Citrate",3299,"Sodium Citrate + Citric Acid Monohydrate Flavored with Cardamom Oil, Caraway Oil, Cinnamon Oil, Clove Oil, Ginger Oil + Alcohol",3300,"Sucralfate + Aceclofenac",3301,"Sucralfate + Domperidone + Dimethicone",3302,"Sucralfate + Domperidone",3303,"Tincture Ipecacuanha + Tincture Urgenia + Camphorated Opium Tincture + Aromatic Spirit of Ammonia + Chloroform + Alcohol",3304,"Ursodeoxycholic Acid + Metformin HCl",3305,"Weak Ginger tincture + Aromatic Spirit of Ammonia + Peppermint Spirit + Chloroform + Sodium Bicarbonate + Compound Cardamom + Alcohol",3306,"Sucralfate + Pantoprazole Sodium + Zinc Gluconate + Light Magnesium Carbonate",3307,"Aloe + Vitamin E Soap",3308,"Povidone Iodine + Metronidazole + Aloe",3309,"Azelaic acid + Tea Tree Oil + Salicylic acid + Allantoin + Zinc oxide + Aloe vera + Jojoba oil + Vitamin E + Soap noodles",3310,"Azithromycin + Adapalene",3311,"Calamine + Aloes + Allantoin",3312,"Calamine + Diphenhydramine Hydrochloride + Aloe + Glycerine + Camphor",3313,"Chlorphenesin + Zinc oxide + Starch",3314,"Clindamycin Phosphate + Zinc acetate",3315,"Gamma Benzene Hexachloride + Benzocaine",3316,"Glucosamine hydrochloride + Diacerein + Menthol + Camphor + Capsaicin",3317,"Hydroquinone 2.0%w/w + Octyl Methoxycinnamate 5.0% w/w + Oxybenzone 30 % w/w",3318,"Ketoconazole + Zinc Pyrithione + D-Panthenol + Tea Tree Oil + Aloes",3319,"Ketoconazole + Aloe vera + Vitamin A Acetate",3320,"Ketoconazole + Aloes + ZPTO",3321,"Kojic Acid + Arbutin + Octinoxate + Vitamin E + Mulberry",3322,"Lornoxicam + capsaicin + menthol + camphor",3323,"Lornoxicam + Thiocolchicoside + Oleum Lini + Menthol + Methyl salicylate",3324,"Menthol + Aloe vera Topical Spray",3325,"Menthol + Lignocaine HCl + Aloe vera gel + Clotrimazole + Diphenhydramine",3326,"Miconazole nitrate + Gentamicin + Fluocinolone Acetonide + Zinc Sulphate",3327,"Miconazole + Tinidazole",3328,"Minoxidil + Aminexil + Alcohol",3329,"Minoxidil + Azelaic acid + saw palmetto",3330,"Minoxidil + Aminexil",3331,"Pine Bark extract + Kojic acid + Sodium Ascorbyl Phosphate",3332,"Povidone Iodine + Tinidazole + Zinc sulphate",3333,"Povidone Iodine + Ornidazole + Dexpanthenol",3334,"Salicylic acid + Aloe vera + Allantoin + D-Panthenol",3335,"Silver sulphadiazine + Chlorhexidine Gluconate solution + Allantoin + Aloe vera gel + Vitamin E acetate",3336,"Sodium salicylate + Zinc gluconate + Pyridoxine HCl",3337,"Tetracycline + Colistin Sulphate",3338,"Clomiphene + Ubidecarenone",3339,"Combikit of Clomiphene Citrate + Estradiol Valerate",3340,"Flavoxate HCl + Ofloxacin",3341,"Clomiphene Citrate + N-Acetylcysteine",3342,"Evening Primerose Oil + Cod liver oil",3343,"Sildenafil Citrate + Papaverine + L-Arginine",3344,"Tranexamic acid + Mefenamic acid + Vitamin K1",3345,"Divalproex Sodium + Oxcarbazepine",3346,"Divalproex Sodium + Levetiracetam",3347,"Ergotamine tartrate + Caffeine + Paracetamol + Prochlorperazine maleate",3348,"Piracetam + Ginkgo biloba extracts + Vinpocetine",3349,"Ginkgo biloba + methylcobalamin",3350,"Ginkgo biloba + methylcobalamin + Alpha lipoic acid + Pyridoxine HCl",3351,"Ginseng Extract + Dried extract of Ginkgo Biloba",3352,"Meclizine HCl + Paracetamol + Caffeine",3353,"Nicergoline + Vinpocetine",3354,"Gamma Linolenic Acid + Methylcobalamin",3355,"Beclomethasone Dipropionate + Neomycin Sulphate + Clotrimazole + Lignocaine HCl",3356,"Boric acid + Phenylephrine HCl + Naphazoline Nitrate + Menthol + Camphor",3357,"Naphazoline HCl + Chlorpheniramine Maleate + Zinc Sulphate + Hydroxy Propyl Methyl Cellulose",3358,"Chlorpheniramine Maleate + Naphazoline HCl + Zinc Sulphate + Sodium Chloride + Hydroxy Propyl Methyl Cellulose",3359,"Chlorpheniramine Maleate + Naphazoline HCl + Hydroxy Propyl Methyl Cellulose",3360,"Chlorpheniramine Maleate + Sodium Chloride + Boric Acid + Tetrahydrozoline HCl",3361,"Chlorpheniramine Maleate + Phenylephrine HCl + Antipyrine",3362,"Ketorolac Tromethamine + Chlorpheniramine Maleate + Phenylephrine HCl + Hydroxy Propyl Methyl Cellulose",3363,"Ketorolac Tromethamine + Flurometholone",3364,"Naphazoline HCl + Zinc Sulphate + Boric Acid + Sodium Chloride + Chlorpheniramine Maleate",3365,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Boric Acid + Borax + Menthol + Camphor",3366,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Sodium Chloride + Zinc Sulphate",3367,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid",3368,"Naphazoline HCl + Chlorpheniramine Maleate + Methyl Cellulose",3369,"Naphazoline HCl + Hydroxy Methyl Cellulose + Boric Acid + Menthol + Camphor",3370,"Naphazoline HCl + Boric Acid + Menthol + Camphor + Methyl Cellulose + Chlorpheniramine Maleate + Zinc Sulphate + Sodium Chloride",3371,"Naphazoline HCl + Phenylephrine HCl + HPMC + Chlorpheniramine Maleate + Menthol + Camphor",3372,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Sodium Chloride + Zinc Sulphate + Menthol + Camphor",3373,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Zinc Sulphate",3374,"Naphazoline HCl + Azelastine HCl + Sodium Carboxy Methyl Cellulose + Menthol + Camphor + Stabilized Oxychlorocomplex",3375,"Naphazoline HCl + Sodium Carboxy Methyl Cellulose + Menthol + Camphor + Stabilized Oxychlorocomplex",3376,"Naphazoline Nitrate + Chlorpheniramine Maleate + Phenylephrine HCl + Hydroxy Methyl Cellulose + Boric Acid + Menthol + Camphor",3377,"Naphazoline Nitrate + Chlorpheniramine Maleate + Zinc Sulphate + Boric Acid + Sodium Chloride",3378,"Norfloxacin + Tinidazole (with Betacyclodextrin) Eye ointment",3379,"Ofloxacin + Beclomethasone Dipropionate + Lignocaine HCl",3380,"Naphazoline HCl + Chlorpheniramine Maleate + Phenylephrine HCl + Menthol + Camphor",3381,"Phenylephrine HCl + Naphazoline HCl + Menthol + Camphor + Hydroxy Propyl Methyl Cellulose",3382,"Phenylephrine HCl + Naphazoline HCl + Menthol + Camphor",3383,"Sulphacetamide Sodium + Zinc Sulphate + Chlorpheniramine Maleate + Boric acid + Sodium Chloride",3384,"Zinc Sulphate + Boric acid + Naphazoline HCl + Sodium Chloride + Phenyl Ethyl Alcohol",3385,"Cetirizine HCl + Paracetamol + Phenylephrine HCl",3386,"Cetirizine HCl + Phenylephrine HCl",3387,"Levocetirizine + Phenylephrine HCl",3388,"Levocetirizine + Phenylephrine HCl + Paracetamol",3389,"Phenylephrine HCl + Paracetamol + Levocetirizine HCl + Menthol",3390,"Levocetirizine HCl + Ambroxol HCl + Paracetamol",3391,"Levocetirizine HCl + Ambroxol HCl + Phenylephrine HCl",3392,"Diethylcarbamazine Citrate + Chlorpheniramine maleate",3393,"Diethylcarbamazine Citrate + Levocetirizine HCl",3394,"Ambroxol HCl + Phenylephrine HCl + Guaifenesin",3395,"Bromhexine HCl + Phenylephrine HCl",3396,"Etofylline + Theophylline anhydrous eq. to Theophylline hydrate + Ambroxol HCl",3397,"Etofylline + Theophylline anhydrous eq. to Theophylline hydrate + Montelukast",3398,"Ambroxol HCl + Terbutaline Sulphate + Ammonium Chloride + Guaifenesin + Menthol",3399,"Ambroxol HCl + Salbutamol Sulphate + Ammonium Chloride + Guaifenesin + Menthol",3400,"Cetirizine HCl + Terbutaline Sulphate + Ambroxol HCl + Guaifenesin",3401,"Dextromethorphan Hydrobromide + Chlorpheniramine Maleate + Ammonium Chloride + Sodium Citrate + Menthol",3402,"Salbutamol Sulphate + Bromhexine HCl + Guaifenesin + Ammonium Chloride + Menthol",3403,"Terbutaline Sulphate + Bromhexine HCl + Chlorpheniramine Maleate",3404,"Chlorpheniramine Maleate + P.G Sulphonate + Ammonium Chloride + Sodium Citrate + Menthol",3405,"Aminophylline + Ammonium Chloride + Sodium Citrate",3406,"Paracetamol + Chlorpheniramine Maleate + Phenyl Propanolamine",3407,"Trithioparamethoxyphenyl Propene + Chlorpheniramine Maleate",3408,"Aceclofenac 50mg + Paracetamol 125mg oral liquid",3409,"Aceclofenac 50mg + Paracetamol 125mg tablet",3410,"Adenosine triphosphate diphosphate + Magnesium Orotate",3411,"Amoxicillin Trihydrate + Dicloxacillin Sodium + Lactobacillus",3412,"Camylofin Dihydrochloride 25 mg + Paracetamol 300mg",3413,"Cefixime + Acetyl Cysteine",3414,"Cephalexin Monohydrate + Serratiopeptidase",3415,"Cetyl Myristoleate + glucosamine Sulphate Potassium + Methyl Sulfonyl methane",3416,"Diacerein IP + Glucosamine Sulphate Potassium Chloride USP + MSM (Methylsulphonyl Methane) + Cetyl Myristoleate",3417,"Paracetamol + Diclofenac Potassium + Caffeine Anhydrous",3418,"Diclofenac sodium + Thiocolchicoside Injection",3419,"Doxycycline + Ornidazole + Bromelain + Lactobacillus Rhamnosus + Lactobacillus Reuteri RC",3420,"Doxycycline HCl + Betacyclodextrin + Serratiopeptidase",3421,"Erythromycin stearate eq.to Erythromycin + Lactic acid Bacillus",3422,"Etodolac + Paracetamol + Serratiopeptidase",3423,"Flupirtine Maleate 400 mg + Paracetamol 325 mg tablet",3424,"Glucosamine sulphate potassium chloride 410 mg + Chondroitin Sulphate 100 mg",3425,"Glucosamine sulphate potassium chloride + Methyl Sulphonyl Methane (MSM) + Sodium Borate + Copper Sulphate pentahydrate + Manganese Sulphate + Vitamin D3",3426,"Glucosamine Sulphate + Sodium chloride + Manganese + Boron + Zinc + Copper",3427,"Glucosamine sulphate + Chondroitin sulphate + Methylsulfonylmethane + Vitamin D3 + Vitamin E + Vitamin C + Selenium + Elemental Zinc + Elemental Manganese + Elemental Chromium + Elemental Copper + Elemental Boron",3428,"Glucosamine sulphate + Methyl sulfonyl methane + manganese sulphate + Vit E acetate + calcium Carbonate",3429,"Glucosamine Sulphate + Vitamin E acetate + Calcium Pantothenate + Vitamin D3",3430,"Glucosamine Sulphate Potassium chloride + Calcium Carbonate from an organic source (oyster shell) eq. to elemental Calcium + Vitamin D3",3431,"Cetyl Myristoleate + Glucosamine Sulphate Potassium chloride + Methyl sulfonyl methane",3432,"Glucosamine Sulphate Potassium chloride + Methyl sulfonyl methane + Calcium carbonate + Vitamin E + Manganese",3433,"Glucosamine Sulphate Potassium chloride + Calcium carbonate + Methyl sulfonyl methane + Vit D3",3434,"Glucosamine Sulphate Potassium + Methyl sulphate Sodium + Sulphonyl Methane + Chondroitin Sulphate Sodium + Calcium Carbonate + Vitamin D3 + Sodium Borate + Cupric Oxide + Colloidal Silicon Dioxide + Manganese Chloride",3435,"Methocarbamol + Diclofenac Sodium Injection",3436,"Paracetamol + Pentazocine",3437,"Sucralfate + Domperidone + Simethicone",3438,"Sulfaquinoxaline + Diaveridine HCl + Vitamin K",3439,"Tramadol HCl + Dicyclomine HCl + Domperidone",3440,"Tramadol HCl + Paracetamol + Caffeine + Taurine"],t.v)
B.dx=new A.ar([3068,"Acetyl Salicylic Acid + Ethoheptazine",3069,"Aloe vera + Jojoba oil + Wheat germ oil + Tea tree oil",3070,"Amoxicillin + Serratiopeptidase + Lactobacillus Sporogenes",3071,"Dicyclomine + Paracetamol + Clidinium Bromide + Chlordiazepoxide",3072,"Amoxicillin + Serratiopeptidase",3073,"Aloe Extract + Allantoin + Alphatocopherol Acetate + D-Penthenol + Vitamin A",3074,"Aloe Extract + Vitamin E + Dimethicone + Glycerine",3075,"Aloe Vera + Jojoba Oil + Vitamin E",3076,"Aloe vera + Orange oil",3077,"Aloe vera + Vitamin E + Herbal",3078,"Dicyclomine + Paracetamol + Clidinium Bromide",3079,"Paracetamol + Lignocaine",3080,"Gliclazide + Chromium Picolinate",3081,"Amoxicillin + Cloxacillin + Lactic acid bacillus + Serratiopeptidase",3082,"Cefadroxyl + Probenecid",3083,"Cefuroxime + Serratiopeptidase"],t.v)
B.dB=new A.a7(B.dH,[B.dF,B.dC,B.dz,B.dx],A.al("a7<a,N<b,a>>"))
B.dJ={sulph:0,acetaminophen:1,levalbuterol:2,albuterol:3,epinephrine:4,glyburide:5,rifampin:6,meperidine:7,isoproterenol:8,scopolamine:9,ergonovine:10,phytonadione:11,ursodiol:12,amoxy:13,fruse:14,lignoc:15,torase:16,cephal:17,cepha:18,cyclospor:19,aciclo:20,aluminium:21,mesalaz:22,guaiphen:23,beclometas:24,methylcobalamin:25,phenobarbitone:26,nicoumalone:27,etamsylate:28,dosulepin:29,benzhexol:30,"glyceryl trinitrate":31,acetylsalicylic:32,cotrimoxazole:33,"co-trimoxazole":34,"co-amoxiclav":35,coamoxiclav:36}
B.z=new A.a7(B.dJ,["sulf","paracetamol","levosalbutamol","salbutamol","adrenaline","glibenclamide","rifampicin","pethidine","isoprenaline","hyoscine","ergometrine","phytomenadione","ursodeoxycholic","amoxi","furose","lidoc","torse","cefal","cefa","ciclospor","acyclo","aluminum","mesalam","guaifen","beclomethas","mecobalamin","phenobarbital","acenocoumarol","ethamsylate","dothiepin","trihexyphenidyl","nitroglycerin","aspirin","sulfamethoxazole trimethoprim","sulfamethoxazole trimethoprim","amoxicillin clavulan","amoxicillin clavulan"],t.w)
B.dG={mecobalamin:0,"ursodeoxycholic acid":1,"alendronic acid":2,calcipotriol:3,ethinylestradiol:4,ciclosporine:5,hyoscine:6,retinol:7,nicotinamide:8,"human regular insulin":9,levamlodipine:10,paracetamol:11,salbutamol:12,levosalbutamol:13,glibenclamide:14,rifampicin:15,clavulan:16,adrenaline:17,noradrenaline:18,pethidine:19,isoprenaline:20,suxamethonium:21,aciclovir:22,valproate:23,phytomenadione:24,"vitamin b12":25,ciclosporin:26,"vitamin c":27,"vitamin b1":28,"vitamin b6":29,torasemide:30,cefalexin:31,beclometasone:32,mesalazine:33,"ispaghula husk":34,"acetylsalicylic acid":35,"glyceryl trinitrate":36,colecalciferol:37,"vitamin d3":38,"hyoscine butylbromide":39,lignocaine:40}
B.A=new A.a7(B.dG,["methylcobalamin","ursodiol","alendronate","calcipotriene","ethinyl estradiol","cyclosporine","scopolamine","vitamin a","niacinamide","insulin human","levamlodipine","acetaminophen","albuterol","levalbuterol","glyburide","rifampin","clavulanate","epinephrine","norepinephrine","meperidine","isoproterenol","succinylcholine","acyclovir","divalproex","phytonadione","cyanocobalamin","cyclosporine","ascorbic acid","thiamine","pyridoxine","torsemide","cephalexin","beclomethasone","mesalamine","psyllium husk","aspirin","nitroglycerin","cholecalciferol","cholecalciferol","hyoscine butylbromide","lidocaine"],t.w)
B.D={}
B.dD=new A.a7(B.D,[],A.al("a7<a,@>"))
B.dE=new A.a7(B.D,[],A.al("a7<b,+(b,o)>"))
B.dL={"aspirin acid":0,"acetyl salicylic acid":1,"ascorbic acid":2,cholecalciferol:3,colecalciferol:4,"vit d3":5,"alpha tocopherol":6,"alpha-tocopherol":7,alphatocopherol:8,tocopherol:9,tocopheryl:10,"vit e":11,thiamine:12,thiamin:13,riboflavine:14,riboflavin:15,pyridoxine:16,cyanocobalamin:17,"vitamin b 12":18,niacinamide:19,dicycloverine:20,thyroxine:21,simeticone:22,"activated dimethicone":23,dimethylpolysiloxane:24,"clavulanic acid":25,clavulanic:26,clavulanate:27,"clavulanate diluted":28,clomifene:29,hydroxyethyltheophylline:30,"hydroxyethyl theophylline":31,"diethyl carbamazine":32,"coenzyme q10":33,divalproex:34,"valproic acid":35,oxytacaine:36,oxetacaine:37,flupenthixol:38,frusemide:39,"acetyl cysteine":40,"n-acetyl cysteine":41,"n-acetylcysteine":42,"n-acetyl l- cysteine":43,"s-etodolac":44,"gamma benzene hexachloride":45,"gama benzene hexachloride":46,"phenyl propanolamine":47,"methyl sulfonyl methane":48,methylsulfonylmethane:49,"methylsulfonyl methane":50,"dimethyl sulfone":51,terpine:52,aloes:53,"aloe vera":54,glycerine:55,glycerol:56,"povidone-iodine":57,"lactic acid bacillus":58,"lactobacillus sporogenes":59,"dried aluminum hydroxide":60,sulfacetamide:61}
B.B=new A.a7(B.dL,["aspirin","aspirin","vitamin c","vitamin d3","vitamin d3","vitamin d3","vitamin e","vitamin e","vitamin e","vitamin e","vitamin e","vitamin e","vitamin b1","vitamin b1","vitamin b2","vitamin b2","vitamin b6","vitamin b12","vitamin b12","nicotinamide","dicyclomine","levothyroxine","simethicone","simethicone","simethicone","clavulan","clavulan","clavulan","clavulan","clomiphene","etofylline","etofylline","diethylcarbamazine","ubidecarenone","valproate","valproate","oxethazaine","oxethazaine","flupentixol","furosemide","acetylcysteine","acetylcysteine","acetylcysteine","acetylcysteine","etodolac","lindane","lindane","phenylpropanolamine","msm","msm","msm","msm","terpin","aloe","aloe","glycerin","glycerin","povidone iodine","lactobacillus","lactobacillus","aluminum hydroxide","sulfacetamide"],t.w)
B.h=new A.aU(0,"prohibited")
B.dO=new A.i(B.h,"The manufacture, sale and distribution of this combination for human use is prohibited.")
B.bM=s([],t.D)
B.ep=new A.bF(B.bM,0)
B.F=new A.aU(1,"notForPatient")
B.f=new A.aU(2,"verify")
B.k=new A.aU(3,"conditions")
B.dK={tonic:0,medicine:1,medicines:2,med:3,meds:4,drug:5,drugs:6,for:7,problem:8,problems:9,care:10,disease:11,failure:12,patient:13,low:14,high:15}
B.G=new A.bU(B.dK,16,A.al("bU<a>"))
B.fB=A.ax("nN")
B.fC=A.ax("nO")
B.fD=A.ax("l8")
B.fE=A.ax("l9")
B.fF=A.ax("lc")
B.fG=A.ax("ld")
B.fH=A.ax("le")
B.fI=A.ax("p")
B.fJ=A.ax("lC")
B.fK=A.ax("lD")
B.fL=A.ax("lE")
B.fM=A.ax("i6")})();(function staticFields(){$.f6=null
$.ak=A.f([],t.f)
$.j2=null
$.iN=null
$.iM=null
$.ka=null
$.k0=null
$.kf=null
$.fQ=null
$.h_=null
$.is=null
$.fc=A.f([],A.al("v<j<p>?>"))
$.bI=null
$.cP=null
$.cQ=null
$.ih=!1
$.G=B.i
$.il=A.ab(t.N,A.al("aX"))
$.ft=A.ab(t.N,t.a)
$.jU=A.ab(t.N,t.P)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"nQ","km",()=>A.fV("_$dart_dartClosure"))
s($,"nP","hP",()=>A.fV("_$dart_dartClosure_dartJSInterop"))
s($,"on","kM",()=>A.f([new J.db()],A.al("v<cj>")))
s($,"nU","kn",()=>A.aH(A.eH({
toString:function(){return"$receiver$"}})))
s($,"nV","ko",()=>A.aH(A.eH({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"nW","kp",()=>A.aH(A.eH(null)))
s($,"nX","kq",()=>A.aH(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"o_","kt",()=>A.aH(A.eH(void 0)))
s($,"o0","ku",()=>A.aH(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"nZ","ks",()=>A.aH(A.jd(null)))
s($,"nY","kr",()=>A.aH(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"o2","kw",()=>A.aH(A.jd(void 0)))
s($,"o1","kv",()=>A.aH(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"o3","iB",()=>A.lI())
s($,"o4","kx",()=>new Int8Array(A.ms(A.f([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"o9","kB",()=>A.h("^[\\-\\.0-9A-Z_a-z~]*$",!0,!1,!1))
s($,"oa","kC",()=>typeof URLSearchParams=="function")
s($,"ok","hQ",()=>A.ix(B.fI))
s($,"ol","kK",()=>Symbol("jsBoxedDartObjectProperty"))
s($,"od","iD",()=>A.h("^(hydrochloride|hcl|dihydrochloride|hydrobromide|hbr|maleate|fumarate|besylate|mesylate|sodium|potassium|magnesium|calcium|citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|trihydrate|dihydrate|monohydrate|hemihydrate|anhydrous|tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|mononitrate|furoate|medoxomil|strontium|acid|axetil|propanediol|benzoate|disodium|hydrate|bromide|er|xr|dr|ec|mg|mcg|ml|tablets?|capsules?|oral|susp(ension)?|solution|injection|cream|gel|ointment|topical|extended|delayed|release|for|and|usp|film|coated|[\\d.%]+)$",!0,!1,!1))
s($,"op","kO",()=>A.h("\\b(succinate|tartrate|fumarate|maleate|besylate|mesylate|phosphate|acetate|axetil|proxetil|dipropionate|valerate|propionate|furoate|mononitrate|dinitrate|palmitate|decanoate|epolamine)\\b",!0,!1,!1))
s($,"oj","iE",()=>A.h("\\b(inhalation|inhaler|respules?|rotacaps?|nebuli[sz]er|metered|dose|actuation|pressurised|prefilled|pen|rectal|suppository|vaginal|pessary|buccal|oromucosal|lozenge|infusion|cartridge|micronized|transdermal|patch|hour|arginine|erbumine|tosylate|besilate|and/or)\\b|[/]|\\s-\\s",!0,!1,!1))
s($,"oh","kI",()=>{var q,p,o,n,m,l,k,j,i=A.f([],t.G)
for(q=B.dB.ga2().gt(0);q.i();){p=q.gl()
o=p.a
for(p=p.b.ga2(),p=p.gt(p),n=o==="2018-09-07";p.i();){m=p.gl()
l=m.a
k=m.b
if(n){m=B.dA.j(0,l)
if(m==null)m=""}else m=""
i.push(A.i7(k,"S.O. "+l+"(E)",o,m))}}for(j=0;j<20;++j){q=B.cZ[j]
i.push(A.i7(q.a,q.b,q.c,""))}i.push(A.i7("Vitamin B1 + Vitamin B6 + Vitamin B12","G.S.R. 702(E)","1999-10-14","It is prohibited in CDSCO's list of November 2021, yet the government's Jan Aushadhi list sells such an injection."))
return i})
s($,"oe","kF",()=>A.jN(new A.fs()))
s($,"of","kG",()=>A.jN(new A.fu()))
s($,"om","hS",()=>A.h("^(?:light |heavy |dried |elemental )?(zinc|calcium|magnesium|ferrous|ferric|iron|manganese|copper|cupric|sodium|potassium|ammonium|aluminum|boric|bismuth|chromium|selenium|silver)\\b",!0,!1,!1))
s($,"oq","kP",()=>A.h("\\b(hydrochloride|hcl|dihydrochloride|hydrobromide|maleate|fumarate|besylate|besilate|mesylate|sodium|potassium|magnesium|calcium|citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|stearate|trihydrate|dihydrate|monohydrate|hydrate|anhydrous|tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|chloride|mononitrate|bromide|bitartrate|furoate|pamoate|lactate|medoxomil|olamine)\\b",!0,!1,!1))
s($,"o7","kz",()=>A.h("\\s*\\+(?!\\))\\s*|\\s+and\\s+|\\s+with\\s+|\\s*&\\s*|,(?!\\d)\\s*|;\\s*",!0,!1,!1))
s($,"o5","iC",()=>A.h("((?:\\d+(?:\\.\\d+)?\\s*(?:mg|mcg|g)?\\s*/\\s*)*\\d+(?:\\.\\d+)?)\\s*(mg|mcg|microgram|gm|g)\\b(?:/\\d*\\s*(?:ml|each|g)\\b)?",!0,!1,!1))
s($,"o6","ky",()=>A.h("\\b\\d+(\\.\\d+)?\\b|\\bw/[wv]\\b|%|\\b(ip|bp|usp|nf|tablets?|capsules?|injections?|suspension|syrup|oral|liquid|dispersible|topical|spray|cream|ointment|gel|lotion|drops?|solution|powder|soap|eye|ear|nasal|film|coated|enteric|gastro-?resistant|sustained|extended|prolonged|modified|controlled|immediate|released?|sr|er|xr|pr|mr|for|combikit|kit|combipack|of|the|in|vial|ampoule|sachet|chewable|hard|soft|gelatin|effervescent|mouth|dissolving|ophthalmic|cutaneous|each|mg|mcg|ml|gm|g|iu|units?|per|drug)\\b",!0,!1,!1))
s($,"o8","kA",()=>A.h("\\bvit(amin)? ?[a-k] ?\\d{0,2}\\b|\\bq10\\b",!0,!1,!1))
s($,"os","kR",()=>A.h("betamethasone|dexamethasone|prednisolone|prednisone|deflazacort|hydrocortisone",!0,!1,!1))
s($,"or","kQ",()=>A.h(B.z.gK().v(0,"|"),!0,!1,!1))
r($,"mS","kL",()=>A.j1(B.e))
r($,"mP","hR",()=>A.iP(B.e))
s($,"oo","kN",()=>{var q,p,o=A.f([],A.al("v<+(ch,j<a>)>"))
for(q=0;q<58;++q){p=B.cu[q]
o.push(new A.i(A.h("\\b(?:"+p.a+")\\b",!0,!1,!1),p.b))}return o})
s($,"ob","kD",()=>A.h("\\b(medicines?|drugs?|tablets?|capsules?|syrups?|pills?|for|the|an?|my|i|have|has|having|had|is|am|of|in|on|to|from|with|and|or|due|patient|patients|treat|treatment|cure|relief|relieve|reduce|stop|against|problems?|severe|mild|bad|best|which|what|give|feeling|feel|symptoms?|disease|attack)\\b",!0,!1,!1))
s($,"oi","kJ",()=>A.h("\\b(indicated|treat(s|ment|ing)?|relie(f|ves?|ving)|prevent(s|ion|ing)?|prophylaxis|management of|controls?|(to )?lowers?|reduc(es?|tion|ing)|improves?|used for|helps)\\b",!1,!1,!1))
s($,"oc","kE",()=>A.h("not (been|be|for|use|indicated|recommended|known)|stop use|ask a doctor|see a doctor|limitations?|potential|monitor|appear|reported|at least|symptoms? (include|are|of the following)|characteri[sz]ed|diagnos|criteria|caution|contraindicated|adverse|side effect|comprehensive cardiovascular|superimposed on|may cause|can cause|discontinu|failed|unless|should not|do not",!1,!1,!1))
s($,"og","kH",()=>A.h("(?<!(treatment|management|therapy|relief) of )(?<!(treatment|management) of (adult|pediatric) )\\b(patients|adults|people|children|those|women|men) (\\w+ )?(with|who)\\b|\\bpresence of|\\brisk|\\bassociated with|\\baccompanied|\\bresulting from|\\bsecondary to|\\bfollowing\\b|(?<!\\b(aches?|pains?|aches and pains) )\\b(due to|caused by)|\\bincluding\\b.*\\bmanagement|\\bfactors?\\b|\\bsuch as excess|\\bhistory of|\\bmay occur in|\\buncontrolled $",!1,!1,!1))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bz,SharedArrayBuffer:A.bz,ArrayBufferView:A.c8,DataView:A.dk,Float32Array:A.dl,Float64Array:A.dm,Int16Array:A.dn,Int32Array:A.dp,Int8Array:A.dq,Uint16Array:A.dr,Uint32Array:A.ds,Uint8ClampedArray:A.c9,CanvasPixelArray:A.c9,Uint8Array:A.ca})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.a3.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.c6.$nativeSuperclassTag="ArrayBufferView"
A.cy.$nativeSuperclassTag="ArrayBufferView"
A.cz.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.nx
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()