// Pênaltis x1 em 3D: um desliza o dedo para chutar, o outro toca onde a bola vai
;(()=>{
const TAU=Math.PI*2,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),entre=(a,b,k)=>a+(b-a)*k,suave=k=>(k=lim(k,0,1),k*k*(3-2*k)),sai3=k=>1-(1-lim(k,0,1))**3
const GL=3.66,GA=2.44,DZ=11
const grita=(t,cor='#fff',sub='')=>{const e=$('grito');if(!e)return;e.innerHTML=`<b style="color:${cor}">${t}</b>${sub?`<span>${sub}</span>`:''}`;e.className='';e.offsetWidth;e.className='vai'}
const ruido=(d=1.2,v=.1)=>{if(S.mudo)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.min(1,i/n*8)*(1-i/n)**1.5;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=v*2;s.connect(f).connect(g).connect(AC.destination);s.start()}catch{}}
const pe=(t,s='',x='')=>{$('pe').innerHTML=`${t?`<h3>${t}</h3>`:''}${s?`<p class="dc2">${s}</p>`:''}${x}`}

/* ---- Regras ---- */
const ordP=()=>FES.le('cfg/o').split(','),NV=()=>{const n=ordP().length;return n<4?5:n<6?3:2},TOT=()=>ordP().length*NV()
const duelo=h=>{const O=ordP(),n=O.length,i=h%n,r=Math.floor(h/n);return{b:O[i],g:O[(i+1+r%(n-1))%n]}}
const esc1=(h,q)=>{const v=FES.le(`p/r${h}/${q}`);return v==null?null:v.split(';').map(Number)}
// Chute: x;y;tempo;curva;cavadinha. Defesa: x;y;momento do pulo (0 é a hora do chute)
const chuteDe=h=>{const v=esc1(h,'b');if(v)return v;const R=semente(GRP.sala.sem+h*31),l=R()<.5?-1:1;return[l*R()*2.4,.3+R()*.9,.85,0,0]}
const puloDe=h=>esc1(h,'g')||[0,1.1,9]
// Onde estão as mãos do goleiro no instante t. Quem espera demais não chega no canto
const maoEm=(G,t)=>{const dx=G[0],dy=G[1]-1.15,d=Math.hypot(dx,dy)||.001,a=t-G[2],k=a<=0?0:Math.min(d,.30+a*5.3*Math.min(1,.55+a*2));return[dx/d*k,1.15+dy/d*k,k/d]}
const MAO=.62
const lance=h=>{const{b,g}=duelo(h),B=chuteDe(h),G=puloDe(h),[x,y,T]=B,m=maoEm(G,T),trv=Math.abs(Math.abs(x)-GL)<.11&&y<GA+.1||Math.abs(y-GA)<.11&&Math.abs(x)<GL,fora=Math.abs(x)>GL||y>GA
  // corpo parado também defende o que vem em cima dele
  const corpo=Math.abs(x-m[0]*.45)<.36&&y<(m[2]>.6?1.2:1.95),pega=Math.hypot(x-m[0],y-m[1])<MAO||corpo;return{b,g,x,y,T,cv:B[3],c:B[4],G,m,r:trv?'t':fora?'f':pega?'d':'g'}}
const golsP=ate=>{const P={};ordP().forEach(u=>P[u]=0);for(let h=0;h<=ate;h++){const L=lance(h);if(L.r==='g')P[L.b]++}return P}
const pontosP=ate=>{const P={};ordP().forEach(u=>P[u]=0);for(let h=0;h<=ate;h++){const L=lance(h);P[L.r==='g'?L.b:L.g]++}return P}
const acabouP=h=>{const O=ordP();if(O.length>2)return h+1>=TOT();const G=golsP(h),a=G[O[0]],b=G[O[1]],n=h+1,ra=Math.max(0,5-Math.ceil(n/2)),rb=Math.max(0,5-Math.floor(n/2));if(n<10)return a>b+rb||b>a+ra;return n%2===0&&(a!==b||n>=30)}

/* ---- Estádio ---- */
let T,E=null
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;if(rep){x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.set(...rep)}return x}
// Torcida: cada pessoa com cabeça, cabelo, camisa e, na comemoração, braços para cima
function torcida(fest){return(g,W,H)=>{const R=semente(5),nl=7,lh=H/nl;g.fillStyle='#0c0d1c';g.fillRect(0,0,W,H);const C=['#d9dde6','#b8232c','#157a4c','#1d4fa8','#f0b429','#e8e8ee','#23222c','#c8501a','#5b2d8e','#8fc7e8','#f4f4f6','#7a1f35']
  for(let l=0;l<nl;l++){const y=l*lh;g.fillStyle='#1b1d35';g.fillRect(0,y+lh*.82,W,lh*.18);g.fillStyle='#292c4d';g.fillRect(0,y+lh*.80,W,lh*.05)
    for(let i=0,n=30;i<n;i++){const r=[R(),R(),R(),R(),R(),R()],x=(i+.5+(r[0]-.5)*.34)*W/n,s=lh*(.94+r[1]*.10),pu=fest?-lh*.16*r[4]:0,b=y+lh*.98+pu;if(r[2]<.05)continue;const L=.55+r[5]*.45,pel=new T.Color(TONS[r[3]*6|0]).multiplyScalar(L).getStyle(),cam=new T.Color(C[r[2]*C.length|0]).multiplyScalar(L).getStyle()
      g.lineCap='round';if(fest&&r[4]>.25)for(const k of[-1,1]){g.strokeStyle=cam;g.lineWidth=s*.13;g.beginPath();g.moveTo(x+k*s*.16,b-s*.34);g.lineTo(x+k*s*.27,b-s*.58);g.stroke();g.strokeStyle=pel;g.lineWidth=s*.09;g.beginPath();g.moveTo(x+k*s*.27,b-s*.58);g.lineTo(x+k*s*(.20+r[0]*.12),b-s*.98);g.stroke()}
      g.fillStyle=cam;g.beginPath();g.roundRect(x-s*.20,b-s*.40,s*.40,s*.42,s*.12);g.fill();g.fillStyle='#0003';g.beginPath();g.roundRect(x-s*.20,b-s*.16,s*.40,s*.2,s*.06);g.fill()
      g.fillStyle=pel;g.fillRect(x-s*.05,b-s*.47,s*.1,s*.1);g.beginPath();g.ellipse(x,b-s*.58,s*.105,s*.13,0,0,TAU);g.fill();g.fillStyle=new T.Color(CABS[r[4]*6|0]).getStyle();g.beginPath();g.ellipse(x,b-s*.62,s*.115,s*.10,0,Math.PI*.98,TAU*1.01);g.fill();if(r[1]>.72){g.fillRect(x-s*.12,b-s*.63,s*.03,s*.17);g.fillRect(x+s*.09,b-s*.63,s*.03,s*.17)}
      if(fest&&r[5]>.4){g.fillStyle='#2a0d0c';g.beginPath();g.ellipse(x,b-s*.51,s*.035,s*.028,0,0,TAU);g.fill()}}}}}
function brilho(){return tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(.12,'rgba(255,255,255,.75)');q.addColorStop(.35,'rgba(200,220,255,.18)');q.addColorStop(1,'rgba(160,190,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)})}
function monta3(cv){T=T3X;const r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}),s=new T.Scene(),X={r,s,cam:new T.PerspectiveCamera(30,1,.2,260),W:0,H:0,t:0,pr:Math.min(devicePixelRatio||1,1.75),lent:0,J:{},olha:new T.Vector3(),fov:30}
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;s.background=new T.Color('#070a1d');s.fog=new T.Fog('#141a3a',38,150)
  s.add(new T.HemisphereLight('#cfdcff','#2f6b41',1.5));const l=new T.DirectionalLight('#fffaf0',3.1);l.position.set(-9,19,15);l.target.position.set(0,0,6);l.castShadow=true;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-9,right:9,top:12,bottom:-11,near:4,far:44});l.shadow.bias=-.0006;l.shadow.normalBias=.02;l.shadow.radius=3;s.add(l,l.target);const l2=new T.DirectionalLight('#bcd0ff',1.9);l2.position.set(12,14,-12);s.add(l2)
  // gramado: faixas de corte com textura de grama por cima
  const gr=tex(256,256,(g)=>{const R=semente(9);g.fillStyle='#808080';g.fillRect(0,0,256,256);for(let i=0;i<5200;i++){const v=70+R()*120|0;g.strokeStyle=`rgba(${v},${v},${v},.5)`;g.lineWidth=1+R();const x=R()*256,y=R()*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*5,y-3-R()*7);g.stroke()}},[1,1]);gr.colorSpace=''
  const gm=new T.MeshStandardMaterial({color:'#fff',roughness:.95});gm.onBeforeCompile=q=>{q.uniforms.tG={value:gr};q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D tG;').replace('#include <map_fragment>','float f=smoothstep(-.03,.03,sin(vW.z*3.14159265/2.75));vec3 c=mix(vec3(.010,.088,.018),vec3(.020,.140,.029),f);float d=texture2D(tG,vW.xz*.9).r*.65+texture2D(tG,vW.xz*.23+.3).r*.35;c*=.58+d*.84;diffuseColor.rgb=c;')}
  const ch=new T.Mesh(new T.PlaneGeometry(150,130),gm);ch.rotation.x=-Math.PI/2;ch.position.z=25;ch.receiveShadow=true;s.add(ch)
  const lm=new T.MeshStandardMaterial({color:'#e9f3ea',roughness:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),lin=(x,z,w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),lm);m.rotation.x=-Math.PI/2;m.position.set(x,.006,z);m.receiveShadow=true;s.add(m)};lin(0,0,68,.12);for(const[a,b]of[[9.16,5.5],[20.16,16.5]]){lin(-a,b/2,.12,b);lin(a,b/2,.12,b);lin(0,b,a*2+.12,.12)}lin(-34,40,.12,80);lin(34,40,.12,80);lin(0,52,68,.12)
  const pt=new T.Mesh(new T.CircleGeometry(.12,20),lm);pt.rotation.x=-Math.PI/2;pt.position.set(0,.007,DZ);s.add(pt);const mo=(cx,cz,a0,a1,R)=>{const m=new T.Mesh(new T.RingGeometry(R-.06,R+.06,60,1,a0,a1-a0),lm);m.rotation.x=-Math.PI/2;m.position.set(cx,.006,cz);s.add(m)};const am=Math.acos(5.5/9.15);mo(0,DZ,-Math.PI/2-am,-Math.PI/2+am,9.15);mo(0,52,0,TAU,9.15)
  // arquibancadas
  X.tor=[torcida(0),torcida(1)].map(f=>tex(1024,512,f,[1,1]));X.tm=[];const cinza=new T.MeshStandardMaterial({color:'#1a1d36',roughness:1}),setor=(gru,larg,z0,y0,prof,alt,rep)=>{const tx=X.tor.map(x=>{const c=x.clone();c.repeat.set(rep,1);c.needsUpdate=true;return c}),m=new T.MeshBasicMaterial({map:tx[0],color:'#7e86ad'});X.tm.push([m,tx]);const c=Math.hypot(prof,alt),p=new T.Mesh(new T.PlaneGeometry(larg,c),m);p.rotation.x=-Math.atan2(prof,alt);p.position.set(0,y0+alt/2,z0-prof/2);gru.add(p);const w=new T.Mesh(new T.BoxGeometry(larg,1.5,.3),cinza);w.position.set(0,y0-.7,z0+.1);gru.add(w)}
  const lado=(z,ry,larg,x=0)=>{const g=new T.Group();setor(g,larg,0,1.7,10,6.4,larg/18);setor(g,larg,-9.4,9.5,11,8.6,larg/18);const f=new T.Mesh(new T.BoxGeometry(larg,1.0,.5),new T.MeshBasicMaterial({color:'#10132b'}));f.position.set(0,8.7,-9.2);g.add(f);const fx=new T.Mesh(new T.BoxGeometry(larg,.16,.1),new T.MeshBasicMaterial({color:'#ffcf2e'}));fx.position.set(0,8.35,-8.9);g.add(fx)
    const co=new T.Mesh(new T.BoxGeometry(larg,.7,15),new T.MeshBasicMaterial({color:'#0b0e22'}));co.position.set(0,22.6,-15);g.add(co);g.position.set(x,0,z);g.rotation.y=ry;s.add(g);return g}
  X.fundo=lado(-8.5,0,96);X.longe=lado(66,Math.PI,120);lado(26,Math.PI/2,110,-42);lado(26,-Math.PI/2,110,42)
  // refletores
  const br=brilho();X.luz=[];const poste=(x,y,z,k=1)=>{for(let i=0;i<4;i++){const q=new T.Sprite(new T.SpriteMaterial({map:br,blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));q.scale.setScalar(6.5*k);q.position.set(x+(i-1.5)*1.7*k,y,z);s.add(q);X.luz.push(q)}};for(const x of[-15,-5,5,15])poste(x,21.9,-8.6,.8);for(const x of[-30,-10,10,30])poste(x,21.9,67,1.5)
  // placas de LED
  const led=tex(2048,96,(g,W,H)=>{g.fillStyle='#0c1030';g.fillRect(0,0,W,H);const L=[['CRAVOU','#0d5a35','#fff'],['QUEM ERRAR PAGA A PIZZA','#101010','#ffcf2e'],['CRAVOU','#ffcf2e','#17161b'],['X1 DOS CRAQUES','#5b2bb5','#fff']];let x=0;const w=[380,740,380,548];L.forEach(([t,a,b],i)=>{g.fillStyle=a;g.fillRect(x,0,w[i],H);g.fillStyle=b;g.font='800 56px Figtree,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+w[i]/2,H/2+4);x+=w[i]})},[1,1]);X.led=led;const placa=(larg,x,z,ry,rep)=>{const t=led.clone();t.repeat.set(rep,1);t.needsUpdate=true;(X.leds??=[]).push(t);const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(larg,.95),new T.MeshBasicMaterial({map:t,color:'#dcdcdc'}));m.position.y=.5;g.add(m);const c=new T.Mesh(new T.BoxGeometry(larg,1.05,.12),cinza);c.position.set(0,.5,-.08);g.add(c);g.position.set(x,0,z);g.rotation.y=ry;s.add(g);return g};X.pf=placa(60,0,-5,0,3);X.pl=placa(68,0,58,Math.PI,3.4);placa(70,-37,24,Math.PI/2,3.5);placa(70,37,24,-Math.PI/2,3.5)
  // gol e rede
  const tm=new T.MeshStandardMaterial({color:'#fff',roughness:.35}),tubo=(a,b,q=.06)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),m=new T.Mesh(new T.CylinderGeometry(q,q,A.distanceTo(B)+q,14),tm);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());m.castShadow=true;s.add(m)};const L=GL+.06,A=GA+.06;tubo([-L,0,0],[-L,A,0]);tubo([L,0,0],[L,A,0]);tubo([-L,A,0],[L,A,0]);for(const x of[-L,L]){tubo([x,A,0],[x,A,-.9],.025);tubo([x,A,-.9],[x,0,-2],.025);tubo([x,0,0],[x,0,-2],.025)}tubo([-L,0,-2],[L,0,-2],.025)
  // a rede é uma malha de fios; os pontos do fundo cedem quando a bola entra
  const nx=30,ny=12,P=[],I=[],ix=(i,j)=>j*(nx+1)+i,fz=y=>-2+1.1*(y/GA)**1.6;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const y=GA*j/ny;P.push(entre(-GL,GL,i/nx),y,fz(y))}for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){if(i<nx)I.push(ix(i,j),ix(i+1,j));if(j<ny)I.push(ix(i,j),ix(i,j+1))}const seg=(a,b)=>{const n=P.length/3;P.push(...a,...b);I.push(n,n+1)};for(let i=0;i<=nx;i++){const x=entre(-GL,GL,i/nx);seg([x,GA,0],[x,GA,-.9])}for(let k=1;k<4;k++)seg([-GL,GA,-.9*k/4],[GL,GA,-.9*k/4]);for(const x of[-GL,GL]){for(let j=1;j<=ny;j++){const y=GA*j/ny;seg([x,y,0],[x,y,fz(y)])}for(let k=1;k<9;k++){const z=-2*k/9;let h=GA;while(fz(h)>z&&h>0)h-=.05;seg([x,0,z],[x,h,z])}}
  X.rede=new T.BufferGeometry();X.rb=new Float32Array(P);X.rn=(nx+1)*(ny+1);X.rede.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));X.rede.setIndex(I);X.rm=new T.LineBasicMaterial({color:'#fff',transparent:true,opacity:.5});const ne=new T.LineSegments(X.rede,X.rm);ne.frustumCulled=false;s.add(ne)
  // bola
  const bt=tex(1024,512,(g,W,H)=>{const f=(1+5**.5)/2,n=Math.hypot(1,f),V=[],F=[];for(const a of[-1,1])for(const b of[-f,f])V.push([0,a/n,b/n],[a/n,b/n,0],[b/n,0,a/n]);const im=g.createImageData(W,H),d=im.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const te=(y+.5)/H*Math.PI,ph=(x+.5)/W*TAU,p=[-Math.cos(ph)*Math.sin(te),Math.cos(te),Math.sin(ph)*Math.sin(te)];let a=-1,b=-1,c=-1;for(const v of V){const k=p[0]*v[0]+p[1]*v[1]+p[2]*v[2];if(k>a){c=b;b=a;a=k}else if(k>b){c=b;b=k}else if(k>c)c=k}const pr=a-.5*(b+c)*.42,pen=a>.925&&(a*1.0-(b+c)*.12)>.86,li=!pen&&(b>.0&&a-b<.018),i=(y*W+x)*4,v=pen?26:li?150:246;d[i]=v;d[i+1]=v;d[i+2]=pen?34:v;d[i+3]=255}g.putImageData(im,0,0)})
  X.bola=new T.Mesh(new T.SphereGeometry(.125,28,20),new T.MeshStandardMaterial({map:bt,roughness:.38}));X.bola.castShadow=true;s.add(X.bola);X.ras=[];for(let i=0;i<9;i++){const q=new T.Sprite(new T.SpriteMaterial({map:br,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));s.add(q);X.ras.push(q)}
  // alvo do toque de quem defende
  X.alvo=new T.Mesh(new T.RingGeometry(.36,.46,40),new T.MeshBasicMaterial({color:'#ffcf2e',transparent:true,opacity:0,depthTest:false,side:T.DoubleSide}));X.alvo.position.z=.1;s.add(X.alvo)
  // confete
  X.cn=130;X.conf=new T.InstancedMesh(new T.PlaneGeometry(.09,.14),new T.MeshBasicMaterial({side:T.DoubleSide}),X.cn);X.conf.frustumCulled=false;X.conf.visible=false;X.cd=[];for(let i=0;i<X.cn;i++){X.conf.setColorAt(i,new T.Color(['#ffcf2e','#fff','#1fae6a','#2f7df0','#e2312d'][i%5]));X.cd.push([0,0,0,0,0,0])}s.add(X.conf);X.o=new T.Object3D()
  X.mede=()=>{const q=cv.parentNode?.getBoundingClientRect();if(!q)return;const W=Math.round(q.width),H=Math.round(q.height);if(!W||!H||W===X.W&&H===X.H)return;X.W=W;X.H=H;r.setPixelRatio(X.pr);r.setSize(W,H,false);X.cam.aspect=W/H};X.mede();X.ro=new ResizeObserver(X.mede);X.ro.observe(cv.parentNode)
  let u=0;const passo=t=>{X.raf=requestAnimationFrame(passo);if(document.hidden||!X.W)return;const dt=Math.min(.1,(t-(u||t))/1000);u=t;X.t+=dt
    // celular mais fraco: baixa a resolução aos poucos
    if(dt>.030)X.lent++;else if(X.lent>0)X.lent-=.5;if(X.lent>45&&X.pr>.85){X.pr=Math.max(.85,X.pr-.35);X.lent=0;X.W=0;X.mede()}
    quadro(X,dt);r.render(s,X.cam)};X.raf=requestAnimationFrame(passo)
  X.fecha=()=>{cancelAnimationFrame(X.raf);X.ro.disconnect();for(const k in X.J)X.J[k].solta();s.traverse(o=>{o.geometry?.dispose?.();const m=o.material;if(m){m.map?.dispose?.();m.dispose?.()}});r.dispose();r.forceContextLoss();E=null};return X}
// Jogadores ficam prontos na memória: um de linha e um goleiro para cada pessoa
function jog(X,u,gol,rival){const k=u+(gol?'g':'l');if(!X.J[k]){const m=FES.m(u),K=uniforme(m,u);K.nome=u===EU&&!m.nome?'Você':m.nome||'';if(gol){K.gol=1;const c=(TEMAS[FES.m(rival)?.tema]||TEMAS.verde)[1];if(K.a===c||K.a==='#157a4c'||K.a==='#0b6b3a'){K.a='#f26a1b';K.b='#17161b';K.t='#fff';K.mei='#f26a1b'}K.cal='#17161b';K.luv='#f7f7f7'}const j=JOG3.cria(T,visual(u,m),K);X.s.add(j.g);X.J[k]=j}return X.J[k]}
const so=(X,...L)=>{for(const k in X.J)X.J[k].g.visible=L.includes(X.J[k])}

/* ---- Movimentos ---- */
const mist=(a,b,k)=>{const r={...b};for(const q in a){const x=a[q],y=b[q];if(y==null){r[q]=x;continue}r[q]=Array.isArray(x)?x.map((v,i)=>entre(v,y[i],k)):typeof x==='number'?entre(x,y,k):y}return r}
const filme=(Q,t)=>{if(t<=Q[0][0])return Q[0][1];for(let i=1;i<Q.length;i++)if(t<=Q[i][0])return mist(Q[i-1][1],Q[i][1],suave((t-Q[i-1][0])/(Q[i][0]-Q[i-1][0])));return Q.at(-1)[1]}
const BASE_={q:[0,.93,0],qr:[0,0,0],co:[0,0,0],pe:[0,0,0],pc:[0,0,0],ca:[0,0,0],pE:[.13,.085,0],pD:[-.13,.085,0],fE:[0,.15,0],fD:[0,-.15,0],mE:[.33,.86,.10],mD:[-.33,.86,.10],cE:[.4,-.2,-1],cD:[-.4,-.2,-1],kE:[.12,0,1],kD:[-.12,0,1]}
const parado=t=>({...BASE_,q:[Math.sin(t*1.3)*.02,.915+Math.sin(t*2.6)*.008,0],pe:[.04+Math.sin(t*2.6)*.02,Math.sin(t*.7)*.08,0],ca:[.05,Math.sin(t*.7)*.1,0],pE:[.15,.085,.10],pD:[-.15,.085,-.08],mE:[.32,.98,.02],mD:[-.32,.98,.02],cE:[1,.1,-.6],cD:[-1,.1,-.6]})
const corre=(f,k=1)=>{const p=(a)=>{const s=Math.sin(a),c=Math.cos(a);return[s*.44*k,.085+Math.max(0,c)*.34*k,Math.max(0,-s)*.75*k-(s>0?s*.25*k:0)]},a=p(f),b=p(f+Math.PI),s=Math.sin(f)*k;return{...BASE_,q:[0,.90+Math.abs(Math.cos(f))*.045*k,0],qr:[.10*k,-s*.12,0],co:[.08*k,s*.10,0],pe:[.06*k,s*.24,0],ca:[-.12*k,-s*.1,0],pE:[.09,a[1],a[0]],fE:[a[2],0,0],pD:[-.09,b[1],b[0]],fD:[b[2],0,0],mE:[.30,1.08+Math.max(0,-s)*.16,.06-s*.36],mD:[-.30,1.08+Math.max(0,s)*.16,.06+s*.36],cE:[.35,-.3,-1],cD:[-.35,-.3,-1]}}
const ARMA={...BASE_,q:[.02,.88,-.06],qr:[-.10,-.34,.10],co:[-.10,.16,.05],pe:[-.08,.42,.06],ca:[.34,-.10,-.08],pE:[.14,.085,.04],fE:[0,.1,0],pD:[-.20,.52,-.60],fD:[1.15,0,0],kD:[-.35,-.1,1],mE:[.62,1.38,.16],mD:[-.44,1.10,-.38],cE:[.5,-.8,-.4],cD:[-.8,.1,-.7]}
const BATE={...BASE_,q:[.03,.87,.04],qr:[-.12,.20,.14],co:[.04,-.08,.06],pe:[.10,-.18,.08],ca:[.42,-.05,-.10],pE:[.15,.085,-.02],pD:[-.17,.14,.46],fD:[.55,.1,0],kD:[-.2,.4,1],mE:[.58,1.20,-.20],mD:[-.52,1.22,.10],cE:[.7,-.6,-.5],cD:[-.8,-.3,-.6]}
const SEGUE={...BASE_,q:[.04,.93,.12],qr:[-.24,.42,.10],co:[.10,-.12,.02],pe:[.16,-.34,.04],ca:[.10,.05,-.06],pE:[.13,.13,-.06],fE:[.4,0,0],pD:[.10,1.02,.86],fD:[-.7,.2,0],kD:[-.2,1,.4],mE:[.46,1.10,.34],mD:[-.58,1.30,-.34],cE:[.7,-.6,-.4],cD:[-.8,-.3,-.6]}
const POUSA={...BASE_,q:[0,.88,.20],qr:[.08,.20,0],pe:[.08,-.10,0],ca:[-.10,0,0],pE:[.13,.085,-.10],fE:[.3,0,0],pD:[-.06,.085,.46],mE:[.44,1.02,.12],mD:[-.44,1.04,-.02]}
const FESTA=t=>{const p=Math.abs(Math.sin(t*5.2)),a=Math.max(0,1-p*2.2);return{...BASE_,y:p*.26,q:[0,.93-a*.10,0],pe:[-.12,0,Math.sin(t*2.6)*.08],ca:[-.18,0,0],pE:[.16,.085+p*.10,-p*.14],pD:[-.16,.085+p*.10,-p*.14],fE:[p*.7,.2,0],fD:[p*.7,-.2,0],mE:[.42,1.92+Math.sin(t*10.4)*.06,.10],mD:[-.42,1.92-Math.sin(t*10.4)*.06,.10],cE:[1,-.1,-.3],cD:[-1,-.1,-.3]}}
const SOCO=t=>{const p=Math.abs(Math.sin(t*4.6));return{...BASE_,q:[0,.86-p*.05,0],qr:[.06,0,0],pe:[.12,Math.sin(t*4.6)*.12,0],ca:[-.05,0,0],pE:[.24,.085,.08],pD:[-.24,.085,-.08],mE:[.34,1.26+p*.12,.34],mD:[-.34,1.26+p*.12,.34],cE:[1,-.6,-.1],cD:[-1,-.6,-.1]}}
const LAMENTA=t=>({...BASE_,q:[0,.90,0],pe:[.10,0,0],pc:[.12,0,0],ca:[.30,Math.sin(t*1.4)*.22,0],pE:[.16,.085,.05],pD:[-.16,.085,-.05],mE:[.135,1.79,.015],mD:[-.135,1.79,.015],cE:[1,-.1,.25],cD:[-1,-.1,.25]})
const PRONTO=t=>{const p=Math.abs(Math.sin(t*4.4));return{...BASE_,x:Math.sin(t*2.2)*.14,y:p*.05,q:[0,.78+p*.03,-.05],qr:[.20,0,0],co:[.14,0,0],pe:[.12,0,0],ca:[-.34,0,0],pE:[.36,.085,.04],pD:[-.36,.085,.04],fE:[0,.35,0],fD:[0,-.35,0],kE:[.5,0,1],kD:[-.5,0,1],mE:[.52,1.00+p*.03,.34],mD:[-.52,1.00+p*.03,.34],cE:[.9,-.5,-.5],cD:[-.9,-.5,-.5]}}
// Batedor: t=0 é o contato com a bola
function batedor(j,t){const t0=-1.08,de=[-1.02,DZ+2.15],pl=[-.17,DZ+.44]
  if(t<t0){const k=lim((t+99)/99,0,1);j.pose({...parado(E.t),x:de[0],z:de[1],ry:Math.PI-.42});return}
  if(t<-.14){const k=(t-t0)/(-.14-t0),e=k*k*.35+k*.65,f=k*TAU*1.75+.35,P=corre(f,Math.min(1,.45+k*.8));const Q=k>.86?mist(P,ARMA,suave((k-.86)/.14)):P;j.pose({...Q,x:entre(de[0],pl[0],e)+Math.sin(k*Math.PI)*-.10,z:entre(de[1],pl[1],e),ry:Math.PI-entre(.42,.16,k)});return}
  const Q=filme([[-.14,ARMA],[0,BATE],[.16,SEGUE],[.30,SEGUE],[.62,POUSA],[1.0,{...parado(0)}]],t);j.pose({...Q,x:pl[0],z:pl[1]-lim(t,0,.6)*.55,ry:Math.PI-.16})}
/* Goleiro: o corpo gira em volta dos pés até as mãos chegarem no ponto */
function goleiroJ(j,G,t,Tb,tt){const a=t-G[2];if(a<0||G[2]>8){j.pose({...PRONTO(tt),z:.25});return}
  const[hx,hy,k]=maoEm(G,Math.min(t,Tb+.12)),gx=Math.abs(hx),s=Math.sign(hx)||1,e=suave(a/.30),cai=lim((t-Tb-.06)/.42,0,1),B=PRONTO(0);B.x=0;B.y=0
  if(gx<.85&&Math.abs(G[0])<1){ // no meio: levanta, pula ou agacha
    const alto=Math.max(0,hy-2.02),bx=hx*.75,y=lim(hy,.22,2.1),P={...BASE_,q:[0,lim(.42+y*.32,.48,.93),0],pe:[hy<.8?.45:-.05,0,0],co:[hy<.8?.3:0,0,0],ca:[hy>1.6?-.35:.2,0,0],pE:[.30,.085,.05],pD:[-.30,.085,.05],mE:[hx-bx+.11,y,.34],mD:[hx-bx-.11,y,.34],cE:[1,-.3,-.2],cD:[-1,-.3,-.2]};j.pose({...mist(B,P,e),x:bx*e,y:alto*(1-cai),z:.25});return}
  const th0=Math.min(Math.acos(lim(hy/2.25,-.2,1))+.12,Math.asin(lim((gx-.12)/2.12,.12,1))),th=entre(th0,1.50,cai),L=2.14,px=hx-s*L*Math.sin(th0),py=Math.max(0,hy-L*Math.cos(th0)),chao=entre(py,.17,suave(cai)),vo={...BASE_,q:[0,.95,0],qr:[0,s*.10,0],co:[-.04,s*.12,s*-.04],pe:[-.06,s*.16,s*-.05],ca:[-.15,0,s*-.12],mE:[.12,2.12,.14],mD:[-.12,2.12,.14],cE:[1,.2,-.2],cD:[-1,.2,-.2]}
  const cima=s>0?'D':'E',baixo=s>0?'E':'D',lx=s>0?-1:1;vo['p'+baixo]=[-lx*.08,.12,-.12];vo['f'+baixo]=[.9,0,0];vo['p'+cima]=[lx*.16,entre(.55,.16,cai),.30];vo['f'+cima]=[.7,0,0];vo['k'+cima]=[lx*.5,.3,1]
  j.pose({...mist(B,vo,e),x:entre(0,px,e)+s*cai*.35,y:entre(0,chao,e),z:.25,rz:-s*th*e})}

/* ---- Câmeras e bola ---- */
// Enquadra a largura do gol qualquer que seja o formato da tela
const lente=(X,larg,dist)=>{const v=2*Math.atan(larg/2/dist/X.cam.aspect)*57.3;return lim(v,X.cam.aspect>.9?26:20,86)}
const CAM={
  bat:(X,z=0)=>({p:[.12,2.35-z*.5,20-z*4],o:[0,1.55-z*.35,DZ-4+(-DZ+4)*.35],f:lente(X,8.7,20)*(1-z*.10),k:0}),
  def:X=>({p:[0,3.0,-12.6],o:[0,2.9,4],f:lente(X,9.5,12.6)}),
  olho:(X,t)=>({p:[-1.5+Math.sin(t*.35)*.35,1.45,DZ-2.3],o:[-.95,1.18,DZ+2.15],f:lente(X,2.6,4.6)}),
  gol:(X,t)=>({p:[1.1-t*.25,1.35,5.1-t*.25],o:[0,1.12,.2],f:lente(X,2.9,5)}),
  lado:(X,x)=>({p:[-Math.sign(x||1)*1.6,1.15,6.6],o:[x*.55,1.15,0],f:lente(X,5.2,6.8)})}
let AT=null
function filma(X,c,dt,pre){if(!AT||pre)AT={p:[...c.p],o:[...c.o],f:c.f};else{const k=1-Math.exp(-dt*(c.v||6));for(let i=0;i<3;i++){AT.p[i]+=(c.p[i]-AT.p[i])*k;AT.o[i]+=(c.o[i]-AT.o[i])*k}AT.f+=(c.f-AT.f)*k}
  const q=X.trem||0;X.cam.position.set(AT.p[0]+(Math.random()-.5)*q*.14,AT.p[1]+(Math.random()-.5)*q*.14,AT.p[2]);X.cam.lookAt(...AT.o);if(X.cam.fov!==AT.f||X.asp!==X.cam.aspect){X.asp=X.cam.aspect;X.cam.fov=AT.f}X.cam.updateProjectionMatrix();X.trem=Math.max(0,q-dt*2.2)}
function bolaEm(L,t){const T=L.T;if(t<=0)return[0,.125,DZ];const q=t/T,arc=L.c?1.75:L.y>1?.30:.10
  if(q<=1)return[L.x*q+L.cv*4*q*(1-q),.125+(L.y-.125)*q+arc*4*q*(1-q),DZ*(1-q)]
  const A=t-T,vz=DZ/T,vx=(L.x-L.cv*4)/T,chao=v=>Math.max(.125,v),s=Math.sign(L.x-L.m[0])||1
  if(L.r==='g'){const u=1-Math.exp(-A*7.5),y=L.y+.1*u;return[L.x+lim(vx*.05,-.35,.35)*u*(Math.abs(L.x)>3.1?.2:1),chao(y-4.4*Math.max(0,A-.10)**2),-1.55*u]}
  if(L.r==='d')return[L.x+s*(1.5+Math.abs(L.x)*.5)*A,chao(L.y+(L.y>1?1.9:.9)*A-4.9*A*A),.35+(L.c?1:4.2)*A*Math.exp(-A*.6)]
  if(L.r==='t'){const tr=L.y>GA-.13;return[L.x*(1-A*(tr?.05:.22)),chao(L.y+(tr?2.6:.8)*A-4.9*A*A),5.6*A*Math.exp(-A*.5)]}
  return[L.x+vx*A*.9,chao(L.y+(L.y-.1)/T*A*.8-4.9*A*A),Math.max(-7.7,-vz*A*.85)]}

/* ---- Estado da tela ---- */
let an=null,pap='ve',MP=null,dedo=null,esperaZ=0
// an: {h,L,t0 (relógio do contato),modo 'def'|'ve'}. O tempo vem do relógio para não atrasar em celular lento
const agT=()=>performance.now()/1000
function quadro(X,dt){const f=FES.f();if(!f||!FES.le('cfg/o'))return;const D=duelo(an?an.h:f.r),B=jog(X,D.b),G=jog(X,D.g,1,D.b);so(X,B,G);const tt=X.t;let t=-9,L=null,cam,pre=false
  if(an){L=an.L;const r=agT();if(an.rep!=null){an.tr=(an.tr??-.34)+dt*(an.tr>L.T+.25?1:.34);t=an.tr}else t=an.lento&&r-an.t0>L.T*.35?(()=>{an.ex=an.ex??0;const a=r-an.t0,b=L.T*.35,k=(a-b)*.5+b;return k<L.T+.12?k:L.T+.12+(a-(b+(L.T+.12-b)*2))})():r-an.t0;an.t=t}
  if(MP&&!an){ // quem defende: a bola já saiu, mas o resultado depende do toque
    t=agT()-MP.t0;L=MP.L;MP.t=t}
  const A=L?t-L.T:-9,mod=an||MP
  // sons do lance
  if(mod&&mod.rep==null){if(!mod.a1&&t>-1.75){mod.a1=1;toca([[2350,0,.07],[2500,.09,.2]])}if(!mod.a2&&t>=0){mod.a2=1;toca([[150,0,.05],[110,.02,.09]]);vibra(16);if(L.c)ruido(.6,.05)}}
  if(MP&&!an&&A>=0&&!MP.fim){MP.fim=1;an={h:MP.h,L:lance(MP.h),t0:MP.t0,def:1,a1:1,a2:1,t};MP=null;L=an.L;chega(X)}
  else if(an&&an.fez==null&&A>=0&&an.rep==null)chega(X)
  // corpos
  const ind=an?an.L.G:pap==='pulou'||MP?.G?MP?.G:null
  if(!L){B.pose({...parado(tt),x:-1.02,z:DZ+2.15,ry:Math.PI-.42});G.pose({...PRONTO(tt),z:.25})}
  else{const gol=L.r==='g',ff=an&&an.rep==null&&A>1.15;if(ff){const q=A-1.15;if(gol){B.pose({...FESTA(q),x:-.6,z:DZ-1.6,ry:Math.PI+.15});G.pose({...LAMENTA(q),x:1.6,z:.25})}else{G.pose({...(L.r==='d'?FESTA(q):SOCO(q)),x:0,z:.25});B.pose({...LAMENTA(q),x:-.4,z:DZ,ry:0})}}
    else{batedor(B,t);goleiroJ(G,ind||[0,1.1,9],t,L.T,tt)}B.ri(ff&&gol);G.ri(ff&&!gol)}
  // bola, rastro e rede
  const P=L?bolaEm(L,t):[0,.125,DZ],b=X.bola;b.position.set(...P);b.scale.setScalar(MP||an?.def&&an.rep==null&&A<1.15?1.3:1);if(t>0&&A<1.4){const v=(A<0?DZ/L.T:3)*dt/.125*.55;b.rotation.x-=v;b.rotation.y+=v*(L.cv||.1)*.6}X.ras.forEach((q,i)=>{const z=t-(i+1)*.022;if(!L||t<=0||z<0||A>.08){q.material.opacity=0;return}q.position.set(...bolaEm(L,Math.min(z,L.T)));q.scale.setScalar(.42*(1-i*.08));q.material.opacity=.34*(1-i/9)})
  const pu=an&&L.r==='g'&&A>=0?.62*Math.exp(-A*2.7)*Math.cos(A*12)+.10*Math.exp(-A*.5):0,ra=X.rede.attributes.position;if(pu||X.pu){for(let i=0;i<X.rn;i++){const x=X.rb[i*3],y=X.rb[i*3+1],d=L?(x-L.x)**2+(y-L.y)**2:0;ra.array[i*3+2]=X.rb[i*3+2]-pu*Math.exp(-d*.9)}ra.needsUpdate=true;X.pu=pu}
  // torcida e luzes
  const fe=an&&A>0&&(L.r==='g'||L.r==='d')?Math.sin(tt*11)>-.2?1:0:0;if(fe!==X.fe){X.fe=fe;X.tm.forEach(([m,q])=>{m.map=q[fe]})}X.leds.forEach(q=>q.offset.x=tt*.018%1)
  // confete
  if(X.conf.visible){const o=X.o;X.cd.forEach((c,i)=>{c[1]-=c[3]*dt;c[4]+=dt*6;o.position.set(c[0]+Math.sin(c[4]+i)*.08,Math.max(.02,c[1]),c[2]);o.rotation.set(c[4],c[4]*.7+i,0);o.updateMatrix();X.conf.setMatrixAt(i,o.matrix)});X.conf.instanceMatrix.needsUpdate=true}
  const al=X.alvo.material;if(MP?.G||an?.def&&A<.4){const g=MP?.G||an.L.G;if(g[2]<9){X.alvo.position.set(g[0],g[1],.1);al.opacity=.9;X.alvo.scale.setScalar(1+Math.sin(tt*14)*.05)}else al.opacity=0}else al.opacity=0
  // câmera
  const atras=(MP||an?.def)&&(!an||A<1.15)&&an?.rep==null;if(an&&an.rep==null&&A>1.15){const q=A-1.15;cam=L.r==='g'?{p:[.9-q*.2,1.5,DZ-6.1+q*.15],o:[-.5,1.22,DZ-1.6],f:lente(X,2.7,4.6)}:CAM.gol(X,q);if(an.cor!==1){an.cor=1;pre=true;soltaC(X,L.r==='g'?[-.6,DZ-2.6]:[0,1.4])}}
  else if(an?.rep!=null){cam=CAM.lado(X,L.x);if(!an.rp){an.rp=1;pre=true}}
  else if(atras)cam=CAM.def(X),cam.v=5;
  else if(L){cam=CAM.bat(X,t>0?suave(t/L.T):0);cam.v=9}
  else if(pap==='def')cam=CAM.olho(X,tt),cam.v=3;
  else cam=CAM.bat(X,pap==='ok'?.10+Math.sin(tt*.8)*.04:0);
  if(X.novo){X.novo=0;pre=true}X.fundo.visible=X.pf.visible=cam.p[2]>-4;X.rm.opacity=cam.p[2]<0?.22:.5;filma(X,cam,dt,pre)}
function soltaC(X,[x,z]){X.conf.visible=true;X.cd.forEach(c=>{c[0]=x+(Math.random()-.5)*4;c[1]=2+Math.random()*3.4;c[2]=z+(Math.random()-.5)*3;c[3]=.7+Math.random()*.7;c[4]=Math.random()*6})}
function chega(X){an.fez=1;const L=an.L,gol=L.r==='g',meu=L.b===EU,def=L.g===EU,bom=gol?meu:def;X.trem=L.r==='t'?1:gol?.7:.45;ruido(L.r==='g'||L.r==='d'?2.2:1.2,.14);vibra(bom?[25,40,60]:35);if(gol)toca([[523,0,.1],[659,.1,.1],[784,.2,.22]]);else if(L.r==='t')toca([[880,0,.05],[1320,.02,.2]]);else som(def?'vence':'erro');placarT(an.h)
  grita(gol?L.c?'DE CAVADINHA!':'GOOOL!':L.r==='d'?'DEFENDEU!':L.r==='t'?'NA TRAVE!':'PRA FORA!',gol||def?'#ffcf2e':'#fff',gol?`${esc(FES.nome(L.b))} marcou`:L.r==='d'?`${esc(FES.nome(L.g))} pegou`:`${esc(FES.nome(L.b))} perdeu`)}

/* ---- Placar de TV ---- */
function placarT(h){const e=$('plT');if(!e)return;const O=ordP(),x1=O.length===2,G=x1?golsP(h):pontosP(h),D=duelo(FES.f().r)
  if(x1){const n0=Math.max(0,Math.floor(Math.max(h,0)/2)-4),bol=l=>Array.from({length:5},(_,i)=>{const q=(i+n0)*2+l;return`<u class="${q<=h?lance(q).r==='g'?'on':'nao':q===FES.f().r?'at':''}"></u>`}).join('');e.className='';e.innerHTML=O.map((u,l)=>`<div class="tm" style="--c:${(TEMAS[FES.m(u).tema]||TEMAS.verde)[1]}">${bicho(u,FES.m(u),'feliz')}<div><b>${esc(FES.nome(u))}</b><span>${bol(l)}</span></div></div>${l?'':`<strong>${G[O[0]]}<i></i>${G[O[1]]}</strong>`}`).join('')}
  else{e.className='mts';e.innerHTML=O.map(u=>`<div class="${D.b===u?'ba':D.g===u?'go':''}">${bicho(u,FES.m(u),'feliz')}<b>${G[u]}</b></div>`).join('')}}

/* ---- Dedo ---- */
function palcoP(){if($('cv')&&E)return;if(E)E.fecha();cascaF('','<div class="pal2"><canvas id="cv"></canvas><svg id="risco" aria-hidden="true"><polyline/></svg><div id="plT"></div><div id="selR">REPLAY</div><div id="mao" aria-hidden="true"><svg viewBox="0 0 48 60" width="52"><path d="M18 34V9a5 5 0 0 1 10 0v18l11 3q6 2 5 8l-3 17H20L8 40q-3-5 2-7 4-1 8 4z" fill="#fff" stroke="#17161b" stroke-width="3" stroke-linejoin="round"/></svg></div><div id="grito" aria-live="polite"></div></div>','')
  try{E=monta3($('cv'))}catch(e){console.warn('3d',e);E=null;$('meio').innerHTML='<p class="vz2" style="margin:auto;color:#fff">Este celular não conseguiu abrir o campo em 3D</p>';return}AT=null
  const pal=$('cv').parentNode,xy=e=>{const r=pal.getBoundingClientRect();return[(e.clientX-r.left),(e.clientY-r.top)]},ray=new T.Raycaster(),pla=new T.Plane(new T.Vector3(0,0,1),0),noGol=(x,y)=>{E.cam.updateMatrixWorld();ray.setFromCamera(new T.Vector2(x/E.W*2-1,1-y/E.H*2),E.cam);const v=new T.Vector3();return ray.ray.intersectPlane(pla,v)?[v.x,v.y]:null},tela2=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(E.cam);return[(v.x+1)/2*E.W,(1-v.y)/2*E.H]};E.tela2=tela2;E.noGol=noGol
  let id=null
  pal.onpointerdown=e=>{if(e.target.closest('button'))return;const p=xy(e);if(pap==='pula'&&MP&&!MP.G){pula(noGol(...p));return}if(pap!=='bate'||id!=null)return;id=e.pointerId;try{pal.setPointerCapture(id)}catch{}dedo=[[...p,performance.now()]];$('mao').className=''}
  pal.onpointermove=e=>{if(e.pointerId!==id||!dedo)return;const L=e.getCoalescedEvents?.()||[],a=L.length?L:[e];for(const q of a)dedo.push([...xy(q),performance.now()]);$('risco').firstChild.setAttribute('points',dedo.slice(-60).map(p=>p[0]+','+p[1]).join(' '))}
  const sol=e=>{if(e.pointerId!==id)return;id=null;const d=dedo;dedo=null;setTimeout(()=>$('risco')?.firstChild.setAttribute('points',''),160);if(e.type==='pointerup'&&d&&pap==='bate')chuta(d)};pal.onpointerup=sol;pal.onpointercancel=sol}
/* O risco do dedo vira o chute: onde termina é a mira, a velocidade é a força, a barriga do risco é a curva */
function chuta(d){const a=d[0],b=d.at(-1),dx=b[0]-a[0],dy=a[1]-b[1],L=Math.hypot(dx,dy);if(dy<E.H*.07){maoG();return fala('Deslize para cima, na direção do gol',1500)}
  // ignora o tempo parado antes de começar a deslizar
  let i0=0;while(i0<d.length-2&&Math.hypot(d[i0+1][0]-a[0],d[i0+1][1]-a[1])<8)i0++;const s=Math.max(.05,(b[2]-d[i0][2])/1000),vel=L/E.H/s,f=lim((vel-.35)/2.1,0,1),cav=vel<.26
  const alvo=E.noGol(b[0],b[1])||[0,1],lin=E.tela2(0,0,0)[1];let[x,y]=alvo;if(b[1]>lin-4){const k=(a[1]-lin)/Math.max(1,a[1]-b[1]),p=E.noGol(a[0]+dx*k,lin-6);x=p?p[0]:x;y=.22}
  let cv=0;for(const p of d){const q=((p[0]-a[0])*-dy-(p[1]-a[1])*dx)/L;if(Math.abs(q)>Math.abs(cv))cv=q}cv=lim(cv/L*-7,-1.5,1.5);if(Math.abs(cv)<.25)cv=0
  const e=.05+.34*f*f,g=()=>(Math.random()+Math.random()-1);x=lim(x+g()*e,-5.4,5.4);y=lim(y+g()*e*.7,.13,4.2);if(cav)y=Math.min(y,1.7);const T=cav?1.08:entre(.92,.50,f)
  pap='ok';vibra(18);const h=FES.f().r,D=duelo(h);pe('',`${cav?'Cavadinha! ':f>.7?'Pancada! ':''}Esperando ${esc(FES.nome(D.g))}…`);FES.poe(`p/r${h}/b`,[x,y,T,cv,cav?1:0].map(v=>+v.toFixed(3)).join(';')).catch(()=>{if(FES.f().r===h){pap='bate';botaP()}})}
function pula(p){if(!p||!MP)return;const t=agT()-MP.t0;if(t<-.9)return;MP.G=[lim(p[0],-3.5,3.5),lim(p[1],.2,2.5),t];pap='pulou';som('tec');vibra(12);pe('');const h=MP.h;FES.poe(`p/r${h}/g`,MP.G.map(v=>+v.toFixed(3)).join(';')).catch(()=>{})}
const maoG=()=>{const m=$('mao');if(!m||!E)return;m.className='';m.offsetWidth;const a=E.tela2(0,.1,DZ),b=E.tela2(2.6,1.8,0);m.style.cssText=`--x:${a[0]}px;--y:${a[1]}px;--dx:${b[0]-a[0]}px;--dy:${b[1]-a[1]}px`;m.className='des'}
function botaP(){const f=FES.f(),D=duelo(f.r);if(pap==='bate'){pe('Deslize o dedo para chutar','Rápido é forte. Em curva, a bola faz curva');setTimeout(()=>{if(pap==='bate'&&!dedo)maoG()},700)}else if(pap==='def')pe(`${esc(FES.nome(D.b))} vai bater`,'Quando a bola sair, toque onde ela vai');else if(pap==='ok')pe('',`Esperando ${esc(FES.nome(D.g))}…`);else pe(`${esc(FES.nome(D.b))} contra ${esc(FES.nome(D.g))}`,'Quem leva essa?',REACF()),ligaReac()}

const ARTE=()=>`<div class="arP" aria-hidden="true"><svg viewBox="0 0 150 96"><path d="M8 96V8h134v88" fill="none" stroke="#fff" stroke-width="5"/><path d="M27 8v88M46 8v88M65 8v88M84 8v88M103 8v88M122 8v88M8 26h134M8 44h134M8 62h134M8 80h134" stroke="#fff" stroke-opacity=".3" stroke-width="1.200"/></svg>${bicho('b2',{tema:'laranja',est:'k33100',nome:''},'voo',1)}</div>`
registraFesta('penalti',{nome:'Pênaltis x1',sub:'Um bate, o outro defende',largo:1,cor:'#12703f',txt:'#fff',get arte(){return ARTE()}},{
  frase:'Você contra seu amigo: um bate, o outro defende!',passos:[['👆','Batendo: deslize o dedo da bola até o canto do gol'],['🧤','Defendendo: toque onde a bola vai, no tempo certo'],['🌀','Risco curvo faz curva. Bem devagar sai cavadinha']],
  cena:()=>`<div class="cen">${bicho('b4',{tema:'azul',est:'k13100'},'chute',1)}<div class="vsG"><b>X1</b></div>${bicho('b8',{tema:'laranja',est:'k44000'},'pronto',1)}</div>`,
  ajuda:'<p><b>Quem bate:</b> deslize o dedo da bola até onde quer chutar. Rápido sai forte, mas menos certeiro. Se o risco fizer uma curva, a bola também faz. Bem devagar sai cavadinha.</p><p><b>Quem defende:</b> você fica atrás do goleiro. Quando a bola sair, toque no gol onde acha que ela vai. Esperar ajuda a ver o lado, mas no canto só chega quem pula cedo.</p><p>São cinco cobranças para cada. Empatou, vai para as alternadas. Com três ou mais pessoas, todos se enfrentam.</p>',
  inicio:q=>({cfg:{o:mistura(q).join(',')},f:{r:0,e:'bate',k:0,t:Math.round(agora())+2600}}),placar(){return pontosP(FES.f().r)},
  premios(){const f=FES.f().r,de={},cv={},is={};for(let h=0;h<=f;h++){const L=lance(h);if(L.r==='d')de[L.g]=(de[L.g]||0)+1;if(L.r==='g'&&L.c)cv[L.b]=(cv[L.b]||0)+1;if(L.r==='f'||L.r==='t')is[L.b]=(is[L.b]||0)+1}const a=maisD(de),b=maisD(cv),c=maisD(is);return[a&&['🧤','Paredão',a[0],`defendeu ${a[1]} ${a[1]>1?'vezes':'vez'}`],b&&['🥄','Rei da cavadinha',b[0],'humilhou o goleiro'],c&&['🚀','Pior pontaria',c[0],`errou o gol ${c[1]} ${c[1]>1?'vezes':'vez'}`]]},
  sai(){E?.fecha();an=MP=dedo=null},
  et:{
   bate:{t:16,tic:1,tela(f){an=MP=dedo=null;palcoP();if(!E)return;E.conf.visible=false;E.novo=1;$('selR').className='';const D=duelo(f.r);pap=D.b===EU?esc1(f.r,'b')?'ok':'bate':D.g===EU?'def':'ve';placarT(f.r-1);if(ordP().length===2&&f.r>=10&&f.r%2===0)grita('ALTERNADAS!','#ffcf2e','Errou, perdeu');else if(pap==='bate')grita('SUA VEZ!','#fff','Você bate');else if(pap==='def')grita('NO GOL!','#fff','Você defende');botaP()},
     pulso(f,r){const s=Math.ceil(r),d=$('pe')?.querySelector('.dc2');if(d&&s<=5&&s>0&&pap==='bate')d.innerHTML=`<b class="cor5">${s}</b>`},
     pronto(f){const D=duelo(f.r);return esc1(f.r,'b')!=null||!FES.ativos().includes(D.b)},prox:()=>({e:'voa'})},
   // O chute sai na hora no celular de quem defende; os outros esperam o pulo chegar
   voa:{t:6,tela(f){palcoP();if(!E)return;const D=duelo(f.r);dedo=null;$('mao').className='';if(D.g===EU&&!esc1(f.r,'g')){pap='pula';const L={...lance(f.r),r:'g'};MP={h:f.r,L,t0:agT()+2.3,G:null};E.novo=0;pe('Toque onde a bola vai!','Espere ela sair ou arrisque antes');
        setTimeout(()=>{if(MP?.h===f.r&&!MP.G&&FES.f()?.r===f.r)FES.poe(`p/r${f.r}/g`,'0;1.1;9').catch(()=>{})},2300+L.T*1000+60)}
      else if(D.g===EU){}else{pap=D.b===EU?'ok':'ve';pe('',`${esc(FES.nome(D.g))} se prepara…`)}},
     pronto(f){return esc1(f.r,'g')!=null||!FES.ativos().includes(duelo(f.r).g)},prox:()=>({e:'mostra'})},
   mostra:{t:5.9,tela(f){palcoP();if(!E)return;const D=duelo(f.r);if(MP&&MP.h===f.r||an?.def&&an.h===f.r)return;pap='ve';pe('');E.novo=0;an={h:f.r,L:lance(f.r),t0:agT()+1.25,lento:1,a1:0}},
     // Quem defendeu já viu o final: enquanto o outro assiste, vê o replay de lado
     pulso(f){if(an?.def&&an.rep==null&&an.t-an.L.T>2.7){an.rep=1;an.tr=-.34;$('selR').className='on';E.conf.visible=false}},
     prox:f=>acabouP(f.r)?{e:'fim'}:{e:'bate',r:f.r+1}},
   fim:{t:9e5,tela(){E?.fecha();an=MP=null;this.encerra()},prox:()=>null}},
  robos(f){const D=duelo(f.r),R=()=>Math.random(),l=()=>R()<.5?-1:1,p=L=>L.map(v=>+v.toFixed(3)).join(';');
    if(f.e==='bate'&&D.b!==EU)robo2(f,al(1800,3600),()=>{const c=R()<.10,x=l()*(1+R()*2.75);FES.poe(`p/r${f.r}/b`,p(c?[x*.3,1.2,1.08,0,1]:[x,.2+R()*2.1,.56+R()*.3,R()<.3?l()*R()*1.2:0,0]))})
    if(f.e==='voa'&&D.g!==EU)robo2(f,al(900,1500),()=>{const B=chuteDe(f.r),ce=R()<.45;FES.poe(`p/r${f.r}/g`,p(ce?[lim(B[0]+(R()-.5)*1.2,-3.4,3.4),lim(B[1]+(R()-.5)*.8,.3,2.4),B[2]*(.12+R()*.35)]:[l()*(1.4+R()*1.8),.4+R()*1.6,-.1+R()*.2]))})}
})
})()
