const APP='Cravou'
const $=i=>document.getElementById(i),AZ='abcdefghijklmnopqrstuvwxyz'
const limpa=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const DIC=new Map(ACEITAS.map(w=>[limpa(w),w]))
const hoje=()=>{const d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,25))/864e5)}
// Sorteio com semente: o mesmo número gera a mesma partida (dia e grupo)
let RND=Math.random
const semente=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const comSemente=(n,f)=>{RND=semente(n);try{return f()}finally{RND=Math.random}}
const mod=(a,n)=>((a%n)+n)%n,sorte=n=>RND()*n|0,mistura=L=>{L=[...L];for(let i=L.length;i-->1;){const k=sorte(i+1);[L[i],L[k]]=[L[k],L[i]]}return L}
// Jogos em arquivos próprios se registram aqui: {cria,fim,venceu,resp,pontos,monta,sai}
const MOD={},SECOES=[['Palavras',['palavra','sentido']],['Futebol',['craque','escudo']]]
const q=(x,y,w,c,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${w*.2}" fill="${c}"/>`+(t?`<text x="${x+w/2}" y="${y+w*.72}" text-anchor="middle" font-size="${w*.62}" font-weight="800" fill="#fff">${t}</text>`:'')
const G='#1c9a62',Y='#f0b429',C='#fff5'
const arte=(f,m)=>`<svg viewBox="0 0 76 76" aria-hidden="true"><rect width="76" height="76" fill="${f}"/>${m}</svg>`
const JOGOS={
 palavra:{nome:'Cinco letras',aba:'Uma',sub:'Uma, dupla ou infinito',max:6,n:1,cor:'#157a4c',txt:'#fff',arte:`<div class="a1">${[...'CRAVO'].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join('')}</div>`},
 dupla:{nome:'Cinco letras',aba:'Dupla',max:7,n:2},
 infinito:{nome:'Cinco letras',aba:'Infinito',max:6,n:1},
 craque:{nome:'Quem é o craque?',sub:'Adivinhe pelos clubes',max:8,cor:'#f0b429',txt:'#17161b',arte:`<svg class="a3" viewBox="0 0 150 96" aria-hidden="true"><g><path fill="#fff" d="M55 10L28 24l10 24 11-4v48h52V44l11 4 10-24-27-14c-5 11-35 11-40 0z"/><path fill="#17161b" d="M49 60h52v9H49z" opacity=".12"/><text x="75" y="68" text-anchor="middle" font-size="38" font-weight="800" fill="#17161b">?</text></g></svg>`},
 escudo:{figura:1,nome:'Escudo borrado',sub:'De que time é este?',max:6,cor:'#b8322b',txt:'#fff',arte:`<svg class="a4" viewBox="0 0 150 96" aria-hidden="true"><defs><filter id="be" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter><g id="ge"><path fill="#fff" d="M42 6h66v40c0 22-16 32-33 42-17-10-33-20-33-42z"/><path fill="#2456c7" d="M50 14h25v64c-13-7-25-15-25-32z"/><path fill="#f0b429" d="M75 14h25v32c0 17-12 25-25 32z"/></g></defs><use href="#ge" class="nit"/><use href="#ge" filter="url(#be)" class="bor"/></svg>`},
 sentido:{nome:'Palavra secreta',sub:'Chegue perto pelo sentido',cor:'#0d6470',txt:'#fff',arte:`<svg class="a2" viewBox="0 0 150 96" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4"><circle cx="75" cy="48" r="16"/><circle cx="75" cy="48" r="29"/><circle cx="75" cy="48" r="42"/></g><circle cx="75" cy="48" r="7" fill="#f0b429"/></svg>`},
 desafio:{nome:'Desafio',max:6,n:1}}
const LETRAS=['palavra','dupla','infinito','desafio'],DIARIOS=['palavra','dupla','craque','escudo','sentido'],ABAS=['palavra','dupla','infinito']
const novoSt=()=>({v:[],perdas:0,seq:0,max:0,ult:null})
// S.dia: partida diária de cada jogo; S.livre: partida extra; S.st: números das diárias
let S={lista:4,dia:{},livre:{},st:{},rec:0,viu:{},dias:{ult:null,seq:0},hist:{},med:{},vis:{},xp:0,perfil:{nome:'',num:10,tema:'verde',modo:'auto',est:'mangas'},grupo:null},tela='',j=null,cur=['','','','',''],pos=0,trava=false,tFala,veio=false,opc=[],foco=-1,rank=null,rankDe=null,ultima=null
const salva=()=>{if(j?.sala)SALA.progresso(j);try{localStorage.setItem('varal2',JSON.stringify(S))}catch{}}
const st=g=>S.st[g]??=novoSt()
// Sorteio que não repete: só volta um item depois que todos já saíram. No grupo a semente manda, então não usa memória
const CHV=g=>LETRAS.includes(g)?'letras':g
const inedito=(k,L,n=1)=>{if(RND!==Math.random)return mistura(L).slice(0,n)
  const V=new Set(S.vis[k]),N=mistura(L.filter(x=>!V.has(x)));if(N.length>=n)return N.slice(0,n)
  const o=(S.vis[k]||[]).filter(x=>L.includes(x)).slice(-Math.floor(L.length/3)),R=mistura(L.filter(x=>!N.includes(x)&&!o.includes(x)));S.vis[k]=[...(S.vis[k]||[]).filter(x=>!L.includes(x)),...o];return[...N,...R,...mistura(o)].slice(0,n)}
const saiu=(g,p)=>{const K=MOD[g]?MOD[g].itens?.(p):g==='craque'?[CRAQUES[p.alvo].nome]:FIG[g]?[SLT[p.alvo]]:p.alvos||[p.alvo];if(K&&!p.sala){const k=CHV(g),V=S.vis[k]||[];S.vis[k]=[...V.filter(x=>!K.includes(x)),...K]}return p}

// Formato das partidas salvas: as antigas não servem mais
const VER={emofut:3,ligue:2,falta:2,penalti:2,impostor:2}
const PSORT=SORTEIO.map(limpa)
function cria(g,d){
  if(MOD[g]){const m=()=>({dia:d??null,mod:1,p:[],...MOD[g].cria(d)});return d==null?m():comSemente(d*7919+[...g].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7),m)}
  const livre=d==null,k=CHV(g),pega=(L,a,b)=>livre?inedito(k,L)[0]:L[mod(d*a+b,L.length)]
  const r={dia:d??null,p:[]}
  if(g==='craque')r.alvo=livre?NOMES.indexOf(inedito(k,CRAQUES.map(c=>c.nome))[0]):mod(d*37+11,CRAQUES.length)
  else if(FIG[g]){const F=FIG[g].tem();r.alvo=livre?SLT.indexOf(inedito(k,F.map(i=>SLT[i]))[0]):F[mod(d*37+20,F.length)]}
  else if(g==='sentido')r.alvo=pega(SENTIDO.segredos,1,0)
  else{r.alvos=[limpa(pega(PSORT,1,0))]
    if(g==='dupla'){r.alvos=livre?inedito(k,PSORT,2):[limpa(pega(PSORT,2,200)),limpa(pega(PSORT,2,301))];if(r.alvos[0]===r.alvos[1])return cria(g,d)}
    if(g==='infinito')r.n=0}
  return r
}
const achou=(p,a)=>p.p.includes(a)
const venceu=(g,p)=>MOD[g]?MOD[g].venceu(p):LETRAS.includes(g)?p.alvos.every(a=>achou(p,a)):p.p.includes(p.alvo)
// No craque, cada chance abre um clube; depois vêm posição, tamanho do nome e iniciais
const maxDe=(g,p)=>g==='craque'?CRAQUES[p.alvo].clubes.length+3:JOGOS[g].max
const FAIXAS=8,fim=(g,p)=>MOD[g]?!!p.desistiu||MOD[g].fim(p):venceu(g,p)||!!p.desistiu||(!!maxDe(g,p)&&p.p.length>=maxDe(g,p))
// Sons curtos feitos na hora: [frequência, atraso, duração]
// Tudo que faz barulho passa por aqui: volume geral baixo e agudos suaves
let AC,SAI=null;const volG=()=>S.vol===1?.9:.38,saida=()=>{if(!SAI){SAI=AC.createGain();const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=4200;SAI.connect(f).connect(AC.destination)}SAI.gain.value=volG();return SAI}
const chia=(fr,d,v,q=.8)=>{if(S.mudo)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**2;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;g.gain.value=v;s.connect(f).connect(g).connect(saida());s.start()}catch{}}
const SONS={tec:[[620,0,.03]],tira:[[380,0,.03]],erro:[[190,0,.12],[150,.1,.16]],pista:[[494,0,.07],[659,.07,.1]],abre:[[440,0,.05]],perde:[[392,0,.16],[330,.16,.16],[262,.32,.3]],vence:[[523,0,.1],[659,.1,.1],[784,.2,.1],[1047,.3,.34]]}
function toca(L){if(S.mudo)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()
  for(const[f,d,t]of L){const o=AC.createOscillator(),g=AC.createGain(),i=AC.currentTime+d;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,i);g.gain.linearRampToValueAtTime(.09,i+.008);g.gain.exponentialRampToValueAtTime(.0001,i+t+.05);o.connect(g).connect(saida());o.start(i);o.stop(i+t+.08)}}catch{}}
const som=n=>toca(SONS[n])
// Pontos de 0 a 100, iguais no dia e no grupo
function pontos(g,p){
  if(MOD[g])return Math.max(0,Math.min(100,Math.round(MOD[g].pontos(p))))
  if(!venceu(g,p))return 0
  const n=p.p.length;return Math.max(20,Math.min(100,Math.round(g==='sentido'?112-n*2-(p.dicas||0)*10:g==='craque'?100-(n-1)*(70/(maxDe(g,p)-1)):g==='dupla'?100-Math.max(0,n-2)*14:[100,95,82,68,52,36][n-1]||30)))
}
const vibra=x=>{try{navigator.vibrate?.(x)}catch{}}
function partida(g){
  const h=hoje()
  if(typeof SALA!=='undefined'&&SALA.j&&SALA.jogo===g)return SALA.j
  conteudoAte(pacN())
  if(FIG[g])for(const L of[S.dia,S.livre])if(L[g]&&!FIG[g].img(L[g].alvo))delete L[g]
  if(DIARIOS.includes(g)){
    if(S.dia[g]?.dia!==h)S.dia[g]=saiu(g,cria(g,h))
    return S.dia[g]
  }
  if(g==='desafio')return S.livre.desafio
  if(!S.livre[g]||fim(g,S.livre[g]))S.livre[g]=saiu(g,cria(g))
  return S.livre[g]
}

/* Navegação */
const PAGS={grupo:'Grupo',ranking:'Ranking',perfil:'Perfil'}
let pag=''
function rota(){
  MOD[tela]?.sai?.()
  if(typeof entrei!=='undefined'&&location.hash!=='#grupo')entrei=false
  const antes=tela,g=location.hash.slice(1);tela=JOGOS[g]&&(g!=='desafio'||S.livre.desafio)?g:'';pag=tela?'':PAGS[g]?g:'casa'
  document.querySelectorAll('dialog[open]').forEach(d=>d.id!=='dImg'&&d.close());$('fala').textContent='';trava=ruim=false;zera()
  const L=LETRAS.includes(tela);document.body.className=tela?'emjogo j-'+tela:'lob pg-'+pag;delete document.body.dataset.et;document.body.style.setProperty('--ac',JOGOS[ABAS.includes(tela)||tela==='desafio'?'palavra':tela]?.cor||'')
  $('casa').hidden=pag!=='casa';$('grupo').hidden=pag!=='grupo';$('perfil').hidden=pag!=='perfil';$('ranking').hidden=pag!=='ranking';if(typeof MUS!=='undefined')MUS.ve();$('nav').hidden=!!tela;document.querySelectorAll('#nav a').forEach(a=>a.getAttribute('href').slice(1)===(pag==='casa'?'':pag)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('pal').hidden=$('tec').hidden=!L;$('adv').hidden=!tela||L
  $('bVolta').hidden=!tela;$('bStats').hidden=!DIARIOS.includes(tela);$('bAjuda').hidden=!tela;$('bAmg').hidden=!tela||!!SALA.j||!JOGOS_G().includes(tela);if(pag==='casa'&&typeof pintaCdC==='function')pintaCdC();$('bLuz').hidden=$('bSom').hidden=pag!=='casa'
  $('tit').textContent=tela?JOGOS[tela].nome:PAGS[pag]||APP
  const ab=ABAS.includes(tela);$('abas').hidden=!ab;if(ab){S.aba=tela;$('abas').innerHTML=ABAS.map(a=>`<button data-a="${a}" aria-pressed="${a===tela}">${JOGOS[a].aba}</button>`).join('')}
  $('adv').className='rola g-'+tela+(tela==='craque'?' craque':'')
  const vis=$(!tela?pag:L?'pal':'adv');if(vis!==ultima){ultima?.classList.remove('entra');if(ultima&&!voo&&!(antes&&pag==='casa'&&!parado()))vis.classList.add('entra');ultima=vis}vis.scrollTop=antes&&pag==='casa'?rolC:0
  if(!tela&&pag==='casa'){casa();if(antes)voltaCartao(antes);return}
  if(!tela)return pag==='perfil'?perfil():pag==='ranking'?abreRanking():grupo()
  if(tela==='sentido'&&!window.SENTIDO){$('adv').innerHTML='<p>Carregando palavras…</p>'
    const s=document.createElement('script');s.src='sentido.js';s.onload=()=>{prepara();if(tela==='sentido')rota()};s.onerror=()=>{s.remove();$('adv').innerHTML='<p>Não carregou. Volte e tente de novo.</p>'};document.body.append(s);return}
  if(FIG[tela]&&!FIG[tela].tem().length){j=null;$('bStats').hidden=true;$('adv').innerHTML='<div class="vaz"><p><b>Faltam os escudos dos clubes.</b></p><p>Adicione imagens para jogar. O nome do arquivo diz quem é, como <b>santos.png</b>.</p><button class="bt" id="bAdd">Adicionar imagens</button></div>';$('bAdd').onclick=abreImg;return}
  j=partida(tela);salva();L?desenha():monta()
  if(j.dia!=null&&!j.sala&&fim(tela,j)){const eu=j;setTimeout(()=>{if(j===eu&&tela&&!document.querySelector('dialog[open]'))mostraFim()},380)}
  // Na primeira vez em cada jogo, explica como funciona
  if(!S.viu[tela]){S.viu[tela]=1;salva();if(tela==='dupla')fala('Cada palpite vale para as duas palavras',3500);else if(tela==='infinito')fala('Acertou, vem outra na hora',3500)
    else if(tela!=='desafio'&&!j.p.length&&!S.st[tela])setTimeout(()=>{if(tela&&!document.querySelector('dialog[open]'))$('bAjuda').click()},700)}
}
const vai=g=>{veio=true;som('abre');location.hash=g}
// O cartão gira, cresce e vira a tela do jogo; na volta, a tela encolhe até o cartão
let voo=null
const parado=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||!document.body.animate
function capa(b){const d=document.createElement('div'),f=getComputedStyle(b);d.className='voo';d.setAttribute('aria-hidden','true');d.style.cssText=`--f:${f.backgroundColor};--t:${f.color}`
  d.innerHTML=`<div class="gi"><div class="fr">${b.querySelector('.ar').outerHTML}<b>${b.querySelector('b').textContent}</b></div><div class="vs">${b.querySelector('.ar').outerHTML}<b>${b.querySelector('b').textContent}</b></div></div>`;return d}
const caixa=r=>({left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'22px'}),cheia=()=>({left:0,top:0,width:innerWidth+'px',height:innerHeight+'px',borderRadius:0})
/* A tela do jogo nasce dentro do cartão e cresce com ele. Na volta, encolhe até o cartão.
   Onde o aparelho não tem esse recurso, fica a virada antiga */
const cresceOk=()=>!!document.startViewTransition&&!parado()
let rolC=0,volt0=false
function cresce(b,muda,volta){
  const D=document.documentElement,W=innerWidth,H=innerHeight,cor=getComputedStyle(b||document.body);voo=D;D.classList.add(volta?'volt':'cresce');if(b){b.style.viewTransitionName='cartao';D.style.setProperty('--vc',cor.backgroundColor)}
  let alvo=b,erro=null;const usadas=[];const v=document.startViewTransition(()=>{try{alvo=muda()||b}catch(e){erro=e}});let r=b&&b.getBoundingClientRect()
  const lim=()=>{usadas.forEach(a=>a.cancel());D.classList.remove('volt','cresce');if(alvo)alvo.style.viewTransitionName='';if(b)b.style.viewTransitionName='';if(voo===D)voo=null;if(erro)throw erro}
  v.ready.then(()=>{if(volta){if(!alvo)return;r=alvo.getBoundingClientRect()}
    const o={duration:volta?400:480,easing:'cubic-bezier(.3,.05,.1,1)',fill:'both'},Q=[...Array(21)].map((_,i)=>{const t=i/20,m=(a,z)=>a+(z-a)*t,w=m(r.width,W),h=m(r.height,H),k=w/W;return{transform:`translate(${m(r.left,0)}px,${m(r.top,0)}px) scale(${k})`,clipPath:`inset(0 0 ${Math.max(0,H-h/k)}px 0 round ${m(22,0)/k}px)`}}),an=(q,p)=>usadas.push(D.animate(volta?p.reverse():p,{...o,pseudoElement:`::view-transition-${q}`}))
    an(volta?'old(root)':'new(root)',Q)
    an(volta?'new(root)':'old(root)',[{transform:'none',opacity:1},{transform:'scale(.93)',opacity:.35}])
    an('group(cartao)',[{transform:`translate(${r.left}px,${r.top}px)`,width:r.width+'px',height:r.height+'px',borderRadius:'22px'},{transform:'none',width:W+'px',height:H+'px',borderRadius:'0px'}])
    usadas.push(D.animate(volta?[{opacity:0},{opacity:0,offset:.35},{opacity:1,offset:.8},{opacity:1}]:[{opacity:1},{opacity:1,offset:.12},{opacity:0,offset:.55},{opacity:0}],{duration:o.duration,easing:'linear',fill:'both',pseudoElement:'::view-transition-group(cartao)'}))
  }).catch(()=>{});v.finished.then(lim,lim)
}
// Entre a tela inicial e um jogo, a troca é animada; nas outras, direta
function navega(){
  const g=location.hash.slice(1),sai=tela;if(!sai||JOGOS[g]||PAGS[g]||voo||!cresceOk())return rota()
  cresce(null,()=>{voo=document.documentElement;volt0=true;try{rota()}finally{volt0=false}const b=document.querySelector(`#lista [data-g="${ABAS.includes(sai)?'palavra':sai}"]`);if(!b)return
    let r=b.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-70){b.scrollIntoView({block:'center'})}
    document.documentElement.style.setProperty('--vc',getComputedStyle(b).backgroundColor);b.style.viewTransitionName='cartao';return b},1)
}
function giraCartao(b,g){
  if(voo)return;if(parado())return vai(g)
  if(cresceOk()){som('abre');vibra(12);rolC=$('casa').scrollTop;return cresce(b,()=>{veio=true;if(location.hash!==`#${g}`)history.pushState(null,'','#'+g);rota()})}
  const d=capa(b),r=b.getBoundingClientRect(),o={duration:520,easing:'cubic-bezier(.45,.05,.2,1)',fill:'both'};voo=d;document.body.append(d);b.style.visibility='hidden';som('abre');vibra(12)
  d.firstChild.animate([{transform:'rotateY(0)'},{transform:'rotateY(180deg)'}],o)
  const fimV=()=>{if(voo!==d)return;veio=true;d.dataset.ok=1;location.hash===`#${g}`?rota():location.hash=g
    setTimeout(()=>{b.style.visibility='';d.animate([{opacity:1},{opacity:0}],{duration:240,fill:'both'});setTimeout(()=>{d.remove();if(voo===d)voo=null},250)},110)}
  d.animate([caixa(r),cheia()],o);setTimeout(fimV,530)
}
function voltaCartao(g){
  const b=document.querySelector(`#lista [data-g="${ABAS.includes(g)?'palavra':g}"]`);if(!b||voo||parado())return
  const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return
  const d=capa(b);d.classList.add('ja');voo=d;document.body.append(d);b.style.visibility='hidden'
  d.animate([cheia(),caixa(r)],{duration:380,easing:'cubic-bezier(.3,.7,.2,1)',fill:'both'});setTimeout(()=>{b.style.visibility='';d.remove();voo=null},385)
}
$('bVolta').onclick=()=>{if(veio)history.back();else if(SALA.j&&tela){location.hash='grupo'}else{history.replaceState(null,'',location.pathname+location.search);navega()}}
addEventListener('hashchange',navega)
$('abas').onclick=e=>{const a=e.target.dataset.a;if(a&&a!==tela){history.replaceState(history.state,'','#'+a);rota()}}
const jogaveis=()=>DIARIOS.filter(g=>!JOGOS[g].figura||FIG.escudo.tem().length)
// O que conta no placar do dia: um por cartão. A Dupla é um modo dentro do Cinco letras
const metas=()=>jogaveis().filter(g=>g!=='dupla')
const feitoHoje=g=>{const p=S.dia[g];return p?.dia===hoje()&&fim(g,p)?p:null}
function casa(){
  const status=g=>{if(MINIS.includes(g)){if(MOD[g].rotulo)return MOD[g].rotulo();const r=S.recM?.[g];return r?`Recorde: ${r}${g==='embaixa'?' toques':' pontos'}`:''}
        const p=S.dia[g];return p?.dia!==hoje()||!p.p.length&&!p.desistiu&&!p.ini?'':!feitoHoje(g)?'Em andamento':`${pontos(g,p)} pontos hoje`}
  const D=metas(),nf=D.filter(feitoHoje).length,seq=S.dias.ult!==null&&S.dias.ult>=hoje()-1?S.dias.seq:0
  let d=0;const cartao=g=>{const t=status(g),ok=feitoHoje(g);return `<button class="jg ${JOGOS[g].largo?'larg':''}" data-g="${g}" style="--d:${d++};--f:${JOGOS[g].cor};--t:${JOGOS[g].txt}"><span class="ar">${JOGOS[g].arte}</span><b>${JOGOS[g].nome}</b><span>${t||JOGOS[g].sub}</span>${ok?'<svg class="ok" viewBox="0 0 28 28" aria-label="Feito hoje"><circle cx="14" cy="14" r="14" fill="#fff"/><path d="M8 14.500l4 4 8-9" fill="none" stroke="#157a4c" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button>`}
  const hj=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})
  $('hoje').innerHTML=`${pintaH(nf,D.length)}<p><span>${hj[0].toUpperCase()+hj.slice(1)}</span>${seq?`<b class="fg"><svg viewBox="0 0 16 20" aria-hidden="true"><path fill="#f0652f" d="M8 0c1 4 7 6 7 12a7 7 0 0 1-14 1c0-3 2-4 2.500-7C5 7 6 8 6 9c2-2 2.500-5 2-9z"/><path fill="#f0b429" d="M8 10c.5 2 3 3 3 5.500a3 3 0 0 1-6 0C5 13.500 7.500 12.500 8 10z"/></svg>${seq} ${seq===1?'dia':'dias seguidos'}</b>`:''}</p><div class="pg" role="img" aria-label="${nf} de ${D.length} feitos hoje">${D.map((g,i)=>`<i class="${feitoHoje(g)?'on':''}" style="--i:${i}"></i>`).join('')}</div><small>${nf===D.length?'Amanhã tem jogos novos!':nf?`${nf} de ${D.length} desafios feitos hoje`:`${D.length} desafios novos esperando você`}</small>`;ligaH()
  const vis=L=>L.filter(g=>!JOGOS[g].figura||FIG.escudo.tem().length||DEV),ic={Palavras:'<path d="M3 5.500A2.500 2.500 0 0 1 5.500 3h4A2.500 2.500 0 0 1 12 5.500v4A2.500 2.500 0 0 1 9.500 12h-4A2.500 2.500 0 0 1 3 9.500zM14 5.500A2.500 2.500 0 0 1 16.500 3h2A2.500 2.500 0 0 1 21 5.500v4a2.500 2.500 0 0 1-2.500 2.500h-2A2.500 2.500 0 0 1 14 9.500zM3 16.500A2.500 2.500 0 0 1 5.500 14h13a2.500 2.500 0 0 1 2.500 2.500v2a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 18.500z"/>',Futebol:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 5.200L7.600 10.400l1.700 5.200h5.400l1.700-5.200z"/>','Mini games':'<path fill-rule="evenodd" d="M7.500 6h9A5.500 5.500 0 0 1 22 11.500l.6 5a3 3 0 0 1-5.300 2.200L15.500 16.500h-7l-1.800 2.200a3 3 0 0 1-5.300-2.200l.6-5A5.500 5.500 0 0 1 7.500 6zM7 9v1.750H5.250v1.750H7v1.750h1.750V12.500h1.750v-1.750H8.750V9zM16.500 9a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800zM18.300 12a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800z"/>'}
  const at=SECOES.some(x=>x[0]===S.sec)?S.sec:'Palavras'
  $('secs').innerHTML=SECOES.map(([t,L])=>{const V=vis(L),n=V.filter(feitoHoje).length;return `<button data-s="${t}" aria-pressed="${t===at}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[t]}</svg><span>${t}<small>${t==='Mini games'?'Solo e turma':n===V.length?'Tudo feito':`${n} de ${V.length}`}</small></span></button>`}).join('')
  $('lista').classList.toggle('pront',volt0);$('lista').innerHTML=(at==='Mini games'?[['Para jogar sozinho',g=>JOGOS[g].solo],['Com a turma',g=>!JOGOS[g].solo]]:[['',()=>1]]).map(([t,f])=>`${t?`<h3 class="grT">${t}</h3>`:''}<div class="gr">${vis(SECOES.find(x=>x[0]===at)[1]).filter(f).map(cartao).join('')}</div>`).join('');$('bDes').hidden=at!=='Palavras'
}
const BASE=Date.UTC(2026,11,25),ABV=g=>g==='dupla'?'Dupla':JOGOS[g].nome,corDe=g=>g==='dupla'?'#2456c7':JOGOS[g].cor
// Virou o dia com o app aberto: atualiza sozinho
let diaTela=hoje();const confereDia=()=>{if(document.hidden||hoje()===diaTela)return;diaTela=hoje();const livre=j&&j.dia==null&&tela;if(!livre&&!SALA.j)rota()}
document.addEventListener('visibilitychange',confereDia);setInterval(confereDia,2e4)
const trocaSec=n=>{const I=x=>SECOES.findIndex(y=>y[0]===(x||'Palavras')),dir=I(n)-I(S.sec);if(!n||!dir)return;S.sec=n;salva();som('tec');vibra(8);casa();const l=$('lista');l.classList.remove('dir','esq');l.offsetWidth;l.classList.add(dir>0?'dir':'esq')}
$('secs').onclick=e=>trocaSec(e.target.closest('[data-s]')?.dataset.s)
// Deslizar o dedo para o lado também troca
{let x,y;const c=$('casa');c.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});c.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.8)trocaSec(SECOES[Math.max(0,SECOES.findIndex(y=>y[0]===(S.sec||'Palavras')))+(dx<0?1:-1)]?.[0])},{passive:true})}
$('lista').onclick=e=>{const g=e.target.closest('[data-g]')?.dataset.g;if(g)giraCartao(e.target.closest('[data-g]'),g==='palavra'?(S.aba==='infinito'||S.dia[S.aba]?.dia===hoje()?S.aba:'palavra'):g)}

/* Imagens: as da pasta imagens/ e as adicionadas neste aparelho para teste */
const DEV=!window.Capacitor?.isNativePlatform?.()
const slug=s=>limpa(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const NOMES=[...CRAQUES.map(c=>c.nome),...OUTROS]
const TIMES=[...new Set([...CRAQUES.flatMap(c=>c.clubes),...EXTRAS])],SLT=TIMES.map(slug),IMG=new Map()
function quem(arq){const f=slug(arq.replace(/\.[^.]+$/,'')),g=f.replace(/-\d+$/,'');return SLT.includes(f)?f:SLT.includes(g)?g:null}
for(const a of IMAGENS){const q=quem(a);if(q)IMG.set(q,{url:'imagens/'+encodeURIComponent(a)})}
// Jogos de imagem borrada. No escudo entram todos os clubes com imagem
const VEZES=TIMES.map(t=>CRAQUES.filter(c=>c.clubes.includes(t)).length)
const FIG={escudo:{img:i=>IMG.get(SLT[i])?.url,tem:()=>SLT.map((_,i)=>i).filter(i=>FIG.escudo.img(i)),lista:TIMES,quem:'De que time é este escudo?',campo:'Nome do time'}}
const banco=(modo,f)=>new Promise((ok,no)=>{const a=indexedDB.open('tabelinha',1);a.onupgradeneeded=()=>a.result.createObjectStore('img');a.onerror=()=>no(a.error)
  a.onsuccess=()=>{const t=a.result.transaction('img',modo),q=f(t.objectStore('img'));t.oncomplete=()=>{a.result.close();ok(q.result)};t.onerror=()=>no(t.error)}})
async function carregaImg(){try{const ks=await banco('readonly',s=>s.getAllKeys()),vs=await banco('readonly',s=>s.getAll());ks.forEach((k,i)=>IMG.set(k,{url:URL.createObjectURL(vs[i]),meu:true}))}catch{}}
async function reduz(f){const b=await createImageBitmap(f),e=Math.min(1,640/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,b.width*e);c.height=Math.max(1,b.height*e);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/webp',.86))}
async function recebe(L){
  let ok=0;const ruins=[];$('aImg').textContent='Adicionando…'
  for(const f of L){const q=quem(f.name);if(!q){ruins.push(f.name);continue}
    try{const b=await reduz(f);IMG.set(q,{url:URL.createObjectURL(b),meu:true});ok++;await banco('readwrite',s=>s.put(b,q)).catch(()=>{})}catch{ruins.push(f.name)}}
  $('aImg').textContent=(ok?`${ok} ${ok===1?'imagem adicionada':'imagens adicionadas'}. `:'')+(ruins.length?`Não reconheci: ${ruins.join(', ')}. Use o nome do clube no arquivo.`:'');pintaImg()
}
function pintaImg(){
  const L=[...IMG.keys()]
  $('nImg').textContent=`${L.length} de ${TIMES.length} escudos.`
  $('minis').innerHTML=L.map(k=>{const n=TIMES[SLT.indexOf(k)];return `<div><img src="${IMG.get(k).url}" alt=""><span>${n}</span>${IMG.get(k).meu?`<button data-r="${k}" aria-label="Remover ${n}">×</button>`:''}</div>`}).join('')
}
function abreImg(){$('aImg').textContent='';pintaImg();$('dImg').showModal()}
$('bImg').hidden=!DEV;$('bImg').onclick=abreImg
$('fImg').onchange=async e=>{const L=[...e.target.files];await recebe(L);e.target.value=''}
$('minis').onclick=e=>{const k=e.target.dataset.r;if(k){IMG.delete(k);banco('readwrite',s=>s.delete(k)).catch(()=>{});pintaImg()}}
$('dImg').addEventListener('close',()=>{if(!tela||FIG[tela]||tela==='craque')rota()})
function escudo(t){
  const u=IMG.get(slug(t))?.url;if(u)return `<img src="${u}" alt="">`
  const c=CORES[t]||'DW',P='M6 6h44v24c0 14-10 20-22 24C16 50 6 44 6 30z'
  return `<svg viewBox="0 0 56 58" aria-hidden="true"><path d="${P}" fill="${COR[c[0]]}"/><path d="M28 6h22v24c0 14-10 20-22 24z" fill="${COR[c[1]]}"/><path d="${P}" fill="none" stroke="#8d8a96" stroke-width="2"/></svg>`
}

/* Jogos de letras */
const zera=()=>{cur=['','','','',''];pos=0}
function cores(p,alvo){
  const r=Array(5).fill('n'),sobra=[]
  for(let i=0;i<5;i++)p[i]===alvo[i]?r[i]='o':sobra.push(alvo[i])
  for(let i=0;i<5;i++)if(r[i]!=='o'){const k=sobra.indexOf(p[i]);if(k>=0){r[i]='q';sobra.splice(k,1)}}
  return r
}
const NOMEC={o:'certa',q:'em outro lugar',n:'não tem'}
function desenha(ef){
  const M=JOGOS[tela].max,f=fim(tela,j)
  $('pal').className=j.alvos.length>1?'dois':''
  if(tela==='infinito')$('tit').textContent=`Sequência: ${j.n}`
  $('pal').innerHTML=j.alvos.map(a=>{
    const ate=achou(j,a)?j.p.indexOf(a)+1:j.p.length
    return '<div class="mesa">'+Array.from({length:M},(_,l)=>{
      const p=l<ate&&j.p[l],at=!p&&l===j.p.length&&!f&&ate===j.p.length&&!achou(j,a),c=p&&cores(p,a),t=p?DIC.get(p)||p:at?cur:''
      return `<div class="fio ${p?'':at?'at':'fut'} ${ef&&l===j.p.length-1&&p?ef:''}">`+[0,1,2,3,4].map(i=>at?
        `<button class="f ${i===pos?'cur':''}" data-i="${i}" tabindex="-1" aria-label="Letra ${i+1}: ${t[i]||'vazia'}">${t[i]}</button>`:
        `<span class="f ${c?c[i]:''}" style="--i:${i}"${p?` role="img" aria-label="${t[i]}, ${NOMEC[c[i]]}"`:''}>${t[i]||''}</span>`).join('')+'</div>'}).join('')+'</div>'}).join('')
  const eu=j,pinT=()=>{if(j!==eu)return
  $('tec').classList.toggle('fim',fim(tela,j)&&!(tela==='infinito'&&venceu(tela,j)))
  const peso={n:1,q:2,o:3},ks=j.alvos.map(a=>{const k={};for(const p of j.p){cores(p,a).forEach((c,i)=>{if(peso[c]>(peso[k[p[i]]]||0))k[p[i]]=c});if(p===a)break}return k})
  const V={o:'var(--ok)',q:'var(--quase)',n:'var(--sup)'}
  document.querySelectorAll('#tec [data-k]').forEach(b=>{const x=b.dataset.k;if(x.length>1)return
    const c=ks.map(k=>k[x]);b.style.background='';b.className=c.length<2||c[0]===c[1]?c[0]||'':''
    if(c.length>1&&c[0]!==c[1]){const v=c.map(y=>V[y]||'light-dark(#e4e2e9,#45424e)');b.style.background=`linear-gradient(90deg,${v[0]} 50%,${v[1]} 50%)`}})}
  ef==='vira'?setTimeout(pinT,1000):pinT()
}
function fala(t,ms=2000){clearTimeout(tFala);$('fala').textContent=t;tFala=setTimeout(()=>$('fala').textContent='',ms)}
function erra(t){fala(t);vibra(60);som('erro');document.querySelectorAll('.at').forEach(f=>{f.classList.remove('erro');f.offsetWidth;f.classList.add('erro')})}
const virou=()=>{if(j.dia!=null&&j.dia!==hoje()&&!fim(tela,j)){rota();fala('Virou o dia: partida nova!');return true}}
// Completou as cinco letras, confere sozinho. Se a palavra não vale, a próxima letra já começa outra
let ruim=false
function tecla(k){
  if(trava||!LETRAS.includes(tela)||virou())return
  if(fim(tela,j)){if(k==='enter')mostraFim();return}
  if(k==='enter')return envia()
  const recomeca=ruim;ruim=false
  if(k==='apaga'){som('tira');if(cur[pos])cur[pos]='';else if(pos>0)cur[--pos]=''}
  else if(k==='esq')pos=Math.max(0,pos-1)
  else if(k==='dir')pos=Math.min(4,pos+1)
  else{if(recomeca)zera();const era=pos;vibra(8);som('tec');cur[pos]=k;pos=[1,2,3,4].map(d=>pos+d).find(i=>i<5&&!cur[i])??Math.min(4,pos+1);desenha();document.querySelectorAll(`.at [data-i="${era}"]`).forEach(b=>b.classList.add('cheia'))
    if(cur.every(Boolean)){const eu=j;trava=true;setTimeout(()=>{if(j!==eu)return;trava=false;envia()},170)}return}
  desenha()
}
function envia(){
  const p=cur.join('')
  if(p.length<5)return erra('Faltam letras')
  if(!DIC.has(p)){ruim=true;return erra('Essa palavra não vale')}
  if(j.p.includes(p)){ruim=true;return erra('Você já tentou essa')}
  j.p.push(p);zera();const eu=j,f=fim(tela,j),g=venceu(tela,j)
  if(tela==='infinito'&&g)S.rec=Math.max(S.rec,j.n+1),medalhas()
  if(f)conta();salva();trava=true;desenha('vira');toca(cores(p,j.alvos.find(a=>!achou(j,a))||j.alvos.at(-1)).map((c,i)=>[{n:300,q:440,o:587}[c]+i*8,.12+i*.16,.07]))
  setTimeout(()=>{if(j!==eu)return;trava=false;if(!f)return
    if(g)desenha('venc')
    if(tela==='infinito'&&g){trava=true;festa();return setTimeout(()=>{if(j!==eu)return;trava=false;segue();desenha();const m=$('pal');m.classList.remove('troca');m.offsetWidth;m.classList.add('troca')},1300)}
    termina(eu,g?1400:300)},1150)
}
const segue=()=>{const n=j.n+1;ganhaXp(20,'infinito');S.livre.infinito=j=saiu('infinito',cria('infinito'));j.n=n;salva()}
function festa(soConfete){
  vibra([30,60,30,60,80]);som('vence');if(!soConfete){const c=document.createElement('div');c.className='carimbo';c.setAttribute('role','status');c.innerHTML='<b>Cravou!</b>';c.onanimationend=e=>{if(e.target===c)c.remove()};document.body.append(c);setTimeout(()=>c.remove(),1700)}
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  for(let i=0;i<70;i++){const e=document.createElement('i'),a=Math.random()*Math.PI*2,d=90+Math.random()*230;e.className='conf'
    e.style.cssText=`background:${['#1c9a62','#f0b429','#2456c7','#d8423a'][i%4]};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d+170}px;--g:${Math.random()*900-450}deg;--q:${1+Math.random()*.8}s`;e.onanimationend=()=>e.remove();document.body.append(e)}
}
const termina=(eu,ms)=>{if(eu.sala)return SALA.terminou(eu);if(venceu(tela,eu)){festa();ms=Math.max(ms,1500)}else som('perde');setTimeout(()=>{if(j===eu&&tela)mostraFim()},ms)}
// Histórico: por dia e jogo, em quantos palpites, se acertou e qual era a resposta
const guarda=(g,p)=>{(S.hist[p.dia]??={})[g]={n:p.p.length,ok:venceu(g,p),r:resp(g,p),pt:pontos(g,p)}}
function conta(){
  if(j.sala)return
  if(tela!=='infinito'&&tela!=='impostor')ganhaXp(pontos(tela,j),tela)
  medalhas()
  if(j.dia==null)return
  const t=st(tela),dd=S.dias
  guarda(tela,j)
  if(dd.ult!==j.dia){dd.seq=dd.ult===j.dia-1?dd.seq+1:1;dd.ult=j.dia}
  if(venceu(tela,j)){const i=JOGOS[tela].max?Math.min(j.p.length,JOGOS[tela].max)-1:0;t.v[i]=(t.v[i]||0)+1;t.seq=t.ult===j.dia-1?t.seq+1:1;t.max=Math.max(t.max,t.seq);t.ult=j.dia}else{t.perdas++;t.seq=0}
  medalhas();publica(tela,j)
}

/* Jogos de busca: craque, rosto, sentido */
const nomes=()=>FIG[tela]?.lista||NOMES
function monta(){
  if(MOD[tela])return MOD[tela].monta(j)
  const s=tela==='sentido'
  $('adv').innerHTML=`<div id="pista"></div><div id="ctl"><div class="busca"><input id="iB" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="${s?'send':'done'}" aria-label="Seu palpite" placeholder="${s?'Digite uma palavra':FIG[tela]?.campo||'Nome do jogador'}"><div class="sug" id="sug" hidden></div></div></div><div id="ac" class="acoes"></div><div id="res"></div>`
  $('iB').oninput=()=>{if(!s)sugere()}
  $('iB').onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(opc.length){e.preventDefault();foco=mod(foco+(e.key==='ArrowDown'?1:-1),opc.length);pintaSug()}}
    else if(e.key==='Enter'){e.preventDefault();if(s)return chutaSentido($('iB').value);const v=limpa($('iB').value);if(!v)return;const x=opc[Math.max(0,foco)];x!=null?chuta(x):fala('Escolha um nome da lista')}
    else if(e.key==='Escape'){opc=[];pintaSug()}}
  $('sug').onclick=e=>{const b=e.target.closest('[data-x]');if(b)chuta(opc[+b.dataset.x])}
  if(s)calcula();pinta();if(matchMedia('(hover:hover)').matches)$('iB').focus()
}
function sugere(){const v=limpa($('iB').value),ord=n=>limpa(n).startsWith(v)?0:limpa(n).includes(' '+v)?1:2
  opc=v?nomes().filter(n=>limpa(n).includes(v)&&!j.p.map(i=>nomes()[i]).includes(n)).sort((a,b)=>ord(a)-ord(b)).slice(0,5):[];foco=-1;pintaSug()}
function pintaSug(){$('sug').hidden=!opc.length;$('sug').innerHTML=opc.map((n,i)=>`<button data-x="${i}" class="${i===foco?'on':''}" tabindex="-1">${n}</button>`).join('')}
function chuta(n){
  if(virou()||fim(tela,j))return
  j.p.push(n===null?-1:nomes().indexOf(n));opc=[];$('iB').value='';pintaSug()
  const f=fim(tela,j),g=venceu(tela,j);if(f)conta();salva();pinta()
  if(f)termina(j,g?900:700);else if(n!==null){fala(tela==='craque'?'Não é. Abriu mais uma pista.':'Não é. Ficou mais nítido.');vibra(60);som('erro');const q=document.querySelector('.busca');q.classList.remove('erro');q.offsetWidth;q.classList.add('erro')}else{vibra(15);som('pista')}
}
function pinta(){
  const f=fim(tela,j),n=j.p.length;$('ctl').hidden=f
  if(tela==='sentido')return pintaSentido(f)
  const resta=maxDe(tela,j)-n
  if(tela==='craque'){
    const c=CRAQUES[j.alvo],N=c.clubes.length,ve=k=>f?N:Math.min(N,k+1),v=ve(n),a=n?ve(n-1):0
    $('pista').innerHTML=`<div class="linha"><span>Clubes, do primeiro ao último</span><b>${f?'':resta+(resta>1?' chances':' chance')}</b></div><ol class="clubes">${c.clubes.map((x,i)=>i<v?`<li class="${!f&&n&&i>=a?'nov':''}">${escudo(x)}<span>${x}</span></li>`:`<li class="esc"><svg viewBox="0 0 56 58" aria-hidden="true"><path d="M6 6h44v24c0 14-10 20-22 24C16 50 6 44 6 30z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5"/><text x="28" y="38" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor">?</text></svg><span>Clube ${i+1}</span></li>`).join('')}</ol>
    <div class="fatos">${[['Posição',c.pos],['Tamanho',c.nome.replace(/[^\p{L}]/gu,'').length+' letras'],['Iniciais',c.nome.split(' ').map(x=>x[0]).join('. ')+'.']].map(([a,b],i)=>`<div class="${!f&&n===N+i?'nov':''}"><small>${a}</small>${f||n>=N+i?b:'?'}</div>`).join('')}</div>`
  }else{
    const b=f?0:[12,9,6.5,4.5,3,1.6][n],est=`filter:${b?`blur(${b}cqw)`:'none'};transform:${b?'scale(1.12)':'none'}`
    if(!$('pista').firstChild){$('pista').innerHTML=`<div class="linha"><span>${FIG[tela].quem}</span><b id="rs"></b></div><div class="band ${tela}"><img style="${est}" alt="Escudo borrado"></div>`
      const v=$('pista').querySelector('img');v.onload=()=>v.classList.add('pronta');v.src=FIG[tela].img(j.alvo)}
    $('rs').innerHTML=f?'':Array.from({length:JOGOS[tela].max},(_,i)=>`<i class="pp ${i<resta?'on':''}"></i>`).join('')+`<span class="so">${resta} chances</span>`
    const v=$('pista').querySelector('img');v.style.cssText=est;if(f)v.alt=nomes()[j.alvo];v.parentNode.classList.toggle('fim',f)
  }
  $('ac').innerHTML=f?'<button class="bt" id="bRes">Ver resultado</button>':`<button class="bt s ${resta>1?'i-olho':'i-band fuga'}" id="bPula">${tela==='craque'?(n+1<CRAQUES[j.alvo].clubes.length?'Ver próximo clube':resta>1?'Ver outra pista':'Desistir'):resta>1?'Deixar mais nítido':'Desistir'}</button>`
  if(f)$('bRes').onclick=mostraFim;else $('bPula').onclick=()=>chuta(null)
  $('res').innerHTML='<div class="er">'+j.p.filter(i=>i>=0&&i!==j.alvo).map(i=>`<span>${nomes()[i]}</span>`).join('')+'</div>'
}
/* Sentido: posição de cada palavra na fila de proximidade da secreta */
let IDX,VET,NOR
function prepara(){
  const b=atob(SENTIDO.vetores);VET=new Int8Array(b.length);for(let i=0;i<b.length;i++)VET[i]=b.charCodeAt(i)
  const P=SENTIDO.palavras;IDX=new Map();SENTIDO.formas.split(' ').forEach(x=>{const[a,i]=x.split(':');IDX.set(a,+i)})
  for(let i=P.length;i--;)IDX.set(limpa(P[i]),i)
  NOR=P.map((_,i)=>{let s=0;for(let k=i*128;k<i*128+128;k++)s+=VET[k]*VET[k];return Math.sqrt(s)})
}
function calcula(){
  if(rankDe===j.alvo)return
  const a=SENTIDO.palavras.indexOf(j.alvo),n=NOR.length,s=new Float32Array(n)
  for(let i=0;i<n;i++){let d=0;for(let k=0;k<128;k++)d+=VET[a*128+k]*VET[i*128+k];s[i]=d/NOR[i]}
  s[a]=1e9;const o=Array.from(s.keys()).sort((x,y)=>s[y]-s[x]);rank=new Uint16Array(n);o.forEach((i,k)=>rank[i]=k+1);rankDe=j.alvo;rank.ordem=o
}
const pr=w=>rank[SENTIDO.palavras.indexOf(w)]
function chutaSentido(v,dica){
  if(virou()||fim('sentido',j))return
  const t=limpa(v);if(!t)return
  const i=dica??IDX.get(t);if(i==null)return fala('Não conheço essa palavra')
  const w=SENTIDO.palavras[i];$('iB').value=''
  if(j.p.includes(w))return fala(`Você já tentou ${w}`)
  j.p.push(w);const f=fim(tela,j);if(f)conta();salva();pinta();if(f)return termina(j,900)
  const d=pr(w);toca([[d<=300?784:d<=1500?523:262,0,.12]]);vibra(d<=300?[20,40,20]:15);fala(d<=300?'Tá quente!':d<=1500?'Tá morno':'Tá frio',1300)
}
function pintaSentido(f){
  const n=j.p.length,u=j.p.at(-1),L=[...j.p].sort((a,b)=>pr(a)-pr(b))
  $('pista').innerHTML=`<div class="linha"><span>${n?'1 é a palavra secreta':'Chute qualquer palavra. O número mostra a distância até a secreta.'}</span><b>${n} ${n===1?'palpite':'palpites'}</b></div>`
  const lin=(w,c)=>{const r=pr(w),k=r<=300?'light-dark(#8fd8b5,#1c7a50)':r<=1500?'light-dark(#f7d78a,#8a6410)':'light-dark(#f0b3a8,#7c3a2e)';return `<div class="sn ${c}"><i style="--c:${k};width:${Math.max(3,100-Math.log(r)/Math.log(NOR.length)*100+3)}%"></i><span>${w}</span><span>${r}</span></div>`}
  $('res').innerHTML=(f&&!venceu(tela,j)?lin(j.alvo,'ult'):'')+(n>1&&!f?lin(u,'ult')+'<div style="height:10px"></div>':'')+L.map(w=>lin(w,n===1&&!f?'ult':'')).join('')
  $('ac').innerHTML=f?'<button class="bt" id="bRes">Ver resultado</button>':`<button class="bt" id="bEnv">Enviar</button><button class="bt s lampada" id="bDica">${LAMP}<span>Dica</span></button><button class="bt i-band fuga" id="bDes2">Desistir</button>`
  if(f)return $('bRes').onclick=mostraFim
  $('bEnv').onclick=()=>chutaSentido($('iB').value)
  $('bDica').onclick=()=>{const m=n?pr(L[0]):1000;let r=Math.max(2,Math.min(500,m>>1));while(r<NOR.length&&j.p.includes(SENTIDO.palavras[rank.ordem[r-1]]))r++;j.dicas=(j.dicas||0)+1;chutaSentido('dica',rank.ordem[r-1])}
  let certeza=false;$('bDes2').onclick=e=>{if(!certeza){certeza=true;e.target.textContent='Mostrar?';return}j.desistiu=true;conta();salva();pinta();termina(j,300)}
}

/* Resultado, estatísticas e ajuda */
const resp=(g=tela,p=j)=>MOD[g]?MOD[g].resp(p):g==='craque'||FIG[g]?(FIG[g]?.lista||NOMES)[p.alvo]:g==='sentido'?p.alvo:p.alvos.map(a=>DIC.get(a)||a).join(' e ')
function mostraFim(){
  const f=fim(tela,j),g=f&&venceu(tela,j),M=maxDe(tela,j),inf=tela==='infinito',t=st(tela),v=t.v.reduce((a,b)=>a+(b||0),0),n=v+t.perdas,r=resp()
  const mm=f&&MOD[tela]
  $('tFim').textContent=!f?'Estatísticas':mm?.titulo?mm.titulo(j):g?'Cravou!':inf?(j.n?'Mandou bem!':'Quase!'):'Quase!'
  $('dFim').classList.toggle('perdeu',f&&!g);$('dFim').classList.toggle('num',!f)
  $('fArt').innerHTML=!f?'':mm?(mm.arteFim?.(j)??''):j.alvos?j.alvos.map(a=>`<div class="pl">${[...(DIC.get(a)||a)].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join('')}</div>`).join(''):(FIG[tela]?`<img src="${FIG[tela].img(j.alvo)}" alt="">`:'')+'<strong></strong>';if(f&&!j.alvos&&!mm)$('fArt').querySelector('strong').textContent=r[0].toUpperCase()+r.slice(1)
  $('pFim').textContent=mm?mm.texto(j):!f?'Só a partida do dia conta aqui.':inf?`Fim da linha: ${j.n} ${j.n===1?'palavra seguida':'palavras seguidas'}. Seu recorde é ${S.rec}. A última era:`:g?(M?(tela==='craque'?`Você acertou vendo ${Math.min(j.p.length,CRAQUES[j.alvo].clubes.length)} de ${CRAQUES[j.alvo].clubes.length} clubes.`:`Você acertou em ${j.p.length} de ${M}.`):`Você acertou em ${j.p.length} ${j.p.length===1?'palpite':'palpites'}${j.dicas?`, com ${j.dicas} ${j.dicas===1?'dica':'dicas'}`:''}.`):'Não foi dessa vez. A resposta era:'
  const mostra=DIARIOS.includes(tela);$('nums').hidden=!mostra||!!mm;$('prox').hidden=!mostra;$('dist').hidden=!mostra||!M
  $('fPt').hidden=!f||inf||tela==='desafio';placarFim(f&&!$('fPt').hidden?pontos(tela,j):null,g)
  $('nums').innerHTML=[[n,'jogos'],[n?Math.round(v/n*100)+'%':'0%','vitórias'],[t.ult!==null&&t.ult>=hoje()-1?t.seq:0,'sequência'],[t.max,'recorde']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')
  if(M){const mx=Math.max(1,...t.v.map(x=>x||0));$('dist').innerHTML=Array.from({length:JOGOS[tela].max},(_,i,C=JOGOS[tela].max)=>`<div class="ba">${tela==='craque'&&i===C-1?C+'+':i+1}<i class="${g&&j.dia!=null&&i===Math.min(j.p.length,C)-1?'h':''}" style="width:${(t.v[i]||0)/mx*100}%">${t.v[i]||0}</i></div>`).join('')}
  $('bCopia').hidden=!f;const px=f&&mostra&&metas().find(x=>!feitoHoje(x))
  $('bProx').hidden=!px;if(px){$('bProx').textContent=JOGOS[px].nome;$('bProx').setAttribute('aria-label','Próximo jogo: '+JOGOS[px].nome);$('bProx').onclick=()=>{$('dFim').close();som('abre');history.replaceState(history.state,'','#'+px);rota()}}
  const ex=S.livre[tela],cont=mostra&&ex&&ex!==j&&!fim(tela,ex)
  $('bNova').classList.remove('s');$('bProx').classList.add('s');$('bNova').hidden=!f;$('bNova').textContent=inf?'Tentar de novo':tela==='desafio'?'Devolver o desafio':cont?'Continuar jogando':'Jogar mais'
  relogio();if(!$('dFim').open)$('dFim').showModal()
}
// Estrelas e pontos subindo de zero
let contaP=0
function placarFim(pt,g){
  cancelAnimationFrame(contaP);const e=$('fPt');if(pt===null){e.innerHTML='';return}
  const n=!g?0:pt>=80?3:pt>=50?2:1,est='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.500l4.100 8.800 9.600 1.200-7.100 6.600 1.900 9.500L16 23.900l-8.500 4.700 1.900-9.500-7.100-6.600 9.600-1.200z"/></svg>',N=nivel(S.xp),A=nivel(Math.max(0,S.xp-(XPU||0)))
  e.innerHTML=`<div class="ests" role="img" aria-label="${n} de 3 estrelas">${[0,1,2].map(i=>`<i class="${i<n?'on':''}" style="--i:${i}">${est}</i>`).join('')}</div><b id="fNu">0</b> pontos<div class="nvl"><span>${N.nome}</span><div class="br"><i id="nvB" style="width:${N.i===A.i?A.pc:0}%"></i></div><span>${N.prox||'Topo'}</span></div>`
  const t0=performance.now(),D=parado()?1:850;let ue=-1;const passo=t=>{const k=Math.min(1,(t-t0)/D),x=1-(1-k)**3,q=$('fNu');if(!q)return;q.textContent=Math.round(pt*x);if(k<1)contaP=requestAnimationFrame(passo)};contaP=requestAnimationFrame(passo)
  if(!parado())for(let i=0;i<n;i++)setTimeout(()=>{if($('dFim').open)toca([[660+i*160,0,.1]]),vibra(12)},380+i*230)
  setTimeout(()=>{const b=$('nvB');if(b)b.style.width=N.pc+'%'},500)
}
function relogio(){const a=new Date(),b=new Date(a.getFullYear(),a.getMonth(),a.getDate()+1),s=Math.floor((b-a)/1000),z=x=>String(x).padStart(2,'0')
  $('prox').textContent=`Próxima partida do dia em ${z(s/3600|0)}:${z(s/60%60|0)}:${z(s%60)}`}
setInterval(()=>{if($('dFim').open)relogio()},1000)
$('bNova').onclick=()=>{$('dFim').close();if(tela==='desafio')return abreDes()
  const ex=S.livre[tela];if(DIARIOS.includes(tela)&&ex&&ex!==j&&!fim(tela,ex))j=ex;else S.livre[tela]=j=saiu(tela,cria(tela))
  salva();zera();LETRAS.includes(tela)?desenha():monta()}
async function copia(t,b,ok){try{await navigator.clipboard.writeText(t);b.textContent=ok}catch{b.textContent=b.tagName==='P'?'Não deu para copiar aqui. '+t:'Não deu para copiar'}}
function textoResultado(){
  const E={o:'🟩',q:'🟨',n:'⬛'},g=venceu(tela,j),M=maxDe(tela,j)
  let t=`${APP}: ${JOGOS[tela].nome}${ABAS.includes(tela)?' ('+JOGOS[tela].aba.toLowerCase()+')':''}${j.dia!=null?` do dia ${j.dia+1}`:''}\n`
  if(MOD[tela])t+=`${pontos(tela,j)} pontos`+(MOD[tela].copia?'\n'+MOD[tela].copia(j):'')
  else if(tela==='infinito')t+=`${j.n} seguidas`
  else if(tela==='sentido')t+=g?`Achei em ${j.p.length} palpites`:'Desisti'
  else t+=(g?j.p.length:'X')+'/'+M
  if(LETRAS.includes(tela))t+='\n\n'+j.alvos.map(a=>j.p.slice(0,achou(j,a)?j.p.indexOf(a)+1:9).map(p=>cores(p,a).map(c=>E[c]).join('')).join('\n')).join('\n\n')
  return t
}
$('bCopia').onclick=()=>{const b=$('bCopia');copia(textoResultado(),b,'Copiado!').then(()=>setTimeout(()=>b.textContent='Copiar',2000))}
const REG='<div class="ex"><span class="f o">v</span>Letra certa no lugar certo.</div><div class="ex"><span class="f q">a</span>A letra existe, mas em outro lugar.</div><div class="ex"><span class="f n">r</span>A letra não está na palavra.</div><p>Não precisa de acento nem cedilha. Uma letra pode se repetir.</p>'
const AJ={palavra:'<p>Descubra a palavra de cinco letras em até seis palpites. Completou a quinta letra, ela já confere sozinha.</p>'+REG,desafio:'<p>Descubra a palavra que seu amigo escolheu.</p>'+REG,dupla:'<p>Cada palpite vale para as duas palavras. São sete tentativas.</p>'+REG,infinito:'<p>Seis tentativas por palavra. Acertou, vem outra na hora. Errou, a sequência acaba.</p>'+REG,
 craque:'<p>São só jogadores brasileiros. Você começa vendo o primeiro clube da carreira. A cada erro, ou pulando, abre mais um, na ordem. Depois do último clube vêm posição, número de letras do nome e iniciais.</p><p>Passagens por clubes pequenos, que não têm escudo aqui, ficam de fora.</p>',
 escudo:'<p>O escudo começa bem borrado. A cada erro, ou pulando, ele fica mais nítido. São seis chances.</p>',
 sentido:'<p>Há uma palavra secreta. Chute qualquer palavra e veja a posição dela na fila das mais próximas em sentido. O número 1 é a secreta.</p><p>Palpites sem limite. A dica revela uma palavra mais próxima que a sua melhor.</p>'}
$('bAjuda').onclick=()=>{$('aj').innerHTML=(MOD[tela]?.ajuda||AJ[tela])+(tela==='sentido'||LETRAS.includes(tela)?'<p class="cred">Palavras: dicionário VERO. Sentidos: fastText, da Explosion.</p>':'')+'<button class="bt" id="bOk">Entendi</button>';$('bOk').onclick=()=>$('dAjuda').close();$('dAjuda').showModal()}
$('bStats').onclick=mostraFim
const pintaSom=()=>{$('bSom').setAttribute('aria-pressed',!S.mudo);$('bSom').setAttribute('aria-label',S.mudo?'Ligar o som':'Desligar o som')}
$('bSom').onclick=()=>{S.mudo=!S.mudo;salva();pintaSom();som('pista')}
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d||e.target.className==='x')d.close()})

/* Desafio: letras embaralhadas por posição + 1 letra de conferência */
const K=[7,19,3,14,22],soma=w=>AZ[[...w].reduce((a,c,i)=>a+AZ.indexOf(c)*(i+3),11)%26]
const cifra=w=>[...w].map((c,i)=>AZ[(AZ.indexOf(c)+K[i])%26]).join('')+soma(w)
const decifra=c=>{const w=[...c.slice(0,5)].map((x,i)=>AZ[(AZ.indexOf(x)-K[i]+26)%26]).join('');return c.length===6&&DIC.has(w)&&soma(w)===c[5]?w:null}
const sorteia=()=>limpa(SORTEIO[sorte(SORTEIO.length)])
const vista=v=>{$('vCria').hidden=v!=='cria';$('vCod').hidden=v==='cria';document.querySelectorAll('#sDes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v))}
function abreDes(v='cria'){for(const i of['iPal','iCod']){$(i).value='';caixas(i)}$('aJoga').textContent='';vista(v);confere();$('dDes').showModal()}
// Quadradinhos que mostram o que foi digitado no campo por cima deles
function caixas(id,ok){const i=$(id),n=+i.maxLength,v=i.value,p=i.parentNode;p.classList.toggle('ok',!!ok);p.querySelectorAll('span').forEach(e=>e.remove())
  p.insertAdjacentHTML('beforeend',Array.from({length:n},(_,k)=>`<span class="${k===v.length-1?'t':''} ${k===Math.min(v.length,n-1)?'a':''}">${v[k]||''}</span>`).join(''))}
const soLetras=e=>{const v=limpa(e.value).replace(/[^a-z]/g,'').slice(0,e.maxLength);if(e.value!==v)e.value=v;return v}
const convite=c=>`⚽ Te desafio no ${APP}! Descubra a minha palavra de cinco letras.\n\nAbra o app, toque em "Desafie um amigo", depois em "Tenho um código" e digite: ${c}`
function confere(){const w=soLetras($('iPal')),ok=DIC.has(w),c=ok&&cifra(w).toUpperCase();caixas('iPal',ok)
  $('aGera').textContent=ok?`Código do desafio: ${c}`:w.length===5?'Essa palavra não está no dicionário.':'';$('bGera').style.opacity=ok?1:.45;return c}
$('bDes').onclick=()=>abreDes();$('sDes').onclick=e=>{const v=e.target.dataset.v;if(v){vista(v);$(v==='cria'?'iPal':'iCod').focus()}}
$('iPal').oninput=()=>{confere()&&som('pista')};$('bSort').onclick=()=>{$('iPal').value=sorteia();confere()}
$('bGera').onclick=()=>{const c=confere();if(!c)return $('aGera').textContent='Escreva uma palavra de cinco letras primeiro.';copia(convite(c),$('aGera'),'Convite copiado! Cole na conversa com seu amigo.')}
$('iCod').oninput=()=>{const v=soLetras($('iCod')),w=v.length===6&&decifra(v);caixas('iCod',w);$('aJoga').textContent=v.length<6?'':w?'Código certo! Toque em Jogar desafio.':'Código inválido. Confira as seis letras.'}
$('bJoga').onclick=()=>{const w=decifra(soLetras($('iCod')));if(!w)return $('aJoga').textContent='Código inválido. Confira as seis letras.'
  S.livre.desafio={dia:null,p:[],alvos:[w]};salva();$('dDes').close();tela==='desafio'?rota():vai('desafio')}
for(const[a,b]of[['iPal','bGera'],['iCod','bJoga']])$(a).onkeydown=e=>{if(e.key==='Enter')$(b).click()}

$('tec').innerHTML=['qwertyuiop','asdfghjkl','zxcvbnm'].map((l,i)=>'<div>'+[...l].map(c=>`<button data-k="${c}">${c}</button>`).join('')+(i===2?'<button class="g" data-k="apaga" aria-label="Apagar"><svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2h15v16H8L2 10zM12.500 7l6 6M18.500 7l-6 6"/></svg></button>':'')+'</div>').join('')
$('tec').insertAdjacentHTML('beforeend','<div class="vr"><button class="bt" id="bVer">Ver resultado</button></div>');$('bVer').onclick=()=>{if(!trava)mostraFim()}
$('tec').onclick=e=>{const b=e.target.closest('[data-k]');if(b){tecla(b.dataset.k);if(e.detail)b.blur()}}
$('pal').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!trava){ruim=false;pos=+b.dataset.i;desenha()}}
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!LETRAS.includes(tela)||document.querySelector('dialog[open]'))return
  const k=limpa(e.key);if(k==='enter'&&document.activeElement.matches('button'))return
  const a={enter:'enter',backspace:'apaga',arrowleft:'esq',arrowright:'dir'}[k]||(/^[a-z]$/.test(k)?k:'')
  if(a){e.preventDefault();tecla(a)}})

// Aceita o formato atual e o da primeira versão; ignora partidas incompletas
function migra(x){
  if(!x||typeof x!=='object')return null
  if(x.jogos){const a=x.jogos.dia,ok=a?.alvo&&Array.isArray(a.p);return{lista:4,dia:ok?{palavra:{dia:a.dia,p:a.p,alvos:[a.alvo]}}:{},livre:{},st:x.st?.v?{palavra:x.st}:{},rec:0,viu:{},dias:{ult:null,seq:0},hist:{},med:{},vis:{},perfil:{nome:'',num:10,tema:'verde',modo:'auto'},grupo:null}}
  if(!x.dia)return null
  const bom=o=>Object.fromEntries(Object.entries(o||{}).filter(([g,p])=>JOGOS[g]&&Array.isArray(p?.p)&&(MOD[g]?p.mod===1&&(!VER[g]||p.v===VER[g]):LETRAS.includes(g)?Array.isArray(p.alvos):p.alvo!=null)))
  // Lista 2 (só brasileiros): os 30 primeiros nomes mantiveram a posição; os demais mudaram
  if(!(x.lista>=2))for(const L of[x.dia,x.livre||{}])for(const g of['craque','rosto']){const p=L[g];if(!p||!Array.isArray(p.p))continue;if(p.alvo>=30)delete L[g];else p.p=p.p.map(i=>i<30?i:-1)}
  // Lista 3: o craque passou a ter mais chances; partidas que já tinham acabado continuam encerradas
  if(!(x.lista>=3))for(const L of[x.dia,x.livre||{}]){const p=L.craque;if(Array.isArray(p?.p)&&p.p.length>=6&&!p.p.includes(p.alvo))p.desistiu=true}
  // Lista 4: carreiras corrigidas mudaram o número de chances; o que já tinha acabado continua acabado
  if(!(x.lista>=4)){const p=x.dia.craque;if(p&&x.hist?.[p.dia]?.craque&&Array.isArray(p.p)&&!p.p.includes(p.alvo))p.desistiu=true;if(x.livre)delete x.livre.craque}
  return{lista:4,rel:x.rel&&typeof x.rel==='object'?x.rel:undefined,pin:x.pin&&Array.isArray(x.pin.ok)?{f:x.pin.f||{},l:x.pin.l||{},ok:x.pin.ok,m:x.pin.m==='l'?'l':'n'}:undefined,vol:x.vol===1?1:0,sala:x.sala?1:undefined,grupoF:x.sala&&x.grupoF||undefined,salaT:x.salaT,dia:bom(x.dia),livre:bom(x.livre),st:x.st||{},rec:x.rec||0,aba:ABAS.includes(x.aba)?x.aba:undefined,sec:SECOES.some(y=>y[0]===x.sec)?x.sec:'Palavras',moedas:x.moedas||0,bolas:Array.isArray(x.bolas)?x.bolas:['classica'],bola:x.bola||'classica',temaI:x.temaI||0,semDica:!!x.semDica,recM:x.recM&&typeof x.recM==='object'?x.recM:{},nomesI:Array.isArray(x.nomesI)&&x.nomesI.length>2?x.nomesI:undefined,mudo:!!x.mudo,viu:x.viu||{},dias:x.dias||{ult:null,seq:0},hist:x.hist||{},med:x.med||{},perfil:{nome:'',num:10,tema:'verde',modo:'auto',est:'mangas',...x.perfil},grupo:x.grupo||null,grupoR:x.grupoR,catS:Array.isArray(x.catS)?x.catS:undefined,vitG:x.vitG||0,ultV:x.ultV||0,rk:x.rk&&x.rk.geral?x.rk:undefined,vs:x.vs&&typeof x.vs==='object'?x.vs:undefined,camp:Array.isArray(x.camp)?x.camp:undefined,tgs:Array.isArray(x.tgs)?x.tgs:undefined,tgM:x.tgM,semMus:!!x.semMus,pacV:x.pacV,cop:x.cop&&typeof x.cop==='object'?x.cop:undefined,enc:x.enc&&typeof x.enc==='object'?x.enc:undefined,rarV:Array.isArray(x.rarV)?x.rarV:undefined,aviso:x.aviso||null,xp:x.xp??Object.values(x.hist||{}).flatMap(h=>Object.values(h)).reduce((a,h)=>a+(h.pt??(h.ok?60:0)),0),vis:x.vis&&typeof x.vis==='object'?Object.fromEntries(Object.entries(x.vis).filter(([,v])=>Array.isArray(v))):{}}
}
function inicia(d){
  const le=k=>{try{return migra(JSON.parse(localStorage.getItem(k)))}catch{return null}}
  S=migra(d?.S)||le('varal2')||le('varal')||S
  for(const g of DIARIOS){const p=S.dia[g];if(p&&fim(g,p)&&!S.hist[p.dia]?.[g])guarda(g,p)}
  if(!pecas(S.perfil.est)){S.perfil.est=sorteiaB();salva()}
  aplicaTema();iniciaGrupo();pintaSom();rota();if(d?.S?.dia&&Array.isArray(d.cur)&&LETRAS.includes(tela)){cur=d.cur;pos=d.pos;desenha()}
}
