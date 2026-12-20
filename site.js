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
if(a[b]!==s){A.ox(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.j0(b)
return new s(c,this)}:function(){if(s===null)s=A.j0(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.j0(a).prototype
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
j7(a,b,c,d){return{i:a,p:b,e:c,x:d}},
j3(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.j5==null){A.od()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.h(A.jU("Return interceptor for "+A.p(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fy
if(o==null)o=$.fy=A.hp(n)
p=q[o]}if(p!=null)return p
p=A.oj(a)
if(p!=null)return p
if(typeof a=="function")return B.U
s=Object.getPrototypeOf(a)
if(s==null)return B.G
if(s===Object.prototype)return B.G
if(typeof q=="function"){o=$.fy
if(o==null)o=$.fy=A.hp(n)
Object.defineProperty(q,o,{value:B.t,enumerable:false,writable:true,configurable:true})
return B.t}return B.t},
jy(a,b){if(a<0||a>4294967295)throw A.h(A.a3(a,0,4294967295,"length",null))
return J.m0(new Array(a),b)},
jz(a,b){if(a<0)throw A.h(A.aE("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.h("u<0>"))},
m0(a,b){var s=A.f(a,b.h("u<0>"))
s.$flags=1
return s},
m1(a,b){var s=t.e8
return J.jl(s.a(a),s.a(b))},
jA(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
m2(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.jA(r))break;++b}return b},
m3(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.e(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.jA(q))break}return b},
by(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c7.prototype
return J.dp.prototype}if(typeof a=="string")return J.aY.prototype
if(a==null)return J.c8.prototype
if(typeof a=="boolean")return J.dn.prototype
if(Array.isArray(a))return J.u.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ap.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.q)return a
return J.j3(a)},
V(a){if(typeof a=="string")return J.aY.prototype
if(a==null)return a
if(Array.isArray(a))return J.u.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ap.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.q)return a
return J.j3(a)},
an(a){if(a==null)return a
if(Array.isArray(a))return J.u.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ap.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.q)return a
return J.j3(a)},
o7(a){if(typeof a=="number")return J.bD.prototype
if(typeof a=="string")return J.aY.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.bq.prototype
return a},
kR(a){if(typeof a=="string")return J.aY.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.bq.prototype
return a},
a9(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.by(a).V(a,b)},
be(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.oh(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.V(a).j(a,b)},
jj(a,b,c){return J.an(a).u(a,b,c)},
eg(a,b){return J.an(a).m(a,b)},
jk(a,b){return J.kR(a).Y(a,b)},
lA(a,b,c){return J.kR(a).av(a,b,c)},
iy(a,b){return J.an(a).F(a,b)},
d3(a,b){return J.an(a).aw(a,b)},
jl(a,b){return J.o7(a).Z(a,b)},
d4(a,b){return J.V(a).q(a,b)},
d5(a,b){return J.an(a).G(a,b)},
lB(a){return J.V(a).ga5(a)},
bX(a){return J.an(a).gI(a)},
aC(a){return J.by(a).gC(a)},
iz(a){return J.V(a).gB(a)},
jm(a){return J.V(a).gK(a)},
A(a){return J.an(a).gt(a)},
ah(a){return J.V(a).gk(a)},
lC(a){return J.by(a).gL(a)},
bY(a){return J.an(a).gW(a)},
lD(a){return J.an(a).ae(a)},
eh(a,b){return J.an(a).v(a,b)},
d6(a,b,c){return J.an(a).a6(a,b,c)},
lE(a,b){return J.V(a).sk(a,b)},
ei(a,b){return J.an(a).S(a,b)},
aV(a){return J.by(a).n(a)},
B:function B(){},
dn:function dn(){},
c8:function c8(){},
O:function O(){},
b_:function b_(){},
dG:function dG(){},
bq:function bq(){},
ap:function ap(){},
bE:function bE(){},
bF:function bF(){},
u:function u(a){this.$ti=a},
dm:function dm(){},
es:function es(a){this.$ti=a},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bD:function bD(){},
c7:function c7(){},
dp:function dp(){},
aY:function aY(){}},A={iC:function iC(){},
jv(a,b,c){if(t.O.b(a))return new A.cB(a,b.h("@<0>").A(c).h("cB<1,2>"))
return new A.bg(a,b.h("@<0>").A(c).h("bg<1,2>"))},
jD(a){return new A.dt("Field '"+a+"' has been assigned during initialization.")},
hq(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
aM(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
f5(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
aT(a,b,c){return a},
j6(a){var s,r
for(s=$.am.length,r=0;r<s;++r)if(a===$.am[r])return!0
return!1},
ad(a,b,c,d){A.aq(b,"start")
if(c!=null){A.aq(c,"end")
if(b>c)A.a4(A.a3(b,0,c,"start",null))}return new A.a7(a,b,c,d.h("a7<0>"))},
eA(a,b,c,d){if(t.O.b(a))return new A.bj(a,b,c.h("@<0>").A(d).h("bj<1,2>"))
return new A.bo(a,b,c.h("@<0>").A(d).h("bo<1,2>"))},
ml(a,b,c){var s="takeCount"
A.jo(b,s,t.S)
A.aq(b,s)
if(t.O.b(a))return new A.c1(a,b,c.h("c1<0>"))
return new A.bp(a,b,c.h("bp<0>"))},
jP(a,b,c){if(t.O.b(a)){A.cY(b)
return void 1}A.cY(b)
return void 1},
cY(a){A.jo(a,"count",t.S)
A.aq(a,"count")
return a},
c6(a,b,c){return new A.c0(a,b,c.h("c0<0>"))},
N(){return new A.bJ("No element")},
dl(){return new A.bJ("Too many elements")},
aQ:function aQ(){},
bZ:function bZ(a,b){this.a=a
this.$ti=b},
bg:function bg(a,b){this.a=a
this.$ti=b},
cB:function cB(a,b){this.a=a
this.$ti=b},
cA:function cA(){},
aF:function aF(a,b){this.a=a
this.$ti=b},
dt:function dt(a){this.a=a},
eU:function eU(){},
n:function n(){},
y:function y(){},
a7:function a7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
Z:function Z(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bo:function bo(a,b,c){this.a=a
this.b=b
this.$ti=c},
bj:function bj(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
J:function J(a,b,c){this.a=a
this.b=b
this.$ti=c},
z:function z(a,b,c){this.a=a
this.b=b
this.$ti=c},
cy:function cy(a,b,c){this.a=a
this.b=b
this.$ti=c},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bp:function bp(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(a,b,c){this.a=a
this.b=b
this.$ti=c},
cw:function cw(a,b,c){this.a=a
this.b=b
this.$ti=c},
cs:function cs(a,b,c){this.a=a
this.b=b
this.$ti=c},
em:function em(a,b,c){this.a=a
this.b=b
this.$ti=c},
ct:function ct(a,b,c){this.a=a
this.b=b
this.$ti=c},
bk:function bk(a){this.$ti=a},
c2:function c2(a){this.$ti=a},
ck:function ck(a,b){this.a=a
this.$ti=b},
cl:function cl(a,b){this.a=a
this.b=null
this.$ti=b},
c5:function c5(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b,c){this.a=a
this.b=b
this.$ti=c},
a5:function a5(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
K:function K(){},
cq:function cq(a,b){this.a=a
this.$ti=b},
cW:function cW(){},
lM(){throw A.h(A.bK("Cannot modify constant Set"))},
l3(a){var s=A.l2(a)
if(s!=null)return s
return"minified:"+a},
oh(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
p(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.aV(a)
return s},
cn(a){var s,r=$.jH
if(r==null)r=$.jH=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
jL(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.e(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
me(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.a.H(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
dH(a){var s,r,q,p
if(a instanceof A.q)return A.al(A.ao(a),null)
s=J.by(a)
if(s===B.T||s===B.V||t.ak.b(a)){r=B.w(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.al(A.ao(a),null)},
jM(a){var s,r,q
if(a==null||typeof a=="number"||A.iT(a))return J.aV(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aW)return a.n(0)
if(a instanceof A.a8)return a.bw(!0)
s=$.lt()
for(r=0;r<1;++r){q=s[r].d7(a)
if(q!=null)return q}return"Instance of '"+A.dH(a)+"'"},
mf(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
T(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.aT(s,10)|55296)>>>0,s&1023|56320)}}throw A.h(A.a3(a,0,1114111,null,null))},
bH(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
jK(a){var s=A.bH(a).getFullYear()+0
return s},
jJ(a){var s=A.bH(a).getMonth()+1
return s},
jI(a){var s=A.bH(a).getDate()+0
return s},
ma(a){var s=A.bH(a).getHours()+0
return s},
mc(a){var s=A.bH(a).getMinutes()+0
return s},
md(a){var s=A.bH(a).getSeconds()+0
return s},
mb(a){var s=A.bH(a).getMilliseconds()+0
return s},
m9(a){var s=a.$thrownJsError
if(s==null)return null
return A.bb(s)},
jN(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.W(a,s)
a.$thrownJsError=s
s.stack=b.n(0)}},
oa(a){throw A.h(A.kJ(a))},
e(a,b){if(a==null)J.ah(a)
throw A.h(A.e9(a,b))},
e9(a,b){var s,r="index"
if(!A.h3(b))return new A.at(!0,b,r,null)
s=J.ah(a)
if(b<0||b>=s)return A.dk(b,s,a,null,r)
return A.iH(b,r)},
o2(a,b,c){if(a>c)return A.a3(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a3(b,a,c,"end",null)
return new A.at(!0,b,"end",null)},
kJ(a){return new A.at(!0,a,null,null)},
h(a){return A.W(a,new Error())},
W(a,b){var s
if(a==null)a=new A.aN()
b.dartException=a
s=A.oz
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
oz(){return J.aV(this.dartException)},
a4(a,b){throw A.W(a,b==null?new Error():b)},
ag(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.a4(A.nc(a,b,c),s)},
nc(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.cx("'"+s+"': Cannot "+o+" "+l+k+n)},
C(a){throw A.h(A.X(a))},
aO(a){var s,r,q,p,o,n
a=A.bA(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.f7(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
f8(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
jT(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
iD(a,b){var s=b==null,r=s?null:b.method
return new A.dq(a,r,s?null:b.receiver)},
aU(a){var s
if(a==null)return new A.eS(a)
if(a instanceof A.c3){s=a.a
return A.bc(a,s==null?A.b5(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bc(a,a.dartException)
return A.nT(a)},
bc(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
nT(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.aT(r,16)&8191)===10)switch(q){case 438:return A.bc(a,A.iD(A.p(s)+" (Error "+q+")",null))
case 445:case 5007:A.p(s)
return A.bc(a,new A.cm())}}if(a instanceof TypeError){p=$.l5()
o=$.l6()
n=$.l7()
m=$.l8()
l=$.lb()
k=$.lc()
j=$.la()
$.l9()
i=$.le()
h=$.ld()
g=p.a_(s)
if(g!=null)return A.bc(a,A.iD(A.m(s),g))
else{g=o.a_(s)
if(g!=null){g.method="call"
return A.bc(a,A.iD(A.m(s),g))}else if(n.a_(s)!=null||m.a_(s)!=null||l.a_(s)!=null||k.a_(s)!=null||j.a_(s)!=null||m.a_(s)!=null||i.a_(s)!=null||h.a_(s)!=null){A.m(s)
return A.bc(a,new A.cm())}}return A.bc(a,new A.dO(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cu()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bc(a,new A.at(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cu()
return a},
bb(a){var s
if(a instanceof A.c3)return a.b
if(a==null)return new A.cO(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cO(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
j8(a){if(a==null)return J.aC(a)
if(typeof a=="object")return A.cn(a)
return J.aC(a)},
nZ(a){if(typeof a=="number")return B.n.gC(a)
if(a instanceof A.e6)return A.cn(a)
if(a instanceof A.a8)return a.gC(a)
return A.j8(a)},
kQ(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.u(0,a[s],a[r])}return b},
o5(a,b){var s,r=a.length
for(s=0;s<r;++s)b.m(0,a[s])
return b},
nn(a,b,c,d,e,f){t.Z.a(a)
switch(A.E(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.fk("Unsupported number of arguments for wrapped closure"))},
bU(a,b){var s=a.$identity
if(!!s)return s
s=A.o_(a,b)
a.$identity=s
return s},
o_(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.nn)},
lL(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dL().constructor.prototype):Object.create(new A.bB(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.jw(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.lH(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.jw(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
lH(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lF)}throw A.h("Error in functionType of tearoff")},
lI(a,b,c,d){var s=A.jt
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
jw(a,b,c,d){if(c)return A.lK(a,b,d)
return A.lI(b.length,d,a,b)},
lJ(a,b,c,d){var s=A.jt,r=A.lG
switch(b?-1:a){case 0:throw A.h(new A.dI("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
lK(a,b,c){var s,r
if($.jr==null)$.jr=A.jq("interceptor")
if($.js==null)$.js=A.jq("receiver")
s=b.length
r=A.lJ(s,c,a,b)
return r},
j0(a){return A.lL(a)},
lF(a,b){return A.cT(v.typeUniverse,A.ao(a.a),b)},
jt(a){return a.a},
lG(a){return a.b},
jq(a){var s,r,q,p=new A.bB("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.h(A.aE("Field name "+a+" not found.",null))},
hp(a){return v.getIsolateTag(a)},
oj(a){var s,r,q,p,o,n=A.m($.kS.$1(a)),m=$.hk[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hu[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.cX($.kI.$2(a,n))
if(q!=null){m=$.hk[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hu[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hE(s)
$.hk[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hu[n]=s
return s}if(p==="-"){o=A.hE(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.kV(a,s)
if(p==="*")throw A.h(A.jU(n))
if(v.leafTags[n]===true){o=A.hE(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.kV(a,s)},
kV(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.j7(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hE(a){return J.j7(a,!1,null,!!a.$iaj)},
ol(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hE(s)
else return J.j7(s,c,null,null)},
od(){if(!0===$.j5)return
$.j5=!0
A.oe()},
oe(){var s,r,q,p,o,n,m,l
$.hk=Object.create(null)
$.hu=Object.create(null)
A.oc()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.kY.$1(o)
if(n!=null){m=A.ol(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
oc(){var s,r,q,p,o,n,m=B.K()
m=A.bS(B.L,A.bS(B.M,A.bS(B.v,A.bS(B.v,A.bS(B.N,A.bS(B.O,A.bS(B.P(B.w),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.kS=new A.hr(p)
$.kI=new A.hs(o)
$.kY=new A.ht(n)},
bS(a,b){return a(b)||b},
mI(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.e(b,s)
if(!J.a9(r,b[s]))return!1}return!0},
o1(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
jB(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.h(A.Y("Illegal RegExp pattern ("+String(o)+")",a,null))},
os(a,b,c){var s=a.indexOf(b,c)
return s>=0},
j1(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
ov(a,b,c,d){var s=b.bh(a,d)
if(s==null)return a
return A.jb(a,s.b.index,s.ga2(),c)},
bA(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
l(a,b,c){var s
if(typeof b=="string")return A.ou(a,b,c)
if(b instanceof A.aZ){s=b.gbl()
s.lastIndex=0
return a.replace(s,A.j1(c))}return A.ot(a,b,c)},
ot(a,b,c){var s,r,q,p
for(s=J.jk(b,a),s=s.gt(s),r=0,q="";s.i();){p=s.gl()
q=q+a.substring(r,p.gak())+c
r=p.ga2()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
ou(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.bA(b),"g"),A.j1(c))},
nB(a){var s=a.j(0,0)
s.toString
return s},
kG(a){return a},
af(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.nz()
for(s=b.Y(0,a),s=new A.aP(s.a,s.b,s.c),r=t.F,q=0,p="";s.i();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.p(A.kG(B.a.p(a,q,m)))+A.p(c.$1(o))
q=m+n[0].length}s=p+A.p(A.kG(B.a.T(a,q)))
return s.charCodeAt(0)==0?s:s},
ja(a,b,c,d){var s,r,q,p
if(typeof b=="string"){s=a.indexOf(b,d)
if(s<0)return a
return A.jb(a,s,s+b.length,c)}if(b instanceof A.aZ)return d===0?a.replace(b.b,A.j1(c)):A.ov(a,b,c,d)
r=J.lA(b,a,d)
q=r.gt(r)
if(!q.i())return a
p=q.gl()
return B.a.a4(a,p.gak(),p.ga2(),c)},
jb(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
i:function i(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
bN:function bN(a,b){this.a=a
this.b=b},
cK:function cK(a,b){this.a=a
this.b=b},
t:function t(a,b,c){this.a=a
this.b=b
this.c=c},
cL:function cL(a,b,c){this.a=a
this.b=b
this.c=c},
cM:function cM(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a){this.a=a},
bC:function bC(){},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
cD:function cD(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
au:function au(a,b){this.a=a
this.$ti=b},
c_:function c_(){},
aG:function aG(a,b,c){this.a=a
this.b=b
this.$ti=c},
cr:function cr(){},
f7:function f7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cm:function cm(){},
dq:function dq(a,b,c){this.a=a
this.b=b
this.c=c},
dO:function dO(a){this.a=a},
eS:function eS(a){this.a=a},
c3:function c3(a,b){this.a=a
this.b=b},
cO:function cO(a){this.a=a
this.b=null},
aW:function aW(){},
dc:function dc(){},
dd:function dd(){},
dM:function dM(){},
dL:function dL(){},
bB:function bB(a,b){this.a=a
this.b=b},
dI:function dI(a){this.a=a},
av:function av(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
et:function et(a){this.a=a},
ew:function ew(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
S:function S(a,b){this.a=a
this.$ti=b},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bn:function bn(a,b){this.a=a
this.$ti=b},
cb:function cb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aJ:function aJ(a,b){this.a=a
this.$ti=b},
bm:function bm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c9:function c9(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hr:function hr(a){this.a=a},
hs:function hs(a){this.a=a},
ht:function ht(a){this.a=a},
a8:function a8(){},
aR:function aR(){},
b3:function b3(){},
bM:function bM(){},
aZ:function aZ(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cE:function cE(a){this.b=a},
dS:function dS(a,b,c){this.a=a
this.b=b
this.c=c},
aP:function aP(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cv:function cv(a,b){this.a=a
this.c=b},
e3:function e3(a,b,c){this.a=a
this.b=b
this.c=c},
e4:function e4(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
nd(a){return a},
aS(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.e9(b,a))},
n8(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.h(A.o2(a,b,c))
if(b==null)return c
return b},
bG:function bG(){},
ch:function ch(){},
dw:function dw(){},
a6:function a6(){},
cf:function cf(){},
cg:function cg(){},
dx:function dx(){},
dy:function dy(){},
dz:function dz(){},
dA:function dA(){},
dB:function dB(){},
dC:function dC(){},
dD:function dD(){},
ci:function ci(){},
cj:function cj(){},
cF:function cF(){},
cG:function cG(){},
cH:function cH(){},
cI:function cI(){},
iI(a,b){var s=b.c
return s==null?b.c=A.cR(a,"ac",[b.x]):s},
jO(a){var s=a.w
if(s===6||s===7)return A.jO(a.x)
return s===11||s===12},
mh(a){return a.as},
oo(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
ae(a){return A.fI(v.typeUniverse,a,!1)},
bw(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bw(a1,s,a3,a4)
if(r===s)return a2
return A.k5(a1,r,!0)
case 7:s=a2.x
r=A.bw(a1,s,a3,a4)
if(r===s)return a2
return A.k4(a1,r,!0)
case 8:q=a2.y
p=A.bR(a1,q,a3,a4)
if(p===q)return a2
return A.cR(a1,a2.x,p)
case 9:o=a2.x
n=A.bw(a1,o,a3,a4)
m=a2.y
l=A.bR(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.iO(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bR(a1,j,a3,a4)
if(i===j)return a2
return A.k6(a1,k,i)
case 11:h=a2.x
g=A.bw(a1,h,a3,a4)
f=a2.y
e=A.nQ(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.k3(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bR(a1,d,a3,a4)
o=a2.x
n=A.bw(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.iP(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.h(A.d8("Attempted to substitute unexpected RTI kind "+a0))}},
bR(a,b,c,d){var s,r,q,p,o=b.length,n=A.fR(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bw(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
nR(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fR(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bw(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
nQ(a,b,c,d){var s,r=b.a,q=A.bR(a,r,c,d),p=b.b,o=A.bR(a,p,c,d),n=b.c,m=A.nR(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dY()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
kL(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.o9(s)
return a.$S()}return null},
of(a,b){var s
if(A.jO(b))if(a instanceof A.aW){s=A.kL(a)
if(s!=null)return s}return A.ao(a)},
ao(a){if(a instanceof A.q)return A.k(a)
if(Array.isArray(a))return A.w(a)
return A.iS(J.by(a))},
w(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
k(a){var s=a.$ti
return s!=null?s:A.iS(a)},
iS(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.nk(a,s)},
nk(a,b){var s=a instanceof A.aW?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.mR(v.typeUniverse,s.name)
b.$ccache=r
return r},
o9(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fI(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
o8(a){return A.bx(A.k(a))},
j_(a){var s
if(a instanceof A.a8)return A.o3(a.$r,a.ap())
s=a instanceof A.aW?A.kL(a):null
if(s!=null)return s
if(t.dm.b(a))return J.lC(a).a
if(Array.isArray(a))return A.w(a)
return A.ao(a)},
bx(a){var s=a.r
return s==null?a.r=new A.e6(a):s},
o3(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.e(q,0)
s=A.cT(v.typeUniverse,A.j_(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.e(q,r)
s=A.k8(v.typeUniverse,s,A.j_(q[r]))}return A.cT(v.typeUniverse,s,a)},
aB(a){return A.bx(A.fI(v.typeUniverse,a,!1))},
nj(a){var s=this
s.b=A.nN(s)
return s.b(a)},
nN(a){var s,r,q,p,o
if(a===t.K)return A.nt
if(A.bz(a))return A.nx
s=a.w
if(s===6)return A.nh
if(s===1)return A.ky
if(s===7)return A.no
r=A.nM(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bz)){a.f="$i"+q
if(q==="j")return A.nr
if(a===t.m)return A.nq
return A.nw}}else if(s===10){p=A.o1(a.x,a.y)
o=p==null?A.ky:p
return o==null?A.b5(o):o}return A.nf},
nM(a){if(a.w===8){if(a===t.S)return A.h3
if(a===t.i||a===t.r)return A.ns
if(a===t.N)return A.nv
if(a===t.y)return A.iT}return null},
ni(a){var s=this,r=A.ne
if(A.bz(s))r=A.n4
else if(s===t.K)r=A.b5
else if(A.bV(s)){r=A.ng
if(s===t.h6)r=A.n2
else if(s===t.dk)r=A.cX
else if(s===t.fQ)r=A.n0
else if(s===t.cg)r=A.kr
else if(s===t.B)r=A.n1
else if(s===t.an)r=A.n3}else if(s===t.S)r=A.E
else if(s===t.N)r=A.m
else if(s===t.y)r=A.n_
else if(s===t.r)r=A.kq
else if(s===t.i)r=A.kp
else if(s===t.m)r=A.fS
s.a=r
return s.a(a)},
nf(a){var s=this
if(a==null)return A.bV(s)
return A.oi(v.typeUniverse,A.of(a,s),s)},
nh(a){if(a==null)return!0
return this.x.b(a)},
nw(a){var s,r=this
if(a==null)return A.bV(r)
s=r.f
if(a instanceof A.q)return!!a[s]
return!!J.by(a)[s]},
nr(a){var s,r=this
if(a==null)return A.bV(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.q)return!!a[s]
return!!J.by(a)[s]},
nq(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.q)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
kx(a){if(typeof a=="object"){if(a instanceof A.q)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
ne(a){var s=this
if(a==null){if(A.bV(s))return a}else if(s.b(a))return a
throw A.W(A.kt(a,s),new Error())},
ng(a){var s=this
if(a==null||s.b(a))return a
throw A.W(A.kt(a,s),new Error())},
kt(a,b){return new A.cP("TypeError: "+A.jY(a,A.al(b,null)))},
jY(a,b){return A.di(a)+": type '"+A.al(A.j_(a),null)+"' is not a subtype of type '"+b+"'"},
as(a,b){return new A.cP("TypeError: "+A.jY(a,b))},
no(a){var s=this
return s.x.b(a)||A.iI(v.typeUniverse,s).b(a)},
nt(a){return a!=null},
b5(a){if(a!=null)return a
throw A.W(A.as(a,"Object"),new Error())},
nx(a){return!0},
n4(a){return a},
ky(a){return!1},
iT(a){return!0===a||!1===a},
n_(a){if(!0===a)return!0
if(!1===a)return!1
throw A.W(A.as(a,"bool"),new Error())},
n0(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.W(A.as(a,"bool?"),new Error())},
kp(a){if(typeof a=="number")return a
throw A.W(A.as(a,"double"),new Error())},
n1(a){if(typeof a=="number")return a
if(a==null)return a
throw A.W(A.as(a,"double?"),new Error())},
h3(a){return typeof a=="number"&&Math.floor(a)===a},
E(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.W(A.as(a,"int"),new Error())},
n2(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.W(A.as(a,"int?"),new Error())},
ns(a){return typeof a=="number"},
kq(a){if(typeof a=="number")return a
throw A.W(A.as(a,"num"),new Error())},
kr(a){if(typeof a=="number")return a
if(a==null)return a
throw A.W(A.as(a,"num?"),new Error())},
nv(a){return typeof a=="string"},
m(a){if(typeof a=="string")return a
throw A.W(A.as(a,"String"),new Error())},
cX(a){if(typeof a=="string")return a
if(a==null)return a
throw A.W(A.as(a,"String?"),new Error())},
fS(a){if(A.kx(a))return a
throw A.W(A.as(a,"JSObject"),new Error())},
n3(a){if(a==null)return a
if(A.kx(a))return a
throw A.W(A.as(a,"JSObject?"),new Error())},
kC(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.al(a[q],b)
return s},
nF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.kC(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.al(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ku(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.m(a4,"T"+(r+q))
for(p=t.W,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.e(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.al(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.al(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.al(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.al(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.al(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
al(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.al(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.al(a.x,b)+">"
if(l===8){p=A.nS(a.x)
o=a.y
return o.length>0?p+("<"+A.kC(o,b)+">"):p}if(l===10)return A.nF(a,b)
if(l===11)return A.ku(a,b,null)
if(l===12)return A.ku(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.e(b,n)
return b[n]}return"?"},
nS(a){var s=A.l2(a)
if(s!=null)return s
return"minified:"+a},
mS(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
mR(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fI(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cS(a,5,"#")
q=A.fR(s)
for(p=0;p<s;++p)q[p]=r
o=A.cR(a,b,q)
n[b]=o
return o}else return m},
mQ(a,b){return A.kn(a.tR,b)},
mP(a,b){return A.kn(a.eT,b)},
fI(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.k7(a,null,b,!1)
r.set(b,s)
return s},
cT(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.k7(a,b,c,!0)
q.set(c,r)
return r},
k8(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.iO(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
k7(a,b,c,d){return A.mG(A.mA(a,b,c,d))},
b4(a,b){b.a=A.ni
b.b=A.nj
return b},
cS(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ax(null,null)
s.w=b
s.as=c
r=A.b4(a,s)
a.eC.set(c,r)
return r},
k5(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.mN(a,b,r,c)
a.eC.set(r,s)
return s},
mN(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bz(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.bV(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.ax(null,null)
q.w=6
q.x=b
q.as=c
return A.b4(a,q)},
k4(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.mL(a,b,r,c)
a.eC.set(r,s)
return s},
mL(a,b,c,d){var s,r
if(d){s=b.w
if(A.bz(b)||b===t.K)return b
else if(s===1)return A.cR(a,"ac",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.ax(null,null)
r.w=7
r.x=b
r.as=c
return A.b4(a,r)},
mO(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ax(null,null)
s.w=13
s.x=b
s.as=q
r=A.b4(a,s)
a.eC.set(q,r)
return r},
cQ(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
mK(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cR(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cQ(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ax(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.b4(a,r)
a.eC.set(p,q)
return q},
iO(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cQ(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ax(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.b4(a,o)
a.eC.set(q,n)
return n},
k6(a,b,c){var s,r,q="+"+(b+"("+A.cQ(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ax(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.b4(a,s)
a.eC.set(q,r)
return r},
k3(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cQ(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cQ(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.mK(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ax(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.b4(a,p)
a.eC.set(r,o)
return o},
iP(a,b,c,d){var s,r=b.as+("<"+A.cQ(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.mM(a,b,c,r,d)
a.eC.set(r,s)
return s},
mM(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fR(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bw(a,b,r,0)
m=A.bR(a,c,r,0)
return A.iP(a,n,m,c!==m)}}l=new A.ax(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.b4(a,l)},
mA(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mG(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.mC(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.k_(a,r,l,k,!1)
else if(q===46)r=A.k_(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bu(a.u,a.e,k.pop()))
break
case 94:k.push(A.mO(a.u,k.pop()))
break
case 35:k.push(A.cS(a.u,5,"#"))
break
case 64:k.push(A.cS(a.u,2,"@"))
break
case 126:k.push(A.cS(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.mE(a,k)
break
case 38:A.mD(a,k)
break
case 63:p=a.u
k.push(A.k5(p,A.bu(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.k4(p,A.bu(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.mB(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.k0(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.mH(a.u,a.e,o)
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
return A.bu(a.u,a.e,m)},
mC(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
k_(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.mS(s,o.x)[p]
if(n==null)A.a4('No "'+p+'" in "'+A.mh(o)+'"')
d.push(A.cT(s,o,n))}else d.push(p)
return m},
mE(a,b){var s,r=a.u,q=A.jZ(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cR(r,p,q))
else{s=A.bu(r,a.e,p)
switch(s.w){case 11:b.push(A.iP(r,s,q,a.n))
break
default:b.push(A.iO(r,s,q))
break}}},
mB(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.jZ(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bu(p,a.e,o)
q=new A.dY()
q.a=s
q.b=n
q.c=m
b.push(A.k3(p,r,q))
return
case-4:b.push(A.k6(p,b.pop(),s))
return
default:throw A.h(A.d8("Unexpected state under `()`: "+A.p(o)))}},
mD(a,b){var s=b.pop()
if(0===s){b.push(A.cS(a.u,1,"0&"))
return}if(1===s){b.push(A.cS(a.u,4,"1&"))
return}throw A.h(A.d8("Unexpected extended operation "+A.p(s)))},
jZ(a,b){var s=b.splice(a.p)
A.k0(a.u,a.e,s)
a.p=b.pop()
return s},
bu(a,b,c){if(typeof c=="string")return A.cR(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mF(a,b,c)}else return c},
k0(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bu(a,b,c[s])},
mH(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bu(a,b,c[s])},
mF(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.h(A.d8("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.h(A.d8("Bad index "+c+" for "+b.n(0)))},
oi(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.U(a,b,null,c,null)
r.set(c,s)}return s},
U(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bz(d))return!0
s=b.w
if(s===4)return!0
if(A.bz(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.U(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.U(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.U(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.U(a,b.x,c,d,e))return!1
return A.U(a,A.iI(a,b),c,d,e)}if(s===6)return A.U(a,p,c,d,e)&&A.U(a,b.x,c,d,e)
if(q===7){if(A.U(a,b,c,d.x,e))return!0
return A.U(a,b,c,A.iI(a,d),e)}if(q===6)return A.U(a,b,c,p,e)||A.U(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.V)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.U(a,j,c,i,e)||!A.U(a,i,e,j,c))return!1}return A.kw(a,b.x,c,d.x,e)}if(q===11){if(b===t.V)return!0
if(p)return!1
return A.kw(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.np(a,b,c,d,e)}if(o&&q===10)return A.nu(a,b,c,d,e)
return!1},
kw(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.U(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.U(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.U(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.U(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.U(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
np(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cT(a,b,r[o])
return A.ko(a,p,null,c,d.y,e)}return A.ko(a,b.y,null,c,d.y,e)},
ko(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.U(a,b[s],d,e[s],f))return!1
return!0},
nu(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.U(a,r[s],c,q[s],e))return!1
return!0},
bV(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.bz(a))if(s!==6)r=s===7&&A.bV(a.x)
return r},
bz(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.W},
kn(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fR(a){return a>0?new Array(a):v.typeUniverse.sEA},
ax:function ax(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dY:function dY(){this.c=this.b=this.a=null},
e6:function e6(a){this.a=a},
dX:function dX(){},
cP:function cP(a){this.a=a},
mt(){var s,r,q
if(self.scheduleImmediate!=null)return A.nV()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.bU(new A.fg(s),1)).observe(r,{childList:true})
return new A.ff(s,r,q)}else if(self.setImmediate!=null)return A.nW()
return A.nX()},
mu(a){self.scheduleImmediate(A.bU(new A.fh(t.M.a(a)),0))},
mv(a){self.setImmediate(A.bU(new A.fi(t.M.a(a)),0))},
mw(a){A.jS(B.S,t.M.a(a))},
jS(a,b){return A.mJ(a.a/1000|0,b)},
mJ(a,b){var s=new A.fG()
s.c3(a,b)
return s},
b9(a){return new A.dT(new A.Q($.I,a.h("Q<0>")),a.h("dT<0>"))},
b8(a,b){a.$2(0,null)
b.b=!0
return b.a},
ak(a,b){A.n5(a,b)},
b7(a,b){b.aW(a)},
b6(a,b){b.aX(A.aU(a),A.bb(a))},
n5(a,b){var s,r,q=new A.fT(b),p=new A.fU(b)
if(a instanceof A.Q)a.bv(q,p,t.z)
else{s=t.z
if(a instanceof A.Q)a.a7(q,p,s)
else{r=new A.Q($.I,t._)
r.a=8
r.c=a
r.bv(q,p,s)}}},
ba(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.I
return r.bp(r,t.as.a(new A.hi(s)),t.H,t.S,t.z)},
k2(a,b,c){return 0},
d9(a){var s
if(t.C.b(a)){s=a.ga8()
if(s!=null)return s}return B.o},
lT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h={},g=null,f=!1,e=new A.Q($.I,b.h("Q<j<0>>"))
h.a=null
h.b=0
h.c=h.d=null
s=new A.er(h,g,f,e)
try{for(n=a.length,m=t.b,l=0,k=0;l<a.length;a.length===n||(0,A.C)(a),++l){r=a[l]
q=k
r.a7(new A.eq(h,q,e,b,g,f),s,m)
k=++h.b}if(k===0){n=e
n.a9(A.f([],b.h("u<0>")))
return n}h.a=A.du(k,null,!1,b.h("0?"))}catch(j){p=A.aU(j)
o=A.bb(j)
if(h.b===0||f){n=e
m=p
k=o
i=A.kv(m,k)
m=new A.a0(m,k==null?A.d9(m):k)
n.am(m)
return n}else{h.d=p
h.c=o}}return e},
kv(a,b){var s=$.I
if(s===B.j)return null
s.ci(s,a,b)
return null},
nl(a,b){if($.I!==B.j)A.kv(a,b)
if(b==null)if(t.C.b(a)){b=a.ga8()
if(b==null){A.jN(a,B.o)
b=B.o}}else b=B.o
else if(t.C.b(a))A.jN(a,b)
return new A.a0(a,b)},
iM(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.jR()
b.am(new A.a0(new A.at(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.d.a(b.c)
b.a=b.a&1|4
b.c=m
m.bo(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ar()
b.an(n.a)
A.bL(b,p)
return}b.a^=2
o=b.b
o.ab(o,new A.fo(n,b))},
bL(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.d;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aM(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bL(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.I
if(h!==i)$.I=i
else h=null
d=d.c
if((d&15)===8)new A.fs(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fr(q,j).$0()}else if((d&2)!==0)new A.fq(e,q).$0()
if(h!=null)$.I=h
d=q.c
if(d instanceof A.Q){p=q.a.$ti
p=p.h("ac<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.au(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.iM(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.au(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
nG(a,b){var s=t.e
if(s.b(a))return b.bp(b,s.a(a),t.z,t.K,t.l)
s=t.x
if(s.b(a))return b.br(b,s.a(a),t.z,t.K)
throw A.h(A.jn(a,"onError",u.c))},
nC(){var s,r
for(s=$.bQ;s!=null;s=$.bQ){$.d0=null
r=s.b
$.bQ=r
if(r==null)$.d_=null
s.a.$0()}},
nP(){$.iU=!0
try{A.nC()}finally{$.d0=null
$.iU=!1
if($.bQ!=null)$.jd().$1(A.kK())}},
kE(a){var s=new A.dU(a),r=$.d_
if(r==null){$.bQ=$.d_=s
if(!$.iU)$.jd().$1(A.kK())}else $.d_=r.b=s},
nL(a){var s,r,q,p=$.bQ
if(p==null){A.kE(a)
$.d0=$.d_
return}s=new A.dU(a)
r=$.d0
if(r==null){s.b=p
$.bQ=$.d0=s}else{q=r.b
s.b=q
$.d0=r.b=s
if(q==null)$.d_=s}},
oI(a,b){A.aT(a,"stream",t.K)
return new A.e2(b.h("e2<0>"))},
mm(a,b){var s=$.I
if(s===B.j)return s.bg(s,a,t.M.a(b))
return s.bg(s,a,t.M.a(s.cC(b)))},
nH(a,b){A.nL(new A.hb(a,b))},
nI(a,b){if(B.j!==a)b=a.bx(b,t.H)
A.kE(b)},
fg:function fg(a){this.a=a},
ff:function ff(a,b,c){this.a=a
this.b=b
this.c=c},
fh:function fh(a){this.a=a},
fi:function fi(a){this.a=a},
fG:function fG(){this.b=null},
fH:function fH(a,b){this.a=a
this.b=b},
dT:function dT(a,b){this.a=a
this.b=!1
this.$ti=b},
fT:function fT(a){this.a=a},
fU:function fU(a){this.a=a},
hi:function hi(a){this.a=a},
aA:function aA(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bO:function bO(a,b){this.a=a
this.$ti=b},
a0:function a0(a,b){this.a=a
this.b=b},
er:function er(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eq:function eq(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
f6:function f6(a,b){this.a=a
this.b=b},
dV:function dV(){},
cz:function cz(a,b){this.a=a
this.$ti=b},
bs:function bs(a,b,c,d,e){var _=this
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
fl:function fl(a,b){this.a=a
this.b=b},
fp:function fp(a,b){this.a=a
this.b=b},
fo:function fo(a,b){this.a=a
this.b=b},
fn:function fn(a,b){this.a=a
this.b=b},
fm:function fm(a,b){this.a=a
this.b=b},
fs:function fs(a,b,c){this.a=a
this.b=b
this.c=c},
ft:function ft(a,b){this.a=a
this.b=b},
fu:function fu(a){this.a=a},
fr:function fr(a,b){this.a=a
this.b=b},
fq:function fq(a,b){this.a=a
this.b=b},
fv:function fv(a,b){this.a=a
this.b=b},
fw:function fw(a,b,c){this.a=a
this.b=b
this.c=c},
fx:function fx(a,b){this.a=a
this.b=b},
dU:function dU(a){this.a=a
this.b=null},
e2:function e2(a){this.$ti=a},
fc:function fc(){},
fe:function fe(a,b,c){this.a=a
this.b=b
this.c=c},
fd:function fd(a,b){this.a=a
this.b=b},
hb:function hb(a,b){this.a=a
this.b=b},
m4(a,b){return new A.av(a.h("@<0>").A(b).h("av<1,2>"))},
H(a,b,c){return b.h("@<0>").A(c).h("iE<1,2>").a(A.kQ(a,new A.av(b.h("@<0>").A(c).h("av<1,2>"))))},
a1(a,b){return new A.av(a.h("@<0>").A(b).h("av<1,2>"))},
ex(a){return new A.ay(a.h("ay<0>"))},
cc(a){return new A.ay(a.h("ay<0>"))},
jF(a,b){return b.h("jE<0>").a(A.o5(a,new A.ay(b.h("ay<0>"))))},
iN(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
fC(a,b,c){var s=new A.az(a,b,c.h("az<0>"))
s.c=a.e
return s},
iA(a,b){var s=J.A(a)
if(s.i())return s.gl()
return null},
lY(a,b){var s,r,q=new A.aP(a.a,a.b,a.c)
if(!q.i())return null
s=t.F
do{r=q.d
if(r==null)r=s.a(r)}while(q.i())
return r},
lX(a,b,c){var s
A.aq(b,"index")
s=J.V(a)
if(b>=s.gk(a))return null
return s.G(a,b)},
m5(a,b){var s,r,q=A.ex(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.C)(a),++r)q.m(0,b.a(a[r]))
return q},
cd(a,b){var s=A.ex(b)
s.E(0,a)
return s},
iF(a){var s,r
if(A.j6(a))return"{...}"
s=new A.a_("")
try{r={}
B.b.m($.am,a)
s.a+="{"
r.a=!0
a.P(0,new A.ez(r,s))
s.a+="}"}finally{if(0>=$.am.length)return A.e($.am,-1)
$.am.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
ay:function ay(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e0:function e0(a){this.a=a
this.c=this.b=null},
az:function az(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
v:function v(){},
M:function M(){},
ey:function ey(a){this.a=a},
ez:function ez(a,b){this.a=a
this.b=b},
b1:function b1(){},
cN:function cN(){},
nE(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aU(r)
q=A.Y(String(s),null,null)
throw A.h(q)}q=A.h2(p)
return q},
h2(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dZ(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.h2(a[s])
return a},
jp(a,b,c,d,e,f){if(B.c.aD(f,4)!==0)throw A.h(A.Y("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.h(A.Y("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.h(A.Y("Invalid base64 padding, more than two '=' characters",a,b))},
jC(a,b,c){return new A.ca(a,b)},
nb(a){return a.d4()},
my(a,b){return new A.fz(a,[],A.o0())},
mz(a,b,c){var s,r=new A.a_(""),q=A.my(r,b)
q.aC(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dZ:function dZ(a,b){this.a=a
this.b=b
this.c=null},
e_:function e_(a){this.a=a},
da:function da(){},
ej:function ej(){},
bh:function bh(){},
df:function df(){},
dh:function dh(){},
ca:function ca(a,b){this.a=a
this.b=b},
ds:function ds(a,b){this.a=a
this.b=b},
dr:function dr(){},
ev:function ev(a){this.b=a},
eu:function eu(a){this.a=a},
fA:function fA(){},
fB:function fB(a,b){this.a=a
this.b=b},
fz:function fz(a,b,c){this.c=a
this.a=b
this.b=c},
dR:function dR(){},
fb:function fb(){},
fQ:function fQ(a){this.b=0
this.c=a},
eb(a){var s=A.jL(a,null)
if(s!=null)return s
throw A.h(A.Y(a,null,null))},
kO(a){var s=A.me(a)
if(s!=null)return s
throw A.h(A.Y("Invalid double",a,null))},
lO(a,b){a=A.W(a,new Error())
if(a==null)a=A.b5(a)
a.stack=b.n(0)
throw a},
du(a,b,c,d){var s,r=c?J.jz(a,d):J.jy(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
m6(a,b,c){var s,r,q=A.f([],c.h("u<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.C)(a),++r)B.b.m(q,c.a(a[r]))
q.$flags=1
return q},
F(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.h("u<0>"))
s=A.f([],b.h("u<0>"))
for(r=J.A(a);r.i();)B.b.m(s,r.gl())
return s},
mj(a){var s
A.aq(0,"start")
s=A.mk(a,0,null)
return s},
mk(a,b,c){var s=a.length
if(b>=s)return""
return A.mf(a,b,s)},
c(a,b,c,d){return new A.aZ(a,A.jB(a,d,b,!1,c,""))},
mg(a){return A.bA(A.m(a))},
iJ(a,b,c){var s=J.A(b)
if(!s.i())return a
if(c.length===0){do a+=A.p(s.gl())
while(s.i())}else{a+=A.p(s.gl())
while(s.i())a=a+c+A.p(s.gl())}return a},
fP(a,b,c,d){var s,r,q,p,o,n="0123456789ABCDEF"
if(c===B.m){s=$.lj()
s=s.b.test(b)}else s=!1
if(s)return b
r=B.R.cD(b)
for(s=r.length,q=0,p="";q<s;++q){o=r[q]
if(o<128&&(u.v.charCodeAt(o)&a)!==0)p+=A.T(o)
else p=d&&o===32?p+"+":p+"%"+n[o>>>4&15]+n[o&15]}return p.charCodeAt(0)==0?p:p},
mW(a){var s,r,q
if(!$.lk())return A.mX(a)
s=new URLSearchParams()
a.P(0,new A.fO(s))
r=s.toString()
q=r.length
if(q>0&&r[q-1]==="=")r=B.a.p(r,0,q-1)
return r.replace(/=&|\*|%7E/g,b=>b==="=&"?"&":b==="*"?"%2A":"~")},
jR(){return A.bb(new Error())},
lN(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
jx(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
dg(a){if(a>=10)return""+a
return"0"+a},
di(a){if(typeof a=="number"||A.iT(a)||a==null)return J.aV(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jM(a)},
lP(a,b){A.aT(a,"error",t.K)
A.aT(b,"stackTrace",t.l)
A.lO(a,b)},
d8(a){return new A.d7(a)},
aE(a,b){return new A.at(!1,null,b,a)},
jn(a,b,c){return new A.at(!0,a,b,c)},
jo(a,b,c){return a},
iH(a,b){return new A.co(null,null,!0,a,b,"Value not in range")},
a3(a,b,c,d,e){return new A.co(b,c,!0,a,d,"Invalid value")},
bI(a,b,c){if(0>a||a>c)throw A.h(A.a3(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.a3(b,a,c,"end",null))
return b}return c},
aq(a,b){if(a<0)throw A.h(A.a3(a,0,null,b,null))
return a},
dk(a,b,c,d,e){return new A.dj(b,!0,a,e,"Index out of range")},
bK(a){return new A.cx(a)},
jU(a){return new A.dN(a)},
dK(a){return new A.bJ(a)},
X(a){return new A.de(a)},
Y(a,b,c){return new A.aI(a,b,c)},
lZ(a,b){if(a<=0)return new A.bk(b.h("bk<0>"))
if(!b.h("0(b)").b(A.kN()))throw A.h(A.aE("Generator must be supplied or element type must allow integers","generator"))
return new A.cC(a,A.kN(),b.h("cC<0>"))},
m_(a,b,c){var s,r
if(A.j6(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.b.m($.am,a)
try{A.ny(a,s)}finally{if(0>=$.am.length)return A.e($.am,-1)
$.am.pop()}r=A.iJ(b,t.R.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
iB(a,b,c){var s,r
if(A.j6(a))return b+"..."+c
s=new A.a_(b)
B.b.m($.am,a)
try{r=s
r.a=A.iJ(r.a,a,", ")}finally{if(0>=$.am.length)return A.e($.am,-1)
$.am.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
mx(a){return A.E(a)},
ny(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.i())return
s=A.p(l.gl())
B.b.m(b,s)
k+=s.length+2;++j}if(!l.i()){if(j<=5)return
if(0>=b.length)return A.e(b,-1)
r=b.pop()
if(0>=b.length)return A.e(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.i()){if(j<=4){B.b.m(b,A.p(p))
return}r=A.p(p)
if(0>=b.length)return A.e(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.i();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.e(b,-1)
k-=b.pop().length+2;--j}B.b.m(b,"...")
return}}q=A.p(p)
r=A.p(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.e(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.m(b,m)
B.b.m(b,q)
B.b.m(b,r)},
eT(a,b,c,d){var s
if(B.i===c){s=B.c.gC(a)
b=J.aC(b)
return A.f5(A.aM(A.aM($.ee(),s),b))}if(B.i===d){s=B.c.gC(a)
b=J.aC(b)
c=J.aC(c)
return A.f5(A.aM(A.aM(A.aM($.ee(),s),b),c))}s=B.c.gC(a)
b=J.aC(b)
c=J.aC(c)
d=J.aC(d)
d=A.f5(A.aM(A.aM(A.aM(A.aM($.ee(),s),b),c),d))
return d},
m8(a){var s,r,q=$.ee()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.C)(a),++r)q=A.aM(q,J.aC(a[r]))
return A.f5(q)},
ms(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.length
if(a4>=5){if(4>=a4)return A.e(a5,4)
s=((a5.charCodeAt(4)^58)*3|a5.charCodeAt(0)^100|a5.charCodeAt(1)^97|a5.charCodeAt(2)^116|a5.charCodeAt(3)^97)>>>0
if(s===0)return A.jV(a4<a4?B.a.p(a5,0,a4):a5,5,a3).gbT()
else if(s===32)return A.jV(B.a.p(a5,5,a4),0,a3).gbT()}r=A.du(8,0,!1,t.S)
B.b.u(r,0,0)
B.b.u(r,1,-1)
B.b.u(r,2,-1)
B.b.u(r,7,-1)
B.b.u(r,3,0)
B.b.u(r,4,0)
B.b.u(r,5,a4)
B.b.u(r,6,a4)
if(A.kD(a5,0,a4,0,r)>=14)B.b.u(r,7,a4)
q=r[1]
if(q>=0)if(A.kD(a5,0,q,20,r)===20)r[7]=q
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
if(!(i&&o+1===n)){if(!B.a.M(a5,"\\",n))if(p>0)h=B.a.M(a5,"\\",p-1)||B.a.M(a5,"\\",p-2)
else h=!1
else h=!0
if(!h){if(!(m<a4&&m===n+2&&B.a.M(a5,"..",n)))h=m>n+2&&B.a.M(a5,"/..",m-3)
else h=!0
if(!h)if(q===4){if(B.a.M(a5,"file",0)){if(p<=0){if(!B.a.M(a5,"/",n)){g="file:///"
s=3}else{g="file://"
s=2}a5=g+B.a.p(a5,n,a4)
m+=s
l+=s
a4=a5.length
p=7
o=7
n=7}else if(n===m){++l
f=m+1
a5=B.a.a4(a5,n,m,"/");++a4
m=f}j="file"}else if(B.a.M(a5,"http",0)){if(i&&o+3===n&&B.a.M(a5,"80",o+1)){l-=3
e=n-3
m-=3
a5=B.a.a4(a5,o,n,"")
a4-=3
n=e}j="http"}}else if(q===5&&B.a.M(a5,"https",0)){if(i&&o+4===n&&B.a.M(a5,"443",o+1)){l-=4
e=n-4
m-=4
a5=B.a.a4(a5,o,n,"")
a4-=3
n=e}j="https"}k=!h}}}}if(k)return new A.e1(a4<a5.length?B.a.p(a5,0,a4):a5,q,p,o,n,m,l,j)
if(j==null)if(q>0)j=A.kg(a5,0,q)
else{if(q===0)A.bP(a5,0,"Invalid empty scheme")
j=""}d=a3
if(p>0){c=q+3
b=c<p?A.kh(a5,c,p-1):""
a=A.kd(a5,p,o,!1)
i=o+1
if(i<n){a0=A.jL(B.a.p(a5,i,n),a3)
d=A.kf(a0==null?A.a4(A.Y("Invalid port",a5,i)):a0,j)}}else{a=a3
b=""}a1=A.ke(a5,n,m,a3,j,a!=null)
a2=m<l?A.fL(a5,m+1,l,a3):a3
return A.fJ(j,b,a,d,a1,a2,l<a4?A.kc(a5,l+1,a4):a3)},
dQ(a,b,c){throw A.h(A.Y("Illegal IPv4 address, "+a,b,c))},
mq(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j="invalid character"
for(s=a.length,r=b,q=r,p=0,o=0;;){if(q>=c)n=0
else{if(!(q>=0&&q<s))return A.e(a,q)
n=a.charCodeAt(q)}m=n^48
if(m<=9){if(o!==0||q===r){o=o*10+m
if(o<=255){++q
continue}A.dQ("each part must be in the range 0..255",a,r)}A.dQ("parts must not have leading zeros",a,r)}if(q===r){if(q===c)break
A.dQ(j,a,q)}l=p+1
k=e+p
d.$flags&2&&A.ag(d)
if(!(k<16))return A.e(d,k)
d[k]=o
if(n===46){if(l<4){++q
p=l
r=q
o=0
continue}break}if(q===c){if(l===4)return
break}A.dQ(j,a,q)
p=l}A.dQ("IPv4 address should contain exactly 4 parts",a,q)},
jW(a,b,c){var s
if(b===c)throw A.h(A.Y("Empty IP address",a,b))
if(!(b>=0&&b<a.length))return A.e(a,b)
if(a.charCodeAt(b)===118){s=A.mr(a,b,c)
if(s!=null)throw A.h(s)
return!1}A.jX(a,b,c)
return!0},
mr(a,b,c){var s,r,q,p,o,n="Missing hex-digit in IPvFuture address",m=u.v;++b
for(s=a.length,r=b;;r=q){if(r<c){q=r+1
if(!(r>=0&&r<s))return A.e(a,r)
p=a.charCodeAt(r)
if((p^48)<=9)continue
o=p|32
if(o>=97&&o<=102)continue
if(p===46){if(q-1===b)return new A.aI(n,a,q)
r=q
break}return new A.aI("Unexpected character",a,q-1)}if(r-1===b)return new A.aI(n,a,r)
return new A.aI("Missing '.' in IPvFuture address",a,r)}if(r===c)return new A.aI("Missing address in IPvFuture address, host, cursor",null,null)
for(;;){if(!(r>=0&&r<s))return A.e(a,r)
p=a.charCodeAt(r)
if(!(p<128))return A.e(m,p)
if((m.charCodeAt(p)&16)!==0){++r
if(r<c)continue
return null}return new A.aI("Invalid IPvFuture address character",a,r)}},
jX(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="an address must contain at most 8 parts",a1=new A.fa(a2)
if(a4-a3<2)a1.$2("address is too short",null)
s=new Uint8Array(16)
r=a2.length
if(!(a3>=0&&a3<r))return A.e(a2,a3)
q=-1
p=0
if(a2.charCodeAt(a3)===58){o=a3+1
if(!(o<r))return A.e(a2,o)
if(a2.charCodeAt(o)===58){n=a3+2
m=n
q=0
p=1}else{a1.$2("invalid start colon",a3)
n=a3
m=n}}else{n=a3
m=n}for(l=0,k=!0;;){if(n>=a4)j=0
else{if(!(n<r))return A.e(a2,n)
j=a2.charCodeAt(n)}A:{i=j^48
if(i<=9)h=i
else{g=j|32
if(g>=97&&g<=102)h=g-87
else break A
k=!1}if(n<m+4){l=l*16+h;++n
continue}a1.$2("an IPv6 part can contain a maximum of 4 hex digits",m)}if(n>m){if(j===46){if(k){if(p<=6){A.mq(a2,m,a4,s,p*2)
p+=2
n=a4
break}a1.$2(a0,m)}break}o=p*2
f=B.c.aT(l,8)
if(!(o<16))return A.e(s,o)
s[o]=f;++o
if(!(o<16))return A.e(s,o)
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
B.F.bY(s,a,16,s,b)
B.F.cI(s,b,a,0)}}return s},
fJ(a,b,c,d,e,f,g){return new A.cU(a,b,c,d,e,f,g)},
k9(a){if(a==="http")return 80
if(a==="https")return 443
return 0},
bP(a,b,c){throw A.h(A.Y(c,a,b))},
mV(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.length,c="",b=e
if(d!==0){r=0
for(;;){if(!(r<d)){s=0
break}if(a0.charCodeAt(r)===64){c=B.a.p(a0,0,r)
s=r+1
break}++r}if(s<d&&a0.charCodeAt(s)===91){for(q=s,p=-1;q<d;++q){o=a0.charCodeAt(q)
if(o===37&&p<0){n=B.a.M(a0,"25",q+1)?q+2:q
p=q
q=n}else if(o===93)break}if(q===d)throw A.h(A.Y("Invalid IPv6 host entry.",a0,s))
m=p<0?q:p
A.jW(a0,s+1,m);++q
if(q!==d){if(!(q<d))return A.e(a0,q)
m=a0.charCodeAt(q)!==58}else m=!1
if(m)throw A.h(A.Y("Invalid end of authority",a0,q))}else q=s
for(;q<d;++q)if(a0.charCodeAt(q)===58){l=B.a.T(a0,q+1)
b=l.length!==0?A.eb(l):e
break}k=B.a.p(a0,s,q)}else k=e
d=A.f(a1.split("/"),t.s)
a=A.kg(a,0,a.length)
c=A.kh(c,0,c.length)
k=A.kd(k,0,k==null?0:k.length,!1)
j=A.fL(e,0,0,a2)
i=A.kc(e,0,0)
b=A.kf(b,a)
h=a==="file"
if(k==null)m=c.length!==0||b!=null||h
else m=!1
if(m)k=""
m=k==null
g=!m
f=A.ke(e,0,0,d,a,g)
d=a.length===0
if(d&&m&&!B.a.D(f,"/"))f=A.kk(f,!d||g)
else f=A.km(f)
return A.fJ(a,c,m&&B.a.D(f,"//")?"":k,b,f,j,i)},
kf(a,b){if(a!=null&&a===A.k9(b))return null
return a},
kd(a,b,c,d){var s,r,q,p,o,n,m,l,k
if(a==null)return null
if(b===c)return""
s=a.length
if(!(b>=0&&b<s))return A.e(a,b)
if(a.charCodeAt(b)===91){r=c-1
if(!(r>=0&&r<s))return A.e(a,r)
if(a.charCodeAt(r)!==93)A.bP(a,b,"Missing end `]` to match `[` in host")
q=b+1
if(!(q<s))return A.e(a,q)
p=""
if(a.charCodeAt(q)!==118){o=A.mU(a,q,r)
if(o<r){n=o+1
p=A.kl(a,B.a.M(a,"25",n)?o+3:n,r,"%25")}}else o=r
m=A.jW(a,q,o)
l=B.a.p(a,q,o)
return"["+(m?l.toLowerCase():l)+p+"]"}for(k=b;k<c;++k){if(!(k<s))return A.e(a,k)
if(a.charCodeAt(k)===58){o=B.a.ad(a,"%",b)
o=o>=b&&o<c?o:c
if(o<c){n=o+1
p=A.kl(a,B.a.M(a,"25",n)?o+3:n,c,"%25")}else p=""
A.jX(a,b,o)
return"["+B.a.p(a,b,o)+p+"]"}}return A.mZ(a,b,c)},
mU(a,b,c){var s=B.a.ad(a,"%",b)
return s>=b&&s<c?s:c},
kl(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h=d!==""?new A.a_(d):null
for(s=a.length,r=b,q=r,p=!0;r<c;){if(!(r>=0&&r<s))return A.e(a,r)
o=a.charCodeAt(r)
if(o===37){n=A.iR(a,r,!0)
m=n==null
if(m&&p){r+=3
continue}if(h==null)h=new A.a_("")
l=h.a+=B.a.p(a,q,r)
if(m)n=B.a.p(a,r,r+3)
else if(n==="%")A.bP(a,r,"ZoneID should not contain % anymore")
h.a=l+n
r+=3
q=r
p=!0}else if(o<127&&(u.v.charCodeAt(o)&1)!==0){if(p&&65<=o&&90>=o){if(h==null)h=new A.a_("")
if(q<r){h.a+=B.a.p(a,q,r)
q=r}p=!1}++r}else{k=1
if((o&64512)===55296&&r+1<c){m=r+1
if(!(m<s))return A.e(a,m)
j=a.charCodeAt(m)
if((j&64512)===56320){o=65536+((o&1023)<<10)+(j&1023)
k=2}}i=B.a.p(a,q,r)
if(h==null){h=new A.a_("")
m=h}else m=h
m.a+=i
l=A.iQ(o)
m.a+=l
r+=k
q=r}}if(h==null)return B.a.p(a,b,c)
if(q<c){i=B.a.p(a,q,c)
h.a+=i}s=h.a
return s.charCodeAt(0)==0?s:s},
mZ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=u.v
for(s=a.length,r=b,q=r,p=null,o=!0;r<c;){if(!(r>=0&&r<s))return A.e(a,r)
n=a.charCodeAt(r)
if(n===37){m=A.iR(a,r,!0)
l=m==null
if(l&&o){r+=3
continue}if(p==null)p=new A.a_("")
k=B.a.p(a,q,r)
if(!o)k=k.toLowerCase()
j=p.a+=k
i=3
if(l)m=B.a.p(a,r,r+3)
else if(m==="%"){m="%25"
i=1}p.a=j+m
r+=i
q=r
o=!0}else if(n<127&&(g.charCodeAt(n)&32)!==0){if(o&&65<=n&&90>=n){if(p==null)p=new A.a_("")
if(q<r){p.a+=B.a.p(a,q,r)
q=r}o=!1}++r}else if(n<=93&&(g.charCodeAt(n)&1024)!==0)A.bP(a,r,"Invalid character")
else{i=1
if((n&64512)===55296&&r+1<c){l=r+1
if(!(l<s))return A.e(a,l)
h=a.charCodeAt(l)
if((h&64512)===56320){n=65536+((n&1023)<<10)+(h&1023)
i=2}}k=B.a.p(a,q,r)
if(!o)k=k.toLowerCase()
if(p==null){p=new A.a_("")
l=p}else l=p
l.a+=k
j=A.iQ(n)
l.a+=j
r+=i
q=r}}if(p==null)return B.a.p(a,b,c)
if(q<c){k=B.a.p(a,q,c)
if(!o)k=k.toLowerCase()
p.a+=k}s=p.a
return s.charCodeAt(0)==0?s:s},
kg(a,b,c){var s,r,q,p
if(b===c)return""
s=a.length
if(!(b<s))return A.e(a,b)
if(!A.kb(a.charCodeAt(b)))A.bP(a,b,"Scheme not starting with alphabetic character")
for(r=b,q=!1;r<c;++r){if(!(r<s))return A.e(a,r)
p=a.charCodeAt(r)
if(!(p<128&&(u.v.charCodeAt(p)&8)!==0))A.bP(a,r,"Illegal scheme character")
if(65<=p&&p<=90)q=!0}a=B.a.p(a,b,c)
return A.mT(q?a.toLowerCase():a)},
mT(a){if(a==="http")return"http"
if(a==="file")return"file"
if(a==="https")return"https"
if(a==="package")return"package"
return a},
kh(a,b,c){return A.cV(a,b,c,16,!1,!1)},
ke(a,b,c,d,e,f){var s,r,q=e==="file",p=q||f
if(a==null){if(d==null)return q?"/":""
s=A.w(d)
r=new A.J(d,s.h("a(1)").a(new A.fK()),s.h("J<1,a>")).v(0,"/")}else if(d!=null)throw A.h(A.aE("Both path and pathSegments specified",null))
else r=A.cV(a,b,c,128,!0,!0)
if(r.length===0){if(q)return"/"}else if(p&&!B.a.D(r,"/"))r="/"+r
return A.mY(r,e,f)},
mY(a,b,c){var s=b.length===0
if(s&&!c&&!B.a.D(a,"/")&&!B.a.D(a,"\\"))return A.kk(a,!s||c)
return A.km(a)},
fL(a,b,c,d){if(a!=null){if(d!=null)throw A.h(A.aE("Both query and queryParameters specified",null))
return A.cV(a,b,c,256,!0,!1)}if(d==null)return null
return A.mW(d)},
mX(a){var s={},r=new A.a_("")
s.a=""
a.P(0,new A.fM(new A.fN(s,r)))
s=r.a
return s.charCodeAt(0)==0?s:s},
kc(a,b,c){if(a==null)return null
return A.cV(a,b,c,256,!0,!1)},
iR(a,b,c){var s,r,q,p,o,n,m=u.v,l=b+2,k=a.length
if(l>=k)return"%"
s=b+1
if(!(s>=0&&s<k))return A.e(a,s)
r=a.charCodeAt(s)
if(!(l>=0))return A.e(a,l)
q=a.charCodeAt(l)
p=A.hq(r)
o=A.hq(q)
if(p<0||o<0)return"%"
n=p*16+o
if(n<127){if(!(n>=0))return A.e(m,n)
l=(m.charCodeAt(n)&1)!==0}else l=!1
if(l)return A.T(c&&65<=n&&90>=n?(n|32)>>>0:n)
if(r>=97||q>=97)return B.a.p(a,b,b+3).toUpperCase()
return null},
iQ(a){var s,r,q,p,o,n,m,l,k="0123456789ABCDEF"
if(a<=127){s=new Uint8Array(3)
s[0]=37
r=a>>>4
if(!(r<16))return A.e(k,r)
s[1]=k.charCodeAt(r)
s[2]=k.charCodeAt(a&15)}else{if(a>2047)if(a>65535){q=240
p=4}else{q=224
p=3}else{q=192
p=2}r=3*p
s=new Uint8Array(r)
for(o=0;--p,p>=0;q=128){n=B.c.cu(a,6*p)&63|q
if(!(o<r))return A.e(s,o)
s[o]=37
m=o+1
l=n>>>4
if(!(l<16))return A.e(k,l)
if(!(m<r))return A.e(s,m)
s[m]=k.charCodeAt(l)
l=o+2
if(!(l<r))return A.e(s,l)
s[l]=k.charCodeAt(n&15)
o+=3}}return A.mj(s)},
cV(a,b,c,d,e,f){var s=A.kj(a,b,c,d,e,f)
return s==null?B.a.p(a,b,c):s},
kj(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i=null,h=u.v
for(s=!e,r=a.length,q=b,p=q,o=i;q<c;){if(!(q>=0&&q<r))return A.e(a,q)
n=a.charCodeAt(q)
if(n<127&&(h.charCodeAt(n)&d)!==0)++q
else{m=1
if(n===37){l=A.iR(a,q,!1)
if(l==null){q+=3
continue}if("%"===l)l="%25"
else m=3}else if(n===92&&f)l="/"
else if(s&&n<=93&&(h.charCodeAt(n)&1024)!==0){A.bP(a,q,"Invalid character")
m=i
l=m}else{if((n&64512)===55296){k=q+1
if(k<c){if(!(k<r))return A.e(a,k)
j=a.charCodeAt(k)
if((j&64512)===56320){n=65536+((n&1023)<<10)+(j&1023)
m=2}}}l=A.iQ(n)}if(o==null){o=new A.a_("")
k=o}else k=o
k.a=(k.a+=B.a.p(a,p,q))+l
if(typeof m!=="number")return A.oa(m)
q+=m
p=q}}if(o==null)return i
if(p<c){s=B.a.p(a,p,c)
o.a+=s}s=o.a
return s.charCodeAt(0)==0?s:s},
ki(a){if(B.a.D(a,"."))return!0
return B.a.cP(a,"/.")!==-1},
km(a){var s,r,q,p,o,n,m
if(!A.ki(a))return a
s=A.f([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(n===".."){m=s.length
if(m!==0){if(0>=m)return A.e(s,-1)
s.pop()
if(s.length===0)B.b.m(s,"")}p=!0}else{p="."===n
if(!p)B.b.m(s,n)}}if(p)B.b.m(s,"")
return B.b.v(s,"/")},
kk(a,b){var s,r,q,p,o,n
if(!A.ki(a))return!b?A.ka(a):a
s=A.f([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(".."===n){if(s.length!==0&&B.b.gb4(s)!==".."){if(0>=s.length)return A.e(s,-1)
s.pop()}else B.b.m(s,"..")
p=!0}else{p="."===n
if(!p)B.b.m(s,n.length===0&&s.length===0?"./":n)}}if(s.length===0)return"./"
if(p)B.b.m(s,"")
if(!b){if(0>=s.length)return A.e(s,0)
B.b.u(s,0,A.ka(s[0]))}return B.b.v(s,"/")},
ka(a){var s,r,q,p=u.v,o=a.length
if(o>=2&&A.kb(a.charCodeAt(0)))for(s=1;s<o;++s){r=a.charCodeAt(s)
if(r===58)return B.a.p(a,0,s)+"%3A"+B.a.T(a,s+1)
if(r<=127){if(!(r<128))return A.e(p,r)
q=(p.charCodeAt(r)&8)===0}else q=!0
if(q)break}return a},
kb(a){var s=a|32
return 97<=s&&s<=122},
jV(a,b,c){var s,r,q,p,o,n,m,l,k="Invalid MIME type",j=A.f([b-1],t.t)
for(s=a.length,r=b,q=-1,p=null;r<s;++r){p=a.charCodeAt(r)
if(p===44||p===59)break
if(p===47){if(q<0){q=r
continue}throw A.h(A.Y(k,a,r))}}if(q<0&&r>b)throw A.h(A.Y(k,a,r))
while(p!==44){B.b.m(j,r);++r
for(o=-1;r<s;++r){if(!(r>=0))return A.e(a,r)
p=a.charCodeAt(r)
if(p===61){if(o<0)o=r}else if(p===59||p===44)break}if(o>=0)B.b.m(j,o)
else{n=B.b.gb4(j)
if(p!==44||r!==n+7||!B.a.M(a,"base64",n+1))throw A.h(A.Y("Expecting '='",a,r))
break}}B.b.m(j,r)
m=r+1
if((j.length&1)===1)a=B.J.cV(a,m,s)
else{l=A.kj(a,m,s,256,!0,!1)
if(l!=null)a=B.a.a4(a,m,s,l)}return new A.f9(a,j,c)},
kD(a,b,c,d,e){var s,r,q,p,o,n='\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe3\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0e\x03\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\n\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\xeb\xeb\x8b\xeb\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x83\xeb\xeb\x8b\xeb\x8b\xeb\xcd\x8b\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x92\x83\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x8b\xeb\x8b\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xebD\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12D\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe8\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\x07\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\x05\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x10\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\f\xec\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\xec\f\xec\f\xec\xcd\f\xec\f\f\f\f\f\f\f\f\f\xec\f\f\f\f\f\f\f\f\f\f\xec\f\xec\f\xec\f\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\r\xed\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\xed\r\xed\r\xed\xed\r\xed\r\r\r\r\r\r\r\r\r\xed\r\r\r\r\r\r\r\r\r\r\xed\r\xed\r\xed\r\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0f\xea\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe9\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\t\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x11\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xe9\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\t\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x13\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\xf5\x15\x15\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5'
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.e(a,r)
q=a.charCodeAt(r)^96
if(q>95)q=31
p=d*96+q
if(!(p<2112))return A.e(n,p)
o=n.charCodeAt(p)
d=o&31
B.b.u(e,o>>>5,r)}return d},
fO:function fO(a){this.a=a},
bi:function bi(a,b,c){this.a=a
this.b=b
this.c=c},
aX:function aX(a){this.a=a},
fj:function fj(){},
G:function G(){},
d7:function d7(a){this.a=a},
aN:function aN(){},
at:function at(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
co:function co(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dj:function dj(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cx:function cx(a){this.a=a},
dN:function dN(a){this.a=a},
bJ:function bJ(a){this.a=a},
de:function de(a){this.a=a},
dE:function dE(){},
cu:function cu(){},
fk:function fk(a){this.a=a},
aI:function aI(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
cC:function cC(a,b,c){this.a=a
this.b=b
this.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
R:function R(){},
q:function q(){},
e5:function e5(){},
a_:function a_(a){this.a=a},
fa:function fa(a){this.a=a},
cU:function cU(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
fK:function fK(){},
fN:function fN(a,b){this.a=a
this.b=b},
fM:function fM(a){this.a=a},
f9:function f9(a,b,c){this.a=a
this.b=b
this.c=c},
e1:function e1(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=null},
dW:function dW(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
na(a,b){var s,r,q
if(t.gd.b(a))return a
s=t.V.a(v.G.Error)
r=A.p(a)
r=A.nY(s,["Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+r],t.m)
if(t.aX.b(a))A.a4("Attempting to box non-Dart object.")
q={}
q[$.lr()]=a
r.error=q
r.stack=b.n(0)
return r},
lS(a,b){var s,r=v.G.Promise,q=new A.ep(a)
if(typeof q=="function")A.a4(A.aE("Attempting to rewrap a JS function.",null))
s=function(c,d){return function(e,f){return c(d,e,f,arguments.length)}}(A.n7,q)
s[$.iv()]=q
return A.fS(new r(s))},
eR:function eR(a){this.a=a},
ep:function ep(a){this.a=a},
en:function en(a){this.a=a},
eo:function eo(a){this.a=a},
e7(a){var s
if(typeof a=="function")throw A.h(A.aE("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.n6,a)
s[$.iv()]=a
return s},
n6(a,b,c){t.Z.a(a)
if(A.E(c)>=1)return a.$1(b)
return a.$0()},
n7(a,b,c,d){t.Z.a(a)
A.E(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
nY(a,b,c){var s,r
if(b==null)return c.a(new a())
if(b instanceof Array)switch(b.length){case 0:return c.a(new a())
case 1:return c.a(new a(b[0]))
case 2:return c.a(new a(b[0],b[1]))
case 3:return c.a(new a(b[0],b[1],b[2]))
case 4:return c.a(new a(b[0],b[1],b[2],b[3]))}s=[null]
B.b.E(s,b)
r=a.bind.apply(a,s)
String(r)
return c.a(new r())},
kX(a,b){var s=new A.Q($.I,b.h("Q<0>")),r=new A.cz(s,b.h("cz<0>"))
a.then(A.bU(new A.hJ(r,b),1),A.bU(new A.hK(r),1))
return s},
hJ:function hJ(a,b){this.a=a
this.b=b},
hK:function hK(a){this.a=a},
nU(a){var s
A.m(a)
s=B.C.j(0,a)
return s==null?a:s},
hT(a){var s,r,q,p,o,n=a.toLowerCase()
for(s=t.s,s=[new A.i("\\beyes?\\b|op[ht]*halmic|ocular",A.f(["OPHTHALMIC"],s)),new A.i("\\bears?\\b|otic\\b",A.f(["AURICULAR (OTIC)"],s)),new A.i("nasal",A.f(["NASAL"],s)),new A.i("vaginal|pessar",A.f(["VAGINAL"],s)),new A.i("rectal|supposit|enema",A.f(["RECTAL"],s)),new A.i("inhal|respul|rotacap|nebuli",A.f(["RESPIRATORY (INHALATION)"],s)),new A.i("inject|infusion|\\bvial|ampoule|insulin",A.f(["INTRAVENOUS","INTRAMUSCULAR","SUBCUTANEOUS"],s)),new A.i("cream|ointment|\\bgel\\b|lotion|cutaneous|topical|shampoo|soap",A.f(["TOPICAL","CUTANEOUS"],s)),new A.i("tab|cap(s|\\b)|oral|syrup|suspension|sachet|lozenge|granule|drops",A.f(["ORAL"],s))],r=s.length,q=0;q<r;++q){p=s[q]
o=p.b
p=A.c(p.a,!0,!1,!1)
if(p.b.test(n))return o}return B.d},
bT(a){var s=0,r=A.b9(t.h),q,p,o,n
var $async$bT=A.ba(function(b,c){if(b===1)return A.b6(c,r)
for(;;)switch(s){case 0:s=3
return A.ak(A.d1(A.ms("https://api.fda.gov/drug/label.json").bP(a)),$async$bT)
case 3:p=c
o=p.a
n=p.b
if(o===404){q=null
s=1
break}if(o!==200)throw A.h("openFDA said "+o)
q=t.P.a(B.k.aY(n,null))
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$bT,r)},
kB(a){var s=B.a.J(a.toLowerCase(),A.c("\\s+and\\s+|\\s*[,;/+&]\\s*(?:and\\s+)?|\\s+with\\s+",!0,!1,!1)),r=A.w(s),q=r.h("z<1>")
s=A.F(new A.z(s,r.h("o(1)").a(new A.h9()),q),q.h("d.E"))
return s},
kT(a){var s,r,q,p=A.f([],t.s)
for(s=J.A(a);s.i();){r=B.a.J(s.gl().toLowerCase(),A.c("\\s+",!0,!1,!1))
q=A.w(r)
p.push(new A.z(r,q.h("o(1)").a(new A.hw()),q.h("z<1>")).v(0," "))}B.b.ai(p)
return B.b.v(p,"|")},
l_(a,b){var s,r,q,p,o=A.kB(a)
if(o.length!==b.length)return!1
s=A.F(b,t.N)
for(r=o.length,q=0;q<o.length;o.length===r||(0,A.C)(o),++q){p=B.b.bH(s,new A.hV(o[q]))
if(p<0)return!1
B.b.cZ(s,p)}return!0},
kZ(a){var s=$.lv().O(a.toLowerCase())
if(s==null)s=null
else{s=s.b
if(0>=s.length)return A.e(s,0)
s=s[0]}return s},
l0(a){var s
if(a==null||a<=0)return null
s=new A.hW()
return a<0.5?A.p(s.$1(A.kO(B.n.d6(a*1000,3))))+" mcg":A.p(s.$1(a))+" mg"},
cZ(a5,a6,a7,a8){var s=0,r=A.b9(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$cZ=A.ba(function(a9,b0){if(a9===1)return A.b6(b0,r)
for(;;)switch(s){case 0:a2=A.w(a6)
a3=t.N
s=3
return A.ak(A.bT(A.H(["search",new A.J(a6,a2.h("a(1)").a(new A.h4()),a2.h("J<1,a>")).v(0," AND "),"count","openfda.generic_name.exact","limit","1000"],a3,a3)),$async$cZ)
case 3:a4=b0
a2=t.s
p=A.f([],a2)
o=a4==null?null:a4.j(0,"results")
if(o==null)o=B.e
o=J.A(t.R.a(o))
while(o.i()){n=o.gl()
m=J.V(n)
if(A.l_(A.m(m.j(n,"term")),a6))p.push(A.m(m.j(n,"term")))}l=A.ad(p,0,A.aT(6,"count",t.S),a3).b5(0)
if(l.length===0){q=null
s=1
break}p=A.w(l)
k="("+new A.J(l,p.h("a(1)").a(new A.h5()),p.h("J<1,a>")).v(0," OR ")+") AND _exists_:openfda.application_number"
p=J.V(a7)
j=p.gB(a7)?"":" AND ("+p.a6(a7,new A.h6(),a3).v(0," OR ")+")"
i=A.l0(a8)
if(i==null)h=""
else{p=A.f([],a2)
for(o=["active_ingredient","dosage_forms_and_strengths","package_label_principal_display_panel","how_supplied"],m=o.length,g=0;g<m;++g){f=o[g]
e=A.jF([i,A.l(i," ","")],a3)
a8.toString
if(a8>=1000)e.m(0,A.ja(A.p(a8/1000)+" g",".0 "," ",0))
d=e.$ti
c=new A.az(e,e.r,d.h("az<1>"))
c.c=e.e
e=f+':"'
d=d.c
while(c.i()){b=c.d
p.push(e+(b==null?d.a(b):b)+'"')}}h=" AND ("+B.b.v(p," OR ")+")"}a=a6.length===1?A.kZ(a5):null
a2=A.f([],a2)
if(a!=null)a2.push(' AND openfda.substance_name:"'+a+'"')
p=A.c(u.A,!0,!1,!1)
if(p.b.test(a5.toLowerCase()))a2.push(' AND (openfda.generic_name:"extended" OR openfda.brand_name:"extended" OR dosage_forms_and_strengths:"extended")')
a0=B.b.ae(a2)
a2=a0+h+j,p=a0+j,o=h+j,o=A.jF([a2+u.g,a2,p+u.g,p,o+u.g,o,j+u.g,j,u.g,""],a3),o=A.fC(o,o.r,o.$ti.c),p=o.$ti.c
case 4:if(!o.i()){s=5
break}a2=o.d
s=6
return A.ak(A.bT(A.H(["search",k+(a2==null?p.a(a2):a2),"sort","effective_time:desc","limit","1"],a3,a3)),$async$cZ)
case 6:a1=b0
if(a1!=null){q=t.P.a(J.be(a1.j(0,"results"),0))
s=1
break}s=4
break
case 5:q=null
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$cZ,r)},
ea(a2){var s=0,r=A.b9(t.P),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$ea=A.ba(function(a3,a4){if(a3===1)return A.b6(a4,r)
for(;;)switch(s){case 0:a=t.N
a0=t.B
a1=A.a1(a,a0)
for(p=A.j4(a2),p=new A.aJ(p,A.k(p).h("aJ<1,2>")).gt(0);p.i();){o=p.d
n=o.a
m=o.b
if(n==="sulfamethoxazole trimethoprim")a1.E(0,A.H(["sulfamethoxazole",null,"trimethoprim",null],a,a0))
else if(B.a.D(n,"amoxicillin clavulan"))a1.E(0,A.H(["amoxicillin",null,"clavulan",null],a,a0))
else{o=$.jg()
o=A.l(n,o," ")
l=A.c("\\s+",!0,!1,!1)
a1.u(0,B.a.H(A.l(o,l," ")),m)}}a1.cY(0,"")
a0=a1.$ti
p=a0.h("S<1>")
k=A.F(new A.S(a1,p),p.h("d.E"))
j=A.hT(a2)
p=t.s
o=A.f([],p)
for(l=k.length,i=0;i<k.length;k.length===l||(0,A.C)(k),++i){h=k[i]
g=B.C.j(0,h)
o.push(g==null?h:g)}l=o.length
if(l===0){q=A.H(["labels",[],"missing",A.f([a2],p),"apart",!1],a,t.z)
s=1
break}f=l===1?new A.bn(a1,a0.h("bn<2>")).gW(0):null
s=3
return A.ak(A.cZ(a2,o,j,f),$async$ea)
case 3:e=a4
if(e!=null){q=A.H(["labels",A.f([A.l1(a2,e,B.b.v(o," + "),j,f)],t.X),"missing",[],"apart",!1],a,t.z)
s=1
break}if(o.length===1){q=A.H(["labels",[],"missing",k,"apart",!1],a,t.z)
s=1
break}d=A.f([],t.X)
c=A.f([],p)
h=0
case 4:a0=o.length
if(!(h<a0&&h<6)){s=5
break}if(!(h<a0)){q=A.e(o,h)
s=1
break}a0=A.f([o[h]],p)
if(!(h<k.length)){q=A.e(k,h)
s=1
break}s=6
return A.ak(A.cZ(a2,a0,j,a1.j(0,k[h])),$async$ea)
case 6:b=a4
a0=k.length
if(b==null){if(!(h<a0)){q=A.e(k,h)
s=1
break}B.b.m(c,k[h])}else{if(!(h<o.length)){q=A.e(o,h)
s=1
break}l=o[h]
if(!(h<a0)){q=A.e(k,h)
s=1
break}B.b.m(d,A.l1(a2,b,l,j,a1.j(0,k[h])))}++h
s=4
break
case 5:B.b.E(c,A.ad(k,6,null,A.w(k).c))
q=A.H(["labels",d,"missing",c,"apart",!0],a,t.z)
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$ea,r)},
l1(c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6="generic_name",b7="brand_name",b8=u.A,b9="extended",c0=t.h.a(c2.j(0,"openfda"))
if(c0==null)c0=B.D
s=new A.i3(c0)
r=t.g
q=r.a(c0.j(0,"route"))
if(q==null)q=B.e
p=t.N
o=J.d3(q,p)
q=c2.j(0,"effective_time")
n=A.p(q==null?"":q)
m=A.l0(c5)
q=A.f([],t.s)
for(l=["active_ingredient","dosage_forms_and_strengths","package_label_principal_display_panel","how_supplied"],k=l.length,j=t.j,i=0;i<k;++i){h=c2.j(0,l[i])
if(j.b(h))q.push(J.eh(h," "))}q=B.b.v(q," ")
l=A.c("\\s+",!0,!1,!1)
q=A.l(q,l,"")
g=A.l(q,",","").toLowerCase()
q=m!=null
if(q){c5.toString
l=c5>=1000&&B.a.q(g,B.a.af(A.p(c5/1000)+"g",".0g","g"))}else l=!1
if(l)c5=null
l=A.p(s.$1(b6))
k=A.p(s.$1(b7))
f=r.a(c0.j(0,"substance_name"))
e=(l+" "+k+" "+J.eh(f==null?B.e:f," ")).toLowerCase()
d=B.a.q(c3," + ")?null:A.kZ(c1)
l=A.c(b8,!0,!1,!1)
c=l.b.test(c1.toLowerCase())
if(!B.a.q(e,b9)){l=A.c(b8,!0,!1,!1)
b=l.b.test(e.toLowerCase())}else b=!0
l=d!=null&&!B.a.q(e,d)?d:""
if(c)k=b||B.a.q(g,b9)?"":"slow"
else k=b?"plain":""
f=!1
if(q)if(c5!=null){q=A.c("(?<![\\d.])"+A.bA(A.l(m," ","")),!0,!1,!1)
q=!q.b.test(g)}else q=f
else q=f
q=q?m:""
f=s.$1(b7)
a=A.c("child|infant|pediatric|junior|\\bkids?\\b",!1,!1,!1)
a0=A.m(s.$1(b7))
a=a.b.test(a0)
a0=s.$1(b6)
a1=s.$1("manufacturer_name")
a2=o.v(o,", ")
a3=J.V(c4)
a3=a3.gK(c4)&&!o.gB(o)&&!o.F(o,a3.ga5(c4))
a4=n.length===8?B.a.T(n,6)+"-"+B.a.p(n,4,6)+"-"+B.a.p(n,0,4):""
a5=A.p(c2.j(0,"set_id"))
a6=A.f([],t.J)
for(a7=t.X,a8=t.K,i=0;i<12;++i){a9=B.aL[i]
b0=A.f([],a7)
for(b1=J.A(a9.b);b1.i();){b2=b1.gl()
b3=c2.j(0,b2)
if(j.b(b3)){b4=J.eh(b3," ")
b5=r.a(c2.j(0,b2+"_table"))
B.b.E(b0,A.oy(b4,b2,J.d3(b5==null?B.e:b5,p)))}}b1=b0.length
if(b1!==0)a6.push(A.H(["title",a9.a,"blocks",b0],p,a8))}return A.H(["asked",c3,"otherSalt",l,"otherRelease",k,"otherStrength",q,"brand",f,"children",a,"generic",a0,"maker",a1,"route",a2.toLowerCase(),"otherRoute",a3,"date",a4,"url","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid="+a5,"sections",a6],p,t.z)},
iX(a){var s,r=A.c("<[^>]*>",!0,!1,!1)
r=A.l(a,r," ")
r=A.l(r,"&lt;","<")
r=A.l(r,"&gt;",">")
s=A.c("&(nbsp|#160);",!0,!1,!1)
r=A.l(r,s," ")
r=A.l(r,"&amp;","&")
s=A.c("\\s+",!0,!1,!1)
return B.a.H(A.l(r,s," "))},
iW(a){var s,r
A.m(a)
s=A.c("\\[\\s*see[^\\]]*\\]",!1,!1,!1)
s=A.l(a,s,"")
r=A.c("\\(\\s*see[^()]*(\\([^()]*\\)[^()]*)*\\)",!1,!1,!1)
s=A.l(s,r,"")
r=A.c("[(\\[]\\s*\\d{1,2}(\\.\\d+)?(\\s*(,|and|-)\\s*\\d{1,2}(\\.\\d+)?)*\\s*[)\\]](?!\\s*(mg|mcg|%|days))",!0,!1,!1)
s=A.af(A.l(s,r,""),A.c("\\s+([.,;:)])",!0,!1,!1),t.A.a(t.L.a(new A.h8())),null)
r=A.c("\\s+",!0,!1,!1)
return B.a.H(A.l(s,r," "))},
oy(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=A.c("\\s+",!0,!1,!1)
c1=B.a.H(A.l(c1,c0," "))
s=A.f([],t.gL)
for(c0=c3.$ti,r=new A.Z(c3,c3.gk(0),c0.h("Z<v.E>")),q=t.N,p=t.E,o=t.s,n=t.Q,m=t.U,l=m.h("d.E"),k=t.ah,j=t.ce,i=j.h("d.E"),h=t.F,c0=c0.h("v.E");r.i();){g=r.d
if(g==null)g=c0.a(g)
f=A.f([],p)
for(e=A.c("<tr[\\s>].*?</tr>",!0,!0,!1).Y(0,g),e=new A.aP(e.a,e.b,e.c);e.i();){d=e.d
if(d==null)d=h.a(d)
c=A.f([],o)
b=A.c("<t[dh](?:\\s[^>]*)?(?:/>|>(.*?)</t[dh]>)",!0,!0,!1)
a=d.b
if(0>=a.length)return A.e(a,0)
a=a[0]
a.toString
a=b.Y(0,a)
a=new A.aP(a.a,a.b,a.c)
while(a.i()){a0=a.d
b=(a0==null?h.a(a0):a0).b
if(1>=b.length)return A.e(b,1)
b=b[1]
c.push(A.iX(b==null?"":b))}f.push(c)}a1=A.F(new A.z(f,k.a(new A.id()),j),i)
if(a1.length===0)continue
a2=A.F(new A.z(A.f(A.iX(g).split(" "),o),n.a(new A.ie()),m),l)
a3=new A.ip()
a4=A.c(a3.$1(a2),!0,!1,!1).O(c1)
if(a4==null)if(a2.length<16)a4=b9
else{f=A.w(a2)
e=f.c
f=f.h("a7<1>")
c=new A.a7(a2,0,6,f)
c.a0(a2,0,6,e)
c=A.p(a3.$1(c))
g=A.iX(g)
b=a2.length-5
f=new A.a7(a2,b,b9,f)
f.a0(a2,b,b9,e)
f=A.c(c+".{0,"+(g.length+60)+"}?"+A.p(a3.$1(f)),!0,!1,!1).O(c1)
a4=f}g=a4==null
if(!g){f=a4.b
e=f.index
f=f[0].length
c=s.length
a5=A.bI(e,e+f,c1.length)
c1=c1.substring(0,e)+(" \x03"+c+"\x03 ")+c1.substring(a5)}f=A.f([],p)
for(e=a1.length,a6=0;a6<a1.length;a1.length===e||(0,A.C)(a1),++a6){c=J.d6(a1[a6],A.o4(),q)
c=A.F(c,c.$ti.h("y.E"))
f.push(c)}B.b.m(s,f)
if(g)c1=c1+" \x03"+(s.length-1)+"\x03"}c0=A.c("To report SUSPECTED ADVERSE.*?(medwatch\\b\\.?|1088\\b\\.?)",!1,!1,!1)
c0=A.l(c1,c0,"")
r=A.c("See full prescribing information for complete boxed warning\\.?",!1,!1,!1)
c1=A.l(c0,r,"")
if(c2!=="stop_use"&&c2!=="do_not_use"&&!B.a.D(c2,"ask_")&&c2!=="when_using")c1=B.a.af(c1,A.c("^\\d{0,2}(?:\\.\\d+)?\\s*(?:"+B.a.af(A.l(c2,"_","[\\s_]+"),"contraindications","contraindications?")+"|(?:boxed )?warnings?(?: and precautions)?|uses?|directions|purposes?)\\b\\s*:?\\s*(?:Risk Summary\\s)?",!1,!1,!1),"")
c0=t.X
a7=A.f([],c0)
a8=new A.a_("")
a9=new A.ic()
b0=new A.ii(a9,new A.ij(a9,a8,A.cc(q)),a8,a7)
r=A.c("(?:^|\\s)\\d{1,2}\\.\\d{1,2}\\s+(?=[A-Z])",!0,!1,!1).Y(0,c1)
p=t.dL
n=A.k(r)
r=A.F(A.eA(r,n.h("+(b,b)(d.E)").a(new A.ig()),n.h("d.E"),p),p)
n=c1.length
r.push(new A.i(n,n))
for(r=A.c6(r,0,p),p=J.A(r.a),n=r.b,r=new A.a5(p,n,A.k(r).h("a5<1>")),m=t.z,l=t.ec,b1=0;r.i();b1=b3){k=r.c
k=k>=0?new A.i(n+k,p.gl()):A.a4(A.N())
b2=k.b
b3=b2.b
b4=B.a.p(c1,b1,b2.a)
if(k.a>0){b5=A.f(b4.split(" "),o)
a3=0
for(;;){k=!1
if(a3<b5.length)if(a3<14){k=A.c("^([(\\[]?[A-Z0-9].*|and|or|of|in|with|for|the|to|on|by|from|&|\u2013|-)$",!0,!1,!1)
if(!(a3<b5.length))return A.e(b5,a3)
j=b5[a3]
k=k.b.test(j)}if(!k)break;++a3}b6=a3-1
for(;;){k=b6>0
if(k){j=A.c("^[(\\[]?[A-Z]",!0,!1,!1)
if(!(b6<b5.length))return A.e(b5,b6)
i=b5[b6]
j=!j.b.test(i)}else j=!1
if(!j)break;--b6}j=!1
if(k)if(b6<12){k=new A.a7(b5,0,b6,l)
k.a0(b5,0,b6,q)
k=!k.F(0,new A.ih())}else k=j
else k=j
if(k){k=new A.a7(b5,0,b6,l)
k.a0(b5,0,b6,q)
B.b.m(a7,A.H(["h",A.iW(k.v(0," "))],q,m))
k=new A.a7(b5,b6,b9,l)
k.a0(b5,b6,b9,q)
b4=k.v(0," ")}}for(k=A.c6(A.f(b4.split("\x03"),o),0,q),j=J.A(k.a),i=k.b,k=new A.a5(j,i,A.k(k).h("a5<1>"));k.i();){h=k.c
h=h>=0?new A.i(i+h,j.gl()):A.a4(A.N())
b7=h.b
if((h.a&1)===1){h=A.eb(b7)
if(!(h>=0&&h<s.length))return A.e(s,h)
B.b.m(a7,A.H(["table",s[h]],q,m))}else b0.$1(b7)}}c0=A.f([],c0)
for(r=A.c6(a7,0,t.P),q=J.A(r.a),p=r.b,r=new A.a5(q,p,A.k(r).h("a5<1>"));r.i();){o=r.c
o=o>=0?new A.i(p+o,q.gl()):A.a4(A.N())
b8=o.b
if(b8.U("h")){o=o.a+1
n=a7.length
if(o<n){if(!(o>=0))return A.e(a7,o)
o=!a7[o].U("h")}else o=!1}else o=!0
if(o)c0.push(b8)}return c0},
h9:function h9(){},
hw:function hw(){},
hV:function hV(a){this.a=a},
hU:function hU(){},
hW:function hW(){},
h4:function h4(){},
h5:function h5(){},
h6:function h6(){},
i3:function i3(a){this.a=a},
h8:function h8(){},
id:function id(){},
ib:function ib(){},
ie:function ie(){},
ip:function ip(){},
ic:function ic(){},
ij:function ij(a,b,c){this.a=a
this.b=b
this.c=c},
ik:function ik(){},
il:function il(){},
im:function im(a){this.a=a},
io:function io(){},
ii:function ii(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ig:function ig(){},
ih:function ih(){},
iG(a,b,c){return new A.eB(b,c,a)},
eB:function eB(a,b,c){this.a=a
this.b=b
this.d=c},
ec(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.t,d=A.f([],e),c=A.f([],e)
for(s=b.length,r=0;r<=s;++r)c.push(r)
for(q=a.length,p=c,o=1;o<=q;++o,d=p,p=n){n=A.f([o],e)
for(c=o>1,m=o-1,l=o-2,r=1;r<=s;++r){k=p.length
if(!(r<k))return A.e(p,r)
j=p[r]
i=r-1
if(!(i<n.length))return A.e(n,i)
h=n[i]
if(!(i<k))return A.e(p,i)
k=p[i]
g=a[m]===b[i]?0:1
f=B.b.cX(A.f([j+1,h+1,k+g],e),new A.hv())
k=!1
if(c)if(r>1){j=r-2
if(a[m]===b[j]){if(!(l>=0))return A.e(a,l)
if(a[l]===b[i]){if(!(j<d.length))return A.e(d,j)
k=d[j]+1<f}}}if(k){k=r-2
if(!(k>=0&&k<d.length))return A.e(d,k)
f=d[k]+1}B.b.m(n,f)}}return B.b.gb4(p)},
ob(a){var s,r,q,p,o,n,m=A.cc(t.N)
for(s=J.A(a);s.i();)for(r=A.j4(s.gl()),r=new A.aK(r,r.r,r.e,A.k(r).h("aK<1>"));r.i();)for(q=B.a.J(r.d,A.c("[^a-z]+",!0,!1,!1)),p=q.length,o=0;o<q.length;q.length===p||(0,A.C)(q),++o){n=q[o]
if(n.length>3)m.m(0,n)}return m},
e8(a){return A.af(a,A.c("(\\d)(mg|mcg|ml|gm|g|iu)\\b",!0,!1,!1),t.A.a(t.L.a(new A.hj())),null)},
jG(a){var s=t.N,r=t.I
r=new A.eG(a,A.a1(s,r),A.a1(s,r),A.f([],t.f7),A.f([],t.t))
r.c1(a)
return r},
hv:function hv(){},
hj:function hj(){},
eG:function eG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.f=e},
eK:function eK(){},
eL:function eL(){},
eH:function eH(a){this.a=a},
eI:function eI(a,b,c){this.a=a
this.b=b
this.c=c},
eJ:function eJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eM:function eM(){},
eN:function eN(){},
eO:function eO(){},
eQ:function eQ(a,b){this.a=a
this.b=b},
eP:function eP(a,b){this.a=a
this.b=b},
op(a){var s,r
A.m(a)
s=$.jg()
s=A.l(a,s," ")
r=A.c("\\s+",!0,!1,!1)
return B.a.H(A.l(s,r," "))},
is(a2){var s=0,r=A.b9(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$is=A.ba(function(a3,a4){if(a3===1)return A.b6(a4,r)
for(;;)switch(s){case 0:if(0>=a2.length){q=A.e(a2,0)
s=1
break}p=t.N
o=t.z
s=3
return A.ak(A.d1(A.mV("https","en.wikipedia.org","/w/api.php",A.H(["action","query","format","json","formatversion","2","redirects","1","titles",a2[0].toUpperCase()+B.a.T(a2,1),"prop","extracts","explaintext","1","origin","*"],p,o))),$async$is)
case 3:n=a4
m=n.a
l=n.b
if(m!==200)throw A.h("Wikipedia said "+m)
k=J.be(B.k.aY(l,null),"query")
k=k==null?null:J.be(k,"pages")
t.g.a(k)
k=k==null?null:A.iA(k,o)
t.h.a(k)
j=k==null
i=A.cX(j?null:k.j(0,"extract"))
if(i==null)i=""
h=A.cX(j?null:k.j(0,"title"))
if(h==null)h=""
g=B.a.H(B.b.gI(B.a.J(i,A.c("\\n=",!0,!1,!1))))
k=A.c("medic|drug|antibiotic|treat|vitamin|supplement|vaccine|hormone|enzyme|relaxant|inhibitor|agonist|antagonist|pharma",!1,!1,!1)
if(!k.b.test(g)){q=null
s=1
break}f=new A.iu(i)
e=new A.it()
k=A.fP(2,A.l(h," ","_"),B.m,!1)
j=e.$1(g)
d=t.K
j=A.f([A.H(["title","In short","blocks",A.ad(j,0,A.aT(3,"count",t.S),A.w(j).c).b5(0)],p,d)],t.J)
for(c=B.dE.ga3(),b=c.$ti,c=new A.aA(c.a(),b.h("aA<1>")),b=b.c;c.i();){a=c.b
if(a==null)a=b.a(a)
a0=a.a
a1=f.$1(a.b)
if(a1!=null)j.push(A.H(["title",a0,"blocks",e.$1(a1)],p,d))}q=A.H(["title",h,"url","https://en.wikipedia.org/wiki/"+k,"sections",j],p,o)
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$is,r)},
iu:function iu(a){this.a=a},
it:function it(){},
iL(a,b,c,d){return new A.br(a,b,c,d,A.k1(a))},
ks(a){var s,r,q,p,o=A.a1(t.N,t.ej)
for(s=$.lp(),r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q){p=s[q]
J.eg(o.bN(a.$1(p.e),new A.fY()),p)}return o},
k1(a){var s=A.f([],t.s)
s=new A.b2(A.bW(a),s,A.a1(t.N,t.q))
s.c2(a)
return s},
n9(a,b,c){var s,r,q,p=b.e,o=A.f([],t.s),n=b.d
if(n.length!==0)o.push(n)
if(!c)o.push("The name or the notification does not say which salt of the mineral it is.")
n=p.gbJ()
if(n&&!a.gbJ())o.push("The notification is for a kit of separate tablets.")
s=b.a
if(B.a.D(s,"S(+)")){r=a.a
r=!B.a.q(r,"s(+)")&&!B.a.q(r,"s-etodolac")}else r=!1
if(r)o.push("The notification is for S(+)-etodolac, and the name does not say which etodolac this is.")
if(!n){n=p.gR()
n=n.length!==0&&n!==a.gR()&&!B.a.q(s,"(as ")}else n=!1
if(n){if(a.gR().length!==0)return null
B.b.m(o,"The notification is only for this form: "+p.gR()+".")}if(p.gah()&&!a.gah()){if(a.gR().length!==0&&a.c.a!==0)return null
B.b.m(o,"The notification is only for a slow-release product.")}q=p.c
if(q.a!==0){n=A.k(q)
if(new A.S(q,n.h("S<1>")).F(0,new A.fZ(a)))B.b.m(o,"The notification is only for certain strengths, and the name does not give them all.")
else{s=t.S
if(!A.lZ(new A.bn(q,n.h("bn<2>")).cL(0,1,new A.h_(),s),s).F(0,new A.h0(q,a)))return null}}return o.length===0?B.dX:new A.i(B.f,B.b.v(o," "))},
iY(a){if($.iZ.a>2000)$.iZ.aV(0)
return $.iZ.bN(a,new A.ha(a))},
j4(a){var s,r,q,p,o,n,m=A.c("(?<=\\d),(?=\\d{3}\\b)",!0,!1,!1),l=A.iY(A.l(a,m,""))
m=A.a1(t.N,t.B)
for(s=l.b,r=s.length,q=l.c,p=0;p<s.length;s.length===r||(0,A.C)(s),++p){o=s[p]
n=q.j(0,o)
if((n==null?null:J.ah(n))===1){n=q.j(0,o)
n.toString
n=J.bY(n)}else n=null
m.u(0,o,n)}return m},
j9(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="G.S.R. 82(E)",a5="2011-02-10",a6="nimesulide",a7="prochlorperazine",a8="2018-09-07",a9="pioglitazone",b0="metformin",b1={},b2=B.a.H(b3.b)
if(b2.length===0)return B.bP
s=b1.a=A.iY(b2)
r=s.gR().length===0&&b3.d==="capsule"?b1.a=A.iY(b2+" capsule"):s
q=r.b.length>1
p=A.f([],t.bI)
o=new A.hL(p)
n=new A.hQ(b1)
m=new A.hR(b1)
if(q){l=$.lm().j(0,r.gbI())
r=l==null
k=r?$.ln().j(0,b1.a.gbK()):l
k=J.A(k==null?B.bQ:k)
j=!r
i=t.N
while(k.i()){h=k.gl()
if(r){g=A.F(b1.a.b,i)
B.b.E(g,h.e.b)
g=!B.b.F(g,new A.hO())}else g=!1
if(g)continue
f=A.n9(b1.a,h,j)
if(f!=null){e=f.a
d=f.b
o.$5(e,h.a,d,h.b,h.c)}}}for(c=0;c<18;++c){r=B.ax[c]
b=r.a
if(m.$1(b))o.$5(B.h,A.p(J.bX(b))+" and its formulations","This medicine is prohibited for human use.",r.b,r.c)}if(n.$1("phenylpropanolamine"))o.$5(B.f,"Phenylpropanolamine and its formulations","Prohibited for human use, but stayed by the Madras High Court in CDSCO's list of November 2021.",a4,a5)
if(n.$1("gatifloxacin")&&!B.b.q(B.bS,b1.a.gR())){a=B.b.q(B.dA,b1.a.gR())
r=a?B.h:B.f
o.$5(r,"Gatifloxacin formulation for systemic use by any route, including oral and injectable",a?"It is prohibited by mouth and by injection.":"It is prohibited by mouth and by injection, not as eye drops. The name does not say which this is.","G.S.R. 218(E)","2011-03-16")}for(c=0;c<3;++c){r=B.cu[c]
a0=r.a
if(n.$1(a0)&&b1.a.gR()==="liquid")o.$5(B.h,a0+" liquid oral preparations","Liquid preparations by mouth are prohibited.",r.b,r.c)}if(m.$1(B.bF))o.$5(B.l,"Dextropropoxyphene","For cancer pain only, and not more than 300 mg a day.","G.S.R. 367(E)","2017-04-13")
if(m.$1(B.bi))if(q)o.$5(B.h,"Analgin with any other drug","A fixed-dose combination of analgin with any other drug is prohibited.","G.S.R. 405(E)","1996-06-03")
else o.$5(B.l,"Analgin","Allowed again in 2014 under conditions that are not recorded here.","G.S.R. 86(E)","2014-02-13")
if(m.$1(B.c_)&&n.$1("melitracen")&&b1.a.b.length===2)o.$5(B.f,"Flupentixol + Melitracen","Prohibited in 2013. Later orders on it are not recorded here.","G.S.R. 377(E)","2013-06-18")
if(n.$1("letrozole"))o.$5(B.f,"Letrozole for induction of ovulation in anovulatory infertility","Prohibited for this use in CDSCO's list of November 2021. Other uses are not affected.","G.S.R. 752(E)","2011-10-12")
if(n.$1("buclizine"))o.$5(B.l,"Buclizine","Not to be used as an appetite stimulant.","S.O. 6161(E)","2018-12-13")
if(n.$1(a6)){o.$5(B.l,"Nimesulide formulations for human use in children","Nimesulide is prohibited in children below 12 years.",a4,a5)
r=b1.a.c.j(0,a6)
a1=r==null?null:A.iA(r,t.i)
r=!1
if(b1.a.gbL())if(!b1.a.gah())r=a1==null||a1>100
if(r){r=a1==null
if(!r){k=b1.a
j=A.c("\\b(immediate)\\b",!0,!1,!1)
a=j.b.test(k.a)||b1.a.gR()==="dispersible"||b1.a.gR()==="liquid"}else a=!1
k=a?B.h:B.f
if(a)r=""
else r=r?" The name does not give the strength.":" The name does not say whether this is slow release."
o.$5(k,"All oral formulations containing Nimesulide above 100 mg in immediate release dosage form","Products by mouth above 100 mg in immediate release form are prohibited."+r,"S.O. 6091(E)","2025-12-29")}}r=!1
if(n.$1("chlorpheniramine"))if(n.$1("phenylephrine"))r=!0
if(r)o.$5(B.l,"All formulations of fixed dose combinations containing Chlorpheniramine Maleate and Phenylephrine Hydrochloride","It shall not be used in children below four years of age.","S.O. 4595(E)","2026-08-18")
a1=new A.hS(b1)
a2=new A.hM(b1,n,null,o)
r=t.s
k=A.f(["paracetamol",a7],r)
j=t.u
a2.$6$adults$fits(k,"Only as paracetamol 500 or 650 mg with prochlorperazine 5 mg, for acute migraine with nausea or vomiting, in adults.","S.O. 4710(E)",a8,!0,a1.$2("paracetamol",A.f([500,650],j))&&a1.$2(a7,A.f([5],j)))
k=A.f(["glimepiride","pioglitazone","metformin"],r)
a2.$5$fits(k,"Only as glimepiride 1 or 2 mg, pioglitazone 15 mg and metformin 500 mg tablets, for type 2 diabetes when diet, exercise and treatment with one or two medicines are not enough.","S.O. 4711(E)",a8,a1.$2("glimepiride",A.f([1,2],j))&&a1.$2(a9,A.f([15],j))&&a1.$2(b0,A.f([500],j)))
k=A.f(["glibenclamide","metformin","pioglitazone"],r)
a2.$5$fits(k,"Only as glibenclamide 5 mg, slow-release metformin 500 mg and pioglitazone 15 mg, for type 2 diabetes when diet, exercise and treatment with one or two medicines are not enough.","S.O. 4712(E)",a8,a1.$2("glibenclamide",A.f([5],j))&&a1.$2(a9,A.f([15],j))&&a1.$2(b0,A.f([500],j))&&b1.a.gah())
for(c=0;c<2;++c){k=B.aM[c]
a3=k.a
i=A.f(["naproxen",a3],r)
h=a1.$2("naproxen",k.b)&&a1.$2(a3,B.a1)
a2.$6$adults$fits(i,"Only with enteric-coated naproxen, for arthritis in adults at risk of a stomach ulcer from painkillers.",k.c,"2024-08-12",!0,h)}if(b1.a.b.length===2&&a1.$2("amoxicillin",A.f([250],j))&&a1.$2("clavulan",A.f([62.5],j))&&b1.a.gR()!=="liquid")o.$5(B.f,"Amoxicillin 250 mg + Potassium Clavulanate Diluted 62.5 mg","This strength is allowed as a suspension only.","S.O. 4709(E)",a8)
if(q&&b1.a.gbL()&&B.b.F(b1.a.b,$.ly().gbE()))o.$5(B.f,"Fixed dose combinations of Corticosteroids with any other drug for internal use","Such combinations are prohibited, apart from inhalers and one combination of deflazacort with tamsulosin.","G.S.R. 255(E)","2021-04-07")
B.b.aj(p,new A.hP())
return p},
b0:function b0(a,b){this.a=a
this.b=b},
aw:function aw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
br:function br(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fY:function fY(){},
fV:function fV(){},
fX:function fX(){},
b2:function b2(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.x=_.w=_.r=_.f=_.e=_.d=$},
fD:function fD(a){this.a=a},
fE:function fE(){},
fZ:function fZ(a){this.a=a},
h_:function h_(){},
h0:function h0(a,b){this.a=a
this.b=b},
h1:function h1(a,b){this.a=a
this.b=b},
ha:function ha(a){this.a=a},
hL:function hL(a){this.a=a},
hQ:function hQ(a){this.a=a},
hR:function hR(a){this.a=a},
hO:function hO(){},
hS:function hS(a){this.a=a},
hM:function hM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hN:function hN(){},
hP:function hP(){},
bW(a){return A.af(a.toLowerCase(),$.lx(),t.A.a(t.L.a(new A.hI())),null)},
j2(a){var s,r,q=a.toLowerCase(),p=A.c("\\btab",!0,!1,!1),o=p.b.test(q)
p=A.c("\\bcap(s\\b|su|ul|\\b)",!0,!1,!1)
s=p.b.test(q)
p=A.c("vaginal|\\bkit\\b|combikit|inhal|rotacap|cutaneous",!0,!1,!1)
if(!p.b.test(q))p=o&&s
else p=!0
if(p)return"other"
if(o)return"tablet"
if(s)return"capsule"
r=A.c("injection|syrup|suspension|cream|ointment|\\bgel\\b|drop|powder|solution|lotion|respul|spray|sachet|granules|liquid|soap|shampoo|infusion|vaccine|insulin|tonic|strip|lozenge|wash|w/w|w/v|suppositor|pessary|patch|film|foam|emulsion|paste|implant|elixir|lyophilisate|chewing gum|stick|\\boil\\b|\\bring\\b|delivery system|nebuli|bathing",!0,!1,!1)
return r.b.test(q)?"other":"tablet"},
hI:function hI(){},
kA(a,b){return J.iy(a,new A.h7(b))},
m7(a){var s,r,q,p,o,n,m=B.a.J(A.bW(a),A.c("\\s+",!0,!1,!1)),l=A.w(m),k=l.h("z<1>"),j=A.F(new A.z(m,l.h("o(1)").a(new A.eC()),k),k.h("d.E"))
for(m=B.p.ga3(),l=m.$ti,m=new A.aA(m.a(),l.h("aA<1>")),l=l.c;m.i();){k=m.b
if(k==null)k=l.a(k)
s=k.a
r=k.b
for(k=j.length,q=0;q<j.length;j.length===k||(0,A.C)(j),++q){p=j[q]
if(!A.kA(s,p))continue
o=new A.eE()
A.c("\\b("+J.d6(r,new A.eD(),t.N).v(0,"|")+")",!0,!1,!1)
m=A.f([],t.s)
for(l=j.length,q=0;q<j.length;j.length===l||(0,A.C)(j),++q){n=j[q]
if(!o.$1(n))m.push(n)}return new A.dv(p)}}return new A.dv(null)},
h7:function h7(a){this.a=a},
dv:function dv(a){this.b=a},
eC:function eC(){},
eE:function eE(){},
eF:function eF(a){this.a=a},
eD:function eD(){},
jc(a){var s,r,q,p=" ",o=null,n=" can t sleep ",m="burning urine",l=A.e8(a.toLowerCase()),k=A.c("[\u2019'`]",!0,!1,!1)
l=A.l(l,k,p)
k=A.c("\\ballerg(ic|y|ies) (to|with|from|against)\\b[^.,;?!]*?(?=\\b(but|has|have|having|with|now|needs?|who|and (has|is|needs?))\\b|[.,;?!]|\\s*$)",!0,!1,!1)
s=t.L
r=t.A
q=A.af(A.af(A.l(" "+l+" ",k,p),A.c("\\b(bp|blood pressure)\\W+(?:(?:is|was|of|reading|now|today|at|came|come|has|down|up|to|dropped|fell)\\W+)*(\\d{2,3})(?:\\s*(?:/|by|over)\\s*\\d{2,3})?\\b",!0,!1,!1),r.a(s.a(new A.i4())),o),A.c("\\b(?:blood )?(?:sugar|glucose)\\W+(?:(?:is|was|of|level|reading|now|today|at|came|come|has|down|up|to|dropped|fell)\\W+)*(\\d{2,3})\\b(?!\\.)",!0,!1,!1),r.a(s.a(new A.i5())),o)
k=A.c("\\b((can|could) ?(no)?t|cant|not|unable to|difficulty( in)?|trouble( in)?|hardly|no)( (able|being able) to)?( get(ting)?)?( (any|proper|good))?( fall(ing)?)? (a)?sleep(ing)?\\b",!0,!1,!1)
q=A.l(q,k,n)
l=A.c("\\b(does|do|did|is|am|are|has|have) ?n[o ]?t (sleep(ing)?|slept)\\b",!0,!1,!1)
q=A.l(q,l,n)
l=A.c("\\b(without|denies|denied|no (history|complaints?|signs?) of|no|(does|do|did) ?n[o ]?t have|(has|have|is|had) ?n[o ]?t (had|having|got)|not having|never had)\\b(?! (relief|improvement|better|longer|sleep))[^.,;?!]*?(?=\\b(but|however|although|only|just|with|since|for|has|have|and (has|have|is|with|also|now))\\b|[.,;?!]|\\s*$)",!0,!1,!1)
q=A.l(q,l,p)
l=A.c("[^a-z0-9.]+",!0,!1,!1)
l=A.l(q,l,p)
k=A.c("\\.(?!\\d)",!0,!1,!1)
l=A.l(l,k,p)
k=A.c(" +",!0,!1,!1)
q=A.af(A.af(A.af(A.af(A.af(A.l(l,k,p),A.c("\\b((?:blood )?sugar|(?:blood )?glucose|bp|blood pressure|pressure|thyroid|cholesterol|h(?:a?e)?moglobin|iron|uric acid)(?: levels?)?(?: (?:is|was|are|has|been|be|going|goes|gets|getting|became|becomes|becoming|dropped|drops|dropping|falls|falling|fell|stays|remains|running|come|came|coming|gone|went|too|(very|too|so|quite|always|often|still|bit|little|a|really|extremely|suddenly)))* (low|down|less|high|up|raised|elevated|increased)\\b",!0,!1,!1),r.a(s.a(new A.i6())),o),A.c("\\b(?:blood )?(sugar|glucose|pressure|bp) (?:has |is |was |suddenly )*(drop(?:s|ped|ping)?|fall(?:s|ing)?|fell|crash(?:ed|es)?)\\b",!0,!1,!1),r.a(s.a(new A.i7())),o),A.c("\\b(low|high|raised|elevated|increased) (levels? of |level )?(blood )?(sugar|glucose)( levels?)?\\b",!0,!1,!1),r.a(s.a(new A.i8())),o),A.c("\\b(pain|pains|ache|aches|cramps?|swelling|infection|spasms?) (?:in|of|on|at|around|inside|near)(?: (?:the|my|his|her|their|both|one|a|left|right|lower|upper))* (head|stomach|tummy|belly|abdomen|chest|throat|back|neck|knees?|joints?|hips?|legs?|foot|feet|arms?|hands?|fingers?|wrists?|elbows?|ankles?|shoulders?|tooth|teeth|muscles?|ears?|eyes?|skin|urine|lungs?|kidneys?|nerves?|periods?)\\b",!0,!1,!1),r.a(s.a(new A.i9())),o),A.c("\\b(head|stomach|tummy|belly|abdomen|chest|throat|back|neck|knees?|joints?|legs?|tooth|teeth|muscles?|ears?|shoulders?)(?: (?:is|are|was|has|been|(very|too|so|quite|always|often|still|bit|little|a|really|extremely|suddenly)))* (?:hurt(?:s|ing)?|pain(?:s|ing)|ach(?:es|ing))\\b",!0,!1,!1),r.a(s.a(new A.ia())),o)
l=A.c("\\bhead (pains?|aches?)\\b",!0,!1,!1)
l=A.l(q,l,"headache")
k=A.c("\\b(tooth|teeth) (pains?|aches?)\\b",!0,!1,!1)
l=A.l(l,k,"toothache")
k=A.c("\\babdomen (pains?|aches?|cramps?)\\b",!0,!1,!1)
l=A.l(l,k,"abdominal pain")
k=A.c("\\bburn(s|ing)?( sensation)?( \\w+)? (while|when|during|on|in|with)?( \\w+)? ?(passing|pass|passes) (urine|water)\\b",!0,!1,!1)
l=A.l(l,k,m)
k=A.c("\\b(burn(s|ing)?|pain(ful)?)( sensation)? (while|when|during|on|in|with) (urinat(ing|ion|es)|peeing|urine)\\b",!0,!1,!1)
l=A.l(l,k,m)
k=A.c("\\burine (is |was )?burn(s|ing)\\b",!0,!1,!1)
l=A.l(l,k,m)
k=A.c("\\bnose (is |keeps )?(running|runny|blocked|stuffed|stuffy)\\b",!0,!1,!1)
l=A.l(l,k,"runny nose")
k=A.c("\\b(stools?|motions?) (is |are |have been )?(very |too )?loose\\b",!0,!1,!1)
l=A.l(l,k,"loose motion")
k=A.c("\\b(stools?|motions?) (is |are )?(very |too )?hard\\b",!0,!1,!1)
l=A.l(l,k,"hard stool")
k=A.c("\\b(throwing up|throws up|threw up|vomit(s|ed)|puking|pukes)\\b",!0,!1,!1)
l=A.l(l,k,"vomiting")
k=A.c("\\bcough(s|ed)\\b",!0,!1,!1)
l=A.l(l,k,"cough")
k=A.c("\\bhair (is |are |has been )?(falling|thinning)( out)?\\b",!0,!1,!1)
return B.a.H(A.l(l,k,"hair fall"))},
ow(a){var s,r,q,p,o,n=A.f([],t.s)
for(s=a.split(" "),r=s.length,q=0;q<r;++q){p=s[q]
o=!1
if(p.length>2)if(!$.d2().q(0,p)){o=A.c("^[\\d.]+$",!0,!1,!1)
o=!o.b.test(p)}if(o)n.push(p)}return n},
kH(a){var s,r,q,p=A.f([],t.s)
for(s=0;s<5;++s){r=B.ay[s]
q=A.c("\\b("+r.a+")\\b",!1,!1,!1)
if(q.b.test(a))p.push(r.b)}return p},
kU(a,b){var s,r,q,p,o=t.s,n=A.f([],o)
for(o=A.cd(A.f(a.split(" "),o),t.N),o=A.fC(o,o.r,A.k(o).c),s=o.$ti.c;o.i();){r=o.d
if(r==null)r=s.a(r)
q=r.length
if(q>3&&!$.d2().q(0,r)&&!$.ls().q(0,r)){p=!0
if(!b.q(0,r))if(!(q>4&&b.F(0,new A.hF(r))))q=q>5&&b.F(0,new A.hG(r))
else q=p
else q=p
if(q)n.push(r)}}return n},
i4:function i4(){},
i5:function i5(){},
i6:function i6(){},
i7:function i7(){},
i8:function i8(){},
i9:function i9(){},
ia:function ia(){},
hF:function hF(a){this.a=a},
hG:function hG(a){this.a=a},
ok(){var s=new A.hC()
v.G.site={use:A.e7(new A.hx()),read:A.e7(new A.hy()),search:A.e7(new A.hz()),medicine:A.e7(new A.hA(s)),symptom:A.e7(new A.hB(s))}},
oA(a){var s,r,q,p,o,n,m=A.jG(a)
$.nD=m
$.nO=A.jQ(a,m.gb1())
$.nA=A.ju(a)
$.fW.aV(0)
$.iV.aV(0)
for(m=$.iw().a,m=new A.aK(m,m.r,m.e,A.k(m).h("aK<1>")),s=t.s,r=t.dG,q=t.dv;m.i();){p=m.d
o=A.kT(new A.J(A.f(p.split("|"),s),r.a(A.kP()),q))
n=$.fW.j(0,o)
if(n==null){n=A.f([],s)
$.fW.u(0,o,n)
o=n}else o=n
B.b.m(o,p)}},
nJ(a){var s,r,q,p,o,n=A.f([],t.E),m=new A.a_(""),l=t.s,k=A.f([],l)
for(s=a.length,r=!1,q=0;q<s;++q){p=a[q]
if(r)if(p!=='"'){m.a+=p
r=!0}else{o=q+1
r=o<s&&a[o]==='"'
if(r){if(!(o<s))return A.e(a,o)
m.a+=a[o]
q=o}}else{r=p==='"'
if(!r)if(p===","||p==="\n"){B.b.m(k,B.a.H(m.n(0)))
m.a=""
if(p==="\n"){B.b.m(n,k)
k=A.f([],l)}}else m.a+=p}}if(m.a.length!==0||k.length!==0){l=A.F(k,t.N)
l.push(B.a.H(m.n(0)))
B.b.m(n,l)}return n},
om(a){var s,r,q,p,o,n,m=A.nJ(B.a.af(a,"\ufeff",""))
if(m.length===0)return B.d
s=B.b.bH(B.b.gI(m),new A.hH())
if(s<0)return B.d
r=A.cc(t.N)
for(q=A.ad(m,1,null,A.w(m).c),p=q.$ti,q=new A.Z(q,q.gk(0),p.h("Z<y.E>")),p=p.h("y.E");q.i();){o=q.d
if(o==null)o=p.a(o)
n=J.V(o)
if(n.gk(o)>s&&n.j(o,s).length!==0){o=n.j(o,s)
n=A.c("\\s+",!0,!1,!1)
r.m(0,A.l(o,n," "))}}r=A.F(r,r.$ti.c)
return r},
oq(a){var s,r,q,p,o,n,m,l=$.ji().bz(a),k=l.c,j=$.jh().cJ(k,40),i=A.or(l),h=A.c(u.r,!1,!1,!1)
h=!h.b.test(k)&&A.kW(k).b.length!==0
s=A.f([],t.J)
for(r=j.a,q=r.length,p=t.N,o=t.K,n=0;n<r.length;r.length===q||(0,A.C)(r),++n){m=r[n]
s.push(A.H(["name",m.b,"guess",m.a],p,o))}return A.H(["total",j.b,"spelling",i,"problem",h,"hits",s],p,t.z)},
ed(a9){var s=0,r=A.b9(t.P),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$ed=A.ba(function(b0,b1){if(b0===1){o.push(b1)
s=p}for(;;)switch(s){case 0:a7=$.kz.j(0,a9)
if(a7!=null){q=a7
s=1
break}s=3
return A.ak(A.ea(a9),$async$ed)
case 3:i=b1
h=new A.bi(Date.now(),0,!1)
n=!0
m=A.f([],t.X)
g=t.N,f=J.d3(t.j.a(i.j(0,"missing")),g),f=A.ad(f,0,A.aT(4,"count",t.S),f.$ti.h("v.E")),e=f.$ti,f=new A.Z(f,f.gk(0),e.h("Z<y.E>")),e=e.h("y.E")
case 4:if(!f.i()){s=5
break}d=f.d
l=d==null?e.a(d):d
p=7
s=10
return A.ak(A.is(l),$async$ed)
case 10:k=b1
j=null
if(k!=null){j=k
J.eg(m,j)}p=2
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
case 5:f=A.a1(g,t.z)
f.u(0,"name",a9)
f.u(0,"guides",B.e)
f.u(0,"india",B.e)
f.u(0,"indiaParts",B.e)
e=A.f([],t.J)
for(d=A.j9(A.iG(A.j2(a9),"x",a9)),b=d.length,a=t.K,a0=t.s,a1=t.bJ,a2=0;a2<d.length;d.length===b||(0,A.C)(d),++a2){a3=d[a2]
a4=a3.gd3()
a5=new A.cq(A.f(a3.e.split("-"),a0),a1).v(0,"-")
a6=a3.a
a6=a6===B.h||a6===B.H
e.push(A.H(["text",a4+". "+a3.c+" Notification: "+a3.d+", dated "+a5+". It names: "+a3.b+".","serious",a6],g,a))}f.u(0,"alerts",e)
f.u(0,"read",""+A.jI(h)+"-"+A.jJ(h)+"-"+A.jK(h))
f.u(0,"wikipedia",m)
f.E(0,i)
if(n)$.kz.u(0,a9,f)
q=f
s=1
break
case 1:return A.b7(q,r)
case 2:return A.b6(o.at(-1),r)}})
return A.b8($async$ed,r)},
hX(a){var s=0,r=A.b9(t.P),q,p,o,n,m,l,k,j,i,h,g,f
var $async$hX=A.ba(function(b,c){if(b===1)return A.b6(c,r)
for(;;)switch(s){case 0:f=new A.hY()
p=A.oB($.ji().bz(a).c,$.jh().gb1()),o=p.length,n=0
case 3:if(!(n<p.length)){s=5
break}m=p[n].a
l=m[0]
k=m[1]
j=m[2]
i=m[3]
m=""+k+" "+A.p(l)
h=$.iV.j(0,m)
s=h==null?6:7
break
case 6:s=8
return A.ak(f.$3(l,k,null),$async$hX)
case 8:g=c
h=g==null?B.D:g
$.iV.u(0,m,h)
case 7:if(h.gK(h)){p=A.m4(t.N,t.z)
p.E(0,h)
p.u(0,"meant",j)
p.u(0,"left",i)
q=p
s=1
break}case 4:p.length===o||(0,A.C)(p),++n
s=3
break
case 5:q=A.H(["total",0,"hits",B.e],t.N,t.z)
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$hX,r)},
nK(a,b,c){var s,r,q,p,o,n,m,l=new A.hc(),k=A.c("\\s+",!0,!1,!1),j=B.a.J(A.l(a,k," "),A.c("(?<=[.;:\u2022])\\s+(?=[A-Z\u2022(])",!0,!1,!1))
k=t.N
s=A.cc(k)
for(r=J.an(b),q=r.gt(b),p=A.w(j),o=p.h("o(1)"),p=p.h("z<1>");q.i();){n=A.iA(new A.z(j,o.a(new A.hd(l.$1(q.gl()))),p),k)
if(n!=null)s.m(0,n)
else if(c)return null}if(s.a===0)return null
k=r.b_(b,new A.he(),k)
k=A.F(k,k.$ti.h("d.E"))
m=l.$1(k)
k=s.$ti
return A.af(new A.bj(s,k.h("a(1)").a(new A.hf(m)),k.h("bj<1,a>")).v(0," "),m,t.A.a(t.L.a(new A.hg())),null)},
hC:function hC(){},
hD:function hD(){},
hx:function hx(){},
hy:function hy(){},
hz:function hz(){},
hA:function hA(a){this.a=a},
hB:function hB(a){this.a=a},
hH:function hH(){},
hY:function hY(){},
i_:function i_(){},
i0:function i0(){},
i1:function i1(){},
i2:function i2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hZ:function hZ(){},
hc:function hc(){},
hd:function hd(a){this.a=a},
he:function he(){},
hf:function hf(a){this.a=a},
hg:function hg(){},
kF(a){var s,r=A.c("(ti|si|sh|ssi)(on|un|an)",!0,!1,!1)
r=A.l(a,r,"sn")
r=A.l(r,"ph","f")
s=A.c("ck|q",!0,!1,!1)
r=A.l(r,s,"k")
s=A.c("c(?=[eiy])|z",!0,!1,!1)
r=A.l(r,s,"s")
s=A.c("ch|c",!0,!1,!1)
r=A.l(r,s,"k")
s=A.c("oea|aea|oe|ae|ea|ee|ie|ei|y",!0,!1,!1)
r=A.l(r,s,"i")
s=A.c("(?<=[a-z])h",!0,!1,!1)
return A.af(A.l(r,s,""),A.c("([a-z])\\1+",!0,!1,!1),t.A.a(t.L.a(new A.hh())),null)},
or(a){var s,r,q,p=a.b,o=p.length===0
if(o&&a.a.length===0)p=null
else{o=o?null:a.c
s=A.f([],t.s)
for(r=p.length,q=0;q<p.length;p.length===r||(0,A.C)(p),++q)s.push(p[q].b)
p=A.H(["fixed",o,"typed",s,"ask",a.a],t.N,t.z)}return p},
jQ(a,b){var s,r,q,p,o,n=t.N,m=A.cc(n)
for(s=J.A(a);s.i();){r=s.gl()
for(r=B.a.J(A.e8(A.bW(r))+" "+A.e8(r.toLowerCase()),A.c("[^a-z]+",!0,!1,!1)),q=r.length,p=0;p<r.length;r.length===q||(0,A.C)(r),++p){o=r[p]
if(o.length>2)m.m(0,o)}}m.E(0,$.ef())
m.E(0,$.d2())
m.E(0,$.lz())
m.m(0,"bp")
m.m(0,"uti")
m.m(0,"gerd")
m.m(0,"copd")
m.m(0,"hiv")
m.m(0,"aids")
m.m(0,"covid")
return new A.eV(b,m,A.a1(n,t.dC))},
hh:function hh(){},
eV:function eV(a,b,c){var _=this
_.a=a
_.b=b
_.c=$
_.d=c},
eY:function eY(a,b){this.a=a
this.b=b},
eW:function eW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eX:function eX(){},
f1:function f1(){},
f2:function f2(){},
f3:function f3(){},
f4:function f4(a,b){this.a=a
this.b=b},
eZ:function eZ(a){this.a=a},
f_:function f_(a){this.a=a},
f0:function f0(a){this.a=a},
kW(a){var s,r,q,p,o,n,m,l=" "+A.jc(a)+" ",k=A.f([],t.E),j=A.f([],t.s)
for(s=$.lu(),r=s.length,q=0;q<s.length;s.length===r||(0,A.C)(s),++q){p=s[q]
o=p.a
n=o.O(l)
if(n==null)continue
m=n.b
if(0>=m.length)return A.e(m,0)
m=m[0]
m.toString
B.b.m(j,A.l(m,"can t","can\u2019t"))
l=A.l(l,o," ")
B.b.m(k,p.b)}s=A.cd(A.ow(l),t.N).cF(B.fR)
s=A.F(s,A.k(s).c)
return new A.cM(s,k,j)},
oB(a,b){var s,r,q,p,o,n,m,l,k=A.kW(a),j=k.b,i=k.a,h=k.c,g=A.c(u.r,!1,!1,!1)
if(g.b.test(a))return B.z
g=t.N
s=A.cd(A.kU(A.jc(a),b),g)
for(r=i.length,q=0;q<i.length;i.length===r||(0,A.C)(i),++q){p=i[q]
if(p.length>3&&b.F(0,new A.iq(p)))s.m(0,p)}if(j.length===0&&s.a!==0)return B.z
r=t.s
o=A.f([],r)
for(n=i.length,q=0;q<i.length;i.length===n||(0,A.C)(i),++q){p=i[q]
if(!s.q(0,p))o.push(p)}s=A.f([],t.E)
for(n=o.length,q=0;q<o.length;o.length===n||(0,A.C)(o),++q)s.push(A.f([o[q]],r))
if(B.b.F(h,new A.ir())){r=A.c("pregnancy",!1,!1,!1)
r=A.l(a,r,"")}else r=a
m=A.kH(r)
r=B.a.J(B.a.H(a),A.c("\\s+",!0,!1,!1)).length
n=A.f([],t.cu)
if(j.length!==0||o.length!==0){l=A.F(j,t.a)
B.b.E(l,s)
if(r>2){s=A.F(h,g)
B.b.E(s,o)
s=B.b.v(s,", ")}else s=null
n.push(new A.bv([l,!0,s,m]))}if(j.length!==0&&o.length!==0){s=B.b.v(h,", ")
r=A.F(o,g)
B.b.E(r,m)
n.push(new A.bv([j,!0,s,r]))}if(j.length>1){s=B.b.v(h,", ")
g=A.F(o,g)
B.b.E(g,m)
n.push(new A.bv([j,!1,s,g]))}return n},
o6(a){var s=new A.hn(),r=t.L,q=t.A
return s.$3(s.$3(s.$3(s.$3(s.$3(s.$3(s.$3(s.$3(A.af(s.$3(s.$3(s.$3(A.af(s.$3(s.$3(s.$3(a,"\\bhay fever","hayfever"),"\\bfever blisters?","coldsore"),"\\bjock itch","jockitch"),A.c("\\b(typhoid|enteric|yellow|rheumatic|dengue|scarlet|paratyphoid|q)[ -]*(\\([^)]*\\))?[ -]*fever",!1,!1,!1),q.a(r.a(new A.hl())),null),"\\bpulmonary (arterial |osterial )?hypertension","pulmonaryhypertension"),"\\b(intra-?)?ocular (hypertension|pressure)|\\bhypertension of the eye","eyehypertension"),"\\b(portal|intracranial) hypertension","otherhypertension"),A.c("(?<!(treatment|management|therapy|control) (of|in) (\\w+ )?)\\b(patients?|adults?|people|individuals|those|children|and older) with (established |known |underlying )?(type[ -]*\\w+ )?(diabetes( mellitus)?|hypertension)",!1,!1,!1),q.a(r.a(new A.hm())),null),"\\b(controlled|deliberate|induced|produc\\w+|induc\\w+)( \\w+)? hypotension","loweredpressure"),"\\bha?emorrhagic cystitis","othercystitis"),"\\b(risk factors?|co-?morbid\\w*( conditions?)?)\\b(e\\.g\\.|i\\.e\\.|[^.])*"," "),"\\bdiabetes insipidus","insipidus"),"\\bhypoglyc[a]?emi(a|c (reactions?|episodes?|coma|attacks?))","lowsugar"),"\\b(?<!anti[- ]?)diabetic(?! mellitus)","withdiabetes"),"\\brespiratory depression","slowbreathing"),"\\b(not (indicated|recommended|approved|intended|to be (used|given|prescribed)|for( use)?)|contra-?indicated|without|excluding|except|other than|gentler on|rarely causes)\\b[^.;]*"," ")},
og(a,b){var s,r,q,p,o,n,m=$.ll()
if(m.b.test(a))return!1
a=A.o6(a)
for(m=b.Y(0,a),m=new A.aP(m.a,m.b,m.c),s=t.F;m.i();){r=m.d
q=(r==null?s.a(r):r).b.index
p=B.a.p(a,q>260?q-260:0,q)
o=A.lY($.lq().Y(0,p),s)
if(o!=null){q=$.lo()
n=B.a.T(p,o.b.index)
q=!q.b.test(n)}else q=!1
if(q)return!0}return!1},
ju(a){var s=t.N
s=new A.db(A.a1(s,t.a),A.a1(s,t.y))
s.c0(a)
return s},
iq:function iq(a){this.a=a},
ir:function ir(){},
hn:function hn(){},
ho:function ho(a){this.a=a},
hl:function hl(){},
hm:function hm(){},
db:function db(a,b){this.a=a
this.b=b},
ek:function ek(){},
el:function el(a){this.a=a},
l2(a){return v.mangledGlobalNames[a]},
ox(a){throw A.W(A.jD(a),new Error())},
bd(){throw A.W(A.jD(""),new Error())},
d1(a){var s=0,r=A.b9(t.G),q,p,o,n
var $async$d1=A.ba(function(b,c){if(b===1)return A.b6(c,r)
for(;;)switch(s){case 0:s=3
return A.ak(A.kX(A.fS(v.G.fetch(a.n(0),{referrerPolicy:"no-referrer",credentials:"omit"})),t.m).bR(B.x),$async$d1)
case 3:p=c
o=A
n=A.E(p.status)
s=4
return A.ak(A.kX(A.fS(p.text()),t.N).bR(B.x),$async$d1)
case 4:q=new o.i(n,c)
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$d1,r)}},B={}
var w=[A,J,B]
var $={}
A.iC.prototype={}
J.B.prototype={
V(a,b){return a===b},
gC(a){return A.cn(a)},
n(a){return"Instance of '"+A.dH(a)+"'"},
gL(a){return A.bx(A.iS(this))}}
J.dn.prototype={
n(a){return String(a)},
gC(a){return a?519018:218159},
gL(a){return A.bx(t.y)},
$iD:1,
$io:1}
J.c8.prototype={
V(a,b){return null==b},
n(a){return"null"},
gC(a){return 0},
$iD:1,
$iR:1}
J.O.prototype={$iL:1}
J.b_.prototype={
gC(a){return 0},
n(a){return String(a)}}
J.dG.prototype={}
J.bq.prototype={}
J.ap.prototype={
n(a){var s=a[$.l4()]
if(s==null)s=a[$.iv()]
if(s==null)return this.c_(a)
return"JavaScript function for "+J.aV(s)},
$ibl:1}
J.bE.prototype={
gC(a){return 0},
n(a){return String(a)}}
J.bF.prototype={
gC(a){return 0},
n(a){return String(a)}}
J.u.prototype={
aw(a,b){return new A.aF(a,A.w(a).h("@<1>").A(b).h("aF<1,2>"))},
m(a,b){A.w(a).c.a(b)
a.$flags&1&&A.ag(a,29)
a.push(b)},
cZ(a,b){a.$flags&1&&A.ag(a,"removeAt",1)
if(b<0||b>=a.length)throw A.h(A.iH(b,null))
return a.splice(b,1)[0]},
b_(a,b,c){var s=A.w(a)
return new A.aH(a,s.A(c).h("d<1>(2)").a(b),s.h("@<1>").A(c).h("aH<1,2>"))},
E(a,b){var s
A.w(a).h("d<1>").a(b)
a.$flags&1&&A.ag(a,"addAll",2)
if(Array.isArray(b)){this.c5(a,b)
return}for(s=J.A(b);s.i();)a.push(s.gl())},
c5(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.h(A.X(a))
for(r=0;r<s;++r)a.push(b[r])},
a6(a,b,c){var s=A.w(a)
return new A.J(a,s.A(c).h("1(2)").a(b),s.h("@<1>").A(c).h("J<1,2>"))},
v(a,b){var s,r=A.du(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.u(r,s,A.p(a[s]))
return r.join(b)},
ae(a){return this.v(a,"")},
S(a,b){return A.ad(a,b,null,A.w(a).c)},
cX(a,b){var s,r,q
A.w(a).h("1(1,1)").a(b)
s=a.length
if(s===0)throw A.h(A.N())
if(0>=s)return A.e(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.h(A.X(a))}return r},
G(a,b){if(!(b>=0&&b<a.length))return A.e(a,b)
return a[b]},
gI(a){if(a.length>0)return a[0]
throw A.h(A.N())},
gb4(a){var s=a.length
if(s>0)return a[s-1]
throw A.h(A.N())},
gW(a){var s=a.length
if(s===1){if(0>=s)return A.e(a,0)
return a[0]}if(s===0)throw A.h(A.N())
throw A.h(A.dl())},
F(a,b){var s,r
A.w(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.h(A.X(a))}return!1},
ac(a,b){var s,r
A.w(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.h(A.X(a))}return!0},
aj(a,b){var s,r,q,p,o,n=A.w(a)
n.h("b(1,1)?").a(b)
a.$flags&2&&A.ag(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.nm()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.dd()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.bU(b,2))
if(p>0)this.cq(a,p)},
ai(a){return this.aj(a,null)},
cq(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
q(a,b){var s
for(s=0;s<a.length;++s)if(J.a9(a[s],b))return!0
return!1},
gB(a){return a.length===0},
gK(a){return a.length!==0},
n(a){return A.iB(a,"[","]")},
bS(a){return A.m5(a,A.w(a).c)},
gt(a){return new J.bf(a,a.length,A.w(a).h("bf<1>"))},
gC(a){return A.cn(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.ag(a,"set length","change the length of")
if(b<0)throw A.h(A.a3(b,0,null,"newLength",null))
if(b>a.length)A.w(a).c.a(null)
a.length=b},
j(a,b){A.E(b)
if(!(b>=0&&b<a.length))throw A.h(A.e9(a,b))
return a[b]},
u(a,b,c){A.w(a).c.a(c)
a.$flags&2&&A.ag(a)
if(!(b>=0&&b<a.length))throw A.h(A.e9(a,b))
a[b]=c},
bH(a,b){var s
A.w(a).h("o(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$in:1,
$id:1,
$ij:1}
J.dm.prototype={
d7(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dH(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.es.prototype={}
J.bf.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.C(q)
throw A.h(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ix:1}
J.bD.prototype={
Z(a,b){var s
A.kq(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaA(b)
if(this.gaA(a)===s)return 0
if(this.gaA(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaA(a){return a===0?1/a<0:a<0},
d_(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.h(A.bK(""+a+".round()"))},
d0(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
d6(a,b){var s
if(b>20)throw A.h(A.a3(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gaA(a))return"-"+s
return s},
n(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gC(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ag(a,b){return a+b},
al(a,b){return a-b},
aD(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bt(a,b){return(a|0)===a?a/b|0:this.cw(a,b)},
cw(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.h(A.bK("Result of truncating division is "+A.p(s)+": "+A.p(a)+" ~/ "+b))},
aT(a,b){var s
if(a>0)s=this.bs(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
cu(a,b){if(0>b)throw A.h(A.kJ(b))
return this.bs(a,b)},
bs(a,b){return b>31?0:a>>>b},
gL(a){return A.bx(t.r)},
$iai:1,
$ir:1,
$iab:1}
J.c7.prototype={
gL(a){return A.bx(t.S)},
$iD:1,
$ib:1}
J.dp.prototype={
gL(a){return A.bx(t.i)},
$iD:1}
J.aY.prototype={
av(a,b,c){var s=b.length
if(c>s)throw A.h(A.a3(c,0,s,null,null))
return new A.e3(b,a,c)},
Y(a,b){return this.av(a,b,0)},
af(a,b,c){return A.ja(a,b,c,0)},
J(a,b){var s
if(typeof b=="string")return A.f(a.split(b),t.s)
else{if(b instanceof A.aZ){s=b.e
s=!(s==null?b.e=b.cb():s)}else s=!1
if(s)return A.f(a.split(b.b),t.s)
else return this.ce(a,b)}},
a4(a,b,c,d){var s=A.bI(b,c,a.length)
return A.jb(a,b,s,d)},
ce(a,b){var s,r,q,p,o,n,m=A.f([],t.s)
for(s=J.jk(b,a),s=s.gt(s),r=0,q=1;s.i();){p=s.gl()
o=p.gak()
n=p.ga2()
q=n-o
if(q===0&&r===o)continue
B.b.m(m,this.p(a,r,o))
r=n}if(r<a.length||q>0)B.b.m(m,this.T(a,r))
return m},
M(a,b,c){var s
if(c<0||c>a.length)throw A.h(A.a3(c,0,a.length,null,null))
s=c+b.length
if(s>a.length)return!1
return b===a.substring(c,s)},
D(a,b){return this.M(a,b,0)},
p(a,b,c){return a.substring(b,A.bI(b,c,a.length))},
T(a,b){return this.p(a,b,null)},
H(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.e(p,0)
if(p.charCodeAt(0)===133){s=J.m2(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.e(p,r)
q=p.charCodeAt(r)===133?J.m3(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
b8(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.h(B.Q)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cW(a,b,c){var s=b-a.length
if(s<=0)return a
return this.b8(c,s)+a},
ad(a,b,c){var s
if(c<0||c>a.length)throw A.h(A.a3(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
cP(a,b){return this.ad(a,b,0)},
cT(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.h(A.a3(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
q(a,b){return A.os(a,b,0)},
Z(a,b){var s
A.m(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
n(a){return a},
gC(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gL(a){return A.bx(t.N)},
gk(a){return a.length},
j(a,b){A.E(b)
if(!(b>=0&&b<a.length))throw A.h(A.e9(a,b))
return a[b]},
$iD:1,
$iai:1,
$idF:1,
$ia:1}
A.aQ.prototype={
gt(a){return new A.bZ(J.A(this.gX()),A.k(this).h("bZ<1,2>"))},
gk(a){return J.ah(this.gX())},
gB(a){return J.iz(this.gX())},
gK(a){return J.jm(this.gX())},
S(a,b){var s=A.k(this)
return A.jv(J.ei(this.gX(),b),s.c,s.y[1])},
G(a,b){return A.k(this).y[1].a(J.d5(this.gX(),b))},
gI(a){return A.k(this).y[1].a(J.bX(this.gX()))},
gW(a){return A.k(this).y[1].a(J.bY(this.gX()))},
q(a,b){return J.d4(this.gX(),b)},
n(a){return J.aV(this.gX())}}
A.bZ.prototype={
i(){return this.a.i()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$ix:1}
A.bg.prototype={
gX(){return this.a}}
A.cB.prototype={$in:1}
A.cA.prototype={
j(a,b){return this.$ti.y[1].a(J.be(this.a,A.E(b)))},
u(a,b,c){var s=this.$ti
J.jj(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.lE(this.a,b)},
m(a,b){var s=this.$ti
J.eg(this.a,s.c.a(s.y[1].a(b)))},
$in:1,
$ij:1}
A.aF.prototype={
aw(a,b){return new A.aF(this.a,this.$ti.h("@<1>").A(b).h("aF<1,2>"))},
gX(){return this.a}}
A.dt.prototype={
n(a){return"LateInitializationError: "+this.a}}
A.eU.prototype={}
A.n.prototype={}
A.y.prototype={
gt(a){var s=this
return new A.Z(s,s.gk(s),A.k(s).h("Z<y.E>"))},
gB(a){return this.gk(this)===0},
gI(a){if(this.gk(this)===0)throw A.h(A.N())
return this.G(0,0)},
gW(a){var s=this
if(s.gk(s)===0)throw A.h(A.N())
if(s.gk(s)>1)throw A.h(A.dl())
return s.G(0,0)},
q(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.a9(r.G(0,s),b))return!0
if(q!==r.gk(r))throw A.h(A.X(r))}return!1},
F(a,b){var s,r,q=this
A.k(q).h("o(y.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.G(0,r)))return!0
if(s!==q.gk(q))throw A.h(A.X(q))}return!1},
v(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.p(p.G(0,0))
if(o!==p.gk(p))throw A.h(A.X(p))
for(r=s,q=1;q<o;++q){r=r+b+A.p(p.G(0,q))
if(o!==p.gk(p))throw A.h(A.X(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.p(p.G(0,q))
if(o!==p.gk(p))throw A.h(A.X(p))}return r.charCodeAt(0)==0?r:r}},
a6(a,b,c){var s=A.k(this)
return new A.J(this,s.A(c).h("1(y.E)").a(b),s.h("@<y.E>").A(c).h("J<1,2>"))},
S(a,b){return A.ad(this,b,null,A.k(this).h("y.E"))}}
A.a7.prototype={
a0(a,b,c,d){var s,r=this.b
A.aq(r,"start")
s=this.c
if(s!=null){A.aq(s,"end")
if(r>s)throw A.h(A.a3(r,0,s,"start",null))}},
gcf(){var s=J.ah(this.a),r=this.c
if(r==null||r>s)return s
return r},
gcv(){var s=J.ah(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.ah(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
G(a,b){var s=this,r=s.gcv()+b
if(b<0||r>=s.gcf())throw A.h(A.dk(b,s.gk(0),s,null,"index"))
return J.d5(s.a,r)},
S(a,b){var s,r,q=this
A.aq(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bk(q.$ti.h("bk<1>"))
return A.ad(q.a,s,r,q.$ti.c)},
bQ(a,b){var s,r,q,p=this
A.aq(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.ad(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.ad(p.a,r,q,p.$ti.c)}},
d5(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.V(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jz(0,n):J.jy(0,n)}r=A.du(s,m.G(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.u(r,q,m.G(n,o+q))
if(m.gk(n)<l)throw A.h(A.X(p))}return r},
b5(a){return this.d5(0,!0)}}
A.Z.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s,r=this,q=r.a,p=J.V(q),o=p.gk(q)
if(r.b!==o)throw A.h(A.X(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.G(q,s);++r.c
return!0},
$ix:1}
A.bo.prototype={
gt(a){return new A.ce(J.A(this.a),this.b,A.k(this).h("ce<1,2>"))},
gk(a){return J.ah(this.a)},
gB(a){return J.iz(this.a)},
gI(a){return this.b.$1(J.bX(this.a))},
gW(a){return this.b.$1(J.bY(this.a))},
G(a,b){return this.b.$1(J.d5(this.a,b))}}
A.bj.prototype={$in:1}
A.ce.prototype={
i(){var s=this,r=s.b
if(r.i()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ix:1}
A.J.prototype={
gk(a){return J.ah(this.a)},
G(a,b){return this.b.$1(J.d5(this.a,b))}}
A.z.prototype={
gt(a){return new A.cy(J.A(this.a),this.b,this.$ti.h("cy<1>"))}}
A.cy.prototype={
i(){var s,r
for(s=this.a,r=this.b;s.i();)if(r.$1(s.gl()))return!0
return!1},
gl(){return this.a.gl()},
$ix:1}
A.aH.prototype={
gt(a){return new A.c4(J.A(this.a),this.b,B.u,this.$ti.h("c4<1,2>"))}}
A.c4.prototype={
gl(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
i(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.i();){q.d=null
if(s.i()){q.c=null
p=J.A(r.$1(s.gl()))
q.c=p}else return!1}q.d=q.c.gl()
return!0},
$ix:1}
A.bp.prototype={
gt(a){var s=this.a
return new A.cw(s.gt(s),this.b,A.k(this).h("cw<1>"))}}
A.c1.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$in:1}
A.cw.prototype={
i(){if(--this.b>=0)return this.a.i()
this.b=-1
return!1},
gl(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gl()},
$ix:1}
A.cs.prototype={
S(a,b){this.b.ag(0,A.cY(b))
return void 1},
gt(a){var s=this.a
return new A.ct(s.gt(s),this.b,A.k(this).h("ct<1>"))}}
A.em.prototype={
gk(a){var s=this.a,r=B.c.al(s.gk(s),this.b)
if(r>=0)return r
return 0},
S(a,b){this.b.ag(0,A.cY(b))
return void 1},
$in:1}
A.ct.prototype={
i(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.i()
this.b=0
return s.i()},
gl(){return this.a.gl()},
$ix:1}
A.bk.prototype={
gt(a){return B.u},
gB(a){return!0},
gk(a){return 0},
gI(a){throw A.h(A.N())},
gW(a){throw A.h(A.N())},
G(a,b){throw A.h(A.a3(b,0,0,"index",null))},
q(a,b){return!1},
F(a,b){this.$ti.h("o(1)").a(b)
return!1},
S(a,b){A.aq(b,"count")
return this}}
A.c2.prototype={
i(){return!1},
gl(){throw A.h(A.N())},
$ix:1}
A.ck.prototype={
gaL(){var s,r
for(s=J.A(this.a);s.i();){r=s.gl()
if(r!=null)return r}return null},
gB(a){return this.gaL()==null},
gK(a){return this.gaL()!=null},
gI(a){var s=this.gaL()
return s==null?A.a4(A.N()):s},
gt(a){return new A.cl(J.A(this.a),this.$ti.h("cl<1>"))}}
A.cl.prototype={
i(){var s,r
this.b=null
for(s=this.a;s.i();){r=s.gl()
if(r!=null){this.b=r
return!0}}return!1},
gl(){var s=this.b
return s==null?A.a4(A.N()):s},
$ix:1}
A.c5.prototype={
gk(a){return J.ah(this.a)},
gB(a){return J.iz(this.a)},
gK(a){return J.jm(this.a)},
gI(a){return new A.i(this.b,J.bX(this.a))},
gW(a){return new A.i(this.b,J.bY(this.a))},
G(a,b){return new A.i(b+this.b,J.d5(this.a,b))},
q(a,b){var s,r,q=null,p=null,o=!1,n=b.a
if(A.h3(n)){A.E(n)
s=b.b
o=n>=this.b
p=s
q=n}if(o){if(typeof q!=="number")return q.al()
o=J.ei(this.a,q-this.b)
r=o.gt(o)
return r.i()&&J.a9(r.gl(),p)}return!1},
S(a,b){J.ei(this.a,A.cY(b))
b.ag(0,this.b)
return void 1},
gt(a){return new A.a5(J.A(this.a),this.b,A.k(this).h("a5<1>"))}}
A.c0.prototype={
q(a,b){var s,r,q,p=null,o=null,n=!1,m=b.a
if(A.h3(m)){A.E(m)
s=b.b
n=m>=this.b
o=s
p=m}if(n){if(typeof p!=="number")return p.al()
r=p-this.b
n=this.a
q=J.V(n)
return r<q.gk(n)&&J.a9(q.G(n,r),o)}return!1},
S(a,b){J.ei(this.a,A.cY(b))
B.c.ag(this.b,b)
return void 1},
$in:1}
A.a5.prototype={
i(){if(++this.c>=0&&this.a.i())return!0
this.c=-2
return!1},
gl(){var s=this.c
return s>=0?new A.i(this.b+s,this.a.gl()):A.a4(A.N())},
$ix:1}
A.K.prototype={
sk(a,b){throw A.h(A.bK("Cannot change the length of a fixed-length list"))},
m(a,b){A.ao(a).h("K.E").a(b)
throw A.h(A.bK("Cannot add to a fixed-length list"))}}
A.cq.prototype={
gk(a){return J.ah(this.a)},
G(a,b){var s=this.a,r=J.V(s)
return r.G(s,r.gk(s)-1-b)}}
A.cW.prototype={}
A.i.prototype={$r:"+(1,2)",$s:1}
A.cJ.prototype={$r:"+guess,name(1,2)",$s:2}
A.bN.prototype={$r:"+hits,total(1,2)",$s:3}
A.cK.prototype={$r:"+right,typed(1,2)",$s:4}
A.t.prototype={$r:"+(1,2,3)",$s:5}
A.cL.prototype={$r:"+ask,changes,fixed(1,2,3)",$s:6}
A.cM.prototype={$r:"+other,said,typed(1,2,3)",$s:7}
A.bv.prototype={$r:"+(1,2,3,4)",$s:8}
A.bC.prototype={
gB(a){return this.gk(this)===0},
gK(a){return this.gk(this)!==0},
n(a){return A.iF(this)},
ga3(){return new A.bO(this.cH(),A.k(this).h("bO<a2<1,2>>"))},
cH(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$ga3(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gN(),o=o.gt(o),n=A.k(s),m=n.y[1],n=n.h("a2<1,2>")
case 2:if(!o.i()){r=3
break}l=o.gl()
k=s.j(0,l)
r=4
return a.b=new A.a2(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iP:1}
A.aa.prototype={
gk(a){return this.b.length},
gbk(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
U(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.U(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbk()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gN(){return new A.cD(this.gbk(),this.$ti.h("cD<1>"))}}
A.cD.prototype={
gk(a){return this.a.length},
gB(a){return 0===this.a.length},
gK(a){return 0!==this.a.length},
gt(a){var s=this.a
return new A.bt(s,s.length,this.$ti.h("bt<1>"))}}
A.bt.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$ix:1}
A.au.prototype={
aa(){var s=this,r=s.$map
if(r==null){r=new A.c9(s.$ti.h("c9<1,2>"))
A.kQ(s.a,r)
s.$map=r}return r},
U(a){return this.aa().U(a)},
j(a,b){return this.aa().j(0,b)},
P(a,b){this.$ti.h("~(1,2)").a(b)
this.aa().P(0,b)},
gN(){var s=this.aa()
return new A.S(s,A.k(s).h("S<1>"))},
gk(a){return this.aa().a}}
A.c_.prototype={
m(a,b){A.k(this).c.a(b)
A.lM()}}
A.aG.prototype={
gk(a){return this.b},
gB(a){return this.b===0},
gK(a){return this.b!==0},
gt(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bt(s,s.length,r.$ti.h("bt<1>"))},
q(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cr.prototype={}
A.f7.prototype={
a_(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.cm.prototype={
n(a){return"Null check operator used on a null value"}}
A.dq.prototype={
n(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dO.prototype={
n(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.eS.prototype={
n(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.c3.prototype={}
A.cO.prototype={
n(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iar:1}
A.aW.prototype={
n(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.l3(r==null?"unknown":r)+"'"},
$ibl:1,
gdc(){return this},
$C:"$1",
$R:1,
$D:null}
A.dc.prototype={$C:"$0",$R:0}
A.dd.prototype={$C:"$2",$R:2}
A.dM.prototype={}
A.dL.prototype={
n(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.l3(s)+"'"}}
A.bB.prototype={
V(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bB))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.j8(this.a)^A.cn(this.$_target))>>>0},
n(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dH(this.a)+"'")}}
A.dI.prototype={
n(a){return"RuntimeError: "+this.a}}
A.av.prototype={
gk(a){return this.a},
gB(a){return this.a===0},
gK(a){return this.a!==0},
gN(){return new A.S(this,A.k(this).h("S<1>"))},
ga3(){return new A.aJ(this,A.k(this).h("aJ<1,2>"))},
U(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.cQ(a)},
cQ(a){var s=this.d
if(s==null)return!1
return this.az(this.bj(s,a),a)>=0},
E(a,b){A.k(this).h("P<1,2>").a(b).P(0,new A.et(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cR(b)},
cR(a){var s,r,q=this.d
if(q==null)return null
s=this.bj(q,a)
r=this.az(s,a)
if(r<0)return null
return s[r].b},
u(a,b,c){var s,r,q=this,p=A.k(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.b9(s==null?q.b=q.aO():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.b9(r==null?q.c=q.aO():r,b,c)}else q.cS(b,c)},
cS(a,b){var s,r,q,p,o=this,n=A.k(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aO()
r=o.b2(a)
q=s[r]
if(q==null)s[r]=[o.aP(a,b)]
else{p=o.az(q,a)
if(p>=0)q[p].b=b
else q.push(o.aP(a,b))}},
bN(a,b){var s,r,q=this,p=A.k(q)
p.c.a(a)
p.h("2()").a(b)
if(q.U(a)){s=q.j(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.u(0,a,r)
return r},
cY(a,b){var s=this.cp(this.b,b)
return s},
aV(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.aN()}},
P(a,b){var s,r,q=this
A.k(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.h(A.X(q))
s=s.c}},
b9(a,b,c){var s,r=A.k(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aP(b,c)
else s.b=c},
cp(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cA(s)
delete a[b]
return s.b},
aN(){this.r=this.r+1&1073741823},
aP(a,b){var s=this,r=A.k(s),q=new A.ew(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.aN()
return q},
cA(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.aN()},
b2(a){return J.aC(a)&1073741823},
bj(a,b){return a[this.b2(b)]},
az(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a9(a[r].a,b))return r
return-1},
n(a){return A.iF(this)},
aO(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiE:1}
A.et.prototype={
$2(a,b){var s=this.a,r=A.k(s)
s.u(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.k(this.a).h("~(1,2)")}}
A.ew.prototype={}
A.S.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var s=this.a
return new A.aK(s,s.r,s.e,this.$ti.h("aK<1>"))},
q(a,b){return this.a.U(b)}}
A.aK.prototype={
gl(){return this.d},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ix:1}
A.bn.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var s=this.a
return new A.cb(s,s.r,s.e,this.$ti.h("cb<1>"))}}
A.cb.prototype={
gl(){return this.d},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ix:1}
A.aJ.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gt(a){var s=this.a
return new A.bm(s,s.r,s.e,this.$ti.h("bm<1,2>"))}}
A.bm.prototype={
gl(){var s=this.d
s.toString
return s},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.h(A.X(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a2(s.a,s.b,r.$ti.h("a2<1,2>"))
r.c=s.c
return!0}},
$ix:1}
A.c9.prototype={
b2(a){return A.nZ(a)&1073741823},
az(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a9(a[r].a,b))return r
return-1}}
A.hr.prototype={
$1(a){return this.a(a)},
$S:8}
A.hs.prototype={
$2(a,b){return this.a(a,b)},
$S:26}
A.ht.prototype={
$1(a){return this.a(A.m(a))},
$S:23}
A.a8.prototype={
n(a){return this.bw(!1)},
bw(a){var s,r,q,p,o,n=this.cj(),m=this.ap(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.e(m,q)
o=m[q]
l=a?l+A.jM(o):l+A.p(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cj(){var s,r=this.$s
while($.fF.length<=r)B.b.m($.fF,null)
s=$.fF[r]
if(s==null){s=this.ca()
B.b.u($.fF,r,s)}return s},
ca(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.D)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.u(k,q,r[s])}}k=A.m6(k,!1,t.K)
k.$flags=3
return k}}
A.aR.prototype={
ap(){return[this.a,this.b]},
V(a,b){if(b==null)return!1
return b instanceof A.aR&&this.$s===b.$s&&J.a9(this.a,b.a)&&J.a9(this.b,b.b)},
gC(a){return A.eT(this.$s,this.a,this.b,B.i)}}
A.b3.prototype={
ap(){return[this.a,this.b,this.c]},
V(a,b){var s=this
if(b==null)return!1
return b instanceof A.b3&&s.$s===b.$s&&J.a9(s.a,b.a)&&J.a9(s.b,b.b)&&J.a9(s.c,b.c)},
gC(a){var s=this
return A.eT(s.$s,s.a,s.b,s.c)}}
A.bM.prototype={
ap(){return this.a},
V(a,b){if(b==null)return!1
return b instanceof A.bM&&this.$s===b.$s&&A.mI(this.a,b.a)},
gC(a){return A.eT(this.$s,A.m8(this.a),B.i,B.i)}}
A.aZ.prototype={
n(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbl(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.jB(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
cb(){var s,r=this.a
if(!B.a.q(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
O(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cE(s)},
cO(a){A.m(a)
return this.b.test(a)},
av(a,b,c){var s=b.length
if(c>s)throw A.h(A.a3(c,0,s,null,null))
return new A.dS(this,b,c)},
Y(a,b){return this.av(0,b,0)},
bh(a,b){var s,r=this.gbl()
if(r==null)r=A.b5(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cE(s)},
$idF:1,
$icp:1}
A.cE.prototype={
gak(){return this.b.index},
ga2(){var s=this.b
return s.index+s[0].length},
j(a,b){var s
A.E(b)
s=this.b
if(!(b>=0&&b<s.length))return A.e(s,b)
return s[b]},
gb7(){return this.b.length-1},
$iaD:1,
$iaL:1}
A.dS.prototype={
gt(a){return new A.aP(this.a,this.b,this.c)}}
A.aP.prototype={
gl(){var s=this.d
return s==null?t.F.a(s):s},
i(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.bh(l,s)
if(p!=null){m.d=p
o=p.ga2()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.e(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.e(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$ix:1}
A.cv.prototype={
ga2(){return this.a+this.c.length},
j(a,b){A.E(b)
if(b!==0)throw A.h(A.iH(b,null))
return this.c},
gb7(){return 0},
$iaD:1,
gak(){return this.a}}
A.e3.prototype={
gt(a){return new A.e4(this.a,this.b,this.c)},
gI(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.cv(r,s)
throw A.h(A.N())}}
A.e4.prototype={
i(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.cv(s,o)
q.c=r===q.c?r+1:r
return!0},
gl(){var s=this.d
s.toString
return s},
$ix:1}
A.bG.prototype={
gL(a){return B.fU},
$iD:1}
A.ch.prototype={
cl(a,b,c,d){var s=A.a3(b,0,c,d,null)
throw A.h(s)},
bd(a,b,c,d){if(b>>>0!==b||b>c)this.cl(a,b,c,d)}}
A.dw.prototype={
gL(a){return B.fV},
$iD:1}
A.a6.prototype={
gk(a){return a.length},
$iaj:1}
A.cf.prototype={
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
u(a,b,c){A.kp(c)
a.$flags&2&&A.ag(a)
A.aS(b,a,a.length)
a[b]=c},
$in:1,
$id:1,
$ij:1}
A.cg.prototype={
u(a,b,c){A.E(c)
a.$flags&2&&A.ag(a)
A.aS(b,a,a.length)
a[b]=c},
bY(a,b,c,d,e){var s,r,q
t.hb.a(d)
a.$flags&2&&A.ag(a,5)
s=a.length
this.bd(a,b,s,"start")
this.bd(a,c,s,"end")
if(b>c)A.a4(A.a3(b,0,c,null,null))
r=c-b
if(e<0)A.a4(A.aE(e,null))
if(16-e<r)A.a4(A.dK("Not enough elements"))
q=e!==0||16!==r?d.subarray(e,e+r):d
a.set(q,b)
return},
$in:1,
$id:1,
$ij:1}
A.dx.prototype={
gL(a){return B.fW},
$iD:1}
A.dy.prototype={
gL(a){return B.fX},
$iD:1}
A.dz.prototype={
gL(a){return B.fY},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1}
A.dA.prototype={
gL(a){return B.fZ},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1}
A.dB.prototype={
gL(a){return B.h_},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1}
A.dC.prototype={
gL(a){return B.h1},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1}
A.dD.prototype={
gL(a){return B.h2},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1}
A.ci.prototype={
gL(a){return B.h3},
gk(a){return a.length},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1}
A.cj.prototype={
gL(a){return B.h4},
gk(a){return a.length},
j(a,b){A.E(b)
A.aS(b,a,a.length)
return a[b]},
$iD:1,
$iiK:1}
A.cF.prototype={}
A.cG.prototype={}
A.cH.prototype={}
A.cI.prototype={}
A.ax.prototype={
h(a){return A.cT(v.typeUniverse,this,a)},
A(a){return A.k8(v.typeUniverse,this,a)}}
A.dY.prototype={}
A.e6.prototype={
n(a){return A.al(this.a,null)}}
A.dX.prototype={
n(a){return this.a}}
A.cP.prototype={$iaN:1}
A.fg.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:9}
A.ff.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:24}
A.fh.prototype={
$0(){this.a.$0()},
$S:10}
A.fi.prototype={
$0(){this.a.$0()},
$S:10}
A.fG.prototype={
c3(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.bU(new A.fH(this,b),0),a)
else throw A.h(A.bK("`setTimeout()` not found."))},
by(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.h(A.bK("Canceling a timer."))}}
A.fH.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:3}
A.dT.prototype={
aW(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.aG(a)
else{s=r.a
if(q.h("ac<1>").b(a))s.bc(a)
else s.a9(a)}},
aX(a,b){var s
if(b==null)b=A.d9(a)
s=this.a
if(this.b)s.a1(new A.a0(a,b))
else s.am(new A.a0(a,b))}}
A.fT.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.fU.prototype={
$2(a,b){this.a.$2(1,new A.c3(a,t.l.a(b)))},
$S:30}
A.hi.prototype={
$2(a,b){this.a(A.E(a),b)},
$S:36}
A.aA.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
cr(a,b){var s,r,q
a=A.E(a)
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
o.d=null}q=o.cr(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.k2
return!1}if(0>=p.length)return A.e(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.k2
throw n
return!1}if(0>=p.length)return A.e(p,-1)
o.a=p.pop()
m=1
continue}throw A.h(A.dK("sync*"))}return!1},
df(a){var s,r,q=this
if(a instanceof A.bO){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.m(r,q.a)
q.a=s
return 2}else{q.d=J.A(a)
return 2}},
$ix:1}
A.bO.prototype={
gt(a){return new A.aA(this.a(),this.$ti.h("aA<1>"))}}
A.a0.prototype={
n(a){return A.p(this.a)},
$iG:1,
ga8(){return this.b}}
A.er.prototype={
$2(a,b){var s,r,q=this
A.b5(a)
t.l.a(b)
s=q.a
r=--s.b
if(s.a!=null){s.a=null
s.d=a
s.c=b
if(r===0||q.c)q.d.a1(new A.a0(a,b))}else if(r===0&&!q.c){r=s.d
r.toString
s=s.c
s.toString
q.d.a1(new A.a0(r,s))}},
$S:60}
A.eq.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j=k.d
j.a(a)
o=k.a
s=--o.b
r=o.a
if(r!=null){J.jj(r,k.b,a)
if(J.a9(s,0)){q=A.f([],j.h("u<0>"))
for(o=r,n=o.length,m=0;m<o.length;o.length===n||(0,A.C)(o),++m){p=o[m]
l=p
if(l==null)l=j.a(l)
J.eg(q,l)}k.c.a9(q)}}else if(J.a9(s,0)&&!k.f){q=o.d
q.toString
o=o.c
o.toString
k.c.a1(new A.a0(q,o))}},
$S(){return this.d.h("R(0)")}}
A.f6.prototype={
n(a){var s=this.b.n(0)
return"TimeoutException after "+s+": "+this.a}}
A.dV.prototype={
aX(a,b){var s=this.a
if((s.a&30)!==0)throw A.h(A.dK("Future already completed"))
s.am(A.nl(a,b))},
bA(a){return this.aX(a,null)}}
A.cz.prototype={
aW(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.h(A.dK("Future already completed"))
s.aG(r.h("1/").a(a))}}
A.bs.prototype={
cU(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.aR(s,t.al.a(this.d),a.a,t.y,t.K)},
cN(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.e.b(q))p=l.cs(l,q,m,a.b,o,n,t.l)
else p=l.aR(l,t.x.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aU(s))){if((r.c&1)!==0)throw A.h(A.aE("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.h(A.aE("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Q.prototype={
a7(a,b,c){var s,r,q,p=this.$ti
p.A(c).h("1/(2)").a(a)
s=$.I
if(s===B.j){if(b!=null&&!t.e.b(b)&&!t.x.b(b))throw A.h(A.jn(b,"onError",u.c))}else{r=p.c
a=s.br(s,c.h("@<0/>").A(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.nG(b,s)}q=new A.Q(s,c.h("Q<0>"))
r=b==null?1:3
this.aF(new A.bs(q,r,a,b,p.h("@<1>").A(c).h("bs<1,2>")))
return q},
d2(a,b){return this.a7(a,null,b)},
bv(a,b,c){var s,r=this.$ti
r.A(c).h("1/(2)").a(a)
s=new A.Q($.I,c.h("Q<0>"))
this.aF(new A.bs(s,19,a,b,r.h("@<1>").A(c).h("bs<1,2>")))
return s},
ct(a){this.a=this.a&1|16
this.c=a},
an(a){this.a=a.a&30|this.a&1
this.c=a.c},
aF(a){var s,r=this,q=r.a
if(q<=3){a.a=t.d.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aF(a)
return}r.an(s)}q=r.b
q.ab(q,new A.fl(r,a))}},
bo(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.d.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bo(a)
return}m.an(n)}l.a=m.au(a)
s=m.b
s.ab(s,new A.fp(l,m))}},
ar(){var s=t.d.a(this.c)
this.c=null
return this.au(s)},
au(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
a9(a){var s,r=this
r.$ti.c.a(a)
s=r.ar()
r.a=8
r.c=a
A.bL(r,s)},
c9(a){var s=this.ar()
this.an(a)
A.bL(this,s)},
a1(a){var s=this.ar()
this.ct(a)
A.bL(this,s)},
aG(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("ac<1>").b(a)){this.bc(a)
return}this.c7(a)},
c7(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ab(s,new A.fn(r,a))},
bc(a){A.iM(this.$ti.h("ac<1>").a(a),this,!1)
return},
am(a){var s
this.a^=2
s=this.b
s.ab(s,new A.fm(this,a))},
bR(a){var s,r=this,q={}
if((r.a&24)!==0){q=new A.Q($.I,r.$ti)
q.aG(r)
return q}s=new A.Q($.I,r.$ti)
q.a=null
q.a=A.mm(a,new A.fv(s,a))
r.a7(new A.fw(q,r,s),new A.fx(q,s),t.b)
return s},
$iac:1}
A.fl.prototype={
$0(){A.bL(this.a,this.b)},
$S:3}
A.fp.prototype={
$0(){A.bL(this.b,this.a.a)},
$S:3}
A.fo.prototype={
$0(){A.iM(this.a.a,this.b,!0)},
$S:3}
A.fn.prototype={
$0(){this.a.a9(this.b)},
$S:3}
A.fm.prototype={
$0(){this.a.a1(this.b)},
$S:3}
A.fs.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.aS(p,t.fO.a(q.d),t.z)}catch(o){s=A.aU(o)
r=A.bb(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.d9(q)
n=k.a
n.c=new A.a0(q,p)
q=n}q.b=!0
return}if(j instanceof A.Q&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Q){m=k.b.a
l=new A.Q(m.b,m.$ti)
j.a7(new A.ft(l,m),new A.fu(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:3}
A.ft.prototype={
$1(a){this.a.c9(this.b)},
$S:9}
A.fu.prototype={
$2(a,b){A.b5(a)
t.l.a(b)
this.a.a1(new A.a0(a,b))},
$S:12}
A.fr.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.aR(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aU(k)
r=A.bb(k)
q=s
p=r
if(p==null)p=A.d9(q)
o=this.a
o.c=new A.a0(q,p)
o.b=!0}},
$S:3}
A.fq.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.cU(s)&&p.a.e!=null){p.c=p.a.cN(s)
p.b=!1}}catch(o){r=A.aU(o)
q=A.bb(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.d9(p)
m=l.b
m.c=new A.a0(p,n)
p=m}p.b=!0}},
$S:3}
A.fv.prototype={
$0(){var s=A.jR()
this.a.a1(new A.a0(new A.f6("Future not completed",this.b),s))},
$S:3}
A.fw.prototype={
$1(a){var s
this.b.$ti.c.a(a)
s=this.a.a
if(s.b!=null){s.by()
this.c.a9(a)}},
$S(){return this.b.$ti.h("R(1)")}}
A.fx.prototype={
$2(a,b){var s
A.b5(a)
t.l.a(b)
s=this.a.a
if(s.b!=null){s.by()
this.b.a1(new A.a0(a,b))}},
$S:12}
A.dU.prototype={}
A.e2.prototype={}
A.fc.prototype={
d1(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.aS(o,a,t.H)
return q}catch(p){s=A.aU(p)
r=A.bb(p)
o.aM(o,s,r)}},
bx(a,b){return new A.fe(this,this.bq(this,b.h("0()").a(a),b),b)},
cC(a){return new A.fd(this,this.bq(this,t.M.a(a),t.H))},
j(a,b){var s
while(!1){s=null.gdi(null).j(0,b)
return s}return null},
aM(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.nH(b,c)
return}r=s.gb6()
q=r.gde()
p=$.I
try{$.I=q
s.cM(r,r.gaQ(),a,b,c)
$.I=p}catch(m){o=A.aU(m)
n=A.bb(m)
$.I=p
l=b===o?c:n
q.aM(r,o,l)}},
aS(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.I
if(r===a)return b.$0()
s=r
$.I=a
try{r=b.$0()
return r}finally{$.I=s}q=null.gb6()
return null.dg(q,q.gaQ(),a,b)},
aR(a,b,c,d,e){var s,r,q
d.h("@<0>").A(e).h("1(2)").a(b)
e.a(c)
r=$.I
if(r===a)return b.$1(c)
s=r
$.I=a
try{r=b.$1(c)
return r}finally{$.I=s}q=null.gb6()
return null.cM(q,q.gaQ(),a,b,c)},
cs(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").A(f).A(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.I
if(r===a)return b.$2(c,d)
s=r
$.I=a
try{r=b.$2(c,d)
return r}finally{$.I=s}q=null.gb6()
return null.dh(q,q.gaQ(),a,b,c,d)},
bq(a,b,c){c.h("0()").a(b)
return b},
br(a,b,c,d){c.h("@<0>").A(d).h("1(2)").a(b)
return b},
bp(a,b,c,d,e){c.h("@<0>").A(d).A(e).h("1(2,3)").a(b)
return b},
ci(a,b,c){return null},
ab(a,b){A.nI(a,t.M.a(b))
return},
bg(a,b,c){t.M.a(c)
return A.jS(b,B.j!==a?a.bx(c,t.H):c)}}
A.fe.prototype={
$0(){var s=this.a
return s.aS(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fd.prototype={
$0(){return this.a.d1(this.b)},
$S:3}
A.hb.prototype={
$0(){A.lP(this.a,this.b)},
$S:3}
A.ay.prototype={
cn(){return new A.ay(A.k(this).h("ay<1>"))},
gt(a){var s=this,r=new A.az(s,s.r,A.k(s).h("az<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gB(a){return this.a===0},
gK(a){return this.a!==0},
q(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.f.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.f.a(r[b])!=null}else return this.cd(b)},
cd(a){var s=this.d
if(s==null)return!1
return this.bi(s[this.bf(a)],a)>=0},
gI(a){var s=this.e
if(s==null)throw A.h(A.dK("No elements"))
return A.k(this).c.a(s.a)},
m(a,b){var s,r,q=this
A.k(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.be(s==null?q.b=A.iN():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.be(r==null?q.c=A.iN():r,b)}else return q.c4(b)},
c4(a){var s,r,q,p=this
A.k(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.iN()
r=p.bf(a)
q=s[r]
if(q==null)s[r]=[p.aI(a)]
else{if(p.bi(q,a)>=0)return!1
q.push(p.aI(a))}return!0},
be(a,b){A.k(this).c.a(b)
if(t.f.a(a[b])!=null)return!1
a[b]=this.aI(b)
return!0},
c8(){this.r=this.r+1&1073741823},
aI(a){var s,r=this,q=new A.e0(A.k(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c8()
return q},
bf(a){return J.aC(a)&1073741823},
bi(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a9(a[r].a,b))return r
return-1},
$ijE:1}
A.e0.prototype={}
A.az.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.h(A.X(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$ix:1}
A.v.prototype={
gt(a){return new A.Z(a,this.gk(a),A.ao(a).h("Z<v.E>"))},
G(a,b){return this.j(a,b)},
gB(a){return this.gk(a)===0},
gK(a){return!this.gB(a)},
gI(a){if(this.gk(a)===0)throw A.h(A.N())
return this.j(a,0)},
gW(a){if(this.gk(a)===0)throw A.h(A.N())
if(this.gk(a)>1)throw A.h(A.dl())
return this.j(a,0)},
q(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.a9(this.j(a,s),b))return!0
if(r!==this.gk(a))throw A.h(A.X(a))}return!1},
F(a,b){var s,r
A.ao(a).h("o(v.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.j(a,r)))return!0
if(s!==this.gk(a))throw A.h(A.X(a))}return!1},
v(a,b){var s
if(this.gk(a)===0)return""
s=A.iJ("",a,b)
return s.charCodeAt(0)==0?s:s},
ae(a){return this.v(a,"")},
a6(a,b,c){var s=A.ao(a)
return new A.J(a,s.A(c).h("1(v.E)").a(b),s.h("@<v.E>").A(c).h("J<1,2>"))},
b_(a,b,c){var s=A.ao(a)
return new A.aH(a,s.A(c).h("d<1>(v.E)").a(b),s.h("@<v.E>").A(c).h("aH<1,2>"))},
S(a,b){return A.ad(a,b,null,A.ao(a).h("v.E"))},
m(a,b){var s
A.ao(a).h("v.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.u(a,s,b)},
aw(a,b){return new A.aF(a,A.ao(a).h("@<v.E>").A(b).h("aF<1,2>"))},
cI(a,b,c,d){var s,r,q=A.ao(a)
q.h("v.E?").a(d)
s=d==null?q.h("v.E").a(d):d
A.bI(b,c,this.gk(a))
for(r=b;r<c;++r)this.u(a,r,s)},
n(a){return A.iB(a,"[","]")}}
A.M.prototype={
P(a,b){var s,r,q,p=A.k(this)
p.h("~(M.K,M.V)").a(b)
for(s=this.gN(),s=s.gt(s),p=p.h("M.V");s.i();){r=s.gl()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
ga3(){return this.gN().a6(0,new A.ey(this),A.k(this).h("a2<M.K,M.V>"))},
U(a){return this.gN().q(0,a)},
gk(a){var s=this.gN()
return s.gk(s)},
gB(a){var s=this.gN()
return s.gB(s)},
gK(a){var s=this.gN()
return!s.gB(s)},
n(a){return A.iF(this)},
$iP:1}
A.ey.prototype={
$1(a){var s=this.a,r=A.k(s)
r.h("M.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("M.V").a(s)
return new A.a2(a,s,r.h("a2<M.K,M.V>"))},
$S(){return A.k(this.a).h("a2<M.K,M.V>(M.K)")}}
A.ez.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.p(a)
r.a=(r.a+=s)+": "
s=A.p(b)
r.a+=s},
$S:13}
A.b1.prototype={
gB(a){return this.gk(this)===0},
gK(a){return this.gk(this)!==0},
E(a,b){var s
for(s=J.A(A.k(this).h("d<1>").a(b));s.i();)this.m(0,s.gl())},
gW(a){var s,r=this
if(r.gk(r)>1)throw A.h(A.dl())
s=r.gt(r)
if(!s.i())throw A.h(A.N())
return s.gl()},
n(a){return A.iB(this,"{","}")},
F(a,b){var s
A.k(this).h("o(1)").a(b)
for(s=this.gt(this);s.i();)if(b.$1(s.gl()))return!0
return!1},
S(a,b){return A.jP(this,b,A.k(this).c)},
gI(a){var s=this.gt(this)
if(!s.i())throw A.h(A.N())
return s.gl()},
G(a,b){var s,r
A.aq(b,"index")
s=this.gt(this)
for(r=b;s.i();){if(r===0)return s.gl();--r}throw A.h(A.dk(b,b-r,this,null,"index"))},
$in:1,
$id:1,
$idJ:1}
A.cN.prototype={
cF(a){var s,r,q,p=this,o=p.cn()
for(s=A.fC(p,p.r,A.k(p).c),r=s.$ti.c;s.i();){q=s.d
if(q==null)q=r.a(q)
if(!a.q(0,q))o.m(0,q)}return o}}
A.dZ.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.co(b):s}},
gk(a){return this.b==null?this.c.a:this.ao().length},
gB(a){return this.gk(0)===0},
gK(a){return this.gk(0)>0},
gN(){if(this.b==null){var s=this.c
return new A.S(s,A.k(s).h("S<1>"))}return new A.e_(this)},
U(a){if(this.b==null)return this.c.U(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
P(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.P(0,b)
s=o.ao()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.h2(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.h(A.X(o))}},
ao(){var s=t.g.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
co(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.h2(this.a[a])
return this.b[a]=s}}
A.e_.prototype={
gk(a){return this.a.gk(0)},
G(a,b){var s=this.a
if(s.b==null)s=s.gN().G(0,b)
else{s=s.ao()
if(!(b>=0&&b<s.length))return A.e(s,b)
s=s[b]}return s},
gt(a){var s=this.a
if(s.b==null){s=s.gN()
s=s.gt(s)}else{s=s.ao()
s=new J.bf(s,s.length,A.w(s).h("bf<1>"))}return s},
q(a,b){return this.a.U(b)}}
A.da.prototype={
cV(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",a1="Invalid base64 encoding length ",a2=a3.length
a5=A.bI(a4,a5,a2)
s=$.lf()
for(r=s.length,q=a4,p=q,o=null,n=-1,m=-1,l=0;q<a5;q=k){k=q+1
if(!(q<a2))return A.e(a3,q)
j=a3.charCodeAt(q)
if(j===37){i=k+2
if(i<=a5){if(!(k<a2))return A.e(a3,k)
h=A.hq(a3.charCodeAt(k))
g=k+1
if(!(g<a2))return A.e(a3,g)
f=A.hq(a3.charCodeAt(g))
e=h*16+f-(f&256)
if(e===37)e=-1
k=i}else e=-1}else e=j
if(0<=e&&e<=127){if(!(e>=0&&e<r))return A.e(s,e)
d=s[e]
if(d>=0){if(!(d<64))return A.e(a0,d)
e=a0.charCodeAt(d)
if(e===j)continue
j=e}else{if(d===-1){if(n<0){g=o==null?null:o.a.length
if(g==null)g=0
n=g+(q-p)
m=q}++l
if(j===61)continue}j=e}if(d!==-2){if(o==null){o=new A.a_("")
g=o}else g=o
g.a+=B.a.p(a3,p,q)
c=A.T(j)
g.a+=c
p=k
continue}}throw A.h(A.Y("Invalid base64 data",a3,q))}if(o!=null){a2=B.a.p(a3,p,a5)
a2=o.a+=a2
r=a2.length
if(n>=0)A.jp(a3,m,a5,n,l,r)
else{b=B.c.aD(r-1,4)+1
if(b===1)throw A.h(A.Y(a1,a3,a5))
while(b<4){a2+="="
o.a=a2;++b}}a2=o.a
return B.a.a4(a3,a4,a5,a2.charCodeAt(0)==0?a2:a2)}a=a5-a4
if(n>=0)A.jp(a3,m,a5,n,l,a)
else{b=B.c.aD(a,4)
if(b===1)throw A.h(A.Y(a1,a3,a5))
if(b>1)a3=B.a.a4(a3,a5,a5,b===2?"==":"=")}return a3}}
A.ej.prototype={}
A.bh.prototype={}
A.df.prototype={}
A.dh.prototype={}
A.ca.prototype={
n(a){var s=A.di(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.ds.prototype={
n(a){return"Cyclic error in JSON stringify"}}
A.dr.prototype={
aY(a,b){var s=A.nE(a,this.gcE().a)
return s},
aZ(a,b){var s=A.mz(a,this.gcG().b,null)
return s},
gcG(){return B.X},
gcE(){return B.W}}
A.ev.prototype={}
A.eu.prototype={}
A.fA.prototype={
bW(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.a.p(a,r,q)
r=q+1
o=A.T(92)
s.a+=o
o=A.T(117)
s.a+=o
o=A.T(100)
s.a+=o
o=p>>>8&15
o=A.T(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.T(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.T(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.a.p(a,r,q)
r=q+1
o=A.T(92)
s.a+=o
switch(p){case 8:o=A.T(98)
s.a+=o
break
case 9:o=A.T(116)
s.a+=o
break
case 10:o=A.T(110)
s.a+=o
break
case 12:o=A.T(102)
s.a+=o
break
case 13:o=A.T(114)
s.a+=o
break
default:o=A.T(117)
s.a+=o
o=A.T(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.T(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.T(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.a.p(a,r,q)
r=q+1
o=A.T(92)
s.a+=o
o=A.T(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.a.p(a,r,m)},
aH(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.h(new A.ds(a,null))}B.b.m(s,a)},
aC(a){var s,r,q,p,o=this
if(o.bV(a))return
o.aH(a)
try{s=o.b.$1(a)
if(!o.bV(s)){q=A.jC(a,null,o.gbn())
throw A.h(q)}q=o.a
if(0>=q.length)return A.e(q,-1)
q.pop()}catch(p){r=A.aU(p)
q=A.jC(a,r,o.gbn())
throw A.h(q)}},
bV(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.n.n(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bW(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aH(a)
q.d9(a)
s=q.a
if(0>=s.length)return A.e(s,-1)
s.pop()
return!0}else if(t.eO.b(a)){q.aH(a)
r=q.da(a)
s=q.a
if(0>=s.length)return A.e(s,-1)
s.pop()
return r}else return!1},
d9(a){var s,r,q=this.c
q.a+="["
s=J.V(a)
if(s.gK(a)){this.aC(s.j(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.aC(s.j(a,r))}}q.a+="]"},
da(a){var s,r,q,p,o,n,m=this,l={}
if(a.gB(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.du(s,null,!1,t.W)
q=l.a=0
l.b=!0
a.P(0,new A.fB(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bW(A.m(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.e(r,n)
m.aC(r[n])}p.a+="}"
return!0}}
A.fB.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.u(s,r.a++,a)
B.b.u(s,r.a++,b)},
$S:13}
A.fz.prototype={
gbn(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.dR.prototype={}
A.fb.prototype={
cD(a){var s,r,q,p,o=a.length,n=A.bI(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.fQ(r)
if(q.ck(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.e(a,p)
q.aU()}return new Uint8Array(r.subarray(0,A.n8(0,q.b,s)))}}
A.fQ.prototype={
aU(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.ag(q)
s=q.length
if(!(p<s))return A.e(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.e(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.e(q,p)
q[p]=189},
cB(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.ag(r)
o=r.length
if(!(q<o))return A.e(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.e(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.e(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.e(r,p)
r[p]=s&63|128
return!0}else{n.aU()
return!1}},
ck(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.e(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.e(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.ag(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.e(a,m)
if(k.cB(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.aU()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.ag(s)
if(!(m<q))return A.e(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.ag(s)
if(!(m<q))return A.e(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.e(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.e(s,m)
s[m]=n&63|128}}}return o}}
A.fO.prototype={
$2(a,b){var s,r
A.m(a)
if(typeof b=="string")this.a.set(a,b)
else if(b==null)this.a.set(a,"")
else for(s=J.A(t.R.a(b)),r=this.a;s.i();){b=s.gl()
if(typeof b=="string")r.append(a,b)
else if(b==null)r.append(a,"")
else A.cX(b)}},
$S:14}
A.bi.prototype={
V(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.bi)if(this.a===b.a)s=this.b===b.b
return s},
gC(a){return A.eT(this.a,this.b,B.i,B.i)},
Z(a,b){var s
t.dy.a(b)
s=B.c.Z(this.a,b.a)
if(s!==0)return s
return B.c.Z(this.b,b.b)},
n(a){var s=this,r=A.lN(A.jK(s)),q=A.dg(A.jJ(s)),p=A.dg(A.jI(s)),o=A.dg(A.ma(s)),n=A.dg(A.mc(s)),m=A.dg(A.md(s)),l=A.jx(A.mb(s)),k=s.b,j=k===0?"":A.jx(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$iai:1}
A.aX.prototype={
V(a,b){if(b==null)return!1
return b instanceof A.aX&&this.a===b.a},
gC(a){return B.c.gC(this.a)},
Z(a,b){return B.c.Z(this.a,t.fu.a(b).a)},
n(a){var s,r,q,p=this.a,o=p%36e8,n=B.c.bt(o,6e7)
o%=6e7
s=n<10?"0":""
r=B.c.bt(o,1e6)
q=r<10?"0":""
return""+(p/36e8|0)+":"+s+n+":"+q+r+"."+B.a.cW(B.c.n(o%1e6),6,"0")},
$iai:1}
A.fj.prototype={
n(a){return this.cg()}}
A.G.prototype={
ga8(){return A.m9(this)}}
A.d7.prototype={
n(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.di(s)
return"Assertion failed"}}
A.aN.prototype={}
A.at.prototype={
gaK(){return"Invalid argument"+(!this.a?"(s)":"")},
gaJ(){return""},
n(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.p(p),n=s.gaK()+q+o
if(!s.a)return n
return n+s.gaJ()+": "+A.di(s.gb3())},
gb3(){return this.b}}
A.co.prototype={
gb3(){return A.kr(this.b)},
gaK(){return"RangeError"},
gaJ(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.p(q):""
else if(q==null)s=": Not greater than or equal to "+A.p(r)
else if(q>r)s=": Not in inclusive range "+A.p(r)+".."+A.p(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.p(r)
return s}}
A.dj.prototype={
gb3(){return A.E(this.b)},
gaK(){return"RangeError"},
gaJ(){if(A.E(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.cx.prototype={
n(a){return"Unsupported operation: "+this.a}}
A.dN.prototype={
n(a){return"UnimplementedError: "+this.a}}
A.bJ.prototype={
n(a){return"Bad state: "+this.a}}
A.de.prototype={
n(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.di(s)+"."}}
A.dE.prototype={
n(a){return"Out of Memory"},
ga8(){return null},
$iG:1}
A.cu.prototype={
n(a){return"Stack Overflow"},
ga8(){return null},
$iG:1}
A.fk.prototype={
n(a){return"Exception: "+this.a}}
A.aI.prototype={
n(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.a.p(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.e(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.e(e,n)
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
k=""}return g+l+B.a.p(e,i,j)+k+"\n"+B.a.b8(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.p(f)+")"):g}}
A.d.prototype={
aw(a,b){return A.jv(this,A.k(this).h("d.E"),b)},
a6(a,b,c){var s=A.k(this)
return A.eA(this,s.A(c).h("1(d.E)").a(b),s.h("d.E"),c)},
d8(a,b){var s=A.k(this)
return new A.z(this,s.h("o(d.E)").a(b),s.h("z<d.E>"))},
b_(a,b,c){var s=A.k(this)
return new A.aH(this,s.A(c).h("d<1>(d.E)").a(b),s.h("@<d.E>").A(c).h("aH<1,2>"))},
q(a,b){var s
for(s=this.gt(this);s.i();)if(J.a9(s.gl(),b))return!0
return!1},
cL(a,b,c,d){var s,r
d.a(b)
A.k(this).A(d).h("1(1,d.E)").a(c)
for(s=this.gt(this),r=b;s.i();)r=c.$2(r,s.gl())
return r},
ac(a,b){var s
A.k(this).h("o(d.E)").a(b)
for(s=this.gt(this);s.i();)if(!b.$1(s.gl()))return!1
return!0},
v(a,b){var s,r,q=this.gt(this)
if(!q.i())return""
s=J.aV(q.gl())
if(!q.i())return s
if(b.length===0){r=s
do r+=J.aV(q.gl())
while(q.i())}else{r=s
do r=r+b+J.aV(q.gl())
while(q.i())}return r.charCodeAt(0)==0?r:r},
ae(a){return this.v(0,"")},
F(a,b){var s
A.k(this).h("o(d.E)").a(b)
for(s=this.gt(this);s.i();)if(b.$1(s.gl()))return!0
return!1},
gk(a){var s,r=this.gt(this)
for(s=0;r.i();)++s
return s},
gB(a){return!this.gt(this).i()},
gK(a){return!this.gB(this)},
S(a,b){return A.jP(this,b,A.k(this).h("d.E"))},
gI(a){var s=this.gt(this)
if(!s.i())throw A.h(A.N())
return s.gl()},
gW(a){var s,r=this.gt(this)
if(!r.i())throw A.h(A.N())
s=r.gl()
if(r.i())throw A.h(A.dl())
return s},
G(a,b){var s,r
A.aq(b,"index")
s=this.gt(this)
for(r=b;s.i();){if(r===0)return s.gl();--r}throw A.h(A.dk(b,b-r,this,null,"index"))},
n(a){return A.m_(this,"(",")")}}
A.cC.prototype={
G(a,b){var s=this.a
if(0>b||b>=s)A.a4(A.dk(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.a2.prototype={
n(a){return"MapEntry("+A.p(this.a)+": "+A.p(this.b)+")"}}
A.R.prototype={
gC(a){return A.q.prototype.gC.call(this,0)},
n(a){return"null"}}
A.q.prototype={$iq:1,
V(a,b){return this===b},
gC(a){return A.cn(this)},
n(a){return"Instance of '"+A.dH(this)+"'"},
gL(a){return A.o8(this)},
toString(){return this.n(this)}}
A.e5.prototype={
n(a){return""},
$iar:1}
A.a_.prototype={
gk(a){return this.a.length},
n(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$imi:1}
A.fa.prototype={
$2(a,b){throw A.h(A.Y("Illegal IPv6 address, "+a,this.a,b))},
$S:28}
A.cU.prototype={
gbu(){var s,r,q,p,o=this,n=o.w
if(n===$){s=o.a
r=s.length!==0?s+":":""
q=o.c
p=q==null
if(!p||s==="file"){s=r+"//"
r=o.b
if(r.length!==0)s=s+r+"@"
if(!p)s+=q
r=o.d
if(r!=null)s=s+":"+A.p(r)}else s=r
s+=o.e
r=o.f
if(r!=null)s=s+"?"+r
r=o.r
if(r!=null)s=s+"#"+r
n=o.w=s.charCodeAt(0)==0?s:s}return n},
gC(a){var s,r=this,q=r.y
if(q===$){s=B.a.gC(r.gbu())
r.y!==$&&A.bd()
r.y=s
q=s}return q},
gbU(){return this.b},
gb0(){var s=this.c
if(s==null)return""
if(B.a.D(s,"[")&&!B.a.M(s,"v",1))return B.a.p(s,1,s.length-1)
return s},
gaB(){var s=this.d
return s==null?A.k9(this.a):s},
gbO(){var s=this.f
return s==null?"":s},
gbB(){var s=this.r
return s==null?"":s},
bP(a){var s,r,q,p,o,n,m,l,k,j=this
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
if(m&&!B.a.D(n,"/"))n="/"+n
l=n
k=A.fL(null,0,0,a)
return A.fJ(s,q,o,p,l,k,j.r)},
gbC(){return this.c!=null},
gbG(){return this.f!=null},
gbD(){return this.r!=null},
n(a){return this.gbu()},
V(a,b){var s,r,q,p=this
if(b==null)return!1
if(p===b)return!0
s=!1
if(t.dD.b(b))if(p.a===b.gaE())if(p.c!=null===b.gbC())if(p.b===b.gbU())if(p.gb0()===b.gb0())if(p.gaB()===b.gaB())if(p.e===b.gbM()){r=p.f
q=r==null
if(!q===b.gbG()){if(q)r=""
if(r===b.gbO()){r=p.r
q=r==null
if(!q===b.gbD()){s=q?"":r
s=s===b.gbB()}}}}return s},
$idP:1,
gaE(){return this.a},
gbM(){return this.e}}
A.fK.prototype={
$1(a){return A.fP(64,A.m(a),B.m,!1)},
$S:1}
A.fN.prototype={
$2(a,b){var s=this.b,r=this.a
s.a+=r.a
r.a="&"
r=A.fP(1,a,B.m,!0)
r=s.a+=r
if(b!=null&&b.length!==0){s.a=r+"="
r=A.fP(1,b,B.m,!0)
s.a+=r}},
$S:48}
A.fM.prototype={
$2(a,b){var s,r
A.m(a)
if(b==null||typeof b=="string")this.a.$2(a,A.cX(b))
else for(s=J.A(t.R.a(b)),r=this.a;s.i();)r.$2(a,A.m(s.gl()))},
$S:14}
A.f9.prototype={
gbT(){var s,r,q,p,o=this,n=null,m=o.c
if(m==null){m=o.b
if(0>=m.length)return A.e(m,0)
s=o.a
m=m[0]+1
r=B.a.ad(s,"?",m)
q=s.length
if(r>=0){p=A.cV(s,r+1,q,256,!1,!1)
q=r}else p=n
m=o.c=new A.dW("data","",n,n,A.cV(s,m,q,128,!1,!1),p,n)}return m},
n(a){var s,r=this.b
if(0>=r.length)return A.e(r,0)
s=this.a
return r[0]===-1?"data:"+s:s}}
A.e1.prototype={
gbC(){return this.c>0},
gbF(){return this.c>0&&this.d+1<this.e},
gbG(){return this.f<this.r},
gbD(){return this.r<this.a.length},
gaE(){var s=this.w
return s==null?this.w=this.cc():s},
cc(){var s,r=this,q=r.b
if(q<=0)return""
s=q===4
if(s&&B.a.D(r.a,"http"))return"http"
if(q===5&&B.a.D(r.a,"https"))return"https"
if(s&&B.a.D(r.a,"file"))return"file"
if(q===7&&B.a.D(r.a,"package"))return"package"
return B.a.p(r.a,0,q)},
gbU(){var s=this.c,r=this.b+3
return s>r?B.a.p(this.a,r,s-1):""},
gb0(){var s=this.c
return s>0?B.a.p(this.a,s,this.d):""},
gaB(){var s,r=this
if(r.gbF())return A.eb(B.a.p(r.a,r.d+1,r.e))
s=r.b
if(s===4&&B.a.D(r.a,"http"))return 80
if(s===5&&B.a.D(r.a,"https"))return 443
return 0},
gbM(){return B.a.p(this.a,this.e,this.f)},
gbO(){var s=this.f,r=this.r
return s<r?B.a.p(this.a,s+1,r):""},
gbB(){var s=this.r,r=this.a
return s<r.length?B.a.T(r,s+1):""},
bP(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
t.h.a(a)
s=i.gaE()
r=s==="file"
q=i.c
p=q>0?B.a.p(i.a,i.b+3,q):""
o=i.gbF()?i.gaB():h
q=i.c
if(q>0)n=B.a.p(i.a,q,i.d)
else n=p.length!==0||o!=null||r?"":h
q=i.a
m=B.a.p(q,i.e,i.f)
if(!r)l=n!=null&&m.length!==0
else l=!0
if(l&&!B.a.D(m,"/"))m="/"+m
k=A.fL(h,0,0,a)
l=i.r
j=l<q.length?B.a.T(q,l+1):h
return A.fJ(s,p,n,o,m,k,j)},
gC(a){var s=this.x
return s==null?this.x=B.a.gC(this.a):s},
V(a,b){if(b==null)return!1
if(this===b)return!0
return t.dD.b(b)&&this.a===b.n(0)},
n(a){return this.a},
$idP:1}
A.dW.prototype={}
A.eR.prototype={
n(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ep.prototype={
$2(a,b){var s=t.V
this.a.a7(new A.en(s.a(a)),new A.eo(s.a(b)),t.W)},
$S:56}
A.en.prototype={
$1(a){var s=this.a
s.call(s,a)
return a},
$S:20}
A.eo.prototype={
$2(a,b){var s=A.na(A.b5(a),t.l.a(b)),r=this.a
r.call(r,s)
return s},
$S:21}
A.hJ.prototype={
$1(a){return this.a.aW(this.b.h("0/?").a(a))},
$S:7}
A.hK.prototype={
$1(a){if(a==null)return this.a.bA(new A.eR(a===undefined))
return this.a.bA(a)},
$S:7}
A.h9.prototype={
$1(a){return B.a.H(A.m(a)).length!==0},
$S:0}
A.hw.prototype={
$1(a){var s
A.m(a)
if(a.length!==0){s=$.jf()
s=!s.b.test(a)}else s=!1
return s},
$S:0}
A.hV.prototype={
$1(a){var s,r=this.a,q=A.c("(^|\\s)"+A.bA(A.m(a))+"(\\s|$)",!0,!1,!1).O(r)
if(q==null)return!1
r=B.a.J(B.a.a4(r,q.b.index,q.ga2()," "),A.c("\\s+",!0,!1,!1))
s=A.w(r)
return new A.z(r,s.h("o(1)").a(new A.hU()),s.h("z<1>")).ac(0,$.jf().gbE())},
$S:0}
A.hU.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.hW.prototype={
$1(a){return a===B.n.d0(a)?""+B.n.d_(a):A.p(a)},
$S:22}
A.h4.prototype={
$1(a){return'openfda.generic_name:"'+A.m(a)+'"'},
$S:1}
A.h5.prototype={
$1(a){return'openfda.generic_name.exact:"'+A.m(a)+'"'},
$S:1}
A.h6.prototype={
$1(a){return'openfda.route.exact:"'+A.m(a)+'"'},
$S:1}
A.i3.prototype={
$1(a){var s=t.g.a(this.a.j(0,a))
return A.m(J.bX(s==null?B.ab:s))},
$S:1}
A.h8.prototype={
$1(a){var s=a.j(0,1)
s.toString
return s},
$S:2}
A.id.prototype={
$1(a){return J.iy(t.a.a(a),new A.ib())},
$S:4}
A.ib.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.ie.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.ip.prototype={
$1(a){return J.d6(t.cs.a(a),A.kM(),t.N).v(0,"\\s*")},
$S:25}
A.ic.prototype={
$1(a){var s=A.c("[^a-z0-9]",!0,!1,!1)
return A.l(a.toLowerCase(),s,"")},
$S:1}
A.ij.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a.$1(a)
if(k.length>25){s=this.b.a
s=B.a.q(s.charCodeAt(0)==0?s:s,k)}else s=!1
if(s)return!0
s=B.a.J(a.toLowerCase(),A.c("[^a-z0-9.%]+",!0,!1,!1))
r=A.w(s)
q=r.h("J<1,a>")
q=new A.J(s,r.h("a(1)").a(new A.ik()),q).bZ(0,q.h("o(y.E)").a(new A.il()))
p=A.F(q,q.$ti.h("d.E"))
s=A.f([],t.s)
for(r=A.w(p),q=r.c,r=r.h("a7<1>"),o=0;o+4<=p.length;++o){n=new A.a7(p,o,null,r)
n.a0(p,o,null,q)
s.push(n.bQ(0,4).v(0," "))}r=this.c
m=new A.z(s,t.Q.a(new A.im(r)),t.U)
l=s.length>=12&&m.gk(0)<=4&&!m.F(0,new A.io())
r.E(0,s)
return l},
$S:0}
A.ik.prototype={
$1(a){var s
A.m(a)
s=A.c("\\.$",!0,!1,!1)
return A.l(a,s,"")},
$S:1}
A.il.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.im.prototype={
$1(a){return!this.a.q(0,A.m(a))},
$S:0}
A.io.prototype={
$1(a){var s
A.m(a)
s=A.c("\\d|\\b(no|not|never|avoid|only|unless|except)\\b",!0,!1,!1)
return s.b.test(a)},
$S:0}
A.ii.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
for(s=t.N,r=A.c6(B.a.J(A.iW(a0),A.c("\\s*[\u2022\u25cf\u25aa\u25e6\u25a0\\uF000-\\uF0FF]\\s*",!0,!1,!1)),0,s),q=J.A(r.a),p=r.b,r=new A.a5(q,p,A.k(r).h("a5<1>")),o=a.d,n=t.ec,m=t.z,l=a.c,k=a.a,j=a.b,i=t.s;r.i();){h=r.c
h=h>=0?new A.i(p+h,q.gl()):A.a4(A.N())
g=A.f([],i)
for(f=B.a.J(B.a.H(h.b),A.c("(?<=[a-z0-9)%][.!?])\\s+(?=[A-Z])",!0,!1,!1)),e=f.length,d=0;d<f.length;f.length===e||(0,A.C)(f),++d){c=f[d]
if(J.ah(k.$1(c))>2&&!j.$1(c))g.push(B.a.H(c))}for(f=g.length,d=0;e=g.length,d<e;g.length===f||(0,A.C)(g),++d){e=A.p(k.$1(g[d]))+"|"
l.a+=e}if(h.a>0){if(e!==0)B.b.m(o,A.H(["li",B.b.v(g," ")],s,m))}else for(b=0;b<g.length;b+=2){h=new A.a7(g,b,null,n)
h.a0(g,b,null,s)
B.b.m(o,A.H(["p",h.bQ(0,2).v(0," ")],s,m))}}},
$S:15}
A.ig.prototype={
$1(a){t.F.a(a)
return new A.i(a.b.index,a.ga2())},
$S:27}
A.ih.prototype={
$1(a){var s
A.m(a)
s=A.c("[.:\u2022\\u0003]",!0,!1,!1)
return s.b.test(a)},
$S:0}
A.eB.prototype={
d4(){return A.H(["id",this.a,"salt",this.b,"brands",B.d,"form",this.d,"doses",B.d,"days",B.a9,"food","","allergyGroup",null,"sosEn","","sosHi","","fixedEn","","fixedHi",""],t.N,t.z)}}
A.hv.prototype={
$2(a,b){A.E(a)
A.E(b)
return a<b?a:b},
$S:16}
A.hj.prototype={
$1(a){return A.p(a.j(0,1))+" "+A.p(a.j(0,2))},
$S:2}
A.eG.prototype={
gb1(){var s,r=this,q=r.d
if(q===$){s=A.ob(r.a)
r.d!==$&&A.bd()
r.d=s
q=s}return q},
c1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=A.f([],t.eL)
for(s=B.p.ga3(),r=s.$ti,s=new A.aA(s.a(),r.h("aA<1>")),q=t.N,r=r.c;s.i();){p=s.b
if(p==null)p=r.a(p)
a.push(new A.i(p.a,A.c("\\b("+J.d6(p.b,new A.eK(),q).v(0,"|")+")",!0,!1,!1)))}for(s=A.c6(b.a,0,q),r=J.A(s.a),q=s.b,s=new A.a5(r,q,A.k(s).h("a5<1>")),p=b.f,o=b.e,n=b.c,m=t.t,l=b.b;s.i();){k=s.c
k=k>=0?new A.i(q+k,r.gl()):A.a4(A.N())
j=k.a
i=k.b
h=A.bW(i)
k=B.a.J(A.e8(h),A.c("[^a-z0-9.]+",!0,!1,!1))
g=A.w(k)
f=g.h("z<1>")
e=new A.z(k,g.h("o(1)").a(new A.eL()),f)
for(k=A.ex(f.h("d.E")),k.E(0,e),g=A.k(k),f=new A.az(k,k.r,g.h("az<1>")),f.c=k.e,g=g.c;f.i();){k=f.d
if(k==null)k=g.a(k)
d=l.j(0,k)
if(d==null){d=A.f([],m)
l.u(0,k,d)
k=d}else k=d
B.b.m(k,j)}for(k=a.length,c=0;c<a.length;a.length===k||(0,A.C)(a),++c){g=a[c]
if(!g.b.b.test(h))continue
for(g=J.A(g.a);g.i();){f=g.gl()
d=n.j(0,f)
if(d==null){d=A.f([],m)
n.u(0,f,d)
f=d}else f=d
B.b.m(f,j)}}k=A.c(" and |[+,&]",!1,!1,!1)
B.b.m(o,k.b.test(i))
B.b.m(p,e.gk(0))}},
bm(a){var s=A.a1(t.S,t.c),r=new A.eH(s),q=A.c("\\d",!0,!1,!1),p=!q.b.test(a),o=p&&a.length>=5
this.c.P(0,new A.eI(a,r,o))
this.b.P(0,new A.eJ(a,r,p,o))
return s},
cJ(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="\\blow (blood )?(sugar|bp|pressure)\\b|\\bhypogly|\\bhypotens",e={},d=B.a.J(A.e8(A.bW(a0)),A.c("[^a-z0-9.]+",!0,!1,!1)),c=A.w(d),b=c.h("z<1>"),a=A.F(new A.z(d,c.h("o(1)").a(new A.eM()),b),b.h("d.E"))
d=A.w(a)
c=d.h("z<1>")
s=A.F(new A.z(a,d.h("o(1)").a(new A.eN()),c),c.h("d.E"))
if(s.length!==0)a=s
if(B.b.ae(a).length<3)return B.eC
r=g.aq(a)
e.a=r
q=A.jc(a0)
d=A.c(f,!0,!1,!1)
if(d.b.test(q)){e.a=B.q
d=B.q}else d=r
if(d.gB(d)&&a.length>1){p=A.kU(q,g.gb1())
c=A.c("\\b\\d+(\\.\\d+)?\\b",!0,!1,!1).Y(0,q)
b=t.N
o=A.k(c)
o=A.eA(c,o.h("a(d.E)").a(new A.eO()),o.h("d.E"),b)
n=A.ml(o,2,A.k(o).h("d.E"))
if(p.length!==0){if(!n.gB(0)){d=A.F(p,b)
B.b.E(d,n)
r=g.aq(d)
e.a=r
d=r}if(d.gB(d)){r=g.aq(p)
e.a=r
d=r}if(d.gB(d)){d=A.a1(t.S,t.c)
for(c=p.length,m=0;m<p.length;p.length===c||(0,A.C)(p),++m)d.E(0,g.bm(p[m]))
e.a=d}}else{c=A.c(f,!0,!1,!1)
if(!c.b.test(q)){c=A.c(u.r,!1,!1,!1)
c=!c.b.test(a0)&&!B.b.q(A.kH(a0),"allergy to a medicine")}else c=!1
if(c){l=A.m7(q).b
if(l!=null){r=g.aq(A.f([l],t.s))
e.a=r
d=r}}}}d=d.gN()
k=A.F(d,A.k(d).h("d.E"))
B.b.aj(k,new A.eP(g,new A.eQ(e,g)))
d=A.f([],t.eW)
for(c=A.ad(k,0,A.aT(a1,"count",t.S),A.w(k).c),b=c.$ti,c=new A.Z(c,c.gk(0),b.h("Z<y.E>")),o=g.a,j=J.V(o),b=b.h("y.E");c.i();){i=c.d
if(i==null)i=b.a(i)
h=j.j(o,i)
d.push(new A.cJ(e.a.j(0,i).b,h))}return new A.bN(d,k.length)},
aq(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.a.a(a)
for(s=a.length,r=t.S,q=t.c,p=null,o=0;o<a.length;a.length===s||(0,A.C)(a),++o){n=this.bm(a[o])
if(p==null)p=n
else{m=A.a1(r,q)
for(l=new A.bm(p,p.r,p.e,A.k(p).h("bm<1,2>"));l.i();){k=l.d
j=k.a
i=k.b
h=n.j(0,j)
if(h!=null){k=h.a
g=i.b||h.b
m.u(0,j,new A.i(i.a+k,g))}}p=m}}return p==null?B.q:p}}
A.eK.prototype={
$1(a){return A.bA(A.bW(A.m(a)))},
$S:1}
A.eL.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.eH.prototype={
$3(a,b,c){var s,r,q,p
for(s=J.A(t.I.a(a)),r=this.a;s.i();){q=s.gl()
p=r.j(0,q)
p=p==null?null:p.a
if((p==null?0:p)<b)r.u(0,q,new A.i(b,c))}},
$S:29}
A.eI.prototype={
$2(a,b){var s,r,q=this
A.m(a)
t.I.a(b)
s=q.a
r=!0
if(a!==s)if(a!==s+"s")r=a.length>3&&B.a.D(s,a)
if(r)q.b.$3(b,11,!1)
else{if(q.c){if(0>=a.length)return A.e(a,0)
r=a[0]
if(0>=s.length)return A.e(s,0)
s=r===s[0]&&A.ec(s,a)<=1}else s=!1
if(s)q.b.$3(b,2,!0)}},
$S:11}
A.eJ.prototype={
$2(a,b){var s,r,q,p,o,n=this
A.m(a)
t.I.a(b)
s=n.a
if(a===s)n.b.$3(b,10,!1)
else if(n.c&&B.a.D(a,s))n.b.$3(b,7,!1)
else{if(n.d){r=a.length
if(0>=r)return A.e(a,0)
q=a[0]
p=s.length
if(0>=p)return A.e(s,0)
r=q===s[0]&&Math.abs(r-p)<=2}else r=!1
if(r){o=A.ec(s,a)
if(o<=1)n.b.$3(b,4,!0)
else if(o===2&&s.length>=6)n.b.$3(b,3,!0)}}},
$S:11}
A.eM.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.eN.prototype={
$1(a){return!B.I.q(0,A.m(a))},
$S:0}
A.eO.prototype={
$1(a){var s=t.F.a(a).b
if(0>=s.length)return A.e(s,0)
s=s[0]
s.toString
return s},
$S:31}
A.eQ.prototype={
$1(a){var s=this.a.a.j(0,a).a,r=this.b.e
if(!(a>=0&&a<r.length))return A.e(r,a)
return s+(r[a]?0:2)},
$S:32}
A.eP.prototype={
$2(a,b){var s,r,q,p,o
A.E(a)
A.E(b)
s=this.b
r=J.jl(s.$1(b),s.$1(a))
if(r!==0)return r
s=this.a.f
q=s.length
if(!(a>=0&&a<q))return A.e(s,a)
p=s[a]
if(!(b>=0&&b<q))return A.e(s,b)
o=B.c.Z(p,s[b])
return o!==0?o:B.c.Z(a,b)},
$S:16}
A.iu.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=J.A(t.a.a(a)),r=this.a;s.i();){q=A.c("^(=+) "+A.bA(s.gl())+" =+$",!1,!1,!0).O(r)
if(q==null)continue
p=q.b
o=B.a.T(r,p.index+p[0].length)
if(1>=p.length)return A.e(p,1)
n=A.c("^={2,"+p[1].length+"} [^=]",!0,!1,!0).O(o)
p=n==null?null:n.b.index
p=B.a.p(o,0,p==null?o.length:p)
m=A.c("^=+.*=+$",!0,!1,!0)
l=B.a.H(A.l(p,m,""))
if(l.length!==0)return l}return null},
$S:33}
A.it.prototype={
$1(a){var s,r,q,p,o,n=A.f([],t.gE)
for(s=a.split("\n"),r=s.length,q=t.N,p=0;p<r;++p){o=B.a.H(s[p])
if(o.length!==0)n.push(A.H(["p",o],q,q))}return n},
$S:34}
A.b0.prototype={
cg(){return"Ruling."+this.b}}
A.aw.prototype={
gd3(){switch(this.a.a){case 0:var s="Prohibited in India"
break
case 1:s="Not allowed at this patient's age"
break
case 2:s="Regulatory status needs verification"
break
case 3:s="Allowed in India only with conditions"
break
default:s=null}return s}}
A.br.prototype={}
A.fY.prototype={
$0(){return A.f([],t.k)},
$S:35}
A.fV.prototype={
$1(a){return a.gbI()},
$S:17}
A.fX.prototype={
$1(a){return a.gbK()},
$S:17}
A.b2.prototype={
c2(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=" ",a5="^[\\s/-]+|[\\s/-]+$",a6=A.c("s\\(\\+\\)[ -]*",!0,!1,!1)
a6=A.l(this.a,a6,"")
s=A.c("\\([^)]*\\)",!0,!1,!1)
a6=A.l(a6,s,a4)
s=A.c("\\beq\\.? ?to .*?(?=\\+|$)",!0,!1,!1)
r=A.l(a6,s,a4)
q=A.f([],t.p)
for(a6=B.a.J(r,$.lh()),s=a6.length,p=0;p<a6.length;a6.length===s||(0,A.C)(a6),++p){o=a6[p]
n=$.li().O(o)
if(n==null)m=null
else{n=n.b
if(0>=n.length)return A.e(n,0)
n=n[0]
m=n}if(m==null)m=""
n=$.je()
n=A.l(o,n,a4)
l=m.length===0?"#":m
n=A.ja(n,l,"#",0)
l=$.lg()
n=A.l(n,l,a4)
n=A.l(n,"#",m)
l=A.c("[.:]+",!0,!1,!1)
n=A.l(n,l,a4)
l=A.c("\\s+",!0,!1,!1)
n=A.l(n,l,a4)
l=A.c(a5,!0,!1,!1)
k=A.l(n,l,"")
if(k.length===0)continue
j=B.E.j(0,k)
if(j==null)j=k
if(j===k){n=$.ix()
n=!n.b.test(k)||B.a.q(k,"clavulan")}else n=!1
if(n){n=$.lw()
n=A.l(k,n,a4)
l=A.c("[.:]+",!0,!1,!1)
n=A.l(n,l,a4)
l=A.c("\\s+",!0,!1,!1)
n=A.l(n,l,a4)
l=A.c(a5,!0,!1,!1)
i=A.l(n,l,"")
if(i.length!==0){j=B.E.j(0,i)
if(j==null)j=i}}B.b.m(q,new A.t(j,k,o))}for(a6=q.length,s=this.b,n=t.c8,l=t.bv,h=this.c,g=t.u,p=0;p<q.length;q.length===a6||(0,A.C)(q),++p){f={}
e=q[p]
f.a=null
f.a=e.a
k=e.b
a7=new A.z(q,n.a(new A.fD(f)),l).gk(0)>1?k:f.a
if(B.b.q(s,a7))continue
B.b.m(s,a7)
d=$.je().O(e.c)
if(d!=null){e=d.b
if(2>=e.length)return A.e(e,2)
c=e[2]
A:{if("mg"===c){b=1
break A}if("g"===c||"gm"===c){b=1000
break A}b=0.001
break A}a=A.f([],g)
if(1>=e.length)return A.e(e,1)
e=e[1].split("/")
a0=e.length
a1=0
for(;a1<a0;++a1){a2=e[a1]
a3=A.c("\\d+(\\.\\d+)?",!0,!1,!1).O(a2).b
if(0>=a3.length)return A.e(a3,0)
a3=a3[0]
a3.toString
a.push(A.kO(a3)*b)}h.u(0,a7,a)}}B.b.ai(s)},
gbI(){var s,r=this,q=r.d
if(q===$){s=B.b.v(r.b,"+")
r.d!==$&&A.bd()
r.d=s
q=s}return q},
gbK(){var s,r,q,p,o=this,n=o.e
if(n===$){s=o.b
r=A.w(s)
q=r.h("J<1,a>")
s=A.F(new A.J(s,r.h("a(1)").a(new A.fE()),q),q.h("y.E"))
B.b.ai(s)
p=B.b.v(s,"+")
o.e!==$&&A.bd()
o.e=p
n=p}return n},
gah(){var s,r,q=this,p=q.f
if(p===$){s=A.c("\\b(sr|er|xr|pr|mr|sustained|extended|prolonged|modified|controlled)\\b",!0,!1,!1)
r=s.b.test(q.a)
q.f!==$&&A.bd()
q.f=r
p=r}return p},
gbJ(){var s,r,q=this,p=q.r
if(p===$){s=A.c("\\b(combikit|kit|combipack)\\b",!0,!1,!1)
r=s.b.test(q.a)
q.r!==$&&A.bd()
q.r=r
p=r}return p},
gR(){var s,r,q,p=this,o=p.w
if(o===$){s=A.c("\\b(injections?|infusion|vial|ampoule|intramuscular|intravenous|parenteral)\\b",!0,!1,!1)
r=p.a
if(s.b.test(r))q="injection"
else{s=A.c("\\b(eye|ophthalmic)\\b",!0,!1,!1)
if(s.b.test(r))q="eye"
else{s=A.c("\\b(ear|otic)\\b",!0,!1,!1)
if(s.b.test(r))s="ear"
else{s=A.c("\\b(soap)\\b",!0,!1,!1)
if(s.b.test(r))s="soap"
else{s=A.c("\\b(spray)\\b",!0,!1,!1)
if(s.b.test(r))s="spray"
else{s=A.c("\\b(cream|ointment|gel|lotion|shampoo|cutaneous|topical)\\b",!0,!1,!1)
if(s.b.test(r))s="skin"
else{s=A.c("\\b(suspension|syrup|liquid|solution|drops?|elixir|linctus)\\b",!0,!1,!1)
if(s.b.test(r))s="liquid"
else{s=A.c("\\b(dispersible|mouth dissolving|orodispersible)\\b",!0,!1,!1)
if(s.b.test(r))s="dispersible"
else{s=A.c("\\b(tablets?|tabs?)\\b",!0,!1,!1)
if(s.b.test(r))s="tablet"
else{s=A.c("\\b(capsules?|caps?)\\b",!0,!1,!1)
s=s.b.test(r)?"capsule":""}}}}}}}q=s}}p.w!==$&&A.bd()
o=p.w=q}return o},
gbL(){var s,r=this,q=r.x
if(q===$){s=B.b.q(B.aH,r.gR())
r.x!==$&&A.bd()
r.x=s
q=s}return q}}
A.fD.prototype={
$1(a){return t.bl.a(a).a===this.a.a},
$S:37}
A.fE.prototype={
$1(a){var s
A.m(a)
s=$.ix().O(a)
if(s==null)s=null
else{s=s.b
if(1>=s.length)return A.e(s,1)
s=s[1]}return s==null?a:s},
$S:1}
A.fZ.prototype={
$1(a){var s=this.a.c.j(0,A.m(a))
return(s==null?null:J.ah(s))!==1},
$S:0}
A.h_.prototype={
$2(a,b){var s
A.E(a)
t.q.a(b)
s=J.V(b)
return s.gk(b)>a?s.gk(b):a},
$S:38}
A.h0.prototype={
$1(a){var s=this.a
return new A.aJ(s,A.k(s).h("aJ<1,2>")).ac(0,new A.h1(A.E(a),this.b))},
$S:39}
A.h1.prototype={
$1(a){var s,r,q
t.d8.a(a)
s=a.b
r=J.V(s)
q=r.gk(s)===1?r.gW(s):A.lX(s,this.a,t.i)
if(q!=null){s=this.b.c.j(0,a.a)
s.toString
s=J.bY(s)
if(typeof s!=="number")return s.al()
s=Math.abs(s-q)<0.001}else s=!1
return s},
$S:61}
A.ha.prototype={
$0(){return A.k1(this.a)},
$S:41}
A.hL.prototype={
$5(a,b,c,d,e){return B.b.m(this.a,new A.aw(a,b,c,d,e))},
$S:42}
A.hQ.prototype={
$1(a){A.m(a)
return B.b.q(this.a.a.b,a)},
$S:0}
A.hR.prototype={
$1(a){t.a.a(a)
return B.b.F(this.a.a.b,J.lB(a))},
$S:4}
A.hO.prototype={
$1(a){var s
A.m(a)
s=$.ix().O(a)
if(s==null)s=null
else{s=s.b
if(0>=s.length)return A.e(s,0)
s=s[0]}return s===a},
$S:0}
A.hS.prototype={
$2(a,b){var s,r
t.q.a(b)
s=this.a
r=s.a.c.j(0,a)
if((r==null?null:J.ah(r))===1){s=s.a.c.j(0,a)
s.toString
s=J.d4(b,J.bY(s))}else s=!1
return s},
$S:43}
A.hM.prototype={
$6$adults$fits(a,b,c,d,e,f){var s,r,q
t.a.a(a)
if(this.a.a.b.length!==a.length||!B.b.ac(a,this.b))return
s=A.w(a)
r=new A.J(a,s.h("a(1)").a(new A.hN()),s.h("J<1,a>")).v(0," + ")
s=f?B.l:B.f
q=f?b:"The name does not show that it meets the conditions. "+b
this.d.$5(s,r,q,c,d)},
$5$fits(a,b,c,d,e){return this.$6$adults$fits(a,b,c,d,!1,e)},
$S:44}
A.hN.prototype={
$1(a){A.m(a)
if(0>=a.length)return A.e(a,0)
return a[0].toUpperCase()+B.a.T(a,1)},
$S:1}
A.hP.prototype={
$2(a,b){var s,r=t.eu
r.a(a)
r.a(b)
r=a.a
s=b.a
return r!==s?r.a-s.a:B.a.Z(b.e,a.e)},
$S:45}
A.hI.prototype={
$1(a){var s=B.B.j(0,a.j(0,0))
s.toString
return s},
$S:2}
A.h7.prototype={
$1(a){var s
A.m(a)
s=this.a
return a.length>3?B.a.D(s,a):s===a},
$S:0}
A.dv.prototype={}
A.eC.prototype={
$1(a){return A.m(a).length!==0},
$S:0}
A.eE.prototype={
$1(a){return B.I.q(0,a)||B.p.gN().F(0,new A.eF(a))},
$S:0}
A.eF.prototype={
$1(a){return A.kA(t.a.a(a),this.a)},
$S:4}
A.eD.prototype={
$1(a){return A.bA(A.bW(A.m(a)))},
$S:1}
A.i4.prototype={
$1(a){var s,r=a.j(0,2)
r.toString
s=A.eb(r)
if(s<=90)r=" low bp "
else r=s>=140?" high bp ":" bp "
return r},
$S:2}
A.i5.prototype={
$1(a){var s,r=a.j(0,1)
r.toString
s=A.eb(r)
if(s>=25&&s<70)r=" low blood sugar "
else r=s>=126?" high blood sugar ":" blood sugar "
return r},
$S:2}
A.i6.prototype={
$1(a){var s,r=B.fS.q(0,a.j(0,a.gb7()))?"low":"high"
if(a.j(0,1)==="pressure")s="blood pressure"
else{s=a.j(0,1)
s.toString
s=A.l(s,"glucose","sugar")}return r+" "+s},
$S:2}
A.i7.prototype={
$1(a){return"low "+(a.j(0,1)==="pressure"||a.j(0,1)==="bp"?"blood pressure":"sugar")},
$S:2}
A.i8.prototype={
$1(a){return(a.j(0,1)==="low"?"low":"high")+" blood sugar"},
$S:2}
A.i9.prototype={
$1(a){return A.p(a.j(0,2))+" "+A.p(a.j(0,1))},
$S:2}
A.ia.prototype={
$1(a){return A.p(a.j(0,1))+" pain"},
$S:2}
A.hF.prototype={
$1(a){return B.a.D(A.m(a),this.a)},
$S:0}
A.hG.prototype={
$1(a){var s,r,q,p,o
A.m(a)
s=a.length
if(0>=s)return A.e(a,0)
r=a[0]
q=this.a
p=q.length
if(0>=p)return A.e(q,0)
o=!1
if(r===q[0])if(Math.abs(s-p)<=2){s=A.ec(q,a)
s=s<=(p>8?2:1)}else s=o
else s=o
return s},
$S:0}
A.hC.prototype={
$1(a){var s=t.N
return A.lS(a.d2(new A.hD(),s),s)},
$S:46}
A.hD.prototype={
$1(a){return B.k.aZ(a,null)},
$S:47}
A.hx.prototype={
$1(a){return A.oA(J.d3(t.j.a(B.k.aY(A.m(a),null)),t.N))},
$S:15}
A.hy.prototype={
$1(a){return B.k.aZ(A.om(A.m(a)),null)},
$S:1}
A.hz.prototype={
$1(a){return B.k.aZ(A.oq(A.m(a)),null)},
$S:1}
A.hA.prototype={
$1(a){return this.a.$1(A.ed(A.m(a)))},
$S:18}
A.hB.prototype={
$1(a){return this.a.$1(A.hX(A.m(a)))},
$S:18}
A.hH.prototype={
$1(a){return A.m(a).toLowerCase()==="medicine"},
$S:0}
A.hY.prototype={
bX(a2,a3,a4){var s=0,r=A.b9(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$$3=A.ba(function(a5,a6){if(a5===1)return A.b6(a6,r)
for(;;)switch(s){case 0:b=t.s
a=A.f([],b)
for(p=J.an(a2),o=p.gt(a2);o.i();){n=o.gl()
m=A.f([],b)
for(n=J.A(n);n.i();)m.push('indications_and_usage:"'+n.gl()+'"')
a.push("("+B.b.v(m," OR ")+")")}a=A.f(["("+B.b.v(a,a3?" AND ":" OR ")+")","_exists_:openfda.application_number"],b)
if(!p.F(a2,new A.i_()))a.push('NOT indications_and_usage:"comprehensive cardiovascular risk"')
l=B.b.v(a," AND ")
a=t.N
s=3
return A.ak(A.bT(A.H(["search",l,"count","openfda.generic_name.exact","limit","1000"],a,a)),$async$$3)
case 3:k=a6
j=A.a1(a,t.a)
p=k==null?null:k.j(0,"results")
t.g.a(p)
p=J.A(p==null?B.e:p)
o=t.dG
n=t.dv
m=n.h("y.E")
while(p.i()){i=A.m(J.be(p.gl(),"term"))
h=$.fW.j(0,A.kT(A.kB(i)))
if(h==null)h=B.d
g=h.length
f=0
for(;f<h.length;h.length===g||(0,A.C)(h),++f){e=h[f]
d=A.F(new A.J(A.f(e.split("|"),b),o.a(A.kP()),n),m)
if(A.l_(i,d)){d=j.j(0,e)
if(d==null){d=A.f([],b)
j.u(0,e,d)}B.b.m(d,i)}}}if(j.a===0){q=null
s=1
break}b=j.$ti.h("S<1>")
p=b.h("o(d.E)")
o=b.h("z<d.E>")
n=A.F(new A.z(new A.S(j,b),p.a(new A.i0()),o),a)
B.b.E(n,new A.z(new A.S(j,b),p.a(new A.i1()),o))
b=A.f([],t.f9)
for(p=A.ad(n,0,A.aT(20,"count",t.S),A.w(n).c),o=p.$ti,p=new A.Z(p,p.gk(0),o.h("Z<y.E>")),o=o.h("y.E");p.i();){m=p.d
b.push(new A.i2(l,j,m==null?o.a(m):m,a2,a3).$0())}p=t.gR
a0=A
a1=A
s=4
return A.ak(A.lT(b,t.h),$async$$3)
case 4:c=a0.F(new a1.ck(a6,p),p.h("d.E"))
b=c.length
q=b===0?null:A.H(["total",b,"more",n.length>20,"all",a3,"meant",a4,"hits",c],a,t.z)
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$$3,r)},
$3(a,b,c){return this.bX(t.e6.a(a),b,c)},
$S:49}
A.i_.prototype={
$1(a){return J.d4(t.a.a(a),"hypertension")},
$S:4}
A.i0.prototype={
$1(a){return!B.a.q(A.m(a),"|")},
$S:0}
A.i1.prototype={
$1(a){return B.a.q(A.m(a),"|")},
$S:0}
A.i2.prototype={
$0(){var s=0,r=A.b9(t.h),q,p=this,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.ba(function(a,b){if(a===1)return A.b6(b,r)
for(;;)switch(s){case 0:g=p.c
f=p.b.j(0,g)
f.toString
f=A.ad(f,0,A.aT(4,"count",t.S),A.w(f).c)
o=f.$ti
n=t.N
s=3
return A.ak(A.bT(A.H(["search",p.a+" AND ("+new A.J(f,o.h("a(y.E)").a(new A.hZ()),o.h("J<y.E,a>")).v(0," OR ")+")","sort","effective_time:desc","limit","1"],n,n)),$async$$0)
case 3:m=b
if(m==null)f=null
else{f=m.j(0,"results")
f=f==null?null:J.be(f,0)}t.h.a(f)
if(f==null){q=null
s=1
break}o=t.j
l=J.eh(o.a(f.j(0,"indications_and_usage"))," ")
k=$.iw()
j=f.j(0,"openfda")
j=j==null?null:J.be(j,"route")
t.g.a(j)
i=k.cK(g,J.d3(j==null?B.e:j,n))
h=A.nK(l,p.d,p.e)
if(i.length===0||h==null)g=null
else{g=B.b.gI(i)
k=i.length
$.iw()
j=B.b.gI(i)
n=A.H(["name",g,"same",k,"limited",A.j9(A.iG(A.j2(j),"x",j)).length!==0,"use",h,"guide",!1,"date","","made",J.bX(o.a(J.be(f.j(0,"openfda"),"generic_name")))],n,t.z)
g=n}q=g
s=1
break
case 1:return A.b7(q,r)}})
return A.b8($async$$0,r)},
$S:50}
A.hZ.prototype={
$1(a){return'openfda.generic_name.exact:"'+A.m(a)+'"'},
$S:1}
A.hc.prototype={
$1(a){var s=J.d6(t.a.a(a),A.kM(),t.N).v(0,"|")
return A.c("\\b("+A.l(s," ","[ -]+")+")\\b",!1,!1,!1)},
$S:51}
A.hd.prototype={
$1(a){var s
A.m(a)
s=this.a
if(A.og(a,s))s=s.b.test(a)
else s=!1
return s},
$S:0}
A.he.prototype={
$1(a){return t.a.a(a)},
$S:52}
A.hf.prototype={
$1(a){var s,r,q,p,o,n,m
A.m(a)
s=this.a.O(a).b.index
r=a.length
q=r<=260||s<120?0:B.a.ad(a," ",s-100)+1
p=r-q<=260?r:B.a.cT(a," ",q+250)
o=q>0?"\u2026 ":""
n=B.a.p(a,q,p)
m=p<r?" \u2026":""
return o+n+m},
$S:1}
A.hg.prototype={
$1(a){return"\x01"+A.p(a.j(0,0))+"\x02"},
$S:2}
A.hh.prototype={
$1(a){var s=a.j(0,1)
s.toString
return s},
$S:2}
A.eV.prototype={
gba(){var s,r,q,p,o=this,n=o.c
if(n===$){s=t.N
r=A.a1(s,s)
for(s=A.cd($.ef(),s),s.E(0,$.d2()),s.E(0,o.a),s=A.fC(s,s.r,A.k(s).c),q=s.$ti.c;s.i();){p=s.d
if(p==null)p=q.a(p)
if(p.length>2)r.u(0,p,A.kF(p))}o.c!==$&&A.bd()
o.c=r
n=r}return n},
cm(a){var s=this.d,r=s.j(0,a)
if(r==null){r=new A.eY(this,a).$0()
s.u(0,a,r)
s=r}else s=r
return s},
bz(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=A.f([],t.ax),a9=t.s,b0=A.f([],a9),b1=B.a.H(b6),b2=A.c("\\b(loos|loss|lose|lost|luse|lus|loose)(?=\\s+(moti?on|moshun|stool)s?\\b)",!1,!1,!1).O(b1),b3=A.c("[A-Za-z]+",!0,!1,!1).Y(0,b1),b4=A.F(b3,A.k(b3).h("d.E")),b5=new A.a_("")
for(b3=A.c6(b4,0,t.F),s=J.A(b3.a),r=b3.b,b3=new A.a5(s,r,A.k(b3).h("a5<1>")),q=a7.b,p=b1.length,o=a7.a,n=b2!=null,m=0;b3.i();){l=b3.c
l=l>=0?new A.i(r+l,s.gl()):A.a4(A.N())
k=l.b.b
if(0>=k.length)return A.e(k,0)
j=k[0].toLowerCase()
i=b4.length
if(n&&k.index===b2.b.index)h=j!=="loose"?"loose":null
else{g=B.dJ.j(0,j)
h=null
if(g!=null){f=!q.q(0,j)
e=g}else{e=h
f=!1}if(f)h=e
else if(j.length>3&&!a7.cz(j,l.a===i-1)){d=a7.cm(j)
l=J.V(d)
if(l.gK(d)){c=l.gI(d).a
i=A.f([],a9)
for(f=l.gt(d);f.i();){b=f.gl()
a=b.a
a0=b.b
if(a===c)i.push(a0)}a1=B.b.F(i,new A.f1())
f=A.f([],a9)
for(b=l.gt(d);b.i();){a2=b.gl()
a=a2.a
a0=a2.b
a2=$.ef()
if(a<=c+(a2.q(0,B.b.gI(i))?1:2)&&o.q(0,a0)&&!a2.q(0,a0))f.push(a0)}a3=l.F(d,new A.f2())&&l.F(d,new A.f3())
if(!a1)if(f.length===0&&!a3&&B.b.ac(i,new A.f4(a7,i)))h=B.b.gI(i)
else{if(f.length!==0)a4=f
else{i=A.f([],a9)
for(l=l.gt(d);l.i();)i.push(l.gl().b)
a4=i}l=A.f([],a9)
i=A.w(a4)
f=i.h("a7<1>")
b=new A.a7(a4,0,3,f)
b.a0(a4,0,3,i.c)
b=new A.Z(b,b.gk(0),f.h("Z<y.E>"))
i=k.index
f=f.h("y.E")
while(b.i()){a2=b.d
if(a2==null)a2=f.a(a2)
a5=k[0].length
a6=A.bI(i,i+a5,p)
l.push(b1.substring(0,i)+a2+b1.substring(a6))}B.b.E(b0,l)}}}}l=k.index
i=b5.a+=B.a.p(b1,m,l)
f=h==null
if(f){if(0>=k.length)return A.e(k,0)
b=k[0]}else b=h
b5.a=i+A.p(b)
m=l+k[0].length
if(!f){if(0>=k.length)return A.e(k,0)
l=k[0]
l.toString
B.b.m(a8,new A.cK(h,l))}}b5.a+=B.a.T(b1,m)
a9=b5.n(0)
return new A.cL(A.ad(b0,0,A.aT(3,"count",t.S),t.N).b5(0),a8,a9)},
cz(a,b){var s,r=this.b,q=!0
if(!r.q(0,a))if(!this.a.F(0,new A.eZ(a)))if(!B.p.gN().F(0,new A.f_(a))){if(b){s=this.gba()
s=new A.S(s,A.k(s).h("S<1>")).F(0,new A.f0(a))}else s=!1
if(!s){q=A.c("(s|es|ing|ed)$",!0,!1,!1)
r=q.b.test(a)&&r.q(0,B.a.af(a,A.c("(es|s|ing|ed)$",!0,!1,!1),""))}else r=q}else r=q
else r=q
else r=q
return r}}
A.eY.prototype={
$0(){var s=this.b,r=A.kF(s),q=s.length<8?1:2,p=A.f([],t.ek)
this.a.gba().P(0,new A.eW(s,q,p,r))
B.b.aj(p,new A.eX())
return p},
$S:53}
A.eW.prototype={
$2(a,b){var s,r,q,p,o,n=this
A.m(a)
A.m(b)
s=a.length
r=n.a
q=r.length
if(Math.abs(s-q)>3||s<3)return
p=A.ec(r,a)
if(p<=n.b){if(0>=s)return A.e(a,0)
s=a[0]
if(0>=q)return A.e(r,0)
s=s===r[0]||q>4}else s=!1
if(s)B.b.m(n.c,new A.i(p*2,a))
else{if(0>=b.length)return A.e(b,0)
s=b[0]
r=n.d
if(0>=r.length)return A.e(r,0)
if(s===r[0]&&q>3){o=A.ec(r,b)
if(o!==0)s=o===1&&q>6
else s=!0
if(s)B.b.m(n.c,new A.i(o*2+1,a))}}},
$S:54}
A.eX.prototype={
$2(a,b){var s,r=t.G
r.a(a)
r.a(b)
r=a.a
s=b.a
return r!==s?r-s:a.b.length-b.b.length},
$S:55}
A.f1.prototype={
$1(a){A.m(a)
return $.d2().q(0,a)&&!$.ef().q(0,a)},
$S:0}
A.f2.prototype={
$1(a){return B.a.D(t.G.a(a).b,"hypo")},
$S:19}
A.f3.prototype={
$1(a){return B.a.D(t.G.a(a).b,"hyper")},
$S:19}
A.f4.prototype={
$1(a){var s
A.m(a)
s=B.b.gI(this.b)
if(a!==s)s=a.length>4&&s.length>4&&B.a.p(a,0,5)===B.a.p(s,0,5)
else s=!0
return s},
$S:0}
A.eZ.prototype={
$1(a){return B.a.D(A.m(a),this.a)},
$S:0}
A.f_.prototype={
$1(a){return J.d4(t.a.a(a),this.a)},
$S:4}
A.f0.prototype={
$1(a){return B.a.D(A.m(a),this.a)},
$S:0}
A.iq.prototype={
$1(a){return B.a.D(A.m(a),this.a)},
$S:0}
A.ir.prototype={
$1(a){return B.a.q(A.m(a),"pregnancy")},
$S:0}
A.hn.prototype={
$3(a,b,c){return A.af(a,A.c(b,!1,!1,!1),t.A.a(t.L.a(new A.ho(c))),null)},
$S:57}
A.ho.prototype={
$1(a){return this.a},
$S:2}
A.hl.prototype={
$1(a){return A.p(a.j(0,1))+"fever"},
$S:2}
A.hm.prototype={
$1(a){var s=a.j(0,7)
s.toString
return"with"+B.a.p(s,0,4)},
$S:2}
A.db.prototype={
c0(a){var s,r,q,p,o,n,m,l
for(s=J.A(a),r=t.N,q=this.a,p=t.s;s.i();){o=s.gl()
n=A.j4(o)
m=A.k(n).h("S<1>")
m=A.eA(new A.S(n,m),m.h("a(d.E)").a(A.on()),m.h("d.E"),r)
l=A.ex(A.k(m).h("d.E"))
l.E(0,m)
if(l.a!==0){n=A.F(l,A.k(l).c)
B.b.ai(n)
n=B.b.v(n,"|")
m=q.j(0,n)
if(m==null){m=A.f([],p)
q.u(0,n,m)
n=m}else n=m
B.b.m(n,o)}}},
c6(a){var s,r
A.m(a)
s=this.b
r=s.j(0,a)
if(r==null){r=B.b.F(A.j9(A.iG(A.j2(a),"x",a)),new A.ek())
s.u(0,a,r)
s=r}else s=r
return!s},
cK(a,b){var s,r,q,p,o,n,m,l
t.a.a(b)
s=A.f([],t.s)
r=this.a.j(0,a)
if(r==null)r=B.d
q=r.length
p=b.ga5(b)
o=0
for(;o<r.length;r.length===q||(0,A.C)(r),++o){n=r[o]
if(b.gk(0)===0||J.iy(A.hT(n),p))s.push(n)}if(b.gk(0)===0){for(r=["ORAL","INTRAVENOUS"],q=r.length,p=t.Q,m=t.U,o=0;o<q;++o){l=new A.z(s,p.a(new A.el(r[o])),m)
if(!l.gB(0)){s=m.h("z<d.E>")
s=A.F(new A.z(l,m.h("o(d.E)").a(this.gbb()),s),s.h("d.E"))
return s}}r=A.cc(t.N)
for(q=s.length,o=0;o<s.length;s.length===q||(0,A.C)(s),++o)r.m(0,J.lD(A.hT(s[o])))
if(r.a>1)return B.d}r=t.U
s=A.F(new A.z(s,t.Q.a(this.gbb()),r),r.h("d.E"))
return s}}
A.ek.prototype={
$1(a){var s=t.eu.a(a).a
return s===B.h||s===B.H},
$S:58}
A.el.prototype={
$1(a){return J.d4(A.hT(A.m(a)),this.a)},
$S:0};(function aliases(){var s=J.b_.prototype
s.c_=s.n
s=A.d.prototype
s.bZ=s.d8})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_1,p=hunkHelpers._instance_1u,o=hunkHelpers._static_0
s(J,"nm","m1",59)
r(J.u.prototype,"ga5","q",5)
r(A.aQ.prototype,"ga5","q",5)
q(A,"nz","nB",2)
p(A.aZ.prototype,"gbE","cO",0)
q(A,"nV","mu",6)
q(A,"nW","mv",6)
q(A,"nX","mw",6)
o(A,"kK","nP",3)
r(A.v.prototype,"ga5","q",5)
q(A,"o0","nb",8)
q(A,"kM","mg",1)
q(A,"kN","mx",40)
r(A.d.prototype,"ga5","q",5)
q(A,"kP","nU",1)
q(A,"o4","iW",1)
q(A,"on","op",1)
p(A.db.prototype,"gbb","c6",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.q,null)
q(A.q,[A.iC,J.B,A.cr,J.bf,A.d,A.bZ,A.G,A.eU,A.Z,A.ce,A.cy,A.c4,A.cw,A.ct,A.c2,A.cl,A.a5,A.K,A.a8,A.bC,A.bt,A.b1,A.f7,A.eS,A.c3,A.cO,A.aW,A.M,A.ew,A.aK,A.cb,A.bm,A.aZ,A.cE,A.aP,A.cv,A.e4,A.ax,A.dY,A.e6,A.fG,A.dT,A.aA,A.a0,A.f6,A.dV,A.bs,A.Q,A.dU,A.e2,A.fc,A.e0,A.az,A.v,A.bh,A.df,A.fA,A.fQ,A.bi,A.aX,A.fj,A.dE,A.cu,A.fk,A.aI,A.a2,A.R,A.e5,A.a_,A.cU,A.f9,A.e1,A.eR,A.eB,A.eG,A.aw,A.br,A.b2,A.dv,A.eV,A.db])
q(J.B,[J.dn,J.c8,J.O,J.bE,J.bF,J.bD,J.aY])
q(J.O,[J.b_,J.u,A.bG,A.ch])
q(J.b_,[J.dG,J.bq,J.ap])
r(J.dm,A.cr)
r(J.es,J.u)
q(J.bD,[J.c7,J.dp])
q(A.d,[A.aQ,A.n,A.bo,A.z,A.aH,A.bp,A.cs,A.ck,A.c5,A.cD,A.dS,A.e3,A.bO])
q(A.aQ,[A.bg,A.cW])
r(A.cB,A.bg)
r(A.cA,A.cW)
r(A.aF,A.cA)
q(A.G,[A.dt,A.aN,A.dq,A.dO,A.dI,A.dX,A.ca,A.d7,A.at,A.cx,A.dN,A.bJ,A.de])
q(A.n,[A.y,A.bk,A.S,A.bn,A.aJ])
q(A.y,[A.a7,A.J,A.cq,A.e_,A.cC])
r(A.bj,A.bo)
r(A.c1,A.bp)
r(A.em,A.cs)
r(A.c0,A.c5)
q(A.a8,[A.aR,A.b3,A.bM])
q(A.aR,[A.i,A.cJ,A.bN,A.cK])
q(A.b3,[A.t,A.cL,A.cM])
r(A.bv,A.bM)
q(A.bC,[A.aa,A.au])
q(A.b1,[A.c_,A.cN])
r(A.aG,A.c_)
r(A.cm,A.aN)
q(A.aW,[A.dc,A.dd,A.dM,A.hr,A.ht,A.fg,A.ff,A.fT,A.eq,A.ft,A.fw,A.ey,A.fK,A.en,A.hJ,A.hK,A.h9,A.hw,A.hV,A.hU,A.hW,A.h4,A.h5,A.h6,A.i3,A.h8,A.id,A.ib,A.ie,A.ip,A.ic,A.ij,A.ik,A.il,A.im,A.io,A.ii,A.ig,A.ih,A.hj,A.eK,A.eL,A.eH,A.eM,A.eN,A.eO,A.eQ,A.iu,A.it,A.fV,A.fX,A.fD,A.fE,A.fZ,A.h0,A.h1,A.hL,A.hQ,A.hR,A.hO,A.hM,A.hN,A.hI,A.h7,A.eC,A.eE,A.eF,A.eD,A.i4,A.i5,A.i6,A.i7,A.i8,A.i9,A.ia,A.hF,A.hG,A.hC,A.hD,A.hx,A.hy,A.hz,A.hA,A.hB,A.hH,A.hY,A.i_,A.i0,A.i1,A.hZ,A.hc,A.hd,A.he,A.hf,A.hg,A.hh,A.f1,A.f2,A.f3,A.f4,A.eZ,A.f_,A.f0,A.iq,A.ir,A.hn,A.ho,A.hl,A.hm,A.ek,A.el])
q(A.dM,[A.dL,A.bB])
q(A.M,[A.av,A.dZ])
q(A.dd,[A.et,A.hs,A.fU,A.hi,A.er,A.fu,A.fx,A.ez,A.fB,A.fO,A.fa,A.fN,A.fM,A.ep,A.eo,A.hv,A.eI,A.eJ,A.eP,A.h_,A.hS,A.hP,A.eW,A.eX])
r(A.c9,A.av)
q(A.ch,[A.dw,A.a6])
q(A.a6,[A.cF,A.cH])
r(A.cG,A.cF)
r(A.cf,A.cG)
r(A.cI,A.cH)
r(A.cg,A.cI)
q(A.cf,[A.dx,A.dy])
q(A.cg,[A.dz,A.dA,A.dB,A.dC,A.dD,A.ci,A.cj])
r(A.cP,A.dX)
q(A.dc,[A.fh,A.fi,A.fH,A.fl,A.fp,A.fo,A.fn,A.fm,A.fs,A.fr,A.fq,A.fv,A.fe,A.fd,A.hb,A.fY,A.ha,A.i2,A.eY])
r(A.cz,A.dV)
r(A.ay,A.cN)
q(A.bh,[A.da,A.dh,A.dr])
q(A.df,[A.ej,A.ev,A.eu,A.fb])
r(A.ds,A.ca)
r(A.fz,A.fA)
r(A.dR,A.dh)
q(A.at,[A.co,A.dj])
r(A.dW,A.cU)
r(A.b0,A.fj)
s(A.cW,A.v)
s(A.cF,A.v)
s(A.cG,A.K)
s(A.cH,A.v)
s(A.cI,A.K)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",r:"double",ab:"num",a:"String",o:"bool",R:"Null",j:"List",q:"Object",P:"Map",L:"JSObject"},mangledNames:{},types:["o(a)","a(a)","a(aD)","~()","o(j<a>)","o(q?)","~(~())","~(@)","@(@)","R(@)","R()","~(a,j<b>)","R(q,ar)","~(q?,q?)","~(a,@)","~(a)","b(b,b)","a(b2)","L(a)","o(+(b,a))","q?(q?)","q(q,ar)","a(r)","@(a)","R(~())","a(d<a>)","@(@,a)","+(b,b)(aL)","0&(a,b?)","~(j<b>,b,o)","R(@,ar)","a(aL)","ab(b)","a?(j<a>)","j<P<a,a>>(a)","j<br>()","~(b,@)","o(+(a,a,a))","b(b,j<r>)","o(b)","b(b)","b2()","~(b0,a,a,a,a)","o(a,j<r>)","~(j<a>,a,a,a{adults:o,fits!o})","b(aw,aw)","L(ac<q?>)","a(q?)","~(a,a?)","ac<P<a,@>?>(j<j<a>>,o,a?)","ac<P<a,@>?>()","cp(j<a>)","j<a>(j<a>)","j<+(b,a)>()","~(a,a)","b(+(b,a),+(b,a))","R(ap,ap)","a(a,a,a)","o(aw)","b(@,@)","~(q,ar)","o(a2<a,j<r>>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.i&&a.b(c.a)&&b.b(c.b),"2;guess,name":(a,b)=>c=>c instanceof A.cJ&&a.b(c.a)&&b.b(c.b),"2;hits,total":(a,b)=>c=>c instanceof A.bN&&a.b(c.a)&&b.b(c.b),"2;right,typed":(a,b)=>c=>c instanceof A.cK&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.t&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;ask,changes,fixed":(a,b,c)=>d=>d instanceof A.cL&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;other,said,typed":(a,b,c)=>d=>d instanceof A.cM&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bv&&A.oo(a,b.a)}}
A.mQ(v.typeUniverse,JSON.parse('{"ap":"b_","dG":"b_","bq":"b_","oG":"bG","dn":{"B":[],"o":[],"D":[]},"c8":{"B":[],"R":[],"D":[]},"O":{"B":[],"L":[]},"b_":{"O":[],"B":[],"L":[]},"bE":{"B":[]},"bF":{"B":[]},"u":{"j":["1"],"O":[],"n":["1"],"B":[],"L":[],"d":["1"]},"dm":{"cr":[]},"es":{"u":["1"],"j":["1"],"O":[],"n":["1"],"B":[],"L":[],"d":["1"]},"bf":{"x":["1"]},"bD":{"r":[],"ab":[],"B":[],"ai":["ab"]},"c7":{"r":[],"b":[],"ab":[],"B":[],"ai":["ab"],"D":[]},"dp":{"r":[],"ab":[],"B":[],"ai":["ab"],"D":[]},"aY":{"a":[],"B":[],"ai":["a"],"dF":[],"D":[]},"aQ":{"d":["2"]},"bZ":{"x":["2"]},"bg":{"aQ":["1","2"],"d":["2"],"d.E":"2"},"cB":{"bg":["1","2"],"aQ":["1","2"],"n":["2"],"d":["2"],"d.E":"2"},"cA":{"v":["2"],"j":["2"],"aQ":["1","2"],"n":["2"],"d":["2"]},"aF":{"cA":["1","2"],"v":["2"],"j":["2"],"aQ":["1","2"],"n":["2"],"d":["2"],"v.E":"2","d.E":"2"},"dt":{"G":[]},"n":{"d":["1"]},"y":{"n":["1"],"d":["1"]},"a7":{"y":["1"],"n":["1"],"d":["1"],"d.E":"1","y.E":"1"},"Z":{"x":["1"]},"bo":{"d":["2"],"d.E":"2"},"bj":{"bo":["1","2"],"n":["2"],"d":["2"],"d.E":"2"},"ce":{"x":["2"]},"J":{"y":["2"],"n":["2"],"d":["2"],"d.E":"2","y.E":"2"},"z":{"d":["1"],"d.E":"1"},"cy":{"x":["1"]},"aH":{"d":["2"],"d.E":"2"},"c4":{"x":["2"]},"bp":{"d":["1"],"d.E":"1"},"c1":{"bp":["1"],"n":["1"],"d":["1"],"d.E":"1"},"cw":{"x":["1"]},"cs":{"d":["1"],"d.E":"1"},"em":{"cs":["1"],"n":["1"],"d":["1"],"d.E":"1"},"ct":{"x":["1"]},"bk":{"n":["1"],"d":["1"],"d.E":"1"},"c2":{"x":["1"]},"ck":{"d":["1"],"d.E":"1"},"cl":{"x":["1"]},"c5":{"d":["+(b,1)"],"d.E":"+(b,1)"},"c0":{"c5":["1"],"n":["+(b,1)"],"d":["+(b,1)"],"d.E":"+(b,1)"},"a5":{"x":["+(b,1)"]},"cq":{"y":["1"],"n":["1"],"d":["1"],"d.E":"1","y.E":"1"},"i":{"aR":[],"a8":[]},"cJ":{"aR":[],"a8":[]},"bN":{"aR":[],"a8":[]},"cK":{"aR":[],"a8":[]},"t":{"b3":[],"a8":[]},"cL":{"b3":[],"a8":[]},"cM":{"b3":[],"a8":[]},"bv":{"bM":[],"a8":[]},"bC":{"P":["1","2"]},"aa":{"bC":["1","2"],"P":["1","2"]},"cD":{"d":["1"],"d.E":"1"},"bt":{"x":["1"]},"au":{"bC":["1","2"],"P":["1","2"]},"c_":{"b1":["1"],"dJ":["1"],"n":["1"],"d":["1"]},"aG":{"c_":["1"],"b1":["1"],"dJ":["1"],"n":["1"],"d":["1"]},"cm":{"aN":[],"G":[]},"dq":{"G":[]},"dO":{"G":[]},"cO":{"ar":[]},"aW":{"bl":[]},"dc":{"bl":[]},"dd":{"bl":[]},"dM":{"bl":[]},"dL":{"bl":[]},"bB":{"bl":[]},"dI":{"G":[]},"av":{"M":["1","2"],"iE":["1","2"],"P":["1","2"],"M.K":"1","M.V":"2"},"S":{"n":["1"],"d":["1"],"d.E":"1"},"aK":{"x":["1"]},"bn":{"n":["1"],"d":["1"],"d.E":"1"},"cb":{"x":["1"]},"aJ":{"n":["a2<1,2>"],"d":["a2<1,2>"],"d.E":"a2<1,2>"},"bm":{"x":["a2<1,2>"]},"c9":{"av":["1","2"],"M":["1","2"],"iE":["1","2"],"P":["1","2"],"M.K":"1","M.V":"2"},"aR":{"a8":[]},"b3":{"a8":[]},"bM":{"a8":[]},"aZ":{"cp":[],"dF":[]},"cE":{"aL":[],"aD":[]},"dS":{"d":["aL"],"d.E":"aL"},"aP":{"x":["aL"]},"cv":{"aD":[]},"e3":{"d":["aD"],"d.E":"aD"},"e4":{"x":["aD"]},"bG":{"O":[],"B":[],"L":[],"D":[]},"ch":{"O":[],"B":[],"L":[]},"dw":{"O":[],"B":[],"L":[],"D":[]},"a6":{"aj":["1"],"O":[],"B":[],"L":[]},"cf":{"v":["r"],"a6":["r"],"j":["r"],"aj":["r"],"O":[],"n":["r"],"B":[],"L":[],"d":["r"],"K":["r"]},"cg":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"]},"dx":{"v":["r"],"a6":["r"],"j":["r"],"aj":["r"],"O":[],"n":["r"],"B":[],"L":[],"d":["r"],"K":["r"],"D":[],"v.E":"r","K.E":"r"},"dy":{"v":["r"],"a6":["r"],"j":["r"],"aj":["r"],"O":[],"n":["r"],"B":[],"L":[],"d":["r"],"K":["r"],"D":[],"v.E":"r","K.E":"r"},"dz":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"dA":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"dB":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"dC":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"dD":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"ci":{"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"cj":{"iK":[],"v":["b"],"a6":["b"],"j":["b"],"aj":["b"],"O":[],"n":["b"],"B":[],"L":[],"d":["b"],"K":["b"],"D":[],"v.E":"b","K.E":"b"},"dX":{"G":[]},"cP":{"aN":[],"G":[]},"aA":{"x":["1"]},"bO":{"d":["1"],"d.E":"1"},"a0":{"G":[]},"cz":{"dV":["1"]},"Q":{"ac":["1"]},"ay":{"b1":["1"],"jE":["1"],"dJ":["1"],"n":["1"],"d":["1"]},"az":{"x":["1"]},"M":{"P":["1","2"]},"b1":{"dJ":["1"],"n":["1"],"d":["1"]},"cN":{"b1":["1"],"dJ":["1"],"n":["1"],"d":["1"]},"dZ":{"M":["a","@"],"P":["a","@"],"M.K":"a","M.V":"@"},"e_":{"y":["a"],"n":["a"],"d":["a"],"d.E":"a","y.E":"a"},"da":{"bh":["j<b>","a"]},"dh":{"bh":["a","j<b>"]},"ca":{"G":[]},"ds":{"G":[]},"dr":{"bh":["q?","a"]},"dR":{"bh":["a","j<b>"]},"bi":{"ai":["bi"]},"r":{"ab":[],"ai":["ab"]},"aX":{"ai":["aX"]},"b":{"ab":[],"ai":["ab"]},"j":{"n":["1"],"d":["1"]},"ab":{"ai":["ab"]},"cp":{"dF":[]},"aL":{"aD":[]},"a":{"ai":["a"],"dF":[]},"d7":{"G":[]},"aN":{"G":[]},"at":{"G":[]},"co":{"G":[]},"dj":{"G":[]},"cx":{"G":[]},"dN":{"G":[]},"bJ":{"G":[]},"de":{"G":[]},"dE":{"G":[]},"cu":{"G":[]},"cC":{"y":["1"],"n":["1"],"d":["1"],"d.E":"1","y.E":"1"},"e5":{"ar":[]},"a_":{"mi":[]},"cU":{"dP":[]},"e1":{"dP":[]},"dW":{"dP":[]},"lW":{"j":["b"],"n":["b"],"d":["b"]},"iK":{"j":["b"],"n":["b"],"d":["b"]},"mp":{"j":["b"],"n":["b"],"d":["b"]},"lU":{"j":["b"],"n":["b"],"d":["b"]},"mn":{"j":["b"],"n":["b"],"d":["b"]},"lV":{"j":["b"],"n":["b"],"d":["b"]},"mo":{"j":["b"],"n":["b"],"d":["b"]},"lQ":{"j":["r"],"n":["r"],"d":["r"]},"lR":{"j":["r"],"n":["r"],"d":["r"]}}'))
A.mP(v.typeUniverse,JSON.parse('{"cW":2,"a6":1,"cN":1,"df":2}'))
var u={v:"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00",g:' AND openfda.product_type.exact:"HUMAN PRESCRIPTION DRUG"',y:"Dextromethorphan + Triprolidine + Phenylephrine",c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",C:"The Delhi High Court quashed this notification in 2019. The government appealed, and the outcome is not recorded here.",d:"The Supreme Court left this one open in 2019, and an expert committee was still examining it in November 2021.",A:"\\b(prolonged|extended|sustained|modified|controlled|sr|er|xr|mr|cr)\\b",r:"\\bside ?-?effects?\\b|\\badverse\\b|\\b(medicines?|drugs?|tablets?|which|what|that|can|may|does) (can |may |could )?causes?\\b"}
var t=(function rtii(){var s=A.ae
return{n:s("a0"),e8:s("ai<@>"),w:s("aa<a,a>"),Y:s("aG<a>"),dy:s("bi"),fu:s("aX"),O:s("n<@>"),C:s("G"),Z:s("bl"),v:s("au<b,a>"),gd:s("B"),cs:s("d<a>"),R:s("d<@>"),hb:s("d<b>"),f9:s("u<ac<P<a,@>?>>"),gL:s("u<j<j<a>>>"),E:s("u<j<a>>"),J:s("u<P<a,q>>"),gE:s("u<P<a,a>>"),X:s("u<P<a,@>>"),D:s("u<q>"),eL:s("u<+(j<a>,cp)>"),cL:s("u<+(a,j<a>)>"),ax:s("u<+right,typed(a,a)>"),eW:s("u<+guess,name(o,a)>"),ek:s("u<+(b,a)>"),p:s("u<+(a,a,a)>"),cu:s("u<+(j<j<a>>,o,a?,j<a>)>"),bI:s("u<aw>"),s:s("u<a>"),k:s("u<br>"),f7:s("u<o>"),u:s("u<r>"),o:s("u<@>"),t:s("u<b>"),T:s("c8"),m:s("L"),V:s("ap"),aU:s("aj<@>"),aX:s("O"),e6:s("j<j<a>>"),dC:s("j<+(b,a)>"),a:s("j<a>"),ej:s("j<br>"),q:s("j<r>"),j:s("j<@>"),I:s("j<b>"),d8:s("a2<a,j<r>>"),P:s("P<a,@>"),eO:s("P<@,@>"),dv:s("J<a,a>"),gR:s("ck<P<a,@>>"),b:s("R"),K:s("q"),gT:s("oH"),bQ:s("+()"),G:s("+(b,a)"),c:s("+(b,o)"),dL:s("+(b,b)"),bl:s("+(a,a,a)"),eu:s("aw"),F:s("aL"),bJ:s("cq<a>"),l:s("ar"),N:s("a"),L:s("a(aD)"),dG:s("a(a)"),ec:s("a7<a>"),dm:s("D"),eK:s("aN"),ak:s("bq"),dD:s("dP"),ce:s("z<j<a>>"),bv:s("z<+(a,a,a)>"),U:s("z<a>"),_:s("Q<@>"),y:s("o"),ah:s("o(j<a>)"),al:s("o(q)"),c8:s("o(+(a,a,a))"),Q:s("o(a)"),i:s("r"),z:s("@"),fO:s("@()"),x:s("@(q)"),e:s("@(q,ar)"),S:s("b"),eH:s("ac<R>?"),an:s("L?"),g:s("j<@>?"),h:s("P<a,@>?"),W:s("q?"),dk:s("a?"),A:s("a(aD)?"),d:s("bs<@,@>?"),f:s("e0?"),fQ:s("o?"),B:s("r?"),h6:s("b?"),cg:s("ab?"),r:s("ab"),H:s("~"),M:s("~()"),cA:s("~(a,@)"),as:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.T=J.B.prototype
B.b=J.u.prototype
B.c=J.c7.prototype
B.n=J.bD.prototype
B.a=J.aY.prototype
B.U=J.ap.prototype
B.V=J.O.prototype
B.F=A.cj.prototype
B.G=J.dG.prototype
B.t=J.bq.prototype
B.h5=new A.ej()
B.J=new A.da()
B.u=new A.c2(A.ae("c2<0&>"))
B.w=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.K=function() {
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
B.P=function(getTagFallback) {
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
B.L=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.O=function(hooks) {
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
B.N=function(hooks) {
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
B.M=function(hooks) {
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
B.v=function(hooks) { return hooks; }

B.k=new A.dr()
B.Q=new A.dE()
B.i=new A.eU()
B.m=new A.dR()
B.R=new A.fb()
B.j=new A.fc()
B.o=new A.e5()
B.S=new A.aX(0)
B.x=new A.aX(25e6)
B.W=new A.eu(null)
B.X=new A.ev(null)
B.a1=s([20],t.u)
B.a9=s([3,5,7],t.t)
B.ab=s([""],t.o)
B.bh=s(["amidopyrine","aminopyrine"],t.s)
B.fH=new A.t(B.bh,"G.S.R. 578(E)","1983-07-23")
B.cM=s(["phenacetin"],t.s)
B.fK=new A.t(B.cM,"G.S.R. 578(E)","1983-07-23")
B.cx=s(["nialamide"],t.s)
B.fd=new A.t(B.cx,"G.S.R. 578(E)","1983-07-23")
B.cR=s(["practolol"],t.s)
B.fr=new A.t(B.cR,"G.S.R. 578(E)","1983-07-23")
B.cr=s(["methapyrilene"],t.s)
B.fE=new A.t(B.cr,"G.S.R. 578(E)","1983-07-23")
B.cs=s(["methaqualone"],t.s)
B.fp=new A.t(B.cs,"G.S.R. 49(E)","1984-01-31")
B.a3=s(["chloral hydrate","chloral"],t.s)
B.fe=new A.t(B.a3,"G.S.R. 304(E)","1991-06-07")
B.bW=s(["fenfluramine","dexfenfluramine"],t.s)
B.fa=new A.t(B.bW,"G.S.R. 499(E)","1998-08-14")
B.bm=s(["astemizole"],t.s)
B.fg=new A.t(B.bm,"G.S.R. 191(E)","2003-03-05")
B.dj=s(["terfenadine"],t.s)
B.fM=new A.t(B.dj,"G.S.R. 191(E)","2003-03-05")
B.cN=s(["phenformin"],t.s)
B.fj=new A.t(B.cN,"G.S.R. 780(E)","2003-10-01")
B.d_=s(["rofecoxib"],t.s)
B.fy=new A.t(B.d_,"G.S.R. 810(E)","2004-12-13")
B.dr=s(["valdecoxib"],t.s)
B.fx=new A.t(B.dr,"G.S.R. 510(E)","2005-07-28")
B.cZ=s(["rimonabant"],t.s)
B.fC=new A.t(B.cZ,"G.S.R. 884(E)","2009-12-11")
B.d0=s(["rosiglitazone"],t.s)
B.fh=new A.t(B.d0,"G.S.R. 910(E)","2010-11-12")
B.bu=s(["cisapride"],t.s)
B.fm=new A.t(B.bu,"G.S.R. 82(E)","2011-02-10")
B.b2=s(["sibutramine","r-sibutramine"],t.s)
B.fs=new A.t(B.b2,"G.S.R. 82(E)","2011-02-10")
B.di=s(["tegaserod"],t.s)
B.fI=new A.t(B.di,"G.S.R. 218(E)","2011-03-16")
B.ax=s([B.fH,B.fK,B.fd,B.fr,B.fE,B.fp,B.fe,B.fa,B.fg,B.fM,B.fj,B.fy,B.fx,B.fC,B.fh,B.fm,B.fs,B.fI],A.ae("u<+(j<a>,a,a)>"))
B.eQ=new A.i("pregnan(t|cy)","pregnancy")
B.eG=new A.i("breast ?-?feeding|lactating","breastfeeding")
B.em=new A.i("child(ren)?|baby|babies|infant|newborn|toddler|kid|[0-9]+ ?-?(month|week)s?(-| )old","child")
B.dW=new A.i("old (man|woman|lady|person)|elderly|aged","older person")
B.e7=new A.i("allergic to","allergy to a medicine")
B.ay=s([B.eQ,B.eG,B.em,B.dW,B.e7],A.ae("u<+(a,a)>"))
B.cT=s(["pulmonaryhypertension"],t.s)
B.f8=new A.i("(pulmonary|lung) (arterial )?hypertension",B.cT)
B.be=s(["glaucoma","eyehypertension","intraocular pressure"],t.s)
B.eh=new A.i("glaucoma|(high )?eye pressure|ocular hypertension",B.be)
B.b3=s(["lowsugar","hypoglycemia","hypoglycaemia"],t.s)
B.eW=new A.i("low (blood )?sugar|hypogly[ca]+emi[ac]",B.b3)
B.c8=s(["hypotension"],t.s)
B.eN=new A.i("low (bp|blood pressure)|hypotension",B.c8)
B.cU=s(["hypertension","hypertensive","blood pressure","lowers bp"],t.s)
B.es=new A.i("high (bp|blood pressure)|bp|blood pressure|hypertension",B.cU)
B.Y=s(["diabetes","glycemic control","glycaemic control","anti diabetic","antidiabetic","lowers blood sugar","blood glucose","oral hypoglycemic","oral hypoglycaemic","niddm"],t.s)
B.ew=new A.i("(high )?(blood )?sugar|hypergly[ca]+emia|diabetes|diabetic",B.Y)
B.cf=s(["cholesterol","hypercholesterolemia","hypercholesterolaemia","hyperlipidemia","hyperlipidaemia","dyslipidemia","dyslipidaemia"],t.s)
B.eE=new A.i("(high )?cholesterol|lipids?",B.cf)
B.al=s(["diarrhea","diarrhoea","anti diarrhoeal","antidiarrhoeal"],t.s)
B.eA=new A.i("loose (motions?|stools?)|diarrh?oea|diarrhea",B.al)
B.bY=s(["fever","pyrexia","antipyretic"],t.s)
B.ep=new A.i("fever|high temperature",B.bY)
B.ds=s(["vertigo","dizziness","giddiness"],t.s)
B.eX=new A.i("dizziness|dizzy|giddiness|giddy|vertigo|head spinning|spinning head",B.ds)
B.aS=s(["vomiting","nausea","emesis","antiemetic","anti emetic"],t.s)
B.eg=new A.i("vomiting|vomit|nausea|feeling sick",B.aS)
B.cd=s(["itching","itch","pruritus","pruritic"],t.s)
B.eR=new A.i("itching|itchy|itch",B.cd)
B.aX=s(["hyperacidity","acid damage","heartburn","reflux","gerd","gord"],t.s)
B.ed=new A.i("acidity|acid reflux|reflux|heart ?burn|gerd",B.aX)
B.aa=s(["flatulence","bloating","antiflatulent","gaseous distension"],t.s)
B.ei=new A.i("(wind|gas|bloating|bloated|flatulence)",B.aa)
B.cb=s(["indigestion","dyspepsia","dyspeptic"],t.s)
B.e6=new A.i("indigestion|dyspepsia",B.cb)
B.y=s(["constipation","laxative"],t.s)
B.eV=new A.i("constipation|constipated|hard stools?",B.y)
B.cP=s(["piles","haemorrhoids","hemorrhoids"],t.s)
B.ev=new A.i("piles|ha?emorrhoids?",B.cP)
B.b8=s(["rhinitis","nasal decongestant","nasal congestion","common cold"],t.s)
B.el=new A.i("runny nose|blocked nose|stuffy nose|blocked or runny nose",B.b8)
B.b9=s(["common cold"],t.s)
B.eU=new A.i("common cold|cold",B.b9)
B.aC=s(["asthma","asthmatic","wheezing","bronchospasm"],t.s)
B.eq=new A.i("wheezing|wheeze|asthma",B.aC)
B.aD=s(["mucolytic","expectorant","bronchial secretions","sputum"],t.s)
B.eD=new A.i("phlegm|mucus|wet cough",B.aD)
B.bz=s(["cough","antitussive"],t.s)
B.f3=new A.i("cough(ing)?",B.bz)
B.d1=s(["allergy","allergic","antihistaminic","anti histaminic"],t.s)
B.eO=new A.i("allergy|allergic|allergies",B.d1)
B.dn=s(["urticaria","hives"],t.s)
B.eK=new A.i("hives",B.dn)
B.A=s(["migraine"],t.s)
B.eY=new A.i("migraines?",B.A)
B.c5=s(["headache"],t.s)
B.e3=new A.i("headaches?",B.c5)
B.da=s(["arthritis","osteoarthritis","joint pain","joint disorders","arthritic"],t.s)
B.eL=new A.i("(joints?|knees?|hip|shoulders?|elbows?|wrists?|fingers?|ankles?) (pains?|aches?|swelling)|arthritis",B.da)
B.cF=s(["gout","gouty","hyperuricemia","hyperuricaemia","uric acid"],t.s)
B.e2=new A.i("gout|(high )?uric acid",B.cF)
B.ce=s(["muscle spasm","muscle spasms","muscular spasm","musculoskeletal","skeletal muscle","painful spasms"],t.s)
B.eS=new A.i("muscle (spasms?|cramps?|pain)",B.ce)
B.bL=s(["dysmenorrhoea","dysmenorrhea","period pain"],t.s)
B.eo=new A.i("period pains?|painful periods?|menstrual (pain|cramps?)",B.bL)
B.cW=s(["menorrhagia","heavy menstrual bleeding"],t.s)
B.eb=new A.i("heavy periods?|heavy bleeding",B.cW)
B.b7=s(["abdominal pain","colic","abdominal cramps","smooth muscle spasm","antispasmodic"],t.s)
B.dV=new A.i("(stomach|abdominal|tummy|belly) (pain|ache|cramps?)|stomach ?ache",B.b7)
B.cv=s(["angina","angina pectoris","anginal"],t.s)
B.f1=new A.i("chest pain|angina",B.cv)
B.af=s(["urinary tract infection","urinary tract infections","uti","cystitis","dysuria"],t.s)
B.e0=new A.i("burning (urine|urination|pee)|urine (infection|burning)|uti|painful urination",B.af)
B.bG=s(["overactive bladder","urinary frequency","urinary incontinence","urge incontinence"],t.s)
B.er=new A.i("(frequent urination|overactive bladder|urine leak(ing|age)?)",B.bG)
B.at=s(["renal stones","kidney stones","urolithiasis","nephrolithiasis","renal calculi"],t.s)
B.e5=new A.i("kidney stones?",B.at)
B.bM=s(["benign prostatic hyperplasia","benign prostatic hypertrophy","bph"],t.s)
B.dU=new A.i("(enlarged )?prostate",B.bM)
B.aU=s(["insomnia","sleep disorders","hypnotic"],t.s)
B.f7=new A.i("can ?t sleep|sleepless(ness)?|insomnia|trouble sleeping|poor sleep",B.aU)
B.bk=s(["anxiety","anxiolytic"],t.s)
B.eB=new A.i("anxiety|anxious|nervousness",B.bk)
B.cQ=s(["depression","depressive","antidepressant"],t.s)
B.eM=new A.i("depression|depressed|low mood",B.cQ)
B.ad=s(["seizures","epilepsy","epileptic","convulsions","antiepileptic"],t.s)
B.eu=new A.i("fits|seizures?|epilepsy",B.ad)
B.c9=s(["hypothyroidism"],t.s)
B.dZ=new A.i("low thyroid|underactive thyroid|hypothyroidism",B.c9)
B.c7=s(["hyperthyroidism","thyrotoxicosis"],t.s)
B.f5=new A.i("overactive thyroid|high thyroid|hyperthyroidism",B.c7)
B.aK=s(["worms","helminthic","anthelmintic","helminthiasis","roundworm","hookworm","ascariasis"],t.s)
B.eH=new A.i("worms?",B.aK)
B.dB=s(["fungal","antifungal","anti fungal","tinea","candidiasis","ringworm"],t.s)
B.en=new A.i("ring ?worm|fungal( infection)?|fungus",B.dB)
B.bb=s(["acne"],t.s)
B.f6=new A.i("pimples?|acne",B.bb)
B.cB=s(["alopecia","hair loss","baldness"],t.s)
B.et=new A.i("hair loss|hair fall|baldness",B.cB)
B.aA=s(["anaemia","anemia","iron deficiency"],t.s)
B.e1=new A.i("anaemia|anemia|low blood|low h(a?e)?moglobin|low iron",B.aA)
B.cC=s(["osteoporosis"],t.s)
B.eP=new A.i("weak bones?|osteoporosis",B.cC)
B.bw=s(["conjunctivitis"],t.s)
B.eT=new A.i("pink ?eye|red eyes?|eye infection",B.bw)
B.a4=s(["dry eye","dry eyes"],t.s)
B.eF=new A.i("dry eyes?",B.a4)
B.ch=s(["pharyngitis","tonsillitis","sore throat","throat infection"],t.s)
B.f4=new A.i("sore throat|throat (pain|infection)",B.ch)
B.cA=s(["oedema","edema","swelling","inflammation"],t.s)
B.eI=new A.i("swelling|swollen|water retention",B.cA)
B.ap=s(["neuropathic pain","neuralgia","nerve pain"],t.s)
B.ej=new A.i("nerve pain",B.ap)
B.aQ=s(["dental pain","toothache","dental"],t.s)
B.ey=new A.i("tooth ?ache|tooth pain|dental pain",B.aQ)
B.cX=s(["back pain","backache","neck pain","musculoskeletal"],t.s)
B.dY=new A.i("(back|neck) ?(pains?|aches?)",B.cX)
B.ae=s(["breathlessness","dyspnoea","dyspnea","shortness of breath","bronchospasm"],t.s)
B.e8=new A.i("breathless(ness)?|short(ness)? of breath|(difficulty|difficult|trouble|problem) (in )?breathing|breathing (problems?|difficulty|trouble)|can ?t breathe",B.ae)
B.bV=s(["contraception","contraceptive","prevention of pregnancy","prevent pregnancy"],t.s)
B.ee=new A.i("(prevent(ing|ion of)?|avoid(ing)?|stop(ping)?) pregnancy|pregnancy prevention|birth control|contraception|contraceptives?|family planning",B.bV)
B.cE=s(["motion sickness"],t.s)
B.e4=new A.i("travel sickness|motion sickness",B.cE)
B.aB=s(["tuberculosis","antitubercular","anti tubercular"],t.s)
B.ec=new A.i("tb|tuberculosis",B.aB)
B.cH=s(["pain","painful","analgesic"],t.s)
B.ex=new A.i("pain|painful|body ?ache|aches?",B.cH)
B.aG=s([B.f8,B.eh,B.eW,B.eN,B.es,B.ew,B.eE,B.eA,B.ep,B.eX,B.eg,B.eR,B.ed,B.ei,B.e6,B.eV,B.ev,B.el,B.eU,B.eq,B.eD,B.f3,B.eO,B.eK,B.eY,B.e3,B.eL,B.e2,B.eS,B.eo,B.eb,B.dV,B.f1,B.e0,B.er,B.e5,B.dU,B.f7,B.eB,B.eM,B.eu,B.dZ,B.f5,B.eH,B.en,B.f6,B.et,B.e1,B.eP,B.eT,B.eF,B.f4,B.eI,B.ej,B.ey,B.dY,B.e8,B.ee,B.e4,B.ec,B.ex],t.cL)
B.aH=s(["","tablet","capsule","liquid","dispersible"],t.s)
B.bq=s(["boxed_warning"],t.s)
B.ez=new A.i("Most serious warnings",B.bq)
B.ca=s(["indications_and_usage","purpose"],t.s)
B.e_=new A.i("What it is used for",B.ca)
B.bK=s(["dosage_and_administration"],t.s)
B.ef=new A.i("Dose and how to take it",B.bK)
B.bx=s(["contraindications","do_not_use"],t.s)
B.eJ=new A.i("Who should not take it",B.bx)
B.bd=s(["adverse_reactions","stop_use"],t.s)
B.f_=new A.i("Side effects",B.bd)
B.a_=s(["warnings_and_cautions","warnings","ask_doctor","ask_doctor_or_pharmacist","when_using","precautions"],t.s)
B.f2=new A.i("Warnings",B.a_)
B.bN=s(["drug_interactions"],t.s)
B.f0=new A.i("With other medicines",B.bN)
B.aJ=s(["pregnancy","pregnancy_or_breast_feeding"],t.s)
B.eZ=new A.i("Pregnancy",B.aJ)
B.cK=s(["pediatric_use"],t.s)
B.ea=new A.i("Children",B.cK)
B.c2=s(["geriatric_use"],t.s)
B.f9=new A.i("Older people",B.c2)
B.cD=s(["overdosage"],t.s)
B.ek=new A.i("If too much is taken",B.cD)
B.cp=s(["mechanism_of_action"],t.s)
B.e9=new A.i("How it works",B.cp)
B.aL=s([B.ez,B.e_,B.ef,B.eJ,B.f_,B.f2,B.f0,B.eZ,B.ea,B.f9,B.ek,B.e9],t.cL)
B.a7=s([375],t.u)
B.fi=new A.t("esomeprazole",B.a7,"S.O. 3266(E)")
B.a2=s([250,500],t.u)
B.fo=new A.t("pantoprazole",B.a2,"S.O. 3267(E)")
B.aM=s([B.fi,B.fo],A.ae("u<+(a,j<r>,a)>"))
B.bi=s(["analgin","metamizole","dipyrone"],t.s)
B.bF=s(["dextropropoxyphene","propoxyphene"],t.s)
B.bP=s([],t.bI)
B.d=s([],t.s)
B.bQ=s([],t.k)
B.e=s([],t.o)
B.z=s([],t.cu)
B.bS=s(["eye","ear","skin"],t.s)
B.c_=s(["flupentixol"],t.s)
B.ff=new A.t("tetracycline","G.S.R. 578(E)","1983-07-23")
B.fB=new A.t("oxytetracycline","G.S.R. 322(E)","1984-05-03")
B.fN=new A.t("demeclocycline","G.S.R. 322(E)","1984-05-03")
B.cu=s([B.ff,B.fB,B.fN],t.p)
B.fq=new A.t("Nimesulide + Paracetamol dispersible tablets","S.O. 2394(E)","2023-06-02")
B.fk=new A.t("Amoxicillin + Bromhexine","S.O. 2395(E)","2023-06-02")
B.fP=new A.t("Pholcodine + Promethazine","S.O. 2396(E)","2023-06-02")
B.fO=new A.t("Chlorpheniramine maleate + Dextromethorphan + Guaifenesin + Ammonium Chloride + Menthol","S.O. 2397(E)","2023-06-02")
B.fA=new A.t("Chlorpheniramine Maleate + Codeine Syrup","S.O. 2398(E)","2023-06-02")
B.fG=new A.t("Ammonium Chloride + Bromhexine + Dextromethorphan","S.O. 2399(E)","2023-06-02")
B.fQ=new A.t("Bromhexine + Dextromethorphan + Ammonium Chloride + Menthol","S.O. 2400(E)","2023-06-02")
B.fL=new A.t("Dextromethorphan + Chlorpheniramine + Guaifenesin + Ammonium Chloride","S.O. 2401(E)","2023-06-02")
B.fD=new A.t("Paracetamol + Bromhexine + Phenylephrine + Chlorpheniramine + Guaifenesin","S.O. 2402(E)","2023-06-02")
B.fn=new A.t("Salbutamol + Bromhexine","S.O. 2403(E)","2023-06-02")
B.ft=new A.t("Chlorpheniramine + Codeine Phosphate + Menthol Syrup","S.O. 2404(E)","2023-06-02")
B.fc=new A.t("Phenytoin + Phenobarbitone sodium","S.O. 2405(E)","2023-06-02")
B.fw=new A.t("Ammonium Chloride 100/125/110/130 mg + Sodium Citrate 40/55/46/55 mg + Chlorpheniramine Maleate 2.5/4/3/3 mg + Menthol 0.9/1/0.9/0.5 mg syrup","S.O. 2406(E)","2023-06-02")
B.fl=new A.t("Salbutamol + Etofylline + Bromhexine","S.O. 2407(E)","2023-06-02")
B.fF=new A.t("S(+) Etodolac + Paracetamol","S.O. 3284(E)","2024-08-12")
B.fu=new A.t("Nitrofurantoin + Trimethoprim","G.S.R. 170(E)","2001-03-12")
B.fv=new A.t("Diazepam + Diphenhydramine Hydrochloride","G.S.R. 169(E)","2001-03-12")
B.fz=new A.t("Loperamide Hydrochloride + Furazolidone","G.S.R. 170(E)","2001-03-12")
B.fb=new A.t("Cyproheptadine + Lysine","G.S.R. 170(E)","2001-03-12")
B.fJ=new A.t("Cyproheptadine + Peptone","G.S.R. 170(E)","2001-03-12")
B.d4=s([B.fq,B.fk,B.fP,B.fO,B.fA,B.fG,B.fQ,B.fL,B.fD,B.fn,B.ft,B.fc,B.fw,B.fl,B.fF,B.fu,B.fv,B.fz,B.fb,B.fJ],t.p)
B.dA=s(["tablet","capsule","dispersible","injection"],t.s)
B.dc=s(["stone","stones"],t.s)
B.dp=s(["uti","urine","urinary","burning"],t.s)
B.cS=s(["prostat"],t.s)
B.ci=s(["kidney","renal","dialysis"],t.s)
B.dm=s(["uric","gout"],t.s)
B.de=s(["sugar","diabet"],t.s)
B.br=s(["bp","pressure","hypertens"],t.s)
B.bt=s(["cholesterol","lipid"],t.s)
B.dk=s(["thyroid"],t.s)
B.ck=s(["liver","hepat"],t.s)
B.bl=s(["appetite","hunger"],t.s)
B.bI=s(["digest","indigest","enzyme"],t.s)
B.c1=s(["gas","bloating","flatulence"],t.s)
B.ba=s(["acidity","antacid","heartburn"],t.s)
B.cJ=s(["parkinson","tremor"],t.s)
B.cq=s(["memory","dementia","alzheimer"],t.s)
B.dd=s(["stroke","paralysis"],t.s)
B.bs=s(["brain","neuro"],t.s)
B.db=s(["stomach","ulcer"],t.s)
B.cm=s(["lung","lungs","copd","bronch"],t.s)
B.cL=s(["period","menstru","bleeding"],t.s)
B.df=s(["swelling","oedema","edema"],t.s)
B.bo=s(["bladder"],t.s)
B.c4=s(["hair","dandruff"],t.s)
B.d6=s(["scabies","lice"],t.s)
B.bc=s(["acne","pimple"],t.s)
B.du=s(["viral","herpes","chickenpox"],t.s)
B.ct=s(["muscle"],t.s)
B.c6=s(["heart","angina"],t.s)
B.cO=s(["piles","haemorrhoid","hemorrhoid"],t.s)
B.cl=s(["loose","diarrh","motions"],t.s)
B.dv=s(["vomiting","nausea"],t.s)
B.dz=s(["worm","deworm"],t.s)
B.bn=s(["asthma","wheez","breath"],t.s)
B.bv=s(["cold","runny","sneez"],t.s)
B.by=s(["cough"],t.s)
B.bg=s(["allergy","itching"],t.s)
B.co=s(["malaria"],t.s)
B.dh=s(["tb","tubercul"],t.s)
B.c0=s(["fungal","fungus","ringworm"],t.s)
B.bT=s(["eye","eyes"],t.s)
B.bO=s(["ear","ears"],t.s)
B.d8=s(["skin","rash"],t.s)
B.cc=s(["infection","antibiotic"],t.s)
B.dt=s(["vertigo","giddi","dizz"],t.s)
B.d9=s(["sleep","insomnia"],t.s)
B.bj=s(["anxiety"],t.s)
B.bD=s(["depress"],t.s)
B.bZ=s(["fits","epilep","seizure"],t.s)
B.cw=s(["nerve","neuropath","tingling"],t.s)
B.bA=s(["cramp","spasm"],t.s)
B.cG=s(["pain","joint","arthritis","headache"],t.s)
B.bX=s(["fever"],t.s)
B.b_=s(["anaemia","anemia","blood","haemoglobin","hemoglobin"],t.s)
B.bp=s(["bone","bones"],t.s)
B.bf=s(["alkali","alkaly"],t.s)
B.dx=s(["weakness","energy","tonic"],t.s)
B.aT=s(["potassium citrate","citric acid","tamsulosin","allopurinol"],t.s)
B.aN=s(["nitrofurantoin","fosfomycin","disodium hydrogen","potassium citrate","flavoxate","phenazopyridine","norfloxacin","methenamine"],t.s)
B.d3=s(["tamsulosin","alfuzosin","silodosin","dutasteride","finasteride"],t.s)
B.dC=s(["sevelamer","calcium acetate","lanthanum","sodium bicarbonate","ketoanal","alpha ketoanal","calcitriol","cinacalcet","furosemide","torsemide","erythropoietin","epoetin","darbepoetin","finerenone","dapagliflozin","potassium citrate"],t.s)
B.a5=s(["febuxostat","allopurinol","colchicine","probenecid"],t.s)
B.b4=s(["metformin","glimepiride","gliclazide","glipizide","sitagliptin","vildagliptin","teneligliptin","linagliptin","dapagliflozin","empagliflozin","pioglitazone","voglibose","acarbose","insulin"],t.s)
B.d2=s(["amlodipine","cilnidipine","nifedipine","telmisartan","losartan","olmesartan","valsartan","ramipril","enalapril","lisinopril","perindopril","atenolol","metoprolol","nebivolol","bisoprolol","hydrochlorothiazide","chlorthalidone","indapamide","prazosin","clonidine"],t.s)
B.dg=s(["atorvastatin","rosuvastatin","simvastatin","fenofibrate","ezetimibe"],t.s)
B.cg=s(["thyroxine","levothyroxine","carbimazole","propylthiouracil","methimazole"],t.s)
B.dl=s(["silymarin","ursodeoxycholic","ornithin","tricholine","metadoxine"],t.s)
B.bC=s(["cyproheptadine"],t.s)
B.bH=s(["diastase","pancreatin","pepsin","enzyme"],t.s)
B.ak=s(["simethicone","activated dimethicone","diastase"],t.s)
B.ar=s(["pantoprazole","omeprazole","esomeprazole","rabeprazole","famotidine","magaldrate","megaldrate","dried aluminium","sucralfate 1g","sucralfate suspension"],t.s)
B.aO=s(["levodopa","carbidopa","trihexyphenidyl","pramipexole","ropinirole","rasagiline","amantadine"],t.s)
B.aV=s(["donepezil","memantine","rivastigmine","galantamine","piracetam","citicoline"],t.s)
B.dy=s(["aspirin","clopidogrel","citicoline","atorvastatin","edaravone"],t.s)
B.ai=s(["levetiracetam","phenytoin","sodium valproate","carbamazepine","citicoline","piracetam","donepezil","memantine","levodopa","cinnarizine","flunarizine","betahistine","mannitol","edaravone"],t.s)
B.b5=s(["pantoprazole","omeprazole","esomeprazole","rabeprazole","famotidine","sucralfate","dicyclomine","drotaverine","domperidone"],t.s)
B.az=s(["salbutamol","levosalbutamol","ipratropium","tiotropium","glycopyrronium","budesonide","formoterol","acetylcysteine","theophylline","doxofylline","acebrophylline"],t.s)
B.aI=s(["tranexamic","norethisterone","norethindrone","medroxyprogesterone","mefenamic","ethamsylate"],t.s)
B.a6=s(["furosemide","torsemide","spironolactone","serratiopeptidase","trypsin"],t.s)
B.aP=s(["oxybutynin","solifenacin","tolterodine","mirabegron","flavoxate","darifenacin"],t.s)
B.b6=s(["minoxidil","finasteride","ketoconazole","biotin"],t.s)
B.bE=s(["permethrin","ivermectin","benzyl benzoate","gama benzene","crotamiton"],t.s)
B.aj=s(["benzoyl peroxide","adapalene","clindamycin","tretinoin","isotretinoin","azelaic"],t.s)
B.ag=s(["acyclovir","valacyclovir","famciclovir","oseltamivir"],t.s)
B.c3=s(["thiocolchicoside","chlorzoxazone","tizanidine","baclofen","methocarbamol","cyclobenzaprine"],t.s)
B.cn=s(["aspirin","clopidogrel","isosorbide","nitroglycerin","metoprolol","bisoprolol","carvedilol","nicorandil","ranolazine","ivabradine","sacubitril","digoxin","atorvastatin"],t.s)
B.d7=s(["diosmin","calcium dobesilate","euphorbia"],t.s)
B.a8=s(["lactulose","bisacodyl","sodium picosulf","ispaghula","lactitol"],t.s)
B.b0=s(["oral rehydration","racecadotril","loperamide","zinc sulfate dispersible"],t.s)
B.cy=s(["ondansetron","domperidone","metoclopramide"],t.s)
B.a0=s(["albendazole","mebendazole","ivermectin"],t.s)
B.cY=s(["salbutamol","levosalbutamol","ipratropium","tiotropium","budesonide","formoterol","salmeterol","fluticasone","montelukast","theophylline","etofylline","etophyllin","doxofylline","acebrophylline"],t.s)
B.aF=s(["phenylephrine","chlorpheniramine","xylometazoline","oxymetazoline","cetirizine"],t.s)
B.ao=s(["dextromethorphan","ambroxol","guaifenesin","bromhexine","levocloperastine"],t.s)
B.d5=s(["cetirizine","levocetirizine","fexofenadine","loratadine","desloratadine"],t.s)
B.as=s(["artemether","artesunate","arteether","chloroquine","hydroxychloroquine","primaquine","quinine","mefloquine"],t.s)
B.b1=s(["rifampicin","isoniazid","ethambutol","pyrazinamide"],t.s)
B.aW=s(["fluconazole","itraconazole","ketoconazole","clotrimazole","terbinafine","luliconazole","miconazole","griseofulvin"],t.s)
B.bU=s(["eye","ophthalmic","opthalmic","ocular"],t.s)
B.av=s(["ear drop","ear solution","ear suspension"],t.s)
B.bB=s(["cutaneous","cream","ointment","lotion"],t.s)
B.bJ=s(["amoxicillin","azithromycin","clarithromycin","cefixime","cefuroxime","cefpodoxime","cephalexin","cefadroxil","doxycycline","ciprofloxacin","levofloxacin","ofloxacin","norfloxacin","metronidazole","linezolid","sulfamethoxazole"],t.s)
B.dw=s(["sumatriptan","rizatriptan","zolmitriptan","naratriptan","flunarizine","propranolol","topiramate"],t.s)
B.aw=s(["betahistine","cinnarizine","prochlorperazine","meclizine","dimenhydrinate"],t.s)
B.cz=s(["zolpidem","melatonin","eszopiclone","zopiclone","nitrazepam"],t.s)
B.aZ=s(["clonazepam","alprazolam","lorazepam","diazepam","etizolam","buspirone","escitalopram","propranolol"],t.s)
B.aE=s(["escitalopram","sertraline","fluoxetine","paroxetine","venlafaxine","duloxetine","mirtazapine","amitriptyline"],t.s)
B.Z=s(["phenytoin","levetiracetam","valproate","sodium valproate","divalproex","carbamazepine","oxcarbazepine","lamotrigine","phenobarbital"],t.s)
B.am=s(["pregabalin","gabapentin","methylcobalamin","duloxetine","amitriptyline"],t.s)
B.aq=s(["dicyclomine","drotaverine","hyoscine","mebeverine","mefenamic"],t.s)
B.aR=s(["paracetamol","ibuprofen","diclofenac","aceclofenac","naproxen","etoricoxib","nimesulide","mefenamic","ketorolac","piroxicam","meloxicam","tramadol","tapentadol"],t.s)
B.cI=s(["paracetamol"],t.s)
B.ah=s(["iron","ferrous","haematinic","folic acid"],t.s)
B.cV=s(["calcium carbonate","calcium citrate","calcium 500","vitamin d3","cholecalciferol"],t.s)
B.ac=s(["disodium hydrogen","potassium citrate"],t.s)
B.aY=s(["multivitamin","multivitamins","vitamin b-complex","b-complex","haematinic"],t.s)
B.p=new A.au([B.dc,B.aT,B.dp,B.aN,B.cS,B.d3,B.ci,B.dC,B.dm,B.a5,B.de,B.b4,B.br,B.d2,B.bt,B.dg,B.dk,B.cg,B.ck,B.dl,B.bl,B.bC,B.bI,B.bH,B.c1,B.ak,B.ba,B.ar,B.cJ,B.aO,B.cq,B.aV,B.dd,B.dy,B.bs,B.ai,B.db,B.b5,B.cm,B.az,B.cL,B.aI,B.df,B.a6,B.bo,B.aP,B.c4,B.b6,B.d6,B.bE,B.bc,B.aj,B.du,B.ag,B.ct,B.c3,B.c6,B.cn,B.cO,B.d7,B.y,B.a8,B.cl,B.b0,B.dv,B.cy,B.dz,B.a0,B.bn,B.cY,B.bv,B.aF,B.by,B.ao,B.bg,B.d5,B.co,B.as,B.dh,B.b1,B.c0,B.aW,B.bT,B.bU,B.bO,B.av,B.d8,B.bB,B.cc,B.bJ,B.A,B.dw,B.dt,B.aw,B.d9,B.cz,B.bj,B.aZ,B.bD,B.aE,B.bZ,B.Z,B.cw,B.am,B.bA,B.aq,B.cG,B.aR,B.bX,B.cI,B.b_,B.ah,B.bp,B.cV,B.bf,B.ac,B.dx,B.aY],A.ae("au<j<a>,j<a>>"))
B.dO={"What it is used for":0,"How it works":1,"Side effects":2,"Who should not take it":3}
B.dq=s(["Medical uses","Medical use","Uses","Indications"],t.s)
B.cj=s(["Mechanism of action","Mechanism"],t.s)
B.au=s(["Side effects","Adverse effects","Side-effects"],t.s)
B.an=s(["Contraindications"],t.s)
B.dE=new A.aa(B.dO,[B.dq,B.cj,B.au,B.an],A.ae("aa<a,j<a>>"))
B.dG=new A.au([4379,u.C,4429,u.C,4471,u.C,4472,u.C,4479,u.C,4532,u.d,4689,u.d],t.v)
B.dN={"2018-09-07":0,"2019-01-11":1,"2024-08-02":2,"2026-06-11":3}
B.dK=new A.au([4379,"Aceclofenac + Paracetamol + Rabeprazole",4380,"Nimesulide + Diclofenac",4381,"Nimesulide + Cetirizine + Caffeine",4382,"Nimesulide + Tizanidine",4383,"Paracetamol + Cetirizine + Caffeine",4384,"Diclofenac + Tramadol + Chlorzoxazone",4385,"Dicyclomine + Paracetamol + Domperidone",4386,"Diclofenac + Tramadol + Paracetamol",4387,"Diclofenac + Paracetamol + Chlorzoxazone + Famotidine",4388,"Naproxen + Paracetamol",4389,"Nimesulide + serratiopeptidase",4390,"Paracetamol + Diclofenac + Famotidine",4391,"Nimesulide + Pitofenone + Fenpiverinium + benzyl alcohol",4392,"Omeprazole + Paracetamol + Diclofenac",4393,"Nimesulide + Paracetamol injection",4394,"Tamsulosin + Diclofenac",4395,"Paracetamol + Phenylephrine + Chlorpheniramine + Dextromethorphan + Caffeine",4396,"Diclofenac + Zinc Carnosine",4397,"Diclofenac + paracetamol + chlorpheniramine maleate + magnesium trisilicate",4398,"Paracetamol + Pseudoephedrine + Cetirizine",4399,"Phenylbutazone + Sodium Salicylate",4400,"Lornoxicam + Paracetamol + Trypsin",4401,"Paracetamol + Mefenamic Acid + Ranitidine + Dicyclomine",4402,"Nimesulide + Dicyclomine",4403,"Heparin + Diclofenac",4404,"Glucosamine + Methyl Sulfonyl Methane + Vitamin D3 + Manganese + Boron + Copper + Zinc",4405,"Paracetamol + Tapentadol",4406,"Tranexamic Acid + Proanthocyanidin",4407,"Lornoxicam + Paracetamol + Tramadol",4408,"Lornoxicam + Paracetamol + Serratiopeptidase",4409,"Diclofenac + Paracetamol + Magnesium trisilicate",4410,"Paracetamol + Domperidone + Caffeine",4412,"combikit of 3 tablets of Serratiopeptidase (enteric coated 20000 units) + Diclofenac Potassium & 2 tablets of Doxycycline",4413,"Nimesulide + Paracetamol suspension",4414,"Aceclofenac + Paracetamol + Famotidine",4415,"Aceclofenac + Zinc Carnosine",4416,"Paracetamol + Disodium Hydrogen Citrate + Caffeine",4417,"Paracetamol + DL Methionine",4418,"Disodium Hydrogen citrate + Paracetamol",4419,"Paracetamol + Caffeine + Codeine Phosphate",4420,"Aceclofenac (SR) + Paracetamol",4421,"Diclofenac + Paracetamol injection",4422,"Azithromycin + Cefixime",4423,"Amoxicillin + Dicloxacillin",4424,"Azithromycin + Levofloxacin",4425,"Cefixime + Linezolid",4426,"Amoxicillin + Cefixime + Potassium Clavulanic Acid",4427,"Ofloxacin + Nitazoxanide",4428,"Cefpodoxime Proxetil + Levofloxacin",4429,"Combikit of Azithromycin, Secnidazole and Fluconazole",4430,"Levofloxacin + Ornidazole + Alpha Tocopherol Acetate",4431,"Nimorazole + Ofloxacin",4432,"Azithromycin + ofloxacin",4433,"Amoxicillin + Tinidazole",4434,"Doxycycline + Serratiopeptidase",4435,"Cefixime + levofloxacin",4436,"Ofloxacin + Metronidazole + Zinc Acetate",4437,"Diphenoxylate + Atropine + Furazolidone",4438,"Combikit of Fluconazole Tablet, Azithromycin Tablet and Ornidazole Tablets",4439,"Ciprofloxacin + Phenazopyridine",4440,"Amoxicillin + Dicloxacillin + Serratiopeptidase",4441,"Azithromycin + Cefpodoxime",4442,"Lignocaine + Clotrimazole + Ofloxacin + Beclomethasone",4443,"Cefuroxime + Linezolid",4444,"Ofloxacin + Ornidazole + Zinc bisglycinate",4445,"Metronidazole + Norfloxacin",4446,"Ciprofloxacin + Fluticasone + Clotrimazole + Neomycin",4447,"Metronidazole + Tetracycline",4448,"Cephalexin + Neomycin + Prednisolone",4449,"Azithromycin + Ambroxol",4450,"Cilnidipine + Metoprolol succinate + Metoprolol tartrate",4451,"L-Arginine + Sildenafil",4452,"Atorvastatin + Vitamin D3 + Folic acid + Vitamin B12 + Pyridoxine",4453,"Metformin + Atorvastatin",4454,"Clindamycin + Telmisartan",4455,"Olmesartan + Hydrochlorothiazide + Chlorthalidone",4456,"L-5- Methyltetrahydrofolate calcium + Escitalopram",4457,"Paracetamol + Promethazine",4458,"Betahistine + Ginkgo Biloba Extract + Vinpocetine + Piracetam",4459,"Cetirizine + Diethyl Carbamazine",4460,"Doxylamine + Pyridoxine + Mefenamic Acid + Paracetamol",4461,"Drotaverine + Clidinium + Chlordiazepoxide",4462,"Flupentixol + Escitalopram",4463,"Gabapentin + Mecobalamin + Pyridoxine + Thiamine",4464,"Imipramine + Chlordiazepoxide + Trifluoperazine + Trihexyphenidyl",4465,"Chlorpromazine + Trihexyphenidyl",4466,"Ursodeoxycholic Acid + Silymarin",4467,"Metformin 1000/ 1000/ 500/ 500 mg + Pioglitazone 7.5/ 7.5/ 7.5/ 7.5 mg + Glimepiride 1/ 2/ 1/ 2 mg",4468,"Gliclazide 80 mg + Metformin 325 mg",4469,"Voglibose + Metformin + Chromium Picolinate",4470,"Pioglitazone 7.5/ 7.5 mg + Metformin 500/ 1000 mg",4471,"Glimepiride 1mg/ 2mg/ 3mg + Pioglitazone 15mg/ 15mg/ 15mg + Metformin 1000mg/ 1000mg/ 1000mg",4472,"Glimepiride 1mg/ 2mg + Pioglitazone 15mg/ 15mg + Metformin 850mg/ 850mg",4473,"Metformin 850mg + Pioglitazone 7.5 mg + Glimepiride 2mg",4474,"Metformin 850mg + Pioglitazone 7.5 mg + Glimepiride 1mg",4475,"Metformin 500mg/ 500mg + Gliclazide SR 30mg/ 60mg + Pioglitazone 7.5mg/ 7.5mg",4476,"Voglibose + Pioglitazone + Metformin",4477,"Metformin + Bromocriptine",4478,"Metformin + Glimepiride + Methylcobalamin",4479,"Pioglitazone 30 mg + Metformin 500 mg",4480,"Glipizide 2.5mg + Metformin 400 mg",4481,"Pioglitazone 15 mg + Metformin 850 mg",4482,"Metformin ER + Gliclazide MR + Voglibose",4483,"Chromium Polynicotinate + Metformin",4484,"Metformin + Gliclazide + Pioglitazone + Chromium Polynicotinate",4485,"Metformin + Gliclazide + Chromium Polynicotinate",4486,"Metformin (sustained release) 500mg + Pioglitazone 15 mg + Glimepiride 3mg",4487,"Metformin (SR) 500mg + Pioglitazone 5mg",4488,"Chloramphenicol + Beclomethasone + Clotrimazole + Lignocaine",4489,"Chloramphenicol + Ofloxacin + Lignocaine + Glycerine and Propylene glycol",4490,"Chloramphenicol + Lignocaine + Betamethasone + Clotrimazole + Ofloxacin + Antipyrine",4491,"Ofloxacin + Clotrimazole + Betamethasone + Lignocaine",4492,"Gentamicin Sulphate + Clotrimazole + Betamethasone + Lignocaine",4493,"Ofloxacin + Clotrimazole + Beclomethasone + Lignocaine",4494,"Beclomethasone + Clotrimazole + Chloramphenicol + Gentamicin + Lignocaine ear drop",4495,"Flunarizine + Paracetamol + Domperidone",4496,"Rabeprazole + Zinc carnosine",4497,"Magaldrate + Famotidine + Simethicone",4498,"Cyproheptadine + Thiamine",4499,"Magaldrate + Ranitidine + Pancreatin + Domperidone",4500,"Ranitidine + Magaldrate + Simethicone",4501,"Magaldrate + Papain + Fungal diastase + Simethicone",4502,"Rabeprazole + Zinc + Domperidone",4503,"Famotidine + Oxytacaine + Magaldrate",4504,"Ranitidine + Domperidone + Simethicone",4505,"Alginic Acid + Sodium Bicarbonate + Dried Aluminium Hydroxide + Magnesium Hydroxide",4506,"Clidinium + Paracetamol + Dicyclomine + Activated Dimethicone",4507,"Furazolidone + Metronidazole + Loperamide",4508,"Rabeprazole + Diclofenac + Paracetamol",4509,"Ranitidine + Magaldrate",4510,"Norfloxacin + Metronidazole + Zinc Acetate",4511,"Zinc Carnosine + Oxetacaine",4512,"Oxetacaine + Magaldrate + Famotidine",4513,"Pantoprazole (as Enteric Coated Tablet) + Zinc Carnosine (as Film Coated Tablets)",4514,"Zinc Carnosine + Magnesium Hydroxide + Dried Aluminium Hydroxide + Simethicone",4515,"Zinc Carnosine + Sucralfate",4516,"Mebeverine & Inner HPMC capsule (Streptococcus Faecalis + Clostridium butyricum + Bacillus mesentricus + Lactic Acid Bacillus)",4517,"Clindamycin + Clotrimazole + Lactic Acid Bacillus",4518,"Sildenafil + Estradiol Valerate",4519,"Clomifene Citrate + Ubidecarenone + Zinc + Folic Acid + Methylcobalamin + Pyridoxine + Lycopene + Selenium + Levocarnitine Tartrate + L-Arginine",4520,"Thyroxine + Pyridoxine + Folic Acid",4521,"Gentamicin + Dexamethasone + Chloramphenicol + Tobramycin + Ofloxacin",4522,"Dextromethorphan + Levocetirizine + Phenylephrine + Zinc",4523,"Nimesulide + Loratadine + Phenylephrine + Ambroxol",4524,"Bromhexine + Phenylephrine + Chlorpheniramine Maleate",4525,"Dextromethorphan + Bromhexine + Guaifenesin",4526,"Paracetamol + Loratadine + Phenylephrine + Dextromethorphan + Caffeine",4527,"Nimesulide + Phenylephrine + Caffeine + Levocetirizine",4528,"Azithromycin + Acebrophylline",4529,"Diphenhydramine + Terpine + Ammonium Chloride + Sodium Chloride + Menthol",4530,"Nimesulide + Paracetamol + Cetirizine + Phenylephrine",4531,"Paracetamol + Loratadine + Dextromethorphan + Pseudoephedrine + Caffeine",4532,"Chlorpheniramine Maleate + Ammonium Chloride + Sodium Citrate",4533,"Cetirizine + Phenylephrine + Paracetamol + Zinc Gluconate",4534,"Ambroxol + Guaifenesin + Ammonium Chloride + Phenylephrine + Chlorpheniramine Maleate + Menthol",4535,"Dextromethorphan + Bromhexine + Chlorpheniramine maleate + Guaifenesin",4536,"Levocetirizine + Ambroxol + Phenylephrine + Guaifenesin",4537,"Dextromethorphan + Chlorpheniramine + Chlorpheniramine maleate",4538,"Cetirizine + Ambroxol + Guaifenesin + Ammonium chloride + Phenylephrine + Menthol",4539,"Chlorpheniramine + Phenylephrine + Caffeine",4540,u.y,4541,"Terpin hydrate + Dextromethorphan + Menthol",4542,"Dextromethorphan + Phenylephrine + Zinc Gluconate + Menthol",4543,"Chlorpheniramine + Codeine + Sodium citrate + Menthol syrup",4544,"Enrofloxacin + Bromhexine",4545,"Bromhexine + Dextromethorphan + Phenylephrine + Menthol",4546,"Levofloxacin + Bromhexine",4547,"Levocetirizine + Ranitidine",4548,"Levocetirizine + Phenylephrine + Ambroxol + Guaifenesin + Paracetamol",4549,"Cetirizine + Dextromethorphan + Phenylephrine + Zinc gluconate + Paracetamol + Menthol",4550,"Paracetamol + Pseudoephedrine + Dextromethorphan + Cetirizine",4551,"Diphenhydramine + Guaifenesin + Ammonium chloride + Bromhexine",4552,"Chlorpheniramine + Dextromethorphan + Phenylephrine + Paracetamol",4553,"Dextromethorphan + Promethazine",4554,"Diethylcarbamazine Citrate + Cetirizine + Guaifenesin",4555,"Pseudoephedrine + Dextromethorphan + Cetirizine",4556,"Chlorpheniramine + Phenylephrine + Dextromethorphan + Menthol",4557,"Ambroxol + Terbutaline + Dextromethorphan",4558,"Dextromethorphan + Chlorpheniramine + Guaifenesin",4559,"Terbutaline + Bromhexine + Guaifenesin + Dextromethorphan",4560,u.y,4561,"Paracetamol + Dextromethorphan + Chlorpheniramine",4562,"Pholcodine + Phenylephrine + Promethazine",4563,"Codeine + Levocetirizine + Menthol",4564,"Dextromethorphan + Ambroxol + Guaifenesin + Phenylephrine + Chlorpheniramine",4565,"Cetirizine + Phenylephrine + Dextromethorphan + Menthol",4566,"Roxithromycin + Serratiopeptidase",4567,"Paracetamol + Phenylephrine + Triprolidine",4568,"Acetaminophen + Loratadine + Ambroxol + Phenylephrine",4569,"Cetirizine + Acetaminophen + Dextromethorphan + Phenylephrine + Zinc gluconate",4570,"Diphenhydramine + Guaifenesin + Bromhexine + Ammonium Chloride + Menthol",4571,"Cetirizine + Dextromethorphan + Zinc Gluconate + Menthol",4572,"Paracetamol + Phenylephrine + Desloratadine + Zinc Gluconate + Ambroxol",4573,"Levocetirizine + Montelukast + Acebrophylline",4574,"Dextromethorphan + Phenylephrine + Ammonium chloride + Menthol",4575,"Dextromethorphan + Bromhexine + Guaifenesin + Menthol",4576,"Acrivastine + Paracetamol + Caffeine + Phenylephrine",4577,"Naphazoline + Carboxy Methyl cellulose + Menthol + Camphor + Phenylephrine",4578,"Dextromethorphan + Cetirizine",4579,"Nimesulide + Paracetamol + Levocetirizine + Phenylephrine + Caffeine",4580,"Terbutaline + Ambroxol + Guaifenesin + Zinc + Menthol",4581,"Codeine + Chlorpheniramine + Alcohol syrup",4582,"Dextromethorphan + Phenylephrine + Guaifenesin + Triprolidine",4583,"Diethylcarbamazine + Cetirizine + Ambroxol",4584,"Ethylmorphine + Noscapine + Chlorpheniramine Maleate",4585,"Cetirizine + Dextromethorphan + Ambroxol",4586,"Ambroxol + Guaifenesin + Phenylephrine + Chlorpheniramine",4587,"Paracetamol + Phenylephrine + Chlorpheniramine + Zinc Gluconate",4588,"Dextromethorphan + Phenylephrine + Cetirizine + Paracetamol + Caffeine",4589,"Levocetirizine + Dextromethorphan + Zinc",4590,"Paracetamol + Phenylephrine + Levocetirizine + Caffeine",4591,"Chlorpheniramine + Ammonium Chloride + Sodium Chloride",4592,"Paracetamol + Dextromethorphan + Bromhexine + Phenylephrine + Diphenhydramine",4593,"Salbutamol + Bromhexine + Guaifenesin + Menthol",4594,"Chlorpheniramine + Ammonium Chloride + Noscapine + Sodium Citrate",4595,"Cetirizine + Dextromethorphan + Bromhexine + Guaifenesin",4596,"Diethylcarbamazine + Chlorpheniramine + Guaifenesin",4597,"Ketotifen + Cetirizine",4598,"Terbutaline + Bromhexine + Etofylline",4599,"Ketotifen + Theophylline",4600,"Ambroxol + Salbutamol + Theophylline",4601,"Cetirizine + Nimesulide + Phenylephrine",4602,"Chlorpheniramine + Phenylephrine + Paracetamol + Zinc Gluconate",4603,"Acetaminophen + Guaifenesin + Dextromethorphan + Chlorpheniramine",4604,"Cetirizine + Dextromethorphan + Phenylephrine + Tulsi",4605,"Cetirizine + Phenylephrine + Paracetamol + Ambroxol + Caffeine",4606,"Guaifenesin + Dextromethorphan",4607,"Levocetirizine + Paracetamol + Phenylephrine + Caffeine",4608,"Ketotifen + Levocetirizine",4609,"Paracetamol + Levocetirizine + Phenylephrine + Zinc Gluconate",4610,"Paracetamol + Phenylephrine + Triprolidine + Caffeine",4611,"Caffeine + Paracetamol + Phenylephrine + Cetirizine",4612,"Dextromethorphan + Phenylephrine + Guaifenesin",4613,"Ambroxol + Levocetirizine + Phenylephrine + Guaifenesin + Menthol",4614,"Pseudoephedrine + Cetirizine",4615,"Dextromethorphan + Chlorpheniramine + Ammonium Chloride + Menthol",4617,"Salbutamol + Aminophylline + Guaifenesin",4618,"Salbutamol + Theophylline + Bromhexine",4619,"Chlorpheniramine + Dextromethorphan + Guaifenesin + Phenylephrine",4620,"Caffeine + Paracetamol + Chlorpheniramine",4621,"Ammonium Chloride + Dextromethorphan + Cetirizine + Menthol",4622,"Dextromethorphan + Paracetamol + Cetirizine + Phenylephrine",4623,"Chlorpheniramine + Terpin + Antimony Potassium Tartrate + Ammonium chloride + Sodium Citrate + Menthol",4624,"Terbutaline Sulphate + Etofylline + Ambroxol",4625,"Paracetamol + Codeine + Chlorpheniramine",4626,"Paracetamol + Pseudoephedrine + Cetirizine + Caffeine",4627,"Chlorpheniramine + Ammonium Chloride + Menthol",4628,"N-Acetyl Cysteine + Ambroxol + Phenylephrine + Levocetirizine",4629,"Dextromethorphan + Phenylephrine + Triprolidine + Menthol",4630,"Salbutamol + Cetirizine + Ambroxol",4631,"Dextromethorphan + Phenylephrine + Bromhexine + Guaifenesin + Chlorpheniramine",4632,"Nimesulide + Cetirizine + Phenylephrine",4633,"Naphazoline + Chlorpheniramine + Zinc Sulphate + Boric Acid + Sodium Chloride + Chlorobutol",4634,"Dextromethorphan + Phenylephrine + Guaifenesin + Cetirizine + Acetaminophen",4635,"Guaifenesin + Bromhexine + Chlorpheniramine + Paracetamol",4636,"Chlorpheniramine + Ammonium Chloride + Chloroform + Menthol",4637,"Salbutamol + Choline Theophyllinate + Ambroxol",4638,"Pseudoephedrine + Bromhexine",4639,"Cetirizine + Phenylephrine + Paracetamol + Caffeine + Nimesulide",4640,"Dextromethorphan + Cetirizine + Guaifenesin + Ammonium Chloride",4641,"Ambroxol + Salbutamol + Choline Theophyllinate + Menthol",4642,"Paracetamol + Chlorpheniramine + Ambroxol + Guaifenesin + Phenylephrine",4643,"Chlorpheniramine + Vasaka + Tolubalsam + Ammonium Chloride + Sodium Citrate + Menthol",4644,"Bromhexine + Cetirizine + Phenylephrine + Guaifenesin + Menthol",4645,"Dextromethorphan + Ambroxol + Ammonium Chloride + Chlorpheniramine + Menthol",4646,"Dextromethorphan + Phenylephrine + Cetirizine + Zinc + Menthol",4647,"Terbutaline + N-Acetyl L- Cysteine + Guaifenesin",4648,"Calcium Gluconate + Levocetirizine",4649,"Paracetamol + Levocetirizine + Pseudoephedrine",4650,"Salbutamol + Choline Theophyllinate + Carbocisteine",4651,"Chlorpheniramine + Vitamin C",4652,"Calcium Gluconate + Chlorpheniramine + Vitamin C",4653,"Chlorpheniramine + Paracetamol + Pseudoephedrine + Caffeine",4654,"Guaifenesin + Bromhexine + Chlorpheniramine + Phenylephrine + Paracetamol + Serratiopeptidase (as enteric coated granules)10000 SP Units",4655,"Paracetamol + Pheniramine",4656,"Betamethasone + Fusidic Acid + Gentamicin + Tolnaftate + Iodochlorhydroxyquinoline(ICHQ)",4657,"Clobetasol + Ofloxacin + Miconazole + Zinc Sulphate",4658,"Clobetasol + Gentamicin + Miconazole + Zinc Sulphate",4659,"Levocetirizine + Ambroxol + Phenylephrine + Paracetamol",4660,"Permethrin + Cetrimide + Menthol",4661,"Beclomethasone + clotrimazole + neomycin + iodochlorohydroxyquinone",4662,"Neomycin + Doxycycline",4663,"Ciprofloxacin + Fluocinolone + Clotrimazole + Neomycin + Chlorocresol",4664,"Clobetasol + Ofloxacin + Ketoconazole + Zinc Sulphate",4665,"Betamethasone + Gentamicin + Tolnaftate + Iodochlorhydroxyquinoloine",4666,"Clobetasol + Gentamicin + Tolnaftate + Iodochlorhydroxyquinone + Ketoconazole",4667,"Allantoin + Dimethicone + Urea + Propylene + Glycerin + Liquid paraffin",4668,"Acriflavine + Thymol + Cetrimide",4669,"Betamethasone + Neomycin + Tolnaftate + Iodo Chloro Hydroxy Quinoline + Chlorocresol",4670,"clobetasol + Neomycin + Miconazole + Clotrimazole",4671,"Ketoconazole + Tea Tree oil + Allantoin + zinc Oxide + Aloe Vera + Jojoba oil + Lavender oil + Soap noodles",4672,"Clobetasol + Ofloxacin + Ornidazole + Terbinafine",4673,"Clobetasol + Neomycin + Miconazole + Zinc Sulphate",4674,"Beclomethasone + Neomycin + Tolnaftate + Iodochlorhydroxyquinoline + Chlorocresol",4675,"Betamethasone + Gentamicin + Zinc Sulphate + Clotrimazole + Chlorocresol",4676,"Borax + Boric acid + Naphazoline + Menthol + Camphor + methyl hydroxy benzoate",4677,"Bromhexine + Dextromethorphan",4678,"Dextromethorphan + Chlorpheniramine + Bromhexine",4679,"Menthol + Anesthetic Ether",4680,"Dextromethorphan + Chlorpheniramine + Ammonium Chloride + Sodium Citrate + Menthol",4681,"Ergotamine Tartrate + Belladonna dry extract + Caffeine + Paracetamol",4682,"Gliclazide 40mg + Metformin 400mg",4683,"Paracetamol + Ambroxol + Phenylephrine + Chlorpheniramine",4684,"Ofloxacin + Ornidazole suspension",4685,"Albuterol + Etofylline + Bromhexine + Menthol",4686,"Albuterol + Bromhexine + Theophylline",4688,"Paracetamol + Phenylephrine + Levocetirizine + Sodium Citrate",4689,"Paracetamol + Propyphenazone + Caffeine",4690,"Guaifenesin + Diphenhydramine + Bromhexine + Phenylephrine",4691,"Dried Aluminum Hydroxide Gel + Propantheline + Diazepam",4692,"Bromhexine + Phenylephrine + Chlorpheniramine + Paracetamol",4693,"Beclomethasone + Clotrimazole + Gentamicin + Iodochlorhydroxyquinoline",4694,"Telmisartan + Metformin",4695,"Ammonium Citrate + Vitamin B 12 + Folic Acid + Zinc Sulphate",4696,"Levothyroxine + Pyridoxine + Nicotinamide",4697,"Benfotiamine + Metformin",4698,"Thyroid + Thiamine + Riboflavin + Pyridoxine + Calcium Pantothenate + Tocopheryl Acetate + Nicotinamide",4699,"Ascorbic Acid + Manadione Sodium Bisulphate + Rutin + Dibasic Calcium Phosphate + Adrenochrome mono Semicarbazone",4700,"Phenylephrine + Chlorpheniramine + Paracetamol + Bromhexine + Caffeine",4701,"Clotrimazole + Beclomethasone + Lignocaine + Ofloxacin + Acetic Acid + Sodium Methyl Paraben + Propyl Paraben",4702,"Nimesulide + Levocetirizine",4703,"Ofloxacin + Ornidazole injection",4704,"Gemifloxacin + Ambroxol",4705,"Glucosamine + Ibuprofen"],t.v)
B.dI=new A.au([180,"5-bromosalicyl- 4-chloranilide + Salicylic acid",181,"Activated charcoal + Fungal diastase + Lactic acid",182,"Allobarbitone + Phospho-dimethyl-isopropyl-pyrazolone",183,"Artesunate + Arteether + Artemether",184,"Atorvastatin + Acetyl Salicylic acid + Caffeine",185,"Chlormezanone + Paracetamol + Diclofenac sodium",186,"Chlormezanone + Paracetamol + Ibuprofen",187,"Chlorzoxazone + Ibuprofen + Paracetamol + Diclofenac + Oxyphenbutazone + Magnesium Hydroxide",188,"Chlorzoxazone + Paracetamol + Ibuprofen + Diclofenac sodium",189,"Ciprofloxacin + Tinidazole + Dicyclomine",190,"Dicyclomine + Dextromethorphan + Paracetamol",191,"Dicyclomine + Paracetamol + Chlordiazepoxide",192,"Dicyclomine + Paracetamol + Phenylisopropyl Pyrazolone",193,"Dicyclomine + Serratiopeptidase",194,"Ibuprofen + Colchicine",195,"Ibuprofen + Dextropropoxyphene + Paracetamol",196,"Ibuprofen + Paracetamol + Colchicine",197,"Ibuprofen + Paracetamol + Magnesium Trisilicate",198,"Mebeverine + Alprazolam",199,"Mecobalamin + Methenamine mandelate",200,"Norfloxacin + Tinidazole + Dicyclomine",201,"Norfloxacin + Tinidazole + Loperamide",202,"Ondansetron + Paracetamol",203,"Paracetamol + Alprazolam",204,"Paracetamol + Diclofenac Sodium + Amoxicillin + Cloxacillin + Pantoprazole + Lactic Acid Bacillus + Serratiopeptidase",205,"Paracetamol + Diclofenac sodium + Magnesium Trisilicate + Chlorpheniramine Maleate",206,"Paracetamol + Ketoprofen + Dextropropoxyphene",207,"Ranitidine + Dicyclomine + Clidinium Bromide",208,"Ranitidine + Omeprazole",209,"Acriflavine + Gentian violet + Brilliant green",210,"Allantoin + Triclosan + Vitamin E + Zinc Oxide",211,"Allantoin + Vitamin E + Camellia Sinensis",212,"Atorvastatin + Omega 3 Fatty Acid 250mg",213,"Atorvastatin + Ubidecarenone",214,"Cefixime + Lactobacillus + Clavulanic Acid",215,"Cefixime + Ornidazole",216,"Ceftriaxone + Vancomycin",217,"Cefuroxime + Ornidazole",218,"Diclofenac + Pitofenone Hydrochloride + Fenpiverinium Bromide + Paracetamol",219,"Dicyclomine + Paracetamol + Dextropropoxyphene + Chlordiazepoxide",220,"Dicyclomine + Paracetamol + Dimethylpolysiloxane",221,"Dicyclomine + Paracetamol + Simethicone",222,"Doxycycline + Tinidazole",223,"Drotaverine + Omeprazole",224,"Fenpiverinium Bromide + Diclofenac Sodium + Pitofenone Hydrochloride",225,"Glucosamine + Ascorbic Acid",226,"Glucosamine + Boswellia Serrata",227,"Glucosamine + Calcium Carbonate",228,"Glucosamine + Cetyl Myristate Oleate",229,"Glucosamine + Chondroitin sulphate + Methyl sulfonyl methane",230,"Glucosamine + Chondroitin sulphate + Vitamin C + Manganese sulphate",231,"Glucosamine + Chondroitin + Vitamin C + Vitamin E + Manganese",232,"Glucosamine + Chondroitin + Vitamin C",233,"Glucosamine + Chondroitin + Vitamin C + Vitamin E + Manganese sulphate + Sodium borate + Selenium dioxide",234,"Glucosamine + Cholecalciferol + Manganese + Ascorbic acid",235,"Glucosamine + Manganese",236,"Glucosamine + Mecobalamin + Dimethyl Sulfone",237,"Glucosamine + Mecobalamin",238,"Glucosamine + Mecobalamin + Milk calcium",239,"Glucosamine + Methyl sulfonyl methane",240,"Glucosamine + Methyl sulfonyl methane + Cetyl Myristate",241,"Glucosamine + Vitamin C + Calcium + Methyl Sulfonyl Methane + Chondroitin + Manganese",242,"Glucosamine + Vitamin C + Vitamin E + Chondroitin sulphate + Methyl sulfonyl methane + Manganese sulphate",243,"Glucosamine sulphate + Chondroitin sulphate + Vitamin E + Manganese",244,"Glucosamine + Calcium + Vitamin D3",245,"Ornidazole + Doxycycline",246,"Ornidazole + Fluconazole + Azithromycin",247,"Propranolol + Hydralazine",248,"Propranolol + Hydrochlorothiazide + Dihydralazine",249,"Ranitidine + Dicyclomine + Nimesulide",250,"Ranitidine + Dicycloverine + Simethicone",251,"Ranitidine + Drotaverine",252,"Telmisartan + Ramipril + Hydrochlorothiazide",253,"Ibuprofen + Paracetamol + Phenylephrine + Chlorpheniramine maleate",254,"Nimesulide + Phenylephrine + Chlorpheniramine maleate + Caffeine",255,"Nimesulide + Pitofenone + Fenpiverinium Bromide",256,"Nimesulide + Pseudoephedrine + Cetirizine",257,"Ofloxacin + Diclofenac + Lignocaine",258,"Ondansetron + Omeprazole",259,"Hydrochlorothiazide + Ramipril + Losartan Potassium"],t.v)
B.dF=new A.au([3285,"Amylase + Protease + Glucoamylase + Pectinase + Alpha Galactosidase + Lactase + Beta-Gluconase + Cellulase + Lipase + Bromelain + Xylanase + Hemicellulase + Malt diastase + Invertase + Papain",3286,"Antimony Potassium Tartrate + Dried Ferrous Sulphate",3287,"Benfotiamine + Silymarin + L-Ornithine L-aspartate + Sodium Selenite + Folic acid + Pyridoxine hydrochloride",3288,"Bismuth Ammonium Citrate + Papain",3289,"Cyproheptadine HCl + Thiamine HCl + Riboflavine + Pyridoxine HCl + Niacinamide",3290,"Cyproheptadine Hydrochloride + Tricholine Citrate + Thiamine Hydrochloride + Riboflavine + Pyridoxine Hydrochloride",3291,"Rabeprazole Sodium (As enteric coated tablet) + Clidinium Bromide + Dicyclomine HCl + Chlordiazepoxide",3292,"Fungal Diastase + Papain + Nux vomica Tincture + Cardamom Tincture + Casein Hydrolysed + Alcohol",3293,"Mefenamic Acid + Paracetamol Injection",3294,"Omeprazole Magnesium + Dicyclomine HCl",3295,"S-adenosyl methionine + Metadoxine + Ursodeoxycholic acid + L-Methylfolate Calcium eq. to L-Methylfolate + Choline bitartrate + Silymarin + L-ornithine L- aspartate + Inositol + Taurine",3296,"Silymarin + Thiamine Mononitrate + Riboflavin + Pyridoxine HCl + Niacinamide + Calcium pantothenate + Vitamin B12",3297,"Silymarin + Pyridoxine HCl + Cyanocobalamin + Niacinamide + Folic Acid",3298,"Silymarin + Vitamin B6 + Vitamin B12 + Niacinamide + Folic acid + Tricholine Citrate",3299,"Sodium Citrate + Citric Acid Monohydrate Flavored with Cardamom Oil, Caraway Oil, Cinnamon Oil, Clove Oil, Ginger Oil + Alcohol",3300,"Sucralfate + Aceclofenac",3301,"Sucralfate + Domperidone + Dimethicone",3302,"Sucralfate + Domperidone",3303,"Tincture Ipecacuanha + Tincture Urgenia + Camphorated Opium Tincture + Aromatic Spirit of Ammonia + Chloroform + Alcohol",3304,"Ursodeoxycholic Acid + Metformin HCl",3305,"Weak Ginger tincture + Aromatic Spirit of Ammonia + Peppermint Spirit + Chloroform + Sodium Bicarbonate + Compound Cardamom + Alcohol",3306,"Sucralfate + Pantoprazole Sodium + Zinc Gluconate + Light Magnesium Carbonate",3307,"Aloe + Vitamin E Soap",3308,"Povidone Iodine + Metronidazole + Aloe",3309,"Azelaic acid + Tea Tree Oil + Salicylic acid + Allantoin + Zinc oxide + Aloe vera + Jojoba oil + Vitamin E + Soap noodles",3310,"Azithromycin + Adapalene",3311,"Calamine + Aloes + Allantoin",3312,"Calamine + Diphenhydramine Hydrochloride + Aloe + Glycerine + Camphor",3313,"Chlorphenesin + Zinc oxide + Starch",3314,"Clindamycin Phosphate + Zinc acetate",3315,"Gamma Benzene Hexachloride + Benzocaine",3316,"Glucosamine hydrochloride + Diacerein + Menthol + Camphor + Capsaicin",3317,"Hydroquinone 2.0%w/w + Octyl Methoxycinnamate 5.0% w/w + Oxybenzone 30 % w/w",3318,"Ketoconazole + Zinc Pyrithione + D-Panthenol + Tea Tree Oil + Aloes",3319,"Ketoconazole + Aloe vera + Vitamin A Acetate",3320,"Ketoconazole + Aloes + ZPTO",3321,"Kojic Acid + Arbutin + Octinoxate + Vitamin E + Mulberry",3322,"Lornoxicam + capsaicin + menthol + camphor",3323,"Lornoxicam + Thiocolchicoside + Oleum Lini + Menthol + Methyl salicylate",3324,"Menthol + Aloe vera Topical Spray",3325,"Menthol + Lignocaine HCl + Aloe vera gel + Clotrimazole + Diphenhydramine",3326,"Miconazole nitrate + Gentamicin + Fluocinolone Acetonide + Zinc Sulphate",3327,"Miconazole + Tinidazole",3328,"Minoxidil + Aminexil + Alcohol",3329,"Minoxidil + Azelaic acid + saw palmetto",3330,"Minoxidil + Aminexil",3331,"Pine Bark extract + Kojic acid + Sodium Ascorbyl Phosphate",3332,"Povidone Iodine + Tinidazole + Zinc sulphate",3333,"Povidone Iodine + Ornidazole + Dexpanthenol",3334,"Salicylic acid + Aloe vera + Allantoin + D-Panthenol",3335,"Silver sulphadiazine + Chlorhexidine Gluconate solution + Allantoin + Aloe vera gel + Vitamin E acetate",3336,"Sodium salicylate + Zinc gluconate + Pyridoxine HCl",3337,"Tetracycline + Colistin Sulphate",3338,"Clomiphene + Ubidecarenone",3339,"Combikit of Clomiphene Citrate + Estradiol Valerate",3340,"Flavoxate HCl + Ofloxacin",3341,"Clomiphene Citrate + N-Acetylcysteine",3342,"Evening Primerose Oil + Cod liver oil",3343,"Sildenafil Citrate + Papaverine + L-Arginine",3344,"Tranexamic acid + Mefenamic acid + Vitamin K1",3345,"Divalproex Sodium + Oxcarbazepine",3346,"Divalproex Sodium + Levetiracetam",3347,"Ergotamine tartrate + Caffeine + Paracetamol + Prochlorperazine maleate",3348,"Piracetam + Ginkgo biloba extracts + Vinpocetine",3349,"Ginkgo biloba + methylcobalamin",3350,"Ginkgo biloba + methylcobalamin + Alpha lipoic acid + Pyridoxine HCl",3351,"Ginseng Extract + Dried extract of Ginkgo Biloba",3352,"Meclizine HCl + Paracetamol + Caffeine",3353,"Nicergoline + Vinpocetine",3354,"Gamma Linolenic Acid + Methylcobalamin",3355,"Beclomethasone Dipropionate + Neomycin Sulphate + Clotrimazole + Lignocaine HCl",3356,"Boric acid + Phenylephrine HCl + Naphazoline Nitrate + Menthol + Camphor",3357,"Naphazoline HCl + Chlorpheniramine Maleate + Zinc Sulphate + Hydroxy Propyl Methyl Cellulose",3358,"Chlorpheniramine Maleate + Naphazoline HCl + Zinc Sulphate + Sodium Chloride + Hydroxy Propyl Methyl Cellulose",3359,"Chlorpheniramine Maleate + Naphazoline HCl + Hydroxy Propyl Methyl Cellulose",3360,"Chlorpheniramine Maleate + Sodium Chloride + Boric Acid + Tetrahydrozoline HCl",3361,"Chlorpheniramine Maleate + Phenylephrine HCl + Antipyrine",3362,"Ketorolac Tromethamine + Chlorpheniramine Maleate + Phenylephrine HCl + Hydroxy Propyl Methyl Cellulose",3363,"Ketorolac Tromethamine + Flurometholone",3364,"Naphazoline HCl + Zinc Sulphate + Boric Acid + Sodium Chloride + Chlorpheniramine Maleate",3365,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Boric Acid + Borax + Menthol + Camphor",3366,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Sodium Chloride + Zinc Sulphate",3367,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid",3368,"Naphazoline HCl + Chlorpheniramine Maleate + Methyl Cellulose",3369,"Naphazoline HCl + Hydroxy Methyl Cellulose + Boric Acid + Menthol + Camphor",3370,"Naphazoline HCl + Boric Acid + Menthol + Camphor + Methyl Cellulose + Chlorpheniramine Maleate + Zinc Sulphate + Sodium Chloride",3371,"Naphazoline HCl + Phenylephrine HCl + HPMC + Chlorpheniramine Maleate + Menthol + Camphor",3372,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Sodium Chloride + Zinc Sulphate + Menthol + Camphor",3373,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Zinc Sulphate",3374,"Naphazoline HCl + Azelastine HCl + Sodium Carboxy Methyl Cellulose + Menthol + Camphor + Stabilized Oxychlorocomplex",3375,"Naphazoline HCl + Sodium Carboxy Methyl Cellulose + Menthol + Camphor + Stabilized Oxychlorocomplex",3376,"Naphazoline Nitrate + Chlorpheniramine Maleate + Phenylephrine HCl + Hydroxy Methyl Cellulose + Boric Acid + Menthol + Camphor",3377,"Naphazoline Nitrate + Chlorpheniramine Maleate + Zinc Sulphate + Boric Acid + Sodium Chloride",3378,"Norfloxacin + Tinidazole (with Betacyclodextrin) Eye ointment",3379,"Ofloxacin + Beclomethasone Dipropionate + Lignocaine HCl",3380,"Naphazoline HCl + Chlorpheniramine Maleate + Phenylephrine HCl + Menthol + Camphor",3381,"Phenylephrine HCl + Naphazoline HCl + Menthol + Camphor + Hydroxy Propyl Methyl Cellulose",3382,"Phenylephrine HCl + Naphazoline HCl + Menthol + Camphor",3383,"Sulphacetamide Sodium + Zinc Sulphate + Chlorpheniramine Maleate + Boric acid + Sodium Chloride",3384,"Zinc Sulphate + Boric acid + Naphazoline HCl + Sodium Chloride + Phenyl Ethyl Alcohol",3385,"Cetirizine HCl + Paracetamol + Phenylephrine HCl",3386,"Cetirizine HCl + Phenylephrine HCl",3387,"Levocetirizine + Phenylephrine HCl",3388,"Levocetirizine + Phenylephrine HCl + Paracetamol",3389,"Phenylephrine HCl + Paracetamol + Levocetirizine HCl + Menthol",3390,"Levocetirizine HCl + Ambroxol HCl + Paracetamol",3391,"Levocetirizine HCl + Ambroxol HCl + Phenylephrine HCl",3392,"Diethylcarbamazine Citrate + Chlorpheniramine maleate",3393,"Diethylcarbamazine Citrate + Levocetirizine HCl",3394,"Ambroxol HCl + Phenylephrine HCl + Guaifenesin",3395,"Bromhexine HCl + Phenylephrine HCl",3396,"Etofylline + Theophylline anhydrous eq. to Theophylline hydrate + Ambroxol HCl",3397,"Etofylline + Theophylline anhydrous eq. to Theophylline hydrate + Montelukast",3398,"Ambroxol HCl + Terbutaline Sulphate + Ammonium Chloride + Guaifenesin + Menthol",3399,"Ambroxol HCl + Salbutamol Sulphate + Ammonium Chloride + Guaifenesin + Menthol",3400,"Cetirizine HCl + Terbutaline Sulphate + Ambroxol HCl + Guaifenesin",3401,"Dextromethorphan Hydrobromide + Chlorpheniramine Maleate + Ammonium Chloride + Sodium Citrate + Menthol",3402,"Salbutamol Sulphate + Bromhexine HCl + Guaifenesin + Ammonium Chloride + Menthol",3403,"Terbutaline Sulphate + Bromhexine HCl + Chlorpheniramine Maleate",3404,"Chlorpheniramine Maleate + P.G Sulphonate + Ammonium Chloride + Sodium Citrate + Menthol",3405,"Aminophylline + Ammonium Chloride + Sodium Citrate",3406,"Paracetamol + Chlorpheniramine Maleate + Phenyl Propanolamine",3407,"Trithioparamethoxyphenyl Propene + Chlorpheniramine Maleate",3408,"Aceclofenac 50mg + Paracetamol 125mg oral liquid",3409,"Aceclofenac 50mg + Paracetamol 125mg tablet",3410,"Adenosine triphosphate diphosphate + Magnesium Orotate",3411,"Amoxicillin Trihydrate + Dicloxacillin Sodium + Lactobacillus",3412,"Camylofin Dihydrochloride 25 mg + Paracetamol 300mg",3413,"Cefixime + Acetyl Cysteine",3414,"Cephalexin Monohydrate + Serratiopeptidase",3415,"Cetyl Myristoleate + glucosamine Sulphate Potassium + Methyl Sulfonyl methane",3416,"Diacerein IP + Glucosamine Sulphate Potassium Chloride USP + MSM (Methylsulphonyl Methane) + Cetyl Myristoleate",3417,"Paracetamol + Diclofenac Potassium + Caffeine Anhydrous",3418,"Diclofenac sodium + Thiocolchicoside Injection",3419,"Doxycycline + Ornidazole + Bromelain + Lactobacillus Rhamnosus + Lactobacillus Reuteri RC",3420,"Doxycycline HCl + Betacyclodextrin + Serratiopeptidase",3421,"Erythromycin stearate eq.to Erythromycin + Lactic acid Bacillus",3422,"Etodolac + Paracetamol + Serratiopeptidase",3423,"Flupirtine Maleate 400 mg + Paracetamol 325 mg tablet",3424,"Glucosamine sulphate potassium chloride 410 mg + Chondroitin Sulphate 100 mg",3425,"Glucosamine sulphate potassium chloride + Methyl Sulphonyl Methane (MSM) + Sodium Borate + Copper Sulphate pentahydrate + Manganese Sulphate + Vitamin D3",3426,"Glucosamine Sulphate + Sodium chloride + Manganese + Boron + Zinc + Copper",3427,"Glucosamine sulphate + Chondroitin sulphate + Methylsulfonylmethane + Vitamin D3 + Vitamin E + Vitamin C + Selenium + Elemental Zinc + Elemental Manganese + Elemental Chromium + Elemental Copper + Elemental Boron",3428,"Glucosamine sulphate + Methyl sulfonyl methane + manganese sulphate + Vit E acetate + calcium Carbonate",3429,"Glucosamine Sulphate + Vitamin E acetate + Calcium Pantothenate + Vitamin D3",3430,"Glucosamine Sulphate Potassium chloride + Calcium Carbonate from an organic source (oyster shell) eq. to elemental Calcium + Vitamin D3",3431,"Cetyl Myristoleate + Glucosamine Sulphate Potassium chloride + Methyl sulfonyl methane",3432,"Glucosamine Sulphate Potassium chloride + Methyl sulfonyl methane + Calcium carbonate + Vitamin E + Manganese",3433,"Glucosamine Sulphate Potassium chloride + Calcium carbonate + Methyl sulfonyl methane + Vit D3",3434,"Glucosamine Sulphate Potassium + Methyl sulphate Sodium + Sulphonyl Methane + Chondroitin Sulphate Sodium + Calcium Carbonate + Vitamin D3 + Sodium Borate + Cupric Oxide + Colloidal Silicon Dioxide + Manganese Chloride",3435,"Methocarbamol + Diclofenac Sodium Injection",3436,"Paracetamol + Pentazocine",3437,"Sucralfate + Domperidone + Simethicone",3438,"Sulfaquinoxaline + Diaveridine HCl + Vitamin K",3439,"Tramadol HCl + Dicyclomine HCl + Domperidone",3440,"Tramadol HCl + Paracetamol + Caffeine + Taurine"],t.v)
B.dD=new A.au([3068,"Acetyl Salicylic Acid + Ethoheptazine",3069,"Aloe vera + Jojoba oil + Wheat germ oil + Tea tree oil",3070,"Amoxicillin + Serratiopeptidase + Lactobacillus Sporogenes",3071,"Dicyclomine + Paracetamol + Clidinium Bromide + Chlordiazepoxide",3072,"Amoxicillin + Serratiopeptidase",3073,"Aloe Extract + Allantoin + Alphatocopherol Acetate + D-Penthenol + Vitamin A",3074,"Aloe Extract + Vitamin E + Dimethicone + Glycerine",3075,"Aloe Vera + Jojoba Oil + Vitamin E",3076,"Aloe vera + Orange oil",3077,"Aloe vera + Vitamin E + Herbal",3078,"Dicyclomine + Paracetamol + Clidinium Bromide",3079,"Paracetamol + Lignocaine",3080,"Gliclazide + Chromium Picolinate",3081,"Amoxicillin + Cloxacillin + Lactic acid bacillus + Serratiopeptidase",3082,"Cefadroxyl + Probenecid",3083,"Cefuroxime + Serratiopeptidase"],t.v)
B.dH=new A.aa(B.dN,[B.dK,B.dI,B.dF,B.dD],A.ae("aa<a,P<b,a>>"))
B.dQ={sulph:0,acetaminophen:1,levalbuterol:2,albuterol:3,epinephrine:4,glyburide:5,rifampin:6,meperidine:7,isoproterenol:8,scopolamine:9,ergonovine:10,phytonadione:11,ursodiol:12,amoxy:13,fruse:14,lignoc:15,torase:16,cephal:17,cepha:18,cyclospor:19,aciclo:20,aluminium:21,mesalaz:22,guaiphen:23,beclometas:24,methylcobalamin:25,phenobarbitone:26,nicoumalone:27,etamsylate:28,dosulepin:29,benzhexol:30,"glyceryl trinitrate":31,acetylsalicylic:32,cotrimoxazole:33,"co-trimoxazole":34,"co-amoxiclav":35,coamoxiclav:36}
B.B=new A.aa(B.dQ,["sulf","paracetamol","levosalbutamol","salbutamol","adrenaline","glibenclamide","rifampicin","pethidine","isoprenaline","hyoscine","ergometrine","phytomenadione","ursodeoxycholic","amoxi","furose","lidoc","torse","cefal","cefa","ciclospor","acyclo","aluminum","mesalam","guaifen","beclomethas","mecobalamin","phenobarbital","acenocoumarol","ethamsylate","dothiepin","trihexyphenidyl","nitroglycerin","aspirin","sulfamethoxazole trimethoprim","sulfamethoxazole trimethoprim","amoxicillin clavulan","amoxicillin clavulan"],t.w)
B.dL={mecobalamin:0,"ursodeoxycholic acid":1,"alendronic acid":2,calcipotriol:3,ethinylestradiol:4,ciclosporine:5,hyoscine:6,retinol:7,nicotinamide:8,"human regular insulin":9,levamlodipine:10,paracetamol:11,salbutamol:12,levosalbutamol:13,glibenclamide:14,rifampicin:15,clavulan:16,adrenaline:17,noradrenaline:18,pethidine:19,isoprenaline:20,suxamethonium:21,aciclovir:22,valproate:23,phytomenadione:24,"vitamin b12":25,ciclosporin:26,"vitamin c":27,"vitamin b1":28,"vitamin b6":29,torasemide:30,cefalexin:31,beclometasone:32,mesalazine:33,"ispaghula husk":34,"acetylsalicylic acid":35,"glyceryl trinitrate":36,colecalciferol:37,"vitamin d3":38,"hyoscine butylbromide":39,lignocaine:40}
B.C=new A.aa(B.dL,["methylcobalamin","ursodiol","alendronate","calcipotriene","ethinyl estradiol","cyclosporine","scopolamine","vitamin a","niacinamide","insulin human","levamlodipine","acetaminophen","albuterol","levalbuterol","glyburide","rifampin","clavulanate","epinephrine","norepinephrine","meperidine","isoproterenol","succinylcholine","acyclovir","divalproex","phytonadione","cyanocobalamin","cyclosporine","ascorbic acid","thiamine","pyridoxine","torsemide","cephalexin","beclomethasone","mesalamine","psyllium husk","aspirin","nitroglycerin","cholecalciferol","cholecalciferol","hyoscine butylbromide","lidocaine"],t.w)
B.r={}
B.D=new A.aa(B.r,[],A.ae("aa<a,@>"))
B.q=new A.aa(B.r,[],A.ae("aa<b,+(b,o)>"))
B.dP={blud:0,coff:1,cof:2,caugh:3,loosmotion:4,loosemotion:5,dairia:6,dayria:7,dysentry:8,numonia:9,newmonia:10,jondis:11,throte:12,throt:13,jondice:14,tention:15,bodyache:16,bodypain:17,backpain:18,chestpain:19,kneepain:20,stomachpain:21,highbp:22,lowbp:23,highsugar:24,lowsugar:25,bloodpressure:26,bloodsugar:27,eczma:28,exema:29,soar:30,pysical:31,urin:32,wometing:33,womiting:34}
B.dJ=new A.aa(B.dP,["blood","cough","cough","cough","loose motion","loose motion","diarrhoea","diarrhoea","dysentery","pneumonia","pneumonia","jaundice","throat","throat","jaundice","tension","body ache","body pain","back pain","chest pain","knee pain","stomach pain","high bp","low bp","high sugar","low sugar","blood pressure","blood sugar","eczema","eczema","sore","physical","urine","vomiting","vomiting"],t.w)
B.dT={"aspirin acid":0,"acetyl salicylic acid":1,"ascorbic acid":2,cholecalciferol:3,colecalciferol:4,"vit d3":5,"alpha tocopherol":6,"alpha-tocopherol":7,alphatocopherol:8,tocopherol:9,tocopheryl:10,"vit e":11,thiamine:12,thiamin:13,riboflavine:14,riboflavin:15,pyridoxine:16,cyanocobalamin:17,"vitamin b 12":18,niacinamide:19,dicycloverine:20,thyroxine:21,simeticone:22,"activated dimethicone":23,dimethylpolysiloxane:24,"clavulanic acid":25,clavulanic:26,clavulanate:27,"clavulanate diluted":28,clomifene:29,hydroxyethyltheophylline:30,"hydroxyethyl theophylline":31,"diethyl carbamazine":32,"coenzyme q10":33,divalproex:34,"valproic acid":35,oxytacaine:36,oxetacaine:37,flupenthixol:38,frusemide:39,"acetyl cysteine":40,"n-acetyl cysteine":41,"n-acetylcysteine":42,"n-acetyl l- cysteine":43,"s-etodolac":44,"gamma benzene hexachloride":45,"gama benzene hexachloride":46,"phenyl propanolamine":47,"methyl sulfonyl methane":48,methylsulfonylmethane:49,"methylsulfonyl methane":50,"dimethyl sulfone":51,terpine:52,aloes:53,"aloe vera":54,glycerine:55,glycerol:56,"povidone-iodine":57,"lactic acid bacillus":58,"lactobacillus sporogenes":59,"dried aluminum hydroxide":60,sulfacetamide:61}
B.E=new A.aa(B.dT,["aspirin","aspirin","vitamin c","vitamin d3","vitamin d3","vitamin d3","vitamin e","vitamin e","vitamin e","vitamin e","vitamin e","vitamin e","vitamin b1","vitamin b1","vitamin b2","vitamin b2","vitamin b6","vitamin b12","vitamin b12","nicotinamide","dicyclomine","levothyroxine","simethicone","simethicone","simethicone","clavulan","clavulan","clavulan","clavulan","clomiphene","etofylline","etofylline","diethylcarbamazine","ubidecarenone","valproate","valproate","oxethazaine","oxethazaine","flupentixol","furosemide","acetylcysteine","acetylcysteine","acetylcysteine","acetylcysteine","etodolac","lindane","lindane","phenylpropanolamine","msm","msm","msm","msm","terpin","aloe","aloe","glycerin","glycerin","povidone iodine","lactobacillus","lactobacillus","aluminum hydroxide","sulfacetamide"],t.w)
B.h=new A.b0(0,"prohibited")
B.dX=new A.i(B.h,"The manufacture, sale and distribution of this combination for human use is prohibited.")
B.bR=s([],t.eW)
B.eC=new A.bN(B.bR,0)
B.H=new A.b0(1,"notForPatient")
B.f=new A.b0(2,"verify")
B.l=new A.b0(3,"conditions")
B.dM={pregnancy:0,pregnant:1,breastfeeding:2,infant:3,newborn:4}
B.fR=new A.aG(B.dM,5,A.ae("aG<q?>"))
B.dR={low:0,down:1,less:2}
B.fS=new A.aG(B.dR,3,t.Y)
B.fT=new A.aG(B.r,0,t.Y)
B.dS={tonic:0,medicine:1,medicines:2,med:3,meds:4,drug:5,drugs:6,for:7,problem:8,problems:9,care:10,disease:11,failure:12,patient:13,low:14,high:15}
B.I=new A.aG(B.dS,16,t.Y)
B.fU=A.aB("oC")
B.fV=A.aB("oD")
B.fW=A.aB("lQ")
B.fX=A.aB("lR")
B.fY=A.aB("lU")
B.fZ=A.aB("lV")
B.h_=A.aB("lW")
B.h0=A.aB("q")
B.h1=A.aB("mn")
B.h2=A.aB("mo")
B.h3=A.aB("mp")
B.h4=A.aB("iK")})();(function staticFields(){$.fy=null
$.am=A.f([],t.D)
$.jH=null
$.js=null
$.jr=null
$.kS=null
$.kI=null
$.kY=null
$.hk=null
$.hu=null
$.j5=null
$.fF=A.f([],A.ae("u<j<q>?>"))
$.bQ=null
$.d_=null
$.d0=null
$.iU=!1
$.I=B.j
$.iZ=A.a1(t.N,A.ae("b2"))
$.fW=A.a1(t.N,t.a)
$.kz=A.a1(t.N,t.P)
$.iV=A.a1(t.N,t.P)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"oF","l4",()=>A.hp("_$dart_dartClosure"))
s($,"oE","iv",()=>A.hp("_$dart_dartClosure_dartJSInterop"))
s($,"pd","lt",()=>A.f([new J.dm()],A.ae("u<cr>")))
s($,"oJ","l5",()=>A.aO(A.f8({
toString:function(){return"$receiver$"}})))
s($,"oK","l6",()=>A.aO(A.f8({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"oL","l7",()=>A.aO(A.f8(null)))
s($,"oM","l8",()=>A.aO(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"oP","lb",()=>A.aO(A.f8(void 0)))
s($,"oQ","lc",()=>A.aO(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"oO","la",()=>A.aO(A.jT(null)))
s($,"oN","l9",()=>A.aO(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"oS","le",()=>A.aO(A.jT(void 0)))
s($,"oR","ld",()=>A.aO(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"oT","jd",()=>A.mt())
s($,"oU","lf",()=>new Int8Array(A.nd(A.f([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"oZ","lj",()=>A.c("^[\\-\\.0-9A-Z_a-z~]*$",!0,!1,!1))
s($,"p_","lk",()=>typeof URLSearchParams=="function")
s($,"p8","ee",()=>A.j8(B.h0))
s($,"p9","lr",()=>Symbol("jsBoxedDartObjectProperty"))
s($,"p1","jf",()=>A.c("^(hydrochloride|hcl|dihydrochloride|hydrobromide|hbr|maleate|fumarate|besylate|mesylate|sodium|potassium|magnesium|calcium|citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|trihydrate|dihydrate|monohydrate|hemihydrate|anhydrous|tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|mononitrate|furoate|medoxomil|strontium|acid|axetil|propanediol|benzoate|disodium|hydrate|bromide|er|xr|dr|ec|mg|mcg|ml|tablets?|capsules?|oral|susp(ension)?|solution|injection|cream|gel|ointment|topical|extended|delayed|release|for|and|usp|film|coated|[\\d.%]+)$",!0,!1,!1))
s($,"pf","lv",()=>A.c("\\b(succinate|tartrate|fumarate|maleate|besylate|mesylate|phosphate|acetate|axetil|proxetil|dipropionate|valerate|propionate|furoate|mononitrate|dinitrate|palmitate|decanoate|epolamine)\\b",!0,!1,!1))
s($,"p7","jg",()=>A.c("\\b(inhalation|inhaler|respules?|rotacaps?|nebuli[sz]er|metered|dose|actuation|pressurised|prefilled|pen|rectal|suppository|vaginal|pessary|buccal|oromucosal|lozenge|infusion|cartridge|micronized|transdermal|patch|hour|arginine|erbumine|tosylate|besilate|and/or)\\b|[/]|\\s-\\s",!0,!1,!1))
s($,"p5","lp",()=>{var q,p,o,n,m,l,k,j,i=A.f([],t.k)
for(q=B.dH.ga3().gt(0);q.i();){p=q.gl()
o=p.a
for(p=p.b.ga3(),p=p.gt(p),n=o==="2018-09-07";p.i();){m=p.gl()
l=m.a
k=m.b
if(n){m=B.dG.j(0,l)
if(m==null)m=""}else m=""
i.push(A.iL(k,"S.O. "+l+"(E)",o,m))}}for(j=0;j<20;++j){q=B.d4[j]
i.push(A.iL(q.a,q.b,q.c,""))}i.push(A.iL("Vitamin B1 + Vitamin B6 + Vitamin B12","G.S.R. 702(E)","1999-10-14","It is prohibited in CDSCO's list of November 2021, yet the government's Jan Aushadhi list sells such an injection."))
return i})
s($,"p2","lm",()=>A.ks(new A.fV()))
s($,"p3","ln",()=>A.ks(new A.fX()))
s($,"pa","ix",()=>A.c("^(?:light |heavy |dried |elemental )?(zinc|calcium|magnesium|ferrous|ferric|iron|manganese|copper|cupric|sodium|potassium|ammonium|aluminum|boric|bismuth|chromium|selenium|silver)\\b",!0,!1,!1))
s($,"pg","lw",()=>A.c("\\b(hydrochloride|hcl|dihydrochloride|hydrobromide|maleate|fumarate|besylate|besilate|mesylate|sodium|potassium|magnesium|calcium|citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|stearate|trihydrate|dihydrate|monohydrate|hydrate|anhydrous|tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|chloride|mononitrate|bromide|bitartrate|furoate|pamoate|lactate|medoxomil|olamine)\\b",!0,!1,!1))
s($,"oX","lh",()=>A.c("\\s*\\+(?!\\))\\s*|\\s+and\\s+|\\s+with\\s+|\\s*&\\s*|,(?!\\d)\\s*|;\\s*",!0,!1,!1))
s($,"oV","je",()=>A.c("((?:\\d+(?:\\.\\d+)?\\s*(?:mg|mcg|g)?\\s*/\\s*)*\\d+(?:\\.\\d+)?)\\s*(mg|mcg|microgram|gm|g)\\b(?:/\\d*\\s*(?:ml|each|g)\\b)?",!0,!1,!1))
s($,"oW","lg",()=>A.c("\\b\\d+(\\.\\d+)?\\b|\\bw/[wv]\\b|%|\\b(ip|bp|usp|nf|tablets?|capsules?|injections?|suspension|syrup|oral|liquid|dispersible|topical|spray|cream|ointment|gel|lotion|drops?|solution|powder|soap|eye|ear|nasal|film|coated|enteric|gastro-?resistant|sustained|extended|prolonged|modified|controlled|immediate|released?|sr|er|xr|pr|mr|for|combikit|kit|combipack|of|the|in|vial|ampoule|sachet|chewable|hard|soft|gelatin|effervescent|mouth|dissolving|ophthalmic|cutaneous|each|mg|mcg|ml|gm|g|iu|units?|per|drug)\\b",!0,!1,!1))
s($,"oY","li",()=>A.c("\\bvit(amin)? ?[a-k] ?\\d{0,2}\\b|\\bq10\\b",!0,!1,!1))
s($,"pi","ly",()=>A.c("betamethasone|dexamethasone|prednisolone|prednisone|deflazacort|hydrocortisone",!0,!1,!1))
s($,"ph","lx",()=>A.c(B.B.gN().v(0,"|"),!0,!1,!1))
s($,"pk","d2",()=>A.cd(B.a.J(B.a.H("a able about above after again against ago all almost along already also although always am among an and another any anybody anyone\nanything apart are area around as ask asked asking at away baby back bad badly be because became become been before began being below\nbest better between big bit body both boy boys brand brother but buy by bye call came can cannot case cause caused causes causing\nchange check child children clinic come comes coming common complain complained complaining complains complaint complaints condition could\ncure cures daily daughter day days describe did different difficult difficulty discomfort disease diseases do doctor does doing don done\ndont dose doses down drug drugs due during each earlier early eat eating effect effective effects eight either elderly else enough even\nevening ever every everyday exactly explain face family father feel feeling feels felt female few find first five for four frequent\nfrequently friend from full gave general get gets getting girl girls give given gives giving go goes going good got great guide guy had\nhalf hand hands happen happened happening happens has have having he heavy hello help helpful helps her here hers hi high him his history\nhour hours how however husband i if ill illness in information inside instead into is issue it its itself just keep keeps kept kind know\nlady last late lately later least left less let life like little long look looking lot lots low made main make makes male man many may me\nmean means medication medications medicine medicines men mg might mild mine minute minutes ml moderate moment month months more morning most\nmother much must my myself name names near need needed needs never new next nice night nights nine no nobody none normal not nothing now\noccasional of off often ok okay old older on once one ones only onto or other others our out over own part past patient patients\npeople per perhaps person pill pills place please possible pregnant prescribe prescribed present problem problems proper properly put\nquestion quick quickly quite rather really reason recently recommend recommended regular regularly relief relieve repeated right run said\nsame saw say saying says search second see seems seen seven several severe severely she should show side sign signs similar since sir\nsister six slight slightly small so some somebody someone something sometimes son soon start started starts still stop stopped strong such\nsuddenly sudden suffer suffered suffering suffers suggest suggested suitable syrup tablet tablets capsule capsules injection injections\ntake taken takes taking tell ten than thank thanks that the their them then there these they thing things think this those though three\nthrough till time times to today together told tomorrow tonight too took treat treated treating treatment tried trouble try trying twice two\ntype under until up upon us use used useful uses using usual usually very via wants want wanted was way we weak week weeks well went were\nwhat when where whether which while who whole whom whose why wife will with within without woman women work working works worse would\nyear years yes yesterday yet you young your alternative alternatives option options substitute safe safely\nlevel levels lower lowers lowering increase increases increasing reduce reduces reducing raise raised prevent prevents preventing lost losing gone\nteacher driver farmer student worker voice licence license reading report test tests tested result results\nknown found diagnosed having\nsymptom symptoms attack attacks case adult adults aged male female really age whenever wherever compare versus difference\n"),A.c("\\s+",!0,!1,!1)),t.N))
s($,"pb","ls",()=>B.b.bS(A.f("acid water blood sugar pain cold liver skin heart stomach human normal urine pressure headache infection throat nose nasal face flower silver evening mouth bone muscle joint milk sleep cough fever itch wound burn".split(" "),t.s)))
r($,"nD","jh",()=>A.jG(B.d))
r($,"nO","ji",()=>A.jQ(B.d,B.fT))
r($,"nA","iw",()=>A.ju(B.d))
s($,"pc","ef",()=>A.cd(B.a.J(B.a.H("abdomen abdominal ache acidity acne allergic allergy anaemia anemia angina anxiety anxious appetite arthritis asthma backache baldness\nbelly bladder bleeding bloating blocked blood bone bowel breast breath breathing breathless breathlessness bronchitis burning chest\nchickenpox cholesterol cold colic conjunctivitis constipation contraception convulsions cough cramps dandruff dengue depressed\ndepression diabetes diabetic diarrhea diarrhoea discharge dizziness dizzy earache eczema epilepsy fever fits flatulence flu fracture fungal\nfungus gastric gastritis giddiness glaucoma glucose gout haemorrhoids headache heartburn hemoglobin hernia hiccups high hives hyperglycemia\nhypertension hyperthyroidism hypoglycemia hypotension hypothyroidism immunity incontinence indigestion infection infertility\ninflammation influenza injury insomnia itching itchy jaundice joint kidney knee leprosy liver loose loss low lungs malaria measles\nmenopause menstrual migraine motion motions mouth mucus muscle nausea neck nerve nervousness nose obesity osteoporosis pain painful\ndysentery palpitations paralysis period periods phlegm piles pimples pneumonia pregnancy pressure prostate psoriasis rash reflux rheumatism\nringworm runny scabies seizure seizures shoulder sinus sinusitis skin sleep sleeping smoking sneezing sore spasm sprain stiffness stomach\nstomachache stone stones stool stools stroke sugar sunburn sweating swelling swollen thirst throat thyroid tired tiredness tonsillitis tooth\ntoothache travel tremor tuberculosis tummy typhoid ulcer ulcers urinary urination urine vaginal vertigo vomit vomiting water weakness\nweight wheezing worms wound\n"),A.c("\\s+",!0,!1,!1)),t.N))
s($,"pj","lz",()=>B.b.bS(B.a.J(B.a.H("accident alcohol ankle arm arms beer bite bites bitten black blind blue boil boils breastfeeding bright brown bruise bus car cat clear cut\ncuts dark deep diet dog drink drinking drowsy dry dull exam exercise fall falling falls fallen fat fell finger flat fluid food foot freezing green\ngums hair hairs hear hearing hit hot hungry hurt hurts ice insect itch jaw legs lips lump male meal meals milk mood mosquito nail nails\nnumb office operation pale paint party pink plain pulse rice salt scalp school shaking shape sharp shock shop short skip smell smelling\nsmells smoke snake spicy spot spots steps sting strain strength stress sun sweat sweats swim talk taste tea teeth test thick thin\nthumb tongue travelling unconscious vein veins vision voice walk walking wet wheat white winter wrist yellow\n"),A.c("\\s+",!0,!1,!1))))
s($,"pe","lu",()=>{var q,p,o=A.f([],A.ae("u<+(cp,j<a>)>"))
for(q=0;q<61;++q){p=B.aG[q]
o.push(new A.i(A.c("\\b(?:"+p.a+")\\b",!0,!1,!1),p.b))}return o})
s($,"p6","lq",()=>A.c("\\b(indicated|treat(s|ment|ing)?|relie(f|ves?|ving)|prevent(s|ion|ing)?|prophylaxis|management of|controls?|(to )?lowers?|reduc(es?|tion|ing)|improves?|used for|helps)\\b",!1,!1,!1))
s($,"p0","ll",()=>A.c("not (been|be|for|use|indicated|recommended|known)|stop use|ask a doctor|see a doctor|limitations?|potential|monitor|appear|reported|at least|symptoms? (include|are|of the following)|characteri[sz]ed|diagnos|criteria|caution|contraindicated|adverse|side effect|comprehensive cardiovascular|superimposed on|may cause|can cause|discontinu|failed|unless|should not|do not",!1,!1,!1))
s($,"p4","lo",()=>A.c("(?<!(treatment|management|therapy|relief) of )(?<!(treatment|management) of (adult|pediatric) )\\b(patients|adults|people|children|those|women|men) (\\w+ )?(with|who)\\b|\\bpresence of|\\brisk|\\bassociated with|\\baccompanied|\\bresulting from|\\bsecondary to|\\bfollowing\\b|(?<!\\b(aches?|pains?|aches and pains) )\\b(due to|caused by)|\\bincluding\\b.*\\bmanagement|\\bfactors?\\b|\\bsuch as excess|\\bhistory of|\\bmay occur in|\\buncontrolled $",!1,!1,!1))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bG,SharedArrayBuffer:A.bG,ArrayBufferView:A.ch,DataView:A.dw,Float32Array:A.dx,Float64Array:A.dy,Int16Array:A.dz,Int32Array:A.dA,Int8Array:A.dB,Uint16Array:A.dC,Uint32Array:A.dD,Uint8ClampedArray:A.ci,CanvasPixelArray:A.ci,Uint8Array:A.cj})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.a6.$nativeSuperclassTag="ArrayBufferView"
A.cF.$nativeSuperclassTag="ArrayBufferView"
A.cG.$nativeSuperclassTag="ArrayBufferView"
A.cf.$nativeSuperclassTag="ArrayBufferView"
A.cH.$nativeSuperclassTag="ArrayBufferView"
A.cI.$nativeSuperclassTag="ArrayBufferView"
A.cg.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.ok
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()