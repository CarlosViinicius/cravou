// Ranking: temporada do mês e geral, global e do grupo, com tags para quem lidera cada categoria
const CATR={pts:['Pontos','👑','Lenda','#f0b429','pontos'],vit:['Vitórias','🏆','Imbatível','#e2312d','vitórias'],sto:['Stop','✋','Rei do Stop','#e8a400','pontos'],ble:['Blefe','🤥','Mentiroso','#7a45d8','pontos'],des:['Desenho','🎨','Artista','#2f7df0','pontos'],imp:['Impostor','🕵️','Infiltrado','#4b3a86','pontos'],pen:['Pênaltis','🧤','Paredão','#12803f','pontos'],pal:['Palavras','📚','Dicionário','#0d7a70','pontos'],fut:['Futebol','⚽','Craque','#1c9a62','pontos']}
const CATDE={stop:'sto',blefe:'ble',desenha:'des',impostor:'imp',penalti:'pen',craque:'fut',escudo:'fut',ligue:'fut',emofut:'fut'},MESES='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ')
const temporada=(k=0)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+k);return'm'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')},mesDe=p=>MESES[+p.slice(3)-1],faltaT=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()-d.getDate()+1}
const RK={d:{},t:{},erro:'',ab:{e:'g',p:'mes',c:'pts'},envT:0,camp:null}
const redeR=()=>guardado?guardado.NET:NET,euR2=()=>guardado?guardado.EU:EU
// Guarda no celular: uma soma para sempre e outra só da temporada
function rkBase(){const t=temporada();S.rk??={geral:{pts:S.xp||0,vit:S.vitG||0},m:t,mes:{}};if(S.rk.m!==t){S.rk.m=t;S.rk.mes={}}return S.rk}
function rkSoma(g,n,vit){if(guardado||NET?.demo&&S.grupo&&vit)return;const R=rkBase(),c=CATDE[g]||'pal';for(const o of[R.geral,R.mes]){if(n>0){o.pts=(o.pts||0)+n;o[c]=(o[c]||0)+n}if(vit)o.vit=(o.vit||0)+1}salva();rkAgenda()}
const rkAgenda=(ms=4000)=>{clearTimeout(RK.envT);RK.envT=setTimeout(rkEnvia,ms)}
async function rkEnvia(){const N=redeR();if(!N||N.demo||!S.perfil.nome)return;try{const u=await N.uid(),R=rkBase();for(const[p,o]of[['geral',R.geral],[R.m,R.mes]])if(o.pts)await N.put(`rank/${p}/${u}`,{...eu(),...Object.fromEntries(Object.keys(CATR).map(k=>[k,Math.min(9999999,Math.round(o[k]||0))])),t:Date.now()});RK.t={};if(pag==='ranking')rkBusca()}catch(e){if(e.message==='negado')RK.erro='negado'}}
// Uma busca traz as 200 primeiras pessoas; as categorias e as tags saem dela
async function rkBusca(forca){const N=redeR();if(!N)return;const P=rkBase().m
  for(const p of[P,'geral']){if(!forca&&Date.now()-(RK.t[p]||0)<60000)continue;RK.t[p]=Date.now();try{RK.uid=await N.uid();RK.d[p]=await N.top(`rank/${p}`,'pts',200)||{};RK.erro=''}catch(e){RK.t[p]=0;RK.erro=e.message==='negado'?'negado':'rede'}}
  if(!RK.camp&&!RK.erro){RK.camp={};try{const a=temporada(-1),d=await N.top(`rank/${a}`,'pts',3)||{},L=Object.entries(d).sort((x,y)=>y[1].pts-x[1].pts);if(L.length>1||L.length&&N.demo)RK.camp={p:a,u:L[0][0],m:L[0][1]};if(RK.camp.u===RK.uid&&!N.demo&&!(S.camp||[]).includes(a)){(S.camp??=[]).push(a);salva();raroNovo()}}catch{RK.camp=null}}
  if(!RK.erro)mudouTag();if(pag==='ranking')ranking();else if(pag==='grupo'&&S.grupo&&GRP)grupo()}
const lista=(p,c,so)=>Object.entries(RK.d[p]||{}).filter(([u,m])=>m&&m.nome&&(!so||so.includes(u))).map(([u,m])=>({u,m,v:+m[c]||0})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v||(a.u<b.u?-1:1))
const donos=(so)=>{const T={};for(const c in CATR){const x=lista(rkBase().m,c,so)[0];if(x)(T[x.u]??=[]).push(c)}return T}
const tagH=(c,ouro,cur)=>`<span class="tg ${ouro?'ouro':''} ${cur?'cur':''}" style="--c:${CATR[c][3]}"><i>${CATR[c][1]}</i>${cur?'':CATR[c][2]}</span>`
// Tag de alguém no grupo: a mundial vem na frente da do grupo
function tagDe(u){const g=donos()[u];if(g)return tagH(g[0],1);const h=GRP?.membros&&donos(Object.keys(GRP.membros))[u];return h?tagH(h[0]):''}
function mudouTag(){if(redeR()?.demo)return;const T=donos(),me=T[RK.uid]||[],an=S.tgs||[];for(const c of me)if(!an.includes(c))filaM.push(['tag',CATR[c][2],`Você é o número 1 em ${CATR[c][0].toLowerCase()}`,CATR[c][3],'estrela',null,'Tag nova']);for(const c of an)if(!me.includes(c)&&S.tgM===rkBase().m){const d=lista(rkBase().m,c)[0];if(d)filaM.push(['tag',CATR[c][2],`${d.m.nome} tomou essa tag de você`,'#7b8794','estrela',null,'Perdeu a tag'])}
  if(String(me)!==String(an)||S.tgM!==rkBase().m){S.tgs=me;S.tgM=rkBase().m;salva()}if(filaM.length)mostraMed()}
const nPt=v=>v.toLocaleString('pt-BR')
function ranking(){const el=$('ranking'),A=RK.ab,R=rkBase(),rol=el.scrollTop,temG=S.grupo&&GRP&&!guardado,G=A.e==='t',per=G?A.pg||'mes':A.p,dia=G&&(per==='hoje'||per==='sem'),p=per==='geral'?'geral':R.m,uid=RK.uid||euR2(),h=hoje()
  const membros=temG?Object.keys(GRP.membros||{}):[];let L=[],ant=null
  if(dia){const soma=(u,a,b)=>{let t=0;for(let d=a;d<=b;d++)for(const x of Object.values(GRP.dias?.[d]?.[u]||{}))t+=+x||0;return t};L=membros.map(u=>({u,m:GRP.membros[u],v:soma(u,per==='hoje'?h:h-6,h)})).sort((a,b)=>b.v-a.v);if(per==='hoje'){ant=membros.map(u=>({u,m:GRP.membros[u],v:soma(u,h-1,h-1)})).sort((a,b)=>b.v-a.v)[0];if(!ant?.v)ant=null}}
  else L=lista(p,A.c,G?membros:null)
  const T=donos(G?membros:null),TG=donos(),eu1=L.findIndex(x=>x.u===uid),mx=Math.max(1,L[0]?.v||1),cat=CATR[A.c],un=dia?'pontos':cat[4],nome=x=>x.u===uid?'Você':x.m.nome
  const tags=u=>dia?'':(T[u]||[]).slice(0,3).map((c,i)=>tagH(c,TG[u]?.includes(c),i>0)).join('')
  const linha=(x,i)=>`<div class="rkl ${x.u===uid?'eu':''}" style="--i:${Math.min(i,12)}"><em>${i+1}</em>${bicho(x.u,x.m)}<div><b>${esc(nome(x))}</b><div class="tgs">${tags(x.u)}</div></div><strong>${nPt(x.v)}</strong></div>`
  const posG=lista(R.m,'pts').findIndex(x=>x.u===uid),topo3=L.slice(0,3),pos=[1,0,2].filter(i=>topo3[i]),fogo=S.dias.seq
  const vs=Object.entries(S.vs||{}).filter(([u,x])=>membros.includes(u)&&x[0]+x[1]>0).sort((a,b)=>b[1][0]+b[1][1]-a[1][0]-a[1][1])
  const vazio=RK.erro==='negado'&&!dia?'<p><b>Falta ligar o ranking.</b></p><p>Quem criou o app precisa colar as regras novas no Firebase.</p>':RK.erro==='rede'&&!dia?'<p>Sem conexão. Confira a internet.</p><button class="bt s" id="rkD">Tentar de novo</button>':!RK.d[p]&&!dia?'<div class="giro"></div><p>Buscando o ranking…</p>':`<p>${dia?'Ninguém pontuou ainda.':`Ninguém pontuou em ${cat[0].toLowerCase()} ainda.`}</p><p>Jogue e seja o primeiro!</p>`
  el.innerHTML=`<div class="rkc"><div><small>Temporada de ${mesDe(R.m)}</small><b>${posG>=0?`Você está em ${posG+1}º`:R.mes.pts?`${nPt(R.mes.pts)} pontos`:'Sua vez de pontuar'}</b><span>${faltaT()>1?`Acaba em ${faltaT()} dias`:'Último dia!'} e o campeão ganha a camisa exclusiva</span></div>${desenhaCam(S.perfil,14,0,'h-festa')}</div>
  ${!S.perfil.nome&&!redeR()?.demo?'<button class="rkn" id="rkN">Coloque seu nome para aparecer no ranking</button>':''}${redeR()?.demo?'<p class="dem">Demonstração: estes nomes são de mentira.</p>':''}
  <div class="seg" id="rkE"><button data-e="g" aria-pressed="${!G}">Global</button><button data-e="t" aria-pressed="${G}">Meu grupo</button></div>
  ${G&&!temG?`<div class="vaz"><p>Entre em um grupo para ver quem manda na turma.</p><button class="bt" id="rkG">Ir para o grupo</button></div>`:`<div class="rkp" id="rkP">${(G?[['hoje','Hoje'],['sem','7 dias'],['mes','Temporada'],['geral','Sempre']]:[['mes','Temporada'],['geral','Sempre']]).map(([k,n])=>`<button data-p="${k}" aria-pressed="${k===per}">${n}</button>`).join('')}</div>
  ${dia?'':`<div class="chi rkh" id="rkH">${Object.entries(CATR).map(([k,x])=>`<button data-c="${k}" aria-pressed="${k===A.c}" style="--c:${x[3]}"><i>${x[1]}</i>${x[0]}</button>`).join('')}</div>`}
  ${ant?`<div class="cam1"><span class="cm">${bicho(ant.u,ant.m)}</span><p><small>Melhor de ontem</small><b>${esc(ant.m.nome)}</b> com ${ant.v} pontos</p></div>`:''}
  ${L.length&&!(RK.erro&&!dia&&!RK.d[p])?`${L[0].v?`<div class="rkt ${RK.vi===A.e+per+A.c?'':'nov'}">${pos.map(i=>{const x=topo3[i];return`<div class="p${i+1}">${i?'':'<svg class="cor3" viewBox="0 0 60 34" aria-hidden="true"><path d="M6 30L2 6l15 11L30 2l13 15L58 6l-4 24z" fill="#ffd23f" stroke="#17161b" stroke-width="3.500" stroke-linejoin="round"/></svg>'}${bicho(x.u,x.m,i?'feliz':'festa')}<b>${esc(nome(x))}</b><div class="de"><em>${i+1}</em><span>${nPt(x.v)}</span></div></div>`}).join('')}</div>`:''}
  <div class="rkL">${L.slice(0,50).map(linha).join('')}${eu1>=50?`<p class="rkm">…</p>${linha(L[eu1],eu1)}`:''}</div>`:`<div class="vaz">${vazio}</div>`}
  ${!dia&&L.length?`<p class="rkx">${cat[1]} Quem lidera em ${cat[0].toLowerCase()} leva a tag <b>${cat[2]}</b>.</p>`:''}`}
  ${!G&&RK.camp?.m?`<div class="cam1 cmp"><span class="cm">${bicho(RK.camp.u,RK.camp.m)}</span><p><small>Campeão de ${mesDe(RK.camp.p)}</small><b>${esc(RK.camp.m.nome)}</b> com ${nPt(RK.camp.m.pts)} pontos</p></div>`:''}
  ${G&&temG?`<h2 class="ex">Você contra a turma</h2>${vs.length?`<div class="vsL">${vs.map(([u,x])=>{const m=GRP.membros[u],t=x[0]+x[1];return`<div>${bicho(uid,S.perfil)}<div><p><b>${x[0]}</b><span>Você x ${esc(m.nome)}</span><b>${x[1]}</b></p><div class="vsb"><i style="width:${x[0]/t*100}%;background:${(TEMAS[S.perfil.tema]||TEMAS.verde)[1]}"></i><i style="width:${x[1]/t*100}%;background:${(TEMAS[m.tema]||TEMAS.verde)[1]}"></i></div></div>${bicho(u,m)}</div>`}).join('')}</div>`:'<p class="vz">Joguem uma partida juntos e o placar entre vocês começa aqui.</p>'}`:''}`
  RK.vi=A.e+per+A.c;el.scrollTop=rol;const on1=(id,f)=>{const e=$(id);if(e)e.onclick=f},troca=()=>{som('tec');vibra(8);ranking()}
  on1('rkE',e=>{const k=e.target.dataset.e;if(k){A.e=k;troca()}});on1('rkP',e=>{const k=e.target.dataset.p;if(k){G?A.pg=k:A.p=k;troca()}});on1('rkH',e=>{const b=e.target.closest('[data-c]');if(b){A.c=b.dataset.c;A.sx=$('rkH').scrollLeft;troca()}});if($('rkH'))$('rkH').scrollLeft=A.sx||0
  on1('rkN',()=>{location.hash='perfil';setTimeout(()=>$('pNome')?.focus(),400)});on1('rkG',()=>location.hash='grupo');on1('rkD',()=>{RK.t={};RK.erro='';ranking();rkBusca()})}
function abreRanking(){ranking();rkBusca()}
/* Confrontos: ao fim de cada partida, quem fez mais pontos que quem */
function confronto(s,L){const eu=L.find(x=>x.u===EU);if(!eu||NET.demo&&!window.TESTE||guardado)return;S.vs??={};const par=(s.g?.cfg?.dp||'').split(';').map(x=>x.split(',')).find(x=>x.includes(EU))||[];for(const x of L){if(x.u===EU||par.includes(x.u))continue;const V=S.vs[x.u]??=[0,0];if((eu.pts||0)>(x.pts||0))V[0]++;else if((x.pts||0)>(eu.pts||0))V[1]++}}
setTimeout(()=>{if(NET)rkEnvia().then(()=>rkBusca())},5000)
