// Grupo de amigos: ranking do dia, da semana e partidas ao vivo no lobby
const CODL='ABCDEFGHJKLMNPQRSTUVWXYZ',codigo=()=>Array.from(crypto.getRandomValues(new Uint32Array(6)),x=>CODL[x%CODL.length]).join('')
const poeEm=(o,cam,v)=>{const K=cam.split('/').filter(Boolean);if(!K.length)return v;o=o&&typeof o==='object'?o:{};let a=o;K.slice(0,-1).forEach(k=>a=a[k]=a[k]&&typeof a[k]==='object'?a[k]:{});const u=K.at(-1);v==null?delete a[u]:a[u]=v;return o}
const le=(o,cam)=>cam.split('/').filter(Boolean).reduce((a,k)=>a?.[k],o)

/* Servidor de verdade: Firebase Realtime Database pela internet, sem biblioteca */
function redeFirebase(){
  let tk=null,ate=0,uid=null
  const guardaT=d=>{try{localStorage.setItem('cravou_id',JSON.stringify(d))}catch{}},leT=()=>{try{return JSON.parse(localStorage.getItem('cravou_id'))}catch{return null}}
  const posta=async(u,b,form)=>{const r=await fetch(u,{method:'POST',headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json'},body:form?new URLSearchParams(b):JSON.stringify(b)});if(!r.ok)throw Error('entrada '+r.status);return r.json()}
  let pend=null
  const token=()=>{if(tk&&Date.now()<ate)return Promise.resolve(tk);return pend??=(async()=>{const s=leT();let d
    if(s?.r){try{const x=await posta((SERVIDOR.token||'https://securetoken.googleapis.com')+'/v1/token?key='+SERVIDOR.chave,{grant_type:'refresh_token',refresh_token:s.r},1);d={t:x.id_token,r:x.refresh_token,u:x.user_id,e:x.expires_in}}catch(e){if(!/ 4\d\d$/.test(e.message))throw e}}
    if(!d){const x=await posta((SERVIDOR.entrada||'https://identitytoolkit.googleapis.com')+'/v1/accounts:signUp?key='+SERVIDOR.chave,{returnSecureToken:true});d={t:x.idToken,r:x.refreshToken,u:x.localId,e:x.expiresIn}}
    tk=d.t;uid=d.u;ate=Date.now()+(d.e-120)*1000;guardaT({r:d.r});return tk})().finally(()=>pend=null)}
  const url=async c=>`${SERVIDOR.url.replace(/\/$/,'')}/${c}.json?auth=${await token()}`
  const vai=async(m,c,v)=>{const r=await fetch(await url(c),{method:m,body:v===undefined?undefined:JSON.stringify(v)});if(!r.ok)throw Error(r.status===401||r.status===403?'negado':'servidor '+r.status);return r.json()}
  return{demo:false,uid:async()=>{await token();return uid},get:c=>vai('GET',c),put:(c,v)=>vai('PUT',c,v),patch:(c,v)=>vai('PATCH',c,v),del:c=>vai('DELETE',c),top:async(c,k,n)=>{const r=await fetch(`${await url(c)}&orderBy=${encodeURIComponent(`"${k}"`)}&limitToLast=${n}`);if(!r.ok)throw Error(r.status===401||r.status===403?'negado':'servidor '+r.status);return r.json()},
    ouve(c,cb,erro){let es,o=null,fim=false,esp=1000,tm;const abre=async()=>{if(fim)return;try{es=new EventSource(await url(c));if(fim)return es.close()}catch{return denovo()}
      const h=t=>e=>{esp=1000;const{path,data}=JSON.parse(e.data);if(t==='patch')for(const k in data)o=poeEm(o,path+'/'+k,data[k]);else o=path==='/'?data:poeEm(o,path,data);cb(o)}
      es.addEventListener('put',h('put'));es.addEventListener('patch',h('patch'));es.addEventListener('auth_revoked',()=>{ate=0;denovo()});es.addEventListener('cancel',()=>{fim=true;es.close();erro?.('negado')});es.onerror=()=>{ate=Math.min(ate,Date.now()+6e4*5);denovo()}}
      const denovo=()=>{es?.close();if(fim)return;erro?.('rede');clearTimeout(tm);tm=setTimeout(abre,esp);esp=Math.min(esp*2,20000)};abre();return()=>{fim=true;clearTimeout(tm);es?.close()}}}
}
/* Demonstração: mesmo comportamento, tudo neste aparelho, com três amigos de mentira */
function redeDemo(){
  let D={},O=[];const BOT={b1:{nome:'Bia',est:'k17240',num:7,tema:'azul'},b2:{nome:'Léo',est:'k33133',num:9,tema:'rubro'},b3:{nome:'Duda',est:'k54050',num:23,tema:'amarelo'}}
  const solta=()=>O.forEach(([c,cb])=>cb(structuredClone(le(D,c)??null))),muda=(c,v)=>{D=poeEm(D,c,v);queueMicrotask(solta);robos(c,v);troco(c)}
  const semeia=c=>{const h=hoje(),R=semente(h*31+5);for(let d=h-6;d<=h;d++)for(const b in BOT){const o={};jogaveis().forEach(g=>{if(R()<(d===h?.45:.6))o[g]=20+(R()*9|0)*10});D=poeEm(D,`grupos/${c}/dias/${d}/${b}`,o)}}
  function robos(c,v){const m=c.match(/^grupos\/(\w+)\/(\w+)(?:\/(\w+))?/);if(!m)return;const GRP=m[1]
    if(m[2]==='membros'&&v&&!BOT[m[3]]&&!le(D,`grupos/${GRP}/membros/b1`)){semeia(GRP);Object.entries(BOT).forEach(([b,p],i)=>setTimeout(()=>{muda(`grupos/${GRP}/membros/${b}`,{...p,visto:Date.now()+9e8});setTimeout(()=>muda(`grupos/${GRP}/sala/pr/${b}`,true),1500+i*900)},700+i*900))}
    if(m[2]==='sala'&&!m[3]&&v?.est==='jogo'&&MOD[v.jogo]?.festa){}
    else if(m[2]==='sala'&&!m[3]&&v?.est==='jogo'&&MOD[v.jogo]?.bruto){const g=v.jogo,B=Object.keys(BOT).filter(b=>v.quem?.[b]),P=b=>`grupos/${GRP}/sala/res/${b}`,F=Object.keys(v.quem).sort(),z=n=>Math.random()*n|0;B.forEach((b,i)=>{setTimeout(()=>le(D,`grupos/${GRP}/sala`)?.n===v.n&&muda(P(b),{pts:0,prog:g==='penalti'?MOD.penalti.cod(Array.from({length:5},()=>[z(6),z(8)?1+z(2):0,z(6)])):1}),2500+i*1400);let vt=false;const t=setInterval(()=>{const s=le(D,`grupos/${GRP}/sala`);if(!s||s.n!==v.n||s.est!=='jogo')return clearInterval(t);const e=s.res?.eu;if(g==='impostor'&&e?.prog>=10&&!vt){vt=true;const o=F.filter(u=>u!==b);setTimeout(()=>muda(P(b),{pts:0,prog:10+F.indexOf(o[z(o.length)])}),900+i*1100)}if(e?.fim){clearInterval(t);setTimeout(()=>muda(P(b),{...le(D,P(b)),pts:MOD[g].de(b),fim:true}),700+i*600)}},900)})}
    else if(m[2]==='sala'&&!m[3]&&v?.est==='jogo'){const R=semente(v.sem);Object.keys(BOT).forEach(b=>{let p=0;const fimP=30+(R()*7|0)*10,passo=()=>{const s=le(D,`grupos/${GRP}/sala`);if(!s||s.n!==v.n)return;p+=.12+Math.random()*.16;if(p>=1)muda(`grupos/${GRP}/sala/res/${b}`,{pts:fimP,fim:true,prog:1});else{muda(`grupos/${GRP}/sala/res/${b}`,{pts:0,prog:p});setTimeout(passo,2200+Math.random()*3500)}};setTimeout(passo,6000+Math.random()*2500)})}
    if(m[2]==='sala'&&!m[3]&&v?.est==='lobby')Object.keys(BOT).forEach((b,i)=>setTimeout(()=>muda(`grupos/${GRP}/sala/pr/${b}`,true),1200+i*800))}
  function troco(c){const m=c.match(/^grupos\/(\w+)\/sala\/reac\/eu$/);if(!m)return;const b=Object.keys(BOT)[Math.random()*3|0];setTimeout(()=>le(D,`grupos/${m[1]}/sala`)&&muda(`grupos/${m[1]}/sala/reac/${b}`,{e:REAC[Math.random()*REAC.length|0],t:Date.now()}),700+Math.random()*900)}
  return{demo:true,uid:async()=>'eu',top:async c=>rankDemo(c),get:async c=>structuredClone(le(D,c)??null),put:async(c,v)=>muda(c,structuredClone(v)),patch:async(c,v)=>{for(const k in v)muda(c+'/'+k,v[k])},del:async c=>muda(c,null),ouve(c,cb){const x=[c,cb];O.push(x);queueMicrotask(()=>cb(structuredClone(le(D,c)??null)));return()=>O=O.filter(y=>y!==x)}}
}

// Reações: cada pessoa guarda só a última; quem recebe solta o emoji voando
const REAC=['😂','🔥','😡','👏','😱','🤡'];let reT=0
let vistoR={};function reagiu(an,o){const N=o.sala?.reac||{};for(const u in N){const{t,e}=N[u]||{};if(!t||vistoR[u]===t)continue;vistoR[u]=t;if(an&&REAC.includes(e)&&Math.abs(agora()-t)<15000)voa(e,o.membros?.[u]?.nome,u)}}
function voa(e,nome,u){
  if(document.hidden||document.querySelectorAll('.rv').length>14)return
  const o=pag==='grupo'&&[...document.querySelectorAll('#grupo .plac [data-u],#grupo .campo [data-u]')].find(x=>x.dataset.u===u)?.querySelector('.cm'),r=o?o.getBoundingClientRect():null,d=document.createElement('div')
  const x=r&&r.top>0&&r.top<innerHeight?r.left+r.width/2:innerWidth*(.2+Math.random()*.6),y=r&&r.top>0&&r.top<innerHeight?r.top:innerHeight-90
  d.className='rv'+(tela?' jogo':'');d.setAttribute('aria-hidden','true');d.style.cssText=`left:${Math.min(innerWidth-50,Math.max(50,x))}px;top:${y}px;--x:${(Math.random()*90-45).toFixed()}px;--y:${-Math.max(150,Math.min(y-30,360)).toFixed()}px`
  d.innerHTML=`<i>${e}</i>${nome?`<b>${esc(u===EU?'Você':nome)}</b>`:''}`;d.onanimationend=x=>{if(x.target===d)d.remove()};document.body.append(d);setTimeout(()=>d.remove(),2600)
  if(!tela)toca([[u===EU?660:520,0,.05],[u===EU?880:700,.05,.08]])}
const barraR=()=>`<div class="reac" id="reac" role="group" aria-label="Mandar reação">${REAC.map(e=>`<button data-e="${e}">${e}</button>`).join('')}</div>`

let NET=null,EU=null,GRP=null,parar=null,pulso,abaR='hoje',erroG='',ultN=null,entrei=false
// Partida em andamento com o grupo
const SALA={j:null,jogo:null,n:null,ult:0,
  progresso(p){if(!p||p!==this.j||!S.grupo||MOD[this.jogo]?.bruto)return;const t=Date.now();if(t-this.ult<700)return;this.ult=t;const g=this.jogo,pr=MOD[g]?MOD[g].prog(p):Math.min(.95,p.p.length/(maxDe(g,p)||20));manda(()=>NET.put(`grupos/${S.grupo}/sala/res/${EU}`,{pts:0,prog:Math.min(.97,pr)}))},
  terminou(p,quieto){if(p!==this.j)return;const g=this.jogo,pt=pontos(g,p),n=this.n;ganhaXp(pt,g);salva();quieto||(venceu(g,p)?festa():som('perde'));this.j=null;p.sala=false;const mg=GRP?.sala
    if(mg?.n===n)manda(()=>NET.put(`grupos/${S.grupo}/sala/res/${EU}`,{pts:pt,fim:true,prog:MOD[g]?.bruto?MOD[g].codigo(p):1}));setTimeout(()=>{location.hash='grupo'},quieto?0:1700)}}
const manda=f=>f().catch(e=>{console.warn(e);fala(e.message==='negado'?'O servidor recusou. Falta colocar as regras novas no Firebase':'Sem conexão com o grupo. Tentando de novo…',e.message==='negado'?5000:2000)})
const eu=()=>({nome:S.perfil.nome||'Você',num:+S.perfil.num||0,tema:S.perfil.tema,est:S.perfil.est||''})
function publica(g,p){if(S.grupo&&EU&&p.dia!=null)manda(()=>NET.put(`grupos/${S.grupo}/dias/${p.dia}/${EU}/${g}`,pontos(g,p)))}
function avisaPerfil(){if(S.grupo&&EU)manda(()=>NET.patch(`grupos/${S.grupo}/membros/${EU}`,eu()))}
function iniciaGrupo(){if(NET)return;NET=SERVIDOR.url?redeFirebase():redeDemo();if(S.grupoR!=null){S.grupo=S.grupoR||null;delete S.grupoR;salva()}if(NET.demo&&S.grupo){S.grupo=null}if(S.grupo)liga(S.grupo)}
async function liga(c){
  try{EU=await NET.uid()}catch{erroG='rede';if(pag==='grupo')grupo();setTimeout(()=>{if(S.grupo===c&&!parar)liga(c)},8000);return}
  parar?.();erroG='';parar=NET.ouve('grupos/'+c,o=>{erroG='';if(!o)return;const an=GRP;reagiu(an,o);const mv=o.membros?.[EU]?.visto;GRP=o;try{veRoleta(an?1:undefined)}catch(e){console.warn(e)}if(tela&&j?.sala)setTimeout(()=>{if(tela&&j?.sala)MOD[tela]?.rede?.()});if(!NET.demo&&mv&&mv!==meuV){if(meuV||an)DESV=mv-Date.now();meuV=mv}try{mudou(an)}catch(e){console.warn(e);falhaG=String(e?.stack||e).slice(0,200)}if(pag==='grupo')grupo()},e=>{erroG=e;if(e==='negado'){sai(true);fala('Você não está mais nesse grupo')}else if(pag==='grupo')grupo()})
  const bate=()=>{if(!document.hidden&&S.grupo)NET.put(`grupos/${c}/membros/${EU}/visto`,NET.demo?Date.now():{'.sv':'timestamp'}).catch(()=>{})};clearInterval(pulso);pulso=setInterval(bate,25000);document.addEventListener('visibilitychange',bate)
  if(!NET.demo)NET.patch(`grupos/${c}/membros/${EU}`,eu()).catch(()=>{})
  const h=hoje(),H=S.hist[h];if(H)for(const g in H)if(H[g].pt!=null)NET.put(`grupos/${c}/dias/${h}/${EU}/${g}`,H[g].pt).catch(()=>{})
}
async function cria2(nome){const c=codigo();EU=await NET.uid();await NET.put(`grupos/${c}/dono`,EU);await NET.put(`grupos/${c}/nome`,nome);await entra(c)}
async function entra(c){EU=await NET.uid();const n=NET.demo?true:await NET.get(`grupos/${c}/nome`);if(!n)throw Error('nao');await NET.put(`grupos/${c}/membros/${EU}`,{...eu(),visto:NET.demo?Date.now():{'.sv':'timestamp'}});S.grupo=c;GRP=null;salva();await liga(c);medalhas()}
function sai(forcado){const c=S.grupo;parar?.();parar=null;clearInterval(pulso);if(c&&!forcado&&!guardado)NET.del(`grupos/${c}/membros/${EU}`).catch(()=>{});if(guardado)return fimTreino();S.grupo=null;GRP=null;SALA.j=null;salva();if(pag==='grupo')grupo()}
// Acerta a diferença entre o relógio do celular e o do servidor
let DESV=0,meuV=0;const agora=()=>Date.now()+DESV
const online=m=>m?.visto&&(NET.demo||agora()-m.visto<70000)
const vivos=()=>Object.entries(GRP?.membros||{}).filter(([u,m])=>u===EU||online(m))

// O estado da sala mudou: alguém começou, terminou ou voltou ao lobby
function mudou(an){
  const s=GRP.sala;if(!s)return
  if(s.est==='jogo'&&s.n!==ultN){ultN=s.n;const dentro=s.quem?.[EU],novo=an!=null||agora()-s.n<15000
    if(dentro&&novo&&!s.res?.[EU]){if(!tela||pag)comeca(s);else fala('O grupo começou uma partida. Abra a aba Grupo.',3500)}}
  if(s.est==='jogo'&&acabouSala(s)&&SALA.vista!==s.n){SALA.vista=s.n;const L=placar(s),ja=S.ultV===s.n;S.ultV=s.n;if(!ja&&L.length>1)confronto(s,L);salva();if(!ja&&L.length>1&&L[0].pts>0&&L.some(x=>x.u===EU&&x.pts===L[0].pts)){S.vitG=(S.vitG||0)+1;rkSoma(s.jogo,0,1);salva();if(pag==='grupo')setTimeout(()=>festa(true),1700);medalhas()}}
}
const placar=s=>Object.keys(s.quem||{}).filter(u=>GRP.membros?.[u]).map(u=>({u,m:GRP.membros[u],...(s.res?.[u]||{pts:0,prog:0})})).sort((a,b)=>(b.pts||0)-(a.pts||0)||(b.prog||0)-(a.prog||0))
const acabouSala=s=>{const L=placar(s);return L.length>0&&(L.every(x=>x.fim)||agora()-s.n>(MOD[s.jogo]?.longo||8)*6e4)}
async function comeca(s){const g=s.jogo;if(!JOGOS[g])return;if(s.g?.av>(window.CRAVOU_V||0)&&window.CRAVOU_V)fala('Tem versão nova do Cravou. Atualize no Perfil',4000);if(s.g?.cv>PAC.d.p.length)await Promise.race([buscaPac(1),new Promise(r=>setTimeout(r,2500))]);if(GRP?.sala?.n!==s.n)return;conteudoAte(s.g?.cv??pacN());fechaTudo();MUS.para()
  const larga=()=>{SALA.jogo=g;SALA.n=s.n;SALA.ult=0;RND=semente(s.sem);SALA.sem=s.sem;try{SALA.j=saiu(g,cria(g))}finally{RND=Math.random}marcaF(g);SALA.j.sala=true;SALA.j.dia=null;S.viu[g]=1;veio=true;location.hash===`#${g}`?rota():location.hash=g}
  if(g==='sentido'&&!window.SENTIDO){const c=document.createElement('script');c.src='sentido.js';c.onload=()=>{prepara();entradaVS(s,larga)};document.body.append(c)}else entradaVS(s,larga)}

const JOGOS_G=()=>[...MINIS,...DIARIOS].filter(g=>!JOGOS[g].solo&&(!JOGOS[g].figura||FIG.escudo.tem().length||NET.demo))
// Pódio: as camisas sobem no terceiro, no segundo e por último no primeiro lugar
const TACA='<svg class="tac" viewBox="0 0 48 50" aria-hidden="true"><path d="M13 4h22v5h8c0 11-5 15-11 17-1.500 3-3.500 5-5.500 6v7h6v7H15.500v-7h6v-7c-2-1-4-3-5.500-6C10 24 5 20 5 9h8z" fill="#f0b429" stroke="#17161b" stroke-width="2.500" stroke-linejoin="round"/><path d="M18 9v9c0 3 1 6 2.500 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>'
// Se a tela se redesenha no meio, a subida continua de onde estava
const podio=(L,ms)=>`<div class="pod ${ms<2600?'nov':''}" style="--e:${ms}ms">${[1,0,2].filter(i=>L[i]).map(i=>`<div class="p${i+1}" data-u="${esc(L[i].u)}"><div class="su">${i?'':TACA}<span class="cm">${camP(L[i],i?'feliz':'festa',1)}</span><b>${esc(nomeP(L[i]))}</b></div><div class="de"><em>${i+1}</em><span>${L[i].fim?L[i].pts:'–'}</span></div></div>`).join('')}</div>`
const LUGAR=[[50,81],[18,69],[82,69],[35,43],[66,43],[50,27],[14,94],[86,94]]
const PALCO=`<svg class="pls" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="fx1" d="M80 0L10 320h130zM320 0l70 320H260z" fill="#fff" opacity=".09"/><path d="M0 138h400v182H0z" fill="#17161b" opacity=".3"/><g fill="#fff" opacity=".07"><path d="M0 138h70l-50 60H0zM130 138h70v60h-84zM260 138h70l34 60h-84zM40 198h76l-34 122H-30zM200 198h80l20 122H200zM364 198h36v122h-10z"/></g><path d="M-10 18q105 58 210 18t210-14" fill="none" stroke="#17161b" stroke-width="3"/>${[[22,33],[66,49],[112,55],[160,48],[204,34],[250,24],[298,22],[346,26],[388,27]].map(([x,y],i)=>`<g class="lam" style="--i:${i}"><path d="M${x} ${y-4}v6" stroke="#17161b" stroke-width="3"/><circle cx="${x}" cy="${y+10}" r="8" fill="${['#ffcf2e','#ff6b5e','#53b9ee','#8be36b'][i%4]}" stroke="#17161b" stroke-width="2.500"/></g>`).join('')}</svg>`
let jaVi=new Set(),jaPr=new Set()
const rit=()=>`--t:${-(Date.now()%5600)}ms`
// Se algo falhar ao montar a tela, mostra uma versão simples e o motivo, em vez de ficar em branco
let falhaG='',vigia=0
function grupo(){try{grupoTela();falhaG=''}catch(e){console.warn(e);falhaG=String(e?.stack||e).split('\n').slice(0,3).join(' ').replace(/https?:\/\/[^ )]*\//g,'');grupoSimples()}
  clearTimeout(vigia);vigia=setTimeout(()=>{const el=$('grupo');if(pag!=='grupo'||document.hidden)return;const b=el.firstElementChild?.getBoundingClientRect();if(!el.textContent.trim()||!b||b.height<20){falhaG=falhaG||`tela vazia ${Math.round(el.clientWidth)}x${Math.round(el.clientHeight)} ${b?Math.round(b.height):'-'}`;grupoSimples()}},1800)}
function grupoSimples(){const el=$('grupo'),nav=(navigator.userAgent.match(/Chrome\/(\d+)/)||[])[1]||'?',s=GRP?.sala;el.innerHTML=`<div class="fal"><h2>A tela do grupo falhou</h2><p>Tire um print desta tela e mande para quem fez o app.</p><code>${esc(falhaG)} | v${window.CRAVOU_V||0} chrome ${nav} | sala ${esc(s?.est||'-')} ${esc(s?.jogo||'-')} | ${GRP?Object.keys(GRP.membros||{}).length:'sem'} pessoas</code><div class="acoes"><button class="bt" id="fR">Tentar de novo</button>${S.grupo?'<button class="bt s" id="fL">Limpar a sala</button><button class="bt s" id="fS">Sair do grupo</button>':''}</div></div>`
  $('fR').onclick=()=>grupo();if($('fL'))$('fL').onclick=()=>manda(()=>NET.put(`grupos/${S.grupo}/sala`,{est:'lobby',jogo:'palavra'})).then(()=>grupo());if($('fS'))$('fS').onclick=()=>sai()}
function grupoTela(){
  const el=$('grupo'),rol=el.scrollTop,cartao=(m,u,h)=>`<span class="cm">${bicho(u||'',m,h,1)}</span>`
  if(!S.grupo){el.innerHTML=`<div class="campo vazio">${PALCO}${[[S.perfil,50,74,'festa'],[{tema:'azul',est:'k17240'},20,60,'feliz'],[{tema:'amarelo',est:'k54050'},80,60,'uau'],[{tema:'rosa',est:'k33133'},50,44,'feliz']].map(([p,x,y,h],i)=>`<div class="jgd" style="left:${x}%;top:${y}%;--i:${i};${rit()}">${cartao(p,'',h)}</div>`).join('')}</div>
    <h2 class="ct">Jogue com a turma</h2><p class="ct">Todo mundo recebe os mesmos desafios. Vejam quem foi melhor no dia ou joguem juntos, ao vivo.</p>${NET.demo?'<p class="dem">Demonstração: os amigos são de mentira até ligarmos o servidor.</p>':''}${erroG==='rede'?'<p class="dem">Sem conexão. Confira a internet.</p>':''}<div class="acoes"><button class="bt" id="gCria">Criar grupo</button><button class="bt s" id="gEntra">Tenho um código</button></div>`
    $('gCria').onclick=()=>abreG('cria');$('gEntra').onclick=()=>abreG('entra');return}
  if(!GRP){el.innerHTML=`<div class="vaz"><div class="giro"></div><p>${erroG?`Sem conexão com o servidor (${esc(erroG)}). Tentando de novo…`:'Entrando no grupo…'}</p><button class="lk" id="gSai">Sair do grupo</button></div>`;$('gSai').onclick=()=>sai();return}
  const s=GRP.sala||{},M=Object.entries(GRP.membros||{}),V=vivos(),pr=s.pr||{},nP=V.filter(([u])=>pr[u]).length,jogo=JOGOS[s.jogo]?s.jogo:'palavra',emJ=s.est==='jogo',L=emJ?juntaP(s,placar(s)):[],fimS=emJ&&acabouSala(s)
  const ord=[...V].sort((a,b)=>(b[0]===EU)-(a[0]===EU)).slice(0,8)
  const noi=!emJ&&emNoite(),NL=noi?listaN():[],minP=noi?Math.max(2,...NL.map(g=>MOD[g]?.min||2)):MOD[jogo]?.min||2,falta=noi&&NL.length<3?'Escolham 3 jogos':nP<minP?nP>1||minP>2?`Precisa de ${minP}`:'Falta gente':''
  el.innerHTML=`<div class="gcab"><div><h2>${esc(GRP.nome||'Grupo')}</h2><span>${V.length} online de ${M.length}</span></div><button id="gMus" class="${S.semMus?'off':''}" aria-label="${S.semMus?'Ligar':'Desligar'} a música"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.200" cy="18" r="3" fill="currentColor"/><circle cx="17.200" cy="16" r="3" fill="currentColor"/></svg></button><button id="gCod" aria-label="Copiar o código ${esc(S.grupo)}"><small>Copiar código</small><b>${esc(S.grupo)}</b></button></div>${guardado?'<button class="bt s fTre" id="gFimT">Sair do treino</button>':NET.demo?'<p class="dem">Demonstração: os amigos são de mentira até ligarmos o servidor.</p>':''}${erroG==='rede'?'<p class="dem">Conexão caiu. Tentando de novo…</p>':''}
  ${emJ&&s.g?.n?blocoN(s,fimS):''}${emJ?`<div class="plac ${fimS?'fim':''}"><h3>${fimS?L[0].pts>0&&L[1]?.pts===L[0].pts?`Empate: ${L.filter(x=>x.pts===L[0].pts).map(x=>esc(nomeP(x))).join(' e ')}`:`${esc(nomeP(L[0]))} ${L[0].par?'venceram':'venceu'}!`:`Valendo: ${JOGOS[s.jogo]?.nome||''}`}</h3>${fimS?podio(L,Date.now()-(grupo.pod===s.n?grupo.podT:Date.now())):''}${L.slice(fimS?3:0).map((x,i)=>`<div class="pl2 ${x.u===EU?'eu':''}" data-u="${esc(x.u)}" style="--i:${i}"><em>${fimS?i+4:''}</em><span class="cm">${camP(x,x.fim?'feliz':'pensa')}</span><div><b>${esc(x.par?nomeP(x):x.m.nome)}</b><div class="br"><i style="width:${Math.round((x.fim?1:MOD[s.jogo]?.bar?.(x.prog)??(x.prog||0))*100)}%"></i></div></div><strong>${x.fim?x.pts:'…'}</strong></div>`).join('')}<div class="acoes">${fimS?(GAL.length&&s.jogo==='desenha'?'<button class="bt s" id="gGal">Ver desenhos</button>':'')+(s.g?.n&&s.g.n.i+1<s.g.n.L.split(',').length?'<button class="bt s" id="gVolta">Encerrar a noite</button>':'<button class="bt" id="gRev">Revanche</button><button class="bt s" id="gVolta">Trocar de jogo</button>'):s.quem?.[EU]&&!s.res?.[EU]?.fim?'<button class="bt" id="gJoga">Entrar na partida</button>':'<p>Esperando todo mundo terminar…</p><button class="bt s" id="gVolta">Encerrar</button>'}</div></div>`
  :`<div class="campo">${PALCO}${ord.map(([u,m],i)=>`<div class="jgd ${pr[u]?'pr':''} ${jaVi.has(u)?'par':'che'} ${pr[u]&&!jaPr.has(u)&&jaVi.has(u)?'agr':''}" data-u="${esc(u)}" style="left:${LUGAR[i][0]}%;top:${LUGAR[i][1]}%;--i:${i};--l:${LUGAR[i][0]<50?-1:1};z-index:${LUGAR[i][1]};${rit()}">${cartao(m,u,pr[u]?'festa':'pensa')}<b>${esc(u===EU?'Você':m.nome)}</b><small>${pr[u]?'Pronto':'Esperando'}</small>${tagDe(u)}</div>`).join('')}</div>
  ${barraR()}<div class="seg md2" id="mdN"><button data-m="1" aria-pressed="${!noi}">Uma partida</button><button data-m="n" aria-pressed="${noi}">Noite de jogos</button></div><div class="rlc"><p>${noi?NL.length<3?`Toquem em ${3-NL.length} ${3-NL.length>1?'jogos':'jogo'}${NL.length?' ou mais':', no mínimo'}. Dá para ir até 5.`:`${NL.length} jogos seguidos. No fim sai o campeão!`:'Escolham o jogo ou deixem na sorte.'}</p><button class="bt s" id="gRol">${noi?'Sortear 4':'Girar roleta'}</button></div><div class="esc ${noi?'noi2':''}" id="esc">${JOGOS_G().map(g=>`<button data-g="${g}" data-o="${noi&&NL.includes(g)?NL.indexOf(g)+1:''}" aria-pressed="${noi?NL.includes(g):g===jogo}" class="${(noi?NL.includes(g):g===jogo)?'on':''}" style="--f:${corDe(g)};--t:${JOGOS[g].txt||'#fff'}"><span class="ar">${JOGOS[g].arte||JOGOS.palavra.arte}</span><b>${ABV(g)}</b>${noi?NL.includes(g)?`<u>${NL.indexOf(g)+1}</u>`:'':g===jogo?'<svg class="ok" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="#fff"/><path d="M8 14.500l4 4 8-9" fill="none" stroke="#157a4c" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button>`).join('')}</div>
  ${noi?(NL.includes('stop')?MOD.stop.ajuste():'')+(NL.includes('impostor')?escTema():''):jogo==='impostor'?escTema():MOD[jogo]?.ajuste?.()||''}${noi?NL.some(g=>TEMDP.includes(g))?ajusteD('stop',nP):'':ajusteD(jogo,nP)}${botaoPal(noi?NL.find(g=>g==='desenha'||g==='impostor'):jogo)}<div class="acoes gac"><button class="bt ${pr[EU]?'s':''}" id="gPr">${pr[EU]?'Não estou pronto':'Estou pronto'}</button><button class="bt ${pr[EU]?'':'s'}" id="gVai" ${falta||!pr[EU]?'disabled':''}>${falta||(noi?`Começar a noite`:`Começar com ${nP}`)}</button></div>`}
  ${emJ?barraR():''}<button class="rkb" id="gRk"><span><b>Ranking do grupo</b><small>Quem manda na turma hoje, na semana e na temporada</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="lk" id="gSai">Sair do grupo</button>`
  MUS.ve();if(fimS&&grupo.pod!==s.n){grupo.pod=s.n;grupo.podT=Date.now()}
  jaVi=new Set(emJ?[]:ord.map(([u])=>u));jaPr=new Set(emJ?[]:Object.keys(pr));if(fimS)talvezCer(s,L)
  el.classList.toggle('par',entrei);entrei=true;el.scrollTop=rol
  const base=`grupos/${S.grupo}/sala`,on1=(id,f)=>{const b=$(id);if(b)b.onclick=f}
  on1('gFimT',fimTreino);on1('gCod',()=>copiaG());on1('gPr',()=>{som(pr[EU]?'tira':'pista');vibra(15);manda(()=>NET.put(`${base}/pr/${EU}`,pr[EU]?null:true))})
  on1('gVai',()=>{const q=Object.fromEntries(V.filter(([u])=>pr[u]).map(([u])=>[u,true]));const Q=Object.keys(q);manda(()=>NET.put(base,noi?comecaNoite(NL,Q):salaDe(jogo,Q)))})
  on1('gVolta',()=>manda(()=>NET.put(base,{est:'lobby',jogo:s.jogo||jogo,pr:{[EU]:true}})));on1('gJoga',()=>{if(SALA.j&&SALA.n===s.n){veio=true;location.hash=SALA.jogo}else comeca(s)})
  let c=0;on1('gSai',e=>{if(!c++){e.target.textContent='Toque de novo para sair';return}sai()})
  $('reac').onclick=e=>{const b=e.target.closest('[data-e]'),t=Date.now();if(!b||t-reT<350)return;reT=t;vibra(12);manda(()=>NET.put(`${base}/reac/${EU}`,{e:b.dataset.e,t:Math.round(agora())}))}
  ligaTema();if(noi?NL.includes('stop'):true)MOD[noi?'stop':jogo]?.ligaAj?.();{const m=$('mdN');if(m)m.onclick=e=>{const k=e.target.dataset.m;if(!k||(k==='n')===noi)return;som('tec');manda(()=>NET.put(`${base}/g/nL`,k==='n'?'':null))}}
  on1('gRol',()=>{som('abre');if(!noi)return sorteiaJ();const L=mistura(JOGOS_G().filter(g=>nP<2||nP>=(MOD[g]?.min||2))).slice(0,4);manda(()=>NET.put(`${base}/g/nL`,L.join(',')))});on1('nPx',e=>{e.currentTarget.disabled=true;avanca()});on1('gGal',veGaleria);on1('gRev',revanche);on1('gPal',abrePal);ligaDp();on1('gMus',()=>{S.semMus=!S.semMus;salva();MUS.ve();som('tec');fala(S.semMus?'Música desligada':'Música ligada',1300);grupo()});const E=$('esc');if(E){E.onclick=e=>{const g=e.target.closest('[data-g]')?.dataset.g;if(g){som('tec');vibra(8);if(noi){const L=[...NL];if(L.includes(g))L.splice(L.indexOf(g),1);else{if(L.length>4)return fala('São no máximo cinco. Tire um antes');L.push(g)}manda(()=>NET.put(`${base}/g/nL`,L.join(',')))}else manda(()=>NET.put(`${base}/jogo`,g))}}}
  on1('gRk',()=>{RK.ab.e='t';location.hash='ranking'})
}
// Copia só as seis letras, para colar direto no campo do código
async function copiaG(){const c=S.grupo;let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch{const t=document.createElement('textarea');t.value=c;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}
  som('pista');vibra(12);fala(ok?`Código ${c} copiado!`:`Anote o código: ${c}`,ok?1800:4500)}
// Quem colar uma mensagem inteira também entra: pega só o código de dentro dela
$('gI').addEventListener('paste',e=>{const i=$('gI');if(i.maxLength!==6)return;const t=(e.clipboardData?.getData('text')||'').trim(),m=t.match(/\b[A-Z]{6}\b/g);e.preventDefault();i.value=(m?m.at(-1):t.replace(/[^A-Za-z]/g,'').slice(0,6)).toUpperCase()})
function abreG(m){$('gT').textContent=m==='cria'?'Criar grupo':'Entrar no grupo';$('gL').textContent=m==='cria'?'Nome do grupo':'Código do grupo';const i=$('gI');i.value='';i.maxLength=m==='cria'?20:6;i.autocapitalize=m==='cria'?'sentences':'characters';i.className=m==='cria'?'':'cod';$('gA').textContent='';$('gN').value=S.perfil.nome;$('gOk').textContent=m==='cria'?'Criar':'Entrar';$('dGr').showModal()
  $('gOk').onclick=async()=>{const n=$('gN').value.trim().slice(0,14),v=i.value.trim();if(!n)return $('gA').textContent='Diga seu nome para os amigos te reconhecerem.';if(!v)return $('gA').textContent=m==='cria'?'Dê um nome ao grupo.':'Digite o código.'
    S.perfil.nome=n;salva();$('gOk').disabled=true;$('gA').textContent='Só um instante…';try{if(m==='cria')await cria2(v.slice(0,20));else{const c=v.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==6)throw Error('nao');await entra(c)}$('dGr').close();som('vence');if(pag==='grupo')grupo()}catch(e){$('gA').textContent=e.message==='nao'?'Não achei esse grupo. Confira as seis letras.':'Não consegui conectar. Confira a internet.'}$('gOk').disabled=false}}
