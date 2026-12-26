// Noite de jogos, roleta, cerimônia do pódio, prêmios engraçados e galeria de desenhos
const mbr=u=>GRP?.membros?.[u]||{nome:'Saiu'},nomeG=u=>u===EU?'Você':mbr(u).nome
/* Começo de uma partida, com ou sem noite */
const novaPart=g=>{const x={sem:g==='impostor'?(Math.random()*1e7|0)*100+(S.temaI||0)*2+(S.semDica?1:0):Math.random()*1e9|0};return x}
const salaDe=(g,q,pre,n)=>{const c=pre||{...novaPart(g),g:iniG(g,q)},G={...(c.g||{})};if(G.f)G.f={...G.f,t:Math.round(agora())+2600};if(n)G.n=n;return{est:'jogo',jogo:g,n:Math.round(agora()),sem:c.sem,quem:Object.fromEntries(q.map(u=>[u,true])),...(Object.keys(G).length?{g:G}:{})}}
const iniG=(g,q)=>MOD[g]?.sala0?MOD[g].sala0(q):MOD[g]?.festa?MOD[g].inicio(q):undefined
const listaN=()=>(GRP?.sala?.g?.nL||'').split(',').filter(g=>JOGOS[g]),emNoite=()=>GRP?.sala?.g?.nL!=null
const comecaNoite=(L,q)=>{const J=L.map(g=>({...novaPart(g),g:iniG(g,q)||null}));return salaDe(L[0],q,J[0],{L:L.join(','),i:0,q:q.join(','),J:JSON.stringify(J)})}
const pontosN=s=>{const N=s.g.n,P={};N.q.split(',').forEach(u=>{if(GRP.membros?.[u])P[u]=(N.p?.[u]||0)+(+s.res?.[u]?.pts||0)});return P}
const rankN=s=>Object.entries(pontosN(s)).map(([u,pts])=>({u,m:mbr(u),pts})).sort((a,b)=>b.pts-a.pts)
let indo=0
function avanca(){const s=GRP?.sala,N=s?.g?.n;if(!N||indo===s.n)return;const L=N.L.split(','),i=N.i+1;if(i>=L.length)return;indo=s.n
  const q=N.q.split(',').filter(u=>GRP.membros?.[u]&&(u===EU||online(GRP.membros[u])));let pr=[];try{pr=JSON.parse(N.pr||'[]')}catch{}
  const J=JSON.parse(N.J);manda(()=>NET.put(`grupos/${S.grupo}/sala`,salaDe(L[i],q,J[i],{L:N.L,i,q:N.q,J:N.J,p:pontosN(s),pr:JSON.stringify([...pr,...premiosDe(s)])})).catch(e=>{indo=0;throw e}))}
// Quem está na frente da fila chama o próximo jogo; se sumir, o seguinte assume
let vistoN=0,tN=0;const ESPN=14
setInterval(()=>{const s=GRP?.sala;if(!s?.g?.n||s.est!=='jogo'||!acabouSala(s))return;const N=s.g.n,L=N.L.split(',');if(N.i+1>=L.length)return;if(vistoN!==s.n){vistoN=s.n;tN=Date.now()}
  const d=(Date.now()-tN)/1000,e=$('nSeg');if(e)e.textContent=Math.max(0,Math.ceil(ESPN-d));const V=vivos().map(([u])=>u).filter(u=>N.q.split(',').includes(u)).sort(),k=NET.demo?0:V.indexOf(EU);if(k>=0&&(NET.demo||V.length>1)&&d>ESPN+k*4&&!document.hidden)avanca()},500)

/* Prêmios: cada jogo diz quem se destacou. [emoji, título, pessoa, motivo] */
const maisD=(o,min=1)=>{const L=Object.entries(o).sort((a,b)=>b[1]-a[1]);return L.length&&L[0][1]>=min&&(L.length<2||L[0][1]>L[1][1])?L[0]:null}
const premiosDe=s=>{try{return(MOD[s.jogo]?.premios?.(s)||[]).filter(x=>x&&x[2]&&GRP.membros?.[x[2]])}catch(e){console.warn(e);return[]}}
const cartaoP=(x,i)=>`<div class="prm" style="--i:${i}"><i>${x[0]}</i><div><small>${esc(x[1])}</small><b>${esc(nomeG(x[2]))}</b><span>${esc(x[3])}</span></div>${bicho(x[2],mbr(x[2]),/pior|lerd|lanterna|inocente|perdid/i.test(x[1])?'triste':'festa')}</div>`

/* Cerimônia: tambor, luzes, terceiro, segundo e o campeão dançando */
let cerim=null
function cerimonia(tit,L,pr=[],noite){
  cerim?.remove();const d=document.createElement('div'),T=L.slice(0,3),emp=L.length>1&&L[0].pts===L[1].pts,rapido=parado();d.className='cer'+(rapido?' ja':'');cerim=d;d.setAttribute('role','dialog');d.setAttribute('aria-label',tit)
  d.innerHTML=`<div class="luz"><i></i><i></i><i></i></div><div class="cto"><small>${esc(tit)}</small><h2><span class="sus2">E quem venceu foi…</span><span class="ven">${emp?'Deu empate!':`${esc(nomeP(L[0]))} ${L[0].par?'venceram':'venceu'}!`}</span></h2></div>
  <div class="cpo">${[1,0,2].filter(i=>T[i]).map(i=>`<div class="c${i+1}"><div class="cbi">${i?'':'<svg class="cor2" viewBox="0 0 60 34" aria-hidden="true"><path d="M6 30L2 6l15 11L30 2l13 15L58 6l-4 24z" fill="#ffd23f" stroke="#17161b" stroke-width="3.500" stroke-linejoin="round"/></svg>'}${camP(T[i],i===0?'festa':i===1?'feliz':L.length>2&&!T[i].pts?'triste':'pensa',1)}</div><b>${esc(nomeP(T[i]))}</b><div class="cba"><em>${i+1}</em><span>${T[i].pts}</span></div></div>`).join('')}</div>
  ${pr.length?`<div class="cpr"><h3>Prêmios ${noite?'da noite':'da partida'}</h3>${pr.slice(0,noite?6:3).map(cartaoP).join('')}</div>`:''}<div class="cba2" id="cBt">${GAL.length&&SALA.jogo==='desenha'?'<button class="bt s" id="cGa">Ver desenhos</button>':''}<button class="bt s" id="cCo">Compartilhar</button><button class="bt" id="cRe">${noite?'Outra noite':'Revanche'}</button><button class="bt s" id="cFe">Continuar</button></div>`
  document.body.append(d);const eu=()=>cerim===d&&d.isConnected&&!d.classList.contains('ja'),em=(t,f)=>setTimeout(()=>{if(eu())f()},t)
  const fecha=()=>{d.classList.add('foi');setTimeout(()=>d.remove(),300);if(cerim===d)cerim=null},festaC=()=>{for(let i=0;i<(rapido?0:80);i++){const e=document.createElement('i');e.className='pap2';e.style.cssText=`left:${Math.random()*100}%;background:${['#1fae6a','#f0b429','#2f7df0','#e2312d','#fff'][i%5]};--d:${(Math.random()*2.4).toFixed(2)}s;--v:${(2.2+Math.random()*2).toFixed(2)}s;--g:${(Math.random()*1400-700)|0}deg`;d.append(e)}}
  if(!rapido){for(let t=0,k=0;t<3300;t+=150-Math.min(90,k*4),k++)em(t,()=>{toca([[92+(k%2)*8,0,.05]]);if(k%4===0)vibra(8)});em(900,()=>toca([[262,0,.12]]));em(1900,()=>toca([[330,0,.12]]))
    em(3350,()=>{d.classList.add('rev3');jing(noite?'':SALA.jogo,1);vibra([40,40,40,40,160]);festaC()})}
  const pula=()=>{if(d.classList.contains('ja'))return;const r=d.classList.contains('rev3');d.classList.add('ja','rev3');if(!r){festaC();som('vence')}};if(rapido)d.classList.add('rev3')
  d.onclick=e=>{const k=e.target.id;if(d.classList.contains('rev3')){if(k==='cFe')return fecha();if(k==='cRe')return revanche();if(k==='cGa')return veGaleria();if(k==='cCo'){const b=e.target;b.disabled=true;postPodio(tit,L,pr,noite?'#4a2196':escuraP(corDe(SALA.jogo))).then(c=>mandaImg(c,'cravou-podio.png')).finally(()=>b.disabled=false);return}}pula()}}
// Mostra uma vez por partida, para quem jogou
let cerV=0
function talvezCer(s,L){if(cerV===s.n||SALA.n!==s.n||!L.length)return;cerV=s.n;const N=s.g?.n;if(N){if(N.i+1<N.L.split(',').length)return;let pr=[];try{pr=JSON.parse(N.pr||'[]')}catch{}const R=rankN(s),T=[...pr,...premiosDe(s)],U=[];for(const x of mistura(T))if(!U.some(y=>y[1]===x[1]))U.push(x);if(R.length>2&&R.at(-1).pts<R.at(-2).pts)U.splice(5,99,['🔦','Lanterna da noite',R.at(-1).u,'segurou todo mundo lá embaixo']);return cerimonia('Campeão da noite de jogos',R,U,1)}
  cerimonia(JOGOS[s.jogo].nome,L.map(x=>({...x,pts:x.pts||0})),premiosDe(s))}
// Bloco da noite dentro do placar do grupo
const blocoN=(s,fimS)=>{const N=s.g.n,L=N.L.split(','),R=rankN(s),mx=Math.max(1,R[0]?.pts||1),px=L[N.i+1];return`<div class="noi"><div class="nto"><b>Noite de jogos</b><span>${N.i+1} de ${L.length}</span></div><div class="ntr">${L.map((g,i)=>`<i class="${i<N.i||i===N.i&&fimS?'on':i===N.i?'at':''}" style="--f:${corDe(g)};--t:${JOGOS[g].txt||'#fff'}"><span class="ar">${JOGOS[g].arte||JOGOS.palavra.arte}</span></i>`).join('')}</div>
  ${fimS?`<h4>${px?'Somando tudo':'Resultado da noite'}</h4>${R.map((x,i)=>`<div class="nli" style="--i:${i}"><em>${i+1}</em><span class="cm">${bicho(x.u,x.m,i?'feliz':'festa')}</span><div><b>${esc(nomeG(x.u))}</b><div class="br"><i style="width:${x.pts/mx*100}%"></i></div></div><strong>${x.pts}</strong></div>`).join('')}${px?`<button class="bt pxN" id="nPx"><span>Próximo: ${ABV(px)}</span><i id="nSeg"></i></button>`:''}`:''}</div>`}

/* Roleta: a fita de jogos corre igual em todos os celulares e para no sorteado */
let rolV=0
function sorteiaJ(){const L=JOGOS_G().filter(g=>vivos().length>=(MOD[g]?.min||2)),j2=L[Math.random()*L.length|0];manda(()=>NET.put(`grupos/${S.grupo}/sala/g/rol`,{t:Math.round(agora()),j:j2,u:EU}))}
function veRoleta(an){const r=GRP?.sala?.g?.rol;if(!r||rolV===r.t)return;const novo=an!==undefined;rolV=r.t;if(!novo||Math.abs(agora()-r.t)>9000||pag!=='grupo'||!JOGOS[r.j])return
  const R=semente(r.t),L=JOGOS_G(),n=30,F=Array.from({length:n+3},(_,i)=>i===n-2?r.j:L[R()*L.length|0]),d=document.createElement('div');d.className='rol';d.innerHTML=`<h2>Roleta</h2><p>${esc(nomeG(r.u))} girou. Vai cair em…</p><div class="rja"><div class="rfi">${F.map(g=>`<div style="--f:${corDe(g)};--t:${JOGOS[g].txt||'#fff'}"><span class="ar">${JOGOS[g].arte||JOGOS.palavra.arte}</span><b>${ABV(g)}</b></div>`).join('')}</div><i class="pon"></i></div>`;document.body.append(d)
  const fi=d.querySelector('.rfi'),W=fi.firstChild.getBoundingClientRect().width+12,X=-(W*(n-2)+W/2-6),D=parado()?10:4200;fi.animate([{transform:'translateX(0)'},{transform:`translateX(${X}px)`}],{duration:D,easing:'cubic-bezier(.12,.72,.12,1)',fill:'forwards'})
  if(D>99){let u=-1;const t0=performance.now(),tk=()=>{if(!d.isConnected||performance.now()-t0>D)return;const x=new DOMMatrix(getComputedStyle(fi).transform).m41,k=Math.floor((-x+W/2)/W);if(k!==u){u=k;toca([[700,0,.02]]);vibra(4)}requestAnimationFrame(tk)};requestAnimationFrame(tk)}
  setTimeout(()=>{fi.children[n-2].classList.add('gan');toca([[523,0,.1],[784,.1,.25]]);vibra([30,40,60]);if(r.u===EU)manda(()=>NET.put(`grupos/${S.grupo}/sala/jogo`,r.j))},D+60);setTimeout(()=>{d.classList.add('foi');setTimeout(()=>d.remove(),300)},D+1700)}

/* Galeria: guarda os desenhos da última partida para ver e compartilhar */
let GAL=[]
function cartaoD(c0,pal,quem){const c=document.createElement('canvas');c.width=1080;c.height=1290;const g=c.getContext('2d');g.fillStyle='#2f7df0';g.fillRect(0,0,1080,1290);g.fillStyle='#ffffff2b';for(let y=30;y<1290;y+=52)for(let x=30;x<1080;x+=52){g.beginPath();g.arc(x,y,4,0,7);g.fill()}
  g.fillStyle='#17161b';g.beginPath();g.roundRect(60,74,960,960,52);g.fill();g.save();g.beginPath();g.roundRect(70,64,940,940,44);g.fillStyle='#17161b';g.fill();g.beginPath();g.roundRect(80,74,920,920,36);g.clip();g.drawImage(c0,80,74,920,920);g.restore();g.textAlign='center';g.fillStyle='#ffcf2e';let f=112;do{g.font=`800 ${f}px Figtree,sans-serif`;f-=6}while(g.measureText(pal).width>960&&f>40);g.fillText(pal,540,1140);g.fillStyle='#fff';g.font='700 46px Figtree,sans-serif';g.fillText(`por ${quem}  •  Cravou`,540,1222);return c}
const compartilha=x=>mandaImg(cartaoD(x.c,x.p,mbr(x.u).nome||'alguém'),`cravou-${slug(x.p)}.png`)
const escuraP=c=>/^#(ff|f5|f4)/i.test(c)?'#8a5a00':c
const acertou=x=>x.ac?.length?`Acertaram: ${x.ac.map(u=>esc(nomeG(u))).join(', ')}`:'Ninguém acertou'
function abreD(i,extra){const x=GAL[i];if(!x)return;document.querySelector('.gab:not(.gto)')?.remove();const d=document.createElement('div');d.className='gab';d.innerHTML=`<div><div class="pap"></div><h2>${esc(x.p)}</h2><p>por ${esc(nomeG(x.u))}${x.v?` • ${x.v} ${x.v>1?'votos':'voto'}`:''}<br>${acertou(x)}</p><div class="acoes">${extra?`<button class="bt" id="gbV" ${x.u===EU?'disabled':''}>${x.u===EU?'Este é seu':'Votar neste'}</button>`:''}<button class="bt s" id="gbR">Replay</button><button class="bt s" id="gbC">Compartilhar</button><button class="bt s" id="gbF">Fechar</button></div></div>`
  const c=document.createElement('canvas');c.width=c.height=720;d.querySelector('.pap').append(c);document.body.append(d);let para=null;const rep=()=>{para?.();para=x.M&&!parado()?replayD(c,x.M,4500):(c.getContext('2d').drawImage(x.c,0,0),null)};rep();d.onclick=e=>{if(e.target===d||e.target.id==='gbF')d.remove();else if(e.target.id==='gbR'){som('tec');rep()}else if(e.target.id==='gbC')compartilha(x);else if(e.target.id==='gbV'){d.remove();extra(i)}}}
const gradeD=(vota,meu)=>`<div class="gal">${GAL.map((x,i)=>`<button data-i="${i}" class="${meu===i?'on':''}" style="--i:${i}" aria-label="Desenho de ${esc(x.p)}"><span class="gca"></span><b>${esc(x.p)}</b><small>${esc(nomeG(x.u))}</small>${vota?`<small class="${x.ac?.length?'aOk':'aNo'}">${x.ac?.length?'✓ '+x.ac.map(u=>esc(nomeG(u))).join(', '):'Ninguém acertou'}</small>`:''}</button>`).join('')}</div>`
const poeD=E=>E.querySelectorAll('.gal button').forEach(b=>{const c=document.createElement('canvas');c.width=c.height=360;c.getContext('2d').drawImage(GAL[b.dataset.i].c,0,0,360,360);b.firstChild.append(c)})
function veGaleria(){const d=document.createElement('div');d.className='gab gto';d.innerHTML=`<div><h2>Desenhos da partida</h2><p>Toque em um para ver o replay.</p>${gradeD(1)}<div class="acoes"><button class="bt" id="gbT">Compartilhar tudo</button><button class="bt s" id="gbF2">Fechar</button></div></div>`;poeD(d);document.body.append(d);d.onclick=e=>{const b=e.target.closest('[data-i]');if(b){abreD(+b.dataset.i);document.body.append(document.querySelector('.gab:not(.gto)'))}else if(e.target.id==='gbT'){const q=e.target;q.disabled=true;postDesenhos(GRP?.sala?.jogo==='desenha'?placar(GRP.sala):[]).then(c=>mandaImg(c,'cravou-desenhos.png')).finally(()=>q.disabled=false)}else if(e.target===d||e.target.id==='gbF2')d.remove()}}
