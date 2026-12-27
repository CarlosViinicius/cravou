// Temas de cor, camisa, medalhas e página do perfil
// id: [nome, principal, texto, segunda cor, principal no escuro, texto no escuro]
const TEMAS={verde:['Verde e amarelo','#157a4c','#fff','#f0b429'],pb:['Preto e branco','#1b1a20','#fff','#ffffff','#f5f4f7','#1b1a20'],rubro:['Vermelho e preto','#b8232c','#fff','#17161b'],alvi:['Verde e branco','#0b6b3a','#fff','#ffffff'],azul:['Azul e branco','#1d4fa8','#fff','#ffffff'],tri:['Vermelho, branco e preto','#c62831','#fff','#ffffff'],celeste:['Celeste e preto','#1473a8','#fff','#17161b'],grena:['Grená e verde','#7a1f35','#fff','#1c9a62'],amarelo:['Amarelo e preto','#f4c21f','#17161b','#17161b'],laranja:['Laranja e azul','#c8501a','#fff','#1d4fa8'],roxo:['Roxo e amarelo','#5b2d8e','#fff','#f4c21f'],rosa:['Rosa e preto','#b3246b','#fff','#17161b'],marinho:['Marinho e laranja','#14264f','#fff','#ff8a3d','#3d62b8'],agua:['Turquesa e rosa','#0c7478','#fff','#ff9ec7'],vinho:['Vinho e dourado','#6d1030','#fff','#e8b94a','#a02350'],lilas:['Lilás e branco','#7352c9','#fff','#ffffff'],neon:['Preto e verde-limão','#1b1a20','#fff','#7bea4d','#7bea4d','#17161b'],cacau:['Chocolate e creme','#5a3420','#fff','#f3dcb0','#8a5637']}
function aplicaTema(){const t=TEMAS[S.perfil.tema]||TEMAS.verde,r=document.documentElement;r.style.setProperty('--pri',t[4]?`light-dark(${t[1]},${t[4]})`:t[1]);r.style.setProperty('--prt',t[5]?`light-dark(${t[2]},${t[5]})`:t[2]);r.style.setProperty('--sec',t[3]);r.style.setProperty('--sol',S.perfil.tema==='amarelo'?'#17161b':'#ffd23f');r.style.setProperty('--mk',t[4]?`light-dark(${t[3]},#8d8a96)`:t[3]);const m=S.perfil.modo;if(m!=='auto')r.dataset.modo=m;else delete r.dataset.modo;pintaLuz()}
// Sol aceso é tela clara, lua é tela escura. Enquanto a escolha for igual à do celular, segue o celular
const escuroCel=matchMedia('(prefers-color-scheme:dark)'),claro=()=>S.perfil.modo==='auto'?!escuroCel.matches:S.perfil.modo==='light'
const pintaLuz=()=>$('bLuz').setAttribute('aria-checked',claro())
$('bLuz').onclick=()=>{const c=!claro();S.perfil.modo=c===!escuroCel.matches?'auto':c?'light':'dark';som(c?'pista':'tira');vibra(12);espalha(()=>{aplicaTema();salva()})}
// A cor nova se espalha a partir do sol
function espalha(f){if(!document.startViewTransition||parado())return f()
  const r=$('bLuz').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)),d=document.documentElement;d.classList.add('luz');const v=document.startViewTransition(f)
  v.ready.then(()=>d.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:560,easing:'cubic-bezier(.5,0,.3,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});v.finished.finally(()=>d.classList.remove('luz'))}
escuroCel.addEventListener('change',()=>pintaLuz())
// A camisa aparece em todo lugar onde antes havia a camisa
const camisa=(p,_,h)=>bicho('',p,h)

/* Nível: todo ponto conta, no jogo do dia, jogando mais e no grupo */
const NIVEIS=[[0,'Várzea','#8a6a4a'],[400,'Amador','#7b8794'],[1200,'Sub-20','#1473a8'],[2500,'Reserva','#157a4c'],[4500,'Titular','#6b3fa0'],[7500,'Craque','#c8501a'],[12000,'Ídolo','#b8232c'],[18000,'Seleção','#d99a10']]
function nivel(x){let i=NIVEIS.findLastIndex(n=>x>=n[0]);const a=NIVEIS[i],b=NIVEIS[i+1];return{i,nome:a[1],cor:a[2],prox:b?.[1],falta:b?b[0]-x:0,pc:b?Math.round((x-a[0])/(b[0]-a[0])*100):100}}
let XPU=0
function ganhaXp(n,g){rkSoma(g,n);const a=nivel(S.xp).i;XPU=n;S.xp+=n;const b=nivel(S.xp);if(b.i>a){filaM.push(['nivel',b.nome,b.prox?`Próximo nível: ${b.prox}`:'Você chegou ao topo',b.cor,'estrela',null,'Subiu de nível']);mostraMed()}}

/* Aviso do dia no celular (só no app instalado) */
const AV=window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins?.LocalNotifications:null
// Marca os próximos sete dias; quem já jogou hoje não recebe o de hoje
async function agenda(){if(!AV)return;try{
  await AV.cancel({notifications:Array.from({length:7},(_,i)=>({id:100+i}))});if(!S.aviso)return
  const[h,m]=S.aviso.split(':').map(Number),T=['Os jogos de hoje já saíram','Seu grupo já está jogando?','Tem craque novo para descobrir','Bora cravar hoje?'],N=[]
  for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()+i);d.setHours(h,m,0,0);if(d<=new Date()||i===0&&S.dias.ult===hoje())continue;N.push({id:100+i,title:APP,body:S.dias.seq>1&&i<2?`Não perca sua sequência de ${S.dias.seq} dias`:T[(hoje()+i)%T.length],schedule:{at:d.toISOString(),allowWhileIdle:true}})}
  if(N.length)await AV.schedule({notifications:N})}catch(e){console.warn(e)}}
async function ligaAviso(h){if(h){try{const r=await AV.requestPermissions();if(r.display!=='granted'){fala('Libere as notificações do Cravou nos ajustes do celular',3500);h=null}}catch{h=null}}S.aviso=h;salva();await agenda();perfil()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)agenda()})

/* Medalhas: [id, nome, como ganhar, cor, símbolo, teste] */
const hs=()=>Object.values(S.hist),jogosDe=g=>hs().map(h=>h[g]).filter(Boolean),todos=()=>hs().flatMap(h=>Object.values(h))
const SIM={fogo:'<path d="M16 3c1 6 9 9 9 17a9 9 0 0 1-18 1c0-5 3-6 4-11 2 1 3 3 3 5 2-3 3-7 2-12z"/>',alvo:'<circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="3.500"/><circle cx="16" cy="16" r="4.500"/>',estrela:'<path d="M16 3l4 8.500 9 1.200-6.600 6.300 1.700 9.200L16 23.600 7.900 28.200 9.600 19 3 12.700l9-1.200z"/>',raio:'<path d="M18 2L6 18h8l-2 12 13-17h-8z"/>',taca:'<path d="M8 4h16v3h5c0 7-3 9-7 10-1 2-3 3.500-4 4v4h5v4H9v-4h5v-4c-1-.5-3-2-4-4-4-1-7-3-7-10h5z"/>',cer:'<path d="M16 28C5 20 2 15 2 10a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 5-3 10-14 18z"/>',lupa:'<path d="M13 3a10 10 0 1 0 6 18l7 7 3-3-7-7A10 10 0 0 0 13 3zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/>',gente:'<circle cx="11" cy="10" r="5"/><circle cx="22" cy="11" r="4"/><path d="M2 27c0-7 4-10 9-10s9 3 9 10zM21 17c5 0 9 3 9 9h-7c0-4-1-7-3-8.700z"/>'}
const MEDS=[['primeira','Estreia','Termine seu primeiro jogo do dia','#1c9a62','estrela',()=>todos().length>0],
 ['seq3','Três em seguida','Jogue 3 dias seguidos','#e0703a','fogo',()=>S.dias.seq>=3],['seq7','Semana cheia','Jogue 7 dias seguidos','#d8423a','fogo',()=>S.dias.seq>=7],['seq30','Mês inteiro','Jogue 30 dias seguidos','#8b55c4','fogo',()=>S.dias.seq>=30],
 ['clube1','De primeira','Acerte o craque só com o primeiro clube','#d99a10','alvo',()=>jogosDe('craque').some(x=>x.ok&&x.n===1)],['letras2','Leitor de mente','Acerte Cinco letras em até 2 palpites','#157a4c','raio',()=>jogosDe('palavra').some(x=>x.ok&&x.n<=2)],
 ['escudo1','Olho de águia','Acerte o Escudo borrado na primeira','#b8322b','lupa',()=>jogosDe('escudo').some(x=>x.ok&&x.n===1)],['secreta10','Quase telepatia','Ache a Palavra secreta em até 10 palpites','#0d6470','alvo',()=>jogosDe('sentido').some(x=>x.ok&&x.n<=10)],
 ['inf5','Sem freio','Faça 5 seguidas no Infinito','#c8501a','raio',()=>S.rec>=5],
 ['ligue5','Tabelinha perfeita','Ligue os cinco pares de clubes','#0f6b4f','taca',()=>jogosDe('ligue').some(x=>x.pt===100)],['emoji100','Poliglota','Faça 100 pontos no Craque em emojis','#c79a12','estrela',()=>jogosDe('emofut').some(x=>x.pt===100)],
 ['quiz100','Sabe tudo','Acerte as oito perguntas do Quiz do dia','#b3246b','estrela',()=>hs().some(h=>/^8 de/.test(h.quiz?.r||''))],
 ['tudo','Dia completo','Termine todos os jogos de um dia','#2456c7','taca',()=>hs().some(h=>metas().every(g=>h[g]))],['cem','Cem jogos','Termine 100 jogos do dia','#6b3fa0','taca',()=>todos().length>=100],
 ['turma','Chama a turma','Entre em um grupo','#1593a5','gente',()=>!!S.grupo],['venceu','Dono da rodada','Vença uma partida em grupo','#d8423a','taca',()=>!!S.vitG]]
const medalha=(m,on)=>`<svg class="md ${on?'on':''}" viewBox="0 0 64 74" style="--c:${m[3]}" aria-hidden="true"><path class="ft" d="M18 44l-6 26 11-5 8 8 4-24zM46 44l6 26-11-5-8 8-4-24z"/><circle class="di" cx="32" cy="30" r="27"/><circle class="an" cx="32" cy="30" r="21.500"/><g class="sb" transform="translate(16 14)">${SIM[m[4]]}</g></svg>`
let filaM=[]
function medalhas(){for(const m of MEDS)if(S.med[m[0]]==null&&m[5]()){S.med[m[0]]=hoje();filaM.push(m)}raroNovo();if(filaM.length){salva();mostraMed()}}
// O aviso espera a comemoração do jogo passar
function mostraMed(){if(document.querySelector('.avm'))return;setTimeout(function vai(){const m=filaM.shift();if(!m)return;const e=document.createElement('div');e.className='avm';e.setAttribute('role','status');e.setAttribute('popover','manual');e.innerHTML=`${medalha(m,1)}<div><small>${m[6]||'Medalha nova'}</small><b>${m[1]}</b><span>${m[2]}</span></div>`;document.body.append(e);try{e.showPopover()}catch{}toca([[659,0,.09],[784,.09,.09],[988,.18,.09],[1319,.27,.25]]);vibra([20,40,20]);setTimeout(()=>{e.classList.add('sai');setTimeout(()=>{e.remove();vai()},350)},3000)},2300)}

function perfil(){
  const P=S.perfil,T=todos(),v=T.filter(x=>x.ok).length,pt=T.reduce((a,x)=>a+(x.pt??(x.ok?60:0)),0),mx=Math.max(0,...DIARIOS.map(g=>st(g).max)),seq=S.dias.ult!==null&&S.dias.ult>=hoje()-1?S.dias.seq:0
  const J=DIARIOS.map(g=>{const L=jogosDe(g);return{g,n:L.length,m:L.length?Math.round(L.reduce((a,x)=>a+(x.pt??(x.ok?60:0)),0)/L.length):0}}).filter(x=>x.n).sort((a,b)=>b.m-a.m),nm=MEDS.filter(m=>S.med[m[0]]!=null).length
  const M=pecas(P.est)||pecas(P.est=sorteiaB()),ab=perfil.ab==='marca'?'marca':'modelo',ix=ORDP.indexOf(ab),nms=ab==='marca'?MARCAS:[...MODELOS.slice(0,10),...RAROS.map(x=>x[1])],troc=(i,n)=>codP(M.map((x,q)=>q===i?n:x))
  $('perfil').innerHTML=`<div class="palc" style="--c:${(TEMAS[P.tema]||TEMAS.verde)[1]}"><button id="pCam" aria-label="Cutucar a sua camisa">${bicho('',P,perfil.h||'feliz')}</button><button id="pDado" aria-label="Sortear uma camisa">🎲</button></div>
  <div class="nmN"><input id="pNome" maxlength="14" autocomplete="off" placeholder="Seu nome" aria-label="Seu nome" value="${esc(P.nome)}"><label>Nº <input id="pNum" inputmode="numeric" maxlength="2" aria-label="Número da camisa" value="${esc(P.num)}"></label></div>
  <section class="edi"><div class="seg" id="mAb">${['modelo','marca'].map(k=>`<button data-k="${k}" aria-pressed="${k===ab}">${PARTES[k][0]}</button>`).join('')}</div><div class="pcs cmP" id="pcs">${nms.map((x,n)=>{const r=n>9?RAROS[n-10]:null,l=r&&!r[3]();return`${n===10?'<h3>Raras</h3>':''}<button data-n="${n}" aria-pressed="${M[ix]===n}" class="${l?'trv':''} ${r?'rar':''}">${bicho('',{...P,est:troc(ix,n)})}<span>${l?'🔒 ':''}${x}</span></button>`}).join('')}</div></section>
  <section><h2>Cores</h2><div class="tms" id="tms">${Object.entries(TEMAS).map(([k,t])=>`<button data-t="${k}" aria-pressed="${k===P.tema}" aria-label="${t[0]}" title="${t[0]}"><i style="background:linear-gradient(135deg,${t[1]} 50%,${t[3]} 50%)"></i></button>`).join('')}</div></section>
  <div class="nm">${[[T.length,'jogos'],[T.length?Math.round(v/T.length*100)+'%':'0%','vitórias'],[seq,'dias seguidos'],[pt.toLocaleString('pt-BR'),'pontos']].map(([a,b],i)=>`<div style="--i:${i}"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
  ${(N=>`<div class="cnv" style="--c:${N.cor}"><div class="em"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.500l4.100 8.800 9.600 1.200-7.100 6.600 1.900 9.500L16 23.900l-8.500 4.700 1.900-9.500-7.100-6.600 9.600-1.200z"/></svg></div><div><small>Nível ${N.i+1}</small><b>${N.nome}</b><div class="br"><i style="width:${N.pc}%"></i></div><span>${N.prox?`Faltam ${N.falta.toLocaleString('pt-BR')} pontos para ${N.prox}`:'Você chegou ao topo'}</span></div></div>`)(nivel(S.xp))}
  <section><h2>Som</h2><div class="seg" id="sVol">${[['m','Desligado'],['0','Baixo'],['1','Normal']].map(([k,t])=>`<button data-v="${k}" aria-pressed="${k===(S.mudo?'m':String(S.vol||0))}">${t}</button>`).join('')}</div><div class="avd som2"><span>Música no grupo</span><button class="cha" id="sMus" role="switch" aria-checked="${!S.semMus}" aria-label="Música no grupo"><i></i></button></div></section>
  ${AV?`<section><h2>Aviso do dia</h2><div class="avd"><span>${S.aviso?'Lembrar de jogar às':'Lembrar de jogar todo dia'}</span>${S.aviso?`<input type="time" id="avH" value="${S.aviso}" aria-label="Horário do aviso">`:''}<button class="cha" id="avB" role="switch" aria-checked="${!!S.aviso}" aria-label="Aviso do dia"><i></i></button></div></section>`:''}
  <section><h2>Medalhas <small>${nm} de ${MEDS.length}</small></h2><div class="mds">${MEDS.map((m,i)=>`<button data-i="${i}" class="${S.med[m[0]]!=null?'on':''}" style="--i:${i}">${medalha(m,S.med[m[0]]!=null)}<span>${m[1]}</span></button>`).join('')}</div></section>
  <section><h2>Média por jogo</h2>${J.length?J.map((x,i)=>`<div class="mj" style="--i:${i}"><span>${ABV(x.g)}</span><b>${x.m}</b><div><i style="width:${x.m}%;background:${corDe(x.g)}"></i></div><small>${x.n} ${x.n===1?'jogo':'jogos'}</small></div>`).join(''):'<p class="vz">Termine um jogo do dia e sua média aparece aqui.</p>'}</section>${window.CRAVOU_V?`<button class="verA" id="pUp">Versão ${CRAVOU_V} • Procurar atualização</button>`:''}`
  const mudou=()=>{salva();avisaPerfil()}
  $('pNome').onchange=e=>{P.nome=e.target.value.trim().slice(0,14);mudou()};$('pNum').onchange=e=>{P.num=Math.max(0,Math.min(99,parseInt(e.target.value)||0));mudou();perfil()};$('pCam').onclick=()=>{perfil.h=['uau','festa','feliz','pensa'][Math.random()*4|0];toca([[330+Math.random()*200,0,.06],[560,.07,.1]]);vibra(12);const b=$('pCam');b.innerHTML=bicho('',P,perfil.h);b.classList.remove('pul2');b.offsetWidth;b.classList.add('pul2')}
  $('pDado').onclick=()=>{const q=pecas(sorteiaB());P.est=codP([M[0],M[1],M[2],q[3],q[4]]);P.tema=Object.keys(TEMAS)[Math.random()*Object.keys(TEMAS).length|0];aplicaTema();perfil.h='uau';som('pista');vibra(20);mudou();perfil();$('pCam').classList.add('pul2')}
  $('mAb').onclick=e=>{const k=e.target.dataset.k;if(k){perfil.ab=k;som('tec');perfil()}}
  $('sVol').onclick=e=>{const k=e.target.dataset.v;if(!k)return;S.mudo=k==='m';if(!S.mudo)S.vol=+k;salva();if(SAI)SAI.gain.value=volG();pintaSom();som('vence');perfil()};$('sMus').onclick=()=>{S.semMus=!S.semMus;salva();som('tec');perfil()};
  $('pcs').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=+b.dataset.n;if(n>9&&!RAROS[n-10][3]()){som('erro');treme(b);return fala(`${RAROS[n-10][2]} para liberar`,2600)}P.est=troc(ix,n);perfil.h='feliz';som('pista');vibra(10);mudou();perfil();$('pCam').classList.add('pul2')}
  if($('pUp'))$('pUp').onclick=e=>procuraJa(e.currentTarget)
  if(AV){$('avB').onclick=()=>{som('tec');ligaAviso(S.aviso?null:'12:00')};const h=$('avH');if(h)h.onchange=()=>{if(h.value)ligaAviso(h.value)}}
  $('tms').onclick=e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t){P.tema=t;som('pista');vibra(10);aplicaTema();mudou();perfil()}}
  $('perfil').querySelector('.mds').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const m=MEDS[b.dataset.i],on=S.med[m[0]]!=null;$('mdA').innerHTML=medalha(m,on);$('mdN').textContent=m[1];$('mdT').textContent=m[2]+'.';$('mdD').textContent=on?`Você ganhou em ${new Date(BASE+S.med[m[0]]*864e5).toLocaleDateString('pt-BR',{timeZone:'UTC',day:'numeric',month:'long'})}.`:'Ainda não é sua.';som('abre');$('dMed').showModal()}
}
