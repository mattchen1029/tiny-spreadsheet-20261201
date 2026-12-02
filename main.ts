import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=x=>({e:x}),e=x=>x&&typeof x=='object'&&x.e;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Q=x=>Number.isFinite(x)?x:E('#NUM!'),N=/^\s*([+-]?(?:\d*\.?\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function W(s){const m={},o=[];for(const l of s.split('\n')){if(!l)continue;const[r,t]=l.split('\t'),[k,z]=A(r),y={};if(t[0]=='='){y.s=[];y.a=P(t.slice(1),y.s);o.push([r,k,z])}else y.v=t[0]=="'"?t.slice(1):({TRUE:!0,FALSE:!1})[t]??(/^-?\d+\.?\d*$/.test(t)?+t:t);m[z*32+k]=y}
function P(s,G){const F=[...s.matchAll(T)];let i=0;
const o=v=>F[i]?.[5]===v;
const Y=(n,x)=>()=>{let a=n();while(x.includes(F[i]?.[5])){const o=F[i++][5],r=n(),l=a;a=()=>B(o,l(),r())}return a};
const l=()=>{const T=F[i++];if(T[1]||T[2])return()=>T[1]?+T[1]:T[2].slice(1,-1).replaceAll('""','"');
if(T[3]){const[a,b=a]=T[3].replaceAll('$','').split(':').map(A);const r={c1:Math.min(a[0],b[0]),r1:Math.min(a[1],b[1]),c2:Math.max(a[0],b[0]),r2:Math.max(a[1],b[1])};G.push(r);const h=()=>a===b?g(a[0],a[1]):D();h.q=r;return h}
if(T[4]){const w=T[4].toUpperCase();if(!o('('))return()=>({TRUE:!0,FALSE:!1})[w]??E('#NAME?');const r=[];for(i++;!o(')');o(',')&&i++)r.push(c());i++;return()=>{const fn=f[w];if(!fn)return E('#NAME?');const j=Object.keys(f).indexOf(w);if(r.length<N2[j]||X2[j]!=':'&&r.length>X2[j])return D();return fn(r)}}
const z=c();i++;return z};
const V=()=>{if(o('-')||o('+')){const op=F[i++][5],a=V();return()=>{const v=a();if(op==='+')return v;const n=t(v);return e(n)?n:n?-n:0}}return l()};
const q=()=>{let a=V();for(;o('%');i++){const l=a;a=()=>{const n=t(l());return e(n)?n:n/100}}return a};
let c=q;for(const x of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])c=Y(c,x);return c()}
const u=Object.values(m).filter(x=>x.a);
for(const F of u){const S=new Set;for(const q of F.s)for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const g=m[r*32+c];g?.a&&S.add(g)}F.d=S}
const r=(v,t,z=new Set)=>{for(const w of v.d){if(w===t)return!0;if(!z.has(w)){z.add(w);if(r(w,t,z))return!0}}return!1};
for(const F of u)if(r(F,F))F.k=!0;
const g=(c,r)=>{const x=m[r*32+c];return!x?null:x.a?x.k?E('#CIRC!'):x.v??(x.v=x.a()??0):x.v};
const D=()=>E('#VALUE!');
const t=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return+v;const q=N.exec(v);return q===null?D():+q[1]/(q[2]?100:1)};
const x=v=>{if(typeof v=='string')return v;if(v===null)return'';if(e(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const b=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return!1;if(typeof v=='number')return v!==0;return({TRUE:!0,FALSE:!1})[v.toUpperCase()]??D()};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const n=(v,u)=>v===null?({0:0,1:'',2:!1})[K(u)]:v;
const w=(a,b)=>{a=n(a,b);b=n(b,a);const ra=K(a),rb=K(b);if(ra-rb)return ra-rb;const x=ra==1?a.toLowerCase():+a,y=rb==1?b.toLowerCase():+b;return x<y?-1:x>y?1:0};
const R=a=>a.q;
const v=(q,c)=>{const a=[];for(let r=q.r1;r<=q.r2;r++)for(let k=q.c1;k<=(c??q.c2);k++)a.push(g(k,r));return a};
const M=a=>{const z=[];for(const q of a){const y=R(q);for(const j of y?v(y):[t(q())]){if(e(j))return j;typeof j=='number'&&z.push(j)}}return z};
const U=(x,l,a)=>{let f=-1,j=-1;const nx=x===null||e(x),kx=K(x);for(const q of l){j++;if(q===null||nx||e(q)||K(q)!==kx)continue;const o=w(q,x);if(a===0){if(o===0)return j}else if(a===1?o<=0:o>=0)f=j;else break}return f};
const H=a=>{const v=t(a());return e(v)?v:v-v%1};
const S=x=>x.reduce((a,b)=>a+b,0);
const N2='00000232201113111',X2=':::::3433:2213111';
const z=(a,l)=>{const q=x(a[0]());if(e(q))return q;const n=a.length===2?H(a[1]):1;if(e(n))return n;if(n<0)return D();return l?q.slice(0,n):q.slice(-n||1/0)};
const p=(a,k)=>{let n=t(a[0]());if(e(n))return n;n-=n%1;if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const f={
SUM:a=>{const x=M(a);return e(x)?x:Q(S(x))},
AVERAGE:a=>{const x=M(a);return e(x)?x:x.length?Q(S(x)/x.length):E('#DIV/0!')},
MIN:a=>{const x=M(a);return e(x)?x:x.length?Math.min(...x):0},MAX:a=>{const x=M(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const q of a){const y=R(q);for(const j of y?v(y):[q()])if(typeof j=='number'||!y&&j!==null&&!e(j)&&!e(t(j)))n++}return n},
IF:a=>{const q=b(a[0]());if(e(q))return q;if(q)return a[1]();return a.length===3?a[2]():!1},
VLOOKUP:a=>{const q=a[0]();if(e(q))return q;if(q===null)return E('#N/A');const y=R(a[1]);if(!y)return D();const n=H(a[2]);if(e(n))return n;const w=a.length===4?b(a[3]()):!0;if(e(w))return w;if(n<1||n>y.c2-y.c1+1)return n<1?D():E('#REF!');const k=U(q,v(y,y.c1),w?1:0);return k<0?E('#N/A'):g(y.c1+n-1,y.r1+k)},
INDEX:a=>{const y=R(a[0]);if(!y)return D();let n=H(a[1]);if(e(n))return n;let o=1;if(a.length===3){o=H(a[2]);if(e(o))return o}else if(y.r1===y.r2&&y.c2>y.c1){o=n;n=1}if(n<1||o<1||n>y.r2-y.r1+1||o>y.c2-y.c1+1)return n<1||o<1?D():E('#REF!');return g(y.c1+o-1,y.r1+n-1)},
MATCH:a=>{const q=a[0]();if(e(q))return q;if(q===null)return E('#N/A');const y=R(a[1]);if(!y)return D();let n=1;if(a.length===3){n=H(a[2]);if(e(n))return n;n=Math.sign(n)}if(y.r1!==y.r2&&y.c1!==y.c2)return E('#N/A');const k=U(q,v(y),n);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const q of a){const y=R(q);for(const j of y?v(y):[q()]){const z=x(j);if(e(z))return z;s+=z}}return s},
LEFT:a=>z(a,!0),RIGHT:a=>z(a,!1),
LEN:a=>{const q=x(a[0]());return e(q)?q:q.length},
DATE:a=>{const y=H(a[0]),m=H(a[1]),d=H(a[2]);if(e(y))return y;if(e(m))return m;if(e(d))return d;if(y<1900||y>9999)return E('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!=s?E('#NUM!'):s},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
function B(o,a,b){if(o=='&'){const s=x(a),t=x(b);return e(s)?s:e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const q=w(a,b);return{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o]}
const q=t(a),y=t(b);if(e(q))return q;if(e(y))return y;
if(o!='^'){if(o==='/')return y===0?E('#DIV/0!'):Q(q/y);return Q(o=='+'?q+y:o=='-'?q-y:q*y)}
if(q===0)return y===0?E('#NUM!'):y<0?E('#DIV/0!'):0;const s=q**y;return s!=s?E('#NUM!'):Q(s)}
const $=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v===null?'0':String(v);
return o.map(([r,c,q])=>r+'\t'+$(g(c,q))+'\n').join('')}
for(const i of f.readdirSync(I)){f.mkdirSync(O+'/'+i,{recursive:!0});f.writeFileSync(O+'/'+i+'/values.txt',W(f.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
