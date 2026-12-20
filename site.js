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
if(a[b]!==s){A.of(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.h(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.iN(b)
return new s(c,this)}:function(){if(s===null)s=A.iN(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.iN(a).prototype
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
iU(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iQ(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.iS==null){A.nW()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.jF("Return interceptor for "+A.o(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fi
if(o==null)o=$.fi=A.h7(n)
p=q[o]}if(p!=null)return p
p=A.o1(a)
if(p!=null)return p
if(typeof a=="function")return B.V
s=Object.getPrototypeOf(a)
if(s==null)return B.H
if(s===Object.prototype)return B.H
if(typeof q=="function"){o=$.fi
if(o==null)o=$.fi=A.h7(n)
Object.defineProperty(q,o,{value:B.r,enumerable:false,writable:true,configurable:true})
return B.r}return B.r},
jk(a,b){if(a<0||a>4294967295)throw A.f(A.a0(a,0,4294967295,"length",null))
return J.lK(new Array(a),b)},
jl(a,b){if(a<0)throw A.f(A.aE("Length must be a non-negative integer: "+a,null))
return A.h(new Array(a),b.h("v<0>"))},
lK(a,b){var s=A.h(a,b.h("v<0>"))
s.$flags=1
return s},
lL(a,b){var s=t.e8
return J.j7(s.a(a),s.a(b))},
jm(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
lM(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.jm(r))break;++b}return b},
lN(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.e(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.jm(q))break}return b},
bx(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c4.prototype
return J.di.prototype}if(typeof a=="string")return J.aW.prototype
if(a==null)return J.c5.prototype
if(typeof a=="boolean")return J.dh.prototype
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ap.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.q)return a
return J.iQ(a)},
X(a){if(typeof a=="string")return J.aW.prototype
if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ap.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.q)return a
return J.iQ(a)},
am(a){if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ap.prototype
if(typeof a=="symbol")return J.bF.prototype
if(typeof a=="bigint")return J.bE.prototype
return a}if(a instanceof A.q)return a
return J.iQ(a)},
nQ(a){if(typeof a=="number")return J.bD.prototype
if(typeof a=="string")return J.aW.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.bo.prototype
return a},
kB(a){if(typeof a=="string")return J.aW.prototype
if(a==null)return a
if(!(a instanceof A.q))return J.bo.prototype
return a},
a5(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bx(a).U(a,b)},
bc(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.o_(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.X(a).j(a,b)},
j5(a,b,c){return J.am(a).t(a,b,c)},
e8(a,b){return J.am(a).n(a,b)},
j6(a,b){return J.kB(a).a_(a,b)},
lj(a,b,c){return J.kB(a).aq(a,b,c)},
ii(a,b){return J.am(a).G(a,b)},
cY(a,b){return J.am(a).ar(a,b)},
j7(a,b){return J.nQ(a).Y(a,b)},
e9(a,b){return J.X(a).u(a,b)},
cZ(a,b){return J.am(a).D(a,b)},
lk(a){return J.X(a).ga5(a)},
bV(a){return J.am(a).gM(a)},
aC(a){return J.bx(a).gC(a)},
ij(a){return J.X(a).gB(a)},
j8(a){return J.X(a).gK(a)},
C(a){return J.am(a).gq(a)},
af(a){return J.X(a).gk(a)},
ll(a){return J.bx(a).gH(a)},
bW(a){return J.am(a).gV(a)},
lm(a){return J.am(a).ad(a)},
ea(a,b){return J.am(a).v(a,b)},
d_(a,b,c){return J.am(a).a6(a,b,c)},
ln(a,b){return J.X(a).sk(a,b)},
eb(a,b){return J.am(a).S(a,b)},
aS(a){return J.bx(a).m(a)},
A:function A(){},
dh:function dh(){},
c5:function c5(){},
N:function N(){},
aY:function aY(){},
dB:function dB(){},
bo:function bo(){},
ap:function ap(){},
bE:function bE(){},
bF:function bF(){},
v:function v(a){this.$ti=a},
dg:function dg(){},
em:function em(a){this.$ti=a},
bd:function bd(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bD:function bD(){},
c4:function c4(){},
di:function di(){},
aW:function aW(){}},A={il:function il(){},
jh(a,b,c){if(t.O.b(a))return new A.cx(a,b.h("@<0>").A(c).h("cx<1,2>"))
return new A.be(a,b.h("@<0>").A(c).h("be<1,2>"))},
jp(a){return new A.dm("Field '"+a+"' has been assigned during initialization.")},
h8(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
aL(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eQ(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
b9(a,b,c){return a},
iT(a){var s,r
for(s=$.al.length,r=0;r<s;++r)if(a===$.al[r])return!0
return!1},
ai(a,b,c,d){A.aq(b,"start")
if(c!=null){A.aq(c,"end")
if(b>c)A.a4(A.a0(b,0,c,"start",null))}return new A.aa(a,b,c,d.h("aa<0>"))},
ev(a,b,c,d){if(t.O.b(a))return new A.bh(a,b,c.h("@<0>").A(d).h("bh<1,2>"))
return new A.bm(a,b,c.h("@<0>").A(d).h("bm<1,2>"))},
m4(a,b,c){var s="takeCount"
A.ja(b,s,t.S)
A.aq(b,s)
if(t.O.b(a))return new A.c_(a,b,c.h("c_<0>"))
return new A.bn(a,b,c.h("bn<0>"))},
jB(a,b,c){if(t.O.b(a)){A.cS(b)
return void 1}A.cS(b)
return void 1},
cS(a){A.ja(a,"count",t.S)
A.aq(a,"count")
return a},
de(a,b,c){return new A.bZ(a,b,c.h("bZ<0>"))},
P(){return new A.bI("No element")},
df(){return new A.bI("Too many elements")},
aP:function aP(){},
bX:function bX(a,b){this.a=a
this.$ti=b},
be:function be(a,b){this.a=a
this.$ti=b},
cx:function cx(a,b){this.a=a
this.$ti=b},
cw:function cw(){},
aF:function aF(a,b){this.a=a
this.$ti=b},
dm:function dm(a){this.a=a},
eP:function eP(){},
n:function n(){},
z:function z(){},
aa:function aa(a,b,c,d){var _=this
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
bm:function bm(a,b,c){this.a=a
this.b=b
this.$ti=c},
bh:function bh(a,b,c){this.a=a
this.b=b
this.$ti=c},
c9:function c9(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
J:function J(a,b,c){this.a=a
this.b=b
this.$ti=c},
y:function y(a,b,c){this.a=a
this.b=b
this.$ti=c},
cu:function cu(a,b,c){this.a=a
this.b=b
this.$ti=c},
aG:function aG(a,b,c){this.a=a
this.b=b
this.$ti=c},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bn:function bn(a,b,c){this.a=a
this.b=b
this.$ti=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
cs:function cs(a,b,c){this.a=a
this.b=b
this.$ti=c},
co:function co(a,b,c){this.a=a
this.b=b
this.$ti=c},
ef:function ef(a,b,c){this.a=a
this.b=b
this.$ti=c},
cp:function cp(a,b,c){this.a=a
this.b=b
this.$ti=c},
bi:function bi(a){this.$ti=a},
c0:function c0(a){this.$ti=a},
cf:function cf(a,b){this.a=a
this.$ti=b},
cg:function cg(a,b){this.a=a
this.b=null
this.$ti=b},
c3:function c3(a,b,c){this.a=a
this.b=b
this.$ti=c},
bZ:function bZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
a9:function a9(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
K:function K(){},
cm:function cm(a,b){this.a=a
this.$ti=b},
cQ:function cQ(){},
lv(){throw A.f(A.bJ("Cannot modify constant Set"))},
kO(a){var s=A.kN(a)
if(s!=null)return s
return"minified:"+a},
o_(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
o(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.aS(a)
return s},
ci(a){var s,r=$.jt
if(r==null)r=$.jt=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
jx(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.e(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
lY(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.a.I(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
dC(a){var s,r,q,p
if(a instanceof A.q)return A.ak(A.an(a),null)
s=J.bx(a)
if(s===B.U||s===B.W||t.ak.b(a)){r=B.v(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ak(A.an(a),null)},
jy(a){var s,r,q
if(a==null||typeof a=="number"||A.iE(a))return J.aS(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aT)return a.m(0)
if(a instanceof A.ab)return a.bt(!0)
s=$.ld()
for(r=0;r<1;++r){q=s[r].d2(a)
if(q!=null)return q}return"Instance of '"+A.dC(a)+"'"},
lZ(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
S(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.c.aT(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.a0(a,0,1114111,null,null))},
bH(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
jw(a){var s=A.bH(a).getFullYear()+0
return s},
jv(a){var s=A.bH(a).getMonth()+1
return s},
ju(a){var s=A.bH(a).getDate()+0
return s},
lU(a){var s=A.bH(a).getHours()+0
return s},
lW(a){var s=A.bH(a).getMinutes()+0
return s},
lX(a){var s=A.bH(a).getSeconds()+0
return s},
lV(a){var s=A.bH(a).getMilliseconds()+0
return s},
lT(a){var s=a.$thrownJsError
if(s==null)return null
return A.ba(s)},
jz(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.U(a,s)
a.$thrownJsError=s
s.stack=b.m(0)}},
nT(a){throw A.f(A.kt(a))},
e(a,b){if(a==null)J.af(a)
throw A.f(A.e3(a,b))},
e3(a,b){var s,r="index"
if(!A.fN(b))return new A.at(!0,b,r,null)
s=J.af(a)
if(b<0||b>=s)return A.dd(b,s,a,null,r)
return A.ir(b,r)},
nL(a,b,c){if(a>c)return A.a0(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a0(b,a,c,"end",null)
return new A.at(!0,b,"end",null)},
kt(a){return new A.at(!0,a,null,null)},
f(a){return A.U(a,new Error())},
U(a,b){var s
if(a==null)a=new A.aM()
b.dartException=a
s=A.oh
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
oh(){return J.aS(this.dartException)},
a4(a,b){throw A.U(a,b==null?new Error():b)},
ae(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.a4(A.mW(a,b,c),s)},
mW(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.ct("'"+s+"': Cannot "+o+" "+l+k+n)},
B(a){throw A.f(A.V(a))},
aN(a){var s,r,q,p,o,n
a=A.bz(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.h([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.eS(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
eT(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
jE(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
im(a,b){var s=b==null,r=s?null:b.method
return new A.dj(a,r,s?null:b.receiver)},
aR(a){var s
if(a==null)return new A.eN(a)
if(a instanceof A.c1){s=a.a
return A.bb(a,s==null?A.b3(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bb(a,a.dartException)
return A.nB(a)},
bb(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
nB(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.aT(r,16)&8191)===10)switch(q){case 438:return A.bb(a,A.im(A.o(s)+" (Error "+q+")",null))
case 445:case 5007:A.o(s)
return A.bb(a,new A.ch())}}if(a instanceof TypeError){p=$.kQ()
o=$.kR()
n=$.kS()
m=$.kT()
l=$.kW()
k=$.kX()
j=$.kV()
$.kU()
i=$.kZ()
h=$.kY()
g=p.Z(s)
if(g!=null)return A.bb(a,A.im(A.l(s),g))
else{g=o.Z(s)
if(g!=null){g.method="call"
return A.bb(a,A.im(A.l(s),g))}else if(n.Z(s)!=null||m.Z(s)!=null||l.Z(s)!=null||k.Z(s)!=null||j.Z(s)!=null||m.Z(s)!=null||i.Z(s)!=null||h.Z(s)!=null){A.l(s)
return A.bb(a,new A.ch())}}return A.bb(a,new A.dJ(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cq()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bb(a,new A.at(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cq()
return a},
ba(a){var s
if(a instanceof A.c1)return a.b
if(a==null)return new A.cI(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cI(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
iV(a){if(a==null)return J.aC(a)
if(typeof a=="object")return A.ci(a)
return J.aC(a)},
nH(a){if(typeof a=="number")return B.n.gC(a)
if(a instanceof A.e1)return A.ci(a)
if(a instanceof A.ab)return a.gC(a)
return A.iV(a)},
kA(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.t(0,a[s],a[r])}return b},
nO(a,b){var s,r=a.length
for(s=0;s<r;++s)b.n(0,a[s])
return b},
n6(a,b,c,d,e,f){t.Z.a(a)
switch(A.E(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.f4("Unsupported number of arguments for wrapped closure"))},
bT(a,b){var s=a.$identity
if(!!s)return s
s=A.nI(a,b)
a.$identity=s
return s},
nI(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.n6)},
lu(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dG().constructor.prototype):Object.create(new A.bB(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ji(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.lq(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ji(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
lq(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lo)}throw A.f("Error in functionType of tearoff")},
lr(a,b,c,d){var s=A.jf
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ji(a,b,c,d){if(c)return A.lt(a,b,d)
return A.lr(b.length,d,a,b)},
ls(a,b,c,d){var s=A.jf,r=A.lp
switch(b?-1:a){case 0:throw A.f(new A.dD("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
lt(a,b,c){var s,r
if($.jd==null)$.jd=A.jc("interceptor")
if($.je==null)$.je=A.jc("receiver")
s=b.length
r=A.ls(s,c,a,b)
return r},
iN(a){return A.lu(a)},
lo(a,b){return A.cN(v.typeUniverse,A.an(a.a),b)},
jf(a){return a.a},
lp(a){return a.b},
jc(a){var s,r,q,p=new A.bB("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.aE("Field name "+a+" not found.",null))},
h7(a){return v.getIsolateTag(a)},
o1(a){var s,r,q,p,o,n=A.l($.kC.$1(a)),m=$.h2[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hc[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.cR($.ks.$2(a,n))
if(q!=null){m=$.h2[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hc[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hn(s)
$.h2[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hc[n]=s
return s}if(p==="-"){o=A.hn(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.kF(a,s)
if(p==="*")throw A.f(A.jF(n))
if(v.leafTags[n]===true){o=A.hn(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.kF(a,s)},
kF(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.iU(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hn(a){return J.iU(a,!1,null,!!a.$iah)},
o3(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hn(s)
else return J.iU(s,c,null,null)},
nW(){if(!0===$.iS)return
$.iS=!0
A.nX()},
nX(){var s,r,q,p,o,n,m,l
$.h2=Object.create(null)
$.hc=Object.create(null)
A.nV()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.kI.$1(o)
if(n!=null){m=A.o3(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
nV(){var s,r,q,p,o,n,m=B.L()
m=A.bR(B.M,A.bR(B.N,A.bR(B.u,A.bR(B.u,A.bR(B.O,A.bR(B.P,A.bR(B.Q(B.v),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.kC=new A.h9(p)
$.ks=new A.ha(o)
$.kI=new A.hb(n)},
bR(a,b){return a(b)||b},
mr(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.e(b,s)
if(!J.a5(r,b[s]))return!1}return!0},
nK(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
jn(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.W("Illegal RegExp pattern ("+String(o)+")",a,null))},
oa(a,b,c){var s=a.indexOf(b,c)
return s>=0},
iO(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
od(a,b,c,d){var s=b.be(a,d)
if(s==null)return a
return A.iY(a,s.b.index,s.ga1(),c)},
bz(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
m(a,b,c){var s
if(typeof b=="string")return A.oc(a,b,c)
if(b instanceof A.aX){s=b.gbi()
s.lastIndex=0
return a.replace(s,A.iO(c))}return A.ob(a,b,c)},
ob(a,b,c){var s,r,q,p
for(s=J.j6(b,a),s=s.gq(s),r=0,q="";s.i();){p=s.gl()
q=q+a.substring(r,p.gah())+c
r=p.ga1()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
oc(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.bz(b),"g"),A.iO(c))},
nk(a){var s=a.j(0,0)
s.toString
return s},
kq(a){return a},
ao(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.ni()
for(s=b.a_(0,a),s=new A.aO(s.a,s.b,s.c),r=t.F,q=0,p="";s.i();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.o(A.kq(B.a.p(a,q,m)))+A.o(c.$1(o))
q=m+n[0].length}s=p+A.o(A.kq(B.a.W(a,q)))
return s.charCodeAt(0)==0?s:s},
iX(a,b,c,d){var s,r,q,p
if(typeof b=="string"){s=a.indexOf(b,d)
if(s<0)return a
return A.iY(a,s,s+b.length,c)}if(b instanceof A.aX)return d===0?a.replace(b.b,A.iO(c)):A.od(a,b,c,d)
r=J.lj(b,a,d)
q=r.gq(r)
if(!q.i())return a
p=q.gl()
return B.a.a3(a,p.gah(),p.ga1(),c)},
iY(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
i:function i(a,b){this.a=a
this.b=b},
cF:function cF(a,b){this.a=a
this.b=b},
bM:function bM(a,b){this.a=a
this.b=b},
t:function t(a,b,c){this.a=a
this.b=b
this.c=c},
cG:function cG(a,b,c){this.a=a
this.b=b
this.c=c},
bu:function bu(a){this.a=a},
bC:function bC(){},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
cz:function cz(a,b){this.a=a
this.$ti=b},
br:function br(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
au:function au(a,b){this.a=a
this.$ti=b},
bY:function bY(){},
aU:function aU(a,b,c){this.a=a
this.b=b
this.$ti=c},
cn:function cn(){},
eS:function eS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ch:function ch(){},
dj:function dj(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(a){this.a=a},
eN:function eN(a){this.a=a},
c1:function c1(a,b){this.a=a
this.b=b},
cI:function cI(a){this.a=a
this.b=null},
aT:function aT(){},
d5:function d5(){},
d6:function d6(){},
dH:function dH(){},
dG:function dG(){},
bB:function bB(a,b){this.a=a
this.b=b},
dD:function dD(a){this.a=a},
av:function av(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
en:function en(a){this.a=a},
eq:function eq(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
Z:function Z(a,b){this.a=a
this.$ti=b},
aJ:function aJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bl:function bl(a,b){this.a=a
this.$ti=b},
c8:function c8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aI:function aI(a,b){this.a=a
this.$ti=b},
bk:function bk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c6:function c6(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
hb:function hb(a){this.a=a},
ab:function ab(){},
b1:function b1(){},
bt:function bt(){},
bL:function bL(){},
aX:function aX(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cA:function cA(a){this.b=a},
dN:function dN(a,b,c){this.a=a
this.b=b
this.c=c},
aO:function aO(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cr:function cr(a,b){this.a=a
this.c=b},
dZ:function dZ(a,b,c){this.a=a
this.b=b
this.c=c},
e_:function e_(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
mX(a){return a},
aQ(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.e3(b,a))},
mS(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.nL(a,b,c))
if(b==null)return c
return b},
bG:function bG(){},
cc:function cc(){},
dr:function dr(){},
a3:function a3(){},
ca:function ca(){},
cb:function cb(){},
ds:function ds(){},
dt:function dt(){},
du:function du(){},
dv:function dv(){},
dw:function dw(){},
dx:function dx(){},
dy:function dy(){},
cd:function cd(){},
ce:function ce(){},
cB:function cB(){},
cC:function cC(){},
cD:function cD(){},
cE:function cE(){},
is(a,b){var s=b.c
return s==null?b.c=A.cL(a,"ac",[b.x]):s},
jA(a){var s=a.w
if(s===6||s===7)return A.jA(a.x)
return s===11||s===12},
m0(a){return a.as},
o6(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
ad(a){return A.fr(v.typeUniverse,a,!1)},
bv(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bv(a1,s,a3,a4)
if(r===s)return a2
return A.jR(a1,r,!0)
case 7:s=a2.x
r=A.bv(a1,s,a3,a4)
if(r===s)return a2
return A.jQ(a1,r,!0)
case 8:q=a2.y
p=A.bQ(a1,q,a3,a4)
if(p===q)return a2
return A.cL(a1,a2.x,p)
case 9:o=a2.x
n=A.bv(a1,o,a3,a4)
m=a2.y
l=A.bQ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.iz(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bQ(a1,j,a3,a4)
if(i===j)return a2
return A.jS(a1,k,i)
case 11:h=a2.x
g=A.bv(a1,h,a3,a4)
f=a2.y
e=A.ny(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.jP(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bQ(a1,d,a3,a4)
o=a2.x
n=A.bv(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.iA(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.d1("Attempted to substitute unexpected RTI kind "+a0))}},
bQ(a,b,c,d){var s,r,q,p,o=b.length,n=A.fA(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bv(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
nz(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fA(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bv(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
ny(a,b,c,d){var s,r=b.a,q=A.bQ(a,r,c,d),p=b.b,o=A.bQ(a,p,c,d),n=b.c,m=A.nz(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dT()
s.a=q
s.b=o
s.c=m
return s},
h(a,b){a[v.arrayRti]=b
return a},
kv(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.nS(s)
return a.$S()}return null},
nY(a,b){var s
if(A.jA(b))if(a instanceof A.aT){s=A.kv(a)
if(s!=null)return s}return A.an(a)},
an(a){if(a instanceof A.q)return A.k(a)
if(Array.isArray(a))return A.w(a)
return A.iD(J.bx(a))},
w(a){var s=a[v.arrayRti],r=t.o
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
k(a){var s=a.$ti
return s!=null?s:A.iD(a)},
iD(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.n3(a,s)},
n3(a,b){var s=a instanceof A.aT?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.mA(v.typeUniverse,s.name)
b.$ccache=r
return r},
nS(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fr(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
nR(a){return A.bw(A.k(a))},
iL(a){var s
if(a instanceof A.ab)return A.nM(a.$r,a.an())
s=a instanceof A.aT?A.kv(a):null
if(s!=null)return s
if(t.dm.b(a))return J.ll(a).a
if(Array.isArray(a))return A.w(a)
return A.an(a)},
bw(a){var s=a.r
return s==null?a.r=new A.e1(a):s},
nM(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.e(q,0)
s=A.cN(v.typeUniverse,A.iL(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.e(q,r)
s=A.jU(v.typeUniverse,s,A.iL(q[r]))}return A.cN(v.typeUniverse,s,a)},
aB(a){return A.bw(A.fr(v.typeUniverse,a,!1))},
n2(a){var s=this
s.b=A.nw(s)
return s.b(a)},
nw(a){var s,r,q,p,o
if(a===t.K)return A.nc
if(A.by(a))return A.ng
s=a.w
if(s===6)return A.n0
if(s===1)return A.kj
if(s===7)return A.n7
r=A.nv(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.by)){a.f="$i"+q
if(q==="j")return A.na
if(a===t.m)return A.n9
return A.nf}}else if(s===10){p=A.nK(a.x,a.y)
o=p==null?A.kj:p
return o==null?A.b3(o):o}return A.mZ},
nv(a){if(a.w===8){if(a===t.S)return A.fN
if(a===t.i||a===t.r)return A.nb
if(a===t.N)return A.ne
if(a===t.y)return A.iE}return null},
n1(a){var s=this,r=A.mY
if(A.by(s))r=A.mO
else if(s===t.K)r=A.b3
else if(A.bU(s)){r=A.n_
if(s===t.h6)r=A.mM
else if(s===t.dk)r=A.cR
else if(s===t.fQ)r=A.mK
else if(s===t.cg)r=A.kc
else if(s===t.B)r=A.mL
else if(s===t.an)r=A.mN}else if(s===t.S)r=A.E
else if(s===t.N)r=A.l
else if(s===t.y)r=A.mJ
else if(s===t.r)r=A.kb
else if(s===t.i)r=A.ka
else if(s===t.m)r=A.fB
s.a=r
return s.a(a)},
mZ(a){var s=this
if(a==null)return A.bU(s)
return A.o0(v.typeUniverse,A.nY(a,s),s)},
n0(a){if(a==null)return!0
return this.x.b(a)},
nf(a){var s,r=this
if(a==null)return A.bU(r)
s=r.f
if(a instanceof A.q)return!!a[s]
return!!J.bx(a)[s]},
na(a){var s,r=this
if(a==null)return A.bU(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.q)return!!a[s]
return!!J.bx(a)[s]},
n9(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.q)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ki(a){if(typeof a=="object"){if(a instanceof A.q)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
mY(a){var s=this
if(a==null){if(A.bU(s))return a}else if(s.b(a))return a
throw A.U(A.ke(a,s),new Error())},
n_(a){var s=this
if(a==null||s.b(a))return a
throw A.U(A.ke(a,s),new Error())},
ke(a,b){return new A.cJ("TypeError: "+A.jJ(a,A.ak(b,null)))},
jJ(a,b){return A.db(a)+": type '"+A.ak(A.iL(a),null)+"' is not a subtype of type '"+b+"'"},
as(a,b){return new A.cJ("TypeError: "+A.jJ(a,b))},
n7(a){var s=this
return s.x.b(a)||A.is(v.typeUniverse,s).b(a)},
nc(a){return a!=null},
b3(a){if(a!=null)return a
throw A.U(A.as(a,"Object"),new Error())},
ng(a){return!0},
mO(a){return a},
kj(a){return!1},
iE(a){return!0===a||!1===a},
mJ(a){if(!0===a)return!0
if(!1===a)return!1
throw A.U(A.as(a,"bool"),new Error())},
mK(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.U(A.as(a,"bool?"),new Error())},
ka(a){if(typeof a=="number")return a
throw A.U(A.as(a,"double"),new Error())},
mL(a){if(typeof a=="number")return a
if(a==null)return a
throw A.U(A.as(a,"double?"),new Error())},
fN(a){return typeof a=="number"&&Math.floor(a)===a},
E(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.U(A.as(a,"int"),new Error())},
mM(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.U(A.as(a,"int?"),new Error())},
nb(a){return typeof a=="number"},
kb(a){if(typeof a=="number")return a
throw A.U(A.as(a,"num"),new Error())},
kc(a){if(typeof a=="number")return a
if(a==null)return a
throw A.U(A.as(a,"num?"),new Error())},
ne(a){return typeof a=="string"},
l(a){if(typeof a=="string")return a
throw A.U(A.as(a,"String"),new Error())},
cR(a){if(typeof a=="string")return a
if(a==null)return a
throw A.U(A.as(a,"String?"),new Error())},
fB(a){if(A.ki(a))return a
throw A.U(A.as(a,"JSObject"),new Error())},
mN(a){if(a==null)return a
if(A.ki(a))return a
throw A.U(A.as(a,"JSObject?"),new Error())},
kn(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ak(a[q],b)
return s},
no(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.kn(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ak(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
kf(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.h([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.n(a4,"T"+(r+q))
for(p=t.W,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.e(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.ak(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.ak(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.ak(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.ak(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.ak(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
ak(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.ak(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.ak(a.x,b)+">"
if(l===8){p=A.nA(a.x)
o=a.y
return o.length>0?p+("<"+A.kn(o,b)+">"):p}if(l===10)return A.no(a,b)
if(l===11)return A.kf(a,b,null)
if(l===12)return A.kf(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.e(b,n)
return b[n]}return"?"},
nA(a){var s=A.kN(a)
if(s!=null)return s
return"minified:"+a},
mB(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
mA(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fr(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cM(a,5,"#")
q=A.fA(s)
for(p=0;p<s;++p)q[p]=r
o=A.cL(a,b,q)
n[b]=o
return o}else return m},
mz(a,b){return A.k8(a.tR,b)},
my(a,b){return A.k8(a.eT,b)},
fr(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.jT(a,null,b,!1)
r.set(b,s)
return s},
cN(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.jT(a,b,c,!0)
q.set(c,r)
return r},
jU(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.iz(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
jT(a,b,c,d){return A.mp(A.mj(a,b,c,d))},
b2(a,b){b.a=A.n1
b.b=A.n2
return b},
cM(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ax(null,null)
s.w=b
s.as=c
r=A.b2(a,s)
a.eC.set(c,r)
return r},
jR(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.mw(a,b,r,c)
a.eC.set(r,s)
return s},
mw(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.by(b))if(!(b===t.b||b===t.T))if(s!==6)r=s===7&&A.bU(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.ax(null,null)
q.w=6
q.x=b
q.as=c
return A.b2(a,q)},
jQ(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.mu(a,b,r,c)
a.eC.set(r,s)
return s},
mu(a,b,c,d){var s,r
if(d){s=b.w
if(A.by(b)||b===t.K)return b
else if(s===1)return A.cL(a,"ac",[b])
else if(b===t.b||b===t.T)return t.eH}r=new A.ax(null,null)
r.w=7
r.x=b
r.as=c
return A.b2(a,r)},
mx(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ax(null,null)
s.w=13
s.x=b
s.as=q
r=A.b2(a,s)
a.eC.set(q,r)
return r},
cK(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
mt(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cL(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cK(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ax(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.b2(a,r)
a.eC.set(p,q)
return q},
iz(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cK(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ax(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.b2(a,o)
a.eC.set(q,n)
return n},
jS(a,b,c){var s,r,q="+"+(b+"("+A.cK(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ax(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.b2(a,s)
a.eC.set(q,r)
return r},
jP(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cK(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cK(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.mt(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ax(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.b2(a,p)
a.eC.set(r,o)
return o},
iA(a,b,c,d){var s,r=b.as+("<"+A.cK(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.mv(a,b,c,r,d)
a.eC.set(r,s)
return s},
mv(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fA(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bv(a,b,r,0)
m=A.bQ(a,c,r,0)
return A.iA(a,n,m,c!==m)}}l=new A.ax(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.b2(a,l)},
mj(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mp(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.ml(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.jL(a,r,l,k,!1)
else if(q===46)r=A.jL(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bs(a.u,a.e,k.pop()))
break
case 94:k.push(A.mx(a.u,k.pop()))
break
case 35:k.push(A.cM(a.u,5,"#"))
break
case 64:k.push(A.cM(a.u,2,"@"))
break
case 126:k.push(A.cM(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.mn(a,k)
break
case 38:A.mm(a,k)
break
case 63:p=a.u
k.push(A.jR(p,A.bs(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.jQ(p,A.bs(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.mk(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.jM(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.mq(a.u,a.e,o)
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
return A.bs(a.u,a.e,m)},
ml(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
jL(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.mB(s,o.x)[p]
if(n==null)A.a4('No "'+p+'" in "'+A.m0(o)+'"')
d.push(A.cN(s,o,n))}else d.push(p)
return m},
mn(a,b){var s,r=a.u,q=A.jK(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cL(r,p,q))
else{s=A.bs(r,a.e,p)
switch(s.w){case 11:b.push(A.iA(r,s,q,a.n))
break
default:b.push(A.iz(r,s,q))
break}}},
mk(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.jK(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bs(p,a.e,o)
q=new A.dT()
q.a=s
q.b=n
q.c=m
b.push(A.jP(p,r,q))
return
case-4:b.push(A.jS(p,b.pop(),s))
return
default:throw A.f(A.d1("Unexpected state under `()`: "+A.o(o)))}},
mm(a,b){var s=b.pop()
if(0===s){b.push(A.cM(a.u,1,"0&"))
return}if(1===s){b.push(A.cM(a.u,4,"1&"))
return}throw A.f(A.d1("Unexpected extended operation "+A.o(s)))},
jK(a,b){var s=b.splice(a.p)
A.jM(a.u,a.e,s)
a.p=b.pop()
return s},
bs(a,b,c){if(typeof c=="string")return A.cL(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mo(a,b,c)}else return c},
jM(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bs(a,b,c[s])},
mq(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bs(a,b,c[s])},
mo(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.d1("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.d1("Bad index "+c+" for "+b.m(0)))},
o0(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.T(a,b,null,c,null)
r.set(c,s)}return s},
T(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.by(d))return!0
s=b.w
if(s===4)return!0
if(A.by(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.T(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.T){if(q===7)return A.T(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.T(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.T(a,b.x,c,d,e))return!1
return A.T(a,A.is(a,b),c,d,e)}if(s===6)return A.T(a,p,c,d,e)&&A.T(a,b.x,c,d,e)
if(q===7){if(A.T(a,b,c,d.x,e))return!0
return A.T(a,b,c,A.is(a,d),e)}if(q===6)return A.T(a,b,c,p,e)||A.T(a,b,c,d.x,e)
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
if(!A.T(a,j,c,i,e)||!A.T(a,i,e,j,c))return!1}return A.kh(a,b.x,c,d.x,e)}if(q===11){if(b===t.V)return!0
if(p)return!1
return A.kh(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.n8(a,b,c,d,e)}if(o&&q===10)return A.nd(a,b,c,d,e)
return!1},
kh(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
n8(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cN(a,b,r[o])
return A.k9(a,p,null,c,d.y,e)}return A.k9(a,b.y,null,c,d.y,e)},
k9(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.T(a,b[s],d,e[s],f))return!1
return!0},
nd(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.T(a,r[s],c,q[s],e))return!1
return!0},
bU(a){var s=a.w,r=!0
if(!(a===t.b||a===t.T))if(!A.by(a))if(s!==6)r=s===7&&A.bU(a.x)
return r},
by(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.W},
k8(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fA(a){return a>0?new Array(a):v.typeUniverse.sEA},
ax:function ax(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dT:function dT(){this.c=this.b=this.a=null},
e1:function e1(a){this.a=a},
dS:function dS(){},
cJ:function cJ(a){this.a=a},
mc(){var s,r,q
if(self.scheduleImmediate!=null)return A.nD()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.bT(new A.f0(s),1)).observe(r,{childList:true})
return new A.f_(s,r,q)}else if(self.setImmediate!=null)return A.nE()
return A.nF()},
md(a){self.scheduleImmediate(A.bT(new A.f1(t.M.a(a)),0))},
me(a){self.setImmediate(A.bT(new A.f2(t.M.a(a)),0))},
mf(a){A.jD(B.T,t.M.a(a))},
jD(a,b){return A.ms(a.a/1000|0,b)},
ms(a,b){var s=new A.fp()
s.c0(a,b)
return s},
b7(a){return new A.dO(new A.Q($.I,a.h("Q<0>")),a.h("dO<0>"))},
b6(a,b){a.$2(0,null)
b.b=!0
return b.a},
aj(a,b){A.mP(a,b)},
b5(a,b){b.aW(a)},
b4(a,b){b.aX(A.aR(a),A.ba(a))},
mP(a,b){var s,r,q=new A.fC(b),p=new A.fD(b)
if(a instanceof A.Q)a.bs(q,p,t.z)
else{s=t.z
if(a instanceof A.Q)a.a7(q,p,s)
else{r=new A.Q($.I,t._)
r.a=8
r.c=a
r.bs(q,p,s)}}},
b8(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.I
return r.bm(r,t.as.a(new A.h0(s)),t.H,t.S,t.z)},
jO(a,b,c){return 0},
d2(a){var s
if(t.C.b(a)){s=a.ga8()
if(s!=null)return s}return B.o},
lC(a,b){var s,r,q,p,o,n,m,l,k,j,i,h={},g=null,f=!1,e=new A.Q($.I,b.h("Q<j<0>>"))
h.a=null
h.b=0
h.c=h.d=null
s=new A.ek(h,g,f,e)
try{for(n=a.length,m=t.b,l=0,k=0;l<a.length;a.length===n||(0,A.B)(a),++l){r=a[l]
q=k
r.a7(new A.ej(h,q,e,b,g,f),s,m)
k=++h.b}if(k===0){n=e
n.a9(A.h([],b.h("v<0>")))
return n}h.a=A.dp(k,null,!1,b.h("0?"))}catch(j){p=A.aR(j)
o=A.ba(j)
if(h.b===0||f){n=e
m=p
k=o
i=A.kg(m,k)
m=new A.Y(m,k==null?A.d2(m):k)
n.ak(m)
return n}else{h.d=p
h.c=o}}return e},
kg(a,b){var s=$.I
if(s===B.j)return null
s.ce(s,a,b)
return null},
n4(a,b){if($.I!==B.j)A.kg(a,b)
if(b==null)if(t.C.b(a)){b=a.ga8()
if(b==null){A.jz(a,B.o)
b=B.o}}else b=B.o
else if(t.C.b(a))A.jz(a,b)
return new A.Y(a,b)},
iw(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.jC()
b.ak(new A.Y(new A.at(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.d.a(b.c)
b.a=b.a&1|4
b.c=m
m.bl(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ao()
b.al(n.a)
A.bK(b,p)
return}b.a^=2
o=b.b
o.ab(o,new A.f8(n,b))},
bK(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.d;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aM(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bK(e.a,d)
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
if((d&15)===8)new A.fc(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fb(q,j).$0()}else if((d&2)!==0)new A.fa(e,q).$0()
if(h!=null)$.I=h
d=q.c
if(d instanceof A.Q){p=q.a.$ti
p=p.h("ac<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.ap(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.iw(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.ap(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
np(a,b){var s=t.c
if(s.b(a))return b.bm(b,s.a(a),t.z,t.K,t.l)
s=t.x
if(s.b(a))return b.bo(b,s.a(a),t.z,t.K)
throw A.f(A.j9(a,"onError",u.c))},
nl(){var s,r
for(s=$.bP;s!=null;s=$.bP){$.cV=null
r=s.b
$.bP=r
if(r==null)$.cU=null
s.a.$0()}},
nx(){$.iF=!0
try{A.nl()}finally{$.cV=null
$.iF=!1
if($.bP!=null)$.j_().$1(A.ku())}},
kp(a){var s=new A.dP(a),r=$.cU
if(r==null){$.bP=$.cU=s
if(!$.iF)$.j_().$1(A.ku())}else $.cU=r.b=s},
nu(a){var s,r,q,p=$.bP
if(p==null){A.kp(a)
$.cV=$.cU
return}s=new A.dP(a)
r=$.cV
if(r==null){s.b=p
$.bP=$.cV=s}else{q=r.b
s.b=q
$.cV=r.b=s
if(q==null)$.cU=s}},
oq(a,b){A.b9(a,"stream",t.K)
return new A.dY(b.h("dY<0>"))},
m5(a,b){var s=$.I
if(s===B.j)return s.bd(s,a,t.M.a(b))
return s.bd(s,a,t.M.a(s.cv(b)))},
nq(a,b){A.nu(new A.fV(a,b))},
nr(a,b){if(B.j!==a)b=a.bu(b,t.H)
A.kp(b)},
f0:function f0(a){this.a=a},
f_:function f_(a,b,c){this.a=a
this.b=b
this.c=c},
f1:function f1(a){this.a=a},
f2:function f2(a){this.a=a},
fp:function fp(){this.b=null},
fq:function fq(a,b){this.a=a
this.b=b},
dO:function dO(a,b){this.a=a
this.b=!1
this.$ti=b},
fC:function fC(a){this.a=a},
fD:function fD(a){this.a=a},
h0:function h0(a){this.a=a},
aA:function aA(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bN:function bN(a,b){this.a=a
this.$ti=b},
Y:function Y(a,b){this.a=a
this.b=b},
ek:function ek(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ej:function ej(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eR:function eR(a,b){this.a=a
this.b=b},
dQ:function dQ(){},
cv:function cv(a,b){this.a=a
this.$ti=b},
bq:function bq(a,b,c,d,e){var _=this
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
f5:function f5(a,b){this.a=a
this.b=b},
f9:function f9(a,b){this.a=a
this.b=b},
f8:function f8(a,b){this.a=a
this.b=b},
f7:function f7(a,b){this.a=a
this.b=b},
f6:function f6(a,b){this.a=a
this.b=b},
fc:function fc(a,b,c){this.a=a
this.b=b
this.c=c},
fd:function fd(a,b){this.a=a
this.b=b},
fe:function fe(a){this.a=a},
fb:function fb(a,b){this.a=a
this.b=b},
fa:function fa(a,b){this.a=a
this.b=b},
ff:function ff(a,b){this.a=a
this.b=b},
fg:function fg(a,b,c){this.a=a
this.b=b
this.c=c},
fh:function fh(a,b){this.a=a
this.b=b},
dP:function dP(a){this.a=a
this.b=null},
dY:function dY(a){this.$ti=a},
eX:function eX(){},
eZ:function eZ(a,b,c){this.a=a
this.b=b
this.c=c},
eY:function eY(a,b){this.a=a
this.b=b},
fV:function fV(a,b){this.a=a
this.b=b},
lO(a,b){return new A.av(a.h("@<0>").A(b).h("av<1,2>"))},
H(a,b,c){return b.h("@<0>").A(c).h("io<1,2>").a(A.kA(a,new A.av(b.h("@<0>").A(c).h("av<1,2>"))))},
a6(a,b){return new A.av(a.h("@<0>").A(b).h("av<1,2>"))},
er(a){return new A.ay(a.h("ay<0>"))},
dn(a){return new A.ay(a.h("ay<0>"))},
jr(a,b){return b.h("jq<0>").a(A.nO(a,new A.ay(b.h("ay<0>"))))},
iy(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
ix(a,b,c){var s=new A.az(a,b,c.h("az<0>"))
s.c=a.e
return s},
el(a,b){var s=J.C(a)
if(s.i())return s.gl()
return null},
lH(a,b){var s,r,q=new A.aO(a.a,a.b,a.c)
if(!q.i())return null
s=t.F
do{r=q.d
if(r==null)r=s.a(r)}while(q.i())
return r},
lG(a,b,c){var s
A.aq(b,"index")
s=J.X(a)
if(b>=s.gk(a))return null
return s.D(a,b)},
lP(a,b){var s,r,q=A.er(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.B)(a),++r)q.n(0,b.a(a[r]))
return q},
es(a,b){var s=A.er(b)
s.F(0,a)
return s},
ip(a){var s,r
if(A.iT(a))return"{...}"
s=new A.a1("")
try{r={}
B.b.n($.al,a)
s.a+="{"
r.a=!0
a.P(0,new A.eu(r,s))
s.a+="}"}finally{if(0>=$.al.length)return A.e($.al,-1)
$.al.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
ay:function ay(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dW:function dW(a){this.a=a
this.c=this.b=null},
az:function az(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
u:function u(){},
M:function M(){},
et:function et(a){this.a=a},
eu:function eu(a,b){this.a=a
this.b=b},
b_:function b_(){},
cH:function cH(){},
nn(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aR(r)
q=A.W(String(s),null,null)
throw A.f(q)}q=A.fM(p)
return q},
fM(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dU(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.fM(a[s])
return a},
jb(a,b,c,d,e,f){if(B.c.aC(f,4)!==0)throw A.f(A.W("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.f(A.W("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.f(A.W("Invalid base64 padding, more than two '=' characters",a,b))},
jo(a,b,c){return new A.c7(a,b)},
mV(a){return a.d_()},
mh(a,b){return new A.fj(a,[],A.nJ())},
mi(a,b,c){var s,r=new A.a1(""),q=A.mh(r,b)
q.aB(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dU:function dU(a,b){this.a=a
this.b=b
this.c=null},
dV:function dV(a){this.a=a},
d3:function d3(){},
ec:function ec(){},
bf:function bf(){},
d8:function d8(){},
da:function da(){},
c7:function c7(a,b){this.a=a
this.b=b},
dl:function dl(a,b){this.a=a
this.b=b},
dk:function dk(){},
ep:function ep(a){this.b=a},
eo:function eo(a){this.a=a},
fk:function fk(){},
fl:function fl(a,b){this.a=a
this.b=b},
fj:function fj(a,b,c){this.c=a
this.a=b
this.b=c},
dM:function dM(){},
eW:function eW(){},
fz:function fz(a){this.b=0
this.c=a},
e5(a){var s=A.jx(a,null)
if(s!=null)return s
throw A.f(A.W(a,null,null))},
ky(a){var s=A.lY(a)
if(s!=null)return s
throw A.f(A.W("Invalid double",a,null))},
lx(a,b){a=A.U(a,new Error())
if(a==null)a=A.b3(a)
a.stack=b.m(0)
throw a},
dp(a,b,c,d){var s,r=c?J.jl(a,d):J.jk(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
lQ(a,b,c){var s,r,q=A.h([],c.h("v<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.B)(a),++r)B.b.n(q,c.a(a[r]))
q.$flags=1
return q},
G(a,b){var s,r
if(Array.isArray(a))return A.h(a.slice(0),b.h("v<0>"))
s=A.h([],b.h("v<0>"))
for(r=J.C(a);r.i();)B.b.n(s,r.gl())
return s},
m2(a){var s
A.aq(0,"start")
s=A.m3(a,0,null)
return s},
m3(a,b,c){var s=a.length
if(b>=s)return""
return A.lZ(a,b,s)},
d(a,b,c,d){return new A.aX(a,A.jn(a,d,b,!1,c,""))},
m_(a){return A.bz(A.l(a))},
it(a,b,c){var s=J.C(b)
if(!s.i())return a
if(c.length===0){do a+=A.o(s.gl())
while(s.i())}else{a+=A.o(s.gl())
while(s.i())a=a+c+A.o(s.gl())}return a},
fy(a,b,c,d){var s,r,q,p,o,n="0123456789ABCDEF"
if(c===B.m){s=$.l3()
s=s.b.test(b)}else s=!1
if(s)return b
r=B.S.cw(b)
for(s=r.length,q=0,p="";q<s;++q){o=r[q]
if(o<128&&(u.v.charCodeAt(o)&a)!==0)p+=A.S(o)
else p=d&&o===32?p+"+":p+"%"+n[o>>>4&15]+n[o&15]}return p.charCodeAt(0)==0?p:p},
mF(a){var s,r,q
if(!$.l4())return A.mG(a)
s=new URLSearchParams()
a.P(0,new A.fx(s))
r=s.toString()
q=r.length
if(q>0&&r[q-1]==="=")r=B.a.p(r,0,q-1)
return r.replace(/=&|\*|%7E/g,b=>b==="=&"?"&":b==="*"?"%2A":"~")},
jC(){return A.ba(new Error())},
lw(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
jj(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
d9(a){if(a>=10)return""+a
return"0"+a},
db(a){if(typeof a=="number"||A.iE(a)||a==null)return J.aS(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jy(a)},
ly(a,b){A.b9(a,"error",t.K)
A.b9(b,"stackTrace",t.l)
A.lx(a,b)},
d1(a){return new A.d0(a)},
aE(a,b){return new A.at(!1,null,b,a)},
j9(a,b,c){return new A.at(!0,a,b,c)},
ja(a,b,c){return a},
ir(a,b){return new A.cj(null,null,!0,a,b,"Value not in range")},
a0(a,b,c,d,e){return new A.cj(b,c,!0,a,d,"Invalid value")},
ck(a,b,c){if(0>a||a>c)throw A.f(A.a0(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.a0(b,a,c,"end",null))
return b}return c},
aq(a,b){if(a<0)throw A.f(A.a0(a,0,null,b,null))
return a},
dd(a,b,c,d,e){return new A.dc(b,!0,a,e,"Index out of range")},
bJ(a){return new A.ct(a)},
jF(a){return new A.dI(a)},
dF(a){return new A.bI(a)},
V(a){return new A.d7(a)},
W(a,b,c){return new A.aH(a,b,c)},
lI(a,b){if(a<=0)return new A.bi(b.h("bi<0>"))
if(!b.h("0(b)").b(A.kx()))throw A.f(A.aE("Generator must be supplied or element type must allow integers","generator"))
return new A.cy(a,A.kx(),b.h("cy<0>"))},
lJ(a,b,c){var s,r
if(A.iT(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.h([],t.s)
B.b.n($.al,a)
try{A.nh(a,s)}finally{if(0>=$.al.length)return A.e($.al,-1)
$.al.pop()}r=A.it(b,t.R.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ik(a,b,c){var s,r
if(A.iT(a))return b+"..."+c
s=new A.a1(b)
B.b.n($.al,a)
try{r=s
r.a=A.it(r.a,a,", ")}finally{if(0>=$.al.length)return A.e($.al,-1)
$.al.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
mg(a){return A.E(a)},
nh(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.i())return
s=A.o(l.gl())
B.b.n(b,s)
k+=s.length+2;++j}if(!l.i()){if(j<=5)return
if(0>=b.length)return A.e(b,-1)
r=b.pop()
if(0>=b.length)return A.e(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.i()){if(j<=4){B.b.n(b,A.o(p))
return}r=A.o(p)
if(0>=b.length)return A.e(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.i();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.e(b,-1)
k-=b.pop().length+2;--j}B.b.n(b,"...")
return}}q=A.o(p)
r=A.o(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.e(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.n(b,m)
B.b.n(b,q)
B.b.n(b,r)},
eO(a,b,c,d){var s
if(B.i===c){s=B.c.gC(a)
b=J.aC(b)
return A.eQ(A.aL(A.aL($.e7(),s),b))}if(B.i===d){s=B.c.gC(a)
b=J.aC(b)
c=J.aC(c)
return A.eQ(A.aL(A.aL(A.aL($.e7(),s),b),c))}s=B.c.gC(a)
b=J.aC(b)
c=J.aC(c)
d=J.aC(d)
d=A.eQ(A.aL(A.aL(A.aL(A.aL($.e7(),s),b),c),d))
return d},
lS(a){var s,r,q=$.e7()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.B)(a),++r)q=A.aL(q,J.aC(a[r]))
return A.eQ(q)},
mb(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.length
if(a4>=5){if(4>=a4)return A.e(a5,4)
s=((a5.charCodeAt(4)^58)*3|a5.charCodeAt(0)^100|a5.charCodeAt(1)^97|a5.charCodeAt(2)^116|a5.charCodeAt(3)^97)>>>0
if(s===0)return A.jG(a4<a4?B.a.p(a5,0,a4):a5,5,a3).gbQ()
else if(s===32)return A.jG(B.a.p(a5,5,a4),0,a3).gbQ()}r=A.dp(8,0,!1,t.S)
B.b.t(r,0,0)
B.b.t(r,1,-1)
B.b.t(r,2,-1)
B.b.t(r,7,-1)
B.b.t(r,3,0)
B.b.t(r,4,0)
B.b.t(r,5,a4)
B.b.t(r,6,a4)
if(A.ko(a5,0,a4,0,r)>=14)B.b.t(r,7,a4)
q=r[1]
if(q>=0)if(A.ko(a5,0,q,20,r)===20)r[7]=q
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
if(!(i&&o+1===n)){if(!B.a.J(a5,"\\",n))if(p>0)h=B.a.J(a5,"\\",p-1)||B.a.J(a5,"\\",p-2)
else h=!1
else h=!0
if(!h){if(!(m<a4&&m===n+2&&B.a.J(a5,"..",n)))h=m>n+2&&B.a.J(a5,"/..",m-3)
else h=!0
if(!h)if(q===4){if(B.a.J(a5,"file",0)){if(p<=0){if(!B.a.J(a5,"/",n)){g="file:///"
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
m=f}j="file"}else if(B.a.J(a5,"http",0)){if(i&&o+3===n&&B.a.J(a5,"80",o+1)){l-=3
e=n-3
m-=3
a5=B.a.a3(a5,o,n,"")
a4-=3
n=e}j="http"}}else if(q===5&&B.a.J(a5,"https",0)){if(i&&o+4===n&&B.a.J(a5,"443",o+1)){l-=4
e=n-4
m-=4
a5=B.a.a3(a5,o,n,"")
a4-=3
n=e}j="https"}k=!h}}}}if(k)return new A.dX(a4<a5.length?B.a.p(a5,0,a4):a5,q,p,o,n,m,l,j)
if(j==null)if(q>0)j=A.k1(a5,0,q)
else{if(q===0)A.bO(a5,0,"Invalid empty scheme")
j=""}d=a3
if(p>0){c=q+3
b=c<p?A.k2(a5,c,p-1):""
a=A.jZ(a5,p,o,!1)
i=o+1
if(i<n){a0=A.jx(B.a.p(a5,i,n),a3)
d=A.k0(a0==null?A.a4(A.W("Invalid port",a5,i)):a0,j)}}else{a=a3
b=""}a1=A.k_(a5,n,m,a3,j,a!=null)
a2=m<l?A.fu(a5,m+1,l,a3):a3
return A.fs(j,b,a,d,a1,a2,l<a4?A.jY(a5,l+1,a4):a3)},
dL(a,b,c){throw A.f(A.W("Illegal IPv4 address, "+a,b,c))},
m9(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j="invalid character"
for(s=a.length,r=b,q=r,p=0,o=0;;){if(q>=c)n=0
else{if(!(q>=0&&q<s))return A.e(a,q)
n=a.charCodeAt(q)}m=n^48
if(m<=9){if(o!==0||q===r){o=o*10+m
if(o<=255){++q
continue}A.dL("each part must be in the range 0..255",a,r)}A.dL("parts must not have leading zeros",a,r)}if(q===r){if(q===c)break
A.dL(j,a,q)}l=p+1
k=e+p
d.$flags&2&&A.ae(d)
if(!(k<16))return A.e(d,k)
d[k]=o
if(n===46){if(l<4){++q
p=l
r=q
o=0
continue}break}if(q===c){if(l===4)return
break}A.dL(j,a,q)
p=l}A.dL("IPv4 address should contain exactly 4 parts",a,q)},
jH(a,b,c){var s
if(b===c)throw A.f(A.W("Empty IP address",a,b))
if(!(b>=0&&b<a.length))return A.e(a,b)
if(a.charCodeAt(b)===118){s=A.ma(a,b,c)
if(s!=null)throw A.f(s)
return!1}A.jI(a,b,c)
return!0},
ma(a,b,c){var s,r,q,p,o,n="Missing hex-digit in IPvFuture address",m=u.v;++b
for(s=a.length,r=b;;r=q){if(r<c){q=r+1
if(!(r>=0&&r<s))return A.e(a,r)
p=a.charCodeAt(r)
if((p^48)<=9)continue
o=p|32
if(o>=97&&o<=102)continue
if(p===46){if(q-1===b)return new A.aH(n,a,q)
r=q
break}return new A.aH("Unexpected character",a,q-1)}if(r-1===b)return new A.aH(n,a,r)
return new A.aH("Missing '.' in IPvFuture address",a,r)}if(r===c)return new A.aH("Missing address in IPvFuture address, host, cursor",null,null)
for(;;){if(!(r>=0&&r<s))return A.e(a,r)
p=a.charCodeAt(r)
if(!(p<128))return A.e(m,p)
if((m.charCodeAt(p)&16)!==0){++r
if(r<c)continue
return null}return new A.aH("Invalid IPvFuture address character",a,r)}},
jI(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="an address must contain at most 8 parts",a1=new A.eV(a2)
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
continue}a1.$2("an IPv6 part can contain a maximum of 4 hex digits",m)}if(n>m){if(j===46){if(k){if(p<=6){A.m9(a2,m,a4,s,p*2)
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
B.F.bV(s,a,16,s,b)
B.F.cD(s,b,a,0)}}return s},
fs(a,b,c,d,e,f,g){return new A.cO(a,b,c,d,e,f,g)},
jV(a){if(a==="http")return 80
if(a==="https")return 443
return 0},
bO(a,b,c){throw A.f(A.W(c,a,b))},
mE(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.length,c="",b=e
if(d!==0){r=0
for(;;){if(!(r<d)){s=0
break}if(a0.charCodeAt(r)===64){c=B.a.p(a0,0,r)
s=r+1
break}++r}if(s<d&&a0.charCodeAt(s)===91){for(q=s,p=-1;q<d;++q){o=a0.charCodeAt(q)
if(o===37&&p<0){n=B.a.J(a0,"25",q+1)?q+2:q
p=q
q=n}else if(o===93)break}if(q===d)throw A.f(A.W("Invalid IPv6 host entry.",a0,s))
m=p<0?q:p
A.jH(a0,s+1,m);++q
if(q!==d){if(!(q<d))return A.e(a0,q)
m=a0.charCodeAt(q)!==58}else m=!1
if(m)throw A.f(A.W("Invalid end of authority",a0,q))}else q=s
for(;q<d;++q)if(a0.charCodeAt(q)===58){l=B.a.W(a0,q+1)
b=l.length!==0?A.e5(l):e
break}k=B.a.p(a0,s,q)}else k=e
d=A.h(a1.split("/"),t.s)
a=A.k1(a,0,a.length)
c=A.k2(c,0,c.length)
k=A.jZ(k,0,k==null?0:k.length,!1)
j=A.fu(e,0,0,a2)
i=A.jY(e,0,0)
b=A.k0(b,a)
h=a==="file"
if(k==null)m=c.length!==0||b!=null||h
else m=!1
if(m)k=""
m=k==null
g=!m
f=A.k_(e,0,0,d,a,g)
d=a.length===0
if(d&&m&&!B.a.E(f,"/"))f=A.k5(f,!d||g)
else f=A.k7(f)
return A.fs(a,c,m&&B.a.E(f,"//")?"":k,b,f,j,i)},
k0(a,b){if(a!=null&&a===A.jV(b))return null
return a},
jZ(a,b,c,d){var s,r,q,p,o,n,m,l,k
if(a==null)return null
if(b===c)return""
s=a.length
if(!(b>=0&&b<s))return A.e(a,b)
if(a.charCodeAt(b)===91){r=c-1
if(!(r>=0&&r<s))return A.e(a,r)
if(a.charCodeAt(r)!==93)A.bO(a,b,"Missing end `]` to match `[` in host")
q=b+1
if(!(q<s))return A.e(a,q)
p=""
if(a.charCodeAt(q)!==118){o=A.mD(a,q,r)
if(o<r){n=o+1
p=A.k6(a,B.a.J(a,"25",n)?o+3:n,r,"%25")}}else o=r
m=A.jH(a,q,o)
l=B.a.p(a,q,o)
return"["+(m?l.toLowerCase():l)+p+"]"}for(k=b;k<c;++k){if(!(k<s))return A.e(a,k)
if(a.charCodeAt(k)===58){o=B.a.ac(a,"%",b)
o=o>=b&&o<c?o:c
if(o<c){n=o+1
p=A.k6(a,B.a.J(a,"25",n)?o+3:n,c,"%25")}else p=""
A.jI(a,b,o)
return"["+B.a.p(a,b,o)+p+"]"}}return A.mI(a,b,c)},
mD(a,b,c){var s=B.a.ac(a,"%",b)
return s>=b&&s<c?s:c},
k6(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h=d!==""?new A.a1(d):null
for(s=a.length,r=b,q=r,p=!0;r<c;){if(!(r>=0&&r<s))return A.e(a,r)
o=a.charCodeAt(r)
if(o===37){n=A.iC(a,r,!0)
m=n==null
if(m&&p){r+=3
continue}if(h==null)h=new A.a1("")
l=h.a+=B.a.p(a,q,r)
if(m)n=B.a.p(a,r,r+3)
else if(n==="%")A.bO(a,r,"ZoneID should not contain % anymore")
h.a=l+n
r+=3
q=r
p=!0}else if(o<127&&(u.v.charCodeAt(o)&1)!==0){if(p&&65<=o&&90>=o){if(h==null)h=new A.a1("")
if(q<r){h.a+=B.a.p(a,q,r)
q=r}p=!1}++r}else{k=1
if((o&64512)===55296&&r+1<c){m=r+1
if(!(m<s))return A.e(a,m)
j=a.charCodeAt(m)
if((j&64512)===56320){o=65536+((o&1023)<<10)+(j&1023)
k=2}}i=B.a.p(a,q,r)
if(h==null){h=new A.a1("")
m=h}else m=h
m.a+=i
l=A.iB(o)
m.a+=l
r+=k
q=r}}if(h==null)return B.a.p(a,b,c)
if(q<c){i=B.a.p(a,q,c)
h.a+=i}s=h.a
return s.charCodeAt(0)==0?s:s},
mI(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=u.v
for(s=a.length,r=b,q=r,p=null,o=!0;r<c;){if(!(r>=0&&r<s))return A.e(a,r)
n=a.charCodeAt(r)
if(n===37){m=A.iC(a,r,!0)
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
q=r}o=!1}++r}else if(n<=93&&(g.charCodeAt(n)&1024)!==0)A.bO(a,r,"Invalid character")
else{i=1
if((n&64512)===55296&&r+1<c){l=r+1
if(!(l<s))return A.e(a,l)
h=a.charCodeAt(l)
if((h&64512)===56320){n=65536+((n&1023)<<10)+(h&1023)
i=2}}k=B.a.p(a,q,r)
if(!o)k=k.toLowerCase()
if(p==null){p=new A.a1("")
l=p}else l=p
l.a+=k
j=A.iB(n)
l.a+=j
r+=i
q=r}}if(p==null)return B.a.p(a,b,c)
if(q<c){k=B.a.p(a,q,c)
if(!o)k=k.toLowerCase()
p.a+=k}s=p.a
return s.charCodeAt(0)==0?s:s},
k1(a,b,c){var s,r,q,p
if(b===c)return""
s=a.length
if(!(b<s))return A.e(a,b)
if(!A.jX(a.charCodeAt(b)))A.bO(a,b,"Scheme not starting with alphabetic character")
for(r=b,q=!1;r<c;++r){if(!(r<s))return A.e(a,r)
p=a.charCodeAt(r)
if(!(p<128&&(u.v.charCodeAt(p)&8)!==0))A.bO(a,r,"Illegal scheme character")
if(65<=p&&p<=90)q=!0}a=B.a.p(a,b,c)
return A.mC(q?a.toLowerCase():a)},
mC(a){if(a==="http")return"http"
if(a==="file")return"file"
if(a==="https")return"https"
if(a==="package")return"package"
return a},
k2(a,b,c){return A.cP(a,b,c,16,!1,!1)},
k_(a,b,c,d,e,f){var s,r,q=e==="file",p=q||f
if(a==null){if(d==null)return q?"/":""
s=A.w(d)
r=new A.J(d,s.h("a(1)").a(new A.ft()),s.h("J<1,a>")).v(0,"/")}else if(d!=null)throw A.f(A.aE("Both path and pathSegments specified",null))
else r=A.cP(a,b,c,128,!0,!0)
if(r.length===0){if(q)return"/"}else if(p&&!B.a.E(r,"/"))r="/"+r
return A.mH(r,e,f)},
mH(a,b,c){var s=b.length===0
if(s&&!c&&!B.a.E(a,"/")&&!B.a.E(a,"\\"))return A.k5(a,!s||c)
return A.k7(a)},
fu(a,b,c,d){if(a!=null){if(d!=null)throw A.f(A.aE("Both query and queryParameters specified",null))
return A.cP(a,b,c,256,!0,!1)}if(d==null)return null
return A.mF(d)},
mG(a){var s={},r=new A.a1("")
s.a=""
a.P(0,new A.fv(new A.fw(s,r)))
s=r.a
return s.charCodeAt(0)==0?s:s},
jY(a,b,c){if(a==null)return null
return A.cP(a,b,c,256,!0,!1)},
iC(a,b,c){var s,r,q,p,o,n,m=u.v,l=b+2,k=a.length
if(l>=k)return"%"
s=b+1
if(!(s>=0&&s<k))return A.e(a,s)
r=a.charCodeAt(s)
if(!(l>=0))return A.e(a,l)
q=a.charCodeAt(l)
p=A.h8(r)
o=A.h8(q)
if(p<0||o<0)return"%"
n=p*16+o
if(n<127){if(!(n>=0))return A.e(m,n)
l=(m.charCodeAt(n)&1)!==0}else l=!1
if(l)return A.S(c&&65<=n&&90>=n?(n|32)>>>0:n)
if(r>=97||q>=97)return B.a.p(a,b,b+3).toUpperCase()
return null},
iB(a){var s,r,q,p,o,n,m,l,k="0123456789ABCDEF"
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
for(o=0;--p,p>=0;q=128){n=B.c.cq(a,6*p)&63|q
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
o+=3}}return A.m2(s)},
cP(a,b,c,d,e,f){var s=A.k4(a,b,c,d,e,f)
return s==null?B.a.p(a,b,c):s},
k4(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i=null,h=u.v
for(s=!e,r=a.length,q=b,p=q,o=i;q<c;){if(!(q>=0&&q<r))return A.e(a,q)
n=a.charCodeAt(q)
if(n<127&&(h.charCodeAt(n)&d)!==0)++q
else{m=1
if(n===37){l=A.iC(a,q,!1)
if(l==null){q+=3
continue}if("%"===l)l="%25"
else m=3}else if(n===92&&f)l="/"
else if(s&&n<=93&&(h.charCodeAt(n)&1024)!==0){A.bO(a,q,"Invalid character")
m=i
l=m}else{if((n&64512)===55296){k=q+1
if(k<c){if(!(k<r))return A.e(a,k)
j=a.charCodeAt(k)
if((j&64512)===56320){n=65536+((n&1023)<<10)+(j&1023)
m=2}}}l=A.iB(n)}if(o==null){o=new A.a1("")
k=o}else k=o
k.a=(k.a+=B.a.p(a,p,q))+l
if(typeof m!=="number")return A.nT(m)
q+=m
p=q}}if(o==null)return i
if(p<c){s=B.a.p(a,p,c)
o.a+=s}s=o.a
return s.charCodeAt(0)==0?s:s},
k3(a){if(B.a.E(a,"."))return!0
return B.a.cK(a,"/.")!==-1},
k7(a){var s,r,q,p,o,n,m
if(!A.k3(a))return a
s=A.h([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(n===".."){m=s.length
if(m!==0){if(0>=m)return A.e(s,-1)
s.pop()
if(s.length===0)B.b.n(s,"")}p=!0}else{p="."===n
if(!p)B.b.n(s,n)}}if(p)B.b.n(s,"")
return B.b.v(s,"/")},
k5(a,b){var s,r,q,p,o,n
if(!A.k3(a))return!b?A.jW(a):a
s=A.h([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(".."===n){if(s.length!==0&&B.b.gb3(s)!==".."){if(0>=s.length)return A.e(s,-1)
s.pop()}else B.b.n(s,"..")
p=!0}else{p="."===n
if(!p)B.b.n(s,n.length===0&&s.length===0?"./":n)}}if(s.length===0)return"./"
if(p)B.b.n(s,"")
if(!b){if(0>=s.length)return A.e(s,0)
B.b.t(s,0,A.jW(s[0]))}return B.b.v(s,"/")},
jW(a){var s,r,q,p=u.v,o=a.length
if(o>=2&&A.jX(a.charCodeAt(0)))for(s=1;s<o;++s){r=a.charCodeAt(s)
if(r===58)return B.a.p(a,0,s)+"%3A"+B.a.W(a,s+1)
if(r<=127){if(!(r<128))return A.e(p,r)
q=(p.charCodeAt(r)&8)===0}else q=!0
if(q)break}return a},
jX(a){var s=a|32
return 97<=s&&s<=122},
jG(a,b,c){var s,r,q,p,o,n,m,l,k="Invalid MIME type",j=A.h([b-1],t.t)
for(s=a.length,r=b,q=-1,p=null;r<s;++r){p=a.charCodeAt(r)
if(p===44||p===59)break
if(p===47){if(q<0){q=r
continue}throw A.f(A.W(k,a,r))}}if(q<0&&r>b)throw A.f(A.W(k,a,r))
while(p!==44){B.b.n(j,r);++r
for(o=-1;r<s;++r){if(!(r>=0))return A.e(a,r)
p=a.charCodeAt(r)
if(p===61){if(o<0)o=r}else if(p===59||p===44)break}if(o>=0)B.b.n(j,o)
else{n=B.b.gb3(j)
if(p!==44||r!==n+7||!B.a.J(a,"base64",n+1))throw A.f(A.W("Expecting '='",a,r))
break}}B.b.n(j,r)
m=r+1
if((j.length&1)===1)a=B.K.cQ(a,m,s)
else{l=A.k4(a,m,s,256,!0,!1)
if(l!=null)a=B.a.a3(a,m,s,l)}return new A.eU(a,j,c)},
ko(a,b,c,d,e){var s,r,q,p,o,n='\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe3\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0e\x03\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\n\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\xeb\xeb\x8b\xeb\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x83\xeb\xeb\x8b\xeb\x8b\xeb\xcd\x8b\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x92\x83\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x8b\xeb\x8b\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xebD\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12D\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe8\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\x07\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\x05\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x10\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\f\xec\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\xec\f\xec\f\xec\xcd\f\xec\f\f\f\f\f\f\f\f\f\xec\f\f\f\f\f\f\f\f\f\f\xec\f\xec\f\xec\f\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\r\xed\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\xed\r\xed\r\xed\xed\r\xed\r\r\r\r\r\r\r\r\r\xed\r\r\r\r\r\r\r\r\r\r\xed\r\xed\r\xed\r\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0f\xea\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe9\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\t\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x11\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xe9\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\t\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x13\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\xf5\x15\x15\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5'
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.e(a,r)
q=a.charCodeAt(r)^96
if(q>95)q=31
p=d*96+q
if(!(p<2112))return A.e(n,p)
o=n.charCodeAt(p)
d=o&31
B.b.t(e,o>>>5,r)}return d},
fx:function fx(a){this.a=a},
bg:function bg(a,b,c){this.a=a
this.b=b
this.c=c},
aV:function aV(a){this.a=a},
f3:function f3(){},
F:function F(){},
d0:function d0(a){this.a=a},
aM:function aM(){},
at:function at(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cj:function cj(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dc:function dc(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ct:function ct(a){this.a=a},
dI:function dI(a){this.a=a},
bI:function bI(a){this.a=a},
d7:function d7(a){this.a=a},
dz:function dz(){},
cq:function cq(){},
f4:function f4(a){this.a=a},
aH:function aH(a,b,c){this.a=a
this.b=b
this.c=c},
c:function c(){},
cy:function cy(a,b,c){this.a=a
this.b=b
this.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
R:function R(){},
q:function q(){},
e0:function e0(){},
a1:function a1(a){this.a=a},
eV:function eV(a){this.a=a},
cO:function cO(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
ft:function ft(){},
fw:function fw(a,b){this.a=a
this.b=b},
fv:function fv(a){this.a=a},
eU:function eU(a,b,c){this.a=a
this.b=b
this.c=c},
dX:function dX(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=null},
dR:function dR(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.w=$},
mU(a,b){var s,r,q
if(t.gd.b(a))return a
s=t.V.a(v.G.Error)
r=A.o(a)
r=A.nG(s,["Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+r],t.m)
if(t.aX.b(a))A.a4("Attempting to box non-Dart object.")
q={}
q[$.lb()]=a
r.error=q
r.stack=b.m(0)
return r},
lB(a,b){var s,r=v.G.Promise,q=new A.ei(a)
if(typeof q=="function")A.a4(A.aE("Attempting to rewrap a JS function.",null))
s=function(c,d){return function(e,f){return c(d,e,f,arguments.length)}}(A.mR,q)
s[$.ie()]=q
return A.fB(new r(s))},
eM:function eM(a){this.a=a},
ei:function ei(a){this.a=a},
eg:function eg(a){this.a=a},
eh:function eh(a){this.a=a},
e2(a){var s
if(typeof a=="function")throw A.f(A.aE("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.mQ,a)
s[$.ie()]=a
return s},
mQ(a,b,c){t.Z.a(a)
if(A.E(c)>=1)return a.$1(b)
return a.$0()},
mR(a,b,c,d){t.Z.a(a)
A.E(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
nG(a,b,c){var s,r
if(b==null)return c.a(new a())
if(b instanceof Array)switch(b.length){case 0:return c.a(new a())
case 1:return c.a(new a(b[0]))
case 2:return c.a(new a(b[0],b[1]))
case 3:return c.a(new a(b[0],b[1],b[2]))
case 4:return c.a(new a(b[0],b[1],b[2],b[3]))}s=[null]
B.b.F(s,b)
r=a.bind.apply(a,s)
String(r)
return c.a(new r())},
kH(a,b){var s=new A.Q($.I,b.h("Q<0>")),r=new A.cv(s,b.h("cv<0>"))
a.then(A.bT(new A.hs(r,b),1),A.bT(new A.ht(r),1))
return s},
hs:function hs(a,b){this.a=a
this.b=b},
ht:function ht(a){this.a=a},
nC(a){var s
A.l(a)
s=B.C.j(0,a)
return s==null?a:s},
hC(a){var s,r,q,p,o,n=a.toLowerCase()
for(s=t.s,s=[new A.i("\\beyes?\\b|op[ht]*halmic|ocular",A.h(["OPHTHALMIC"],s)),new A.i("\\bears?\\b|otic\\b",A.h(["AURICULAR (OTIC)"],s)),new A.i("nasal",A.h(["NASAL"],s)),new A.i("vaginal|pessar",A.h(["VAGINAL"],s)),new A.i("rectal|supposit|enema",A.h(["RECTAL"],s)),new A.i("inhal|respul|rotacap|nebuli",A.h(["RESPIRATORY (INHALATION)"],s)),new A.i("inject|infusion|\\bvial|ampoule|insulin",A.h(["INTRAVENOUS","INTRAMUSCULAR","SUBCUTANEOUS"],s)),new A.i("cream|ointment|\\bgel\\b|lotion|cutaneous|topical|shampoo|soap",A.h(["TOPICAL","CUTANEOUS"],s)),new A.i("tab|cap(s|\\b)|oral|syrup|suspension|sachet|lozenge|granule|drops",A.h(["ORAL"],s))],r=s.length,q=0;q<r;++q){p=s[q]
o=p.b
p=A.d(p.a,!0,!1,!1)
if(p.b.test(n))return o}return B.e},
bS(a){var s=0,r=A.b7(t.h),q,p,o,n
var $async$bS=A.b8(function(b,c){if(b===1)return A.b4(c,r)
for(;;)switch(s){case 0:s=3
return A.aj(A.cW(A.mb("https://api.fda.gov/drug/label.json").bM(a)),$async$bS)
case 3:p=c
o=p.a
n=p.b
if(o===404){q=null
s=1
break}if(o!==200)throw A.f("openFDA said "+o)
q=t.P.a(B.k.aY(n,null))
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$bS,r)},
km(a){var s=B.a.L(a.toLowerCase(),A.d("\\s+and\\s+|\\s*[,;/+&]\\s*(?:and\\s+)?|\\s+with\\s+",!0,!1,!1)),r=A.w(s),q=r.h("y<1>")
s=A.G(new A.y(s,r.h("p(1)").a(new A.fT()),q),q.h("c.E"))
return s},
kD(a){var s,r,q,p=A.h([],t.s)
for(s=J.C(a);s.i();){r=B.a.L(s.gl().toLowerCase(),A.d("\\s+",!0,!1,!1))
q=A.w(r)
p.push(new A.y(r,q.h("p(1)").a(new A.hf()),q.h("y<1>")).v(0," "))}B.b.ag(p)
return B.b.v(p,"|")},
kK(a,b){var s,r,q,p,o=A.km(a)
if(o.length!==b.length)return!1
s=A.G(b,t.N)
for(r=o.length,q=0;q<o.length;o.length===r||(0,A.B)(o),++q){p=B.b.bD(s,new A.hE(o[q]))
if(p<0)return!1
B.b.cU(s,p)}return!0},
kJ(a){var s=$.lf().O(a.toLowerCase())
if(s==null)s=null
else{s=s.b
if(0>=s.length)return A.e(s,0)
s=s[0]}return s},
kL(a){var s
if(a==null||a<=0)return null
s=new A.hH()
return a<0.5?A.o(s.$1(A.ky(B.n.d1(a*1000,3))))+" mcg":A.o(s.$1(a))+" mg"},
cT(a5,a6,a7,a8){var s=0,r=A.b7(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
var $async$cT=A.b8(function(a9,b0){if(a9===1)return A.b4(b0,r)
for(;;)switch(s){case 0:a2=A.w(a6)
a3=t.N
s=3
return A.aj(A.bS(A.H(["search",new A.J(a6,a2.h("a(1)").a(new A.fO()),a2.h("J<1,a>")).v(0," AND "),"count","openfda.generic_name.exact","limit","1000"],a3,a3)),$async$cT)
case 3:a4=b0
a2=t.s
p=A.h([],a2)
o=a4==null?null:a4.j(0,"results")
if(o==null)o=B.d
o=J.C(t.R.a(o))
while(o.i()){n=o.gl()
m=J.X(n)
if(A.kK(A.l(m.j(n,"term")),a6))p.push(A.l(m.j(n,"term")))}l=A.ai(p,0,A.b9(6,"count",t.S),a3).bP(0)
if(l.length===0){q=null
s=1
break}p=A.w(l)
k="("+new A.J(l,p.h("a(1)").a(new A.fP()),p.h("J<1,a>")).v(0," OR ")+") AND _exists_:openfda.application_number"
p=J.X(a7)
j=p.gB(a7)?"":" AND ("+p.a6(a7,new A.fQ(),a3).v(0," OR ")+")"
i=A.kL(a8)
if(i==null)h=""
else{p=A.h([],a2)
for(o=["active_ingredient","dosage_forms_and_strengths","package_label_principal_display_panel","how_supplied"],m=o.length,g=0;g<m;++g){f=o[g]
e=A.jr([i,A.m(i," ","")],a3)
a8.toString
if(a8>=1000)e.n(0,A.iX(A.o(a8/1000)+" g",".0 "," ",0))
d=e.$ti
c=new A.az(e,e.r,d.h("az<1>"))
c.c=e.e
e=f+':"'
d=d.c
while(c.i()){b=c.d
p.push(e+(b==null?d.a(b):b)+'"')}}h=" AND ("+B.b.v(p," OR ")+")"}a=a6.length===1?A.kJ(a5):null
a2=A.h([],a2)
if(a!=null)a2.push(' AND openfda.substance_name:"'+a+'"')
p=A.d(u.A,!0,!1,!1)
if(p.b.test(a5.toLowerCase()))a2.push(' AND (openfda.generic_name:"extended" OR openfda.brand_name:"extended" OR dosage_forms_and_strengths:"extended")')
a0=B.b.ad(a2)
a2=a0+h+j,p=a0+j,o=h+j,o=A.jr([a2+u.g,a2,p+u.g,p,o+u.g,o,j+u.g,j,u.g,""],a3),o=A.ix(o,o.r,o.$ti.c),p=o.$ti.c
case 4:if(!o.i()){s=5
break}a2=o.d
s=6
return A.aj(A.bS(A.H(["search",k+(a2==null?p.a(a2):a2),"sort","effective_time:desc","limit","1"],a3,a3)),$async$cT)
case 6:a1=b0
if(a1!=null){q=t.P.a(J.bc(a1.j(0,"results"),0))
s=1
break}s=4
break
case 5:q=null
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$cT,r)},
e4(a2){var s=0,r=A.b7(t.P),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$e4=A.b8(function(a3,a4){if(a3===1)return A.b4(a4,r)
for(;;)switch(s){case 0:a=t.N
a0=t.B
a1=A.a6(a,a0)
for(p=A.iR(a2),p=new A.aI(p,A.k(p).h("aI<1,2>")).gq(0);p.i();){o=p.d
n=o.a
m=o.b
if(n==="sulfamethoxazole trimethoprim")a1.F(0,A.H(["sulfamethoxazole",null,"trimethoprim",null],a,a0))
else if(B.a.E(n,"amoxicillin clavulan"))a1.F(0,A.H(["amoxicillin",null,"clavulan",null],a,a0))
else{o=$.j2()
o=A.m(n,o," ")
l=A.d("\\s+",!0,!1,!1)
a1.t(0,B.a.I(A.m(o,l," ")),m)}}a1.cT(0,"")
a0=a1.$ti
p=a0.h("Z<1>")
k=A.G(new A.Z(a1,p),p.h("c.E"))
j=A.hC(a2)
p=t.s
o=A.h([],p)
for(l=k.length,i=0;i<k.length;k.length===l||(0,A.B)(k),++i){h=k[i]
g=B.C.j(0,h)
o.push(g==null?h:g)}l=o.length
if(l===0){q=A.H(["labels",[],"missing",A.h([a2],p),"apart",!1],a,t.z)
s=1
break}f=l===1?new A.bl(a1,a0.h("bl<2>")).gV(0):null
s=3
return A.aj(A.cT(a2,o,j,f),$async$e4)
case 3:e=a4
if(e!=null){q=A.H(["labels",A.h([A.kM(a2,e,B.b.v(o," + "),j,f)],t.X),"missing",[],"apart",!1],a,t.z)
s=1
break}if(o.length===1){q=A.H(["labels",[],"missing",k,"apart",!1],a,t.z)
s=1
break}d=A.h([],t.X)
c=A.h([],p)
h=0
case 4:a0=o.length
if(!(h<a0&&h<6)){s=5
break}if(!(h<a0)){q=A.e(o,h)
s=1
break}a0=A.h([o[h]],p)
if(!(h<k.length)){q=A.e(k,h)
s=1
break}s=6
return A.aj(A.cT(a2,a0,j,a1.j(0,k[h])),$async$e4)
case 6:b=a4
a0=k.length
if(b==null){if(!(h<a0)){q=A.e(k,h)
s=1
break}B.b.n(c,k[h])}else{if(!(h<o.length)){q=A.e(o,h)
s=1
break}l=o[h]
if(!(h<a0)){q=A.e(k,h)
s=1
break}B.b.n(d,A.kM(a2,b,l,j,a1.j(0,k[h])))}++h
s=4
break
case 5:B.b.F(c,A.ai(k,6,null,A.w(k).c))
q=A.H(["labels",d,"missing",c,"apart",!0],a,t.z)
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$e4,r)},
kM(c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6="generic_name",b7="brand_name",b8=u.A,b9="extended",c0=t.h.a(c2.j(0,"openfda"))
if(c0==null)c0=B.D
s=new A.hP(c0)
r=t.g
q=r.a(c0.j(0,"route"))
if(q==null)q=B.d
p=t.N
o=J.cY(q,p)
q=c2.j(0,"effective_time")
n=A.o(q==null?"":q)
m=A.kL(c5)
q=A.h([],t.s)
for(l=["active_ingredient","dosage_forms_and_strengths","package_label_principal_display_panel","how_supplied"],k=l.length,j=t.j,i=0;i<k;++i){h=c2.j(0,l[i])
if(j.b(h))q.push(J.ea(h," "))}q=B.b.v(q," ")
l=A.d("\\s+",!0,!1,!1)
q=A.m(q,l,"")
g=A.m(q,",","").toLowerCase()
q=m!=null
if(q){c5.toString
l=c5>=1000&&B.a.u(g,B.a.aA(A.o(c5/1000)+"g",".0g","g"))}else l=!1
if(l)c5=null
l=A.o(s.$1(b6))
k=A.o(s.$1(b7))
f=r.a(c0.j(0,"substance_name"))
e=(l+" "+k+" "+J.ea(f==null?B.d:f," ")).toLowerCase()
d=B.a.u(c3," + ")?null:A.kJ(c1)
l=A.d(b8,!0,!1,!1)
c=l.b.test(c1.toLowerCase())
if(!B.a.u(e,b9)){l=A.d(b8,!0,!1,!1)
b=l.b.test(e.toLowerCase())}else b=!0
l=d!=null&&!B.a.u(e,d)?d:""
if(c)k=b||B.a.u(g,b9)?"":"slow"
else k=b?"plain":""
f=!1
if(q)if(c5!=null){q=A.d("(?<![\\d.])"+A.bz(A.m(m," ","")),!0,!1,!1)
q=!q.b.test(g)}else q=f
else q=f
q=q?m:""
f=s.$1(b7)
a=A.d("child|infant|pediatric|junior|\\bkids?\\b",!1,!1,!1)
a0=A.l(s.$1(b7))
a=a.b.test(a0)
a0=s.$1(b6)
a1=s.$1("manufacturer_name")
a2=o.v(o,", ")
a3=J.X(c4)
a3=a3.gK(c4)&&!o.gB(o)&&!o.G(o,a3.ga5(c4))
a4=n.length===8?B.a.W(n,6)+"-"+B.a.p(n,4,6)+"-"+B.a.p(n,0,4):""
a5=A.o(c2.j(0,"set_id"))
a6=A.h([],t.J)
for(a7=t.X,a8=t.K,i=0;i<12;++i){a9=B.aL[i]
b0=A.h([],a7)
for(b1=J.C(a9.b);b1.i();){b2=b1.gl()
b3=c2.j(0,b2)
if(j.b(b3)){b4=J.ea(b3," ")
b5=r.a(c2.j(0,b2+"_table"))
B.b.F(b0,A.og(b4,b2,J.cY(b5==null?B.d:b5,p)))}}b1=b0.length
if(b1!==0)a6.push(A.H(["title",a9.a,"blocks",b0],p,a8))}return A.H(["asked",c3,"otherSalt",l,"otherRelease",k,"otherStrength",q,"brand",f,"children",a,"generic",a0,"maker",a1,"route",a2.toLowerCase(),"otherRoute",a3,"date",a4,"url","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid="+a5,"sections",a6],p,t.z)},
iI(a){var s,r=A.d("<[^>]*>",!0,!1,!1)
r=A.m(a,r," ")
r=A.m(r,"&lt;","<")
r=A.m(r,"&gt;",">")
s=A.d("&(nbsp|#160);",!0,!1,!1)
r=A.m(r,s," ")
r=A.m(r,"&amp;","&")
s=A.d("\\s+",!0,!1,!1)
return B.a.I(A.m(r,s," "))},
iH(a){var s,r
A.l(a)
s=A.d("\\[\\s*see[^\\]]*\\]",!1,!1,!1)
s=A.m(a,s,"")
r=A.d("\\(\\s*see[^()]*(\\([^()]*\\)[^()]*)*\\)",!1,!1,!1)
s=A.m(s,r,"")
r=A.d("[(\\[]\\s*\\d{1,2}(\\.\\d+)?(\\s*(,|and|-)\\s*\\d{1,2}(\\.\\d+)?)*\\s*[)\\]](?!\\s*(mg|mcg|%|days))",!0,!1,!1)
s=A.ao(A.m(s,r,""),A.d("\\s+([.,;:)])",!0,!1,!1),t.A.a(t.L.a(new A.fS())),null)
r=A.d("\\s+",!0,!1,!1)
return B.a.I(A.m(s,r," "))},
og(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=A.d("\\s+",!0,!1,!1)
c1=B.a.I(A.m(c1,c0," "))
s=A.h([],t.gL)
for(c0=c3.$ti,r=new A.a2(c3,c3.gk(0),c0.h("a2<u.E>")),q=t.N,p=t.E,o=t.s,n=t.Q,m=t.U,l=m.h("c.E"),k=t.ah,j=t.ce,i=j.h("c.E"),h=t.F,c0=c0.h("u.E");r.i();){g=r.d
if(g==null)g=c0.a(g)
f=A.h([],p)
for(e=A.d("<tr[\\s>].*?</tr>",!0,!0,!1).a_(0,g),e=new A.aO(e.a,e.b,e.c);e.i();){d=e.d
if(d==null)d=h.a(d)
c=A.h([],o)
b=A.d("<t[dh](?:\\s[^>]*)?(?:/>|>(.*?)</t[dh]>)",!0,!0,!1)
a=d.b
if(0>=a.length)return A.e(a,0)
a=a[0]
a.toString
a=b.a_(0,a)
a=new A.aO(a.a,a.b,a.c)
while(a.i()){a0=a.d
b=(a0==null?h.a(a0):a0).b
if(1>=b.length)return A.e(b,1)
b=b[1]
c.push(A.iI(b==null?"":b))}f.push(c)}a1=A.G(new A.y(f,k.a(new A.hZ()),j),i)
if(a1.length===0)continue
a2=A.G(new A.y(A.h(A.iI(g).split(" "),o),n.a(new A.i_()),m),l)
a3=new A.i8()
a4=A.d(a3.$1(a2),!0,!1,!1).O(c1)
if(a4==null)if(a2.length<16)a4=b9
else{f=A.w(a2)
e=f.c
f=f.h("aa<1>")
c=new A.aa(a2,0,6,f)
c.a4(a2,0,6,e)
c=A.o(a3.$1(c))
g=A.iI(g)
b=a2.length-5
f=new A.aa(a2,b,b9,f)
f.a4(a2,b,b9,e)
f=A.d(c+".{0,"+(g.length+60)+"}?"+A.o(a3.$1(f)),!0,!1,!1).O(c1)
a4=f}g=a4==null
if(!g){f=a4.b
e=f.index
f=f[0].length
c=s.length
a5=A.ck(e,e+f,c1.length)
c1=c1.substring(0,e)+(" \x03"+c+"\x03 ")+c1.substring(a5)}f=A.h([],p)
for(e=a1.length,a6=0;a6<a1.length;a1.length===e||(0,A.B)(a1),++a6){c=J.d_(a1[a6],A.nN(),q)
c=A.G(c,c.$ti.h("z.E"))
f.push(c)}B.b.n(s,f)
if(g)c1=c1+" \x03"+(s.length-1)+"\x03"}c0=A.d("To report SUSPECTED ADVERSE.*?(medwatch\\b\\.?|1088\\b\\.?)",!1,!1,!1)
c0=A.m(c1,c0,"")
r=A.d("See full prescribing information for complete boxed warning\\.?",!1,!1,!1)
c1=A.m(c0,r,"")
if(c2!=="stop_use"&&c2!=="do_not_use"&&!B.a.E(c2,"ask_")&&c2!=="when_using")c1=B.a.aA(c1,A.d("^\\d{0,2}(?:\\.\\d+)?\\s*(?:"+B.a.aA(A.m(c2,"_","[\\s_]+"),"contraindications","contraindications?")+"|(?:boxed )?warnings?(?: and precautions)?|uses?|directions|purposes?)\\b\\s*:?\\s*(?:Risk Summary\\s)?",!1,!1,!1),"")
c0=t.X
a7=A.h([],c0)
a8=new A.a1("")
a9=new A.hY()
b0=new A.i2(a9,new A.i3(a9,a8,A.dn(q)),a8,a7)
r=A.d("(?:^|\\s)\\d{1,2}\\.\\d{1,2}\\s+(?=[A-Z])",!0,!1,!1).a_(0,c1)
p=t.dL
n=A.k(r)
r=A.G(A.ev(r,n.h("+(b,b)(c.E)").a(new A.i0()),n.h("c.E"),p),p)
n=c1.length
r.push(new A.i(n,n))
for(r=A.de(r,0,p),p=J.C(r.a),n=r.b,r=new A.a9(p,n,A.k(r).h("a9<1>")),m=t.z,l=t.ec,b1=0;r.i();b1=b3){k=r.c
k=k>=0?new A.i(n+k,p.gl()):A.a4(A.P())
b2=k.b
b3=b2.b
b4=B.a.p(c1,b1,b2.a)
if(k.a>0){b5=A.h(b4.split(" "),o)
a3=0
for(;;){k=!1
if(a3<b5.length)if(a3<14){k=A.d("^([(\\[]?[A-Z0-9].*|and|or|of|in|with|for|the|to|on|by|from|&|\u2013|-)$",!0,!1,!1)
if(!(a3<b5.length))return A.e(b5,a3)
j=b5[a3]
k=k.b.test(j)}if(!k)break;++a3}b6=a3-1
for(;;){k=b6>0
if(k){j=A.d("^[(\\[]?[A-Z]",!0,!1,!1)
if(!(b6<b5.length))return A.e(b5,b6)
i=b5[b6]
j=!j.b.test(i)}else j=!1
if(!j)break;--b6}j=!1
if(k)if(b6<12){k=new A.aa(b5,0,b6,l)
k.a4(b5,0,b6,q)
k=!k.G(0,new A.i1())}else k=j
else k=j
if(k){k=new A.aa(b5,0,b6,l)
k.a4(b5,0,b6,q)
B.b.n(a7,A.H(["h",A.iH(k.v(0," "))],q,m))
k=new A.aa(b5,b6,b9,l)
k.a4(b5,b6,b9,q)
b4=k.v(0," ")}}for(k=A.de(A.h(b4.split("\x03"),o),0,q),j=J.C(k.a),i=k.b,k=new A.a9(j,i,A.k(k).h("a9<1>"));k.i();){h=k.c
h=h>=0?new A.i(i+h,j.gl()):A.a4(A.P())
b7=h.b
if((h.a&1)===1){h=A.e5(b7)
if(!(h>=0&&h<s.length))return A.e(s,h)
B.b.n(a7,A.H(["table",s[h]],q,m))}else b0.$1(b7)}}c0=A.h([],c0)
for(r=A.de(a7,0,t.P),q=J.C(r.a),p=r.b,r=new A.a9(q,p,A.k(r).h("a9<1>"));r.i();){o=r.c
o=o>=0?new A.i(p+o,q.gl()):A.a4(A.P())
b8=o.b
if(b8.T("h")){o=o.a+1
n=a7.length
if(o<n){if(!(o>=0))return A.e(a7,o)
o=!a7[o].T("h")}else o=!1}else o=!0
if(o)c0.push(b8)}return c0},
fT:function fT(){},
hf:function hf(){},
hE:function hE(a){this.a=a},
hD:function hD(){},
hH:function hH(){},
fO:function fO(){},
fP:function fP(){},
fQ:function fQ(){},
hP:function hP(a){this.a=a},
fS:function fS(){},
hZ:function hZ(){},
hX:function hX(){},
i_:function i_(){},
i8:function i8(){},
hY:function hY(){},
i3:function i3(a,b,c){this.a=a
this.b=b
this.c=c},
i4:function i4(){},
i5:function i5(){},
i6:function i6(a){this.a=a},
i7:function i7(){},
i2:function i2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i0:function i0(){},
i1:function i1(){},
iq(a,b,c){return new A.ew(b,c,a)},
ew:function ew(a,b,c){this.a=a
this.b=b
this.d=c},
hd(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.t,d=A.h([],e),c=A.h([],e)
for(s=b.length,r=0;r<=s;++r)c.push(r)
for(q=a.length,p=c,o=1;o<=q;++o,d=p,p=n){n=A.h([o],e)
for(c=o>1,m=o-1,l=o-2,r=1;r<=s;++r){k=p.length
if(!(r<k))return A.e(p,r)
j=p[r]
i=r-1
if(!(i<n.length))return A.e(n,i)
h=n[i]
if(!(i<k))return A.e(p,i)
k=p[i]
g=a[m]===b[i]?0:1
f=B.b.cS(A.h([j+1,h+1,k+g],e),new A.he())
k=!1
if(c)if(r>1){j=r-2
if(a[m]===b[j]){if(!(l>=0))return A.e(a,l)
if(a[l]===b[i]){if(!(j<d.length))return A.e(d,j)
k=d[j]+1<f}}}if(k){k=r-2
if(!(k>=0&&k<d.length))return A.e(d,k)
f=d[k]+1}B.b.n(n,f)}}return B.b.gb3(p)},
nU(a){var s,r,q,p,o,n,m=A.dn(t.N)
for(s=J.C(a);s.i();)for(r=A.iR(s.gl()),r=new A.aJ(r,r.r,r.e,A.k(r).h("aJ<1>"));r.i();)for(q=B.a.L(r.d,A.d("[^a-z]+",!0,!1,!1)),p=q.length,o=0;o<q.length;q.length===p||(0,A.B)(q),++o){n=q[o]
if(n.length>3)m.n(0,n)}return m},
iM(a){return A.ao(a,A.d("(\\d)(mg|mcg|ml|gm|g|iu)\\b",!0,!1,!1),t.A.a(t.L.a(new A.h1())),null)},
js(a){var s=t.N,r=t.I
r=new A.eB(a,A.a6(s,r),A.a6(s,r),A.h([],t.f7),A.h([],t.t))
r.bZ(a)
return r},
he:function he(){},
h1:function h1(){},
eB:function eB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.f=e},
eF:function eF(){},
eG:function eG(){},
eC:function eC(a){this.a=a},
eD:function eD(a,b,c){this.a=a
this.b=b
this.c=c},
eE:function eE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eH:function eH(){},
eI:function eI(){},
eJ:function eJ(){},
eL:function eL(a,b){this.a=a
this.b=b},
eK:function eK(a,b){this.a=a
this.b=b},
o7(a){var s,r
A.l(a)
s=$.j2()
s=A.m(a,s," ")
r=A.d("\\s+",!0,!1,!1)
return B.a.I(A.m(s,r," "))},
ib(a2){var s=0,r=A.b7(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$ib=A.b8(function(a3,a4){if(a3===1)return A.b4(a4,r)
for(;;)switch(s){case 0:if(0>=a2.length){q=A.e(a2,0)
s=1
break}p=t.N
o=t.z
s=3
return A.aj(A.cW(A.mE("https","en.wikipedia.org","/w/api.php",A.H(["action","query","format","json","formatversion","2","redirects","1","titles",a2[0].toUpperCase()+B.a.W(a2,1),"prop","extracts","explaintext","1","origin","*"],p,o))),$async$ib)
case 3:n=a4
m=n.a
l=n.b
if(m!==200)throw A.f("Wikipedia said "+m)
k=J.bc(B.k.aY(l,null),"query")
k=k==null?null:J.bc(k,"pages")
t.g.a(k)
k=k==null?null:A.el(k,o)
t.h.a(k)
j=k==null
i=A.cR(j?null:k.j(0,"extract"))
if(i==null)i=""
h=A.cR(j?null:k.j(0,"title"))
if(h==null)h=""
g=B.a.I(B.b.gM(B.a.L(i,A.d("\\n=",!0,!1,!1))))
k=A.d("medic|drug|antibiotic|treat|vitamin|supplement|vaccine|hormone|enzyme|relaxant|inhibitor|agonist|antagonist|pharma",!1,!1,!1)
if(!k.b.test(g)){q=null
s=1
break}f=new A.id(i)
e=new A.ic()
k=A.fy(2,A.m(h," ","_"),B.m,!1)
j=e.$1(g)
d=t.K
j=A.h([A.H(["title","In short","blocks",A.ai(j,0,A.b9(3,"count",t.S),A.w(j).c).bP(0)],p,d)],t.J)
for(c=B.dF.ga2(),b=c.$ti,c=new A.aA(c.a(),b.h("aA<1>")),b=b.c;c.i();){a=c.b
if(a==null)a=b.a(a)
a0=a.a
a1=f.$1(a.b)
if(a1!=null)j.push(A.H(["title",a0,"blocks",e.$1(a1)],p,d))}q=A.H(["title",h,"url","https://en.wikipedia.org/wiki/"+k,"sections",j],p,o)
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$ib,r)},
id:function id(a){this.a=a},
ic:function ic(){},
iv(a,b,c,d){return new A.bp(a,b,c,d,A.jN(a))},
kd(a){var s,r,q,p,o=A.a6(t.N,t.ej)
for(s=$.l9(),r=s.length,q=0;q<s.length;s.length===r||(0,A.B)(s),++q){p=s[q]
J.e8(o.bK(a.$1(p.e),new A.fH()),p)}return o},
jN(a){var s=A.h([],t.s)
s=new A.b0(A.cX(a),s,A.a6(t.N,t.q))
s.c_(a)
return s},
mT(a,b,c){var s,r,q,p=b.e,o=A.h([],t.s),n=b.d
if(n.length!==0)o.push(n)
if(!c)o.push("The name or the notification does not say which salt of the mineral it is.")
n=p.gbG()
if(n&&!a.gbG())o.push("The notification is for a kit of separate tablets.")
s=b.a
if(B.a.E(s,"S(+)")){r=a.a
r=!B.a.u(r,"s(+)")&&!B.a.u(r,"s-etodolac")}else r=!1
if(r)o.push("The notification is for S(+)-etodolac, and the name does not say which etodolac this is.")
if(!n){n=p.gR()
n=n.length!==0&&n!==a.gR()&&!B.a.u(s,"(as ")}else n=!1
if(n){if(a.gR().length!==0)return null
B.b.n(o,"The notification is only for this form: "+p.gR()+".")}if(p.gaf()&&!a.gaf()){if(a.gR().length!==0&&a.c.a!==0)return null
B.b.n(o,"The notification is only for a slow-release product.")}q=p.c
if(q.a!==0){n=A.k(q)
if(new A.Z(q,n.h("Z<1>")).G(0,new A.fI(a)))B.b.n(o,"The notification is only for certain strengths, and the name does not give them all.")
else{s=t.S
if(!A.lI(new A.bl(q,n.h("bl<2>")).cG(0,1,new A.fJ(),s),s).G(0,new A.fK(q,a)))return null}}return o.length===0?B.dW:new A.i(B.f,B.b.v(o," "))},
iJ(a){if($.iK.a>2000)$.iK.aV(0)
return $.iK.bK(a,new A.fU(a))},
iR(a){var s,r,q,p,o,n,m=A.d("(?<=\\d),(?=\\d{3}\\b)",!0,!1,!1),l=A.iJ(A.m(a,m,""))
m=A.a6(t.N,t.B)
for(s=l.b,r=s.length,q=l.c,p=0;p<s.length;s.length===r||(0,A.B)(s),++p){o=s[p]
n=q.j(0,o)
if((n==null?null:J.af(n))===1){n=q.j(0,o)
n.toString
n=J.bW(n)}else n=null
m.t(0,o,n)}return m},
iW(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="G.S.R. 82(E)",a5="2011-02-10",a6="nimesulide",a7="prochlorperazine",a8="2018-09-07",a9="pioglitazone",b0="metformin",b1={},b2=B.a.I(b3.b)
if(b2.length===0)return B.bQ
s=b1.a=A.iJ(b2)
r=s.gR().length===0&&b3.d==="capsule"?b1.a=A.iJ(b2+" capsule"):s
q=r.b.length>1
p=A.h([],t.bI)
o=new A.hu(p)
n=new A.hz(b1)
m=new A.hA(b1)
if(q){l=$.l6().j(0,r.gbF())
r=l==null
k=r?$.l7().j(0,b1.a.gbH()):l
k=J.C(k==null?B.bR:k)
j=!r
i=t.N
while(k.i()){h=k.gl()
if(r){g=A.G(b1.a.b,i)
B.b.F(g,h.e.b)
g=!B.b.G(g,new A.hx())}else g=!1
if(g)continue
f=A.mT(b1.a,h,j)
if(f!=null){e=f.a
d=f.b
o.$5(e,h.a,d,h.b,h.c)}}}for(c=0;c<18;++c){r=B.ay[c]
b=r.a
if(m.$1(b))o.$5(B.h,A.o(J.bV(b))+" and its formulations","This medicine is prohibited for human use.",r.b,r.c)}if(n.$1("phenylpropanolamine"))o.$5(B.f,"Phenylpropanolamine and its formulations","Prohibited for human use, but stayed by the Madras High Court in CDSCO's list of November 2021.",a4,a5)
if(n.$1("gatifloxacin")&&!B.b.u(B.bT,b1.a.gR())){a=B.b.u(B.dB,b1.a.gR())
r=a?B.h:B.f
o.$5(r,"Gatifloxacin formulation for systemic use by any route, including oral and injectable",a?"It is prohibited by mouth and by injection.":"It is prohibited by mouth and by injection, not as eye drops. The name does not say which this is.","G.S.R. 218(E)","2011-03-16")}for(c=0;c<3;++c){r=B.cv[c]
a0=r.a
if(n.$1(a0)&&b1.a.gR()==="liquid")o.$5(B.h,a0+" liquid oral preparations","Liquid preparations by mouth are prohibited.",r.b,r.c)}if(m.$1(B.bG))o.$5(B.l,"Dextropropoxyphene","For cancer pain only, and not more than 300 mg a day.","G.S.R. 367(E)","2017-04-13")
if(m.$1(B.bj))if(q)o.$5(B.h,"Analgin with any other drug","A fixed-dose combination of analgin with any other drug is prohibited.","G.S.R. 405(E)","1996-06-03")
else o.$5(B.l,"Analgin","Allowed again in 2014 under conditions that are not recorded here.","G.S.R. 86(E)","2014-02-13")
if(m.$1(B.c0)&&n.$1("melitracen")&&b1.a.b.length===2)o.$5(B.f,"Flupentixol + Melitracen","Prohibited in 2013. Later orders on it are not recorded here.","G.S.R. 377(E)","2013-06-18")
if(n.$1("letrozole"))o.$5(B.f,"Letrozole for induction of ovulation in anovulatory infertility","Prohibited for this use in CDSCO's list of November 2021. Other uses are not affected.","G.S.R. 752(E)","2011-10-12")
if(n.$1("buclizine"))o.$5(B.l,"Buclizine","Not to be used as an appetite stimulant.","S.O. 6161(E)","2018-12-13")
if(n.$1(a6)){o.$5(B.l,"Nimesulide formulations for human use in children","Nimesulide is prohibited in children below 12 years.",a4,a5)
r=b1.a.c.j(0,a6)
a1=r==null?null:A.el(r,t.i)
r=!1
if(b1.a.gbI())if(!b1.a.gaf())r=a1==null||a1>100
if(r){r=a1==null
if(!r){k=b1.a
j=A.d("\\b(immediate)\\b",!0,!1,!1)
a=j.b.test(k.a)||b1.a.gR()==="dispersible"||b1.a.gR()==="liquid"}else a=!1
k=a?B.h:B.f
if(a)r=""
else r=r?" The name does not give the strength.":" The name does not say whether this is slow release."
o.$5(k,"All oral formulations containing Nimesulide above 100 mg in immediate release dosage form","Products by mouth above 100 mg in immediate release form are prohibited."+r,"S.O. 6091(E)","2025-12-29")}}r=!1
if(n.$1("chlorpheniramine"))if(n.$1("phenylephrine"))r=!0
if(r)o.$5(B.l,"All formulations of fixed dose combinations containing Chlorpheniramine Maleate and Phenylephrine Hydrochloride","It shall not be used in children below four years of age.","S.O. 4595(E)","2026-08-18")
a1=new A.hB(b1)
a2=new A.hv(b1,n,null,o)
r=t.s
k=A.h(["paracetamol",a7],r)
j=t.u
a2.$6$adults$fits(k,"Only as paracetamol 500 or 650 mg with prochlorperazine 5 mg, for acute migraine with nausea or vomiting, in adults.","S.O. 4710(E)",a8,!0,a1.$2("paracetamol",A.h([500,650],j))&&a1.$2(a7,A.h([5],j)))
k=A.h(["glimepiride","pioglitazone","metformin"],r)
a2.$5$fits(k,"Only as glimepiride 1 or 2 mg, pioglitazone 15 mg and metformin 500 mg tablets, for type 2 diabetes when diet, exercise and treatment with one or two medicines are not enough.","S.O. 4711(E)",a8,a1.$2("glimepiride",A.h([1,2],j))&&a1.$2(a9,A.h([15],j))&&a1.$2(b0,A.h([500],j)))
k=A.h(["glibenclamide","metformin","pioglitazone"],r)
a2.$5$fits(k,"Only as glibenclamide 5 mg, slow-release metformin 500 mg and pioglitazone 15 mg, for type 2 diabetes when diet, exercise and treatment with one or two medicines are not enough.","S.O. 4712(E)",a8,a1.$2("glibenclamide",A.h([5],j))&&a1.$2(a9,A.h([15],j))&&a1.$2(b0,A.h([500],j))&&b1.a.gaf())
for(c=0;c<2;++c){k=B.aM[c]
a3=k.a
i=A.h(["naproxen",a3],r)
h=a1.$2("naproxen",k.b)&&a1.$2(a3,B.a2)
a2.$6$adults$fits(i,"Only with enteric-coated naproxen, for arthritis in adults at risk of a stomach ulcer from painkillers.",k.c,"2024-08-12",!0,h)}if(b1.a.b.length===2&&a1.$2("amoxicillin",A.h([250],j))&&a1.$2("clavulan",A.h([62.5],j))&&b1.a.gR()!=="liquid")o.$5(B.f,"Amoxicillin 250 mg + Potassium Clavulanate Diluted 62.5 mg","This strength is allowed as a suspension only.","S.O. 4709(E)",a8)
if(q&&b1.a.gbI()&&B.b.G(b1.a.b,$.li().gbA()))o.$5(B.f,"Fixed dose combinations of Corticosteroids with any other drug for internal use","Such combinations are prohibited, apart from inhalers and one combination of deflazacort with tamsulosin.","G.S.R. 255(E)","2021-04-07")
B.b.aE(p,new A.hy())
return p},
aZ:function aZ(a,b){this.a=a
this.b=b},
aw:function aw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bp:function bp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fH:function fH(){},
fE:function fE(){},
fG:function fG(){},
b0:function b0(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.x=_.w=_.r=_.f=_.e=_.d=$},
fm:function fm(a){this.a=a},
fn:function fn(){},
fI:function fI(a){this.a=a},
fJ:function fJ(){},
fK:function fK(a,b){this.a=a
this.b=b},
fL:function fL(a,b){this.a=a
this.b=b},
fU:function fU(a){this.a=a},
hu:function hu(a){this.a=a},
hz:function hz(a){this.a=a},
hA:function hA(a){this.a=a},
hx:function hx(){},
hB:function hB(a){this.a=a},
hv:function hv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hw:function hw(){},
hy:function hy(){},
cX(a){return A.ao(a.toLowerCase(),$.lh(),t.A.a(t.L.a(new A.hr())),null)},
iP(a){var s,r,q=a.toLowerCase(),p=A.d("\\btab",!0,!1,!1),o=p.b.test(q)
p=A.d("\\bcap(s\\b|su|ul|\\b)",!0,!1,!1)
s=p.b.test(q)
p=A.d("vaginal|\\bkit\\b|combikit|inhal|rotacap|cutaneous",!0,!1,!1)
if(!p.b.test(q))p=o&&s
else p=!0
if(p)return"other"
if(o)return"tablet"
if(s)return"capsule"
r=A.d("injection|syrup|suspension|cream|ointment|\\bgel\\b|drop|powder|solution|lotion|respul|spray|sachet|granules|liquid|soap|shampoo|infusion|vaccine|insulin|tonic|strip|lozenge|wash|w/w|w/v|suppositor|pessary|patch|film|foam|emulsion|paste|implant|elixir|lyophilisate|chewing gum|stick|\\boil\\b|\\bring\\b|delivery system|nebuli|bathing",!0,!1,!1)
return r.b.test(q)?"other":"tablet"},
hr:function hr(){},
kl(a,b){return J.ii(a,new A.fR(b))},
lR(a){var s,r,q,p,o,n,m=B.a.L(A.cX(a),A.d("\\s+",!0,!1,!1)),l=A.w(m),k=l.h("y<1>"),j=A.G(new A.y(m,l.h("p(1)").a(new A.ex()),k),k.h("c.E"))
for(m=B.p.ga2(),l=m.$ti,m=new A.aA(m.a(),l.h("aA<1>")),l=l.c;m.i();){k=m.b
if(k==null)k=l.a(k)
s=k.a
r=k.b
for(k=j.length,q=0;q<j.length;j.length===k||(0,A.B)(j),++q){p=j[q]
if(!A.kl(s,p))continue
o=new A.ez()
A.d("\\b("+J.d_(r,new A.ey(),t.N).v(0,"|")+")",!0,!1,!1)
m=A.h([],t.s)
for(l=j.length,q=0;q<j.length;j.length===l||(0,A.B)(j),++q){n=j[q]
if(!o.$1(n))m.push(n)}return new A.dq(p)}}return new A.dq(null)},
fR:function fR(a){this.a=a},
dq:function dq(a){this.b=a},
ex:function ex(){},
ez:function ez(){},
eA:function eA(a){this.a=a},
ey:function ey(){},
iZ(a){var s,r,q,p=" ",o=null,n=" can t sleep ",m="burning urine",l=A.iM(a.toLowerCase()),k=A.d("[\u2019'`]",!0,!1,!1)
l=A.m(l,k,p)
k=A.d("\\ballerg(ic|y|ies) (to|with|from|against)\\b[^.,;?!]*?(?=\\b(but|has|have|having|with|now|needs?|who|and (has|is|needs?))\\b|[.,;?!]|\\s*$)",!0,!1,!1)
s=t.L
r=t.A
q=A.ao(A.ao(A.m(" "+l+" ",k,p),A.d("\\b(bp|blood pressure)\\W+(?:(?:is|was|of|reading|now|today|at|came|come|has|down|up|to|dropped|fell)\\W+)*(\\d{2,3})(?:\\s*(?:/|by|over)\\s*\\d{2,3})?\\b",!0,!1,!1),r.a(s.a(new A.hQ())),o),A.d("\\b(?:blood )?(?:sugar|glucose)\\W+(?:(?:is|was|of|level|reading|now|today|at|came|come|has|down|up|to|dropped|fell)\\W+)*(\\d{2,3})\\b(?!\\.)",!0,!1,!1),r.a(s.a(new A.hR())),o)
k=A.d("\\b((can|could) ?(no)?t|cant|not|unable to|difficulty( in)?|trouble( in)?|hardly|no)( (able|being able) to)?( get(ting)?)?( (any|proper|good))?( fall(ing)?)? (a)?sleep(ing)?\\b",!0,!1,!1)
q=A.m(q,k,n)
l=A.d("\\b(does|do|did|is|am|are|has|have) ?n[o ]?t (sleep(ing)?|slept)\\b",!0,!1,!1)
q=A.m(q,l,n)
l=A.d("\\b(without|denies|denied|no (history|complaints?|signs?) of|no|(does|do|did) ?n[o ]?t have|(has|have|is|had) ?n[o ]?t (had|having|got)|not having|never had)\\b(?! (relief|improvement|better|longer|sleep))[^.,;?!]*?(?=\\b(but|however|although|only|just|with|since|for|has|have|and (has|have|is|with|also|now))\\b|[.,;?!]|\\s*$)",!0,!1,!1)
q=A.m(q,l,p)
l=A.d("[^a-z0-9.]+",!0,!1,!1)
l=A.m(q,l,p)
k=A.d("\\.(?!\\d)",!0,!1,!1)
l=A.m(l,k,p)
k=A.d(" +",!0,!1,!1)
q=A.ao(A.ao(A.ao(A.ao(A.ao(A.m(l,k,p),A.d("\\b((?:blood )?sugar|(?:blood )?glucose|bp|blood pressure|pressure|thyroid|cholesterol|h(?:a?e)?moglobin|iron|uric acid)(?: levels?)?(?: (?:is|was|are|has|been|be|going|goes|gets|getting|became|becomes|becoming|dropped|drops|dropping|falls|falling|fell|stays|remains|running|come|came|coming|gone|went|too|(very|too|so|quite|always|often|still|bit|little|a|really|extremely|suddenly)))* (low|down|less|high|up|raised|elevated|increased)\\b",!0,!1,!1),r.a(s.a(new A.hS())),o),A.d("\\b(?:blood )?(sugar|glucose|pressure|bp) (?:has |is |was |suddenly )*(drop(?:s|ped|ping)?|fall(?:s|ing)?|fell|crash(?:ed|es)?)\\b",!0,!1,!1),r.a(s.a(new A.hT())),o),A.d("\\b(low|high|raised|elevated|increased) (levels? of |level )?(blood )?(sugar|glucose)( levels?)?\\b",!0,!1,!1),r.a(s.a(new A.hU())),o),A.d("\\b(pain|pains|ache|aches|cramps?|swelling|infection|spasms?) (?:in|of|on|at|around|inside|near)(?: (?:the|my|his|her|their|both|one|a|left|right|lower|upper))* (head|stomach|tummy|belly|abdomen|chest|throat|back|neck|knees?|joints?|hips?|legs?|foot|feet|arms?|hands?|fingers?|wrists?|elbows?|ankles?|shoulders?|tooth|teeth|muscles?|ears?|eyes?|skin|urine|lungs?|kidneys?|nerves?|periods?)\\b",!0,!1,!1),r.a(s.a(new A.hV())),o),A.d("\\b(head|stomach|tummy|belly|abdomen|chest|throat|back|neck|knees?|joints?|legs?|tooth|teeth|muscles?|ears?|shoulders?)(?: (?:is|are|was|has|been|(very|too|so|quite|always|often|still|bit|little|a|really|extremely|suddenly)))* (?:hurt(?:s|ing)?|pain(?:s|ing)|ach(?:es|ing))\\b",!0,!1,!1),r.a(s.a(new A.hW())),o)
l=A.d("\\bhead (pains?|aches?)\\b",!0,!1,!1)
l=A.m(q,l,"headache")
k=A.d("\\b(tooth|teeth) (pains?|aches?)\\b",!0,!1,!1)
l=A.m(l,k,"toothache")
k=A.d("\\babdomen (pains?|aches?|cramps?)\\b",!0,!1,!1)
l=A.m(l,k,"abdominal pain")
k=A.d("\\bburn(s|ing)?( sensation)?( \\w+)? (while|when|during|on|in|with)?( \\w+)? ?(passing|pass|passes) (urine|water)\\b",!0,!1,!1)
l=A.m(l,k,m)
k=A.d("\\b(burn(s|ing)?|pain(ful)?)( sensation)? (while|when|during|on|in|with) (urinat(ing|ion|es)|peeing|urine)\\b",!0,!1,!1)
l=A.m(l,k,m)
k=A.d("\\burine (is |was )?burn(s|ing)\\b",!0,!1,!1)
l=A.m(l,k,m)
k=A.d("\\bnose (is |keeps )?(running|runny|blocked|stuffed|stuffy)\\b",!0,!1,!1)
l=A.m(l,k,"runny nose")
k=A.d("\\b(stools?|motions?) (is |are |have been )?(very |too )?loose\\b",!0,!1,!1)
l=A.m(l,k,"loose motion")
k=A.d("\\b(stools?|motions?) (is |are )?(very |too )?hard\\b",!0,!1,!1)
l=A.m(l,k,"hard stool")
k=A.d("\\b(throwing up|throws up|threw up|vomit(s|ed)|puking|pukes)\\b",!0,!1,!1)
l=A.m(l,k,"vomiting")
k=A.d("\\bcough(s|ed)\\b",!0,!1,!1)
l=A.m(l,k,"cough")
k=A.d("\\bhair (is |are |has been )?(falling|thinning)( out)?\\b",!0,!1,!1)
return B.a.I(A.m(l,k,"hair fall"))},
oe(a){var s,r,q,p,o,n=A.h([],t.s)
for(s=a.split(" "),r=s.length,q=0;q<r;++q){p=s[q]
o=!1
if(p.length>2)if(!$.j4().u(0,p)){o=A.d("^[\\d.]+$",!0,!1,!1)
o=!o.b.test(p)}if(o)n.push(p)}return n},
kr(a){var s,r,q,p=A.h([],t.s)
for(s=0;s<5;++s){r=B.az[s]
q=A.d("\\b("+r.a+")\\b",!1,!1,!1)
if(q.b.test(a))p.push(r.b)}return p},
kE(a,b){var s,r,q,p,o=t.s,n=A.h([],o)
for(o=A.es(A.h(a.split(" "),o),t.N),o=A.ix(o,o.r,A.k(o).c),s=o.$ti.c;o.i();){r=o.d
if(r==null)r=s.a(r)
q=r.length
if(q>3&&!$.j4().u(0,r)&&!$.lc().u(0,r)){p=!0
if(!b.u(0,r))if(!(q>4&&b.G(0,new A.ho(r))))q=q>5&&b.G(0,new A.hp(r))
else q=p
else q=p
if(q)n.push(r)}}return n},
hQ:function hQ(){},
hR:function hR(){},
hS:function hS(){},
hT:function hT(){},
hU:function hU(){},
hV:function hV(){},
hW:function hW(){},
ho:function ho(a){this.a=a},
hp:function hp(a){this.a=a},
o2(){var s=new A.hl()
v.G.site={use:A.e2(new A.hg()),read:A.e2(new A.hh()),search:A.e2(new A.hi()),medicine:A.e2(new A.hj(s)),symptom:A.e2(new A.hk(s))}},
oi(a){var s,r,q,p,o,n,m
$.nm=A.js(a)
$.nj=A.jg(a)
$.fF.aV(0)
$.iG.aV(0)
for(s=$.ig().a,s=new A.aJ(s,s.r,s.e,A.k(s).h("aJ<1>")),r=t.s,q=t.dG,p=t.dv;s.i();){o=s.d
n=A.kD(new A.J(A.h(o.split("|"),r),q.a(A.kz()),p))
m=$.fF.j(0,n)
if(m==null){m=A.h([],r)
$.fF.t(0,n,m)
n=m}else n=m
B.b.n(n,o)}},
ns(a){var s,r,q,p,o,n=A.h([],t.E),m=new A.a1(""),l=t.s,k=A.h([],l)
for(s=a.length,r=!1,q=0;q<s;++q){p=a[q]
if(r)if(p!=='"'){m.a+=p
r=!0}else{o=q+1
r=o<s&&a[o]==='"'
if(r){if(!(o<s))return A.e(a,o)
m.a+=a[o]
q=o}}else{r=p==='"'
if(!r)if(p===","||p==="\n"){B.b.n(k,B.a.I(m.m(0)))
m.a=""
if(p==="\n"){B.b.n(n,k)
k=A.h([],l)}}else m.a+=p}}if(m.a.length!==0||k.length!==0){l=A.G(k,t.N)
l.push(B.a.I(m.m(0)))
B.b.n(n,l)}return n},
o4(a){var s,r,q,p,o,n,m=A.ns(B.a.aA(a,"\ufeff",""))
if(m.length===0)return B.e
s=B.b.bD(B.b.gM(m),new A.hq())
if(s<0)return B.e
r=A.dn(t.N)
for(q=A.ai(m,1,null,A.w(m).c),p=q.$ti,q=new A.a2(q,q.gk(0),p.h("a2<z.E>")),p=p.h("z.E");q.i();){o=q.d
if(o==null)o=p.a(o)
n=J.X(o)
if(n.gk(o)>s&&n.j(o,s).length!==0){o=n.j(o,s)
n=A.d("\\s+",!0,!1,!1)
r.n(0,A.m(o,n," "))}}r=A.G(r,r.$ti.c)
return r},
o8(a){var s,r,q,p,o,n,m,l=$.j3().cE(a,40),k=A.d(u.r,!1,!1,!1)
k=!k.b.test(a)&&A.kG(a).b.length!==0
s=A.h([],t.J)
for(r=l.a,q=r.length,p=t.N,o=t.K,n=0;n<r.length;r.length===q||(0,A.B)(r),++n){m=r[n]
s.push(A.H(["name",m.b,"guess",m.a],p,o))}return A.H(["total",l.b,"problem",k,"hits",s],p,t.z)},
e6(a9){var s=0,r=A.b7(t.P),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$e6=A.b8(function(b0,b1){if(b0===1){o.push(b1)
s=p}for(;;)switch(s){case 0:a7=$.kk.j(0,a9)
if(a7!=null){q=a7
s=1
break}s=3
return A.aj(A.e4(a9),$async$e6)
case 3:i=b1
h=new A.bg(Date.now(),0,!1)
n=!0
m=A.h([],t.X)
g=t.N,f=J.cY(t.j.a(i.j(0,"missing")),g),f=A.ai(f,0,A.b9(4,"count",t.S),f.$ti.h("u.E")),e=f.$ti,f=new A.a2(f,f.gk(0),e.h("a2<z.E>")),e=e.h("z.E")
case 4:if(!f.i()){s=5
break}d=f.d
l=d==null?e.a(d):d
p=7
s=10
return A.aj(A.ib(l),$async$e6)
case 10:k=b1
j=null
if(k!=null){j=k
J.e8(m,j)}p=2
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
case 5:f=A.a6(g,t.z)
f.t(0,"name",a9)
f.t(0,"guides",B.d)
f.t(0,"india",B.d)
f.t(0,"indiaParts",B.d)
e=A.h([],t.J)
for(d=A.iW(A.iq(A.iP(a9),"x",a9)),b=d.length,a=t.K,a0=t.s,a1=t.bJ,a2=0;a2<d.length;d.length===b||(0,A.B)(d),++a2){a3=d[a2]
a4=a3.gcZ()
a5=new A.cm(A.h(a3.e.split("-"),a0),a1).v(0,"-")
a6=a3.a
a6=a6===B.h||a6===B.I
e.push(A.H(["text",a4+". "+a3.c+" Notification: "+a3.d+", dated "+a5+". It names: "+a3.b+".","serious",a6],g,a))}f.t(0,"alerts",e)
f.t(0,"read",""+A.ju(h)+"-"+A.jv(h)+"-"+A.jw(h))
f.t(0,"wikipedia",m)
f.F(0,i)
if(n)$.kk.t(0,a9,f)
q=f
s=1
break
case 1:return A.b5(q,r)
case 2:return A.b4(o.at(-1),r)}})
return A.b6($async$e6,r)},
hI(a){var s=0,r=A.b7(t.P),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
var $async$hI=A.b8(function(a0,a1){if(a0===1)return A.b4(a1,r)
for(;;)switch(s){case 0:d=new A.hJ()
c=A.h([a],t.s)
b=A.o9(a)
if(b!=null)c.push(b)
b=c.length
p=0
case 3:if(!(p<c.length)){s=5
break}o=c[p]
n=A.oj(o,$.j3().gbE()),m=n.length,l=0
case 6:if(!(l<n.length)){s=8
break}k=n[l].a
j=k[0]
i=k[1]
h=k[2]
g=k[3]
f=""+i+" "+A.o(j)
e=$.iG.j(0,f)
s=e==null?9:10
break
case 9:s=11
return A.aj(d.$3(j,i,null),$async$hI)
case 11:k=a1
e=k==null?B.D:k
$.iG.t(0,f,e)
case 10:if(e.gK(e)){c=A.lO(t.N,t.z)
c.F(0,e)
c.t(0,"meant",o===a?h:o)
c.t(0,"left",g)
q=c
s=1
break}case 7:n.length===m||(0,A.B)(n),++l
s=6
break
case 8:case 4:c.length===b||(0,A.B)(c),++p
s=3
break
case 5:q=A.H(["total",0,"hits",B.d],t.N,t.z)
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$hI,r)},
nt(a,b,c){var s,r,q,p,o,n,m,l=new A.fW(),k=A.d("\\s+",!0,!1,!1),j=B.a.L(A.m(a,k," "),A.d("(?<=[.;:\u2022])\\s+(?=[A-Z\u2022(])",!0,!1,!1))
k=t.N
s=A.dn(k)
for(r=J.am(b),q=r.gq(b),p=A.w(j),o=p.h("p(1)"),p=p.h("y<1>");q.i();){n=A.el(new A.y(j,o.a(new A.fX(l.$1(q.gl()))),p),k)
if(n!=null)s.n(0,n)
else if(c)return null}if(s.a===0)return null
k=r.b_(b,new A.fY(),k)
k=A.G(k,k.$ti.h("c.E"))
m=l.$1(k)
k=s.$ti
return A.ao(new A.bh(s,k.h("a(1)").a(new A.fZ(m)),k.h("bh<1,a>")).v(0," "),m,t.A.a(t.L.a(new A.h_())),null)},
hl:function hl(){},
hm:function hm(){},
hg:function hg(){},
hh:function hh(){},
hi:function hi(){},
hj:function hj(a){this.a=a},
hk:function hk(a){this.a=a},
hq:function hq(){},
hJ:function hJ(){},
hL:function hL(){},
hM:function hM(){},
hN:function hN(){},
hO:function hO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hK:function hK(){},
fW:function fW(){},
fX:function fX(a){this.a=a},
fY:function fY(){},
fZ:function fZ(a){this.a=a},
h_:function h_(){},
kG(a){var s,r,q,p,o,n,m,l=" "+A.iZ(a)+" ",k=A.h([],t.E),j=A.h([],t.s)
for(s=$.le(),r=s.length,q=0;q<s.length;s.length===r||(0,A.B)(s),++q){p=s[q]
o=p.a
n=o.O(l)
if(n==null)continue
m=n.b
if(0>=m.length)return A.e(m,0)
m=m[0]
m.toString
B.b.n(j,A.m(m,"can t","can\u2019t"))
l=A.m(l,o," ")
B.b.n(k,p.b)}s=A.es(A.oe(l),t.N).cA(B.fQ)
s=A.G(s,A.k(s).c)
return new A.cG(s,k,j)},
oj(a,b){var s,r,q,p,o,n,m,l,k=A.kG(a),j=k.b,i=k.a,h=k.c,g=A.d(u.r,!1,!1,!1)
if(g.b.test(a))return B.z
g=t.N
s=A.es(A.kE(A.iZ(a),b),g)
for(r=i.length,q=0;q<i.length;i.length===r||(0,A.B)(i),++q){p=i[q]
if(p.length>3&&b.G(0,new A.i9(p)))s.n(0,p)}if(j.length===0&&s.a!==0)return B.z
r=t.s
o=A.h([],r)
for(n=i.length,q=0;q<i.length;i.length===n||(0,A.B)(i),++q){p=i[q]
if(!s.u(0,p))o.push(p)}s=A.h([],t.E)
for(n=o.length,q=0;q<o.length;o.length===n||(0,A.B)(o),++q)s.push(A.h([o[q]],r))
if(B.b.G(h,new A.ia())){r=A.d("pregnancy",!1,!1,!1)
r=A.m(a,r,"")}else r=a
m=A.kr(r)
r=B.a.L(B.a.I(a),A.d("\\s+",!0,!1,!1)).length
n=A.h([],t.cu)
if(j.length!==0||o.length!==0){l=A.G(j,t.a)
B.b.F(l,s)
if(r>2){s=A.G(h,g)
B.b.F(s,o)
s=B.b.v(s,", ")}else s=null
n.push(new A.bu([l,!0,s,m]))}if(j.length!==0&&o.length!==0){s=B.b.v(h,", ")
r=A.G(o,g)
B.b.F(r,m)
n.push(new A.bu([j,!0,s,r]))}if(j.length>1){s=B.b.v(h,", ")
g=A.G(o,g)
B.b.F(g,m)
n.push(new A.bu([j,!1,s,g]))}return n},
o9(a){var s,r,q,p,o,n,m,l,k,j,i={}
i.a=!1
s=A.h([],t.s)
for(r=B.a.L(a.toLowerCase(),A.d("[^a-z0-9]+",!0,!1,!1)),q=r.length,p=t.Q,o=t.U,n=t.N,m=0;m<r.length;r.length===q||(0,A.B)(r),++m){l=r[m]
if(l.length<5||B.b.u(B.x,l))s.push(l)
else{k=A.el(new A.y(B.x,p.a(new A.hF(l)),o),n)
j={}
j.a=null
if(k!=null){j.a=k
s.push(new A.hG(i,j).$0())}else s.push(l)}}return i.a?B.b.v(s," "):null},
nP(a){var s=new A.h5(),r=t.L,q=t.A
return s.$3(s.$3(s.$3(s.$3(s.$3(s.$3(s.$3(s.$3(A.ao(s.$3(s.$3(s.$3(A.ao(s.$3(s.$3(s.$3(a,"\\bhay fever","hayfever"),"\\bfever blisters?","coldsore"),"\\bjock itch","jockitch"),A.d("\\b(typhoid|enteric|yellow|rheumatic|dengue|scarlet|paratyphoid|q)[ -]*(\\([^)]*\\))?[ -]*fever",!1,!1,!1),q.a(r.a(new A.h3())),null),"\\bpulmonary (arterial |osterial )?hypertension","pulmonaryhypertension"),"\\b(intra-?)?ocular (hypertension|pressure)|\\bhypertension of the eye","eyehypertension"),"\\b(portal|intracranial) hypertension","otherhypertension"),A.d("(?<!(treatment|management|therapy|control) (of|in) (\\w+ )?)\\b(patients?|adults?|people|individuals|those|children|and older) with (established |known |underlying )?(type[ -]*\\w+ )?(diabetes( mellitus)?|hypertension)",!1,!1,!1),q.a(r.a(new A.h4())),null),"\\b(controlled|deliberate|induced|produc\\w+|induc\\w+)( \\w+)? hypotension","loweredpressure"),"\\bha?emorrhagic cystitis","othercystitis"),"\\b(risk factors?|co-?morbid\\w*( conditions?)?)\\b(e\\.g\\.|i\\.e\\.|[^.])*"," "),"\\bdiabetes insipidus","insipidus"),"\\bhypoglyc[a]?emi(a|c (reactions?|episodes?|coma|attacks?))","lowsugar"),"\\b(?<!anti[- ]?)diabetic(?! mellitus)","withdiabetes"),"\\brespiratory depression","slowbreathing"),"\\b(not (indicated|recommended|approved|intended|to be (used|given|prescribed)|for( use)?)|contra-?indicated|without|excluding|except|other than|gentler on|rarely causes)\\b[^.;]*"," ")},
nZ(a,b){var s,r,q,p,o,n,m=$.l5()
if(m.b.test(a))return!1
a=A.nP(a)
for(m=b.a_(0,a),m=new A.aO(m.a,m.b,m.c),s=t.F;m.i();){r=m.d
q=(r==null?s.a(r):r).b.index
p=B.a.p(a,q>260?q-260:0,q)
o=A.lH($.la().a_(0,p),s)
if(o!=null){q=$.l8()
n=B.a.W(p,o.b.index)
q=!q.b.test(n)}else q=!1
if(q)return!0}return!1},
jg(a){var s=t.N
s=new A.d4(A.a6(s,t.a),A.a6(s,t.y))
s.bY(a)
return s},
i9:function i9(a){this.a=a},
ia:function ia(){},
hF:function hF(a){this.a=a},
hG:function hG(a,b){this.a=a
this.b=b},
h5:function h5(){},
h6:function h6(a){this.a=a},
h3:function h3(){},
h4:function h4(){},
d4:function d4(a,b){this.a=a
this.b=b},
ed:function ed(){},
ee:function ee(a){this.a=a},
kN(a){return v.mangledGlobalNames[a]},
of(a){throw A.U(A.jp(a),new Error())},
bA(){throw A.U(A.jp(""),new Error())},
cW(a){var s=0,r=A.b7(t.g6),q,p,o,n
var $async$cW=A.b8(function(b,c){if(b===1)return A.b4(c,r)
for(;;)switch(s){case 0:s=3
return A.aj(A.kH(A.fB(v.G.fetch(a.m(0),{referrerPolicy:"no-referrer",credentials:"omit"})),t.m).bO(B.w),$async$cW)
case 3:p=c
o=A
n=A.E(p.status)
s=4
return A.aj(A.kH(A.fB(p.text()),t.N).bO(B.w),$async$cW)
case 4:q=new o.i(n,c)
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$cW,r)}},B={}
var w=[A,J,B]
var $={}
A.il.prototype={}
J.A.prototype={
U(a,b){return a===b},
gC(a){return A.ci(a)},
m(a){return"Instance of '"+A.dC(a)+"'"},
gH(a){return A.bw(A.iD(this))}}
J.dh.prototype={
m(a){return String(a)},
gC(a){return a?519018:218159},
gH(a){return A.bw(t.y)},
$iD:1,
$ip:1}
J.c5.prototype={
U(a,b){return null==b},
m(a){return"null"},
gC(a){return 0},
$iD:1,
$iR:1}
J.N.prototype={$iL:1}
J.aY.prototype={
gC(a){return 0},
m(a){return String(a)}}
J.dB.prototype={}
J.bo.prototype={}
J.ap.prototype={
m(a){var s=a[$.kP()]
if(s==null)s=a[$.ie()]
if(s==null)return this.bX(a)
return"JavaScript function for "+J.aS(s)},
$ibj:1}
J.bE.prototype={
gC(a){return 0},
m(a){return String(a)}}
J.bF.prototype={
gC(a){return 0},
m(a){return String(a)}}
J.v.prototype={
ar(a,b){return new A.aF(a,A.w(a).h("@<1>").A(b).h("aF<1,2>"))},
n(a,b){A.w(a).c.a(b)
a.$flags&1&&A.ae(a,29)
a.push(b)},
cU(a,b){a.$flags&1&&A.ae(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.ir(b,null))
return a.splice(b,1)[0]},
b_(a,b,c){var s=A.w(a)
return new A.aG(a,s.A(c).h("c<1>(2)").a(b),s.h("@<1>").A(c).h("aG<1,2>"))},
F(a,b){var s
A.w(a).h("c<1>").a(b)
a.$flags&1&&A.ae(a,"addAll",2)
if(Array.isArray(b)){this.c2(a,b)
return}for(s=J.C(b);s.i();)a.push(s.gl())},
c2(a,b){var s,r
t.o.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.V(a))
for(r=0;r<s;++r)a.push(b[r])},
a6(a,b,c){var s=A.w(a)
return new A.J(a,s.A(c).h("1(2)").a(b),s.h("@<1>").A(c).h("J<1,2>"))},
v(a,b){var s,r=A.dp(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.t(r,s,A.o(a[s]))
return r.join(b)},
ad(a){return this.v(a,"")},
S(a,b){return A.ai(a,b,null,A.w(a).c)},
cS(a,b){var s,r,q
A.w(a).h("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.P())
if(0>=s)return A.e(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.V(a))}return r},
D(a,b){if(!(b>=0&&b<a.length))return A.e(a,b)
return a[b]},
gM(a){if(a.length>0)return a[0]
throw A.f(A.P())},
gb3(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.P())},
gV(a){var s=a.length
if(s===1){if(0>=s)return A.e(a,0)
return a[0]}if(s===0)throw A.f(A.P())
throw A.f(A.df())},
G(a,b){var s,r
A.w(a).h("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.V(a))}return!1},
au(a,b){var s,r
A.w(a).h("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.V(a))}return!0},
aE(a,b){var s,r,q,p,o,n=A.w(a)
n.h("b(1,1)?").a(b)
a.$flags&2&&A.ae(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.n5()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.d7()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.bT(b,2))
if(p>0)this.cm(a,p)},
ag(a){return this.aE(a,null)},
cm(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
u(a,b){var s
for(s=0;s<a.length;++s)if(J.a5(a[s],b))return!0
return!1},
gB(a){return a.length===0},
gK(a){return a.length!==0},
m(a){return A.ik(a,"[","]")},
gq(a){return new J.bd(a,a.length,A.w(a).h("bd<1>"))},
gC(a){return A.ci(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.ae(a,"set length","change the length of")
if(b<0)throw A.f(A.a0(b,0,null,"newLength",null))
if(b>a.length)A.w(a).c.a(null)
a.length=b},
j(a,b){A.E(b)
if(!(b>=0&&b<a.length))throw A.f(A.e3(a,b))
return a[b]},
t(a,b,c){A.w(a).c.a(c)
a.$flags&2&&A.ae(a)
if(!(b>=0&&b<a.length))throw A.f(A.e3(a,b))
a[b]=c},
bD(a,b){var s
A.w(a).h("p(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$in:1,
$ic:1,
$ij:1}
J.dg.prototype={
d2(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dC(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.em.prototype={}
J.bd.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.B(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ix:1}
J.bD.prototype={
Y(a,b){var s
A.kb(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaw(b)
if(this.gaw(a)===s)return 0
if(this.gaw(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaw(a){return a===0?1/a<0:a<0},
cV(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.bJ(""+a+".round()"))},
cW(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
d1(a,b){var s
if(b>20)throw A.f(A.a0(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gaw(a))return"-"+s
return s},
m(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gC(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ae(a,b){return a+b},
ai(a,b){return a-b},
aC(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bq(a,b){return(a|0)===a?a/b|0:this.cs(a,b)},
cs(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.bJ("Result of truncating division is "+A.o(s)+": "+A.o(a)+" ~/ "+b))},
aT(a,b){var s
if(a>0)s=this.bp(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
cq(a,b){if(0>b)throw A.f(A.kt(b))
return this.bp(a,b)},
bp(a,b){return b>31?0:a>>>b},
gH(a){return A.bw(t.r)},
$iag:1,
$ir:1,
$ia7:1}
J.c4.prototype={
gH(a){return A.bw(t.S)},
$iD:1,
$ib:1}
J.di.prototype={
gH(a){return A.bw(t.i)},
$iD:1}
J.aW.prototype={
aq(a,b,c){var s=b.length
if(c>s)throw A.f(A.a0(c,0,s,null,null))
return new A.dZ(b,a,c)},
a_(a,b){return this.aq(a,b,0)},
aA(a,b,c){return A.iX(a,b,c,0)},
L(a,b){var s
if(typeof b=="string")return A.h(a.split(b),t.s)
else{if(b instanceof A.aX){s=b.e
s=!(s==null?b.e=b.c8():s)}else s=!1
if(s)return A.h(a.split(b.b),t.s)
else return this.cb(a,b)}},
a3(a,b,c,d){var s=A.ck(b,c,a.length)
return A.iY(a,b,s,d)},
cb(a,b){var s,r,q,p,o,n,m=A.h([],t.s)
for(s=J.j6(b,a),s=s.gq(s),r=0,q=1;s.i();){p=s.gl()
o=p.gah()
n=p.ga1()
q=n-o
if(q===0&&r===o)continue
B.b.n(m,this.p(a,r,o))
r=n}if(r<a.length||q>0)B.b.n(m,this.W(a,r))
return m},
J(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.a0(c,0,a.length,null,null))
s=c+b.length
if(s>a.length)return!1
return b===a.substring(c,s)},
E(a,b){return this.J(a,b,0)},
p(a,b,c){return a.substring(b,A.ck(b,c,a.length))},
W(a,b){return this.p(a,b,null)},
I(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.e(p,0)
if(p.charCodeAt(0)===133){s=J.lM(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.e(p,r)
q=p.charCodeAt(r)===133?J.lN(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
b6(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.R)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cR(a,b,c){var s=b-a.length
if(s<=0)return a
return this.b6(c,s)+a},
ac(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.a0(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
cK(a,b){return this.ac(a,b,0)},
cO(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.f(A.a0(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
u(a,b){return A.oa(a,b,0)},
Y(a,b){var s
A.l(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
m(a){return a},
gC(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gH(a){return A.bw(t.N)},
gk(a){return a.length},
j(a,b){A.E(b)
if(!(b>=0&&b<a.length))throw A.f(A.e3(a,b))
return a[b]},
$iD:1,
$iag:1,
$idA:1,
$ia:1}
A.aP.prototype={
gq(a){return new A.bX(J.C(this.gX()),A.k(this).h("bX<1,2>"))},
gk(a){return J.af(this.gX())},
gB(a){return J.ij(this.gX())},
gK(a){return J.j8(this.gX())},
S(a,b){var s=A.k(this)
return A.jh(J.eb(this.gX(),b),s.c,s.y[1])},
D(a,b){return A.k(this).y[1].a(J.cZ(this.gX(),b))},
gM(a){return A.k(this).y[1].a(J.bV(this.gX()))},
gV(a){return A.k(this).y[1].a(J.bW(this.gX()))},
u(a,b){return J.e9(this.gX(),b)},
m(a){return J.aS(this.gX())}}
A.bX.prototype={
i(){return this.a.i()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$ix:1}
A.be.prototype={
gX(){return this.a}}
A.cx.prototype={$in:1}
A.cw.prototype={
j(a,b){return this.$ti.y[1].a(J.bc(this.a,A.E(b)))},
t(a,b,c){var s=this.$ti
J.j5(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.ln(this.a,b)},
n(a,b){var s=this.$ti
J.e8(this.a,s.c.a(s.y[1].a(b)))},
$in:1,
$ij:1}
A.aF.prototype={
ar(a,b){return new A.aF(this.a,this.$ti.h("@<1>").A(b).h("aF<1,2>"))},
gX(){return this.a}}
A.dm.prototype={
m(a){return"LateInitializationError: "+this.a}}
A.eP.prototype={}
A.n.prototype={}
A.z.prototype={
gq(a){var s=this
return new A.a2(s,s.gk(s),A.k(s).h("a2<z.E>"))},
gB(a){return this.gk(this)===0},
gM(a){if(this.gk(this)===0)throw A.f(A.P())
return this.D(0,0)},
gV(a){var s=this
if(s.gk(s)===0)throw A.f(A.P())
if(s.gk(s)>1)throw A.f(A.df())
return s.D(0,0)},
u(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.a5(r.D(0,s),b))return!0
if(q!==r.gk(r))throw A.f(A.V(r))}return!1},
G(a,b){var s,r,q=this
A.k(q).h("p(z.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.D(0,r)))return!0
if(s!==q.gk(q))throw A.f(A.V(q))}return!1},
v(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.o(p.D(0,0))
if(o!==p.gk(p))throw A.f(A.V(p))
for(r=s,q=1;q<o;++q){r=r+b+A.o(p.D(0,q))
if(o!==p.gk(p))throw A.f(A.V(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.o(p.D(0,q))
if(o!==p.gk(p))throw A.f(A.V(p))}return r.charCodeAt(0)==0?r:r}},
a6(a,b,c){var s=A.k(this)
return new A.J(this,s.A(c).h("1(z.E)").a(b),s.h("@<z.E>").A(c).h("J<1,2>"))},
S(a,b){return A.ai(this,b,null,A.k(this).h("z.E"))}}
A.aa.prototype={
a4(a,b,c,d){var s,r=this.b
A.aq(r,"start")
s=this.c
if(s!=null){A.aq(s,"end")
if(r>s)throw A.f(A.a0(r,0,s,"start",null))}},
gcc(){var s=J.af(this.a),r=this.c
if(r==null||r>s)return s
return r},
gcr(){var s=J.af(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.af(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
D(a,b){var s=this,r=s.gcr()+b
if(b<0||r>=s.gcc())throw A.f(A.dd(b,s.gk(0),s,null,"index"))
return J.cZ(s.a,r)},
S(a,b){var s,r,q=this
A.aq(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bi(q.$ti.h("bi<1>"))
return A.ai(q.a,s,r,q.$ti.c)},
bN(a,b){var s,r,q,p=this
A.aq(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.ai(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.ai(p.a,r,q,p.$ti.c)}},
d0(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.X(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jl(0,n):J.jk(0,n)}r=A.dp(s,m.D(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.t(r,q,m.D(n,o+q))
if(m.gk(n)<l)throw A.f(A.V(p))}return r},
bP(a){return this.d0(0,!0)}}
A.a2.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s,r=this,q=r.a,p=J.X(q),o=p.gk(q)
if(r.b!==o)throw A.f(A.V(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.D(q,s);++r.c
return!0},
$ix:1}
A.bm.prototype={
gq(a){return new A.c9(J.C(this.a),this.b,A.k(this).h("c9<1,2>"))},
gk(a){return J.af(this.a)},
gB(a){return J.ij(this.a)},
gM(a){return this.b.$1(J.bV(this.a))},
gV(a){return this.b.$1(J.bW(this.a))},
D(a,b){return this.b.$1(J.cZ(this.a,b))}}
A.bh.prototype={$in:1}
A.c9.prototype={
i(){var s=this,r=s.b
if(r.i()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ix:1}
A.J.prototype={
gk(a){return J.af(this.a)},
D(a,b){return this.b.$1(J.cZ(this.a,b))}}
A.y.prototype={
gq(a){return new A.cu(J.C(this.a),this.b,this.$ti.h("cu<1>"))}}
A.cu.prototype={
i(){var s,r
for(s=this.a,r=this.b;s.i();)if(r.$1(s.gl()))return!0
return!1},
gl(){return this.a.gl()},
$ix:1}
A.aG.prototype={
gq(a){return new A.c2(J.C(this.a),this.b,B.t,this.$ti.h("c2<1,2>"))}}
A.c2.prototype={
gl(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
i(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.i();){q.d=null
if(s.i()){q.c=null
p=J.C(r.$1(s.gl()))
q.c=p}else return!1}q.d=q.c.gl()
return!0},
$ix:1}
A.bn.prototype={
gq(a){var s=this.a
return new A.cs(s.gq(s),this.b,A.k(this).h("cs<1>"))}}
A.c_.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$in:1}
A.cs.prototype={
i(){if(--this.b>=0)return this.a.i()
this.b=-1
return!1},
gl(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gl()},
$ix:1}
A.co.prototype={
S(a,b){this.b.ae(0,A.cS(b))
return void 1},
gq(a){var s=this.a
return new A.cp(s.gq(s),this.b,A.k(this).h("cp<1>"))}}
A.ef.prototype={
gk(a){var s=this.a,r=B.c.ai(s.gk(s),this.b)
if(r>=0)return r
return 0},
S(a,b){this.b.ae(0,A.cS(b))
return void 1},
$in:1}
A.cp.prototype={
i(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.i()
this.b=0
return s.i()},
gl(){return this.a.gl()},
$ix:1}
A.bi.prototype={
gq(a){return B.t},
gB(a){return!0},
gk(a){return 0},
gM(a){throw A.f(A.P())},
gV(a){throw A.f(A.P())},
D(a,b){throw A.f(A.a0(b,0,0,"index",null))},
u(a,b){return!1},
G(a,b){this.$ti.h("p(1)").a(b)
return!1},
S(a,b){A.aq(b,"count")
return this}}
A.c0.prototype={
i(){return!1},
gl(){throw A.f(A.P())},
$ix:1}
A.cf.prototype={
gaL(){var s,r
for(s=J.C(this.a);s.i();){r=s.gl()
if(r!=null)return r}return null},
gB(a){return this.gaL()==null},
gK(a){return this.gaL()!=null},
gM(a){var s=this.gaL()
return s==null?A.a4(A.P()):s},
gq(a){return new A.cg(J.C(this.a),this.$ti.h("cg<1>"))}}
A.cg.prototype={
i(){var s,r
this.b=null
for(s=this.a;s.i();){r=s.gl()
if(r!=null){this.b=r
return!0}}return!1},
gl(){var s=this.b
return s==null?A.a4(A.P()):s},
$ix:1}
A.c3.prototype={
gk(a){return J.af(this.a)},
gB(a){return J.ij(this.a)},
gK(a){return J.j8(this.a)},
gM(a){return new A.i(this.b,J.bV(this.a))},
gV(a){return new A.i(this.b,J.bW(this.a))},
D(a,b){return new A.i(b+this.b,J.cZ(this.a,b))},
u(a,b){var s,r,q=null,p=null,o=!1,n=b.a
if(A.fN(n)){A.E(n)
s=b.b
o=n>=this.b
p=s
q=n}if(o){if(typeof q!=="number")return q.ai()
o=J.eb(this.a,q-this.b)
r=o.gq(o)
return r.i()&&J.a5(r.gl(),p)}return!1},
S(a,b){J.eb(this.a,A.cS(b))
b.ae(0,this.b)
return void 1},
gq(a){return new A.a9(J.C(this.a),this.b,A.k(this).h("a9<1>"))}}
A.bZ.prototype={
u(a,b){var s,r,q,p=null,o=null,n=!1,m=b.a
if(A.fN(m)){A.E(m)
s=b.b
n=m>=this.b
o=s
p=m}if(n){if(typeof p!=="number")return p.ai()
r=p-this.b
n=this.a
q=J.X(n)
return r<q.gk(n)&&J.a5(q.D(n,r),o)}return!1},
S(a,b){J.eb(this.a,A.cS(b))
B.c.ae(this.b,b)
return void 1},
$in:1}
A.a9.prototype={
i(){if(++this.c>=0&&this.a.i())return!0
this.c=-2
return!1},
gl(){var s=this.c
return s>=0?new A.i(this.b+s,this.a.gl()):A.a4(A.P())},
$ix:1}
A.K.prototype={
sk(a,b){throw A.f(A.bJ("Cannot change the length of a fixed-length list"))},
n(a,b){A.an(a).h("K.E").a(b)
throw A.f(A.bJ("Cannot add to a fixed-length list"))}}
A.cm.prototype={
gk(a){return J.af(this.a)},
D(a,b){var s=this.a,r=J.X(s)
return r.D(s,r.gk(s)-1-b)}}
A.cQ.prototype={}
A.i.prototype={$r:"+(1,2)",$s:1}
A.cF.prototype={$r:"+guess,name(1,2)",$s:2}
A.bM.prototype={$r:"+hits,total(1,2)",$s:3}
A.t.prototype={$r:"+(1,2,3)",$s:4}
A.cG.prototype={$r:"+other,said,typed(1,2,3)",$s:5}
A.bu.prototype={$r:"+(1,2,3,4)",$s:6}
A.bC.prototype={
gB(a){return this.gk(this)===0},
gK(a){return this.gk(this)!==0},
m(a){return A.ip(this)},
ga2(){return new A.bN(this.cC(),A.k(this).h("bN<a_<1,2>>"))},
cC(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$ga2(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gN(),o=o.gq(o),n=A.k(s),m=n.y[1],n=n.h("a_<1,2>")
case 2:if(!o.i()){r=3
break}l=o.gl()
k=s.j(0,l)
r=4
return a.b=new A.a_(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iO:1}
A.a8.prototype={
gk(a){return this.b.length},
gbh(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
T(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.T(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbh()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gN(){return new A.cz(this.gbh(),this.$ti.h("cz<1>"))}}
A.cz.prototype={
gk(a){return this.a.length},
gB(a){return 0===this.a.length},
gK(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.br(s,s.length,this.$ti.h("br<1>"))}}
A.br.prototype={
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
if(r==null){r=new A.c6(s.$ti.h("c6<1,2>"))
A.kA(s.a,r)
s.$map=r}return r},
T(a){return this.aa().T(a)},
j(a,b){return this.aa().j(0,b)},
P(a,b){this.$ti.h("~(1,2)").a(b)
this.aa().P(0,b)},
gN(){var s=this.aa()
return new A.Z(s,A.k(s).h("Z<1>"))},
gk(a){return this.aa().a}}
A.bY.prototype={
n(a,b){A.k(this).c.a(b)
A.lv()}}
A.aU.prototype={
gk(a){return this.b},
gB(a){return this.b===0},
gK(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.br(s,s.length,r.$ti.h("br<1>"))},
u(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cn.prototype={}
A.eS.prototype={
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
A.ch.prototype={
m(a){return"Null check operator used on a null value"}}
A.dj.prototype={
m(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dJ.prototype={
m(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.eN.prototype={
m(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.c1.prototype={}
A.cI.prototype={
m(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iar:1}
A.aT.prototype={
m(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.kO(r==null?"unknown":r)+"'"},
$ibj:1,
gd6(){return this},
$C:"$1",
$R:1,
$D:null}
A.d5.prototype={$C:"$0",$R:0}
A.d6.prototype={$C:"$2",$R:2}
A.dH.prototype={}
A.dG.prototype={
m(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.kO(s)+"'"}}
A.bB.prototype={
U(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bB))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.iV(this.a)^A.ci(this.$_target))>>>0},
m(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dC(this.a)+"'")}}
A.dD.prototype={
m(a){return"RuntimeError: "+this.a}}
A.av.prototype={
gk(a){return this.a},
gB(a){return this.a===0},
gK(a){return this.a!==0},
gN(){return new A.Z(this,A.k(this).h("Z<1>"))},
ga2(){return new A.aI(this,A.k(this).h("aI<1,2>"))},
T(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.cL(a)},
cL(a){var s=this.d
if(s==null)return!1
return this.av(this.bg(s,a),a)>=0},
F(a,b){A.k(this).h("O<1,2>").a(b).P(0,new A.en(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cM(b)},
cM(a){var s,r,q=this.d
if(q==null)return null
s=this.bg(q,a)
r=this.av(s,a)
if(r<0)return null
return s[r].b},
t(a,b,c){var s,r,q=this,p=A.k(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.b7(s==null?q.b=q.aO():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.b7(r==null?q.c=q.aO():r,b,c)}else q.cN(b,c)},
cN(a,b){var s,r,q,p,o=this,n=A.k(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aO()
r=o.b1(a)
q=s[r]
if(q==null)s[r]=[o.aP(a,b)]
else{p=o.av(q,a)
if(p>=0)q[p].b=b
else q.push(o.aP(a,b))}},
bK(a,b){var s,r,q=this,p=A.k(q)
p.c.a(a)
p.h("2()").a(b)
if(q.T(a)){s=q.j(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.t(0,a,r)
return r},
cT(a,b){var s=this.cl(this.b,b)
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
if(r!==q.r)throw A.f(A.V(q))
s=s.c}},
b7(a,b,c){var s,r=A.k(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aP(b,c)
else s.b=c},
cl(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.ct(s)
delete a[b]
return s.b},
aN(){this.r=this.r+1&1073741823},
aP(a,b){var s=this,r=A.k(s),q=new A.eq(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.aN()
return q},
ct(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.aN()},
b1(a){return J.aC(a)&1073741823},
bg(a,b){return a[this.b1(b)]},
av(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a5(a[r].a,b))return r
return-1},
m(a){return A.ip(this)},
aO(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iio:1}
A.en.prototype={
$2(a,b){var s=this.a,r=A.k(s)
s.t(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.k(this.a).h("~(1,2)")}}
A.eq.prototype={}
A.Z.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aJ(s,s.r,s.e,this.$ti.h("aJ<1>"))},
u(a,b){return this.a.T(b)}}
A.aJ.prototype={
gl(){return this.d},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.V(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ix:1}
A.bl.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gq(a){var s=this.a
return new A.c8(s,s.r,s.e,this.$ti.h("c8<1>"))}}
A.c8.prototype={
gl(){return this.d},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.V(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ix:1}
A.aI.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gq(a){var s=this.a
return new A.bk(s,s.r,s.e,this.$ti.h("bk<1,2>"))}}
A.bk.prototype={
gl(){var s=this.d
s.toString
return s},
i(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.V(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a_(s.a,s.b,r.$ti.h("a_<1,2>"))
r.c=s.c
return!0}},
$ix:1}
A.c6.prototype={
b1(a){return A.nH(a)&1073741823},
av(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a5(a[r].a,b))return r
return-1}}
A.h9.prototype={
$1(a){return this.a(a)},
$S:8}
A.ha.prototype={
$2(a,b){return this.a(a,b)},
$S:24}
A.hb.prototype={
$1(a){return this.a(A.l(a))},
$S:26}
A.ab.prototype={
m(a){return this.bt(!1)},
bt(a){var s,r,q,p,o,n=this.cf(),m=this.an(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.e(m,q)
o=m[q]
l=a?l+A.jy(o):l+A.o(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cf(){var s,r=this.$s
while($.fo.length<=r)B.b.n($.fo,null)
s=$.fo[r]
if(s==null){s=this.c7()
B.b.t($.fo,r,s)}return s},
c7(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.h(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.t(k,q,r[s])}}k=A.lQ(k,!1,t.K)
k.$flags=3
return k}}
A.b1.prototype={
an(){return[this.a,this.b]},
U(a,b){if(b==null)return!1
return b instanceof A.b1&&this.$s===b.$s&&J.a5(this.a,b.a)&&J.a5(this.b,b.b)},
gC(a){return A.eO(this.$s,this.a,this.b,B.i)}}
A.bt.prototype={
an(){return[this.a,this.b,this.c]},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.bt&&s.$s===b.$s&&J.a5(s.a,b.a)&&J.a5(s.b,b.b)&&J.a5(s.c,b.c)},
gC(a){var s=this
return A.eO(s.$s,s.a,s.b,s.c)}}
A.bL.prototype={
an(){return this.a},
U(a,b){if(b==null)return!1
return b instanceof A.bL&&this.$s===b.$s&&A.mr(this.a,b.a)},
gC(a){return A.eO(this.$s,A.lS(this.a),B.i,B.i)}}
A.aX.prototype={
m(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbi(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.jn(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
c8(){var s,r=this.a
if(!B.a.u(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
O(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cA(s)},
cJ(a){A.l(a)
return this.b.test(a)},
aq(a,b,c){var s=b.length
if(c>s)throw A.f(A.a0(c,0,s,null,null))
return new A.dN(this,b,c)},
a_(a,b){return this.aq(0,b,0)},
be(a,b){var s,r=this.gbi()
if(r==null)r=A.b3(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cA(s)},
$idA:1,
$icl:1}
A.cA.prototype={
gah(){return this.b.index},
ga1(){var s=this.b
return s.index+s[0].length},
j(a,b){var s
A.E(b)
s=this.b
if(!(b>=0&&b<s.length))return A.e(s,b)
return s[b]},
gb5(){return this.b.length-1},
$iaD:1,
$iaK:1}
A.dN.prototype={
gq(a){return new A.aO(this.a,this.b,this.c)}}
A.aO.prototype={
gl(){var s=this.d
return s==null?t.F.a(s):s},
i(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.be(l,s)
if(p!=null){m.d=p
o=p.ga1()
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
A.cr.prototype={
ga1(){return this.a+this.c.length},
j(a,b){A.E(b)
if(b!==0)throw A.f(A.ir(b,null))
return this.c},
gb5(){return 0},
$iaD:1,
gah(){return this.a}}
A.dZ.prototype={
gq(a){return new A.e_(this.a,this.b,this.c)},
gM(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.cr(r,s)
throw A.f(A.P())}}
A.e_.prototype={
i(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.cr(s,o)
q.c=r===q.c?r+1:r
return!0},
gl(){var s=this.d
s.toString
return s},
$ix:1}
A.bG.prototype={
gH(a){return B.fS},
$iD:1}
A.cc.prototype={
ci(a,b,c,d){var s=A.a0(b,0,c,d,null)
throw A.f(s)},
ba(a,b,c,d){if(b>>>0!==b||b>c)this.ci(a,b,c,d)}}
A.dr.prototype={
gH(a){return B.fT},
$iD:1}
A.a3.prototype={
gk(a){return a.length},
$iah:1}
A.ca.prototype={
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
t(a,b,c){A.ka(c)
a.$flags&2&&A.ae(a)
A.aQ(b,a,a.length)
a[b]=c},
$in:1,
$ic:1,
$ij:1}
A.cb.prototype={
t(a,b,c){A.E(c)
a.$flags&2&&A.ae(a)
A.aQ(b,a,a.length)
a[b]=c},
bV(a,b,c,d,e){var s,r,q
t.hb.a(d)
a.$flags&2&&A.ae(a,5)
s=a.length
this.ba(a,b,s,"start")
this.ba(a,c,s,"end")
if(b>c)A.a4(A.a0(b,0,c,null,null))
r=c-b
if(e<0)A.a4(A.aE(e,null))
if(16-e<r)A.a4(A.dF("Not enough elements"))
q=e!==0||16!==r?d.subarray(e,e+r):d
a.set(q,b)
return},
$in:1,
$ic:1,
$ij:1}
A.ds.prototype={
gH(a){return B.fU},
$iD:1}
A.dt.prototype={
gH(a){return B.fV},
$iD:1}
A.du.prototype={
gH(a){return B.fW},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1}
A.dv.prototype={
gH(a){return B.fX},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1}
A.dw.prototype={
gH(a){return B.fY},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1}
A.dx.prototype={
gH(a){return B.h_},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1}
A.dy.prototype={
gH(a){return B.h0},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1}
A.cd.prototype={
gH(a){return B.h1},
gk(a){return a.length},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1}
A.ce.prototype={
gH(a){return B.h2},
gk(a){return a.length},
j(a,b){A.E(b)
A.aQ(b,a,a.length)
return a[b]},
$iD:1,
$iiu:1}
A.cB.prototype={}
A.cC.prototype={}
A.cD.prototype={}
A.cE.prototype={}
A.ax.prototype={
h(a){return A.cN(v.typeUniverse,this,a)},
A(a){return A.jU(v.typeUniverse,this,a)}}
A.dT.prototype={}
A.e1.prototype={
m(a){return A.ak(this.a,null)}}
A.dS.prototype={
m(a){return this.a}}
A.cJ.prototype={$iaM:1}
A.f0.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:9}
A.f_.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:28}
A.f1.prototype={
$0(){this.a.$0()},
$S:10}
A.f2.prototype={
$0(){this.a.$0()},
$S:10}
A.fp.prototype={
c0(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.bT(new A.fq(this,b),0),a)
else throw A.f(A.bJ("`setTimeout()` not found."))},
bv(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.bJ("Canceling a timer."))}}
A.fq.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:3}
A.dO.prototype={
aW(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.aG(a)
else{s=r.a
if(q.h("ac<1>").b(a))s.b9(a)
else s.a9(a)}},
aX(a,b){var s
if(b==null)b=A.d2(a)
s=this.a
if(this.b)s.a0(new A.Y(a,b))
else s.ak(new A.Y(a,b))}}
A.fC.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.fD.prototype={
$2(a,b){this.a.$2(1,new A.c1(a,t.l.a(b)))},
$S:36}
A.h0.prototype={
$2(a,b){this.a(A.E(a),b)},
$S:20}
A.aA.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
cn(a,b){var s,r,q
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
o.d=null}q=o.cn(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.jO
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
o.a=A.jO
throw n
return!1}if(0>=p.length)return A.e(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.dF("sync*"))}return!1},
d9(a){var s,r,q=this
if(a instanceof A.bN){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.n(r,q.a)
q.a=s
return 2}else{q.d=J.C(a)
return 2}},
$ix:1}
A.bN.prototype={
gq(a){return new A.aA(this.a(),this.$ti.h("aA<1>"))}}
A.Y.prototype={
m(a){return A.o(this.a)},
$iF:1,
ga8(){return this.b}}
A.ek.prototype={
$2(a,b){var s,r,q=this
A.b3(a)
t.l.a(b)
s=q.a
r=--s.b
if(s.a!=null){s.a=null
s.d=a
s.c=b
if(r===0||q.c)q.d.a0(new A.Y(a,b))}else if(r===0&&!q.c){r=s.d
r.toString
s=s.c
s.toString
q.d.a0(new A.Y(r,s))}},
$S:23}
A.ej.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j=k.d
j.a(a)
o=k.a
s=--o.b
r=o.a
if(r!=null){J.j5(r,k.b,a)
if(J.a5(s,0)){q=A.h([],j.h("v<0>"))
for(o=r,n=o.length,m=0;m<o.length;o.length===n||(0,A.B)(o),++m){p=o[m]
l=p
if(l==null)l=j.a(l)
J.e8(q,l)}k.c.a9(q)}}else if(J.a5(s,0)&&!k.f){q=o.d
q.toString
o=o.c
o.toString
k.c.a0(new A.Y(q,o))}},
$S(){return this.d.h("R(0)")}}
A.eR.prototype={
m(a){var s=this.b.m(0)
return"TimeoutException after "+s+": "+this.a}}
A.dQ.prototype={
aX(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.dF("Future already completed"))
s.ak(A.n4(a,b))},
bw(a){return this.aX(a,null)}}
A.cv.prototype={
aW(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.dF("Future already completed"))
s.aG(r.h("1/").a(a))}}
A.bq.prototype={
cP(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.aR(s,t.al.a(this.d),a.a,t.y,t.K)},
cI(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.c.b(q))p=l.co(l,q,m,a.b,o,n,t.l)
else p=l.aR(l,t.x.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aR(s))){if((r.c&1)!==0)throw A.f(A.aE("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.aE("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Q.prototype={
a7(a,b,c){var s,r,q,p=this.$ti
p.A(c).h("1/(2)").a(a)
s=$.I
if(s===B.j){if(b!=null&&!t.c.b(b)&&!t.x.b(b))throw A.f(A.j9(b,"onError",u.c))}else{r=p.c
a=s.bo(s,c.h("@<0/>").A(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.np(b,s)}q=new A.Q(s,c.h("Q<0>"))
r=b==null?1:3
this.aF(new A.bq(q,r,a,b,p.h("@<1>").A(c).h("bq<1,2>")))
return q},
cY(a,b){return this.a7(a,null,b)},
bs(a,b,c){var s,r=this.$ti
r.A(c).h("1/(2)").a(a)
s=new A.Q($.I,c.h("Q<0>"))
this.aF(new A.bq(s,19,a,b,r.h("@<1>").A(c).h("bq<1,2>")))
return s},
cp(a){this.a=this.a&1|16
this.c=a},
al(a){this.a=a.a&30|this.a&1
this.c=a.c},
aF(a){var s,r=this,q=r.a
if(q<=3){a.a=t.d.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aF(a)
return}r.al(s)}q=r.b
q.ab(q,new A.f5(r,a))}},
bl(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.d.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bl(a)
return}m.al(n)}l.a=m.ap(a)
s=m.b
s.ab(s,new A.f9(l,m))}},
ao(){var s=t.d.a(this.c)
this.c=null
return this.ap(s)},
ap(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
a9(a){var s,r=this
r.$ti.c.a(a)
s=r.ao()
r.a=8
r.c=a
A.bK(r,s)},
c6(a){var s=this.ao()
this.al(a)
A.bK(this,s)},
a0(a){var s=this.ao()
this.cp(a)
A.bK(this,s)},
aG(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("ac<1>").b(a)){this.b9(a)
return}this.c4(a)},
c4(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ab(s,new A.f7(r,a))},
b9(a){A.iw(this.$ti.h("ac<1>").a(a),this,!1)
return},
ak(a){var s
this.a^=2
s=this.b
s.ab(s,new A.f6(this,a))},
bO(a){var s,r=this,q={}
if((r.a&24)!==0){q=new A.Q($.I,r.$ti)
q.aG(r)
return q}s=new A.Q($.I,r.$ti)
q.a=null
q.a=A.m5(a,new A.ff(s,a))
r.a7(new A.fg(q,r,s),new A.fh(q,s),t.b)
return s},
$iac:1}
A.f5.prototype={
$0(){A.bK(this.a,this.b)},
$S:3}
A.f9.prototype={
$0(){A.bK(this.b,this.a.a)},
$S:3}
A.f8.prototype={
$0(){A.iw(this.a.a,this.b,!0)},
$S:3}
A.f7.prototype={
$0(){this.a.a9(this.b)},
$S:3}
A.f6.prototype={
$0(){this.a.a0(this.b)},
$S:3}
A.fc.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.aS(p,t.fO.a(q.d),t.z)}catch(o){s=A.aR(o)
r=A.ba(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.d2(q)
n=k.a
n.c=new A.Y(q,p)
q=n}q.b=!0
return}if(j instanceof A.Q&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Q){m=k.b.a
l=new A.Q(m.b,m.$ti)
j.a7(new A.fd(l,m),new A.fe(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:3}
A.fd.prototype={
$1(a){this.a.c6(this.b)},
$S:9}
A.fe.prototype={
$2(a,b){A.b3(a)
t.l.a(b)
this.a.a0(new A.Y(a,b))},
$S:11}
A.fb.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.aR(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aR(k)
r=A.ba(k)
q=s
p=r
if(p==null)p=A.d2(q)
o=this.a
o.c=new A.Y(q,p)
o.b=!0}},
$S:3}
A.fa.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.cP(s)&&p.a.e!=null){p.c=p.a.cI(s)
p.b=!1}}catch(o){r=A.aR(o)
q=A.ba(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.d2(p)
m=l.b
m.c=new A.Y(p,n)
p=m}p.b=!0}},
$S:3}
A.ff.prototype={
$0(){var s=A.jC()
this.a.a0(new A.Y(new A.eR("Future not completed",this.b),s))},
$S:3}
A.fg.prototype={
$1(a){var s
this.b.$ti.c.a(a)
s=this.a.a
if(s.b!=null){s.bv()
this.c.a9(a)}},
$S(){return this.b.$ti.h("R(1)")}}
A.fh.prototype={
$2(a,b){var s
A.b3(a)
t.l.a(b)
s=this.a.a
if(s.b!=null){s.bv()
this.b.a0(new A.Y(a,b))}},
$S:11}
A.dP.prototype={}
A.dY.prototype={}
A.eX.prototype={
cX(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.aS(o,a,t.H)
return q}catch(p){s=A.aR(p)
r=A.ba(p)
o.aM(o,s,r)}},
bu(a,b){return new A.eZ(this,this.bn(this,b.h("0()").a(a),b),b)},
cv(a){return new A.eY(this,this.bn(this,t.M.a(a),t.H))},
j(a,b){var s
while(!1){s=null.gdd(null).j(0,b)
return s}return null},
aM(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.nq(b,c)
return}r=s.gb4()
q=r.gd8()
p=$.I
try{$.I=q
s.cH(r,r.gaQ(),a,b,c)
$.I=p}catch(m){o=A.aR(m)
n=A.ba(m)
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
return r}finally{$.I=s}q=null.gb4()
return null.da(q,q.gaQ(),a,b)},
aR(a,b,c,d,e){var s,r,q
d.h("@<0>").A(e).h("1(2)").a(b)
e.a(c)
r=$.I
if(r===a)return b.$1(c)
s=r
$.I=a
try{r=b.$1(c)
return r}finally{$.I=s}q=null.gb4()
return null.cH(q,q.gaQ(),a,b,c)},
co(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").A(f).A(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.I
if(r===a)return b.$2(c,d)
s=r
$.I=a
try{r=b.$2(c,d)
return r}finally{$.I=s}q=null.gb4()
return null.dc(q,q.gaQ(),a,b,c,d)},
bn(a,b,c){c.h("0()").a(b)
return b},
bo(a,b,c,d){c.h("@<0>").A(d).h("1(2)").a(b)
return b},
bm(a,b,c,d,e){c.h("@<0>").A(d).A(e).h("1(2,3)").a(b)
return b},
ce(a,b,c){return null},
ab(a,b){A.nr(a,t.M.a(b))
return},
bd(a,b,c){t.M.a(c)
return A.jD(b,B.j!==a?a.bu(c,t.H):c)}}
A.eZ.prototype={
$0(){var s=this.a
return s.aS(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.eY.prototype={
$0(){return this.a.cX(this.b)},
$S:3}
A.fV.prototype={
$0(){A.ly(this.a,this.b)},
$S:3}
A.ay.prototype={
cj(){return new A.ay(A.k(this).h("ay<1>"))},
gq(a){var s=this,r=new A.az(s,s.r,A.k(s).h("az<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gB(a){return this.a===0},
gK(a){return this.a!==0},
u(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.e.a(r[b])!=null}else return this.ca(b)},
ca(a){var s=this.d
if(s==null)return!1
return this.bf(s[this.bc(a)],a)>=0},
gM(a){var s=this.e
if(s==null)throw A.f(A.dF("No elements"))
return A.k(this).c.a(s.a)},
n(a,b){var s,r,q=this
A.k(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bb(s==null?q.b=A.iy():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bb(r==null?q.c=A.iy():r,b)}else return q.c1(b)},
c1(a){var s,r,q,p=this
A.k(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.iy()
r=p.bc(a)
q=s[r]
if(q==null)s[r]=[p.aI(a)]
else{if(p.bf(q,a)>=0)return!1
q.push(p.aI(a))}return!0},
bb(a,b){A.k(this).c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aI(b)
return!0},
c5(){this.r=this.r+1&1073741823},
aI(a){var s,r=this,q=new A.dW(A.k(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.c5()
return q},
bc(a){return J.aC(a)&1073741823},
bf(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a5(a[r].a,b))return r
return-1},
$ijq:1}
A.dW.prototype={}
A.az.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
i(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.V(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$ix:1}
A.u.prototype={
gq(a){return new A.a2(a,this.gk(a),A.an(a).h("a2<u.E>"))},
D(a,b){return this.j(a,b)},
gB(a){return this.gk(a)===0},
gK(a){return!this.gB(a)},
gM(a){if(this.gk(a)===0)throw A.f(A.P())
return this.j(a,0)},
gV(a){if(this.gk(a)===0)throw A.f(A.P())
if(this.gk(a)>1)throw A.f(A.df())
return this.j(a,0)},
u(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.a5(this.j(a,s),b))return!0
if(r!==this.gk(a))throw A.f(A.V(a))}return!1},
G(a,b){var s,r
A.an(a).h("p(u.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.j(a,r)))return!0
if(s!==this.gk(a))throw A.f(A.V(a))}return!1},
v(a,b){var s
if(this.gk(a)===0)return""
s=A.it("",a,b)
return s.charCodeAt(0)==0?s:s},
ad(a){return this.v(a,"")},
a6(a,b,c){var s=A.an(a)
return new A.J(a,s.A(c).h("1(u.E)").a(b),s.h("@<u.E>").A(c).h("J<1,2>"))},
b_(a,b,c){var s=A.an(a)
return new A.aG(a,s.A(c).h("c<1>(u.E)").a(b),s.h("@<u.E>").A(c).h("aG<1,2>"))},
S(a,b){return A.ai(a,b,null,A.an(a).h("u.E"))},
n(a,b){var s
A.an(a).h("u.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.t(a,s,b)},
ar(a,b){return new A.aF(a,A.an(a).h("@<u.E>").A(b).h("aF<1,2>"))},
cD(a,b,c,d){var s,r,q=A.an(a)
q.h("u.E?").a(d)
s=d==null?q.h("u.E").a(d):d
A.ck(b,c,this.gk(a))
for(r=b;r<c;++r)this.t(a,r,s)},
m(a){return A.ik(a,"[","]")}}
A.M.prototype={
P(a,b){var s,r,q,p=A.k(this)
p.h("~(M.K,M.V)").a(b)
for(s=this.gN(),s=s.gq(s),p=p.h("M.V");s.i();){r=s.gl()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
ga2(){return this.gN().a6(0,new A.et(this),A.k(this).h("a_<M.K,M.V>"))},
T(a){return this.gN().u(0,a)},
gk(a){var s=this.gN()
return s.gk(s)},
gB(a){var s=this.gN()
return s.gB(s)},
gK(a){var s=this.gN()
return!s.gB(s)},
m(a){return A.ip(this)},
$iO:1}
A.et.prototype={
$1(a){var s=this.a,r=A.k(s)
r.h("M.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("M.V").a(s)
return new A.a_(a,s,r.h("a_<M.K,M.V>"))},
$S(){return A.k(this.a).h("a_<M.K,M.V>(M.K)")}}
A.eu.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.o(a)
r.a=(r.a+=s)+": "
s=A.o(b)
r.a+=s},
$S:12}
A.b_.prototype={
gB(a){return this.gk(this)===0},
gK(a){return this.gk(this)!==0},
F(a,b){var s
for(s=J.C(A.k(this).h("c<1>").a(b));s.i();)this.n(0,s.gl())},
gV(a){var s,r=this
if(r.gk(r)>1)throw A.f(A.df())
s=r.gq(r)
if(!s.i())throw A.f(A.P())
return s.gl()},
m(a){return A.ik(this,"{","}")},
G(a,b){var s
A.k(this).h("p(1)").a(b)
for(s=this.gq(this);s.i();)if(b.$1(s.gl()))return!0
return!1},
S(a,b){return A.jB(this,b,A.k(this).c)},
gM(a){var s=this.gq(this)
if(!s.i())throw A.f(A.P())
return s.gl()},
D(a,b){var s,r
A.aq(b,"index")
s=this.gq(this)
for(r=b;s.i();){if(r===0)return s.gl();--r}throw A.f(A.dd(b,b-r,this,null,"index"))},
$in:1,
$ic:1,
$idE:1}
A.cH.prototype={
cA(a){var s,r,q,p=this,o=p.cj()
for(s=A.ix(p,p.r,A.k(p).c),r=s.$ti.c;s.i();){q=s.d
if(q==null)q=r.a(q)
if(!a.u(0,q))o.n(0,q)}return o}}
A.dU.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.ck(b):s}},
gk(a){return this.b==null?this.c.a:this.am().length},
gB(a){return this.gk(0)===0},
gK(a){return this.gk(0)>0},
gN(){if(this.b==null){var s=this.c
return new A.Z(s,A.k(s).h("Z<1>"))}return new A.dV(this)},
T(a){if(this.b==null)return this.c.T(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
P(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.P(0,b)
s=o.am()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.fM(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.f(A.V(o))}},
am(){var s=t.g.a(this.c)
if(s==null)s=this.c=A.h(Object.keys(this.a),t.s)
return s},
ck(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.fM(this.a[a])
return this.b[a]=s}}
A.dV.prototype={
gk(a){return this.a.gk(0)},
D(a,b){var s=this.a
if(s.b==null)s=s.gN().D(0,b)
else{s=s.am()
if(!(b>=0&&b<s.length))return A.e(s,b)
s=s[b]}return s},
gq(a){var s=this.a
if(s.b==null){s=s.gN()
s=s.gq(s)}else{s=s.am()
s=new J.bd(s,s.length,A.w(s).h("bd<1>"))}return s},
u(a,b){return this.a.T(b)}}
A.d3.prototype={
cQ(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",a1="Invalid base64 encoding length ",a2=a3.length
a5=A.ck(a4,a5,a2)
s=$.l_()
for(r=s.length,q=a4,p=q,o=null,n=-1,m=-1,l=0;q<a5;q=k){k=q+1
if(!(q<a2))return A.e(a3,q)
j=a3.charCodeAt(q)
if(j===37){i=k+2
if(i<=a5){if(!(k<a2))return A.e(a3,k)
h=A.h8(a3.charCodeAt(k))
g=k+1
if(!(g<a2))return A.e(a3,g)
f=A.h8(a3.charCodeAt(g))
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
if(j===61)continue}j=e}if(d!==-2){if(o==null){o=new A.a1("")
g=o}else g=o
g.a+=B.a.p(a3,p,q)
c=A.S(j)
g.a+=c
p=k
continue}}throw A.f(A.W("Invalid base64 data",a3,q))}if(o!=null){a2=B.a.p(a3,p,a5)
a2=o.a+=a2
r=a2.length
if(n>=0)A.jb(a3,m,a5,n,l,r)
else{b=B.c.aC(r-1,4)+1
if(b===1)throw A.f(A.W(a1,a3,a5))
while(b<4){a2+="="
o.a=a2;++b}}a2=o.a
return B.a.a3(a3,a4,a5,a2.charCodeAt(0)==0?a2:a2)}a=a5-a4
if(n>=0)A.jb(a3,m,a5,n,l,a)
else{b=B.c.aC(a,4)
if(b===1)throw A.f(A.W(a1,a3,a5))
if(b>1)a3=B.a.a3(a3,a5,a5,b===2?"==":"=")}return a3}}
A.ec.prototype={}
A.bf.prototype={}
A.d8.prototype={}
A.da.prototype={}
A.c7.prototype={
m(a){var s=A.db(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.dl.prototype={
m(a){return"Cyclic error in JSON stringify"}}
A.dk.prototype={
aY(a,b){var s=A.nn(a,this.gcz().a)
return s},
aZ(a,b){var s=A.mi(a,this.gcB().b,null)
return s},
gcB(){return B.Y},
gcz(){return B.X}}
A.ep.prototype={}
A.eo.prototype={}
A.fk.prototype={
bT(a){var s,r,q,p,o,n,m=a.length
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
aH(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.f(new A.dl(a,null))}B.b.n(s,a)},
aB(a){var s,r,q,p,o=this
if(o.bS(a))return
o.aH(a)
try{s=o.b.$1(a)
if(!o.bS(s)){q=A.jo(a,null,o.gbk())
throw A.f(q)}q=o.a
if(0>=q.length)return A.e(q,-1)
q.pop()}catch(p){r=A.aR(p)
q=A.jo(a,r,o.gbk())
throw A.f(q)}},
bS(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.n.m(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bT(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aH(a)
q.d4(a)
s=q.a
if(0>=s.length)return A.e(s,-1)
s.pop()
return!0}else if(t.eO.b(a)){q.aH(a)
r=q.d5(a)
s=q.a
if(0>=s.length)return A.e(s,-1)
s.pop()
return r}else return!1},
d4(a){var s,r,q=this.c
q.a+="["
s=J.X(a)
if(s.gK(a)){this.aB(s.j(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.aB(s.j(a,r))}}q.a+="]"},
d5(a){var s,r,q,p,o,n,m=this,l={}
if(a.gB(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.dp(s,null,!1,t.W)
q=l.a=0
l.b=!0
a.P(0,new A.fl(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bT(A.l(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.e(r,n)
m.aB(r[n])}p.a+="}"
return!0}}
A.fl.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.t(s,r.a++,a)
B.b.t(s,r.a++,b)},
$S:12}
A.fj.prototype={
gbk(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.dM.prototype={}
A.eW.prototype={
cw(a){var s,r,q,p,o=a.length,n=A.ck(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.fz(r)
if(q.cg(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.e(a,p)
q.aU()}return new Uint8Array(r.subarray(0,A.mS(0,q.b,s)))}}
A.fz.prototype={
aU(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.ae(q)
s=q.length
if(!(p<s))return A.e(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.e(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.e(q,p)
q[p]=189},
cu(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.ae(r)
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
cg(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.e(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.e(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.ae(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.e(a,m)
if(k.cu(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.aU()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.ae(s)
if(!(m<q))return A.e(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.ae(s)
if(!(m<q))return A.e(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.e(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.e(s,m)
s[m]=n&63|128}}}return o}}
A.fx.prototype={
$2(a,b){var s,r
A.l(a)
if(typeof b=="string")this.a.set(a,b)
else if(b==null)this.a.set(a,"")
else for(s=J.C(t.R.a(b)),r=this.a;s.i();){b=s.gl()
if(typeof b=="string")r.append(a,b)
else if(b==null)r.append(a,"")
else A.cR(b)}},
$S:13}
A.bg.prototype={
U(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.bg)if(this.a===b.a)s=this.b===b.b
return s},
gC(a){return A.eO(this.a,this.b,B.i,B.i)},
Y(a,b){var s
t.dy.a(b)
s=B.c.Y(this.a,b.a)
if(s!==0)return s
return B.c.Y(this.b,b.b)},
m(a){var s=this,r=A.lw(A.jw(s)),q=A.d9(A.jv(s)),p=A.d9(A.ju(s)),o=A.d9(A.lU(s)),n=A.d9(A.lW(s)),m=A.d9(A.lX(s)),l=A.jj(A.lV(s)),k=s.b,j=k===0?"":A.jj(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$iag:1}
A.aV.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.aV&&this.a===b.a},
gC(a){return B.c.gC(this.a)},
Y(a,b){return B.c.Y(this.a,t.fu.a(b).a)},
m(a){var s,r,q,p=this.a,o=p%36e8,n=B.c.bq(o,6e7)
o%=6e7
s=n<10?"0":""
r=B.c.bq(o,1e6)
q=r<10?"0":""
return""+(p/36e8|0)+":"+s+n+":"+q+r+"."+B.a.cR(B.c.m(o%1e6),6,"0")},
$iag:1}
A.f3.prototype={
m(a){return this.cd()}}
A.F.prototype={
ga8(){return A.lT(this)}}
A.d0.prototype={
m(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.db(s)
return"Assertion failed"}}
A.aM.prototype={}
A.at.prototype={
gaK(){return"Invalid argument"+(!this.a?"(s)":"")},
gaJ(){return""},
m(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.o(p),n=s.gaK()+q+o
if(!s.a)return n
return n+s.gaJ()+": "+A.db(s.gb2())},
gb2(){return this.b}}
A.cj.prototype={
gb2(){return A.kc(this.b)},
gaK(){return"RangeError"},
gaJ(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.o(q):""
else if(q==null)s=": Not greater than or equal to "+A.o(r)
else if(q>r)s=": Not in inclusive range "+A.o(r)+".."+A.o(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.o(r)
return s}}
A.dc.prototype={
gb2(){return A.E(this.b)},
gaK(){return"RangeError"},
gaJ(){if(A.E(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.ct.prototype={
m(a){return"Unsupported operation: "+this.a}}
A.dI.prototype={
m(a){return"UnimplementedError: "+this.a}}
A.bI.prototype={
m(a){return"Bad state: "+this.a}}
A.d7.prototype={
m(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.db(s)+"."}}
A.dz.prototype={
m(a){return"Out of Memory"},
ga8(){return null},
$iF:1}
A.cq.prototype={
m(a){return"Stack Overflow"},
ga8(){return null},
$iF:1}
A.f4.prototype={
m(a){return"Exception: "+this.a}}
A.aH.prototype={
m(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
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
k=""}return g+l+B.a.p(e,i,j)+k+"\n"+B.a.b6(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.o(f)+")"):g}}
A.c.prototype={
ar(a,b){return A.jh(this,A.k(this).h("c.E"),b)},
a6(a,b,c){var s=A.k(this)
return A.ev(this,s.A(c).h("1(c.E)").a(b),s.h("c.E"),c)},
d3(a,b){var s=A.k(this)
return new A.y(this,s.h("p(c.E)").a(b),s.h("y<c.E>"))},
b_(a,b,c){var s=A.k(this)
return new A.aG(this,s.A(c).h("c<1>(c.E)").a(b),s.h("@<c.E>").A(c).h("aG<1,2>"))},
u(a,b){var s
for(s=this.gq(this);s.i();)if(J.a5(s.gl(),b))return!0
return!1},
cG(a,b,c,d){var s,r
d.a(b)
A.k(this).A(d).h("1(1,c.E)").a(c)
for(s=this.gq(this),r=b;s.i();)r=c.$2(r,s.gl())
return r},
au(a,b){var s
A.k(this).h("p(c.E)").a(b)
for(s=this.gq(this);s.i();)if(!b.$1(s.gl()))return!1
return!0},
v(a,b){var s,r,q=this.gq(this)
if(!q.i())return""
s=J.aS(q.gl())
if(!q.i())return s
if(b.length===0){r=s
do r+=J.aS(q.gl())
while(q.i())}else{r=s
do r=r+b+J.aS(q.gl())
while(q.i())}return r.charCodeAt(0)==0?r:r},
ad(a){return this.v(0,"")},
G(a,b){var s
A.k(this).h("p(c.E)").a(b)
for(s=this.gq(this);s.i();)if(b.$1(s.gl()))return!0
return!1},
gk(a){var s,r=this.gq(this)
for(s=0;r.i();)++s
return s},
gB(a){return!this.gq(this).i()},
gK(a){return!this.gB(this)},
S(a,b){return A.jB(this,b,A.k(this).h("c.E"))},
gM(a){var s=this.gq(this)
if(!s.i())throw A.f(A.P())
return s.gl()},
gV(a){var s,r=this.gq(this)
if(!r.i())throw A.f(A.P())
s=r.gl()
if(r.i())throw A.f(A.df())
return s},
D(a,b){var s,r
A.aq(b,"index")
s=this.gq(this)
for(r=b;s.i();){if(r===0)return s.gl();--r}throw A.f(A.dd(b,b-r,this,null,"index"))},
m(a){return A.lJ(this,"(",")")}}
A.cy.prototype={
D(a,b){var s=this.a
if(0>b||b>=s)A.a4(A.dd(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.a_.prototype={
m(a){return"MapEntry("+A.o(this.a)+": "+A.o(this.b)+")"}}
A.R.prototype={
gC(a){return A.q.prototype.gC.call(this,0)},
m(a){return"null"}}
A.q.prototype={$iq:1,
U(a,b){return this===b},
gC(a){return A.ci(this)},
m(a){return"Instance of '"+A.dC(this)+"'"},
gH(a){return A.nR(this)},
toString(){return this.m(this)}}
A.e0.prototype={
m(a){return""},
$iar:1}
A.a1.prototype={
gk(a){return this.a.length},
m(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$im1:1}
A.eV.prototype={
$2(a,b){throw A.f(A.W("Illegal IPv6 address, "+a,this.a,b))},
$S:30}
A.cO.prototype={
gbr(){var s,r,q,p,o=this,n=o.w
if(n===$){s=o.a
r=s.length!==0?s+":":""
q=o.c
p=q==null
if(!p||s==="file"){s=r+"//"
r=o.b
if(r.length!==0)s=s+r+"@"
if(!p)s+=q
r=o.d
if(r!=null)s=s+":"+A.o(r)}else s=r
s+=o.e
r=o.f
if(r!=null)s=s+"?"+r
r=o.r
if(r!=null)s=s+"#"+r
n=o.w=s.charCodeAt(0)==0?s:s}return n},
gC(a){var s,r=this,q=r.y
if(q===$){s=B.a.gC(r.gbr())
r.y!==$&&A.bA()
r.y=s
q=s}return q},
gbR(){return this.b},
gb0(){var s=this.c
if(s==null)return""
if(B.a.E(s,"[")&&!B.a.J(s,"v",1))return B.a.p(s,1,s.length-1)
return s},
gaz(){var s=this.d
return s==null?A.jV(this.a):s},
gbL(){var s=this.f
return s==null?"":s},
gbx(){var s=this.r
return s==null?"":s},
bM(a){var s,r,q,p,o,n,m,l,k,j=this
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
k=A.fu(null,0,0,a)
return A.fs(s,q,o,p,l,k,j.r)},
gby(){return this.c!=null},
gbC(){return this.f!=null},
gbz(){return this.r!=null},
m(a){return this.gbr()},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(p===b)return!0
s=!1
if(t.dD.b(b))if(p.a===b.gaD())if(p.c!=null===b.gby())if(p.b===b.gbR())if(p.gb0()===b.gb0())if(p.gaz()===b.gaz())if(p.e===b.gbJ()){r=p.f
q=r==null
if(!q===b.gbC()){if(q)r=""
if(r===b.gbL()){r=p.r
q=r==null
if(!q===b.gbz()){s=q?"":r
s=s===b.gbx()}}}}return s},
$idK:1,
gaD(){return this.a},
gbJ(){return this.e}}
A.ft.prototype={
$1(a){return A.fy(64,A.l(a),B.m,!1)},
$S:1}
A.fw.prototype={
$2(a,b){var s=this.b,r=this.a
s.a+=r.a
r.a="&"
r=A.fy(1,a,B.m,!0)
r=s.a+=r
if(b!=null&&b.length!==0){s.a=r+"="
r=A.fy(1,b,B.m,!0)
s.a+=r}},
$S:48}
A.fv.prototype={
$2(a,b){var s,r
A.l(a)
if(b==null||typeof b=="string")this.a.$2(a,A.cR(b))
else for(s=J.C(t.R.a(b)),r=this.a;s.i();)r.$2(a,A.l(s.gl()))},
$S:13}
A.eU.prototype={
gbQ(){var s,r,q,p,o=this,n=null,m=o.c
if(m==null){m=o.b
if(0>=m.length)return A.e(m,0)
s=o.a
m=m[0]+1
r=B.a.ac(s,"?",m)
q=s.length
if(r>=0){p=A.cP(s,r+1,q,256,!1,!1)
q=r}else p=n
m=o.c=new A.dR("data","",n,n,A.cP(s,m,q,128,!1,!1),p,n)}return m},
m(a){var s,r=this.b
if(0>=r.length)return A.e(r,0)
s=this.a
return r[0]===-1?"data:"+s:s}}
A.dX.prototype={
gby(){return this.c>0},
gbB(){return this.c>0&&this.d+1<this.e},
gbC(){return this.f<this.r},
gbz(){return this.r<this.a.length},
gaD(){var s=this.w
return s==null?this.w=this.c9():s},
c9(){var s,r=this,q=r.b
if(q<=0)return""
s=q===4
if(s&&B.a.E(r.a,"http"))return"http"
if(q===5&&B.a.E(r.a,"https"))return"https"
if(s&&B.a.E(r.a,"file"))return"file"
if(q===7&&B.a.E(r.a,"package"))return"package"
return B.a.p(r.a,0,q)},
gbR(){var s=this.c,r=this.b+3
return s>r?B.a.p(this.a,r,s-1):""},
gb0(){var s=this.c
return s>0?B.a.p(this.a,s,this.d):""},
gaz(){var s,r=this
if(r.gbB())return A.e5(B.a.p(r.a,r.d+1,r.e))
s=r.b
if(s===4&&B.a.E(r.a,"http"))return 80
if(s===5&&B.a.E(r.a,"https"))return 443
return 0},
gbJ(){return B.a.p(this.a,this.e,this.f)},
gbL(){var s=this.f,r=this.r
return s<r?B.a.p(this.a,s+1,r):""},
gbx(){var s=this.r,r=this.a
return s<r.length?B.a.W(r,s+1):""},
bM(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null
t.h.a(a)
s=i.gaD()
r=s==="file"
q=i.c
p=q>0?B.a.p(i.a,i.b+3,q):""
o=i.gbB()?i.gaz():h
q=i.c
if(q>0)n=B.a.p(i.a,q,i.d)
else n=p.length!==0||o!=null||r?"":h
q=i.a
m=B.a.p(q,i.e,i.f)
if(!r)l=n!=null&&m.length!==0
else l=!0
if(l&&!B.a.E(m,"/"))m="/"+m
k=A.fu(h,0,0,a)
l=i.r
j=l<q.length?B.a.W(q,l+1):h
return A.fs(s,p,n,o,m,k,j)},
gC(a){var s=this.x
return s==null?this.x=B.a.gC(this.a):s},
U(a,b){if(b==null)return!1
if(this===b)return!0
return t.dD.b(b)&&this.a===b.m(0)},
m(a){return this.a},
$idK:1}
A.dR.prototype={}
A.eM.prototype={
m(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ei.prototype={
$2(a,b){var s=t.V
this.a.a7(new A.eg(s.a(a)),new A.eh(s.a(b)),t.W)},
$S:57}
A.eg.prototype={
$1(a){var s=this.a
s.call(s,a)
return a},
$S:19}
A.eh.prototype={
$2(a,b){var s=A.mU(A.b3(a),t.l.a(b)),r=this.a
r.call(r,s)
return s},
$S:21}
A.hs.prototype={
$1(a){return this.a.aW(this.b.h("0/?").a(a))},
$S:7}
A.ht.prototype={
$1(a){if(a==null)return this.a.bw(new A.eM(a===undefined))
return this.a.bw(a)},
$S:7}
A.fT.prototype={
$1(a){return B.a.I(A.l(a)).length!==0},
$S:0}
A.hf.prototype={
$1(a){var s
A.l(a)
if(a.length!==0){s=$.j1()
s=!s.b.test(a)}else s=!1
return s},
$S:0}
A.hE.prototype={
$1(a){var s,r=this.a,q=A.d("(^|\\s)"+A.bz(A.l(a))+"(\\s|$)",!0,!1,!1).O(r)
if(q==null)return!1
r=B.a.L(B.a.a3(r,q.b.index,q.ga1()," "),A.d("\\s+",!0,!1,!1))
s=A.w(r)
return new A.y(r,s.h("p(1)").a(new A.hD()),s.h("y<1>")).au(0,$.j1().gbA())},
$S:0}
A.hD.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.hH.prototype={
$1(a){return a===B.n.cW(a)?""+B.n.cV(a):A.o(a)},
$S:22}
A.fO.prototype={
$1(a){return'openfda.generic_name:"'+A.l(a)+'"'},
$S:1}
A.fP.prototype={
$1(a){return'openfda.generic_name.exact:"'+A.l(a)+'"'},
$S:1}
A.fQ.prototype={
$1(a){return'openfda.route.exact:"'+A.l(a)+'"'},
$S:1}
A.hP.prototype={
$1(a){var s=t.g.a(this.a.j(0,a))
return A.l(J.bV(s==null?B.ac:s))},
$S:1}
A.fS.prototype={
$1(a){var s=a.j(0,1)
s.toString
return s},
$S:2}
A.hZ.prototype={
$1(a){return J.ii(t.a.a(a),new A.hX())},
$S:5}
A.hX.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.i_.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.i8.prototype={
$1(a){return J.d_(t.cs.a(a),A.kw(),t.N).v(0,"\\s*")},
$S:25}
A.hY.prototype={
$1(a){var s=A.d("[^a-z0-9]",!0,!1,!1)
return A.m(a.toLowerCase(),s,"")},
$S:1}
A.i3.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a.$1(a)
if(k.length>25){s=this.b.a
s=B.a.u(s.charCodeAt(0)==0?s:s,k)}else s=!1
if(s)return!0
s=B.a.L(a.toLowerCase(),A.d("[^a-z0-9.%]+",!0,!1,!1))
r=A.w(s)
q=r.h("J<1,a>")
q=new A.J(s,r.h("a(1)").a(new A.i4()),q).bW(0,q.h("p(z.E)").a(new A.i5()))
p=A.G(q,q.$ti.h("c.E"))
s=A.h([],t.s)
for(r=A.w(p),q=r.c,r=r.h("aa<1>"),o=0;o+4<=p.length;++o){n=new A.aa(p,o,null,r)
n.a4(p,o,null,q)
s.push(n.bN(0,4).v(0," "))}r=this.c
m=new A.y(s,t.Q.a(new A.i6(r)),t.U)
l=s.length>=12&&m.gk(0)<=4&&!m.G(0,new A.i7())
r.F(0,s)
return l},
$S:0}
A.i4.prototype={
$1(a){var s
A.l(a)
s=A.d("\\.$",!0,!1,!1)
return A.m(a,s,"")},
$S:1}
A.i5.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.i6.prototype={
$1(a){return!this.a.u(0,A.l(a))},
$S:0}
A.i7.prototype={
$1(a){var s
A.l(a)
s=A.d("\\d|\\b(no|not|never|avoid|only|unless|except)\\b",!0,!1,!1)
return s.b.test(a)},
$S:0}
A.i2.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
for(s=t.N,r=A.de(B.a.L(A.iH(a0),A.d("\\s*[\u2022\u25cf\u25aa\u25e6\u25a0\\uF000-\\uF0FF]\\s*",!0,!1,!1)),0,s),q=J.C(r.a),p=r.b,r=new A.a9(q,p,A.k(r).h("a9<1>")),o=a.d,n=t.ec,m=t.z,l=a.c,k=a.a,j=a.b,i=t.s;r.i();){h=r.c
h=h>=0?new A.i(p+h,q.gl()):A.a4(A.P())
g=A.h([],i)
for(f=B.a.L(B.a.I(h.b),A.d("(?<=[a-z0-9)%][.!?])\\s+(?=[A-Z])",!0,!1,!1)),e=f.length,d=0;d<f.length;f.length===e||(0,A.B)(f),++d){c=f[d]
if(J.af(k.$1(c))>2&&!j.$1(c))g.push(B.a.I(c))}for(f=g.length,d=0;e=g.length,d<e;g.length===f||(0,A.B)(g),++d){e=A.o(k.$1(g[d]))+"|"
l.a+=e}if(h.a>0){if(e!==0)B.b.n(o,A.H(["li",B.b.v(g," ")],s,m))}else for(b=0;b<g.length;b+=2){h=new A.aa(g,b,null,n)
h.a4(g,b,null,s)
B.b.n(o,A.H(["p",h.bN(0,2).v(0," ")],s,m))}}},
$S:14}
A.i0.prototype={
$1(a){t.F.a(a)
return new A.i(a.b.index,a.ga1())},
$S:27}
A.i1.prototype={
$1(a){var s
A.l(a)
s=A.d("[.:\u2022\\u0003]",!0,!1,!1)
return s.b.test(a)},
$S:0}
A.ew.prototype={
d_(){return A.H(["id",this.a,"salt",this.b,"brands",B.e,"form",this.d,"doses",B.e,"days",B.aa,"food","","allergyGroup",null,"sosEn","","sosHi","","fixedEn","","fixedHi",""],t.N,t.z)}}
A.he.prototype={
$2(a,b){A.E(a)
A.E(b)
return a<b?a:b},
$S:15}
A.h1.prototype={
$1(a){return A.o(a.j(0,1))+" "+A.o(a.j(0,2))},
$S:2}
A.eB.prototype={
gbE(){var s,r=this,q=r.d
if(q===$){s=A.nU(r.a)
r.d!==$&&A.bA()
r.d=s
q=s}return q},
bZ(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=A.h([],t.eL)
for(s=B.p.ga2(),r=s.$ti,s=new A.aA(s.a(),r.h("aA<1>")),q=t.N,r=r.c;s.i();){p=s.b
if(p==null)p=r.a(p)
a.push(new A.i(p.a,A.d("\\b("+J.d_(p.b,new A.eF(),q).v(0,"|")+")",!0,!1,!1)))}for(s=A.de(b.a,0,q),r=J.C(s.a),q=s.b,s=new A.a9(r,q,A.k(s).h("a9<1>")),p=b.f,o=b.e,n=b.c,m=t.t,l=b.b;s.i();){k=s.c
k=k>=0?new A.i(q+k,r.gl()):A.a4(A.P())
j=k.a
i=k.b
h=A.cX(i)
k=B.a.L(A.iM(h),A.d("[^a-z0-9.]+",!0,!1,!1))
g=A.w(k)
f=g.h("y<1>")
e=new A.y(k,g.h("p(1)").a(new A.eG()),f)
for(k=A.er(f.h("c.E")),k.F(0,e),g=A.k(k),f=new A.az(k,k.r,g.h("az<1>")),f.c=k.e,g=g.c;f.i();){k=f.d
if(k==null)k=g.a(k)
d=l.j(0,k)
if(d==null){d=A.h([],m)
l.t(0,k,d)
k=d}else k=d
B.b.n(k,j)}for(k=a.length,c=0;c<a.length;a.length===k||(0,A.B)(a),++c){g=a[c]
if(!g.b.b.test(h))continue
for(g=J.C(g.a);g.i();){f=g.gl()
d=n.j(0,f)
if(d==null){d=A.h([],m)
n.t(0,f,d)
f=d}else f=d
B.b.n(f,j)}}k=A.d(" and |[+,&]",!1,!1,!1)
B.b.n(o,k.b.test(i))
B.b.n(p,e.gk(0))}},
bj(a){var s=A.a6(t.S,t.Y),r=new A.eC(s),q=A.d("\\d",!0,!1,!1),p=!q.b.test(a),o=p&&a.length>=5
this.c.P(0,new A.eD(a,r,o))
this.b.P(0,new A.eE(a,r,p,o))
return s},
cE(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="\\blow (blood )?(sugar|bp|pressure)\\b|\\bhypogly|\\bhypotens",e={},d=B.a.L(A.iM(A.cX(a0)),A.d("[^a-z0-9.]+",!0,!1,!1)),c=A.w(d),b=c.h("y<1>"),a=A.G(new A.y(d,c.h("p(1)").a(new A.eH()),b),b.h("c.E"))
d=A.w(a)
c=d.h("y<1>")
s=A.G(new A.y(a,d.h("p(1)").a(new A.eI()),c),c.h("c.E"))
if(s.length!==0)a=s
if(B.b.ad(a).length<3)return B.eB
r=g.aj(a)
e.a=r
q=A.iZ(a0)
d=A.d(f,!0,!1,!1)
if(d.b.test(q)){e.a=B.q
d=B.q}else d=r
if(d.gB(d)&&a.length>1){p=A.kE(q,g.gbE())
c=A.d("\\b\\d+(\\.\\d+)?\\b",!0,!1,!1).a_(0,q)
b=t.N
o=A.k(c)
o=A.ev(c,o.h("a(c.E)").a(new A.eJ()),o.h("c.E"),b)
n=A.m4(o,2,A.k(o).h("c.E"))
if(p.length!==0){if(!n.gB(0)){d=A.G(p,b)
B.b.F(d,n)
r=g.aj(d)
e.a=r
d=r}if(d.gB(d)){r=g.aj(p)
e.a=r
d=r}if(d.gB(d)){d=A.a6(t.S,t.Y)
for(c=p.length,m=0;m<p.length;p.length===c||(0,A.B)(p),++m)d.F(0,g.bj(p[m]))
e.a=d}}else{c=A.d(f,!0,!1,!1)
if(!c.b.test(q)){c=A.d(u.r,!1,!1,!1)
c=!c.b.test(a0)&&!B.b.u(A.kr(a0),"allergy to a medicine")}else c=!1
if(c){l=A.lR(q).b
if(l!=null){r=g.aj(A.h([l],t.s))
e.a=r
d=r}}}}d=d.gN()
k=A.G(d,A.k(d).h("c.E"))
B.b.aE(k,new A.eK(g,new A.eL(e,g)))
d=A.h([],t.eW)
for(c=A.ai(k,0,A.b9(a1,"count",t.S),A.w(k).c),b=c.$ti,c=new A.a2(c,c.gk(0),b.h("a2<z.E>")),o=g.a,j=J.X(o),b=b.h("z.E");c.i();){i=c.d
if(i==null)i=b.a(i)
h=j.j(o,i)
d.push(new A.cF(e.a.j(0,i).b,h))}return new A.bM(d,k.length)},
aj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.a.a(a)
for(s=a.length,r=t.S,q=t.Y,p=null,o=0;o<a.length;a.length===s||(0,A.B)(a),++o){n=this.bj(a[o])
if(p==null)p=n
else{m=A.a6(r,q)
for(l=new A.bk(p,p.r,p.e,A.k(p).h("bk<1,2>"));l.i();){k=l.d
j=k.a
i=k.b
h=n.j(0,j)
if(h!=null){k=h.a
g=i.b||h.b
m.t(0,j,new A.i(i.a+k,g))}}p=m}}return p==null?B.q:p}}
A.eF.prototype={
$1(a){return A.bz(A.cX(A.l(a)))},
$S:1}
A.eG.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.eC.prototype={
$3(a,b,c){var s,r,q,p
for(s=J.C(t.I.a(a)),r=this.a;s.i();){q=s.gl()
p=r.j(0,q)
p=p==null?null:p.a
if((p==null?0:p)<b)r.t(0,q,new A.i(b,c))}},
$S:29}
A.eD.prototype={
$2(a,b){var s,r,q=this
A.l(a)
t.I.a(b)
s=q.a
if(a!==s)r=a.length>3&&B.a.E(s,a)
else r=!0
if(r)q.b.$3(b,11,!1)
else{if(q.c){if(0>=a.length)return A.e(a,0)
r=a[0]
if(0>=s.length)return A.e(s,0)
s=r===s[0]&&A.hd(s,a)<=1}else s=!1
if(s)q.b.$3(b,2,!0)}},
$S:16}
A.eE.prototype={
$2(a,b){var s,r,q,p,o,n=this
A.l(a)
t.I.a(b)
s=n.a
if(a===s)n.b.$3(b,10,!1)
else if(n.c&&B.a.E(a,s))n.b.$3(b,7,!1)
else{if(n.d){r=a.length
if(0>=r)return A.e(a,0)
q=a[0]
p=s.length
if(0>=p)return A.e(s,0)
r=q===s[0]&&Math.abs(r-p)<=2}else r=!1
if(r){o=A.hd(s,a)
if(o<=1)n.b.$3(b,4,!0)
else if(o===2&&s.length>=6)n.b.$3(b,3,!0)}}},
$S:16}
A.eH.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.eI.prototype={
$1(a){return!B.J.u(0,A.l(a))},
$S:0}
A.eJ.prototype={
$1(a){var s=t.F.a(a).b
if(0>=s.length)return A.e(s,0)
s=s[0]
s.toString
return s},
$S:31}
A.eL.prototype={
$1(a){var s=this.a.a.j(0,a).a,r=this.b.e
if(!(a>=0&&a<r.length))return A.e(r,a)
return s+(r[a]?0:2)},
$S:32}
A.eK.prototype={
$2(a,b){var s,r,q,p,o
A.E(a)
A.E(b)
s=this.b
r=J.j7(s.$1(b),s.$1(a))
if(r!==0)return r
s=this.a.f
q=s.length
if(!(a>=0&&a<q))return A.e(s,a)
p=s[a]
if(!(b>=0&&b<q))return A.e(s,b)
o=B.c.Y(p,s[b])
return o!==0?o:B.c.Y(a,b)},
$S:15}
A.id.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=J.C(t.a.a(a)),r=this.a;s.i();){q=A.d("^(=+) "+A.bz(s.gl())+" =+$",!1,!1,!0).O(r)
if(q==null)continue
p=q.b
o=B.a.W(r,p.index+p[0].length)
if(1>=p.length)return A.e(p,1)
n=A.d("^={2,"+p[1].length+"} [^=]",!0,!1,!0).O(o)
p=n==null?null:n.b.index
p=B.a.p(o,0,p==null?o.length:p)
m=A.d("^=+.*=+$",!0,!1,!0)
l=B.a.I(A.m(p,m,""))
if(l.length!==0)return l}return null},
$S:33}
A.ic.prototype={
$1(a){var s,r,q,p,o,n=A.h([],t.gE)
for(s=a.split("\n"),r=s.length,q=t.N,p=0;p<r;++p){o=B.a.I(s[p])
if(o.length!==0)n.push(A.H(["p",o],q,q))}return n},
$S:34}
A.aZ.prototype={
cd(){return"Ruling."+this.b}}
A.aw.prototype={
gcZ(){switch(this.a.a){case 0:var s="Prohibited in India"
break
case 1:s="Not allowed at this patient's age"
break
case 2:s="Regulatory status needs verification"
break
case 3:s="Allowed in India only with conditions"
break
default:s=null}return s}}
A.bp.prototype={}
A.fH.prototype={
$0(){return A.h([],t.G)},
$S:35}
A.fE.prototype={
$1(a){return a.gbF()},
$S:17}
A.fG.prototype={
$1(a){return a.gbH()},
$S:17}
A.b0.prototype={
c_(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=" ",a5="^[\\s/-]+|[\\s/-]+$",a6=A.d("s\\(\\+\\)[ -]*",!0,!1,!1)
a6=A.m(this.a,a6,"")
s=A.d("\\([^)]*\\)",!0,!1,!1)
a6=A.m(a6,s,a4)
s=A.d("\\beq\\.? ?to .*?(?=\\+|$)",!0,!1,!1)
r=A.m(a6,s,a4)
q=A.h([],t.p)
for(a6=B.a.L(r,$.l1()),s=a6.length,p=0;p<a6.length;a6.length===s||(0,A.B)(a6),++p){o=a6[p]
n=$.l2().O(o)
if(n==null)m=null
else{n=n.b
if(0>=n.length)return A.e(n,0)
n=n[0]
m=n}if(m==null)m=""
n=$.j0()
n=A.m(o,n,a4)
l=m.length===0?"#":m
n=A.iX(n,l,"#",0)
l=$.l0()
n=A.m(n,l,a4)
n=A.m(n,"#",m)
l=A.d("[.:]+",!0,!1,!1)
n=A.m(n,l,a4)
l=A.d("\\s+",!0,!1,!1)
n=A.m(n,l,a4)
l=A.d(a5,!0,!1,!1)
k=A.m(n,l,"")
if(k.length===0)continue
j=B.E.j(0,k)
if(j==null)j=k
if(j===k){n=$.ih()
n=!n.b.test(k)||B.a.u(k,"clavulan")}else n=!1
if(n){n=$.lg()
n=A.m(k,n,a4)
l=A.d("[.:]+",!0,!1,!1)
n=A.m(n,l,a4)
l=A.d("\\s+",!0,!1,!1)
n=A.m(n,l,a4)
l=A.d(a5,!0,!1,!1)
i=A.m(n,l,"")
if(i.length!==0){j=B.E.j(0,i)
if(j==null)j=i}}B.b.n(q,new A.t(j,k,o))}for(a6=q.length,s=this.b,n=t.c8,l=t.bv,h=this.c,g=t.u,p=0;p<q.length;q.length===a6||(0,A.B)(q),++p){f={}
e=q[p]
f.a=null
f.a=e.a
k=e.b
a7=new A.y(q,n.a(new A.fm(f)),l).gk(0)>1?k:f.a
if(B.b.u(s,a7))continue
B.b.n(s,a7)
d=$.j0().O(e.c)
if(d!=null){e=d.b
if(2>=e.length)return A.e(e,2)
c=e[2]
A:{if("mg"===c){b=1
break A}if("g"===c||"gm"===c){b=1000
break A}b=0.001
break A}a=A.h([],g)
if(1>=e.length)return A.e(e,1)
e=e[1].split("/")
a0=e.length
a1=0
for(;a1<a0;++a1){a2=e[a1]
a3=A.d("\\d+(\\.\\d+)?",!0,!1,!1).O(a2).b
if(0>=a3.length)return A.e(a3,0)
a3=a3[0]
a3.toString
a.push(A.ky(a3)*b)}h.t(0,a7,a)}}B.b.ag(s)},
gbF(){var s,r=this,q=r.d
if(q===$){s=B.b.v(r.b,"+")
r.d!==$&&A.bA()
r.d=s
q=s}return q},
gbH(){var s,r,q,p,o=this,n=o.e
if(n===$){s=o.b
r=A.w(s)
q=r.h("J<1,a>")
s=A.G(new A.J(s,r.h("a(1)").a(new A.fn()),q),q.h("z.E"))
B.b.ag(s)
p=B.b.v(s,"+")
o.e!==$&&A.bA()
o.e=p
n=p}return n},
gaf(){var s,r,q=this,p=q.f
if(p===$){s=A.d("\\b(sr|er|xr|pr|mr|sustained|extended|prolonged|modified|controlled)\\b",!0,!1,!1)
r=s.b.test(q.a)
q.f!==$&&A.bA()
q.f=r
p=r}return p},
gbG(){var s,r,q=this,p=q.r
if(p===$){s=A.d("\\b(combikit|kit|combipack)\\b",!0,!1,!1)
r=s.b.test(q.a)
q.r!==$&&A.bA()
q.r=r
p=r}return p},
gR(){var s,r,q,p=this,o=p.w
if(o===$){s=A.d("\\b(injections?|infusion|vial|ampoule|intramuscular|intravenous|parenteral)\\b",!0,!1,!1)
r=p.a
if(s.b.test(r))q="injection"
else{s=A.d("\\b(eye|ophthalmic)\\b",!0,!1,!1)
if(s.b.test(r))q="eye"
else{s=A.d("\\b(ear|otic)\\b",!0,!1,!1)
if(s.b.test(r))s="ear"
else{s=A.d("\\b(soap)\\b",!0,!1,!1)
if(s.b.test(r))s="soap"
else{s=A.d("\\b(spray)\\b",!0,!1,!1)
if(s.b.test(r))s="spray"
else{s=A.d("\\b(cream|ointment|gel|lotion|shampoo|cutaneous|topical)\\b",!0,!1,!1)
if(s.b.test(r))s="skin"
else{s=A.d("\\b(suspension|syrup|liquid|solution|drops?|elixir|linctus)\\b",!0,!1,!1)
if(s.b.test(r))s="liquid"
else{s=A.d("\\b(dispersible|mouth dissolving|orodispersible)\\b",!0,!1,!1)
if(s.b.test(r))s="dispersible"
else{s=A.d("\\b(tablets?|tabs?)\\b",!0,!1,!1)
if(s.b.test(r))s="tablet"
else{s=A.d("\\b(capsules?|caps?)\\b",!0,!1,!1)
s=s.b.test(r)?"capsule":""}}}}}}}q=s}}p.w!==$&&A.bA()
o=p.w=q}return o},
gbI(){var s,r=this,q=r.x
if(q===$){s=B.b.u(B.aH,r.gR())
r.x!==$&&A.bA()
r.x=s
q=s}return q}}
A.fm.prototype={
$1(a){return t.bl.a(a).a===this.a.a},
$S:37}
A.fn.prototype={
$1(a){var s
A.l(a)
s=$.ih().O(a)
if(s==null)s=null
else{s=s.b
if(1>=s.length)return A.e(s,1)
s=s[1]}return s==null?a:s},
$S:1}
A.fI.prototype={
$1(a){var s=this.a.c.j(0,A.l(a))
return(s==null?null:J.af(s))!==1},
$S:0}
A.fJ.prototype={
$2(a,b){var s
A.E(a)
t.q.a(b)
s=J.X(b)
return s.gk(b)>a?s.gk(b):a},
$S:58}
A.fK.prototype={
$1(a){var s=this.a
return new A.aI(s,A.k(s).h("aI<1,2>")).au(0,new A.fL(A.E(a),this.b))},
$S:39}
A.fL.prototype={
$1(a){var s,r,q
t.d8.a(a)
s=a.b
r=J.X(s)
q=r.gk(s)===1?r.gV(s):A.lG(s,this.a,t.i)
if(q!=null){s=this.b.c.j(0,a.a)
s.toString
s=J.bW(s)
if(typeof s!=="number")return s.ai()
s=Math.abs(s-q)<0.001}else s=!1
return s},
$S:40}
A.fU.prototype={
$0(){return A.jN(this.a)},
$S:41}
A.hu.prototype={
$5(a,b,c,d,e){return B.b.n(this.a,new A.aw(a,b,c,d,e))},
$S:42}
A.hz.prototype={
$1(a){A.l(a)
return B.b.u(this.a.a.b,a)},
$S:0}
A.hA.prototype={
$1(a){t.a.a(a)
return B.b.G(this.a.a.b,J.lk(a))},
$S:5}
A.hx.prototype={
$1(a){var s
A.l(a)
s=$.ih().O(a)
if(s==null)s=null
else{s=s.b
if(0>=s.length)return A.e(s,0)
s=s[0]}return s===a},
$S:0}
A.hB.prototype={
$2(a,b){var s,r
t.q.a(b)
s=this.a
r=s.a.c.j(0,a)
if((r==null?null:J.af(r))===1){s=s.a.c.j(0,a)
s.toString
s=J.e9(b,J.bW(s))}else s=!1
return s},
$S:43}
A.hv.prototype={
$6$adults$fits(a,b,c,d,e,f){var s,r,q
t.a.a(a)
if(this.a.a.b.length!==a.length||!B.b.au(a,this.b))return
s=A.w(a)
r=new A.J(a,s.h("a(1)").a(new A.hw()),s.h("J<1,a>")).v(0," + ")
s=f?B.l:B.f
q=f?b:"The name does not show that it meets the conditions. "+b
this.d.$5(s,r,q,c,d)},
$5$fits(a,b,c,d,e){return this.$6$adults$fits(a,b,c,d,!1,e)},
$S:44}
A.hw.prototype={
$1(a){A.l(a)
if(0>=a.length)return A.e(a,0)
return a[0].toUpperCase()+B.a.W(a,1)},
$S:1}
A.hy.prototype={
$2(a,b){var s,r=t.eu
r.a(a)
r.a(b)
r=a.a
s=b.a
return r!==s?r.a-s.a:B.a.Y(b.e,a.e)},
$S:45}
A.hr.prototype={
$1(a){var s=B.B.j(0,a.j(0,0))
s.toString
return s},
$S:2}
A.fR.prototype={
$1(a){var s
A.l(a)
s=this.a
return a.length>3?B.a.E(s,a):s===a},
$S:0}
A.dq.prototype={}
A.ex.prototype={
$1(a){return A.l(a).length!==0},
$S:0}
A.ez.prototype={
$1(a){return B.J.u(0,a)||B.p.gN().G(0,new A.eA(a))},
$S:0}
A.eA.prototype={
$1(a){return A.kl(t.a.a(a),this.a)},
$S:5}
A.ey.prototype={
$1(a){return A.bz(A.cX(A.l(a)))},
$S:1}
A.hQ.prototype={
$1(a){var s,r=a.j(0,2)
r.toString
s=A.e5(r)
if(s<=90)r=" low bp "
else r=s>=140?" high bp ":" bp "
return r},
$S:2}
A.hR.prototype={
$1(a){var s,r=a.j(0,1)
r.toString
s=A.e5(r)
if(s>=25&&s<70)r=" low blood sugar "
else r=s>=126?" high blood sugar ":" blood sugar "
return r},
$S:2}
A.hS.prototype={
$1(a){var s,r=B.fR.u(0,a.j(0,a.gb5()))?"low":"high"
if(a.j(0,1)==="pressure")s="blood pressure"
else{s=a.j(0,1)
s.toString
s=A.m(s,"glucose","sugar")}return r+" "+s},
$S:2}
A.hT.prototype={
$1(a){return"low "+(a.j(0,1)==="pressure"||a.j(0,1)==="bp"?"blood pressure":"sugar")},
$S:2}
A.hU.prototype={
$1(a){return(a.j(0,1)==="low"?"low":"high")+" blood sugar"},
$S:2}
A.hV.prototype={
$1(a){return A.o(a.j(0,2))+" "+A.o(a.j(0,1))},
$S:2}
A.hW.prototype={
$1(a){return A.o(a.j(0,1))+" pain"},
$S:2}
A.ho.prototype={
$1(a){return B.a.E(A.l(a),this.a)},
$S:0}
A.hp.prototype={
$1(a){var s,r,q,p,o
A.l(a)
s=a.length
if(0>=s)return A.e(a,0)
r=a[0]
q=this.a
p=q.length
if(0>=p)return A.e(q,0)
o=!1
if(r===q[0])if(Math.abs(s-p)<=2){s=A.hd(q,a)
s=s<=(p>8?2:1)}else s=o
else s=o
return s},
$S:0}
A.hl.prototype={
$1(a){var s=t.N
return A.lB(a.cY(new A.hm(),s),s)},
$S:46}
A.hm.prototype={
$1(a){return B.k.aZ(a,null)},
$S:47}
A.hg.prototype={
$1(a){return A.oi(J.cY(t.j.a(B.k.aY(A.l(a),null)),t.N))},
$S:14}
A.hh.prototype={
$1(a){return B.k.aZ(A.o4(A.l(a)),null)},
$S:1}
A.hi.prototype={
$1(a){return B.k.aZ(A.o8(A.l(a)),null)},
$S:1}
A.hj.prototype={
$1(a){return this.a.$1(A.e6(A.l(a)))},
$S:18}
A.hk.prototype={
$1(a){return this.a.$1(A.hI(A.l(a)))},
$S:18}
A.hq.prototype={
$1(a){return A.l(a).toLowerCase()==="medicine"},
$S:0}
A.hJ.prototype={
bU(a2,a3,a4){var s=0,r=A.b7(t.h),q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$$3=A.b8(function(a5,a6){if(a5===1)return A.b4(a6,r)
for(;;)switch(s){case 0:b=t.s
a=A.h([],b)
for(p=J.am(a2),o=p.gq(a2);o.i();){n=o.gl()
m=A.h([],b)
for(n=J.C(n);n.i();)m.push('indications_and_usage:"'+n.gl()+'"')
a.push("("+B.b.v(m," OR ")+")")}a=A.h(["("+B.b.v(a,a3?" AND ":" OR ")+")","_exists_:openfda.application_number"],b)
if(!p.G(a2,new A.hL()))a.push('NOT indications_and_usage:"comprehensive cardiovascular risk"')
l=B.b.v(a," AND ")
a=t.N
s=3
return A.aj(A.bS(A.H(["search",l,"count","openfda.generic_name.exact","limit","1000"],a,a)),$async$$3)
case 3:k=a6
j=A.a6(a,t.a)
p=k==null?null:k.j(0,"results")
t.g.a(p)
p=J.C(p==null?B.d:p)
o=t.dG
n=t.dv
m=n.h("z.E")
while(p.i()){i=A.l(J.bc(p.gl(),"term"))
h=$.fF.j(0,A.kD(A.km(i)))
if(h==null)h=B.e
g=h.length
f=0
for(;f<h.length;h.length===g||(0,A.B)(h),++f){e=h[f]
d=A.G(new A.J(A.h(e.split("|"),b),o.a(A.kz()),n),m)
if(A.kK(i,d)){d=j.j(0,e)
if(d==null){d=A.h([],b)
j.t(0,e,d)}B.b.n(d,i)}}}if(j.a===0){q=null
s=1
break}b=j.$ti.h("Z<1>")
p=b.h("p(c.E)")
o=b.h("y<c.E>")
n=A.G(new A.y(new A.Z(j,b),p.a(new A.hM()),o),a)
B.b.F(n,new A.y(new A.Z(j,b),p.a(new A.hN()),o))
b=A.h([],t.f9)
for(p=A.ai(n,0,A.b9(20,"count",t.S),A.w(n).c),o=p.$ti,p=new A.a2(p,p.gk(0),o.h("a2<z.E>")),o=o.h("z.E");p.i();){m=p.d
b.push(new A.hO(l,j,m==null?o.a(m):m,a2,a3).$0())}p=t.gR
a0=A
a1=A
s=4
return A.aj(A.lC(b,t.h),$async$$3)
case 4:c=a0.G(new a1.cf(a6,p),p.h("c.E"))
b=c.length
q=b===0?null:A.H(["total",b,"more",n.length>20,"all",a3,"meant",a4,"hits",c],a,t.z)
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$$3,r)},
$3(a,b,c){return this.bU(t.e6.a(a),b,c)},
$S:49}
A.hL.prototype={
$1(a){return J.e9(t.a.a(a),"hypertension")},
$S:5}
A.hM.prototype={
$1(a){return!B.a.u(A.l(a),"|")},
$S:0}
A.hN.prototype={
$1(a){return B.a.u(A.l(a),"|")},
$S:0}
A.hO.prototype={
$0(){var s=0,r=A.b7(t.h),q,p=this,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.b8(function(a,b){if(a===1)return A.b4(b,r)
for(;;)switch(s){case 0:g=p.c
f=p.b.j(0,g)
f.toString
f=A.ai(f,0,A.b9(4,"count",t.S),A.w(f).c)
o=f.$ti
n=t.N
s=3
return A.aj(A.bS(A.H(["search",p.a+" AND ("+new A.J(f,o.h("a(z.E)").a(new A.hK()),o.h("J<z.E,a>")).v(0," OR ")+")","sort","effective_time:desc","limit","1"],n,n)),$async$$0)
case 3:m=b
if(m==null)f=null
else{f=m.j(0,"results")
f=f==null?null:J.bc(f,0)}t.h.a(f)
if(f==null){q=null
s=1
break}o=t.j
l=J.ea(o.a(f.j(0,"indications_and_usage"))," ")
k=$.ig()
j=f.j(0,"openfda")
j=j==null?null:J.bc(j,"route")
t.g.a(j)
i=k.cF(g,J.cY(j==null?B.d:j,n))
h=A.nt(l,p.d,p.e)
if(i.length===0||h==null)g=null
else{g=B.b.gM(i)
k=i.length
$.ig()
j=B.b.gM(i)
n=A.H(["name",g,"same",k,"limited",A.iW(A.iq(A.iP(j),"x",j)).length!==0,"use",h,"guide",!1,"date","","made",J.bV(o.a(J.bc(f.j(0,"openfda"),"generic_name")))],n,t.z)
g=n}q=g
s=1
break
case 1:return A.b5(q,r)}})
return A.b6($async$$0,r)},
$S:50}
A.hK.prototype={
$1(a){return'openfda.generic_name.exact:"'+A.l(a)+'"'},
$S:1}
A.fW.prototype={
$1(a){var s=J.d_(t.a.a(a),A.kw(),t.N).v(0,"|")
return A.d("\\b("+A.m(s," ","[ -]+")+")\\b",!1,!1,!1)},
$S:51}
A.fX.prototype={
$1(a){var s
A.l(a)
s=this.a
if(A.nZ(a,s))s=s.b.test(a)
else s=!1
return s},
$S:0}
A.fY.prototype={
$1(a){return t.a.a(a)},
$S:52}
A.fZ.prototype={
$1(a){var s,r,q,p,o,n,m
A.l(a)
s=this.a.O(a).b.index
r=a.length
q=r<=260||s<120?0:B.a.ac(a," ",s-100)+1
p=r-q<=260?r:B.a.cO(a," ",q+250)
o=q>0?"\u2026 ":""
n=B.a.p(a,q,p)
m=p<r?" \u2026":""
return o+n+m},
$S:1}
A.h_.prototype={
$1(a){return"\x01"+A.o(a.j(0,0))+"\x02"},
$S:2}
A.i9.prototype={
$1(a){return B.a.E(A.l(a),this.a)},
$S:0}
A.ia.prototype={
$1(a){return B.a.u(A.l(a),"pregnancy")},
$S:0}
A.hF.prototype={
$1(a){var s,r,q
A.l(a)
if(0>=a.length)return A.e(a,0)
s=a[0]
r=this.a
q=r.length
if(0>=q)return A.e(r,0)
if(s===r[0]){s=A.hd(r,a)
s=s<=(q>8?2:1)}else s=!1
return s},
$S:0}
A.hG.prototype={
$0(){this.a.a=!0
return this.b.a},
$S:53}
A.h5.prototype={
$3(a,b,c){return A.ao(a,A.d(b,!1,!1,!1),t.A.a(t.L.a(new A.h6(c))),null)},
$S:54}
A.h6.prototype={
$1(a){return this.a},
$S:2}
A.h3.prototype={
$1(a){return A.o(a.j(0,1))+"fever"},
$S:2}
A.h4.prototype={
$1(a){var s=a.j(0,7)
s.toString
return"with"+B.a.p(s,0,4)},
$S:2}
A.d4.prototype={
bY(a){var s,r,q,p,o,n,m,l
for(s=J.C(a),r=t.N,q=this.a,p=t.s;s.i();){o=s.gl()
n=A.iR(o)
m=A.k(n).h("Z<1>")
m=A.ev(new A.Z(n,m),m.h("a(c.E)").a(A.o5()),m.h("c.E"),r)
l=A.er(A.k(m).h("c.E"))
l.F(0,m)
if(l.a!==0){n=A.G(l,A.k(l).c)
B.b.ag(n)
n=B.b.v(n,"|")
m=q.j(0,n)
if(m==null){m=A.h([],p)
q.t(0,n,m)
n=m}else n=m
B.b.n(n,o)}}},
c3(a){var s,r
A.l(a)
s=this.b
r=s.j(0,a)
if(r==null){r=B.b.G(A.iW(A.iq(A.iP(a),"x",a)),new A.ed())
s.t(0,a,r)
s=r}else s=r
return!s},
cF(a,b){var s,r,q,p,o,n,m,l
t.a.a(b)
s=A.h([],t.s)
r=this.a.j(0,a)
if(r==null)r=B.e
q=r.length
p=b.ga5(b)
o=0
for(;o<r.length;r.length===q||(0,A.B)(r),++o){n=r[o]
if(b.gk(0)===0||J.ii(A.hC(n),p))s.push(n)}if(b.gk(0)===0){for(r=["ORAL","INTRAVENOUS"],q=r.length,p=t.Q,m=t.U,o=0;o<q;++o){l=new A.y(s,p.a(new A.ee(r[o])),m)
if(!l.gB(0)){s=m.h("y<c.E>")
s=A.G(new A.y(l,m.h("p(c.E)").a(this.gb8()),s),s.h("c.E"))
return s}}r=A.dn(t.N)
for(q=s.length,o=0;o<s.length;s.length===q||(0,A.B)(s),++o)r.n(0,J.lm(A.hC(s[o])))
if(r.a>1)return B.e}r=t.U
s=A.G(new A.y(s,t.Q.a(this.gb8()),r),r.h("c.E"))
return s}}
A.ed.prototype={
$1(a){var s=t.eu.a(a).a
return s===B.h||s===B.I},
$S:55}
A.ee.prototype={
$1(a){return J.e9(A.hC(A.l(a)),this.a)},
$S:0};(function aliases(){var s=J.aY.prototype
s.bX=s.m
s=A.c.prototype
s.bW=s.d3})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_1,p=hunkHelpers._instance_1u,o=hunkHelpers._static_0
s(J,"n5","lL",56)
r(J.v.prototype,"ga5","u",4)
r(A.aP.prototype,"ga5","u",4)
q(A,"ni","nk",2)
p(A.aX.prototype,"gbA","cJ",0)
q(A,"nD","md",6)
q(A,"nE","me",6)
q(A,"nF","mf",6)
o(A,"ku","nx",3)
r(A.u.prototype,"ga5","u",4)
q(A,"nJ","mV",8)
q(A,"kw","m_",1)
q(A,"kx","mg",38)
r(A.c.prototype,"ga5","u",4)
q(A,"kz","nC",1)
q(A,"nN","iH",1)
q(A,"o5","o7",1)
p(A.d4.prototype,"gb8","c3",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.q,null)
q(A.q,[A.il,J.A,A.cn,J.bd,A.c,A.bX,A.F,A.eP,A.a2,A.c9,A.cu,A.c2,A.cs,A.cp,A.c0,A.cg,A.a9,A.K,A.ab,A.bC,A.br,A.b_,A.eS,A.eN,A.c1,A.cI,A.aT,A.M,A.eq,A.aJ,A.c8,A.bk,A.aX,A.cA,A.aO,A.cr,A.e_,A.ax,A.dT,A.e1,A.fp,A.dO,A.aA,A.Y,A.eR,A.dQ,A.bq,A.Q,A.dP,A.dY,A.eX,A.dW,A.az,A.u,A.bf,A.d8,A.fk,A.fz,A.bg,A.aV,A.f3,A.dz,A.cq,A.f4,A.aH,A.a_,A.R,A.e0,A.a1,A.cO,A.eU,A.dX,A.eM,A.ew,A.eB,A.aw,A.bp,A.b0,A.dq,A.d4])
q(J.A,[J.dh,J.c5,J.N,J.bE,J.bF,J.bD,J.aW])
q(J.N,[J.aY,J.v,A.bG,A.cc])
q(J.aY,[J.dB,J.bo,J.ap])
r(J.dg,A.cn)
r(J.em,J.v)
q(J.bD,[J.c4,J.di])
q(A.c,[A.aP,A.n,A.bm,A.y,A.aG,A.bn,A.co,A.cf,A.c3,A.cz,A.dN,A.dZ,A.bN])
q(A.aP,[A.be,A.cQ])
r(A.cx,A.be)
r(A.cw,A.cQ)
r(A.aF,A.cw)
q(A.F,[A.dm,A.aM,A.dj,A.dJ,A.dD,A.dS,A.c7,A.d0,A.at,A.ct,A.dI,A.bI,A.d7])
q(A.n,[A.z,A.bi,A.Z,A.bl,A.aI])
q(A.z,[A.aa,A.J,A.cm,A.dV,A.cy])
r(A.bh,A.bm)
r(A.c_,A.bn)
r(A.ef,A.co)
r(A.bZ,A.c3)
q(A.ab,[A.b1,A.bt,A.bL])
q(A.b1,[A.i,A.cF,A.bM])
q(A.bt,[A.t,A.cG])
r(A.bu,A.bL)
q(A.bC,[A.a8,A.au])
q(A.b_,[A.bY,A.cH])
r(A.aU,A.bY)
r(A.ch,A.aM)
q(A.aT,[A.d5,A.d6,A.dH,A.h9,A.hb,A.f0,A.f_,A.fC,A.ej,A.fd,A.fg,A.et,A.ft,A.eg,A.hs,A.ht,A.fT,A.hf,A.hE,A.hD,A.hH,A.fO,A.fP,A.fQ,A.hP,A.fS,A.hZ,A.hX,A.i_,A.i8,A.hY,A.i3,A.i4,A.i5,A.i6,A.i7,A.i2,A.i0,A.i1,A.h1,A.eF,A.eG,A.eC,A.eH,A.eI,A.eJ,A.eL,A.id,A.ic,A.fE,A.fG,A.fm,A.fn,A.fI,A.fK,A.fL,A.hu,A.hz,A.hA,A.hx,A.hv,A.hw,A.hr,A.fR,A.ex,A.ez,A.eA,A.ey,A.hQ,A.hR,A.hS,A.hT,A.hU,A.hV,A.hW,A.ho,A.hp,A.hl,A.hm,A.hg,A.hh,A.hi,A.hj,A.hk,A.hq,A.hJ,A.hL,A.hM,A.hN,A.hK,A.fW,A.fX,A.fY,A.fZ,A.h_,A.i9,A.ia,A.hF,A.h5,A.h6,A.h3,A.h4,A.ed,A.ee])
q(A.dH,[A.dG,A.bB])
q(A.M,[A.av,A.dU])
q(A.d6,[A.en,A.ha,A.fD,A.h0,A.ek,A.fe,A.fh,A.eu,A.fl,A.fx,A.eV,A.fw,A.fv,A.ei,A.eh,A.he,A.eD,A.eE,A.eK,A.fJ,A.hB,A.hy])
r(A.c6,A.av)
q(A.cc,[A.dr,A.a3])
q(A.a3,[A.cB,A.cD])
r(A.cC,A.cB)
r(A.ca,A.cC)
r(A.cE,A.cD)
r(A.cb,A.cE)
q(A.ca,[A.ds,A.dt])
q(A.cb,[A.du,A.dv,A.dw,A.dx,A.dy,A.cd,A.ce])
r(A.cJ,A.dS)
q(A.d5,[A.f1,A.f2,A.fq,A.f5,A.f9,A.f8,A.f7,A.f6,A.fc,A.fb,A.fa,A.ff,A.eZ,A.eY,A.fV,A.fH,A.fU,A.hO,A.hG])
r(A.cv,A.dQ)
r(A.ay,A.cH)
q(A.bf,[A.d3,A.da,A.dk])
q(A.d8,[A.ec,A.ep,A.eo,A.eW])
r(A.dl,A.c7)
r(A.fj,A.fk)
r(A.dM,A.da)
q(A.at,[A.cj,A.dc])
r(A.dR,A.cO)
r(A.aZ,A.f3)
s(A.cQ,A.u)
s(A.cB,A.u)
s(A.cC,A.K)
s(A.cD,A.u)
s(A.cE,A.K)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",r:"double",a7:"num",a:"String",p:"bool",R:"Null",j:"List",q:"Object",O:"Map",L:"JSObject"},mangledNames:{},types:["p(a)","a(a)","a(aD)","~()","p(q?)","p(j<a>)","~(~())","~(@)","@(@)","R(@)","R()","R(q,ar)","~(q?,q?)","~(a,@)","~(a)","b(b,b)","~(a,j<b>)","a(b0)","L(a)","q?(q?)","~(b,@)","q(q,ar)","a(r)","~(q,ar)","@(@,a)","a(c<a>)","@(a)","+(b,b)(aK)","R(~())","~(j<b>,b,p)","0&(a,b?)","a(aK)","a7(b)","a?(j<a>)","j<O<a,a>>(a)","j<bp>()","R(@,ar)","p(+(a,a,a))","b(b)","p(b)","p(a_<a,j<r>>)","b0()","~(aZ,a,a,a,a)","p(a,j<r>)","~(j<a>,a,a,a{adults:p,fits!p})","b(aw,aw)","L(ac<q?>)","a(q?)","~(a,a?)","ac<O<a,@>?>(j<j<a>>,p,a?)","ac<O<a,@>?>()","cl(j<a>)","j<a>(j<a>)","a()","a(a,a,a)","p(aw)","b(@,@)","R(ap,ap)","b(b,j<r>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.i&&a.b(c.a)&&b.b(c.b),"2;guess,name":(a,b)=>c=>c instanceof A.cF&&a.b(c.a)&&b.b(c.b),"2;hits,total":(a,b)=>c=>c instanceof A.bM&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.t&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;other,said,typed":(a,b,c)=>d=>d instanceof A.cG&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bu&&A.o6(a,b.a)}}
A.mz(v.typeUniverse,JSON.parse('{"ap":"aY","dB":"aY","bo":"aY","oo":"bG","dh":{"A":[],"p":[],"D":[]},"c5":{"A":[],"R":[],"D":[]},"N":{"A":[],"L":[]},"aY":{"N":[],"A":[],"L":[]},"bE":{"A":[]},"bF":{"A":[]},"v":{"j":["1"],"N":[],"n":["1"],"A":[],"L":[],"c":["1"]},"dg":{"cn":[]},"em":{"v":["1"],"j":["1"],"N":[],"n":["1"],"A":[],"L":[],"c":["1"]},"bd":{"x":["1"]},"bD":{"r":[],"a7":[],"A":[],"ag":["a7"]},"c4":{"r":[],"b":[],"a7":[],"A":[],"ag":["a7"],"D":[]},"di":{"r":[],"a7":[],"A":[],"ag":["a7"],"D":[]},"aW":{"a":[],"A":[],"ag":["a"],"dA":[],"D":[]},"aP":{"c":["2"]},"bX":{"x":["2"]},"be":{"aP":["1","2"],"c":["2"],"c.E":"2"},"cx":{"be":["1","2"],"aP":["1","2"],"n":["2"],"c":["2"],"c.E":"2"},"cw":{"u":["2"],"j":["2"],"aP":["1","2"],"n":["2"],"c":["2"]},"aF":{"cw":["1","2"],"u":["2"],"j":["2"],"aP":["1","2"],"n":["2"],"c":["2"],"u.E":"2","c.E":"2"},"dm":{"F":[]},"n":{"c":["1"]},"z":{"n":["1"],"c":["1"]},"aa":{"z":["1"],"n":["1"],"c":["1"],"c.E":"1","z.E":"1"},"a2":{"x":["1"]},"bm":{"c":["2"],"c.E":"2"},"bh":{"bm":["1","2"],"n":["2"],"c":["2"],"c.E":"2"},"c9":{"x":["2"]},"J":{"z":["2"],"n":["2"],"c":["2"],"c.E":"2","z.E":"2"},"y":{"c":["1"],"c.E":"1"},"cu":{"x":["1"]},"aG":{"c":["2"],"c.E":"2"},"c2":{"x":["2"]},"bn":{"c":["1"],"c.E":"1"},"c_":{"bn":["1"],"n":["1"],"c":["1"],"c.E":"1"},"cs":{"x":["1"]},"co":{"c":["1"],"c.E":"1"},"ef":{"co":["1"],"n":["1"],"c":["1"],"c.E":"1"},"cp":{"x":["1"]},"bi":{"n":["1"],"c":["1"],"c.E":"1"},"c0":{"x":["1"]},"cf":{"c":["1"],"c.E":"1"},"cg":{"x":["1"]},"c3":{"c":["+(b,1)"],"c.E":"+(b,1)"},"bZ":{"c3":["1"],"n":["+(b,1)"],"c":["+(b,1)"],"c.E":"+(b,1)"},"a9":{"x":["+(b,1)"]},"cm":{"z":["1"],"n":["1"],"c":["1"],"c.E":"1","z.E":"1"},"i":{"b1":[],"ab":[]},"cF":{"b1":[],"ab":[]},"bM":{"b1":[],"ab":[]},"t":{"bt":[],"ab":[]},"cG":{"bt":[],"ab":[]},"bu":{"bL":[],"ab":[]},"bC":{"O":["1","2"]},"a8":{"bC":["1","2"],"O":["1","2"]},"cz":{"c":["1"],"c.E":"1"},"br":{"x":["1"]},"au":{"bC":["1","2"],"O":["1","2"]},"bY":{"b_":["1"],"dE":["1"],"n":["1"],"c":["1"]},"aU":{"bY":["1"],"b_":["1"],"dE":["1"],"n":["1"],"c":["1"]},"ch":{"aM":[],"F":[]},"dj":{"F":[]},"dJ":{"F":[]},"cI":{"ar":[]},"aT":{"bj":[]},"d5":{"bj":[]},"d6":{"bj":[]},"dH":{"bj":[]},"dG":{"bj":[]},"bB":{"bj":[]},"dD":{"F":[]},"av":{"M":["1","2"],"io":["1","2"],"O":["1","2"],"M.K":"1","M.V":"2"},"Z":{"n":["1"],"c":["1"],"c.E":"1"},"aJ":{"x":["1"]},"bl":{"n":["1"],"c":["1"],"c.E":"1"},"c8":{"x":["1"]},"aI":{"n":["a_<1,2>"],"c":["a_<1,2>"],"c.E":"a_<1,2>"},"bk":{"x":["a_<1,2>"]},"c6":{"av":["1","2"],"M":["1","2"],"io":["1","2"],"O":["1","2"],"M.K":"1","M.V":"2"},"b1":{"ab":[]},"bt":{"ab":[]},"bL":{"ab":[]},"aX":{"cl":[],"dA":[]},"cA":{"aK":[],"aD":[]},"dN":{"c":["aK"],"c.E":"aK"},"aO":{"x":["aK"]},"cr":{"aD":[]},"dZ":{"c":["aD"],"c.E":"aD"},"e_":{"x":["aD"]},"bG":{"N":[],"A":[],"L":[],"D":[]},"cc":{"N":[],"A":[],"L":[]},"dr":{"N":[],"A":[],"L":[],"D":[]},"a3":{"ah":["1"],"N":[],"A":[],"L":[]},"ca":{"u":["r"],"a3":["r"],"j":["r"],"ah":["r"],"N":[],"n":["r"],"A":[],"L":[],"c":["r"],"K":["r"]},"cb":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"]},"ds":{"u":["r"],"a3":["r"],"j":["r"],"ah":["r"],"N":[],"n":["r"],"A":[],"L":[],"c":["r"],"K":["r"],"D":[],"u.E":"r","K.E":"r"},"dt":{"u":["r"],"a3":["r"],"j":["r"],"ah":["r"],"N":[],"n":["r"],"A":[],"L":[],"c":["r"],"K":["r"],"D":[],"u.E":"r","K.E":"r"},"du":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"dv":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"dw":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"dx":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"dy":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"cd":{"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"ce":{"iu":[],"u":["b"],"a3":["b"],"j":["b"],"ah":["b"],"N":[],"n":["b"],"A":[],"L":[],"c":["b"],"K":["b"],"D":[],"u.E":"b","K.E":"b"},"dS":{"F":[]},"cJ":{"aM":[],"F":[]},"aA":{"x":["1"]},"bN":{"c":["1"],"c.E":"1"},"Y":{"F":[]},"cv":{"dQ":["1"]},"Q":{"ac":["1"]},"ay":{"b_":["1"],"jq":["1"],"dE":["1"],"n":["1"],"c":["1"]},"az":{"x":["1"]},"M":{"O":["1","2"]},"b_":{"dE":["1"],"n":["1"],"c":["1"]},"cH":{"b_":["1"],"dE":["1"],"n":["1"],"c":["1"]},"dU":{"M":["a","@"],"O":["a","@"],"M.K":"a","M.V":"@"},"dV":{"z":["a"],"n":["a"],"c":["a"],"c.E":"a","z.E":"a"},"d3":{"bf":["j<b>","a"]},"da":{"bf":["a","j<b>"]},"c7":{"F":[]},"dl":{"F":[]},"dk":{"bf":["q?","a"]},"dM":{"bf":["a","j<b>"]},"bg":{"ag":["bg"]},"r":{"a7":[],"ag":["a7"]},"aV":{"ag":["aV"]},"b":{"a7":[],"ag":["a7"]},"j":{"n":["1"],"c":["1"]},"a7":{"ag":["a7"]},"cl":{"dA":[]},"aK":{"aD":[]},"a":{"ag":["a"],"dA":[]},"d0":{"F":[]},"aM":{"F":[]},"at":{"F":[]},"cj":{"F":[]},"dc":{"F":[]},"ct":{"F":[]},"dI":{"F":[]},"bI":{"F":[]},"d7":{"F":[]},"dz":{"F":[]},"cq":{"F":[]},"cy":{"z":["1"],"n":["1"],"c":["1"],"c.E":"1","z.E":"1"},"e0":{"ar":[]},"a1":{"m1":[]},"cO":{"dK":[]},"dX":{"dK":[]},"dR":{"dK":[]},"lF":{"j":["b"],"n":["b"],"c":["b"]},"iu":{"j":["b"],"n":["b"],"c":["b"]},"m8":{"j":["b"],"n":["b"],"c":["b"]},"lD":{"j":["b"],"n":["b"],"c":["b"]},"m6":{"j":["b"],"n":["b"],"c":["b"]},"lE":{"j":["b"],"n":["b"],"c":["b"]},"m7":{"j":["b"],"n":["b"],"c":["b"]},"lz":{"j":["r"],"n":["r"],"c":["r"]},"lA":{"j":["r"],"n":["r"],"c":["r"]}}'))
A.my(v.typeUniverse,JSON.parse('{"cQ":2,"a3":1,"cH":1,"d8":2}'))
var u={v:"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00",g:' AND openfda.product_type.exact:"HUMAN PRESCRIPTION DRUG"',y:"Dextromethorphan + Triprolidine + Phenylephrine",c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",C:"The Delhi High Court quashed this notification in 2019. The government appealed, and the outcome is not recorded here.",d:"The Supreme Court left this one open in 2019, and an expert committee was still examining it in November 2021.",A:"\\b(prolonged|extended|sustained|modified|controlled|sr|er|xr|mr|cr)\\b",r:"\\bside ?-?effects?\\b|\\badverse\\b|\\b(medicines?|drugs?|tablets?|which|what|that|can|may|does) (can |may |could )?causes?\\b"}
var t=(function rtii(){var s=A.ad
return{n:s("Y"),e8:s("ag<@>"),w:s("a8<a,a>"),k:s("aU<a>"),dy:s("bg"),fu:s("aV"),O:s("n<@>"),C:s("F"),Z:s("bj"),v:s("au<b,a>"),gd:s("A"),cs:s("c<a>"),R:s("c<@>"),hb:s("c<b>"),f9:s("v<ac<O<a,@>?>>"),gL:s("v<j<j<a>>>"),E:s("v<j<a>>"),J:s("v<O<a,q>>"),gE:s("v<O<a,a>>"),X:s("v<O<a,@>>"),f:s("v<q>"),eL:s("v<+(j<a>,cl)>"),D:s("v<+(a,j<a>)>"),eW:s("v<+guess,name(p,a)>"),p:s("v<+(a,a,a)>"),cu:s("v<+(j<j<a>>,p,a?,j<a>)>"),bI:s("v<aw>"),s:s("v<a>"),G:s("v<bp>"),f7:s("v<p>"),u:s("v<r>"),o:s("v<@>"),t:s("v<b>"),T:s("c5"),m:s("L"),V:s("ap"),aU:s("ah<@>"),aX:s("N"),e6:s("j<j<a>>"),a:s("j<a>"),ej:s("j<bp>"),q:s("j<r>"),j:s("j<@>"),I:s("j<b>"),d8:s("a_<a,j<r>>"),P:s("O<a,@>"),eO:s("O<@,@>"),dv:s("J<a,a>"),gR:s("cf<O<a,@>>"),b:s("R"),K:s("q"),gT:s("op"),bQ:s("+()"),g6:s("+(b,a)"),Y:s("+(b,p)"),dL:s("+(b,b)"),bl:s("+(a,a,a)"),eu:s("aw"),F:s("aK"),bJ:s("cm<a>"),l:s("ar"),N:s("a"),L:s("a(aD)"),dG:s("a(a)"),ec:s("aa<a>"),dm:s("D"),eK:s("aM"),ak:s("bo"),dD:s("dK"),ce:s("y<j<a>>"),bv:s("y<+(a,a,a)>"),U:s("y<a>"),_:s("Q<@>"),y:s("p"),ah:s("p(j<a>)"),al:s("p(q)"),c8:s("p(+(a,a,a))"),Q:s("p(a)"),i:s("r"),z:s("@"),fO:s("@()"),x:s("@(q)"),c:s("@(q,ar)"),S:s("b"),eH:s("ac<R>?"),an:s("L?"),g:s("j<@>?"),h:s("O<a,@>?"),W:s("q?"),dk:s("a?"),A:s("a(aD)?"),d:s("bq<@,@>?"),e:s("dW?"),fQ:s("p?"),B:s("r?"),h6:s("b?"),cg:s("a7?"),r:s("a7"),H:s("~"),M:s("~()"),cA:s("~(a,@)"),as:s("~(b,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.U=J.A.prototype
B.b=J.v.prototype
B.c=J.c4.prototype
B.n=J.bD.prototype
B.a=J.aW.prototype
B.V=J.ap.prototype
B.W=J.N.prototype
B.F=A.ce.prototype
B.H=J.dB.prototype
B.r=J.bo.prototype
B.h3=new A.ec()
B.K=new A.d3()
B.t=new A.c0(A.ad("c0<0&>"))
B.v=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.L=function() {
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
B.Q=function(getTagFallback) {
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
B.M=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.P=function(hooks) {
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
B.O=function(hooks) {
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
B.N=function(hooks) {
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
B.u=function(hooks) { return hooks; }

B.k=new A.dk()
B.R=new A.dz()
B.i=new A.eP()
B.m=new A.dM()
B.S=new A.eW()
B.j=new A.eX()
B.o=new A.e0()
B.T=new A.aV(0)
B.w=new A.aV(25e6)
B.X=new A.eo(null)
B.Y=new A.ep(null)
B.a2=s([20],t.u)
B.aa=s([3,5,7],t.t)
B.ac=s([""],t.o)
B.bi=s(["amidopyrine","aminopyrine"],t.s)
B.fG=new A.t(B.bi,"G.S.R. 578(E)","1983-07-23")
B.cN=s(["phenacetin"],t.s)
B.fJ=new A.t(B.cN,"G.S.R. 578(E)","1983-07-23")
B.cy=s(["nialamide"],t.s)
B.fc=new A.t(B.cy,"G.S.R. 578(E)","1983-07-23")
B.cS=s(["practolol"],t.s)
B.fq=new A.t(B.cS,"G.S.R. 578(E)","1983-07-23")
B.cs=s(["methapyrilene"],t.s)
B.fD=new A.t(B.cs,"G.S.R. 578(E)","1983-07-23")
B.ct=s(["methaqualone"],t.s)
B.fo=new A.t(B.ct,"G.S.R. 49(E)","1984-01-31")
B.a4=s(["chloral hydrate","chloral"],t.s)
B.fd=new A.t(B.a4,"G.S.R. 304(E)","1991-06-07")
B.bX=s(["fenfluramine","dexfenfluramine"],t.s)
B.f9=new A.t(B.bX,"G.S.R. 499(E)","1998-08-14")
B.bn=s(["astemizole"],t.s)
B.ff=new A.t(B.bn,"G.S.R. 191(E)","2003-03-05")
B.dk=s(["terfenadine"],t.s)
B.fL=new A.t(B.dk,"G.S.R. 191(E)","2003-03-05")
B.cO=s(["phenformin"],t.s)
B.fi=new A.t(B.cO,"G.S.R. 780(E)","2003-10-01")
B.d0=s(["rofecoxib"],t.s)
B.fx=new A.t(B.d0,"G.S.R. 810(E)","2004-12-13")
B.ds=s(["valdecoxib"],t.s)
B.fw=new A.t(B.ds,"G.S.R. 510(E)","2005-07-28")
B.d_=s(["rimonabant"],t.s)
B.fB=new A.t(B.d_,"G.S.R. 884(E)","2009-12-11")
B.d1=s(["rosiglitazone"],t.s)
B.fg=new A.t(B.d1,"G.S.R. 910(E)","2010-11-12")
B.bv=s(["cisapride"],t.s)
B.fl=new A.t(B.bv,"G.S.R. 82(E)","2011-02-10")
B.b3=s(["sibutramine","r-sibutramine"],t.s)
B.fr=new A.t(B.b3,"G.S.R. 82(E)","2011-02-10")
B.dj=s(["tegaserod"],t.s)
B.fH=new A.t(B.dj,"G.S.R. 218(E)","2011-03-16")
B.ay=s([B.fG,B.fJ,B.fc,B.fq,B.fD,B.fo,B.fd,B.f9,B.ff,B.fL,B.fi,B.fx,B.fw,B.fB,B.fg,B.fl,B.fr,B.fH],A.ad("v<+(j<a>,a,a)>"))
B.eP=new A.i("pregnan(t|cy)","pregnancy")
B.eF=new A.i("breast ?-?feeding|lactating","breastfeeding")
B.el=new A.i("child(ren)?|baby|babies|infant|newborn|toddler|kid|[0-9]+ ?-?(month|week)s?(-| )old","child")
B.dV=new A.i("old (man|woman|lady|person)|elderly|aged","older person")
B.e6=new A.i("allergic to","allergy to a medicine")
B.az=s([B.eP,B.eF,B.el,B.dV,B.e6],A.ad("v<+(a,a)>"))
B.aH=s(["","tablet","capsule","liquid","dispersible"],t.s)
B.x=s(["vertigo","dizziness","giddiness","vomiting","nausea","itching","acidity","heartburn","bloating","flatulence","indigestion","constipation","diarrhoea","diarrhea","asthma","wheezing","phlegm","cough","allergy","hives","migraine","headache","arthritis","angina","insomnia","anxiety","depression","seizure","epilepsy","worms","fungal","pimples","anaemia","anemia","osteoporosis","swelling","fever","diabetes","hypertension","cholesterol","toothache","motion","stomach","burning","glaucoma","piles","malaria","tuberculosis","psoriasis","eczema","pneumonia"],t.s)
B.br=s(["boxed_warning"],t.s)
B.ey=new A.i("Most serious warnings",B.br)
B.cb=s(["indications_and_usage","purpose"],t.s)
B.dZ=new A.i("What it is used for",B.cb)
B.bL=s(["dosage_and_administration"],t.s)
B.ee=new A.i("Dose and how to take it",B.bL)
B.by=s(["contraindications","do_not_use"],t.s)
B.eI=new A.i("Who should not take it",B.by)
B.be=s(["adverse_reactions","stop_use"],t.s)
B.eY=new A.i("Side effects",B.be)
B.a0=s(["warnings_and_cautions","warnings","ask_doctor","ask_doctor_or_pharmacist","when_using","precautions"],t.s)
B.f1=new A.i("Warnings",B.a0)
B.bO=s(["drug_interactions"],t.s)
B.f_=new A.i("With other medicines",B.bO)
B.aJ=s(["pregnancy","pregnancy_or_breast_feeding"],t.s)
B.eX=new A.i("Pregnancy",B.aJ)
B.cL=s(["pediatric_use"],t.s)
B.e9=new A.i("Children",B.cL)
B.c3=s(["geriatric_use"],t.s)
B.f8=new A.i("Older people",B.c3)
B.cE=s(["overdosage"],t.s)
B.ej=new A.i("If too much is taken",B.cE)
B.cq=s(["mechanism_of_action"],t.s)
B.e8=new A.i("How it works",B.cq)
B.aL=s([B.ey,B.dZ,B.ee,B.eI,B.eY,B.f1,B.f_,B.eX,B.e9,B.f8,B.ej,B.e8],t.D)
B.a8=s([375],t.u)
B.fh=new A.t("esomeprazole",B.a8,"S.O. 3266(E)")
B.a3=s([250,500],t.u)
B.fn=new A.t("pantoprazole",B.a3,"S.O. 3267(E)")
B.aM=s([B.fh,B.fn],A.ad("v<+(a,j<r>,a)>"))
B.cU=s(["pulmonaryhypertension"],t.s)
B.f7=new A.i("(pulmonary|lung) (arterial )?hypertension",B.cU)
B.bf=s(["glaucoma","eyehypertension","intraocular pressure"],t.s)
B.eg=new A.i("glaucoma|(high )?eye pressure|ocular hypertension",B.bf)
B.b4=s(["lowsugar","hypoglycemia","hypoglycaemia"],t.s)
B.eo=new A.i("low (blood )?sugar|hypogly[ca]+emia",B.b4)
B.c9=s(["hypotension"],t.s)
B.eM=new A.i("low (bp|blood pressure)|hypotension",B.c9)
B.cV=s(["hypertension","hypertensive","blood pressure","lowers bp"],t.s)
B.es=new A.i("high (bp|blood pressure)|bp|blood pressure|hypertension",B.cV)
B.Z=s(["diabetes","glycemic control","glycaemic control","anti diabetic","antidiabetic","lowers blood sugar","blood glucose","oral hypoglycemic","oral hypoglycaemic","niddm"],t.s)
B.eZ=new A.i("(high )?(blood )?sugar|diabetes|diabetic",B.Z)
B.cg=s(["cholesterol","hypercholesterolemia","hypercholesterolaemia","hyperlipidemia","hyperlipidaemia","dyslipidemia","dyslipidaemia"],t.s)
B.eD=new A.i("(high )?cholesterol|lipids?",B.cg)
B.am=s(["diarrhea","diarrhoea","anti diarrhoeal","antidiarrhoeal"],t.s)
B.ez=new A.i("loose (motions?|stools?)|diarrh?oea|diarrhea",B.am)
B.bZ=s(["fever","pyrexia","antipyretic"],t.s)
B.ep=new A.i("fever|high temperature",B.bZ)
B.dt=s(["vertigo","dizziness","giddiness"],t.s)
B.eV=new A.i("dizziness|dizzy|giddiness|giddy|vertigo|head spinning|spinning head",B.dt)
B.aS=s(["vomiting","nausea","emesis","antiemetic","anti emetic"],t.s)
B.ef=new A.i("vomiting|vomit|nausea|feeling sick",B.aS)
B.ce=s(["itching","itch","pruritus","pruritic"],t.s)
B.eQ=new A.i("itching|itchy|itch",B.ce)
B.aX=s(["hyperacidity","acid damage","heartburn","reflux","gerd","gord"],t.s)
B.ec=new A.i("acidity|acid reflux|reflux|heart ?burn|gerd",B.aX)
B.ab=s(["flatulence","bloating","antiflatulent","gaseous distension"],t.s)
B.eh=new A.i("(wind|gas|bloating|bloated|flatulence)",B.ab)
B.cc=s(["indigestion","dyspepsia","dyspeptic"],t.s)
B.e5=new A.i("indigestion|dyspepsia",B.cc)
B.y=s(["constipation","laxative"],t.s)
B.eU=new A.i("constipation|constipated|hard stools?",B.y)
B.cQ=s(["piles","haemorrhoids","hemorrhoids"],t.s)
B.ev=new A.i("piles|ha?emorrhoids?",B.cQ)
B.b9=s(["rhinitis","nasal decongestant","nasal congestion","common cold"],t.s)
B.ek=new A.i("runny nose|blocked nose|stuffy nose|blocked or runny nose",B.b9)
B.ba=s(["common cold"],t.s)
B.eT=new A.i("common cold|cold",B.ba)
B.aD=s(["asthma","asthmatic","wheezing","bronchospasm"],t.s)
B.eq=new A.i("wheezing|wheeze|asthma",B.aD)
B.aE=s(["mucolytic","expectorant","bronchial secretions","sputum"],t.s)
B.eC=new A.i("phlegm|mucus|wet cough",B.aE)
B.bA=s(["cough","antitussive"],t.s)
B.f2=new A.i("cough(ing)?",B.bA)
B.d2=s(["allergy","allergic","antihistaminic","anti histaminic"],t.s)
B.eN=new A.i("allergy|allergic|allergies",B.d2)
B.dp=s(["urticaria","hives"],t.s)
B.eJ=new A.i("hives",B.dp)
B.A=s(["migraine"],t.s)
B.eW=new A.i("migraines?",B.A)
B.c6=s(["headache"],t.s)
B.e2=new A.i("headaches?",B.c6)
B.db=s(["arthritis","osteoarthritis","joint pain","joint disorders","arthritic"],t.s)
B.eK=new A.i("(joints?|knees?|hip|shoulders?|elbows?|wrists?|fingers?|ankles?) (pains?|aches?|swelling)|arthritis",B.db)
B.cG=s(["gout","gouty","hyperuricemia","hyperuricaemia","uric acid"],t.s)
B.e1=new A.i("gout|(high )?uric acid",B.cG)
B.cf=s(["muscle spasm","muscle spasms","muscular spasm","musculoskeletal","skeletal muscle","painful spasms"],t.s)
B.eR=new A.i("muscle (spasms?|cramps?|pain)",B.cf)
B.bM=s(["dysmenorrhoea","dysmenorrhea","period pain"],t.s)
B.en=new A.i("period pains?|painful periods?|menstrual (pain|cramps?)",B.bM)
B.cX=s(["menorrhagia","heavy menstrual bleeding"],t.s)
B.ea=new A.i("heavy periods?|heavy bleeding",B.cX)
B.b8=s(["abdominal pain","colic","abdominal cramps","smooth muscle spasm","antispasmodic"],t.s)
B.dU=new A.i("(stomach|abdominal|tummy|belly) (pain|ache|cramps?)|stomach ?ache",B.b8)
B.cw=s(["angina","angina pectoris","anginal"],t.s)
B.f0=new A.i("chest pain|angina",B.cw)
B.ag=s(["urinary tract infection","urinary tract infections","uti","cystitis","dysuria"],t.s)
B.e_=new A.i("burning (urine|urination|pee)|urine (infection|burning)|uti|painful urination",B.ag)
B.bH=s(["overactive bladder","urinary frequency","urinary incontinence","urge incontinence"],t.s)
B.er=new A.i("(frequent urination|overactive bladder|urine leak(ing|age)?)",B.bH)
B.au=s(["renal stones","kidney stones","urolithiasis","nephrolithiasis","renal calculi"],t.s)
B.e4=new A.i("kidney stones?",B.au)
B.bN=s(["benign prostatic hyperplasia","benign prostatic hypertrophy","bph"],t.s)
B.dT=new A.i("(enlarged )?prostate",B.bN)
B.aU=s(["insomnia","sleep disorders","hypnotic"],t.s)
B.f6=new A.i("can ?t sleep|sleepless(ness)?|insomnia|trouble sleeping|poor sleep",B.aU)
B.bl=s(["anxiety","anxiolytic"],t.s)
B.eA=new A.i("anxiety|anxious|nervousness",B.bl)
B.cR=s(["depression","depressive","antidepressant"],t.s)
B.eL=new A.i("depression|depressed|low mood",B.cR)
B.ae=s(["seizures","epilepsy","epileptic","convulsions","antiepileptic"],t.s)
B.eu=new A.i("fits|seizures?|epilepsy",B.ae)
B.ca=s(["hypothyroidism"],t.s)
B.dY=new A.i("low thyroid|underactive thyroid|hypothyroidism",B.ca)
B.c8=s(["hyperthyroidism","thyrotoxicosis"],t.s)
B.f4=new A.i("overactive thyroid|high thyroid|hyperthyroidism",B.c8)
B.aK=s(["worms","helminthic","anthelmintic","helminthiasis","roundworm","hookworm","ascariasis"],t.s)
B.eG=new A.i("worms?",B.aK)
B.dC=s(["fungal","antifungal","anti fungal","tinea","candidiasis","ringworm"],t.s)
B.em=new A.i("ring ?worm|fungal( infection)?|fungus",B.dC)
B.bc=s(["acne"],t.s)
B.f5=new A.i("pimples?|acne",B.bc)
B.cC=s(["alopecia","hair loss","baldness"],t.s)
B.et=new A.i("hair loss|hair fall|baldness",B.cC)
B.aB=s(["anaemia","anemia","iron deficiency"],t.s)
B.e0=new A.i("anaemia|anemia|low blood|low h(a?e)?moglobin|low iron",B.aB)
B.cD=s(["osteoporosis"],t.s)
B.eO=new A.i("weak bones?|osteoporosis",B.cD)
B.bx=s(["conjunctivitis"],t.s)
B.eS=new A.i("pink ?eye|red eyes?|eye infection",B.bx)
B.a5=s(["dry eye","dry eyes"],t.s)
B.eE=new A.i("dry eyes?",B.a5)
B.ci=s(["pharyngitis","tonsillitis","sore throat","throat infection"],t.s)
B.f3=new A.i("sore throat|throat (pain|infection)",B.ci)
B.cB=s(["oedema","edema","swelling","inflammation"],t.s)
B.eH=new A.i("swelling|swollen|water retention",B.cB)
B.aq=s(["neuropathic pain","neuralgia","nerve pain"],t.s)
B.ei=new A.i("nerve pain",B.aq)
B.aQ=s(["dental pain","toothache","dental"],t.s)
B.ex=new A.i("tooth ?ache|tooth pain|dental pain",B.aQ)
B.cY=s(["back pain","backache","neck pain","musculoskeletal"],t.s)
B.dX=new A.i("(back|neck) ?(pains?|aches?)",B.cY)
B.af=s(["breathlessness","dyspnoea","dyspnea","shortness of breath","bronchospasm"],t.s)
B.e7=new A.i("breathless(ness)?|short(ness)? of breath|(difficulty|difficult|trouble|problem) (in )?breathing|breathing (problems?|difficulty|trouble)|can ?t breathe",B.af)
B.bW=s(["contraception","contraceptive","prevention of pregnancy","prevent pregnancy"],t.s)
B.ed=new A.i("(prevent(ing|ion of)?|avoid(ing)?|stop(ping)?) pregnancy|pregnancy prevention|birth control|contraception|contraceptives?|family planning",B.bW)
B.cF=s(["motion sickness"],t.s)
B.e3=new A.i("travel sickness|motion sickness",B.cF)
B.aC=s(["tuberculosis","antitubercular","anti tubercular"],t.s)
B.eb=new A.i("tb|tuberculosis",B.aC)
B.cI=s(["pain","painful","analgesic"],t.s)
B.ew=new A.i("pain|painful|body ?ache|aches?",B.cI)
B.b1=s([B.f7,B.eg,B.eo,B.eM,B.es,B.eZ,B.eD,B.ez,B.ep,B.eV,B.ef,B.eQ,B.ec,B.eh,B.e5,B.eU,B.ev,B.ek,B.eT,B.eq,B.eC,B.f2,B.eN,B.eJ,B.eW,B.e2,B.eK,B.e1,B.eR,B.en,B.ea,B.dU,B.f0,B.e_,B.er,B.e4,B.dT,B.f6,B.eA,B.eL,B.eu,B.dY,B.f4,B.eG,B.em,B.f5,B.et,B.e0,B.eO,B.eS,B.eE,B.f3,B.eH,B.ei,B.ex,B.dX,B.e7,B.ed,B.e3,B.eb,B.ew],t.D)
B.bj=s(["analgin","metamizole","dipyrone"],t.s)
B.bG=s(["dextropropoxyphene","propoxyphene"],t.s)
B.bQ=s([],t.bI)
B.e=s([],t.s)
B.bR=s([],t.G)
B.d=s([],t.o)
B.z=s([],t.cu)
B.bT=s(["eye","ear","skin"],t.s)
B.c0=s(["flupentixol"],t.s)
B.fe=new A.t("tetracycline","G.S.R. 578(E)","1983-07-23")
B.fA=new A.t("oxytetracycline","G.S.R. 322(E)","1984-05-03")
B.fM=new A.t("demeclocycline","G.S.R. 322(E)","1984-05-03")
B.cv=s([B.fe,B.fA,B.fM],t.p)
B.fp=new A.t("Nimesulide + Paracetamol dispersible tablets","S.O. 2394(E)","2023-06-02")
B.fj=new A.t("Amoxicillin + Bromhexine","S.O. 2395(E)","2023-06-02")
B.fO=new A.t("Pholcodine + Promethazine","S.O. 2396(E)","2023-06-02")
B.fN=new A.t("Chlorpheniramine maleate + Dextromethorphan + Guaifenesin + Ammonium Chloride + Menthol","S.O. 2397(E)","2023-06-02")
B.fz=new A.t("Chlorpheniramine Maleate + Codeine Syrup","S.O. 2398(E)","2023-06-02")
B.fF=new A.t("Ammonium Chloride + Bromhexine + Dextromethorphan","S.O. 2399(E)","2023-06-02")
B.fP=new A.t("Bromhexine + Dextromethorphan + Ammonium Chloride + Menthol","S.O. 2400(E)","2023-06-02")
B.fK=new A.t("Dextromethorphan + Chlorpheniramine + Guaifenesin + Ammonium Chloride","S.O. 2401(E)","2023-06-02")
B.fC=new A.t("Paracetamol + Bromhexine + Phenylephrine + Chlorpheniramine + Guaifenesin","S.O. 2402(E)","2023-06-02")
B.fm=new A.t("Salbutamol + Bromhexine","S.O. 2403(E)","2023-06-02")
B.fs=new A.t("Chlorpheniramine + Codeine Phosphate + Menthol Syrup","S.O. 2404(E)","2023-06-02")
B.fb=new A.t("Phenytoin + Phenobarbitone sodium","S.O. 2405(E)","2023-06-02")
B.fv=new A.t("Ammonium Chloride 100/125/110/130 mg + Sodium Citrate 40/55/46/55 mg + Chlorpheniramine Maleate 2.5/4/3/3 mg + Menthol 0.9/1/0.9/0.5 mg syrup","S.O. 2406(E)","2023-06-02")
B.fk=new A.t("Salbutamol + Etofylline + Bromhexine","S.O. 2407(E)","2023-06-02")
B.fE=new A.t("S(+) Etodolac + Paracetamol","S.O. 3284(E)","2024-08-12")
B.ft=new A.t("Nitrofurantoin + Trimethoprim","G.S.R. 170(E)","2001-03-12")
B.fu=new A.t("Diazepam + Diphenhydramine Hydrochloride","G.S.R. 169(E)","2001-03-12")
B.fy=new A.t("Loperamide Hydrochloride + Furazolidone","G.S.R. 170(E)","2001-03-12")
B.fa=new A.t("Cyproheptadine + Lysine","G.S.R. 170(E)","2001-03-12")
B.fI=new A.t("Cyproheptadine + Peptone","G.S.R. 170(E)","2001-03-12")
B.d5=s([B.fp,B.fj,B.fO,B.fN,B.fz,B.fF,B.fP,B.fK,B.fC,B.fm,B.fs,B.fb,B.fv,B.fk,B.fE,B.ft,B.fu,B.fy,B.fa,B.fI],t.p)
B.dB=s(["tablet","capsule","dispersible","injection"],t.s)
B.dd=s(["stone","stones"],t.s)
B.dq=s(["uti","urine","urinary","burning"],t.s)
B.cT=s(["prostat"],t.s)
B.cj=s(["kidney","renal","dialysis"],t.s)
B.dn=s(["uric","gout"],t.s)
B.df=s(["sugar","diabet"],t.s)
B.bs=s(["bp","pressure","hypertens"],t.s)
B.bu=s(["cholesterol","lipid"],t.s)
B.dl=s(["thyroid"],t.s)
B.cl=s(["liver","hepat"],t.s)
B.bm=s(["appetite","hunger"],t.s)
B.bJ=s(["digest","indigest","enzyme"],t.s)
B.c2=s(["gas","bloating","flatulence"],t.s)
B.bb=s(["acidity","antacid","heartburn"],t.s)
B.cK=s(["parkinson","tremor"],t.s)
B.cr=s(["memory","dementia","alzheimer"],t.s)
B.de=s(["stroke","paralysis"],t.s)
B.bt=s(["brain","neuro"],t.s)
B.dc=s(["stomach","ulcer"],t.s)
B.cn=s(["lung","lungs","copd","bronch"],t.s)
B.cM=s(["period","menstru","bleeding"],t.s)
B.dg=s(["swelling","oedema","edema"],t.s)
B.bp=s(["bladder"],t.s)
B.c5=s(["hair","dandruff"],t.s)
B.d7=s(["scabies","lice"],t.s)
B.bd=s(["acne","pimple"],t.s)
B.dv=s(["viral","herpes","chickenpox"],t.s)
B.cu=s(["muscle"],t.s)
B.c7=s(["heart","angina"],t.s)
B.cP=s(["piles","haemorrhoid","hemorrhoid"],t.s)
B.cm=s(["loose","diarrh","motions"],t.s)
B.dw=s(["vomiting","nausea"],t.s)
B.dA=s(["worm","deworm"],t.s)
B.bo=s(["asthma","wheez","breath"],t.s)
B.bw=s(["cold","runny","sneez"],t.s)
B.bz=s(["cough"],t.s)
B.bh=s(["allergy","itching"],t.s)
B.cp=s(["malaria"],t.s)
B.di=s(["tb","tubercul"],t.s)
B.c1=s(["fungal","fungus","ringworm"],t.s)
B.bU=s(["eye","eyes"],t.s)
B.bP=s(["ear","ears"],t.s)
B.d9=s(["skin","rash"],t.s)
B.cd=s(["infection","antibiotic"],t.s)
B.du=s(["vertigo","giddi","dizz"],t.s)
B.da=s(["sleep","insomnia"],t.s)
B.bk=s(["anxiety"],t.s)
B.bE=s(["depress"],t.s)
B.c_=s(["fits","epilep","seizure"],t.s)
B.cx=s(["nerve","neuropath","tingling"],t.s)
B.bB=s(["cramp","spasm"],t.s)
B.cH=s(["pain","joint","arthritis","headache"],t.s)
B.bY=s(["fever"],t.s)
B.b_=s(["anaemia","anemia","blood","haemoglobin","hemoglobin"],t.s)
B.bq=s(["bone","bones"],t.s)
B.bg=s(["alkali","alkaly"],t.s)
B.dy=s(["weakness","energy","tonic"],t.s)
B.aT=s(["potassium citrate","citric acid","tamsulosin","allopurinol"],t.s)
B.aN=s(["nitrofurantoin","fosfomycin","disodium hydrogen","potassium citrate","flavoxate","phenazopyridine","norfloxacin","methenamine"],t.s)
B.d4=s(["tamsulosin","alfuzosin","silodosin","dutasteride","finasteride"],t.s)
B.dD=s(["sevelamer","calcium acetate","lanthanum","sodium bicarbonate","ketoanal","alpha ketoanal","calcitriol","cinacalcet","furosemide","torsemide","erythropoietin","epoetin","darbepoetin","finerenone","dapagliflozin","potassium citrate"],t.s)
B.a6=s(["febuxostat","allopurinol","colchicine","probenecid"],t.s)
B.b5=s(["metformin","glimepiride","gliclazide","glipizide","sitagliptin","vildagliptin","teneligliptin","linagliptin","dapagliflozin","empagliflozin","pioglitazone","voglibose","acarbose","insulin"],t.s)
B.d3=s(["amlodipine","cilnidipine","nifedipine","telmisartan","losartan","olmesartan","valsartan","ramipril","enalapril","lisinopril","perindopril","atenolol","metoprolol","nebivolol","bisoprolol","hydrochlorothiazide","chlorthalidone","indapamide","prazosin","clonidine"],t.s)
B.dh=s(["atorvastatin","rosuvastatin","simvastatin","fenofibrate","ezetimibe"],t.s)
B.ch=s(["thyroxine","levothyroxine","carbimazole","propylthiouracil","methimazole"],t.s)
B.dm=s(["silymarin","ursodeoxycholic","ornithin","tricholine","metadoxine"],t.s)
B.bD=s(["cyproheptadine"],t.s)
B.bI=s(["diastase","pancreatin","pepsin","enzyme"],t.s)
B.al=s(["simethicone","activated dimethicone","diastase"],t.s)
B.as=s(["pantoprazole","omeprazole","esomeprazole","rabeprazole","famotidine","magaldrate","megaldrate","dried aluminium","sucralfate 1g","sucralfate suspension"],t.s)
B.aO=s(["levodopa","carbidopa","trihexyphenidyl","pramipexole","ropinirole","rasagiline","amantadine"],t.s)
B.aV=s(["donepezil","memantine","rivastigmine","galantamine","piracetam","citicoline"],t.s)
B.dz=s(["aspirin","clopidogrel","citicoline","atorvastatin","edaravone"],t.s)
B.aj=s(["levetiracetam","phenytoin","sodium valproate","carbamazepine","citicoline","piracetam","donepezil","memantine","levodopa","cinnarizine","flunarizine","betahistine","mannitol","edaravone"],t.s)
B.b6=s(["pantoprazole","omeprazole","esomeprazole","rabeprazole","famotidine","sucralfate","dicyclomine","drotaverine","domperidone"],t.s)
B.aA=s(["salbutamol","levosalbutamol","ipratropium","tiotropium","glycopyrronium","budesonide","formoterol","acetylcysteine","theophylline","doxofylline","acebrophylline"],t.s)
B.aI=s(["tranexamic","norethisterone","norethindrone","medroxyprogesterone","mefenamic","ethamsylate"],t.s)
B.a7=s(["furosemide","torsemide","spironolactone","serratiopeptidase","trypsin"],t.s)
B.aP=s(["oxybutynin","solifenacin","tolterodine","mirabegron","flavoxate","darifenacin"],t.s)
B.b7=s(["minoxidil","finasteride","ketoconazole","biotin"],t.s)
B.bF=s(["permethrin","ivermectin","benzyl benzoate","gama benzene","crotamiton"],t.s)
B.ak=s(["benzoyl peroxide","adapalene","clindamycin","tretinoin","isotretinoin","azelaic"],t.s)
B.ah=s(["acyclovir","valacyclovir","famciclovir","oseltamivir"],t.s)
B.c4=s(["thiocolchicoside","chlorzoxazone","tizanidine","baclofen","methocarbamol","cyclobenzaprine"],t.s)
B.co=s(["aspirin","clopidogrel","isosorbide","nitroglycerin","metoprolol","bisoprolol","carvedilol","nicorandil","ranolazine","ivabradine","sacubitril","digoxin","atorvastatin"],t.s)
B.d8=s(["diosmin","calcium dobesilate","euphorbia"],t.s)
B.a9=s(["lactulose","bisacodyl","sodium picosulf","ispaghula","lactitol"],t.s)
B.b0=s(["oral rehydration","racecadotril","loperamide","zinc sulfate dispersible"],t.s)
B.cz=s(["ondansetron","domperidone","metoclopramide"],t.s)
B.a1=s(["albendazole","mebendazole","ivermectin"],t.s)
B.cZ=s(["salbutamol","levosalbutamol","ipratropium","tiotropium","budesonide","formoterol","salmeterol","fluticasone","montelukast","theophylline","etofylline","etophyllin","doxofylline","acebrophylline"],t.s)
B.aG=s(["phenylephrine","chlorpheniramine","xylometazoline","oxymetazoline","cetirizine"],t.s)
B.ap=s(["dextromethorphan","ambroxol","guaifenesin","bromhexine","levocloperastine"],t.s)
B.d6=s(["cetirizine","levocetirizine","fexofenadine","loratadine","desloratadine"],t.s)
B.at=s(["artemether","artesunate","arteether","chloroquine","hydroxychloroquine","primaquine","quinine","mefloquine"],t.s)
B.b2=s(["rifampicin","isoniazid","ethambutol","pyrazinamide"],t.s)
B.aW=s(["fluconazole","itraconazole","ketoconazole","clotrimazole","terbinafine","luliconazole","miconazole","griseofulvin"],t.s)
B.bV=s(["eye","ophthalmic","opthalmic","ocular"],t.s)
B.aw=s(["ear drop","ear solution","ear suspension"],t.s)
B.bC=s(["cutaneous","cream","ointment","lotion"],t.s)
B.bK=s(["amoxicillin","azithromycin","clarithromycin","cefixime","cefuroxime","cefpodoxime","cephalexin","cefadroxil","doxycycline","ciprofloxacin","levofloxacin","ofloxacin","norfloxacin","metronidazole","linezolid","sulfamethoxazole"],t.s)
B.dx=s(["sumatriptan","rizatriptan","zolmitriptan","naratriptan","flunarizine","propranolol","topiramate"],t.s)
B.ax=s(["betahistine","cinnarizine","prochlorperazine","meclizine","dimenhydrinate"],t.s)
B.cA=s(["zolpidem","melatonin","eszopiclone","zopiclone","nitrazepam"],t.s)
B.aZ=s(["clonazepam","alprazolam","lorazepam","diazepam","etizolam","buspirone","escitalopram","propranolol"],t.s)
B.aF=s(["escitalopram","sertraline","fluoxetine","paroxetine","venlafaxine","duloxetine","mirtazapine","amitriptyline"],t.s)
B.a_=s(["phenytoin","levetiracetam","valproate","sodium valproate","divalproex","carbamazepine","oxcarbazepine","lamotrigine","phenobarbital"],t.s)
B.an=s(["pregabalin","gabapentin","methylcobalamin","duloxetine","amitriptyline"],t.s)
B.ar=s(["dicyclomine","drotaverine","hyoscine","mebeverine","mefenamic"],t.s)
B.aR=s(["paracetamol","ibuprofen","diclofenac","aceclofenac","naproxen","etoricoxib","nimesulide","mefenamic","ketorolac","piroxicam","meloxicam","tramadol","tapentadol"],t.s)
B.cJ=s(["paracetamol"],t.s)
B.ai=s(["iron","ferrous","haematinic","folic acid"],t.s)
B.cW=s(["calcium carbonate","calcium citrate","calcium 500","vitamin d3","cholecalciferol"],t.s)
B.ad=s(["disodium hydrogen","potassium citrate"],t.s)
B.aY=s(["multivitamin","multivitamins","vitamin b-complex","b-complex","haematinic"],t.s)
B.p=new A.au([B.dd,B.aT,B.dq,B.aN,B.cT,B.d4,B.cj,B.dD,B.dn,B.a6,B.df,B.b5,B.bs,B.d3,B.bu,B.dh,B.dl,B.ch,B.cl,B.dm,B.bm,B.bD,B.bJ,B.bI,B.c2,B.al,B.bb,B.as,B.cK,B.aO,B.cr,B.aV,B.de,B.dz,B.bt,B.aj,B.dc,B.b6,B.cn,B.aA,B.cM,B.aI,B.dg,B.a7,B.bp,B.aP,B.c5,B.b7,B.d7,B.bF,B.bd,B.ak,B.dv,B.ah,B.cu,B.c4,B.c7,B.co,B.cP,B.d8,B.y,B.a9,B.cm,B.b0,B.dw,B.cz,B.dA,B.a1,B.bo,B.cZ,B.bw,B.aG,B.bz,B.ap,B.bh,B.d6,B.cp,B.at,B.di,B.b2,B.c1,B.aW,B.bU,B.bV,B.bP,B.aw,B.d9,B.bC,B.cd,B.bK,B.A,B.dx,B.du,B.ax,B.da,B.cA,B.bk,B.aZ,B.bE,B.aF,B.c_,B.a_,B.cx,B.an,B.bB,B.ar,B.cH,B.aR,B.bY,B.cJ,B.b_,B.ai,B.bq,B.cW,B.bg,B.ad,B.dy,B.aY],A.ad("au<j<a>,j<a>>"))
B.dO={"What it is used for":0,"How it works":1,"Side effects":2,"Who should not take it":3}
B.dr=s(["Medical uses","Medical use","Uses","Indications"],t.s)
B.ck=s(["Mechanism of action","Mechanism"],t.s)
B.av=s(["Side effects","Adverse effects","Side-effects"],t.s)
B.ao=s(["Contraindications"],t.s)
B.dF=new A.a8(B.dO,[B.dr,B.ck,B.av,B.ao],A.ad("a8<a,j<a>>"))
B.dH=new A.au([4379,u.C,4429,u.C,4471,u.C,4472,u.C,4479,u.C,4532,u.d,4689,u.d],t.v)
B.dN={"2018-09-07":0,"2019-01-11":1,"2024-08-02":2,"2026-06-11":3}
B.dK=new A.au([4379,"Aceclofenac + Paracetamol + Rabeprazole",4380,"Nimesulide + Diclofenac",4381,"Nimesulide + Cetirizine + Caffeine",4382,"Nimesulide + Tizanidine",4383,"Paracetamol + Cetirizine + Caffeine",4384,"Diclofenac + Tramadol + Chlorzoxazone",4385,"Dicyclomine + Paracetamol + Domperidone",4386,"Diclofenac + Tramadol + Paracetamol",4387,"Diclofenac + Paracetamol + Chlorzoxazone + Famotidine",4388,"Naproxen + Paracetamol",4389,"Nimesulide + serratiopeptidase",4390,"Paracetamol + Diclofenac + Famotidine",4391,"Nimesulide + Pitofenone + Fenpiverinium + benzyl alcohol",4392,"Omeprazole + Paracetamol + Diclofenac",4393,"Nimesulide + Paracetamol injection",4394,"Tamsulosin + Diclofenac",4395,"Paracetamol + Phenylephrine + Chlorpheniramine + Dextromethorphan + Caffeine",4396,"Diclofenac + Zinc Carnosine",4397,"Diclofenac + paracetamol + chlorpheniramine maleate + magnesium trisilicate",4398,"Paracetamol + Pseudoephedrine + Cetirizine",4399,"Phenylbutazone + Sodium Salicylate",4400,"Lornoxicam + Paracetamol + Trypsin",4401,"Paracetamol + Mefenamic Acid + Ranitidine + Dicyclomine",4402,"Nimesulide + Dicyclomine",4403,"Heparin + Diclofenac",4404,"Glucosamine + Methyl Sulfonyl Methane + Vitamin D3 + Manganese + Boron + Copper + Zinc",4405,"Paracetamol + Tapentadol",4406,"Tranexamic Acid + Proanthocyanidin",4407,"Lornoxicam + Paracetamol + Tramadol",4408,"Lornoxicam + Paracetamol + Serratiopeptidase",4409,"Diclofenac + Paracetamol + Magnesium trisilicate",4410,"Paracetamol + Domperidone + Caffeine",4412,"combikit of 3 tablets of Serratiopeptidase (enteric coated 20000 units) + Diclofenac Potassium & 2 tablets of Doxycycline",4413,"Nimesulide + Paracetamol suspension",4414,"Aceclofenac + Paracetamol + Famotidine",4415,"Aceclofenac + Zinc Carnosine",4416,"Paracetamol + Disodium Hydrogen Citrate + Caffeine",4417,"Paracetamol + DL Methionine",4418,"Disodium Hydrogen citrate + Paracetamol",4419,"Paracetamol + Caffeine + Codeine Phosphate",4420,"Aceclofenac (SR) + Paracetamol",4421,"Diclofenac + Paracetamol injection",4422,"Azithromycin + Cefixime",4423,"Amoxicillin + Dicloxacillin",4424,"Azithromycin + Levofloxacin",4425,"Cefixime + Linezolid",4426,"Amoxicillin + Cefixime + Potassium Clavulanic Acid",4427,"Ofloxacin + Nitazoxanide",4428,"Cefpodoxime Proxetil + Levofloxacin",4429,"Combikit of Azithromycin, Secnidazole and Fluconazole",4430,"Levofloxacin + Ornidazole + Alpha Tocopherol Acetate",4431,"Nimorazole + Ofloxacin",4432,"Azithromycin + ofloxacin",4433,"Amoxicillin + Tinidazole",4434,"Doxycycline + Serratiopeptidase",4435,"Cefixime + levofloxacin",4436,"Ofloxacin + Metronidazole + Zinc Acetate",4437,"Diphenoxylate + Atropine + Furazolidone",4438,"Combikit of Fluconazole Tablet, Azithromycin Tablet and Ornidazole Tablets",4439,"Ciprofloxacin + Phenazopyridine",4440,"Amoxicillin + Dicloxacillin + Serratiopeptidase",4441,"Azithromycin + Cefpodoxime",4442,"Lignocaine + Clotrimazole + Ofloxacin + Beclomethasone",4443,"Cefuroxime + Linezolid",4444,"Ofloxacin + Ornidazole + Zinc bisglycinate",4445,"Metronidazole + Norfloxacin",4446,"Ciprofloxacin + Fluticasone + Clotrimazole + Neomycin",4447,"Metronidazole + Tetracycline",4448,"Cephalexin + Neomycin + Prednisolone",4449,"Azithromycin + Ambroxol",4450,"Cilnidipine + Metoprolol succinate + Metoprolol tartrate",4451,"L-Arginine + Sildenafil",4452,"Atorvastatin + Vitamin D3 + Folic acid + Vitamin B12 + Pyridoxine",4453,"Metformin + Atorvastatin",4454,"Clindamycin + Telmisartan",4455,"Olmesartan + Hydrochlorothiazide + Chlorthalidone",4456,"L-5- Methyltetrahydrofolate calcium + Escitalopram",4457,"Paracetamol + Promethazine",4458,"Betahistine + Ginkgo Biloba Extract + Vinpocetine + Piracetam",4459,"Cetirizine + Diethyl Carbamazine",4460,"Doxylamine + Pyridoxine + Mefenamic Acid + Paracetamol",4461,"Drotaverine + Clidinium + Chlordiazepoxide",4462,"Flupentixol + Escitalopram",4463,"Gabapentin + Mecobalamin + Pyridoxine + Thiamine",4464,"Imipramine + Chlordiazepoxide + Trifluoperazine + Trihexyphenidyl",4465,"Chlorpromazine + Trihexyphenidyl",4466,"Ursodeoxycholic Acid + Silymarin",4467,"Metformin 1000/ 1000/ 500/ 500 mg + Pioglitazone 7.5/ 7.5/ 7.5/ 7.5 mg + Glimepiride 1/ 2/ 1/ 2 mg",4468,"Gliclazide 80 mg + Metformin 325 mg",4469,"Voglibose + Metformin + Chromium Picolinate",4470,"Pioglitazone 7.5/ 7.5 mg + Metformin 500/ 1000 mg",4471,"Glimepiride 1mg/ 2mg/ 3mg + Pioglitazone 15mg/ 15mg/ 15mg + Metformin 1000mg/ 1000mg/ 1000mg",4472,"Glimepiride 1mg/ 2mg + Pioglitazone 15mg/ 15mg + Metformin 850mg/ 850mg",4473,"Metformin 850mg + Pioglitazone 7.5 mg + Glimepiride 2mg",4474,"Metformin 850mg + Pioglitazone 7.5 mg + Glimepiride 1mg",4475,"Metformin 500mg/ 500mg + Gliclazide SR 30mg/ 60mg + Pioglitazone 7.5mg/ 7.5mg",4476,"Voglibose + Pioglitazone + Metformin",4477,"Metformin + Bromocriptine",4478,"Metformin + Glimepiride + Methylcobalamin",4479,"Pioglitazone 30 mg + Metformin 500 mg",4480,"Glipizide 2.5mg + Metformin 400 mg",4481,"Pioglitazone 15 mg + Metformin 850 mg",4482,"Metformin ER + Gliclazide MR + Voglibose",4483,"Chromium Polynicotinate + Metformin",4484,"Metformin + Gliclazide + Pioglitazone + Chromium Polynicotinate",4485,"Metformin + Gliclazide + Chromium Polynicotinate",4486,"Metformin (sustained release) 500mg + Pioglitazone 15 mg + Glimepiride 3mg",4487,"Metformin (SR) 500mg + Pioglitazone 5mg",4488,"Chloramphenicol + Beclomethasone + Clotrimazole + Lignocaine",4489,"Chloramphenicol + Ofloxacin + Lignocaine + Glycerine and Propylene glycol",4490,"Chloramphenicol + Lignocaine + Betamethasone + Clotrimazole + Ofloxacin + Antipyrine",4491,"Ofloxacin + Clotrimazole + Betamethasone + Lignocaine",4492,"Gentamicin Sulphate + Clotrimazole + Betamethasone + Lignocaine",4493,"Ofloxacin + Clotrimazole + Beclomethasone + Lignocaine",4494,"Beclomethasone + Clotrimazole + Chloramphenicol + Gentamicin + Lignocaine ear drop",4495,"Flunarizine + Paracetamol + Domperidone",4496,"Rabeprazole + Zinc carnosine",4497,"Magaldrate + Famotidine + Simethicone",4498,"Cyproheptadine + Thiamine",4499,"Magaldrate + Ranitidine + Pancreatin + Domperidone",4500,"Ranitidine + Magaldrate + Simethicone",4501,"Magaldrate + Papain + Fungal diastase + Simethicone",4502,"Rabeprazole + Zinc + Domperidone",4503,"Famotidine + Oxytacaine + Magaldrate",4504,"Ranitidine + Domperidone + Simethicone",4505,"Alginic Acid + Sodium Bicarbonate + Dried Aluminium Hydroxide + Magnesium Hydroxide",4506,"Clidinium + Paracetamol + Dicyclomine + Activated Dimethicone",4507,"Furazolidone + Metronidazole + Loperamide",4508,"Rabeprazole + Diclofenac + Paracetamol",4509,"Ranitidine + Magaldrate",4510,"Norfloxacin + Metronidazole + Zinc Acetate",4511,"Zinc Carnosine + Oxetacaine",4512,"Oxetacaine + Magaldrate + Famotidine",4513,"Pantoprazole (as Enteric Coated Tablet) + Zinc Carnosine (as Film Coated Tablets)",4514,"Zinc Carnosine + Magnesium Hydroxide + Dried Aluminium Hydroxide + Simethicone",4515,"Zinc Carnosine + Sucralfate",4516,"Mebeverine & Inner HPMC capsule (Streptococcus Faecalis + Clostridium butyricum + Bacillus mesentricus + Lactic Acid Bacillus)",4517,"Clindamycin + Clotrimazole + Lactic Acid Bacillus",4518,"Sildenafil + Estradiol Valerate",4519,"Clomifene Citrate + Ubidecarenone + Zinc + Folic Acid + Methylcobalamin + Pyridoxine + Lycopene + Selenium + Levocarnitine Tartrate + L-Arginine",4520,"Thyroxine + Pyridoxine + Folic Acid",4521,"Gentamicin + Dexamethasone + Chloramphenicol + Tobramycin + Ofloxacin",4522,"Dextromethorphan + Levocetirizine + Phenylephrine + Zinc",4523,"Nimesulide + Loratadine + Phenylephrine + Ambroxol",4524,"Bromhexine + Phenylephrine + Chlorpheniramine Maleate",4525,"Dextromethorphan + Bromhexine + Guaifenesin",4526,"Paracetamol + Loratadine + Phenylephrine + Dextromethorphan + Caffeine",4527,"Nimesulide + Phenylephrine + Caffeine + Levocetirizine",4528,"Azithromycin + Acebrophylline",4529,"Diphenhydramine + Terpine + Ammonium Chloride + Sodium Chloride + Menthol",4530,"Nimesulide + Paracetamol + Cetirizine + Phenylephrine",4531,"Paracetamol + Loratadine + Dextromethorphan + Pseudoephedrine + Caffeine",4532,"Chlorpheniramine Maleate + Ammonium Chloride + Sodium Citrate",4533,"Cetirizine + Phenylephrine + Paracetamol + Zinc Gluconate",4534,"Ambroxol + Guaifenesin + Ammonium Chloride + Phenylephrine + Chlorpheniramine Maleate + Menthol",4535,"Dextromethorphan + Bromhexine + Chlorpheniramine maleate + Guaifenesin",4536,"Levocetirizine + Ambroxol + Phenylephrine + Guaifenesin",4537,"Dextromethorphan + Chlorpheniramine + Chlorpheniramine maleate",4538,"Cetirizine + Ambroxol + Guaifenesin + Ammonium chloride + Phenylephrine + Menthol",4539,"Chlorpheniramine + Phenylephrine + Caffeine",4540,u.y,4541,"Terpin hydrate + Dextromethorphan + Menthol",4542,"Dextromethorphan + Phenylephrine + Zinc Gluconate + Menthol",4543,"Chlorpheniramine + Codeine + Sodium citrate + Menthol syrup",4544,"Enrofloxacin + Bromhexine",4545,"Bromhexine + Dextromethorphan + Phenylephrine + Menthol",4546,"Levofloxacin + Bromhexine",4547,"Levocetirizine + Ranitidine",4548,"Levocetirizine + Phenylephrine + Ambroxol + Guaifenesin + Paracetamol",4549,"Cetirizine + Dextromethorphan + Phenylephrine + Zinc gluconate + Paracetamol + Menthol",4550,"Paracetamol + Pseudoephedrine + Dextromethorphan + Cetirizine",4551,"Diphenhydramine + Guaifenesin + Ammonium chloride + Bromhexine",4552,"Chlorpheniramine + Dextromethorphan + Phenylephrine + Paracetamol",4553,"Dextromethorphan + Promethazine",4554,"Diethylcarbamazine Citrate + Cetirizine + Guaifenesin",4555,"Pseudoephedrine + Dextromethorphan + Cetirizine",4556,"Chlorpheniramine + Phenylephrine + Dextromethorphan + Menthol",4557,"Ambroxol + Terbutaline + Dextromethorphan",4558,"Dextromethorphan + Chlorpheniramine + Guaifenesin",4559,"Terbutaline + Bromhexine + Guaifenesin + Dextromethorphan",4560,u.y,4561,"Paracetamol + Dextromethorphan + Chlorpheniramine",4562,"Pholcodine + Phenylephrine + Promethazine",4563,"Codeine + Levocetirizine + Menthol",4564,"Dextromethorphan + Ambroxol + Guaifenesin + Phenylephrine + Chlorpheniramine",4565,"Cetirizine + Phenylephrine + Dextromethorphan + Menthol",4566,"Roxithromycin + Serratiopeptidase",4567,"Paracetamol + Phenylephrine + Triprolidine",4568,"Acetaminophen + Loratadine + Ambroxol + Phenylephrine",4569,"Cetirizine + Acetaminophen + Dextromethorphan + Phenylephrine + Zinc gluconate",4570,"Diphenhydramine + Guaifenesin + Bromhexine + Ammonium Chloride + Menthol",4571,"Cetirizine + Dextromethorphan + Zinc Gluconate + Menthol",4572,"Paracetamol + Phenylephrine + Desloratadine + Zinc Gluconate + Ambroxol",4573,"Levocetirizine + Montelukast + Acebrophylline",4574,"Dextromethorphan + Phenylephrine + Ammonium chloride + Menthol",4575,"Dextromethorphan + Bromhexine + Guaifenesin + Menthol",4576,"Acrivastine + Paracetamol + Caffeine + Phenylephrine",4577,"Naphazoline + Carboxy Methyl cellulose + Menthol + Camphor + Phenylephrine",4578,"Dextromethorphan + Cetirizine",4579,"Nimesulide + Paracetamol + Levocetirizine + Phenylephrine + Caffeine",4580,"Terbutaline + Ambroxol + Guaifenesin + Zinc + Menthol",4581,"Codeine + Chlorpheniramine + Alcohol syrup",4582,"Dextromethorphan + Phenylephrine + Guaifenesin + Triprolidine",4583,"Diethylcarbamazine + Cetirizine + Ambroxol",4584,"Ethylmorphine + Noscapine + Chlorpheniramine Maleate",4585,"Cetirizine + Dextromethorphan + Ambroxol",4586,"Ambroxol + Guaifenesin + Phenylephrine + Chlorpheniramine",4587,"Paracetamol + Phenylephrine + Chlorpheniramine + Zinc Gluconate",4588,"Dextromethorphan + Phenylephrine + Cetirizine + Paracetamol + Caffeine",4589,"Levocetirizine + Dextromethorphan + Zinc",4590,"Paracetamol + Phenylephrine + Levocetirizine + Caffeine",4591,"Chlorpheniramine + Ammonium Chloride + Sodium Chloride",4592,"Paracetamol + Dextromethorphan + Bromhexine + Phenylephrine + Diphenhydramine",4593,"Salbutamol + Bromhexine + Guaifenesin + Menthol",4594,"Chlorpheniramine + Ammonium Chloride + Noscapine + Sodium Citrate",4595,"Cetirizine + Dextromethorphan + Bromhexine + Guaifenesin",4596,"Diethylcarbamazine + Chlorpheniramine + Guaifenesin",4597,"Ketotifen + Cetirizine",4598,"Terbutaline + Bromhexine + Etofylline",4599,"Ketotifen + Theophylline",4600,"Ambroxol + Salbutamol + Theophylline",4601,"Cetirizine + Nimesulide + Phenylephrine",4602,"Chlorpheniramine + Phenylephrine + Paracetamol + Zinc Gluconate",4603,"Acetaminophen + Guaifenesin + Dextromethorphan + Chlorpheniramine",4604,"Cetirizine + Dextromethorphan + Phenylephrine + Tulsi",4605,"Cetirizine + Phenylephrine + Paracetamol + Ambroxol + Caffeine",4606,"Guaifenesin + Dextromethorphan",4607,"Levocetirizine + Paracetamol + Phenylephrine + Caffeine",4608,"Ketotifen + Levocetirizine",4609,"Paracetamol + Levocetirizine + Phenylephrine + Zinc Gluconate",4610,"Paracetamol + Phenylephrine + Triprolidine + Caffeine",4611,"Caffeine + Paracetamol + Phenylephrine + Cetirizine",4612,"Dextromethorphan + Phenylephrine + Guaifenesin",4613,"Ambroxol + Levocetirizine + Phenylephrine + Guaifenesin + Menthol",4614,"Pseudoephedrine + Cetirizine",4615,"Dextromethorphan + Chlorpheniramine + Ammonium Chloride + Menthol",4617,"Salbutamol + Aminophylline + Guaifenesin",4618,"Salbutamol + Theophylline + Bromhexine",4619,"Chlorpheniramine + Dextromethorphan + Guaifenesin + Phenylephrine",4620,"Caffeine + Paracetamol + Chlorpheniramine",4621,"Ammonium Chloride + Dextromethorphan + Cetirizine + Menthol",4622,"Dextromethorphan + Paracetamol + Cetirizine + Phenylephrine",4623,"Chlorpheniramine + Terpin + Antimony Potassium Tartrate + Ammonium chloride + Sodium Citrate + Menthol",4624,"Terbutaline Sulphate + Etofylline + Ambroxol",4625,"Paracetamol + Codeine + Chlorpheniramine",4626,"Paracetamol + Pseudoephedrine + Cetirizine + Caffeine",4627,"Chlorpheniramine + Ammonium Chloride + Menthol",4628,"N-Acetyl Cysteine + Ambroxol + Phenylephrine + Levocetirizine",4629,"Dextromethorphan + Phenylephrine + Triprolidine + Menthol",4630,"Salbutamol + Cetirizine + Ambroxol",4631,"Dextromethorphan + Phenylephrine + Bromhexine + Guaifenesin + Chlorpheniramine",4632,"Nimesulide + Cetirizine + Phenylephrine",4633,"Naphazoline + Chlorpheniramine + Zinc Sulphate + Boric Acid + Sodium Chloride + Chlorobutol",4634,"Dextromethorphan + Phenylephrine + Guaifenesin + Cetirizine + Acetaminophen",4635,"Guaifenesin + Bromhexine + Chlorpheniramine + Paracetamol",4636,"Chlorpheniramine + Ammonium Chloride + Chloroform + Menthol",4637,"Salbutamol + Choline Theophyllinate + Ambroxol",4638,"Pseudoephedrine + Bromhexine",4639,"Cetirizine + Phenylephrine + Paracetamol + Caffeine + Nimesulide",4640,"Dextromethorphan + Cetirizine + Guaifenesin + Ammonium Chloride",4641,"Ambroxol + Salbutamol + Choline Theophyllinate + Menthol",4642,"Paracetamol + Chlorpheniramine + Ambroxol + Guaifenesin + Phenylephrine",4643,"Chlorpheniramine + Vasaka + Tolubalsam + Ammonium Chloride + Sodium Citrate + Menthol",4644,"Bromhexine + Cetirizine + Phenylephrine + Guaifenesin + Menthol",4645,"Dextromethorphan + Ambroxol + Ammonium Chloride + Chlorpheniramine + Menthol",4646,"Dextromethorphan + Phenylephrine + Cetirizine + Zinc + Menthol",4647,"Terbutaline + N-Acetyl L- Cysteine + Guaifenesin",4648,"Calcium Gluconate + Levocetirizine",4649,"Paracetamol + Levocetirizine + Pseudoephedrine",4650,"Salbutamol + Choline Theophyllinate + Carbocisteine",4651,"Chlorpheniramine + Vitamin C",4652,"Calcium Gluconate + Chlorpheniramine + Vitamin C",4653,"Chlorpheniramine + Paracetamol + Pseudoephedrine + Caffeine",4654,"Guaifenesin + Bromhexine + Chlorpheniramine + Phenylephrine + Paracetamol + Serratiopeptidase (as enteric coated granules)10000 SP Units",4655,"Paracetamol + Pheniramine",4656,"Betamethasone + Fusidic Acid + Gentamicin + Tolnaftate + Iodochlorhydroxyquinoline(ICHQ)",4657,"Clobetasol + Ofloxacin + Miconazole + Zinc Sulphate",4658,"Clobetasol + Gentamicin + Miconazole + Zinc Sulphate",4659,"Levocetirizine + Ambroxol + Phenylephrine + Paracetamol",4660,"Permethrin + Cetrimide + Menthol",4661,"Beclomethasone + clotrimazole + neomycin + iodochlorohydroxyquinone",4662,"Neomycin + Doxycycline",4663,"Ciprofloxacin + Fluocinolone + Clotrimazole + Neomycin + Chlorocresol",4664,"Clobetasol + Ofloxacin + Ketoconazole + Zinc Sulphate",4665,"Betamethasone + Gentamicin + Tolnaftate + Iodochlorhydroxyquinoloine",4666,"Clobetasol + Gentamicin + Tolnaftate + Iodochlorhydroxyquinone + Ketoconazole",4667,"Allantoin + Dimethicone + Urea + Propylene + Glycerin + Liquid paraffin",4668,"Acriflavine + Thymol + Cetrimide",4669,"Betamethasone + Neomycin + Tolnaftate + Iodo Chloro Hydroxy Quinoline + Chlorocresol",4670,"clobetasol + Neomycin + Miconazole + Clotrimazole",4671,"Ketoconazole + Tea Tree oil + Allantoin + zinc Oxide + Aloe Vera + Jojoba oil + Lavender oil + Soap noodles",4672,"Clobetasol + Ofloxacin + Ornidazole + Terbinafine",4673,"Clobetasol + Neomycin + Miconazole + Zinc Sulphate",4674,"Beclomethasone + Neomycin + Tolnaftate + Iodochlorhydroxyquinoline + Chlorocresol",4675,"Betamethasone + Gentamicin + Zinc Sulphate + Clotrimazole + Chlorocresol",4676,"Borax + Boric acid + Naphazoline + Menthol + Camphor + methyl hydroxy benzoate",4677,"Bromhexine + Dextromethorphan",4678,"Dextromethorphan + Chlorpheniramine + Bromhexine",4679,"Menthol + Anesthetic Ether",4680,"Dextromethorphan + Chlorpheniramine + Ammonium Chloride + Sodium Citrate + Menthol",4681,"Ergotamine Tartrate + Belladonna dry extract + Caffeine + Paracetamol",4682,"Gliclazide 40mg + Metformin 400mg",4683,"Paracetamol + Ambroxol + Phenylephrine + Chlorpheniramine",4684,"Ofloxacin + Ornidazole suspension",4685,"Albuterol + Etofylline + Bromhexine + Menthol",4686,"Albuterol + Bromhexine + Theophylline",4688,"Paracetamol + Phenylephrine + Levocetirizine + Sodium Citrate",4689,"Paracetamol + Propyphenazone + Caffeine",4690,"Guaifenesin + Diphenhydramine + Bromhexine + Phenylephrine",4691,"Dried Aluminum Hydroxide Gel + Propantheline + Diazepam",4692,"Bromhexine + Phenylephrine + Chlorpheniramine + Paracetamol",4693,"Beclomethasone + Clotrimazole + Gentamicin + Iodochlorhydroxyquinoline",4694,"Telmisartan + Metformin",4695,"Ammonium Citrate + Vitamin B 12 + Folic Acid + Zinc Sulphate",4696,"Levothyroxine + Pyridoxine + Nicotinamide",4697,"Benfotiamine + Metformin",4698,"Thyroid + Thiamine + Riboflavin + Pyridoxine + Calcium Pantothenate + Tocopheryl Acetate + Nicotinamide",4699,"Ascorbic Acid + Manadione Sodium Bisulphate + Rutin + Dibasic Calcium Phosphate + Adrenochrome mono Semicarbazone",4700,"Phenylephrine + Chlorpheniramine + Paracetamol + Bromhexine + Caffeine",4701,"Clotrimazole + Beclomethasone + Lignocaine + Ofloxacin + Acetic Acid + Sodium Methyl Paraben + Propyl Paraben",4702,"Nimesulide + Levocetirizine",4703,"Ofloxacin + Ornidazole injection",4704,"Gemifloxacin + Ambroxol",4705,"Glucosamine + Ibuprofen"],t.v)
B.dJ=new A.au([180,"5-bromosalicyl- 4-chloranilide + Salicylic acid",181,"Activated charcoal + Fungal diastase + Lactic acid",182,"Allobarbitone + Phospho-dimethyl-isopropyl-pyrazolone",183,"Artesunate + Arteether + Artemether",184,"Atorvastatin + Acetyl Salicylic acid + Caffeine",185,"Chlormezanone + Paracetamol + Diclofenac sodium",186,"Chlormezanone + Paracetamol + Ibuprofen",187,"Chlorzoxazone + Ibuprofen + Paracetamol + Diclofenac + Oxyphenbutazone + Magnesium Hydroxide",188,"Chlorzoxazone + Paracetamol + Ibuprofen + Diclofenac sodium",189,"Ciprofloxacin + Tinidazole + Dicyclomine",190,"Dicyclomine + Dextromethorphan + Paracetamol",191,"Dicyclomine + Paracetamol + Chlordiazepoxide",192,"Dicyclomine + Paracetamol + Phenylisopropyl Pyrazolone",193,"Dicyclomine + Serratiopeptidase",194,"Ibuprofen + Colchicine",195,"Ibuprofen + Dextropropoxyphene + Paracetamol",196,"Ibuprofen + Paracetamol + Colchicine",197,"Ibuprofen + Paracetamol + Magnesium Trisilicate",198,"Mebeverine + Alprazolam",199,"Mecobalamin + Methenamine mandelate",200,"Norfloxacin + Tinidazole + Dicyclomine",201,"Norfloxacin + Tinidazole + Loperamide",202,"Ondansetron + Paracetamol",203,"Paracetamol + Alprazolam",204,"Paracetamol + Diclofenac Sodium + Amoxicillin + Cloxacillin + Pantoprazole + Lactic Acid Bacillus + Serratiopeptidase",205,"Paracetamol + Diclofenac sodium + Magnesium Trisilicate + Chlorpheniramine Maleate",206,"Paracetamol + Ketoprofen + Dextropropoxyphene",207,"Ranitidine + Dicyclomine + Clidinium Bromide",208,"Ranitidine + Omeprazole",209,"Acriflavine + Gentian violet + Brilliant green",210,"Allantoin + Triclosan + Vitamin E + Zinc Oxide",211,"Allantoin + Vitamin E + Camellia Sinensis",212,"Atorvastatin + Omega 3 Fatty Acid 250mg",213,"Atorvastatin + Ubidecarenone",214,"Cefixime + Lactobacillus + Clavulanic Acid",215,"Cefixime + Ornidazole",216,"Ceftriaxone + Vancomycin",217,"Cefuroxime + Ornidazole",218,"Diclofenac + Pitofenone Hydrochloride + Fenpiverinium Bromide + Paracetamol",219,"Dicyclomine + Paracetamol + Dextropropoxyphene + Chlordiazepoxide",220,"Dicyclomine + Paracetamol + Dimethylpolysiloxane",221,"Dicyclomine + Paracetamol + Simethicone",222,"Doxycycline + Tinidazole",223,"Drotaverine + Omeprazole",224,"Fenpiverinium Bromide + Diclofenac Sodium + Pitofenone Hydrochloride",225,"Glucosamine + Ascorbic Acid",226,"Glucosamine + Boswellia Serrata",227,"Glucosamine + Calcium Carbonate",228,"Glucosamine + Cetyl Myristate Oleate",229,"Glucosamine + Chondroitin sulphate + Methyl sulfonyl methane",230,"Glucosamine + Chondroitin sulphate + Vitamin C + Manganese sulphate",231,"Glucosamine + Chondroitin + Vitamin C + Vitamin E + Manganese",232,"Glucosamine + Chondroitin + Vitamin C",233,"Glucosamine + Chondroitin + Vitamin C + Vitamin E + Manganese sulphate + Sodium borate + Selenium dioxide",234,"Glucosamine + Cholecalciferol + Manganese + Ascorbic acid",235,"Glucosamine + Manganese",236,"Glucosamine + Mecobalamin + Dimethyl Sulfone",237,"Glucosamine + Mecobalamin",238,"Glucosamine + Mecobalamin + Milk calcium",239,"Glucosamine + Methyl sulfonyl methane",240,"Glucosamine + Methyl sulfonyl methane + Cetyl Myristate",241,"Glucosamine + Vitamin C + Calcium + Methyl Sulfonyl Methane + Chondroitin + Manganese",242,"Glucosamine + Vitamin C + Vitamin E + Chondroitin sulphate + Methyl sulfonyl methane + Manganese sulphate",243,"Glucosamine sulphate + Chondroitin sulphate + Vitamin E + Manganese",244,"Glucosamine + Calcium + Vitamin D3",245,"Ornidazole + Doxycycline",246,"Ornidazole + Fluconazole + Azithromycin",247,"Propranolol + Hydralazine",248,"Propranolol + Hydrochlorothiazide + Dihydralazine",249,"Ranitidine + Dicyclomine + Nimesulide",250,"Ranitidine + Dicycloverine + Simethicone",251,"Ranitidine + Drotaverine",252,"Telmisartan + Ramipril + Hydrochlorothiazide",253,"Ibuprofen + Paracetamol + Phenylephrine + Chlorpheniramine maleate",254,"Nimesulide + Phenylephrine + Chlorpheniramine maleate + Caffeine",255,"Nimesulide + Pitofenone + Fenpiverinium Bromide",256,"Nimesulide + Pseudoephedrine + Cetirizine",257,"Ofloxacin + Diclofenac + Lignocaine",258,"Ondansetron + Omeprazole",259,"Hydrochlorothiazide + Ramipril + Losartan Potassium"],t.v)
B.dG=new A.au([3285,"Amylase + Protease + Glucoamylase + Pectinase + Alpha Galactosidase + Lactase + Beta-Gluconase + Cellulase + Lipase + Bromelain + Xylanase + Hemicellulase + Malt diastase + Invertase + Papain",3286,"Antimony Potassium Tartrate + Dried Ferrous Sulphate",3287,"Benfotiamine + Silymarin + L-Ornithine L-aspartate + Sodium Selenite + Folic acid + Pyridoxine hydrochloride",3288,"Bismuth Ammonium Citrate + Papain",3289,"Cyproheptadine HCl + Thiamine HCl + Riboflavine + Pyridoxine HCl + Niacinamide",3290,"Cyproheptadine Hydrochloride + Tricholine Citrate + Thiamine Hydrochloride + Riboflavine + Pyridoxine Hydrochloride",3291,"Rabeprazole Sodium (As enteric coated tablet) + Clidinium Bromide + Dicyclomine HCl + Chlordiazepoxide",3292,"Fungal Diastase + Papain + Nux vomica Tincture + Cardamom Tincture + Casein Hydrolysed + Alcohol",3293,"Mefenamic Acid + Paracetamol Injection",3294,"Omeprazole Magnesium + Dicyclomine HCl",3295,"S-adenosyl methionine + Metadoxine + Ursodeoxycholic acid + L-Methylfolate Calcium eq. to L-Methylfolate + Choline bitartrate + Silymarin + L-ornithine L- aspartate + Inositol + Taurine",3296,"Silymarin + Thiamine Mononitrate + Riboflavin + Pyridoxine HCl + Niacinamide + Calcium pantothenate + Vitamin B12",3297,"Silymarin + Pyridoxine HCl + Cyanocobalamin + Niacinamide + Folic Acid",3298,"Silymarin + Vitamin B6 + Vitamin B12 + Niacinamide + Folic acid + Tricholine Citrate",3299,"Sodium Citrate + Citric Acid Monohydrate Flavored with Cardamom Oil, Caraway Oil, Cinnamon Oil, Clove Oil, Ginger Oil + Alcohol",3300,"Sucralfate + Aceclofenac",3301,"Sucralfate + Domperidone + Dimethicone",3302,"Sucralfate + Domperidone",3303,"Tincture Ipecacuanha + Tincture Urgenia + Camphorated Opium Tincture + Aromatic Spirit of Ammonia + Chloroform + Alcohol",3304,"Ursodeoxycholic Acid + Metformin HCl",3305,"Weak Ginger tincture + Aromatic Spirit of Ammonia + Peppermint Spirit + Chloroform + Sodium Bicarbonate + Compound Cardamom + Alcohol",3306,"Sucralfate + Pantoprazole Sodium + Zinc Gluconate + Light Magnesium Carbonate",3307,"Aloe + Vitamin E Soap",3308,"Povidone Iodine + Metronidazole + Aloe",3309,"Azelaic acid + Tea Tree Oil + Salicylic acid + Allantoin + Zinc oxide + Aloe vera + Jojoba oil + Vitamin E + Soap noodles",3310,"Azithromycin + Adapalene",3311,"Calamine + Aloes + Allantoin",3312,"Calamine + Diphenhydramine Hydrochloride + Aloe + Glycerine + Camphor",3313,"Chlorphenesin + Zinc oxide + Starch",3314,"Clindamycin Phosphate + Zinc acetate",3315,"Gamma Benzene Hexachloride + Benzocaine",3316,"Glucosamine hydrochloride + Diacerein + Menthol + Camphor + Capsaicin",3317,"Hydroquinone 2.0%w/w + Octyl Methoxycinnamate 5.0% w/w + Oxybenzone 30 % w/w",3318,"Ketoconazole + Zinc Pyrithione + D-Panthenol + Tea Tree Oil + Aloes",3319,"Ketoconazole + Aloe vera + Vitamin A Acetate",3320,"Ketoconazole + Aloes + ZPTO",3321,"Kojic Acid + Arbutin + Octinoxate + Vitamin E + Mulberry",3322,"Lornoxicam + capsaicin + menthol + camphor",3323,"Lornoxicam + Thiocolchicoside + Oleum Lini + Menthol + Methyl salicylate",3324,"Menthol + Aloe vera Topical Spray",3325,"Menthol + Lignocaine HCl + Aloe vera gel + Clotrimazole + Diphenhydramine",3326,"Miconazole nitrate + Gentamicin + Fluocinolone Acetonide + Zinc Sulphate",3327,"Miconazole + Tinidazole",3328,"Minoxidil + Aminexil + Alcohol",3329,"Minoxidil + Azelaic acid + saw palmetto",3330,"Minoxidil + Aminexil",3331,"Pine Bark extract + Kojic acid + Sodium Ascorbyl Phosphate",3332,"Povidone Iodine + Tinidazole + Zinc sulphate",3333,"Povidone Iodine + Ornidazole + Dexpanthenol",3334,"Salicylic acid + Aloe vera + Allantoin + D-Panthenol",3335,"Silver sulphadiazine + Chlorhexidine Gluconate solution + Allantoin + Aloe vera gel + Vitamin E acetate",3336,"Sodium salicylate + Zinc gluconate + Pyridoxine HCl",3337,"Tetracycline + Colistin Sulphate",3338,"Clomiphene + Ubidecarenone",3339,"Combikit of Clomiphene Citrate + Estradiol Valerate",3340,"Flavoxate HCl + Ofloxacin",3341,"Clomiphene Citrate + N-Acetylcysteine",3342,"Evening Primerose Oil + Cod liver oil",3343,"Sildenafil Citrate + Papaverine + L-Arginine",3344,"Tranexamic acid + Mefenamic acid + Vitamin K1",3345,"Divalproex Sodium + Oxcarbazepine",3346,"Divalproex Sodium + Levetiracetam",3347,"Ergotamine tartrate + Caffeine + Paracetamol + Prochlorperazine maleate",3348,"Piracetam + Ginkgo biloba extracts + Vinpocetine",3349,"Ginkgo biloba + methylcobalamin",3350,"Ginkgo biloba + methylcobalamin + Alpha lipoic acid + Pyridoxine HCl",3351,"Ginseng Extract + Dried extract of Ginkgo Biloba",3352,"Meclizine HCl + Paracetamol + Caffeine",3353,"Nicergoline + Vinpocetine",3354,"Gamma Linolenic Acid + Methylcobalamin",3355,"Beclomethasone Dipropionate + Neomycin Sulphate + Clotrimazole + Lignocaine HCl",3356,"Boric acid + Phenylephrine HCl + Naphazoline Nitrate + Menthol + Camphor",3357,"Naphazoline HCl + Chlorpheniramine Maleate + Zinc Sulphate + Hydroxy Propyl Methyl Cellulose",3358,"Chlorpheniramine Maleate + Naphazoline HCl + Zinc Sulphate + Sodium Chloride + Hydroxy Propyl Methyl Cellulose",3359,"Chlorpheniramine Maleate + Naphazoline HCl + Hydroxy Propyl Methyl Cellulose",3360,"Chlorpheniramine Maleate + Sodium Chloride + Boric Acid + Tetrahydrozoline HCl",3361,"Chlorpheniramine Maleate + Phenylephrine HCl + Antipyrine",3362,"Ketorolac Tromethamine + Chlorpheniramine Maleate + Phenylephrine HCl + Hydroxy Propyl Methyl Cellulose",3363,"Ketorolac Tromethamine + Flurometholone",3364,"Naphazoline HCl + Zinc Sulphate + Boric Acid + Sodium Chloride + Chlorpheniramine Maleate",3365,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Boric Acid + Borax + Menthol + Camphor",3366,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Sodium Chloride + Zinc Sulphate",3367,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid",3368,"Naphazoline HCl + Chlorpheniramine Maleate + Methyl Cellulose",3369,"Naphazoline HCl + Hydroxy Methyl Cellulose + Boric Acid + Menthol + Camphor",3370,"Naphazoline HCl + Boric Acid + Menthol + Camphor + Methyl Cellulose + Chlorpheniramine Maleate + Zinc Sulphate + Sodium Chloride",3371,"Naphazoline HCl + Phenylephrine HCl + HPMC + Chlorpheniramine Maleate + Menthol + Camphor",3372,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Sodium Chloride + Zinc Sulphate + Menthol + Camphor",3373,"Naphazoline HCl + Hydroxy Propyl Methyl Cellulose + Chlorpheniramine Maleate + Boric Acid + Zinc Sulphate",3374,"Naphazoline HCl + Azelastine HCl + Sodium Carboxy Methyl Cellulose + Menthol + Camphor + Stabilized Oxychlorocomplex",3375,"Naphazoline HCl + Sodium Carboxy Methyl Cellulose + Menthol + Camphor + Stabilized Oxychlorocomplex",3376,"Naphazoline Nitrate + Chlorpheniramine Maleate + Phenylephrine HCl + Hydroxy Methyl Cellulose + Boric Acid + Menthol + Camphor",3377,"Naphazoline Nitrate + Chlorpheniramine Maleate + Zinc Sulphate + Boric Acid + Sodium Chloride",3378,"Norfloxacin + Tinidazole (with Betacyclodextrin) Eye ointment",3379,"Ofloxacin + Beclomethasone Dipropionate + Lignocaine HCl",3380,"Naphazoline HCl + Chlorpheniramine Maleate + Phenylephrine HCl + Menthol + Camphor",3381,"Phenylephrine HCl + Naphazoline HCl + Menthol + Camphor + Hydroxy Propyl Methyl Cellulose",3382,"Phenylephrine HCl + Naphazoline HCl + Menthol + Camphor",3383,"Sulphacetamide Sodium + Zinc Sulphate + Chlorpheniramine Maleate + Boric acid + Sodium Chloride",3384,"Zinc Sulphate + Boric acid + Naphazoline HCl + Sodium Chloride + Phenyl Ethyl Alcohol",3385,"Cetirizine HCl + Paracetamol + Phenylephrine HCl",3386,"Cetirizine HCl + Phenylephrine HCl",3387,"Levocetirizine + Phenylephrine HCl",3388,"Levocetirizine + Phenylephrine HCl + Paracetamol",3389,"Phenylephrine HCl + Paracetamol + Levocetirizine HCl + Menthol",3390,"Levocetirizine HCl + Ambroxol HCl + Paracetamol",3391,"Levocetirizine HCl + Ambroxol HCl + Phenylephrine HCl",3392,"Diethylcarbamazine Citrate + Chlorpheniramine maleate",3393,"Diethylcarbamazine Citrate + Levocetirizine HCl",3394,"Ambroxol HCl + Phenylephrine HCl + Guaifenesin",3395,"Bromhexine HCl + Phenylephrine HCl",3396,"Etofylline + Theophylline anhydrous eq. to Theophylline hydrate + Ambroxol HCl",3397,"Etofylline + Theophylline anhydrous eq. to Theophylline hydrate + Montelukast",3398,"Ambroxol HCl + Terbutaline Sulphate + Ammonium Chloride + Guaifenesin + Menthol",3399,"Ambroxol HCl + Salbutamol Sulphate + Ammonium Chloride + Guaifenesin + Menthol",3400,"Cetirizine HCl + Terbutaline Sulphate + Ambroxol HCl + Guaifenesin",3401,"Dextromethorphan Hydrobromide + Chlorpheniramine Maleate + Ammonium Chloride + Sodium Citrate + Menthol",3402,"Salbutamol Sulphate + Bromhexine HCl + Guaifenesin + Ammonium Chloride + Menthol",3403,"Terbutaline Sulphate + Bromhexine HCl + Chlorpheniramine Maleate",3404,"Chlorpheniramine Maleate + P.G Sulphonate + Ammonium Chloride + Sodium Citrate + Menthol",3405,"Aminophylline + Ammonium Chloride + Sodium Citrate",3406,"Paracetamol + Chlorpheniramine Maleate + Phenyl Propanolamine",3407,"Trithioparamethoxyphenyl Propene + Chlorpheniramine Maleate",3408,"Aceclofenac 50mg + Paracetamol 125mg oral liquid",3409,"Aceclofenac 50mg + Paracetamol 125mg tablet",3410,"Adenosine triphosphate diphosphate + Magnesium Orotate",3411,"Amoxicillin Trihydrate + Dicloxacillin Sodium + Lactobacillus",3412,"Camylofin Dihydrochloride 25 mg + Paracetamol 300mg",3413,"Cefixime + Acetyl Cysteine",3414,"Cephalexin Monohydrate + Serratiopeptidase",3415,"Cetyl Myristoleate + glucosamine Sulphate Potassium + Methyl Sulfonyl methane",3416,"Diacerein IP + Glucosamine Sulphate Potassium Chloride USP + MSM (Methylsulphonyl Methane) + Cetyl Myristoleate",3417,"Paracetamol + Diclofenac Potassium + Caffeine Anhydrous",3418,"Diclofenac sodium + Thiocolchicoside Injection",3419,"Doxycycline + Ornidazole + Bromelain + Lactobacillus Rhamnosus + Lactobacillus Reuteri RC",3420,"Doxycycline HCl + Betacyclodextrin + Serratiopeptidase",3421,"Erythromycin stearate eq.to Erythromycin + Lactic acid Bacillus",3422,"Etodolac + Paracetamol + Serratiopeptidase",3423,"Flupirtine Maleate 400 mg + Paracetamol 325 mg tablet",3424,"Glucosamine sulphate potassium chloride 410 mg + Chondroitin Sulphate 100 mg",3425,"Glucosamine sulphate potassium chloride + Methyl Sulphonyl Methane (MSM) + Sodium Borate + Copper Sulphate pentahydrate + Manganese Sulphate + Vitamin D3",3426,"Glucosamine Sulphate + Sodium chloride + Manganese + Boron + Zinc + Copper",3427,"Glucosamine sulphate + Chondroitin sulphate + Methylsulfonylmethane + Vitamin D3 + Vitamin E + Vitamin C + Selenium + Elemental Zinc + Elemental Manganese + Elemental Chromium + Elemental Copper + Elemental Boron",3428,"Glucosamine sulphate + Methyl sulfonyl methane + manganese sulphate + Vit E acetate + calcium Carbonate",3429,"Glucosamine Sulphate + Vitamin E acetate + Calcium Pantothenate + Vitamin D3",3430,"Glucosamine Sulphate Potassium chloride + Calcium Carbonate from an organic source (oyster shell) eq. to elemental Calcium + Vitamin D3",3431,"Cetyl Myristoleate + Glucosamine Sulphate Potassium chloride + Methyl sulfonyl methane",3432,"Glucosamine Sulphate Potassium chloride + Methyl sulfonyl methane + Calcium carbonate + Vitamin E + Manganese",3433,"Glucosamine Sulphate Potassium chloride + Calcium carbonate + Methyl sulfonyl methane + Vit D3",3434,"Glucosamine Sulphate Potassium + Methyl sulphate Sodium + Sulphonyl Methane + Chondroitin Sulphate Sodium + Calcium Carbonate + Vitamin D3 + Sodium Borate + Cupric Oxide + Colloidal Silicon Dioxide + Manganese Chloride",3435,"Methocarbamol + Diclofenac Sodium Injection",3436,"Paracetamol + Pentazocine",3437,"Sucralfate + Domperidone + Simethicone",3438,"Sulfaquinoxaline + Diaveridine HCl + Vitamin K",3439,"Tramadol HCl + Dicyclomine HCl + Domperidone",3440,"Tramadol HCl + Paracetamol + Caffeine + Taurine"],t.v)
B.dE=new A.au([3068,"Acetyl Salicylic Acid + Ethoheptazine",3069,"Aloe vera + Jojoba oil + Wheat germ oil + Tea tree oil",3070,"Amoxicillin + Serratiopeptidase + Lactobacillus Sporogenes",3071,"Dicyclomine + Paracetamol + Clidinium Bromide + Chlordiazepoxide",3072,"Amoxicillin + Serratiopeptidase",3073,"Aloe Extract + Allantoin + Alphatocopherol Acetate + D-Penthenol + Vitamin A",3074,"Aloe Extract + Vitamin E + Dimethicone + Glycerine",3075,"Aloe Vera + Jojoba Oil + Vitamin E",3076,"Aloe vera + Orange oil",3077,"Aloe vera + Vitamin E + Herbal",3078,"Dicyclomine + Paracetamol + Clidinium Bromide",3079,"Paracetamol + Lignocaine",3080,"Gliclazide + Chromium Picolinate",3081,"Amoxicillin + Cloxacillin + Lactic acid bacillus + Serratiopeptidase",3082,"Cefadroxyl + Probenecid",3083,"Cefuroxime + Serratiopeptidase"],t.v)
B.dI=new A.a8(B.dN,[B.dK,B.dJ,B.dG,B.dE],A.ad("a8<a,O<b,a>>"))
B.dP={sulph:0,acetaminophen:1,levalbuterol:2,albuterol:3,epinephrine:4,glyburide:5,rifampin:6,meperidine:7,isoproterenol:8,scopolamine:9,ergonovine:10,phytonadione:11,ursodiol:12,amoxy:13,fruse:14,lignoc:15,torase:16,cephal:17,cepha:18,cyclospor:19,aciclo:20,aluminium:21,mesalaz:22,guaiphen:23,beclometas:24,methylcobalamin:25,phenobarbitone:26,nicoumalone:27,etamsylate:28,dosulepin:29,benzhexol:30,"glyceryl trinitrate":31,acetylsalicylic:32,cotrimoxazole:33,"co-trimoxazole":34,"co-amoxiclav":35,coamoxiclav:36}
B.B=new A.a8(B.dP,["sulf","paracetamol","levosalbutamol","salbutamol","adrenaline","glibenclamide","rifampicin","pethidine","isoprenaline","hyoscine","ergometrine","phytomenadione","ursodeoxycholic","amoxi","furose","lidoc","torse","cefal","cefa","ciclospor","acyclo","aluminum","mesalam","guaifen","beclomethas","mecobalamin","phenobarbital","acenocoumarol","ethamsylate","dothiepin","trihexyphenidyl","nitroglycerin","aspirin","sulfamethoxazole trimethoprim","sulfamethoxazole trimethoprim","amoxicillin clavulan","amoxicillin clavulan"],t.w)
B.dL={mecobalamin:0,"ursodeoxycholic acid":1,"alendronic acid":2,calcipotriol:3,ethinylestradiol:4,ciclosporine:5,hyoscine:6,retinol:7,nicotinamide:8,"human regular insulin":9,levamlodipine:10,paracetamol:11,salbutamol:12,levosalbutamol:13,glibenclamide:14,rifampicin:15,clavulan:16,adrenaline:17,noradrenaline:18,pethidine:19,isoprenaline:20,suxamethonium:21,aciclovir:22,valproate:23,phytomenadione:24,"vitamin b12":25,ciclosporin:26,"vitamin c":27,"vitamin b1":28,"vitamin b6":29,torasemide:30,cefalexin:31,beclometasone:32,mesalazine:33,"ispaghula husk":34,"acetylsalicylic acid":35,"glyceryl trinitrate":36,colecalciferol:37,"vitamin d3":38,"hyoscine butylbromide":39,lignocaine:40}
B.C=new A.a8(B.dL,["methylcobalamin","ursodiol","alendronate","calcipotriene","ethinyl estradiol","cyclosporine","scopolamine","vitamin a","niacinamide","insulin human","levamlodipine","acetaminophen","albuterol","levalbuterol","glyburide","rifampin","clavulanate","epinephrine","norepinephrine","meperidine","isoproterenol","succinylcholine","acyclovir","divalproex","phytonadione","cyanocobalamin","cyclosporine","ascorbic acid","thiamine","pyridoxine","torsemide","cephalexin","beclomethasone","mesalamine","psyllium husk","aspirin","nitroglycerin","cholecalciferol","cholecalciferol","hyoscine butylbromide","lidocaine"],t.w)
B.G={}
B.D=new A.a8(B.G,[],A.ad("a8<a,@>"))
B.q=new A.a8(B.G,[],A.ad("a8<b,+(b,p)>"))
B.dS={"aspirin acid":0,"acetyl salicylic acid":1,"ascorbic acid":2,cholecalciferol:3,colecalciferol:4,"vit d3":5,"alpha tocopherol":6,"alpha-tocopherol":7,alphatocopherol:8,tocopherol:9,tocopheryl:10,"vit e":11,thiamine:12,thiamin:13,riboflavine:14,riboflavin:15,pyridoxine:16,cyanocobalamin:17,"vitamin b 12":18,niacinamide:19,dicycloverine:20,thyroxine:21,simeticone:22,"activated dimethicone":23,dimethylpolysiloxane:24,"clavulanic acid":25,clavulanic:26,clavulanate:27,"clavulanate diluted":28,clomifene:29,hydroxyethyltheophylline:30,"hydroxyethyl theophylline":31,"diethyl carbamazine":32,"coenzyme q10":33,divalproex:34,"valproic acid":35,oxytacaine:36,oxetacaine:37,flupenthixol:38,frusemide:39,"acetyl cysteine":40,"n-acetyl cysteine":41,"n-acetylcysteine":42,"n-acetyl l- cysteine":43,"s-etodolac":44,"gamma benzene hexachloride":45,"gama benzene hexachloride":46,"phenyl propanolamine":47,"methyl sulfonyl methane":48,methylsulfonylmethane:49,"methylsulfonyl methane":50,"dimethyl sulfone":51,terpine:52,aloes:53,"aloe vera":54,glycerine:55,glycerol:56,"povidone-iodine":57,"lactic acid bacillus":58,"lactobacillus sporogenes":59,"dried aluminum hydroxide":60,sulfacetamide:61}
B.E=new A.a8(B.dS,["aspirin","aspirin","vitamin c","vitamin d3","vitamin d3","vitamin d3","vitamin e","vitamin e","vitamin e","vitamin e","vitamin e","vitamin e","vitamin b1","vitamin b1","vitamin b2","vitamin b2","vitamin b6","vitamin b12","vitamin b12","nicotinamide","dicyclomine","levothyroxine","simethicone","simethicone","simethicone","clavulan","clavulan","clavulan","clavulan","clomiphene","etofylline","etofylline","diethylcarbamazine","ubidecarenone","valproate","valproate","oxethazaine","oxethazaine","flupentixol","furosemide","acetylcysteine","acetylcysteine","acetylcysteine","acetylcysteine","etodolac","lindane","lindane","phenylpropanolamine","msm","msm","msm","msm","terpin","aloe","aloe","glycerin","glycerin","povidone iodine","lactobacillus","lactobacillus","aluminum hydroxide","sulfacetamide"],t.w)
B.h=new A.aZ(0,"prohibited")
B.dW=new A.i(B.h,"The manufacture, sale and distribution of this combination for human use is prohibited.")
B.bS=s([],t.eW)
B.eB=new A.bM(B.bS,0)
B.I=new A.aZ(1,"notForPatient")
B.f=new A.aZ(2,"verify")
B.l=new A.aZ(3,"conditions")
B.dM={pregnancy:0,pregnant:1,breastfeeding:2,infant:3,newborn:4}
B.fQ=new A.aU(B.dM,5,A.ad("aU<q?>"))
B.dQ={low:0,down:1,less:2}
B.fR=new A.aU(B.dQ,3,t.k)
B.dR={tonic:0,medicine:1,medicines:2,med:3,meds:4,drug:5,drugs:6,for:7,problem:8,problems:9,care:10,disease:11,failure:12,patient:13,low:14,high:15}
B.J=new A.aU(B.dR,16,t.k)
B.fS=A.aB("ok")
B.fT=A.aB("ol")
B.fU=A.aB("lz")
B.fV=A.aB("lA")
B.fW=A.aB("lD")
B.fX=A.aB("lE")
B.fY=A.aB("lF")
B.fZ=A.aB("q")
B.h_=A.aB("m6")
B.h0=A.aB("m7")
B.h1=A.aB("m8")
B.h2=A.aB("iu")})();(function staticFields(){$.fi=null
$.al=A.h([],t.f)
$.jt=null
$.je=null
$.jd=null
$.kC=null
$.ks=null
$.kI=null
$.h2=null
$.hc=null
$.iS=null
$.fo=A.h([],A.ad("v<j<q>?>"))
$.bP=null
$.cU=null
$.cV=null
$.iF=!1
$.I=B.j
$.iK=A.a6(t.N,A.ad("b0"))
$.fF=A.a6(t.N,t.a)
$.kk=A.a6(t.N,t.P)
$.iG=A.a6(t.N,t.P)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"on","kP",()=>A.h7("_$dart_dartClosure"))
s($,"om","ie",()=>A.h7("_$dart_dartClosure_dartJSInterop"))
s($,"oV","ld",()=>A.h([new J.dg()],A.ad("v<cn>")))
s($,"or","kQ",()=>A.aN(A.eT({
toString:function(){return"$receiver$"}})))
s($,"os","kR",()=>A.aN(A.eT({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"ot","kS",()=>A.aN(A.eT(null)))
s($,"ou","kT",()=>A.aN(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"ox","kW",()=>A.aN(A.eT(void 0)))
s($,"oy","kX",()=>A.aN(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"ow","kV",()=>A.aN(A.jE(null)))
s($,"ov","kU",()=>A.aN(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"oA","kZ",()=>A.aN(A.jE(void 0)))
s($,"oz","kY",()=>A.aN(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"oB","j_",()=>A.mc())
s($,"oC","l_",()=>new Int8Array(A.mX(A.h([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.t))))
s($,"oH","l3",()=>A.d("^[\\-\\.0-9A-Z_a-z~]*$",!0,!1,!1))
s($,"oI","l4",()=>typeof URLSearchParams=="function")
s($,"oR","e7",()=>A.iV(B.fZ))
s($,"oS","lb",()=>Symbol("jsBoxedDartObjectProperty"))
s($,"oK","j1",()=>A.d("^(hydrochloride|hcl|dihydrochloride|hydrobromide|hbr|maleate|fumarate|besylate|mesylate|sodium|potassium|magnesium|calcium|citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|trihydrate|dihydrate|monohydrate|hemihydrate|anhydrous|tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|mononitrate|furoate|medoxomil|strontium|acid|axetil|propanediol|benzoate|disodium|hydrate|bromide|er|xr|dr|ec|mg|mcg|ml|tablets?|capsules?|oral|susp(ension)?|solution|injection|cream|gel|ointment|topical|extended|delayed|release|for|and|usp|film|coated|[\\d.%]+)$",!0,!1,!1))
s($,"oX","lf",()=>A.d("\\b(succinate|tartrate|fumarate|maleate|besylate|mesylate|phosphate|acetate|axetil|proxetil|dipropionate|valerate|propionate|furoate|mononitrate|dinitrate|palmitate|decanoate|epolamine)\\b",!0,!1,!1))
s($,"oQ","j2",()=>A.d("\\b(inhalation|inhaler|respules?|rotacaps?|nebuli[sz]er|metered|dose|actuation|pressurised|prefilled|pen|rectal|suppository|vaginal|pessary|buccal|oromucosal|lozenge|infusion|cartridge|micronized|transdermal|patch|hour|arginine|erbumine|tosylate|besilate|and/or)\\b|[/]|\\s-\\s",!0,!1,!1))
s($,"oO","l9",()=>{var q,p,o,n,m,l,k,j,i=A.h([],t.G)
for(q=B.dI.ga2().gq(0);q.i();){p=q.gl()
o=p.a
for(p=p.b.ga2(),p=p.gq(p),n=o==="2018-09-07";p.i();){m=p.gl()
l=m.a
k=m.b
if(n){m=B.dH.j(0,l)
if(m==null)m=""}else m=""
i.push(A.iv(k,"S.O. "+l+"(E)",o,m))}}for(j=0;j<20;++j){q=B.d5[j]
i.push(A.iv(q.a,q.b,q.c,""))}i.push(A.iv("Vitamin B1 + Vitamin B6 + Vitamin B12","G.S.R. 702(E)","1999-10-14","It is prohibited in CDSCO's list of November 2021, yet the government's Jan Aushadhi list sells such an injection."))
return i})
s($,"oL","l6",()=>A.kd(new A.fE()))
s($,"oM","l7",()=>A.kd(new A.fG()))
s($,"oT","ih",()=>A.d("^(?:light |heavy |dried |elemental )?(zinc|calcium|magnesium|ferrous|ferric|iron|manganese|copper|cupric|sodium|potassium|ammonium|aluminum|boric|bismuth|chromium|selenium|silver)\\b",!0,!1,!1))
s($,"oY","lg",()=>A.d("\\b(hydrochloride|hcl|dihydrochloride|hydrobromide|maleate|fumarate|besylate|besilate|mesylate|sodium|potassium|magnesium|calcium|citrate|sulfate|phosphate|acetate|succinate|tartrate|nitrate|stearate|trihydrate|dihydrate|monohydrate|hydrate|anhydrous|tromethamine|proxetil|axetil|dipropionate|valerate|propionate|gluconate|chloride|mononitrate|bromide|bitartrate|furoate|pamoate|lactate|medoxomil|olamine)\\b",!0,!1,!1))
s($,"oF","l1",()=>A.d("\\s*\\+(?!\\))\\s*|\\s+and\\s+|\\s+with\\s+|\\s*&\\s*|,(?!\\d)\\s*|;\\s*",!0,!1,!1))
s($,"oD","j0",()=>A.d("((?:\\d+(?:\\.\\d+)?\\s*(?:mg|mcg|g)?\\s*/\\s*)*\\d+(?:\\.\\d+)?)\\s*(mg|mcg|microgram|gm|g)\\b(?:/\\d*\\s*(?:ml|each|g)\\b)?",!0,!1,!1))
s($,"oE","l0",()=>A.d("\\b\\d+(\\.\\d+)?\\b|\\bw/[wv]\\b|%|\\b(ip|bp|usp|nf|tablets?|capsules?|injections?|suspension|syrup|oral|liquid|dispersible|topical|spray|cream|ointment|gel|lotion|drops?|solution|powder|soap|eye|ear|nasal|film|coated|enteric|gastro-?resistant|sustained|extended|prolonged|modified|controlled|immediate|released?|sr|er|xr|pr|mr|for|combikit|kit|combipack|of|the|in|vial|ampoule|sachet|chewable|hard|soft|gelatin|effervescent|mouth|dissolving|ophthalmic|cutaneous|each|mg|mcg|ml|gm|g|iu|units?|per|drug)\\b",!0,!1,!1))
s($,"oG","l2",()=>A.d("\\bvit(amin)? ?[a-k] ?\\d{0,2}\\b|\\bq10\\b",!0,!1,!1))
s($,"p_","li",()=>A.d("betamethasone|dexamethasone|prednisolone|prednisone|deflazacort|hydrocortisone",!0,!1,!1))
s($,"oZ","lh",()=>A.d(B.B.gN().v(0,"|"),!0,!1,!1))
s($,"p0","j4",()=>A.es(B.a.L(B.a.I("a able about above after again against ago all almost along already also although always am among an and another any anybody anyone\nanything apart are area around as ask asked asking at away baby back bad badly be because became become been before began being below\nbest better between big bit body both boy boys brand brother but buy by bye call came can cannot case cause caused causes causing\nchange check child children clinic come comes coming common complain complained complaining complains complaint complaints condition could\ncure cures daily daughter day days describe did different difficult difficulty discomfort disease diseases do doctor does doing don done\ndont dose doses down drug drugs due during each earlier early eat eating effect effective effects eight either elderly else enough even\nevening ever every everyday exactly explain face family father feel feeling feels felt female few find first five for four frequent\nfrequently friend from full gave general get gets getting girl girls give given gives giving go goes going good got great guide guy had\nhalf hand hands happen happened happening happens has have having he heavy hello help helpful helps her here hers hi high him his history\nhour hours how however husband i if ill illness in information inside instead into is issue it its itself just keep keeps kept kind know\nlady last late lately later least left less let life like little long look looking lot lots low made main make makes male man many may me\nmean means medication medications medicine medicines men mg might mild mine minute minutes ml moderate moment month months more morning most\nmother much must my myself name names near need needed needs never new next nice night nights nine no nobody none normal not nothing now\noccasional of off often ok okay old older on once one ones only onto or other others our out over own part past patient patients\npeople per perhaps person pill pills place please possible pregnant prescribe prescribed present problem problems proper properly put\nquestion quick quickly quite rather really reason recently recommend recommended regular regularly relief relieve repeated right run said\nsame saw say saying says search second see seems seen seven several severe severely she should show side sign signs similar since sir\nsister six slight slightly small so some somebody someone something sometimes son soon start started starts still stop stopped strong such\nsuddenly sudden suffer suffered suffering suffers suggest suggested suitable syrup tablet tablets capsule capsules injection injections\ntake taken takes taking tell ten than thank thanks that the their them then there these they thing things think this those though three\nthrough till time times to today together told tomorrow tonight too took treat treated treating treatment tried trouble try trying twice two\ntype under until up upon us use used useful uses using usual usually very via wants want wanted was way we weak week weeks well went were\nwhat when where whether which while who whole whom whose why wife will with within without woman women work working works worse would\nyear years yes yesterday yet you young your alternative alternatives option options substitute safe safely\nlevel levels lower lowers lowering increase increases increasing reduce reduces reducing raise raised prevent prevents preventing lost losing gone\nteacher driver farmer student worker voice licence license reading report test tests tested result results\nknown found diagnosed having\nsymptom symptoms attack attacks case adult adults aged male female really age whenever wherever compare versus difference\n"),A.d("\\s+",!0,!1,!1)),t.N))
s($,"oU","lc",()=>A.lP(A.h("acid water blood sugar pain cold liver skin heart stomach human normal urine pressure headache infection throat nose nasal face flower silver evening mouth bone muscle joint milk sleep cough fever itch wound burn".split(" "),t.s),t.N))
r($,"nm","j3",()=>A.js(B.e))
r($,"nj","ig",()=>A.jg(B.e))
s($,"oW","le",()=>{var q,p,o=A.h([],A.ad("v<+(cl,j<a>)>"))
for(q=0;q<61;++q){p=B.b1[q]
o.push(new A.i(A.d("\\b(?:"+p.a+")\\b",!0,!1,!1),p.b))}return o})
s($,"oP","la",()=>A.d("\\b(indicated|treat(s|ment|ing)?|relie(f|ves?|ving)|prevent(s|ion|ing)?|prophylaxis|management of|controls?|(to )?lowers?|reduc(es?|tion|ing)|improves?|used for|helps)\\b",!1,!1,!1))
s($,"oJ","l5",()=>A.d("not (been|be|for|use|indicated|recommended|known)|stop use|ask a doctor|see a doctor|limitations?|potential|monitor|appear|reported|at least|symptoms? (include|are|of the following)|characteri[sz]ed|diagnos|criteria|caution|contraindicated|adverse|side effect|comprehensive cardiovascular|superimposed on|may cause|can cause|discontinu|failed|unless|should not|do not",!1,!1,!1))
s($,"oN","l8",()=>A.d("(?<!(treatment|management|therapy|relief) of )(?<!(treatment|management) of (adult|pediatric) )\\b(patients|adults|people|children|those|women|men) (\\w+ )?(with|who)\\b|\\bpresence of|\\brisk|\\bassociated with|\\baccompanied|\\bresulting from|\\bsecondary to|\\bfollowing\\b|(?<!\\b(aches?|pains?|aches and pains) )\\b(due to|caused by)|\\bincluding\\b.*\\bmanagement|\\bfactors?\\b|\\bsuch as excess|\\bhistory of|\\bmay occur in|\\buncontrolled $",!1,!1,!1))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bG,SharedArrayBuffer:A.bG,ArrayBufferView:A.cc,DataView:A.dr,Float32Array:A.ds,Float64Array:A.dt,Int16Array:A.du,Int32Array:A.dv,Int8Array:A.dw,Uint16Array:A.dx,Uint32Array:A.dy,Uint8ClampedArray:A.cd,CanvasPixelArray:A.cd,Uint8Array:A.ce})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.a3.$nativeSuperclassTag="ArrayBufferView"
A.cB.$nativeSuperclassTag="ArrayBufferView"
A.cC.$nativeSuperclassTag="ArrayBufferView"
A.ca.$nativeSuperclassTag="ArrayBufferView"
A.cD.$nativeSuperclassTag="ArrayBufferView"
A.cE.$nativeSuperclassTag="ArrayBufferView"
A.cb.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.o2
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()