const fs=require("fs"),mn=Math.min,mx=Math.max,tr=Math.trunc
const T=t=>v=>({t,v}),E=T(0),N=T(1),S=T(2),B=T(3),Z={t:4}
const[V,K,R,U,D,Q,C]=["#VALUE!","#N/A","#REF!","#NUM!","#DIV/0!","#NAME?","#CIRC!"].map(E),SZ=86400000,POS=61,MA=2958465,EP=-2209161600000; const IN=process.env.MAKEFUN_INPUT_DIR||"/input",OUT=process.env.MAKEFUN_OUTPUT_DIR||"/output"
const P={">":1,"<":1,">=":1,"<=":1,"<>":1,"=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5}
const th=v=>{if(!v.t)throw v;return v},n1=x=>th(cv(x,1)),n2=x=>th(cv(x,2)),n3=x=>th(cv(x,3)),q=s=>{let n=0;for(let c of s)n=n*26+c.charCodeAt()-64;return n}
const ref=s=>{let m=/^([A-Z]+)(\d+)$/.exec(s);return m?{c:q(m[1]),r:+m[2]}:0}
const cn=(c,r)=>{let s="";for(;c>0;c=(c-1)/26|0)s=String.fromCharCode(65+(c-1)%26)+s;return s+r}
const bd=(a,b)=>({mc:mn(a.c,b.c),xc:mx(a.c,b.c),mr:mn(a.r,b.r),xr:mx(a.r,b.r)})
const gc=(g,k)=>g.get(k)||Z
const rg=(a,b)=>{let n=bd(a,b),o=[];for(let r=n.mr;r<=n.xr;r++)for(let c=n.mc;c<=n.xc;c++)o.push(cn(c,r));return o}
const lex=(s)=>{let o=[],i=0,r=/ *("(?:[^"]|"")*"|<=|>=|<>|\d+(?:\.\d*)?|\.\d+|\$?[A-Za-z][A-Za-z0-9_.$]*|[+\-*/^&<>=:(),%])/y
for(;i<s.length;){r.lastIndex=i;let m=r.exec(s);if(!m){i++;continue}
let w=m[0],c=w[0];if(c=='"')o.push({t:2,v:w.slice(1,-1).replace(/""/g,'"')})
else if(/[\d.]/.test(c))o.push({t:1,v:w})
else if(/[A-Za-z$]/.test(c)){let u=w.toUpperCase().replace(/\$/g,""),p=c!="$";o.push({t:p&&u=="TRUE"?10:p&&u=="FALSE"?11:p&&s[i+w.length]=="("?9:ref(u)?7:13,v:u})}
else if(P[c])o.push({t:3,v:w});else o.push({t:{"(":4,")":5,",":6,":":8,"%":12}[c]});i+=w.length}return o}
const cv=(v,m)=>{
if(!v.t||v.t==m)return v
if(m==1){
if(v.t>2)return N(v.t==3&&v.v?1:0); let s=v.v.trim(),p=s.endsWith("%");if(p)s=s.slice(0,-1).trim(); return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)?N(p?+s/100:+s):V}
if(m==2)return v.t==4?S(""):v.t==3?S(v.v?"TRUE":"FALSE"):S(+v.v.toPrecision(15)+"")
if(v.t==1)return B(v.v!=0);if(v.t==4)return B(0)
let u=v.v.toUpperCase();return u=="TRUE"?B(1):u=="FALSE"?B(0):V}
const cm=(a,b)=>{
if(!a.t||!b.t)return a.t?b:a
if(a.t==4&&b.t==4)return N(0)
a.t==4&&(a={t:b.t,v:b.t==2?"":0}),b.t==4&&(b={t:a.t,v:a.t==2?"":0}); if(a.t!=b.t)return N(a.t-b.t); if(a.t&1)return N(a.v-b.v)
let p=a.v.toLowerCase(),q=b.v.toLowerCase();return N(p<q?-1:p>q?1:0)}
const fd=(v,s,m)=>{let r=-1;for(let i=0;i<v.length;i++){let c=cm(v[i],s);if(!c.t)continue; if(m){if(m*c.v>0)return r;r=i}else if(!c.v)return i}return r}
const ap=(n,A,w,ev,g)=>{
const H=(a,b)=>{if(A.length<a||b<A.length)throw V},O=k=>{try{return ev(k,w)}catch(z){return z}}
const ff=f=>{let o=[],e=null;for(let a of A){let v=th(a)
if(v.t==5){for(let k of v.cells){let x=O(k);if(!x.t){e=e||x;continue}o.push(x)}}
else o.push(f?cv(v,1):v)}return[o,e]}
const W=x=>{let v=th(x);if(v.t!=5)throw V;let C=v.cells;if(!C.length)throw R
let a=ref(C[0]),b=ref(C.at(-1));if(!a||!b)throw R;return{n:bd(a,b),C}}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT)$/.test(n)){ let[o,e]=ff(1),s=0,k=0,lo=1/0,hi=-lo
for(let x of o)if(x.t==1){s+=x.v;k++;lo=mn(lo,x.v);hi=mx(hi,x.v)}
if(n=="COUNT")return N(k);if(e)return e;if(!isFinite(s))return U; return n=="SUM"?N(s):n=="AVERAGE"?k?N(s/k):D:k?N(n=="MIN"?lo:hi):N(0)}
if(n=="CONCAT"){let[o,e]=ff(0),s="";for(let x of o){let y=cv(x,2);if(!y.t){e=e||y;continue}s+=y.v}return e||S(s)}
if(/^(LEFT|RIGHT)$/.test(n)){H(1,2);let s=n2(A[0]).v,k=1;if(A[1])k=tr(n1(A[1]).v); if(k<0)throw V;return S(n=="LEFT"?s.slice(0,k):s.slice(-k||s.length))} if(n=="LEN"){H(1,1);return N(n2(A[0]).v.length)}
if(n=="VLOOKUP"){
H(3,4);let q=th(A[0]);if(q.t==4)throw K;let c=tr(n1(A[2]).v);if(c<1)throw V; let ap=!A[3]||n3(A[3]).v,{n}=W(A[1]);if(c+n.mc>n.xc+1)throw R
let f=[];for(let r=n.mr;r<=n.xr;)f.push(O(cn(n.mc,r++)))
let i=fd(f,q,+ap);if(i<0)throw K;return gc(g,cn(n.mc+c-1,n.mr+i))}
if(n=="INDEX"){
H(2,3);let{n}=W(A[0]),h=n.xr-n.mr+1,w=n.xc-n.mc+1,i=tr(n1(A[1]).v),r=i,c=1; A[2]?c=tr(n1(A[2]).v):h==1&&w>1&&(r=1,c=i)
if(r<1||c<1)throw V;if(r>h||c>w)throw R;return gc(g,cn(n.mc+c-1,n.mr+r-1))}
if(n=="MATCH"){
H(2,3);let q=th(A[0]);if(q.t==4)throw K;let{n,C}=W(A[1]);if(n.xr>n.mr&&n.xc>n.mc)throw K; let m=1;if(A[2]){let t=n1(A[2]).v;m=t>0?1:t<0?-1:0} let v=C.map(O),i=fd(v,q,m);if(i<0)throw K;return N(i+1)}
if(n=="DATE"){
H(3,3);let[y,m,d]=A.map(x=>tr(n1(x).v));if(y<1900||y>9999)throw U; let s=(Date.UTC(y,m-1,d)-EP)/SZ+.5|0;if(s<POS||s>MA)throw U;return N(s)} if(/^(YEAR|MONTH|DAY)$/.test(n)){ H(1,1);let s=n1(A[0]).v|0;if(s<POS||s>MA)throw U;let d=new Date(EP+s*SZ)
return N(n=="YEAR"?d.getUTCFullYear():n=="MONTH"?d.getUTCMonth()+1:d.getUTCDate())}
return Q}
const rb=(I)=>{
let g=new Map,F=new Map
for(let L of fs.readFileSync(IN+"/"+I+"/workbook.txt","utf8").split("\n")){let i=L.indexOf("\t");if(i<0)continue
let k=L.slice(0,i).toUpperCase(),s=L.slice(i+1)
if(s[0]=="=")F.set(k,s.slice(1))
else if(s[0]=="'")g.set(k,S(s.slice(1)))
else{let u=s.toUpperCase();g.set(k,u=="TRUE"?B(1):u=="FALSE"?B(0):/^-?\d+(\.\d+)?$/.test(s)?N(+s):S(s))}}
let J=new Map,cy=new Set
for(let[k,f]of F){let X=lex(f),d=[]
for(let i=0;i<X.length;i++){let q=X[i];if(q.t!=7)continue;let a=X[i+1],b=X[i+2]
if(a&&a.t==8&&b&&b.t==7){let x=ref(q.v),y=ref(b.v);if(x&&y)d.push(...rg(x,y));i+=2}else d.push(q.v)}
J.set(k,d.filter(x=>F.has(x)))} for(let[k]of J){let st=[...J.get(k)],Y=new Set; while(st.length){let x=st.pop();if(x==k){cy.add(k);break} if(!Y.has(x))st.push(...(Y.add(x),J.get(x)))}} let M=new Map,v; let ev=(k,w)=>{ let z=M.get(k);if(z)return z; if(cy.has(k)||w.has(k))return C
if(!F.has(k))return M.set(k,v=gc(g,k)),v
let r;try{r=ps(lex(F.get(k)),new Set(w).add(k))}catch(x){r=x.t?V:x}
M.set(k,r);return r}
let ps=(K,w)=>{let p=0,j=()=>K[p++],at=t=>K[p]?.t==t
let x=m=>{let l=un()
for(;;){let o=K[p];if(!o||o.t!=3)break;let q=P[o.v];if(!q||q<=m)break;p++;let r=x(q)
if(o.v=="&"){l=S(n2(l).v+n2(r).v);continue}
if(q==1){let z=th(cm(l,r)).v,G=o.v;l=B(G=="="?z==0:G=="<"?z<0:G==">"?z>0:G=="<="?z<=0:G==">="?z>=0:z!=0);continue}
l=n1(l);r=n1(r);let a=l.v,b=r.v,G=o.v
if(G=="/")l=b?N(a/b):D;else if(G=="^"){let z=a**b;l=a==0&&b<=0?b?D:U:isFinite(z)?N(z):U}
else l=N(G=="+"?a+b:G=="-"?a-b:a*b)}
return l}
let un=()=>{if(at(3)&&"-+".includes(K[p].v)){let o=j().v,v=n1(un());return o=="+"?v:N(-v.v)}return po()}
let po=()=>{let n=pf();while(at(12)){j();n=n1(n);if(!n.t)return n;n=N(n.v/100)}return n}
let pf=()=>{let c=K[p];if(!c)return V
if(c.t<3)return j(),c.t==1?N(+c.v):S(c.v)
if(c.t>9&&c.t<12)return j(),B(c.t<11)
if(c.t==7){j();let a=ref(c.v);if(!a)return R
if(at(8)){j();let b=at(7)&&ref(j().v);return b?{t:5,cells:rg(a,b)}:R}
return ev(cn(a.c,a.r),w)}
if(c.t==9){let n=c.v;j();if(!at(4))return Q;j(); if(n=="IF"){let sk=()=>{let d=0;for(;;){let t=K[p];if(!t)return
if(t.t==4){d++;p++}else if(t.t==5){if(!d)return;d--;p++}else if(t.t==6&&!d)return;else p++}}
let c2=n3(x(0));at(6)&&j(); let a=c2.v?th(x(0)):(sk(),at(6)?(j(),th(x(0))):B(0)); at(6)&&(j(),sk());at(5)&&j();return a} let X=[];if(K[p]&&!at(5)){do{X.push(x(0))}while(at(6)&&j())} at(5)&&j();return ap(n,X,w,ev,g)} if(c.t==4){j();let e=x(0);at(5)&&j();return e} j();return Q}
return x(0)}
let ou=""
for(let k of F.keys()){let v=ev(k,new Set);ou+=k+"\t"+[v.v,v.v,JSON.stringify(v.v),v.v?"TRUE":"FALSE",0][v.t]+"\n"}
let o=OUT+"/"+I;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+"/values.txt",ou)}
for(let I of fs.readdirSync(IN)){if(fs.existsSync(IN+"/"+I+"/workbook.txt"))rb(I)}
