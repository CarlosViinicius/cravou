// Sala rápida: joga com qualquer pessoa por código, sem mexer no grupo fixo, que fica guardado e volta depois
const nomeSl=()=>{const n=GRP?.nome||'Grupo';return n[0]==='⚡'?`Sala de ${n.slice(1)}`:n},meuGrupo=()=>S.sala?S.grupoF:S.grupo
function solta0(){parar?.();parar=null;clearInterval(pulso);GRP=null;ultN=null;SALA.j=null;jaVi=new Set();jaPr=new Set();entrei=false;erroG=''}
async function entraSala(c){const antes=meuGrupo()||null;if(c===S.grupo)throw Error('ja');if(S.sala)saiSala(1);if(c===antes)throw Error('ja')
  EU=await NET.uid();const n=NET.demo?'⚡Bia':await NET.get(`grupos/${c}/nome`);if(!n)throw Error('nao')
  // Sem grupo fixo e com código de grupo: entra de vez, como sempre foi
  if(!antes&&n[0]!=='⚡')return entra(c)
  await NET.put(`grupos/${c}/membros/${EU}`,{...eu(),visto:NET.demo?Date.now():{'.sv':'timestamp'}});solta0();S.grupoF=antes;S.sala=1;S.salaT=Date.now();S.grupo=c;salva();await liga(c)}
async function criaSala(){const c=codigo();EU=await NET.uid();if(S.sala)saiSala(1);await NET.put(`grupos/${c}/dono`,EU);await NET.put(`grupos/${c}/nome`,('⚡'+(S.perfil.nome||'Alguém')).slice(0,20));await entraSala(c)}
function saiSala(quieto,forcado){const c=S.grupo,so=GRP&&Object.keys(GRP.membros||{}).length<2;if(!forcado&&c&&NET)(async()=>{try{if(so)await NET.del(`grupos/${c}/sala`);await NET.del(`grupos/${c}/membros/${EU}`)}catch{}})()
  solta0();S.grupo=S.grupoF||null;delete S.grupoF;delete S.sala;delete S.salaT;salva();if(quieto)return;if(S.grupo)liga(S.grupo);if(pag==='grupo')grupo();fala(S.grupo?'De volta ao seu grupo':'Você saiu da sala',1800)}
/* Janela com as duas opções juntas: criar ou digitar o código */
function abreSala(g){document.querySelector('#dSala')?.remove();const d=document.createElement('dialog');d.id='dSala';d.setAttribute('aria-labelledby','slT');d.innerHTML=`<button class="x" aria-label="Fechar">×</button><h2 id="slT">Jogar por código</h2><p class="slp">${g?`<b>${esc(JOGOS[g].nome)}</b> com qualquer pessoa que tenha o Cravou.`:'Jogue com qualquer pessoa que tenha o Cravou.'}${meuGrupo()?' Ela não entra no seu grupo.':''}</p>${S.perfil.nome?'':'<label for="slN">Seu nome</label><div class="li"><input id="slN" maxlength="14" autocomplete="off"></div>'}
  <button class="bt slC" id="slC">Criar código</button><p class="slo"><span>ou digite o que recebeu</span></p><form id="slF"><input id="slI" maxlength="6" placeholder="CÓDIGO" aria-label="Código da sala" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="bt" id="slE" disabled>Entrar</button></form><p class="av" id="slA" role="status"></p>`
  document.body.append(d);const i=d.querySelector('#slI'),av=t=>d.querySelector('#slA').textContent=t,trava2=v=>d.querySelectorAll('.bt').forEach(b=>b.disabled=v||b.id==='slE'&&i.value.length!==6)
  d.querySelector('.x').onclick=()=>d.close();d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d)d.close()}
  i.oninput=()=>{i.value=i.value.toUpperCase().replace(/[^A-Z]/g,'');trava2(false);av('')};i.addEventListener('paste',e=>{const t=(e.clipboardData?.getData('text')||'').trim(),m=t.match(/\b[A-Z]{6}\b/g);e.preventDefault();i.value=(m?m.at(-1):t.replace(/[^A-Za-z]/g,'').slice(0,6)).toUpperCase();trava2(false)})
  const faz=async f=>{const n=d.querySelector('#slN');if(n){const v=n.value.trim().slice(0,14);if(!v){av('Diga seu nome para a outra pessoa te reconhecer.');return n.focus()}S.perfil.nome=v;salva()}trava2(true);av('Só um instante…');try{await f();d.close();som('vence');vibra([15,30,20]);if(g&&JOGOS_G().includes(g)&&GRP?.sala?.est!=='jogo')manda(()=>NET.put(`grupos/${S.grupo}/sala/jogo`,g));location.hash==='#grupo'?grupo():location.hash='grupo'}catch(e){av(e.message==='nao'?'Não achei essa sala. Confira as seis letras.':e.message==='ja'?'Você já está nela.':'Não consegui conectar. Confira a internet.');trava2(false)}}
  d.querySelector('#slC').onclick=()=>faz(criaSala);d.querySelector('#slF').onsubmit=e=>{e.preventDefault();if(i.value.length===6)faz(()=>entraSala(i.value))};d.showModal()}
// Enquanto está sozinho na sala, o código aparece grande
const codGrande=()=>`<button class="slG" id="slG" aria-label="Copiar o código ${esc(S.grupo)}"><small>Passe este código para quem vai jogar</small><span>${[...S.grupo].map((x,i)=>`<i style="--i:${i}">${x}</i>`).join('')}</span><b>Copiar código</b></button>`
// Ficou esquecida: depois de três horas sem abrir, volta sozinho para o grupo
function salaVelha(){if(S.sala&&(!S.grupo||NET.demo||Date.now()-(S.salaT||0)>108e5)){const c=S.grupo;if(!NET.demo&&c)NET.uid().then(u=>NET.del(`grupos/${c}/membros/${u}`)).catch(()=>{});S.grupo=S.grupoF||null;delete S.grupoF;delete S.sala;delete S.salaT;salva()}}
setInterval(()=>{if(S.sala&&GRP&&!document.hidden){S.salaT=Date.now();salva()}},6e4)

/* Dentro de cada jogo: escolher entre o grupo fixo e uma pessoa por código */
const nomeMeuG=()=>S.sala?'Voltar para o grupo e jogar com a turma':GRP?.nome&&S.grupo?GRP.nome:'Jogar com a turma'
function vaiGrupo(g){if(S.sala){const c=S.grupoF;saiSala(1);if(c)liga(c)}const poe2=n=>{if(GRP&&S.grupo){if(GRP.sala?.est!=='jogo'&&JOGOS_G().includes(g))manda(()=>NET.put(`grupos/${S.grupo}/sala/jogo`,g))}else if(n)setTimeout(()=>poe2(n-1),300)};poe2(12);location.hash==='#grupo'?grupo():location.hash='grupo';fala('Toque em Estou pronto e chame a turma',2600)}
function comQuem(g){const G=meuGrupo(),sala=S.sala&&S.grupo;document.querySelector('#dQm')?.remove();const d=document.createElement('dialog');d.id='dQm';d.setAttribute('aria-labelledby','qmT');const op=(k,ic,t,x,c)=>`<button data-k="${k}" class="${c||''}">${ic}<span><b>${t}</b><small>${x}</small></span></button>`
  d.innerHTML=`<button class="x" aria-label="Fechar">×</button><h2 id="qmT">Jogar com quem?</h2><p class="slp">${esc(JOGOS[g].nome)}</p><div class="qmL">${sala?op('s',ICS.raio,esc(nomeSl()),'Continuar na sala em que você está','p1'):''}${op('c',ICS.raio,sala?'Outro código':'Por código','Com qualquer pessoa, sem entrar no grupo',sala?'':'p1')}${G?op('g',ICS.gente,'Meu grupo',esc(nomeMeuG())):op('n',ICS.gente,'Criar um grupo','Turma fixa, com ranking')}</div>`
  document.body.append(d);d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d||e.target.closest('.x'))return d.close();const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;som('abre');vibra(10);d.close();if(k==='c')abreSala(g);else if(k==='g')vaiGrupo(g);else if(k==='n')location.hash='grupo';else{if(GRP&&GRP.sala?.est!=='jogo')manda(()=>NET.put(`grupos/${S.grupo}/sala/jogo`,g));location.hash='grupo'}};d.showModal()}
$('bAmg').onclick=()=>comQuem(tela)
// Na tela inicial: quem recebeu um código entra por aqui
$('bCdC').onclick=()=>{som('tec');S.sala?location.hash='grupo':abreSala()}
function pintaCdC(){const b=$('bCdC').querySelector('span');if(b)b.textContent=S.sala?'Voltar para a sala':'Tenho um código para jogar'}
