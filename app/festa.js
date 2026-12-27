// Jogos de turma: etapas iguais em todos os celulares, personagens, placar e treino com robôs
const TOK=(t,c)=>`<span class="tok" style="--c:${c}">${t}</span>`
const RELO='<div class="fbar" id="fBar"><i></i></div>'

/* ---- Motor: g/f guarda a etapa {r,e,k,t}. Quem conduz avança; se ele sumir, outro assume ---- */
const FES={tm:0,ass:'',pas:'',env:{},
  g:()=>GRP?.sala?.g||{},f:()=>GRP?.sala?.g?.f,
  todos:()=>Object.keys(GRP?.sala?.quem||{}).filter(u=>GRP.membros?.[u]).sort(),
  ativos(){return this.todos().filter(u=>u===EU||NET.demo||online(GRP.membros[u]))},
  m:u=>GRP?.membros?.[u]||{nome:'Saiu'},nome:u=>u===EU?'Você':GRP?.membros?.[u]?.nome||'Alguém',
  poe(c,v){return NET.put(`grupos/${S.grupo}/sala/g/${c}`,v).catch(e=>{console.warn(e);fala(e.message==='negado'?'O servidor precisa das regras novas para este jogo':'Sem conexão. Tentando de novo…',4000);throw e})},
  le(c){return le(this.g(),c)},
  resta(){const f=this.f(),d=MOD[SALA.jogo||tela]?.et?.[f?.e];return f&&d?d.t-(agora()-f.t)/1000:0},
  passa(n){const f=this.f(),sg=f.r+f.e+f.k;if(this.pas===sg)return;this.pas=sg;this.poe('f',{k:0,r:f.r,...n,t:Math.round(agora())}).catch(()=>{this.pas=''})},
  para(){clearInterval(this.tm);this.tm=0;this.ass=''}}
function registraFesta(g,info,J){
  JOGOS[g]=info;MOD[g]={bruto:1,festa:1,longo:40,min:2,codigo:()=>1,bar:()=>.5,cria:()=>({v:1,fase:'x'}),fim:p=>p.fase==='fim',venceu:p=>p.pt>=60,resp:()=>'',pontos:p=>p.pt||0,prog:()=>0,texto:()=>'',itens:()=>null,...J,
    sai(){FES.para();J.sai?.()},
    monta(){FES.para();if(!j.sala)return capaFesta(g);j.festa=1;FES.ass='';FES.tm=setInterval(()=>this.pulso(),200);this.rede()},
    rede(){if(!j?.sala||j.fechado||tela!==g)return;const f=FES.f();if(!f||SALA.n!==GRP.sala.n)return;const sg=`${f.r}|${f.e}|${f.k}`,d=this.et[f.e];if(!d)return;document.body.dataset.et=f.e
      if(sg!==FES.ass){FES.ass=sg;FES.s=-1;FES.t0=f.t;d.tela.call(this,f);const M=$('meio');M.classList.remove('surge2');M.offsetWidth;M.classList.add('surge2');if(NET.demo)this.robos?.(f)}else d.atual?.call(this,f)},
    pulso(){const f=FES.f();if(!f||j.fechado||SALA.n!==GRP?.sala?.n)return;const d=this.et[f.e];if(!d||FES.ass!==`${f.r}|${f.e}|${f.k}`)return
      const r=FES.resta(),b=$('fBar');if(b){b.firstChild.style.transform=`scaleX(${lim01(r/d.t)})`;b.classList.toggle('pouco',r<8)}const s=Math.ceil(r);if(s!==FES.s){FES.s=s;const e=$('fSeg');if(e)e.textContent=Math.max(0,s);if(d.tic&&s<=5&&s>0)som('tec')}
      d.pulso?.call(this,f,r)
      const L=FES.ativos(),eu=NET.demo?0:Math.max(0,L.indexOf(EU)),ok=d.pronto?.call(this,f);if(ok||r<=-(d.folga||0)){if(!FES.q||FES.q.sg!==FES.ass)FES.q={sg:FES.ass,t:Date.now()};if(Date.now()-FES.q.t>=eu*3500+(ok?350:0)){const n=d.prox.call(this,f);if(n)FES.passa(n)}}},
    // Fim: transforma os pontos da partida em 0 a 100 para o placar do grupo
    encerra(){if(j.fechado)return;j.fechado=1;const P=somaD(this.placar()),mx=Math.max(1,...Object.values(P));j.pt=Math.round((P[EU]||0)/mx*100);j.fase='fim';if(NET.demo)FES.todos().filter(u=>u!==EU).forEach(u=>NET.put(`grupos/${S.grupo}/sala/res/${u}`,{pts:Math.round((P[u]||0)/mx*100),fim:true,prog:1}));SALA.terminou(j,1)}}
  MINIS.push(g);const L=SECOES.find(x=>x[0]==='Mini games')[1];L.push(g)}
const lim01=v=>Math.max(0,Math.min(1,v))
const topoF=(a,b='')=>`<div class="fto"><b>${a}</b><span class="rl2" id="fSeg"></span>${b?`<em>${b}</em>`:'<em></em>'}</div>${RELO}`
const cascaF=(topo,meio,pe='')=>{$('adv').innerHTML=`<div id="topo">${topo}</div><div id="meio">${meio}</div><div id="pe">${pe}</div>`}
// Fila de personagens com quem já terminou
const filaB=(feito,hum='pensa')=>`<div class="filb">${FES.ativos().map((u,i)=>`<div class="${feito(u)?'ok':''}" style="--i:${i}">${bicho(u,FES.m(u),feito(u)?'feliz':hum)}<b>${esc(FES.nome(u))}</b></div>`).join('')}</div>`
const REACF=()=>`<div class="reac rcF" role="group" aria-label="Mandar reação">${REAC.map(e=>`<button data-e="${e}">${e}</button>`).join('')}</div>`
const ligaReac=()=>{const r=document.querySelector('.rcF');if(r)r.onclick=e=>{const b=e.target.closest('[data-e]'),t=Date.now();if(!b||t-reT<350)return;reT=t;vibra(12);manda(()=>NET.put(`grupos/${S.grupo}/sala/reac/${EU}`,{e:b.dataset.e,t:Math.round(agora())}))}}
// Placar parcial: barras crescem do ponto anterior até o novo
const dpL=()=>(FES.le('cfg/dp')||'').split(';').filter(Boolean).map(x=>x.split(',')),parD=u=>{const d=dpL().find(x=>x.includes(u));return d&&d[0]===u?d[1]:d?.[0]},somaD=P=>{const D=dpL();if(!D.length)return P;const R={...P};for(const[a,b]of D)R[a]=R[b]=(P[a]||0)+(P[b]||0);return R}
function telaPlacar(P,A,tit,sub){if(dpL().length){P=somaD(P);A=somaD(A);P=Object.fromEntries(dpL().map(([a])=>[a,P[a]]))}const L=Object.entries(P).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,L[0]?.[1]||1);cascaF(topoF(tit,sub),`<div class="plF">${L.map(([u,v],i)=>`<div style="--i:${i}" class="${u===EU||parD(u)===EU?'eu':''}">${parD(u)?`<span class="cdp">${bicho(u,FES.m(u),'feliz')}${bicho(parD(u),FES.m(parD(u)),'feliz')}</span>`:bicho(u,FES.m(u),i?v?'feliz':'triste':'uau')}<div><b>${esc(FES.nome(u))}${parD(u)?` e ${esc(parD(u)===EU?'você':FES.nome(parD(u)))}`:''}</b><div class="brF"><i style="--a:${(A[u]||0)/mx};--b:${v/mx}"></i></div></div><strong data-a="${A[u]||0}" data-v="${v}">${A[u]||0}</strong>${v>(A[u]||0)?`<em>+${v-(A[u]||0)}</em>`:''}</div>`).join('')}</div>`,REACF());ligaReac()
  const t0=performance.now();const an=t=>{const k=lim01((t-t0-350)/800);let vivo=false;document.querySelectorAll('.plF strong').forEach(e=>{vivo=true;e.textContent=Math.round(+e.dataset.a+(e.dataset.v-e.dataset.a)*(1-(1-k)**3))});if(k<1&&vivo)requestAnimationFrame(an)};requestAnimationFrame(an);toca([[523,.3,.08],[659,.42,.08],[784,.54,.16]])}

/* Tela de entrada, fora do grupo */
function capaFesta(g){const J=MOD[g];document.body.dataset.et='capa';cascaF('',`<div class="cpF">${J.cena()}<h2>${JOGOS[g].nome}</h2><p>${J.frase}</p><ol>${J.passos.map((p,i)=>`<li style="--i:${i}"><i>${p[0]}</i><span>${p[1]}</span></li>`).join('')}</ol></div>`,`<div class="acoes cl2">${S.sala?'<button class="bt" id="fSa">Jogar na sala</button>':`${S.grupo?'<button class="bt" id="fGr">Jogar com o grupo</button>':''}<button class="bt ${S.grupo?'s':''}" id="fCd">Jogar por código</button>`}<button class="bt s" id="fTr">Treinar com robôs</button></div>`)
  const on2=(id,f)=>{const b=$(id);if(b)b.onclick=()=>{som('abre');f()}};on2('fGr',()=>vaiGrupo(g));on2('fCd',()=>abreSala(g));on2('fSa',()=>{if(GRP&&GRP.sala?.est!=='jogo')manda(()=>NET.put(`grupos/${S.grupo}/sala/jogo`,g));location.hash='grupo'});$('fTr').onclick=()=>treino(g)}
/* Treino: troca o servidor por três robôs neste aparelho e depois devolve o grupo de verdade */
let guardado=null
async function treino(g){if(guardado||NET?.demo&&S.grupo){location.hash='grupo';return fala('Escolha o jogo e toque em Estou pronto',2500)}
  guardado={NET,EU,c:S.grupo};S.grupoR=S.grupo||'';parar?.();parar=null;clearInterval(pulso);NET=redeDemo();S.grupo='TREINO';EU='eu';GRP=null;ultN=null
  const c='grupos/TREINO',q={eu:true,b1:true,b2:true,b3:true};await NET.put(c+'/dono','eu');await NET.put(c+'/nome','Treino');await NET.put(c+'/membros/eu',{...eu(),visto:Date.now()});await liga('TREINO');location.hash='grupo';fala('Chamando os robôs…',2000)
  setTimeout(()=>{if(S.grupo==='TREINO')NET.put(c+'/sala',{est:'jogo',jogo:g,n:Date.now(),sem:Math.random()*1e9|0,quem:q,g:MOD[g].inicio(Object.keys(q))})},2900)}
function fimTreino(){if(!guardado)return;const x=guardado;guardado=null;parar?.();parar=null;clearInterval(pulso);SALA.j=null;NET=x.NET;EU=x.EU;GRP=null;ultN=null;S.grupo=x.c;delete S.grupoR;salva();if(S.grupo)liga(S.grupo);if(pag==='grupo')grupo()}
