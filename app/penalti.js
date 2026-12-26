// Pênaltis x1: um bate, o outro defende, ao vivo nos dois celulares
;(()=>{
const TAU=Math.PI*2,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),entre=(a,b,k)=>a+(b-a)*k,suave=k=>k*k*(3-2*k),sai3=k=>1-(1-k)**3

/* Palco: um canvas que ocupa o espaço livre e só redesenha com o jogo aberto */
const PALCO={raf:0,ro:null,
  abre(quadro,medida){this.fecha();const c=$('cv'),g=c.getContext('2d'),P={c,g,W:0,H:0,t:0}
    const mede=()=>{const r=c.parentNode.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=Math.round(r.width),H=Math.round(r.height);if(!W||!H||W===P.W&&H===P.H)return;P.W=W;P.H=H;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);P.d=d;medida(P)}
    mede();this.ro=new ResizeObserver(mede);this.ro.observe(c.parentNode)
    let u=0;const passo=t=>{this.raf=requestAnimationFrame(passo);if(document.hidden||!P.W)return;const dt=Math.min(.034,(t-(u||t))/1000);u=t;P.t+=dt;quadro(P,dt)};this.raf=requestAnimationFrame(passo);return P},
  fecha(){cancelAnimationFrame(this.raf);this.ro?.disconnect();this.ro=null}}
const tela2=(P,f)=>{const c=document.createElement('canvas');c.width=P.W*P.d;c.height=P.H*P.d;const g=c.getContext('2d');g.scale(P.d,P.d);f(g,P.W,P.H);return c}
const grita=(t,cor='#fff',sub='')=>{const e=$('grito');if(!e)return;e.innerHTML=`<b style="color:${cor}">${t}</b>${sub?`<span>${sub}</span>`:''}`;e.className='';e.offsetWidth;e.className='vai'}
const caixaR=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)}
/* Bola: doze gomos presos numa esfera que gira */
const ICO=(()=>{const f=(1+5**.5)/2,n=Math.hypot(1,f),L=[];for(const a of[-1,1])for(const b of[-f,f])L.push([0,a/n,b/n],[a/n,b/n,0],[b/n,0,a/n]);return L})()
function desBola(g,x,y,r,rx,ry,esc2=1){
  if(r<1)return;g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle='#fff';g.fill();g.clip()
  const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),gira=([a,b,c])=>{const x1=a*cy+c*sy,z1=c*cy-a*sy;return[x1,b*cx-z1*sx,b*sx+z1*cx]}
  g.fillStyle='#17161b'
  for(const v of ICO){const c=gira(v);if(c[2]<-.25)continue
    const u=Math.abs(v[1])<.9?[0,1,0]:[1,0,0],a=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]],m=Math.hypot(...a),A=a.map(k=>k/m),B=[v[1]*A[2]-v[2]*A[1],v[2]*A[0]-v[0]*A[2],v[0]*A[1]-v[1]*A[0]]
    g.beginPath();for(let i=0;i<5;i++){const t=i*TAU/5,p=gira([0,1,2].map(k=>v[k]*.93+(A[k]*Math.cos(t)+B[k]*Math.sin(t))*.37));g.lineTo(p[0]*r,p[1]*r)}g.closePath();g.fill()}
  g.beginPath();g.arc(-r*.28,-r*.3,r*1.180,0,TAU);g.arc(0,0,r*1.6,0,TAU,true);g.fillStyle='rgba(20,18,40,.2)';g.fill();g.restore()
  g.beginPath();g.arc(x,y,r,0,TAU);g.lineWidth=Math.max(1,r*.09)*esc2;g.strokeStyle='#17161b';g.stroke()}
const PELE=['#8d5524','#c68642','#e0ac69','#f1c27d','#5c3a21'],coresDe=p=>{const t=TEMAS[p?.tema]||TEMAS.verde;return[t[1],t[3],t[2]]},rgb=(h,a)=>`rgba(255,255,255,${a})`
/* Estádio em perspectiva. Metros: x para o lado, y para cima, z até o gol */
const GL=3.66,GA=2.44
// Clima de cada fase: céu de cima e de baixo, arquibancada, sombra da torcida, grama
const CLIMA=[{n:'Noite',c:['#141333','#2b2a63'],a:['#1d1c44','#22214f','#272659'],s:'20,19,51',e:1,l:1,g:['#1f9a55','#25a75e']},{n:'Dia de sol',c:['#3fa9e8','#bfe8fb'],a:['#5b6b8c','#66779a','#7183a6'],s:'40,55,90',sol:'#ffe169',l:.55,g:['#2fae5c','#39bd68']},{n:'Fim de tarde',c:['#6b3a8c','#ff9a5a'],a:['#4a2a5e','#53306a','#5d3776'],s:'60,25,70',sol:'#ffd9a0',l:.75,g:['#2a9450','#33a35b']},{n:'Chuva',c:['#39475a','#7488a0'],a:['#2e3a4a','#354355','#3d4c60'],s:'30,40,55',ch:1,l:.95,g:['#1c7f4a','#218a52']}]
function campo(P,D,cam,alt,larg,cor,cl=0){
  const f=Math.min(larg*P.W*(D+cam)/(2*GL),(P.H*.46)*cam/alt),hor=P.H*.755-f*alt/cam,C={f,hor,cam,alt,D,px:0}
  C.p=(x,y,z)=>{const e=f/(z+cam);return[P.W/2+(x-C.px)*e,hor+(alt-y)*e,e]}
  C.fundo=[0,1].map(fr=>tela2(P,(g,W,H)=>estadio(g,W,H,C,fr,cor,CLIMA[cl])));return C}
function estadio(g,W,H,C,fest,cor,Q){
  const R=semente(77),base=C.p(0,0,C.D+7)[1],e0=C.p(0,0,C.D+7)[2],pl=base-e0*1.1
  let G2=g.createLinearGradient(0,0,0,pl);G2.addColorStop(0,Q.c[0]);G2.addColorStop(1,Q.c[1]);g.fillStyle=G2;g.fillRect(0,0,W,H);const NV=(x,y,q,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,q*.55,0,TAU);g.arc(x+q*.6,y-q*.25,q*.7,0,TAU);g.arc(x+q*1.300,y,q*.5,0,TAU);g.fill();caixaR(g,x-q*.5,y,q*2.300,q*.52,q*.26);g.fill()}
  if(Q.sol){g.fillStyle=Q.sol;g.beginPath();g.arc(W*.7,H*.15,W*.075,0,TAU);g.fill();const c=Q.n[0]==='D'?'#fff':'#ffc59a';NV(W*.22,H*.12,W*.075,c);NV(W*.44,H*.22,W*.05,c)}
  if(Q.ch)for(const[x,y,q]of[[.12,.08,.13],[.45,.13,.16],[.74,.07,.13]])NV(W*x,H*y,W*q,'#5a6b80')
  // arquibancada cheia de monstrinhos
  const topo=H*.13,lh=Math.max(19,W*.058),nl=Math.ceil((pl-topo)/lh),CT=['#1c9a62','#f0b429','#e2312d','#2f7df0','#ff8fc7','#8b55c4','#f07a1f','#53b9ee'];g.fillStyle=Q.a[0];g.fillRect(0,topo,W,pl-topo)
  for(let l=0;l<nl;l++){const y=pl-(nl-l)*lh+lh*.35,q=l/nl,s=entre(.32,.44,q)*lh;g.fillStyle=l%2?Q.a[1]:Q.a[2];g.fillRect(0,y-lh*.35,W,lh+1);if(y<topo+4)continue
    for(let x=-s+R()*s*2;x<W+s;x+=s*2.300){const k=R(),k2=R(),k3=R(),yy=y-(fest?k*s*1.200:0);if(k2<.04)continue;g.fillStyle=CT[k3*CT.length|0];if(fest&&k>.3){g.strokeStyle=g.fillStyle;g.lineWidth=s*.42;g.lineCap='round';g.beginPath();g.moveTo(x-s*.7,yy+s*.8);g.lineTo(x-s*1.150,yy-s*.5);g.moveTo(x+s*.7,yy+s*.8);g.lineTo(x+s*1.150,yy-s*.5);g.stroke()}
      g.beginPath();if(k2<.34)g.arc(x,yy+s*.3,s,0,TAU);else g.roundRect(x-s*.92,yy-s*.7,s*1.840,s*2.900,[s*.9,s*.9,0,0]);g.fill();if(k2>.8){g.beginPath();g.moveTo(x-s*.8,yy-s*.2);g.lineTo(x-s*.75,yy-s*1.200);g.lineTo(x-s*.1,yy-s*.6);g.moveTo(x+s*.8,yy-s*.2);g.lineTo(x+s*.75,yy-s*1.200);g.lineTo(x+s*.1,yy-s*.6);g.fill()}
      const um=k<.22;for(const e of um?[0]:[-1,1]){g.fillStyle='#fff';g.beginPath();g.arc(x+e*s*.38,yy+s*.1,s*(um?.42:.3),0,TAU);g.fill();g.fillStyle='#17161b';g.beginPath();g.arc(x+e*s*.38,yy+s*.16,s*(um?.2:.15),0,TAU);g.fill()}if(fest){g.beginPath();g.arc(x,yy+s*.62,s*.26,0,Math.PI);g.fill()}
    }g.fillStyle=`rgba(${Q.s},${entre(.62,.2,q)})`;g.fillRect(0,y-lh*.7,W,lh+1)}
  // placas
  const px=W/2,hP=base-pl;g.fillStyle='#17161b';g.fillRect(0,pl,W,hP);const TX=['CRAVOU',null],lw=Math.max(92,hP*5);for(let x=-lw*.5,i=0;x<W;x+=lw,i++){g.fillStyle=i%2?cor[0]:'#f0b429';g.fillRect(x+1.500,pl+2,lw-3,hP-4);g.fillStyle=i%2?cor[2]:'#17161b';g.font=`800 ${hP*.6}px Figtree,sans-serif`;g.textAlign='center';g.fillText('CRAVOU',x+lw/2,pl+hP*.71)}
  // gramado em faixas
  g.fillStyle=Q.g[0];g.fillRect(0,base,W,H-base)
  for(let z=C.D+7,i=0;z>-C.cam+.6;z-=2.75,i++){if(i%2)continue;const a=C.p(0,0,z)[1],b=C.p(0,0,Math.max(-C.cam+.6,z-2.75))[1];g.fillStyle=Q.g[1];g.fillRect(0,a,W,b-a+.5)}
  const q=(x0,z0,x1,z1,w=.12)=>{const h=z0===z1,A=h?[[x0,z0-w/2],[x1,z0-w/2],[x1,z0+w/2],[x0,z0+w/2]]:[[x0-w/2,z0],[x0+w/2,z0],[x1+w/2,z1],[x1-w/2,z1]];g.beginPath();A.forEach(([x,z])=>{const p=C.p(x,0,Math.max(z,-C.cam+.7));g.lineTo(p[0],p[1])});g.closePath();g.fill()}
  g.fillStyle='rgba(255,255,255,.88)';q(-40,C.D,40,C.D);for(const[a,b]of[[9.16,5.5],[20.16,16.5]]){q(-a,C.D,-a,C.D-b);q(a,C.D,a,C.D-b);q(-a,C.D-b,a,C.D-b)}}
function rede(g,C,gx,puxa){
  const D=C.D,F=1.7;const pt=(x,y,z)=>{let k=0;if(puxa){const d=Math.hypot(x-puxa.x,y-puxa.y);k=Math.exp(-d*d*1.4)*puxa.f}const p=C.p(gx+x,y,D+z+k);return p}
  g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.5)';g.beginPath();const lin=(A,n)=>{for(let i=0;i<=n;i++){const p=pt(...A(i/n));i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}}
  const N=puxa?14:2;for(let i=0;i<=18;i++){const x=entre(-GL,GL,i/18);lin(t=>[x,GA*(1-t),F],puxa?7:1);lin(t=>[x,GA,F*t],1)}
  for(let i=0;i<=6;i++){const y=GA*i/6;lin(t=>[entre(-GL,GL,t),y,F],N);lin(t=>[-GL,y,F*t],1);lin(t=>[GL,y,F*t],1)}
  for(const l of[-GL,GL])for(let i=1;i<4;i++)lin(t=>[l,GA*t,F*i/4],1);g.stroke()}
function traves(g,C,gx){const a=C.p(gx-GL,0,C.D),b=C.p(gx-GL,GA,C.D),c=C.p(gx+GL,GA,C.D),d=C.p(gx+GL,0,C.D),w=Math.max(4,a[2]*.13);g.lineJoin='round';g.lineCap='butt'
  g.beginPath();for(const p of[a,b,c,d])g.lineTo(p[0],p[1]);g.lineWidth=w+2.400;g.strokeStyle='rgba(23,22,27,.55)';g.stroke();g.lineWidth=w;g.strokeStyle='#fff';g.stroke()}
const sombra=(g,C,x,z,r,a=.26)=>{const p=C.p(x,0,z);g.fillStyle=`rgba(8,40,22,${a})`;g.beginPath();g.ellipse(p[0],p[1],r*p[2],r*p[2]*.26,0,0,TAU);g.fill()}
const CONF=[];function soltaConf(P){CONF.length=0;for(let i=0;i<60;i++)CONF.push({x:Math.random()*P.W,y:-Math.random()*P.H*.4,v:P.H*(.35+Math.random()*.4),a:Math.random()*6,c:['#f0b429','#fff','#1c9a62','#2f6fd0','#d8423a'][i%5]})}
function pintaConf(g,P,dt){for(let i=CONF.length;i--;){const c=CONF[i];c.y+=c.v*dt;c.a+=dt*7;if(c.y>P.H){CONF.splice(i,1);continue}g.save();g.translate(c.x+Math.sin(c.a)*8,c.y);g.rotate(c.a);g.fillStyle=c.c;g.fillRect(-4,-2.500*Math.cos(c.a*1.3),8,5*Math.cos(c.a*1.3));g.restore()}}

/* Os monstrinhos viram imagem para entrar no campo. De costas, somem o rosto e os olhos */
const IMGS={},img=(u,m,h)=>{const k=[u,m?.est,m?.tema,h].join('|');if(!IMGS[k]){const x=new Image();let s=bicho(u,m,h==='costas'?'feliz':h);if(h==='costas')s=bichoCostas(u,m);x.src='data:image/svg+xml,'+encodeURIComponent(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" ').replace('viewBox="0 0 100 100"','viewBox="-10 -16 120 120"'));IMGS[k]=x}return IMGS[k]}
const poeB=(g,i,x,y,s,{ang=0,sx=1,sy=1}={})=>{if(!i.complete||!i.naturalWidth)return;const T=s*1.950;g.save();g.translate(x,y);g.rotate(ang);g.scale(sx,sy);g.drawImage(i,-T/2,-T*.955,T,T);g.restore()}
function goleiroB(g,C,kx,hx,hy,u,q,t,hum){
  const dx=hx-kx,D=C.D-.15,perto=Math.abs(dx)<.75,th=perto?0:Math.sign(dx)*Math.min(Math.acos(lim(hy/2.15,0,1))+.1,Math.max(.6,Math.min(1.3,Math.abs(dx)*.5))),fx=perto?kx+dx*.8:hx-1.950*Math.sin(th),fy=perto?Math.max(0,hy-2):Math.max(0,hy-1.950*Math.cos(th)),e=sai3(u),pul=Math.sin(Math.min(1,u)*Math.PI/2)
  const x=entre(kx,fx,e)+(u?0:Math.sin(t*2.6)*.18),y=fy*pul+(u?0:Math.abs(Math.sin(t*5.2))*.07),p=C.p(x,y,D);sombra(g,C,x+Math.sin(th)*u*.7,D,.5+u*.3)
  const s=p[2],a=th*e,mao=l=>{const r=u?entre(.3,perto?.05:.1,e):.52+Math.sin(t*5.2)*.03,alt=u?entre(1,perto?Math.max(.4,Math.min(2,hy-y)):1.950,e):1.050;return[l*r,alt]}
  g.save();g.translate(p[0],p[1]);g.rotate(a);g.lineCap='round';for(const l of[-1,1]){const m=mao(l);for(const[c,w]of[['#17161b',.21],[q.c,.135]]){g.strokeStyle=c;g.lineWidth=w*s;g.beginPath();g.moveTo(l*.42*s,-.72*s);g.quadraticCurveTo(l*.72*s,-.9*s,m[0]*s,-m[1]*s);g.stroke()}}g.restore()
  poeB(g,img(q.u,q.m,hum),p[0],p[1],s,{ang:a,sy:u?1:1-Math.abs(Math.sin(t*5.2+1.500))*.04})
  g.save();g.translate(p[0],p[1]);g.rotate(a);for(const l of[-1,1]){const m=mao(l);g.beginPath();g.arc(m[0]*s,-m[1]*s,.17*s,0,TAU);g.fillStyle='#fff';g.fill();g.lineWidth=.05*s;g.strokeStyle='#17161b';g.stroke()}g.restore()}

let P,C,CC='',an=null,pap='ve',mir=null,pul=null,cav=false,zo=0,trem=0,ult=-1
const ordP=()=>FES.le('cfg/o').split(','),NV=()=>{const n=ordP().length;return n<4?5:n<6?3:2},TOT=()=>ordP().length*NV()
// Cobrança h: quem bate e quem defende. Com mais gente, cada rodada muda o goleiro
const duelo=h=>{const O=ordP(),n=O.length,i=h%n,r=Math.floor(h/n);return{b:O[i],g:O[(i+1+r%(n-1))%n]}}
const esc1=(h,u)=>{const v=FES.le(`p/r${h}/${u}`);return v==null?null:v.split(';').map(Number)}
const AL=1.050
const lance=h=>{const{b,g}=duelo(h),R=semente(GRP.sala.sem+h*31),l=R()<.5?-1:1,B=esc1(h,b)||[l*R()*3,.4+R()*1.6,0],G=esc1(h,g)||[(R()*2-1)*2.800,.5+R()*1.4],[x,y,c]=B,[gx,gy]=G
  const trv=Math.abs(Math.abs(x)-GL)<.1&&y<GA+.1||Math.abs(y-GA)<.1&&Math.abs(x)<GL,fora=Math.abs(x)>GL||y>GA,pega=c?Math.abs(gx)<1.150:Math.hypot(x-gx,(y-gy)*1.100)<AL;return{b,g,x,y,c,gx,gy,r:trv?'t':fora?'f':pega?'d':'g'}}
const golsP=ate=>{const P={};ordP().forEach(u=>P[u]=0);for(let h=0;h<=ate;h++){const L=lance(h);if(L.r==='g')P[L.b]++}return P}
const pontosP=ate=>{const P={};ordP().forEach(u=>P[u]=0);for(let h=0;h<=ate;h++){const L=lance(h);P[L.r==='g'?L.b:L.g]++}return P}
// No x1 acaba antes se não dá mais para alcançar; empate vai para as alternadas
const acabouP=h=>{const O=ordP();if(O.length>2)return h+1>=TOT();const G=golsP(h),a=G[O[0]],b=G[O[1]],n=h+1,ra=Math.max(0,5-Math.ceil(n/2)),rb=Math.max(0,5-Math.floor(n/2));if(n<10)return a>b+rb||b>a+ra;return n%2===0&&(a!==b||n>=30)}
const ruido=(d=1.2,v=.1)=>{if(S.mudo)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.min(1,i/n*8)*(1-i/n)**1.5;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=v*2;s.connect(f).connect(g).connect(AC.destination);s.start()}catch{}}
const pe=(t,s='',x='')=>{$('pe').innerHTML=`${t?`<h3>${t}</h3>`:''}${s?`<p class="dc2">${s}</p>`:''}${x}`}
function palcoP(){if($('cv')&&PALCO.raf)return;cascaF('','<div class="pal2"><canvas id="cv"></canvas><div id="grito" aria-live="polite"></div></div>','');P=PALCO.abre(quadro,p=>{const k=p.W+'x'+p.H;if(CC!==k||!C){C=campo(p,11,11,2.700,.93,['#5b2bb5','#ffcf2e','#fff'],0);CC=k}})
  const c=$('cv'),xy=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*P.W,y=(e.clientY-r.top)/r.height*P.H,q=C.f/(11+C.cam);return[(x-P.W/2)/q,C.alt-(y-C.hor)/q]};let id=null,p0=null,a0=null
  // O dedo não precisa cobrir o gol: a mira anda junto com o arrasto
  c.onpointerdown=e=>{if(an||id!=null||pap!=='bate'&&pap!=='pula')return;id=e.pointerId;try{c.setPointerCapture(id)}catch{}const q=xy(e),no=Math.abs(q[0])<GL+.8&&q[1]>-.4&&q[1]<GA+1;p0=q;if(pap==='bate'){a0=no?[lim(q[0],-4.200,4.200),lim(q[1],.2,3.200)]:[0,1.200];mir={x:a0[0],y:a0[1],t:0}}else{const g=pul||{x:0,y:1};a0=no?[lim(q[0],-3.300,3.300),lim(q[1],.35,2.150)]:[g.x,g.y];pul={x:a0[0],y:a0[1],v:1}}som('tec');vibra(10)}
  c.onpointermove=e=>{if(e.pointerId!==id)return;const q=xy(e),x=a0[0]+(q[0]-p0[0])*1.150,y=a0[1]+(q[1]-p0[1])*1.150;if(mir&&pap==='bate'){mir.x=lim(x,-4.200,4.200);mir.y=lim(y,.2,3.200)}else if(pul&&pap==='pula'){pul.x=lim(x,-3.300,3.300);pul.y=lim(y,.35,2.150)}}
  const f=e=>{if(e.pointerId!==id)return;id=null;if(pap==='bate'&&mir)chuta();else if(pap==='pula'&&pul)pe('Vai pular aqui?','Arraste para mudar','<button class="bt" id="bPu">Pronto</button>'),$('bPu').onclick=()=>pula()};c.onpointerup=f;c.onpointercancel=e=>{if(e.pointerId===id){id=null;mir=null}}}
// A mira fecha enquanto você segura; se demorar demais, a perna treme e ela abre de novo
const erroM=t=>t<1.100?entre(1.150,.1,sai3(t/1.100)):t<1.800?.1:Math.min(1.100,.1+(t-1.800)*.55)
function manda1(v){const h=FES.f().r,antes=pap;pap='ok';vibra(18);const D=duelo(h);pe(`Esperando ${esc(FES.nome(antes==='bate'?D.g:D.b))}`,'Aproveite para provocar',REACF());ligaReac();FES.poe(`p/r${h}/${EU}`,v).catch(()=>{if(FES.f().r===h){pap=antes;botaP()}})}
function chuta(){const e=erroM(mir.t),a=Math.random()*TAU,d=e*Math.sqrt(Math.random()),x=cav?mir.x*.18:mir.x+Math.cos(a)*d,y=cav?1.050:Math.max(.13,mir.y+Math.sin(a)*d);fala(cav?'Cavadinha! Que coragem':e<.2?'Mira perfeita!':e<.5?'Boa!':'Saiu torto…',1200);manda1(`${x.toFixed(2)};${y.toFixed(2)};${cav?1:0}`)}
function pula(){if(pap!=='pula')return;const q=pul||{x:0,y:1};manda1(`${q.x.toFixed(2)};${q.y.toFixed(2)}`)}
function botaP(){const D=duelo(FES.f().r);if(pap==='bate'){pe('Segure, mire e solte!',cav?'Cavadinha: vai devagar no meio':'Solte quando o círculo ficar pequeno',`<button class="bt cavB" id="bCv" aria-pressed="${cav}">🥄 Cavadinha</button>`);$('bCv').onclick=()=>{cav=!cav;som('pista');botaP()}}else if(pap==='pula'){pe('Arraste seu monstrinho','Para onde a bola vai?');}else pe(`${esc(FES.nome(D.b))} contra ${esc(FES.nome(D.g))}`,'Quem leva essa?',REACF()),ligaReac()}

/* Telão com o placar */
function telao(g,W,H,h,t){const O=ordP(),x1=O.length===2,G=x1?golsP(h):pontosP(h),D=duelo(FES.f().r),w=Math.min(W-24,430),al=x1?Math.min(112,H*.155):Math.min(84,H*.12),x=(W-w)/2,y=15;g.fillStyle='#17161b';for(const q of[.2,.8]){g.fillRect(x+w*q-4,y+al-2,8,H*.08)}caixaR(g,x,y,w,al,20);g.fill();g.fillStyle='#2b2a63';caixaR(g,x+6,y+6,w-12,al-12,15);g.fill();g.textAlign='center'
  if(x1){O.forEach((u,l)=>{const cx=x+w*(l?.82:.18),v=D.b===u,s=al*.5;poeB(g,img(u,FES.m(u),v?'festa':'feliz'),cx,y+al*.64+(v?-Math.abs(Math.sin(t*5))*4:0),s*.9);g.fillStyle='#fff';g.font=`800 ${al*.135}px Figtree,sans-serif`;let n=FES.nome(u);while(n.length>3&&g.measureText(n).width>w*.32)n=n.slice(0,-1);g.fillText(n,cx,y+al*.87)
      const n0=Math.max(0,Math.floor(Math.max(h,0)/2)-4);for(let i=0;i<5;i++){const q=(i+n0)*2+l,px=x+w*.5+(l?1:-1)*(w*.045+(l?i:4-i)*al*.135)+(l?0:0),py=y+al*.78;g.beginPath();g.arc(px,py,al*.05,0,TAU);const f=q<=h?lance(q).r==='g'?'#1fae6a':'#e2312d':null;g.fillStyle=f||'#ffffff2b';g.fill();if(!f&&q===FES.f().r){g.strokeStyle='#ffcf2e';g.lineWidth=3;g.stroke()}}});g.fillStyle='#ffcf2e';g.font=`800 ${al*.46}px Figtree,sans-serif`;g.fillText(`${G[O[0]]}`,x+w*.41,y+al*.56);g.fillText(`${G[O[1]]}`,x+w*.59,y+al*.56);g.fillStyle='#fff9';g.font=`800 ${al*.2}px Figtree,sans-serif`;g.fillText('x',x+w*.5,y+al*.5)}
  else O.forEach((u,i)=>{const n=O.length,cw=(w-24)/n,cx=x+12+cw*(i+.5),v=D.b===u,d=D.g===u;if(v||d){g.fillStyle=v?'#ffcf2e':'#fff';caixaR(g,cx-cw/2+3,y+11,cw-6,al-22,12);g.fill()}poeB(g,img(u,FES.m(u),v?'festa':'feliz'),cx-cw*.17,y+al*.76,Math.min(al*.5,cw*.42));g.fillStyle=v||d?'#17161b':'#fff';g.font=`800 ${al*.34}px Figtree,sans-serif`;g.fillText(G[u],cx+cw*.25,y+al*.62)})}
function quadro(p,dt){
  const g=p.g,W=p.W,H=p.H,f=FES.f();if(!f||!C)return;const D=duelo(f.r),cg=coresDe(FES.m(D.g))[0],qB={u:D.b,m:FES.m(D.b)},qG={u:D.g,m:FES.m(D.g),c:cg==='#1b1a20'?'#5b5866':cg}
  const vai=an&&an.fez==null;if(vai&&an.t>an.T*.5)dt*=an.L.c?.75:.4
  const A=an&&!vai?an.t-an.fez:0,fest=an&&!vai&&Math.sin(p.t*14)>0?1:0;zo+=((an&&an.t>-.2?A>1.250?0:.3*lim((an.t+.2)/(an.T+.2),0,1):0)-zo)*Math.min(1,dt*(vai?14:7));trem=Math.max(0,trem-dt*2.4)
  const fx=an&&an.t>0?lim(an.tx,-3,3)*.45:0,c0=C.p(fx,1.200,11);g.save();g.translate(c0[0]+(Math.random()-.5)*trem*15,c0[1]+(Math.random()-.5)*trem*15);g.scale(1+zo,1+zo);g.translate(-c0[0],-c0[1]);g.drawImage(C.fundo[fest],0,0,W,H)
  if(an){const v=an.t;an.t+=dt;if(v<0&&an.t>=0){toca([[150,0,.05],[125,.02,.07]]);vibra(15)}if(vai&&an.t>=an.T)chega(p)}if(mir)mir.t+=dt
  const t=an?Math.max(0,an.t):0,k=an?t/an.T:0;let B=[0,.13,0],puxa=null
  const voo=q=>[an.tx*q,.13+(an.ty-.13)*q+(an.L.c?1.900:an.ty>1?.35:.12)*4*q*(1-q),11*q]
  if(an&&an.fez==null)B=voo(Math.min(1,k));else if(an){const X=an.tx,Y=an.ty,s=Math.sign(X-an.hx)||1;if(an.r==='g'){const u=Math.min(1,A/.12);B=[X,Math.max(.11,Y-4*Math.max(0,A-.12)**2),11+1.45*u];puxa={x:X,y:Y,f:.85*Math.exp(-A*2.6)*Math.cos(A*13)}}else if(an.r==='d')B=an.L.c?[an.hx,1,10.700]:[X+s*2.4*A,Math.max(.11,Y+1.8*A-4.9*A*A),10.700-3*A];else if(an.r==='t')B=[X*(1-A*.25),Math.max(.11,Y+(Y>2?2.4:.6)*A-4.9*A*A),11-5*Math.min(A,.9)];else B=[X*(1+A*.35),Math.max(.11,Y+(Y>1?1.2:0)*A),11+7*Math.min(A,.6)]}
  const bola=()=>{const q=C.p(...B);if(an&&an.t>0&&A<.8){an.ro+=dt*(vai?17:5);if(vai)for(let i=7;i;i--){const z=k-i*.035;if(z<0)continue;const r=C.p(...voo(z));g.fillStyle=`rgba(255,207,46,${.55-i*.07})`;g.beginPath();g.arc(r[0],r[1],r[2]*.19*(1-i*.08),0,TAU);g.fill()}}sombra(g,C,B[0],B[2],.24,lim(.34-B[1]*.06,.08,.3));desBola(g,q[0],q[1],q[2]*.19,an?an.ro:.5,.35)}
  const tr=B[2]>11.05;rede(g,C,0,puxa);if(tr)bola();traves(g,C,0)
  // alcance das luvas, para quem defende
  const def=!an&&pul&&(pap==='pula'||pap==='ok'&&D.g===EU);if(def){const q=C.p(pul.x,pul.y,11),r=q[2]*AL;g.fillStyle='rgba(255,207,46,.3)';g.strokeStyle='#ffcf2e';g.lineWidth=3;g.setLineDash([9,7]);g.lineDashOffset=-p.t*22;g.beginPath();g.arc(q[0],q[1],r,0,TAU);g.fill();g.stroke();g.setLineDash([])}
  goleiroB(g,C,0,an?an.hx:def?pul.x:0,an?an.hy:def?pul.y:1,an?lim((an.t-(an.L.c?.02:.05))/((an.L.c?.5:an.T)-.03),0,1):def?.85:0,qG,p.t,!an?def?'uau':'pensa':vai?'uau':an.r==='g'?'triste':'festa')
  if(!an&&pap==='pula'&&!pul){const m=(p.t%2)/2,q=C.p(Math.sin(m*TAU)*2.300,1.200,11);dedoP(g,q[0],q[1])}
  // mira de quem bate
  if(!an&&pap==='bate'){if(mir){const e=erroM(mir.t),q=C.p(mir.x,mir.y,11),ok=e<.2,o=C.p(0,.2,0);if(cav){const m=C.p(0,1.050,11);g.strokeStyle='#ffcf2e';g.lineWidth=5;g.setLineDash([2,11]);g.lineCap='round';g.beginPath();g.moveTo(o[0],o[1]);g.quadraticCurveTo((o[0]+m[0])/2,m[1]-H*.2,m[0],m[1]);g.stroke();g.setLineDash([])}else{g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=5;g.lineCap='round';g.setLineDash([2,12]);g.lineDashOffset=-p.t*50;g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(q[0],q[1]);g.stroke();g.setLineDash([]);const R0=q[2]*Math.max(.2,e);g.beginPath();g.arc(q[0],q[1],R0,0,TAU);g.fillStyle=ok?'rgba(31,174,106,.45)':'rgba(255,207,46,.25)';g.fill();g.lineWidth=5;g.strokeStyle='#17161b';g.stroke();g.lineWidth=3;g.strokeStyle=ok?'#3df08f':mir.t>1.800?'#ff6b5e':'#ffcf2e';g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(q[0],q[1],5,0,TAU);g.fill()}}
    else{const m=(p.t%2.600)/2.600,u=suave(lim(m/.55,0,1)),a=C.p(0,.2,0),b=C.p(2.500,1.700,11);dedoP(g,entre(a[0],b[0],u),entre(a[1],b[1],u),m>.55)}}
  if(!tr&&B[2]>.3)bola()
  // quem bate vem quicando e chuta
  const c=an?lim((an.t+.62)/.62,0,1):0,bx=entre(-1.450,-.68,suave(c)),bz=entre(-1.300,-.2,suave(c)),corr=an&&c<1,pl=corr?Math.abs(Math.sin(c*11))*.22:!an?Math.abs(Math.sin(p.t*2.200))*.05:!vai&&an.r==='g'?Math.abs(Math.sin(A*9))*.45:0,q=C.p(bx,pl,bz),ch=an&&an.t>0?Math.max(0,1-an.t*3):0;sombra(g,C,bx,bz,.42);poeB(g,img(qB.u,qB.m,'costas'),q[0],q[1],q[2]*.8,{ang:ch*.34+(corr?Math.sin(c*11)*.1:0),sy:ch?1-ch*.1:1})
  if(!tr&&B[2]<=.3)bola();g.restore();telao(g,W,H,an&&!vai?an.h:f.e==='chuta'?f.r-1:f.r-1,p.t);pintaConf(g,p,dt)}
const dedoP=(g,x,y,solta)=>{g.save();g.translate(x,y);if(!solta){g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(0,0,24,0,TAU);g.fill()}g.fillStyle='#fff';g.strokeStyle='#17161b';g.lineWidth=3.500;g.lineJoin='round';g.beginPath();g.moveTo(-6,2);g.quadraticCurveTo(-6,-7,0,-7);g.quadraticCurveTo(6,-7,6,2);g.lineTo(6,16);g.lineTo(18,20);g.quadraticCurveTo(24,23,22,30);g.lineTo(18,44);g.lineTo(-6,44);g.lineTo(-16,27);g.quadraticCurveTo(-18,21,-12,22);g.lineTo(-6,26);g.closePath();g.fill();g.stroke();g.restore()}
function chega(p){an.fez=an.t;const L=an.L,gol=L.r==='g',meu=L.b===EU,def=L.g===EU,bom=gol?meu:def;trem=L.r==='t'?1:gol?.8:.5;soltaConf(p);ruido();vibra(bom?[25,40,60]:35);if(gol)toca([[523,0,.1],[659,.1,.1],[784,.2,.22]]);else if(L.r==='t')toca([[880,0,.05],[1320,.02,.2]]);else som(def?'vence':'erro')
  grita(gol?L.c?'DE CAVADINHA!':'GOOOL!':L.r==='d'?L.c?'PEGOU PARADO!':'DEFENDEU!':L.r==='t'?'NA TRAVE!':'PRA FORA!',gol||def?'#ffcf2e':'#fff',gol?`${esc(FES.nome(L.b))} marcou`:L.r==='d'?`${esc(FES.nome(L.g))} pegou`:`${esc(FES.nome(L.b))} perdeu`)}
registraFesta('penalti',{nome:'Pênaltis x1',sub:'Um bate, o outro defende',largo:1,cor:'#1f9a55',txt:'#fff',arte:`<svg class="mp" viewBox="0 0 150 96" aria-hidden="true"><path d="M14 92V10h122v82" fill="none" stroke="#fff" stroke-width="6"/><path d="M34 10v82M54 10v82M75 10v82M96 10v82M116 10v82M14 30h122M14 50h122M14 70h122" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/><g class="gk"><path d="M55 66Q38 58 38 42M95 66q17-8 17-24" fill="none" stroke="#17161b" stroke-width="13" stroke-linecap="round"/><path d="M55 66Q38 58 38 42M95 66q17-8 17-24" fill="none" stroke="#f0652f" stroke-width="8" stroke-linecap="round"/><path d="M52 93V60a23 23 0 0 1 46 0v33q-6-6-12 0-5-6-11 0-6-6-11 0-6-6-12 0z" fill="#f0652f" stroke="#17161b" stroke-width="3"/><circle cx="66" cy="60" r="7" fill="#fff" stroke="#17161b" stroke-width="2.500"/><circle cx="84" cy="60" r="7" fill="#fff" stroke="#17161b" stroke-width="2.500"/><circle cx="67" cy="59" r="3" fill="#17161b"/><circle cx="85" cy="59" r="3" fill="#17161b"/><path d="M67 73q8 8 16 0z" fill="#17161b"/><circle cx="38" cy="38" r="8" fill="#fff" stroke="#17161b" stroke-width="2.500"/><circle cx="112" cy="38" r="8" fill="#fff" stroke="#17161b" stroke-width="2.500"/></g><circle class="b" cx="122" cy="20" r="9" fill="#fff" stroke="#17161b" stroke-width="2.500"/></svg>`},{
  frase:'Você contra seu amigo: um bate, o outro defende!',passos:[['🎯','Batendo: segure, mire e solte com a mira fechada'],['🧤','Defendendo: arraste o monstrinho até onde a bola vai'],['🥄','Corajoso? Bata de cavadinha e humilhe']],
  cena:()=>`<div class="cen">${bicho('b4',{tema:'azul',est:'m0422'},'festa')}<div class="vsG"><b>X1</b></div>${bicho('b8',{tema:'laranja',est:'m5210'},'uau')}</div>`,
  ajuda:'<p><b>Quem bate:</b> segure o dedo na tela e arraste para mirar. O círculo vai fechando: solte quando ele ficar <b>verde e pequeno</b>. Se segurar demais, a perna treme e ele abre de novo.</p><p><b>Quem defende:</b> arraste seu monstrinho. O círculo tracejado mostra até onde as luvas alcançam.</p><p><b>Cavadinha:</b> a bola vai devagar no meio. É gol se o goleiro pular, e um mico se ele ficar parado!</p><p>São cinco cobranças para cada. Empatou, vai para as alternadas. Com três ou mais pessoas, todos se enfrentam.</p>',
  inicio:q=>({cfg:{o:mistura(q).join(',')},f:{r:0,e:'escolhe',k:0,t:Math.round(agora())+2600}}),placar(){return pontosP(FES.f().r)},
  premios(){const f=FES.f().r,de={},cv={},is={};for(let h=0;h<=f;h++){const L=lance(h);if(L.r==='d')de[L.g]=(de[L.g]||0)+1;if(L.r==='g'&&L.c)cv[L.b]=(cv[L.b]||0)+1;if(L.r==='f'||L.r==='t')is[L.b]=(is[L.b]||0)+1}const a=maisD(de),b=maisD(cv),c=maisD(is);return[a&&['🧤','Paredão',a[0],`defendeu ${a[1]} ${a[1]>1?'vezes':'vez'}`],b&&['🥄','Rei da cavadinha',b[0],'humilhou o goleiro'],c&&['🚀','Pior pontaria',c[0],`errou o gol ${c[1]} ${c[1]>1?'vezes':'vez'}`]]},
  sai(){PALCO.fecha();an=mir=pul=null},
  et:{
   escolhe:{t:15,tic:1,tela(f){an=mir=pul=null;cav=false;CONF.length=0;palcoP();const D=duelo(f.r);pap=esc1(f.r,EU)!=null?'ok':D.b===EU?'bate':D.g===EU?'pula':'ve';if(ordP().length===2&&f.r>=10&&f.r%2===0)grita('ALTERNADAS!','#ffcf2e','Errou, perdeu');else if(pap==='bate')grita('SUA VEZ!','#fff','Você bate');else if(pap==='pula')grita('DEFENDA!','#fff',`${esc(FES.nome(D.b))} vai bater`);if(pap==='ok')pe('Escolha feita','Esperando o outro…');else botaP()},
     pulso(f,r){const s=Math.ceil(r),d=$('pe')?.querySelector('.dc2');if(d&&s<=5&&s>0&&(pap==='bate'||pap==='pula'))d.innerHTML=`<b class="cor5">${s}</b>`;if(r<.6&&!an){if(pap==='pula'&&pul)pula();else if(pap==='bate'&&mir)chuta()}},
     pronto(f){const D=duelo(f.r),V=FES.ativos();return[D.b,D.g].every(u=>esc1(f.r,u)!=null||!V.includes(u))},prox:()=>({e:'chuta'})},
   chuta:{t:4.400,tela(f){palcoP();pap='ve';const L=lance(f.r);an={h:f.r,L,t:-.95,T:L.c?.95:.5,tx:L.x,ty:L.y,r:L.r,fez:null,ro:0,hx:L.r==='d'&&!L.c?entre(L.gx,L.x,.8):L.gx,hy:L.r==='d'&&!L.c?entre(L.gy,L.y,.8):L.gy};mir=pul=null;pe('');toca([[2350,0,.07],[2500,.09,.2]])},
     prox:f=>acabouP(f.r)?{e:'fim'}:{e:'escolhe',r:f.r+1}},
   fim:{t:9e5,tela(){PALCO.fecha();this.encerra()},prox:()=>null}},
  robos(f){if(f.e!=='escolhe')return;const D=duelo(f.r),R=()=>Math.random(),l=()=>R()<.5?-1:1;for(const[u,b]of[[D.b,1],[D.g,0]])if(u!==EU)robo2(f,al(1500,3800),()=>{const c=b&&R()<.12,x=l()*(1.300+R()*2.500),y=.3+R()*2.100;FES.poe(`p/r${f.r}/${u}`,b?`${(c?0:x).toFixed(2)};${(c?1.050:y).toFixed(2)};${c?1:0}`:R()<.15?'0;1':`${(l()*(1.200+R()*1.900)).toFixed(2)};${(.5+R()*1.500).toFixed(2)}`)})}
})
})()
