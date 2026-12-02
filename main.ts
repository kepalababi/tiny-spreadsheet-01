import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const eD={e:'#DIV/0!'},eV={e:'#VALUE!'},eR={e:'#REF!'},eN={e:'#NAME?'},eA={e:'#N/A'},eU={e:'#NUM!'},eC={e:'#CIRC!'};
const E=v=>v&&v.e;
let S;
const F=x=>Number.isFinite(x)?x:eU;
const tr=v=>E(v)?v:Math.trunc(v);
const NRE=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='string'){const m=NRE.exec(v);return m===null?eV:m[4]?+m[1]/100:+m[1]}return typeof v=='number'?v:v===null?0:E(v)?v:v?1:0};
const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:eV;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const D=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5);
const G=s=>{const d=new Date(Date.UTC(1899,11,30)+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function Z(s){const o=[];let i=0;R.lastIndex=0;while(i<s.length){R.lastIndex=i;const m=R.exec(s);if(m===null)throw 0;i=R.lastIndex;if(m[1]!==undefined)o.push([0,+m[1]]);else if(m[2]!==undefined)o.push([1,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)o.push([2,m[3].replaceAll('$','')]);else if(m[4]!==undefined)o.push([3,m[4].toUpperCase()]);else o.push([4,m[5]])}return o}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(src,C,Q){const ts=Z(src);let i=0;S=0;
const is=v=>ts[i]!==undefined&&ts[i][0]===4&&ts[i][1]===v;
const ex=v=>{if(!is(v))throw 0;i++};
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const prim=()=>{const t=ts[i++];if(t===undefined)throw 0;
if(t[0]===0||t[0]===1)return['l',t[1]];
if(t[0]===2){const p=t[1].split(':');if(p.length===1){const q=rc(p[0]);if(q[0]===C&&q[1]===Q)S=1;return['r',q[0],q[1]]}const a=rc(p[0]),b=rc(p[1]);if((C-a[0])*(C-b[0])<=0&&(Q-a[1])*(Q-b[1])<=0)S=1;return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[0]===3){if(is('(')){i++;const a=[];if(!is(')')){a.push(e(1));while(is(',')){i++;a.push(e(1))}}ex(')');return['f',t[1],a]}if(t[1]==='TRUE'||t[1]==='FALSE')return['l',t[1]==='TRUE'];return['n',t[1]]}
if(t[0]===4&&t[1]==='('){const x=e(1);ex(')');return x}throw 0};
const e=m=>{let l=is('-')||is('+')?['u',ts[i++][1],e(6)]:prim();
for(;;){const t=ts[i];if(t===undefined||t[0]!==4)break;if(t[1]==='%'){i++;l=['u','%',l];continue}const b=BP[t[1]];if(b===undefined||b<m)break;i++;l=['o',t[1],l,e(b+1)]}return l};
const t=e(1);if(i<ts.length)throw 0;return t}
function W(t){
const at=new Map(),L=[];
for(const ln of t.split('\n')){if(ln==='')continue;const tb=ln.indexOf('\t'),rf=ln.slice(0,tb),ct=ln.slice(tb+1),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,k:rf};
if(ct[0]==='='){x.f=1;try{x.a=P(ct.slice(1),c,r);if(S)x.v=eC}catch{x.v=eV}L.push(x)}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
at.set(r*32+c,x)}
const rect=a=>a[0]==='R'?[a[1],a[2],a[3],a[4]]:a[0]==='r'?[a[1],a[2],a[1],a[2]]:null;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const val=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(x.g)return eC;x.g=1;x.v=ev(x.a)??0;x.g=0;return x.v};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q){for(const v of cells(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(x));if(E(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!==rk(v))continue;const o=C(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const cn=v=>typeof v=='number'?1:typeof v=='boolean'?1:typeof v=='string'&&!E(N(v))?1:0;
const Fn={__proto__:null,
SUM:a=>{const x=nums(a);return E(x)?x:F(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=nums(a);return E(x)?x:x.length?F(x.reduce((s,v)=>s+v,0)/x.length):eD},
MIN:a=>{const x=nums(a);return E(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return E(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))if(typeof v=='number')n++}else n+=cn(ev(x))}return n},
IF:a=>{if(a.length<2||a.length>3)return eV;const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return eV;const v=ev(a[0]);if(E(v))return v;if(v===null)return eA;const q=rect(a[1]);if(!q)return eV;const c=tr(N(ev(a[2])));if(E(c))return c;const ap=a.length===4?B(ev(a[3])):true;if(E(ap))return ap;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;const k=look(v,cells([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?eA:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return eV;const q=rect(a[0]);if(!q)return eV;let r=tr(N(ev(a[1])));if(E(r))return r;let c=1;if(a.length===3){c=tr(N(ev(a[2])));if(E(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return eV;const v=ev(a[0]);if(E(v))return v;if(v===null)return eA;const q=rect(a[1]);if(!q)return eV;let t=1;if(a.length===3){t=tr(N(ev(a[2])));if(E(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return eA;const k=look(v,cells(q),t);return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!==1)return eV;const t=T(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(a.length!==3)return eV;const p=[];for(const x of a){const v=tr(N(ev(x)));if(E(v))return v;p.push(v)}const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return eU;const s=D(y,m,d);return s<61||s>2958465?eU:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(a.length<1||a.length>2)return eV;const t=T(ev(a[0]));if(E(t))return t;const n=a.length===2?tr(N(ev(a[1]))):1;if(E(n))return n;if(n<0)return eV;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(a.length!==1)return eV;let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;return G(n)[k]}
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return val(n[1],n[2]);
case 'R':return eV;
case 'n':return eN;
case 'u':{const v=ev(n[2]);if(n[1]==='%'){const x=N(v);return E(x)?x:x/100}if(n[1]==='+')return v;const x=N(v);return E(x)?x:x===0?0:-x}
case 'f':{const f=Fn[n[1]];return f?f(n[2]):eN}
case 'o':return bin(n[1],ev(n[2]),ev(n[3]))}}
function bin(o,a,b){
if(o==='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(E(a))return a;if(E(b))return b;const d=C(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if(o==='+')return F(x+y);if(o==='-')return F(x-y);if(o==='*')return F(x*y);
if(o==='/')return y===0?eD:F(x/y);
if(x===0&&y===0)return eU;if(x===0&&y<0)return eD;const p=Math.pow(x,y);return Number.isNaN(p)?eU:F(p)}
const fmt=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return L.map(x=>x.k+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
