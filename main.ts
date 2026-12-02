import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},Y={e:'#REF!'},G={e:'#NAME?'},K={e:'#N/A'},U={e:'#NUM!'},J={e:'#CIRC!'},DS=Date.UTC(1899,11,30);
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([\w][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function T(s){const o=[];let a=0,m;R.lastIndex=0;while(a<s.length){R.lastIndex=a;if(!(m=R.exec(s)))break;a=R.lastIndex;o.push(m);}return o;}
function P(s){const t=T(s);let i=0;const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const cl=v=>t[i]?.[5]===v;
const prim=()=>{const x=t[i++];if(!x)throw 0;if(x[1]!==undefined)return['l',+x[1]];if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!==undefined){const p=x[3].replaceAll('$','').split(':').map(A),a=p[0],b=p[1]||a;return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}if(x[4]!==undefined){const w=x[4].toUpperCase();if(cl('(')){i++;const a=[];if(!cl(')')){a.push(e(1));while(cl(',')){i++;a.push(e(1));}}i++;return['f',w,a];}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w];}if(x[5]==='('){const v=e(1);if(!cl(')'))throw 0;i++;return v;}throw 0;};
const e=p=>{let l;if(cl('-')||cl('+')){const o=t[i++][5];l=['u',o,e(6)];}else l=prim();while(cl('%')){i++;l=['p',l];}let q;while((q=Q[t[i]?.[5]]||0)>=p&&q){const o=t[i++][5];l=['b',o,l,e(q+1)];}return l;};
const v=e(1);if(t[i])throw 0;return v;}
function s(n,o){const k=n[0];if(k==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.add(r*32+c);}else if(k==='b'){s(n[2],o);s(n[3],o);}else if(k==='u')s(n[2],o);else if(k==='p')s(n[1],o);else if(k==='f')for(const a of n[2])s(a,o);}
function W(text){const S=[],order=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,content]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref,f:content[0]==='='};if(x.f){x.ast=P(content.slice(1));order.push(x);}else x.v=content[0]==="'"?content.slice(1):{TRUE:true,FALSE:false}[content]??(/^-?\d+(\.\d+)?$/.test(content)?+content:content);S[r*32+c]=x;}
const Fs=S.filter(x=>x?.f);
for(const z of Fs){const o=new Set();s(z.ast,o);z.dp=o;}
for(const z of Fs){const fk=z.r*32+z.c,seen=new Set(),st=[...z.dp];while(st.length){const k=st.pop();if(k===fk){z.ci=1;break;}if(seen.has(k))continue;seen.add(k);for(const x of S[k]?.dp||[])st.push(x);}}
const e=v=>v&&typeof v==='object'&&typeof v.e==='string';
const g=(c,r)=>{const x=S[r*32+c];if(!x)return null;if('v'in x)return x.v;if(x.ci)return J;return x.v=ev(x.ast)??0;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);if(!m)return V;return+m[1]/(m[2]?100:1);};
const X=v=>{if(typeof v==='string')return v;if(v===null)return '';if(e(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15));};
const B=v=>{if(typeof v==='boolean')return v;if(e(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const C=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const Q=n=>n[0]==='g'?n.slice(1):null;
const L=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;};
const M=a=>{const o=[];for(const x of a){const q=Q(x);if(q){for(const v of L(q)){if(e(v))return v;if(typeof v==='number')o.push(v);}}else o.push(N(ev(x)));}return o;};
const u=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(e(x)||e(v)||typeof x!==typeof v)continue;const o=C(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const w=v=>e(v)?v:Math.trunc(v);
const f=x=>Number.isFinite(x)?x:U;
const h=x=>w(N(ev(x)));
const Ag=F=>a=>{const x=M(a);if(e(x))return x;return F(x);};
const H=(a,l)=>{const t=X(ev(a[0]));if(e(t))return t;const n=a.length===2?h(a[1]):1;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const Z=(a,k)=>{const n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)return U;const t=new Date(DS+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const Fn={SUM:Ag(x=>f(x.reduce((s,v)=>s+v,0))),AVERAGE:Ag(x=>x.length?f(x.reduce((s,v)=>s+v,0)/x.length):D),MIN:Ag(x=>x.length?Math.min(...x):0),MAX:Ag(x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of L(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!e(N(v))))n++;}return n;},IF:a=>{const c=B(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},VLOOKUP:a=>{const v=ev(a[0]);const q=Q(a[1]);if(!q)return V;const col=h(a[2]);const ap=a.length===4?B(ev(a[3])):true;if(col<1)return V;if(col>q[2]-q[0]+1)return Y;const k=u(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return K;return g(q[0]+col-1,q[1]+k);},INDEX:a=>{const q=Q(a[0]);if(!q)return V;let row=h(a[1]);if(e(row))return row;let col=1;if(a.length===3)col=h(a[2]);else if(q[1]===q[3]&&q[2]>q[0])col=row,row=1;if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return Y;return g(q[0]+col-1,q[1]+row-1);},MATCH:a=>{const v=ev(a[0]);const q=Q(a[1]);if(!q)return V;let t=1;if(a.length===3)t=Math.sign(h(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])return K;const k=u(v,L(q),t);return k<0?K:k+1;},CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?L(q):[ev(x)]){const t=X(v);if(e(t))return t;s+=t;}}return s;},LEFT:a=>H(a,1),RIGHT:a=>H(a,0),LEN:a=>{const t=X(ev(a[0]));return e(t)?t:t.length;},DATE:a=>{const[yy,m,dd]=a.map(h);if(yy<1900||yy>9999)return U;const ms=yy*12+(m-1),y2=Math.floor(ms/12),s=(Date.UTC(y2,ms-y2*12,1)+(dd-1)*864e5-DS)/864e5;return s<61||s>2958465||s!==s?U:s;},YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g'){return n[1]===n[3]&&n[2]===n[4]?g(n[1],n[2]):V;}if(k==='n')return G;if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x;}if(k==='p'){const x=N(ev(n[1]));return e(x)?x:x/100;}if(k==='f'){const fn=Fn[n[1]];return fn?fn(n[2]):G;}
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=X(a);if(e(s))return s;const t=X(b);return e(t)?t:s+t;}
if(o==='='||o==='<'||o==='>'||o.length>1){if(e(a))return a;if(e(b))return b;const c=C(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o!=='^')return o==='/'&&y===0?D:f({'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o]);
if(x===0&&y<=0)return y===0?U:D;
const p=x**y;return p!==p?U:f(p);}
const fmt=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return order.map(x=>`${x.ref}\t${fmt(g(x.c,x.r))}\n`).join('');}
for(const id of b(I).sort()){a(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')));}
