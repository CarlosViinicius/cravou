// Jogador em 3D: aparência, uniforme e poses. A pose diz onde ficam mãos e pés; os joelhos e cotovelos se resolvem sozinhos
const TONS=['#f3cdb0','#e2ad86','#c68a5e','#9a6240','#6e4229','#4a2b1b'],CABS=['#17120f','#3a2418','#6f4524','#b5813f','#e3c27a','#a63c1c','#e9e6e0','#2f6fd0','#d23f7f']
const JOG3=(()=>{
let M=null,T
const dec=b=>{const s=atob(b),n=s.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=s.charCodeAt(i);return u.buffer}
function malhas(){if(M)return M;M={};const B=dec(CORPO.b);for(const k in CORPO.m){let[o,nv,nt]=CORPO.m[k];const p4=x=>x+3&~3,g=new T.BufferGeometry(),P=new Int16Array(B,o,nv*3);o=p4(o+nv*6);const N=new Int8Array(B,o,nv*3);o=p4(o+nv*3);const X=new Uint8Array(B,o,nv*4);o+=nv*4;const W=new Uint8Array(B,o,nv*4);o+=nv*4;const I=new Uint16Array(B.slice(o,o+nt*6)),F=new Float32Array(nv*3);for(let i=0;i<nv;i++){F[i*3]=P[i*3]/2e4;F[i*3+1]=P[i*3+1]/2e4+1;F[i*3+2]=P[i*3+2]/2e4}
    g.setAttribute('position',new T.BufferAttribute(F,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('skinIndex',new T.BufferAttribute(X,4));g.setAttribute('skinWeight',new T.BufferAttribute(W,4,true));g.setIndex(new T.BufferAttribute(I,1));M[k]=g}return M}
const PAI={coluna:'quadril',peito:'coluna',pescoco:'peito',cabeca:'pescoco',bE:'peito',bD:'peito',aE:'bE',aD:'bD',mE:'aE',mD:'aD',cE:'quadril',cD:'quadril',jE:'cE',jD:'cD',pE:'jE',pD:'jD'}
/* Camisa desenhada na hora: metade esquerda é a frente, direita as costas */
const mistura3=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString()
function roupa(g,x,kit,r,frente){const{a,b,t}=kit,W=512;g.fillStyle=a;g.fillRect(x,0,W,W)
  if(r===1){g.fillStyle=b;for(let i=0;i<9;i++)g.fillRect(x,70+i*52,W,22)}
  if(r===2){g.fillStyle='#00000026';g.fillRect(x,478,W,34);if(frente){g.fillStyle='#0000001f';g.beginPath();g.moveTo(x+170,330);g.lineTo(x+342,330);g.lineTo(x+376,440);g.lineTo(x+136,440);g.fill();g.strokeStyle=b;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(x+232,70);g.lineTo(x+228,170);g.moveTo(x+280,70);g.lineTo(x+286,158);g.stroke()}}
  if(r===3){g.fillStyle=b;g.fillRect(x,474,W,14);g.fillRect(x,496,W,8);if(frente){g.fillStyle='#fff';g.beginPath();g.moveTo(x+206,0);g.lineTo(x+306,0);g.lineTo(x+270,512);g.lineTo(x+242,512);g.fill();g.strokeStyle='#0003';g.lineWidth=5;g.stroke();g.fillStyle=b;for(let i=0;i<5;i++){g.beginPath();g.arc(x+214+i*3,150+i*72,8,0,7);g.fill()}g.font='800 84px Figtree,sans-serif';g.textAlign='center';g.fillText((kit.nome||'C')[0].toUpperCase(),x+338,190)}}
  if(r===4){g.globalAlpha=.5;g.fillStyle=b;for(let i=0;i<9;i++)g.fillRect(x+10+i*60,0,24,W);g.fillStyle='#17161b';for(let i=0;i<9;i++)g.fillRect(x,16+i*60,W,24);g.globalAlpha=1;if(frente){g.strokeStyle='#0005';g.lineWidth=5;g.beginPath();g.moveTo(x+256,0);g.lineTo(x+256,512);g.stroke()}}
  if(r===5&&frente){g.fillStyle=b;g.strokeStyle=t;g.lineWidth=0;g.save();g.translate(x+256,232);g.scale(4.6,4.6);g.fill(new Path2D('M4 -24L-15 4h12l-5 21L16 -6H3z'));g.restore()}}
function pano(kit){const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),{a,b,t,num,nome,gol}=kit
  g.fillStyle=a;g.fillRect(0,0,1024,512)
  for(const x of[0,512]){g.save();g.beginPath();g.rect(x,0,512,512);g.clip()
    if(kit.r!=null)roupa(g,x,kit,kit.r,!x);else if(gol){g.globalAlpha=.16;g.fillStyle='#000';for(let i=0;i<9;i++){g.beginPath();g.moveTo(x-40,60+i*62);g.lineTo(x+256,20+i*62);g.lineTo(x+552,60+i*62);g.lineTo(x+552,84+i*62);g.lineTo(x+256,44+i*62);g.lineTo(x-40,84+i*62);g.fill()}g.globalAlpha=1}
    else{const o=kit.mod||0;g.fillStyle=b;if(o===2)for(let i=0;i<7;i++)g.fillRect(x+16+i*74,0,37,512);if(o===3)for(let i=0;i<5;i++)g.fillRect(x,96+i*92,512,42);if(o===4){g.beginPath();g.moveTo(x+90,0);g.lineTo(x+190,0);g.lineTo(x+440,512);g.lineTo(x+340,512);g.fill()}if(o===5)g.fillRect(x+(x?0:256),0,256,512);if(o===6)for(let q=0;q<8;q++)for(let i=0;i<8;i++)if((q+i)%2)g.fillRect(x+i*64,q*64,64,64);if(o===8){g.beginPath();g.moveTo(x,360);for(let i=0;i<4;i++)g.quadraticCurveTo(x+i*128+32,i%2?400:300,x+i*128+128,360);g.lineTo(x+512,512);g.lineTo(x,512);g.fill()}if(o===9){const q=g.createLinearGradient(0,120,0,512);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x,0,512,512);g.fillStyle=b}g.globalAlpha=.95;if(o===0||o===7)g.fillRect(x,0,512,o?96:54);g.globalAlpha=1;g.fillRect(x+112,470,288,16);g.globalAlpha=.10;g.fillStyle='#000';for(let i=0;i<8;i++)if(i%2)g.fillRect(x+i*64,0,64,512);g.globalAlpha=1}
    g.restore()}
  if(kit.r==null){g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=t;g.lineJoin='round'
  if(!gol&&kit.mod>1&&kit.mod!==7){g.strokeStyle=a;g.lineWidth=26;const F=g.fillText.bind(g);g.fillText=(q,X,Y)=>{g.strokeText(q,X,Y);F(q,X,Y)}}let f=46;const N=(nome||'').toUpperCase();g.font=`800 ${f}px Figtree,sans-serif`;while(g.measureText(N).width>206&&f>20)g.font=`800 ${--f}px Figtree,sans-serif`;g.fillText(N,768,176);g.font='800 206px Figtree,sans-serif';g.fillText(num,768,346)
  g.font='800 62px Figtree,sans-serif';g.fillText(num,256,250);g.save();g.translate(316,170);g.beginPath();g.moveTo(-19,-22);g.lineTo(19,-22);g.lineTo(19,4);g.quadraticCurveTo(17,20,0,27);g.quadraticCurveTo(-17,20,-19,4);g.closePath();g.fillStyle=b;g.fill();g.lineWidth=4;g.strokeStyle=t;g.stroke();g.restore()}
  const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;return x}
function cria(lib,L,kit){T=lib;const G=malhas(),o={},raiz=new T.Group(),OS=[]
  for(const k of CORPO.o){const b=new T.Bone(),p=PAI[k],q=CORPO.j[k],r=p?CORPO.j[p]:[0,0,0];b.position.set(q[0]-r[0],q[1]-r[1],q[2]-r[2]);o[k]=b;OS.push(b)}
  for(const k in PAI)o[PAI[k]].add(o[k]);raiz.add(o.quadril);raiz.updateMatrixWorld(true);const sk=new T.Skeleton(OS),lixo=[]
  const mat=(c,r=.8,x={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:r,metalness:0,...x});lixo.push(m);return m},poe=(k,m)=>{const s=new T.SkinnedMesh(G[k],m);s.frustumCulled=false;s.castShadow=!/olho|iris|sobr|boca|aberta|dente/.test(k);s.receiveShadow=false;raiz.add(s);s.bind(sk,new T.Matrix4());return s}
  const pele=new T.Color(TONS[L.pele]),cab=CABS[L.cor],tex=pano(kit);lixo.push(tex)
  poe('pele',mat(pele,.62));const mc=mat('#fff',.86);mc.onBeforeCompile=s=>{s.uniforms.tP={value:tex};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=vec3(position.x,position.y,normal.z);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vB;uniform sampler2D tP;').replace('#include <map_fragment>','float lF=step(vB.z,0.);vec2 uP=vec2((lF>.5?.75-vB.x*.75:.25+vB.x*.75),(vB.y-.862)/.66);uP.x=clamp(uP.x,lF*.5+.002,lF*.5+.498);diffuseColor.rgb*=textureGrad(tP,uP,vec2(dFdx(vB.x)*.75,dFdx(vB.y)/.66),vec2(dFdy(vB.x)*.75,dFdy(vB.y)/.66)).rgb;')};poe('camisa',mc)
  if(kit.r!=null){const J=kit.r;if(J===2)poe('capuz',mat(kit.a,.92));else poe('gola',mat(J===3?kit.b:J===4?mistura3(kit.a,'#000',.35):J===5?kit.b:kit.a,.88));poe('calca',mat(J===2?'#2b2d3a':J===3?'#23242e':J===5?'#30323f':'#34507e',.92));poe('tenis',mat(J%2?'#f4f4f6':kit.b==='#17161b'?'#f4f4f6':kit.b,.6));poe('sola',mat('#fff',.6));if(J>1&&J<5)poe('manga',mat(J===3?(kit.b==='#17161b'?'#f1efe9':kit.b):J===4?mistura3(kit.a,kit.b,.22):kit.a,.9))}
  else{poe('gola',mat(kit.gol?kit.a:kit.b,.86));poe('calcao',mat(kit.cal,.86));poe('meia',mat(kit.mei,.9));poe('chuteira',mat(kit.chu,.38))}
  if(kit.gol){poe('luva',mat(kit.luv||'#f4f5f7',.7));poe('manga',mat(kit.a,.86))}
  const esp=kit.r==null&&L.ext>3?0:L.ext,cb=esp===5&&(L.cab===2||L.cab===3||L.cab===5||L.cab===8)?1:esp===5&&L.cab===4?0:L.cab;if(cb)poe('h'+cb,mat(cab,cb===3||cb===4||cb===9?.95:.55));
  if(esp===4)poe('oculos',mat('#17161b',.35));if(esp===5)poe('bone',mat(kit.b,.85));if(esp===6)poe('fone',mat(kit.b==='#17161b'?'#ececf0':'#1d1d24',.4));if(esp===1||esp===3)poe('barba',mat(cab,.9));if(esp===2||esp===3)poe('faixa',mat(kit.b,.9))
  poe('olho',mat('#f6f4f0',.25));poe('iris',mat('#1d1512',.15));poe('sobr',mat(L.cor===4?'#a8834a':L.cor>5?'#2b1c14':cab,.9));const bocas=[poe('boca',mat(pele.clone().multiply(new T.Color('#d99a8c')),.5)),poe('aberta',mat('#4d1613',.6)),poe('dente',mat('#fffdf8',.3))],ri=v=>{bocas[0].visible=!v;bocas[1].visible=bocas[2].visible=v};ri(!!L.ri)
  const v=()=>new T.Vector3(),q=()=>new T.Quaternion(),a1=v(),a2=v(),a3=v(),m1=new T.Matrix4(),m2=new T.Matrix4(),q1=q(),q2=q(),q3=q(),E=new T.Euler()
  const base=(d,p)=>{a1.copy(d).normalize();a2.copy(p).addScaledVector(a1,-p.dot(a1));if(a2.lengthSq()<1e-6)a2.set(a1.y,a1.z,a1.x).addScaledVector(a1,-a1.dot(a2));a2.normalize();a3.crossVectors(a1,a2);return[a1,a2,a3]},giro=(d0,p0,d,p,s)=>{m1.makeBasis(...base(d0,p0));m2.makeBasis(...base(d,p));return s.setFromRotationMatrix(m2.multiply(m1.transpose()))}
  const vj=k=>new T.Vector3(...CORPO.j[k]),R={};for(const[A,B,C,pz]of[['bE','aE','mE',-1],['bD','aD','mD',-1],['cE','jE','pE',1],['cD','jD','pD',1]]){const x=vj(A),y=vj(B),z=vj(C);R[A]={B,C,d1:y.clone().sub(x),d2:z.clone().sub(y),l1:y.distanceTo(x),l2:z.distanceTo(y),p:new T.Vector3(0,0,pz)}}
  const wq=(b,s)=>{s.identity();for(let x=b;x&&x!==raiz;x=x.parent)s.premultiply(x.quaternion);return s},wp=(b,s)=>{s.set(0,0,0);for(let x=b;x&&x!==raiz;x=x.parent)s.applyQuaternion(x.quaternion).add(x.position);return s}
  const O=v(),Dv=v(),Pv=v(),Kv=v(),D1=v(),D2=v()
  // Alvo e polo no espaço do jogador (origem no chão, entre os pés)
  function ik(A,alvo,polo){const r=R[A],b=o[A],c=o[r.B];wp(b,O);Dv.set(...alvo).sub(O);let L=Dv.length();const mx=(r.l1+r.l2)*.998;if(L>mx){Dv.multiplyScalar(mx/L);L=mx}L=Math.max(L,Math.abs(r.l1-r.l2)+.03);Pv.set(...polo);const dn=Dv.clone().normalize();Pv.addScaledVector(dn,-Pv.dot(dn)).normalize();const ca=(r.l1*r.l1+L*L-r.l2*r.l2)/(2*r.l1*L),an=Math.acos(Math.max(-1,Math.min(1,ca)));Kv.copy(dn).multiplyScalar(Math.cos(an)*r.l1).addScaledVector(Pv,Math.sin(an)*r.l1);D1.copy(Kv);D2.copy(dn).multiplyScalar(L).sub(Kv)
    giro(r.d1,r.p,D1,Pv,q1);wq(b.parent,q2).invert();b.quaternion.copy(q2.multiply(q1));giro(r.d2,r.p,D2,Pv,q3);q1.invert();c.quaternion.copy(q1.multiply(q3))}
  const pose=P=>{raiz.position.set(P.x||0,P.y||0,P.z||0);raiz.rotation.set(P.rx||0,P.ry||0,P.rz||0,'YXZ');const e=(k,r)=>o[k].quaternion.setFromEuler(E.set(r?.[0]||0,r?.[1]||0,r?.[2]||0,'YXZ'))
    o.quadril.position.set(P.q?.[0]||0,P.q?.[1]??.95,P.q?.[2]||0);e('quadril',P.qr);e('coluna',P.co);e('peito',P.pe);e('pescoco',P.pc);e('cabeca',P.ca)
    ik('cE',P.pE,P.kE||[.12,0,1]);ik('cD',P.pD,P.kD||[-.12,0,1]);ik('bE',P.mE,P.cE||[.4,-.2,-1]);ik('bD',P.mD,P.cD||[-.4,-.2,-1])
    // pé: volta a ficar reto no chão e soma a inclinação pedida
    for(const[k,r]of[['pE',P.fE],['pD',P.fD]]){wq(o[k].parent,q1).invert();q2.setFromEuler(E.set(r?.[0]||0,r?.[1]||0,r?.[2]||0,'YXZ'));o[k].quaternion.copy(q1.multiply(q2))}
    for(const[k,r]of[['mE',P.hE],['mD',P.hD]])e(k,r)}
  return{g:raiz,o,pose,ri,ponto:(k,s)=>o[k].getWorldPosition(s),solta(){lixo.forEach(x=>x.dispose());sk.dispose();raiz.removeFromParent()}}}

/* Retratos: o mesmo jogador da cintura para cima, desenhado uma vez e guardado */
const PR={jogo:{ca:[-.02,.10,.04],pe:[0,.12,0],mE:[.40,.86,.06],mD:[-.40,.86,.06],ri:1},feliz:{ca:[-.02,.10,.04],pe:[0,.12,0],mE:[.40,.86,.06],mD:[-.40,.86,.06],ri:1},
  festa:{ca:[-.16,0,0],pe:[-.10,0,0],mE:[.42,1.98,.06],mD:[-.42,1.98,.06],cE:[1,-.2,-.2],cD:[-1,-.2,-.2],ri:1},
  triste:{ca:[.42,-.08,.06],pe:[.12,0,0],pc:[.10,0,0],mE:[.36,.84,.12],mD:[-.36,.84,.12]},
  pensa:{ca:[.05,.20,.12],pe:[.02,.10,0],mE:[.10,1.24,.22],mD:[-.03,1.555,.185],cE:[1,-.6,0],cD:[-.7,-1,.1]},
  uau:{ca:[-.06,0,0],pe:[-.03,0,0],mE:[.150,1.80,.02],mD:[-.150,1.80,.02],cE:[1,-.1,.15],cD:[-1,-.1,.15],ri:1},
  voo:{gol:1,x:-.98,y:.80,rz:-1.12,qr:[0,.1,0],pe:[-.06,.16,0],ca:[-.15,0,-.12],q:[0,.95,0],pE:[.08,.12,-.12],fE:[.9,0,0],pD:[-.16,.55,.30],fD:[.7,0,0],kD:[-.5,.3,1],mE:[.12,2.12,.14],mD:[-.12,2.12,.14],cE:[1,.2,-.2],cD:[-1,.2,-.2]},
  chute:{ry:.75,q:[.03,.92,.06],qr:[-.16,.3,.12],pe:[.12,-.25,.06],ca:[.1,-.2,0],pE:[.14,.085,-.02],pD:[-.02,.72,.74],fD:[-.3,.2,0],kD:[-.2,.8,.6],mE:[.56,1.30,.10],mD:[-.56,1.24,-.26],cE:[.7,-.6,-.4],cD:[-.8,-.3,-.6],ri:1},
  pronto:{gol:1,ry:-.3,q:[0,.80,-.05],qr:[.16,0,0],co:[.12,0,0],pe:[.1,0,0],ca:[-.28,0,0],pE:[.34,.085,.04],pD:[-.34,.085,.04],fE:[0,.35,0],fD:[0,-.35,0],kE:[.5,0,1],kD:[-.5,0,1],mE:[.52,1.04,.34],mD:[-.52,1.04,.34],cE:[.9,-.5,-.5],cD:[-.9,-.5,-.5]},
  sono:{ca:[.30,0,.32],pc:[.05,0,.12],mE:[.36,.86,.08],mD:[-.36,.86,.08]}}
let RT=null,falhou=false
function retrato(L,kit,h,todo){if(falhou||typeof T3X==='undefined')return'';T=T3X
  try{if(!RT){const c=document.createElement('canvas');c.width=c.height=360;const r=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true});r.setClearColor(0,0);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;const s=new T.Scene();s.add(new T.HemisphereLight('#eef3ff','#8a7f9a',2));const l=new T.DirectionalLight('#fff3e2',3.1);l.position.set(2.2,3.2,4);s.add(l);const b=new T.DirectionalLight('#cfe0ff',3.2);b.position.set(-3,3,-4);s.add(b);RT={c,r,s,cam:new T.PerspectiveCamera(20,1,.1,20)}}
    const P=PR[h]||PR.feliz;if(P.gol)kit={...kit,gol:1,cal:'#17161b'};const j=cria(T,{...L,ri:P.ri},kit),alto=h==='festa';j.pose({q:[0,.93,0],pE:[.14,.085,0],pD:[-.14,.085,0],...P});RT.s.add(j.g);const d=todo?6.7:alto?2.55:1.86;RT.cam.position.set(todo?-.5:0,todo?1.35:1.66,d);RT.cam.lookAt(0,todo?1.12:alto?1.70:1.632,0);RT.r.render(RT.s,RT.cam);const u=RT.c.toDataURL('image/webp',.86);j.solta();return u}
  catch(e){console.warn('retrato',e);falhou=true;return''}}
return{cria,retrato}})()
