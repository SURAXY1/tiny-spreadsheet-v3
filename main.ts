const fs=require('fs');
const E=c=>({e:c}),Q=v=>v&&typeof v=='object',U=Date.UTC(1899,11,30),R=v=>typeof v=='number'?0:typeof v=='string'?1:2,Z=t=>t=='number'?0:t=='string'?'':false,Y='TRUE',W='FALSE';
const[eV,eD,eN,eA,eR,eM,eC]=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?','#CIRC!'].map(E);
let M,S,P;
function G(k){let c=M[k];if(!c)return null;if(c.s)return c.s==2?c.v:eC;c.s=1;c.v=V(c.f);c.s=2;return c.v}
function N(v){if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(Q(v))return v;let m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:eV}
function T(v){return v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?Y:W:Q(v)?v:''+(+v.toPrecision(15))}
function Bo(v){return typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?false:Q(v)?v:{true:true,false:false}[v.toLowerCase()]??eV}
function D(x,y){if(typeof x=='string'){x=x.toLowerCase();y=y.toLowerCase()}return(x>y)-(x<y)}
function C(o,x,y){if(x==null)x=Z(typeof y);if(y==null)y=Z(typeof x);let d=R(x)-R(y);if(!d)d=D(x,y);return{'=':d==0,'<>':d!=0,'<':d<0,'<=':d<=0,'>':d>0,'>=':d>=0}[o]}
function ps(){while(S[P]==' ')P++}
function bi(f,o){let a=f();for(;;){ps();let t=o.length>2?S.slice(P,P+2):'';if(t&&o.includes(t))P+=2;else{t=S[P];if(!o.includes(t))break;P++}a=['o',t,a,f()]}return a}
const e0=()=>bi(e1,'<=>=<>'),e1=()=>bi(e2,'&'),e2=()=>bi(e3,'+-'),e3=()=>bi(e4,'*/'),e4=()=>bi(e5,'^');
function e5(){ps();let c=S[P];if(c=='-'||c=='+'){P++;let a=e5();return c=='-'?['u',a]:a}let a=e7();for(ps();S[P]=='%';ps()){P++;a=['p',a]}return a}
function rf(){ps();let m=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(P));if(!m)return null;let r=+m[2];if(r<1||r>999)return null;P+=m[0].length;return[m[1].charCodeAt(0)%32-1,r]}
function e7(){ps();let s=S.slice(P),c=S[P];if(c>='0'&&c<='9'||c=='.'){let m=/^\d*\.?\d+/.exec(s);if(!m)return eV;P+=m[0].length;return+m[0]}if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(s);if(!m)return eV;P+=m[0].length;return m[1].replace(/""/g,'"')}if(c=='('){P++;let a=e0();if(S[P]==')')P++;return a}let q=rf();if(q){ps();if(S[P]==':'){P++;let z=rf();if(z)return['R',Math.min(q[0],z[0]),Math.min(q[1],z[1]),Math.max(q[0],z[0]),Math.max(q[1],z[1])]}return['r',q[0],q[1]]}if(c>='A'&&c<='Z'||c>='a'&&c<='z'){let w=/^[A-Za-z][\w]*/.exec(s)[0];P+=w.length;ps();if(S[P]=='('){P++;let a=[];for(;S[P]&&S[P]!=')';){a.push(e0());ps();if(S[P]==',')P++}if(S[P]==')')P++;return['f',w.toUpperCase(),a]}let u=w.toUpperCase();return u==Y?true:u==W?false:eM}return eM}
function V(n){if(n&&n.e)return n;if(typeof n!='object')return n;switch(n[0]){case'r':return G(n[2]*26+n[1]);case'R':return eV;case'u':case'p':{let y=N(V(n[1]));if(Q(y))return y;return n[0]=='u'?-y:y/100}case'o':{let o=n[1],x=V(n[2]);if(Q(x))return x;let y=V(n[3]);if(Q(y))return y;if(o=='&')return T(x)+T(y);if('<=>'.includes(o[0]))return C(o,x,y);let a=N(x),b=N(y);if(Q(a))return a;if(Q(b))return b;if(o=='/')return b==0?eD:isFinite(a/b)?a/b:eN;if(o=='^'){if(a==0)return b==0?eN:b<0?eD:0;let r=a**b;return isFinite(r)?r:eN}let r={'+':a+b,'-':a-b,'*':a*b}[o];return isFinite(r)?r:eN}case'f':return F(n)}}
function Rb(t){return t[0]=='r'?[t[1],t[2],t[1],t[2]]:t.slice(1)}
function Co(t){let b=Rb(t),o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push(G(r*26+c));return o}
function Iv(g){let v=N(V(g));if(Q(v))return v;return v|0}
function Lk(L,v,ty){let f=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||Q(c)||typeof c!=typeof v)continue;let d=D(c,v);if(!ty){if(!d)return i}else{if(ty==1?d>0:d<0)break;f=i}}return f}
function It(a,cb){for(let g of a){let q='rR'.includes(g[0])?1:0,L=q?Co(g):[V(g)];for(let v of L){let r=cb(v,q);if(r!==undefined)return r}}}
function Ag(f,a){let s=0,c=0,mn=1/0,mx=-1/0;let r=It(a,(v,R)=>{if(Q(v))return v;let x=R?v:N(v);if(Q(x))return x;if(typeof x!='number')return;s+=x;if(!isFinite(s))return eN;c++;if(x<mn)mn=x;if(x>mx)mx=x});if(r!==undefined)return r;return f=='SUM'?s:f=='AVERAGE'?c?s/c:eD:f=='MIN'?c?mn:0:c?mx:0}
function Ct(a){let c=0;It(a,(v,R)=>{if(R){if(typeof v=='number')c++}else if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&!Q(N(v)))c++});return c}
function Cc(a){let s='',r=It(a,v=>{let t=T(v);if(Q(t))return t;s+=t});return r===undefined?s:r}
const U1=[1,1e9],AC={SUM:U1,AVERAGE:U1,MIN:U1,MAX:U1,COUNT:U1,CONCAT:U1,IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
function F(n){let f=n[1],a=n[2],z=AC[f];if(!z)return eM;if(a.length<z[0]||a.length>z[1])return eV;
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(f))return Ag(f,a);
if(f=='COUNT')return Ct(a);
if(f=='CONCAT')return Cc(a);
if(f=='IF'){let b=Bo(V(a[0]));if(Q(b))return b;return b?V(a[1]):a.length>2?V(a[2]):false}
if(f=='VLOOKUP'){let v=V(a[0]);if(Q(v))return v;if(v==null)return eA;let t=a[1];if(!'rR'.includes(t[0]))return eV;let col=Iv(a[2]);if(Q(col))return col;let ap=a.length>3?Bo(V(a[3])):true;if(Q(ap))return ap;let b=Rb(t);if(col<1)return eV;if(col>b[2]-b[0]+1)return eR;let A=[];for(let i=b[1];i<=b[3];i++)A.push(G(i*26+b[0]));let fd=Lk(A,v,ap?1:0);if(fd<0)return eA;return G((b[1]+fd)*26+b[0]+col-1)}
if(f=='INDEX'){let t=a[0];if(!'rR'.includes(t[0]))return eV;let b=Rb(t),rw=b[3]-b[1]+1,cl=b[2]-b[0]+1,r2,c2;if(a.length==2){let x=Iv(a[1]);if(Q(x))return x;if(rw==1&&cl>1){c2=x;r2=1}else{r2=x;c2=1}}else{r2=Iv(a[1]),c2=Iv(a[2]);if(Q(r2))return r2;if(Q(c2))return c2}if(r2<1||c2<1)return eV;if(r2>rw||c2>cl)return eR;return G((b[1]+r2-1)*26+b[0]+c2-1)}
if(f=='MATCH'){let v=V(a[0]);if(Q(v))return v;if(v==null)return eA;let t=a[1];if(!'rR'.includes(t[0]))return eV;let ty=a.length>2?Iv(a[2]):1;if(Q(ty))return ty;ty=ty>0?1:ty<0?-1:0;let b=Rb(t);if(b[3]-b[1]+1>1&&b[2]-b[0]+1>1)return eA;let fd=Lk(Co(t),v,ty);return fd<0?eA:fd+1}
if(f=='LEFT'||f=='RIGHT'){let v=V(a[0]);if(Q(v))return v;let s=T(v),nn=a.length>1?Iv(a[1]):1;if(Q(nn))return nn;if(nn<0)return eV;return f=='LEFT'?s.slice(0,nn):nn==0?'':s.slice(-nn)}
if(f=='LEN'){let v=V(a[0]);return Q(v)?v:T(v).length}
if(f=='DATE'){let y=Iv(a[0]),m=Iv(a[1]),d=Iv(a[2]);if(Q(y))return y;if(Q(m))return m;if(Q(d))return d;if(y<1900||y>9999)return eN;let s=(Date.UTC(y,m-1,d)-U)/864e5;return s>=61&&s<=2958465?s:eN}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){let v=N(V(a[0]));if(Q(v))return v;v=Math.floor(v);if(v<61||v>2958465)return eN;let dt=new Date(U+v*864e5);return f=='YEAR'?dt.getUTCFullYear():f=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}}
for(let id of fs.readdirSync('/input').sort()){let ls=fs.readFileSync('/input/'+id+'/workbook.txt','utf8').split('\n');M={};let F=[];for(let ln of ls){if(!ln)continue;let[re,ct]=ln.split('\t'),k=+re.slice(1)*26+re.charCodeAt(0)-65;if(ct[0]=='='){S=ct.slice(1);P=0;M[k]={f:e0(),s:0,v:0};F.push([re,k])}else M[k]={f:0,s:2,v:ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}}let o='';for(let x of F){let v=G(x[1]);o+=x[0]+'\t'+(v==null?'0':typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?Y:W):v.e)+'\n'}fs.mkdirSync('/output/'+id,{recursive:true});fs.writeFileSync('/output/'+id+'/values.txt',o)}
