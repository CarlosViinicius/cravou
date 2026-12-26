// Jogos novos: caça-palavras, roda de letras, craque em emojis e ligue os clubes
const cap=t=>t.length<4?t.toUpperCase():t.replace(/^./,c=>c.toUpperCase())
const nome1=(t,todos)=>todos?t.split(' ').map(w=>/^d[aeo]s?$/.test(w)?w:w.replace(/^./,c=>c.toUpperCase())).join(' '):cap(t)
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const letras=t=>limpa(t).replace(/[^a-z]/g,'')
const doDia=(L,d,passo=1,ini=0)=>d==null?sorte(L.length):mod(d*passo+ini,L.length)
function registra(g,info,secao,m){JOGOS[g]=info;MOD[g]=m;DIARIOS.push(g);SECOES.find(x=>x[0]===secao)[1].push(g)}
// Terminou: guarda, comemora e mostra o resultado
function fechou(ms=900){conta();salva();termina(j,ms)}
const casca=(topo,meio,pe='')=>{$('adv').innerHTML=`<div class="linha" id="topo">${topo}</div><div id="meio">${meio}</div><div id="pe">${pe}</div>`}
const verRes=()=>{$('pe').innerHTML='<div class="acoes"><button class="bt" id="bRes">Ver resultado</button></div>';$('bRes').onclick=()=>j.sala?(location.hash='grupo'):mostraFim()}
const treme=e=>{if(!e)return;e.classList.remove('erro');e.offsetWidth;e.classList.add('erro')}
const bolinhas=(n,tot,f=()=>'')=>Array.from({length:tot},(_,i)=>`<i class="pp ${i<n?'on':''} ${f(i)}"></i>`).join('')

/* ---------- Caça-palavras ---------- */
{const N=10,LUZ=['#1c9a62','#f0b429','#2f6fd0','#d8423a','#8b55c4','#e0703a','#1593a5','#c23d80']
let tempo,ini=null
function grade(P){
  for(;;){const g=Array(N*N).fill(''),pos=[]
    const ok=[...P].sort((a,b)=>b.length-a.length).every(w=>{for(let t=0;t<150;t++){const[dx,dy]=[[1,0],[0,1],[1,1],[1,-1]][sorte(4)],x=sorte(N),y=sorte(N),fx=x+dx*(w.length-1),fy=y+dy*(w.length-1)
      if(fx<0||fx>=N||fy<0||fy>=N)continue;const c=[...w].map((_,i)=>(y+dy*i)*N+x+dx*i);if(c.every((k,i)=>!g[k]||g[k]===w[i])){c.forEach((k,i)=>g[k]=w[i]);pos.push([w,c[0],c.at(-1)]);return true}}return false})
    if(ok)return{g:g.map(c=>c||'aeiourstlmncpdbg'[sorte(16)]).join(''),pos:P.map(w=>pos.find(p=>p[0]===w).slice(1))}}
}
const linha=(a,b)=>{const ax=a%N,ay=a/N|0,bx=b%N,by=b/N|0,dx=bx-ax,dy=by-ay,n=Math.max(Math.abs(dx),Math.abs(dy));if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return null;return Array.from({length:n+1},(_,i)=>(ay+Math.sign(dy)*i)*N+ax+Math.sign(dx)*i)}
const traco=(a,b,c,k='')=>`<line class="${k}" x1="${a%N+.5}" y1="${(a/N|0)+.5}" x2="${b%N+.5+(a===b?.001:0)}" y2="${(b/N|0)+.5}" stroke="${c}"/>`
const hora=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`
registra('caca',{nome:'Caça-palavras',sub:'Ache as oito do tema',cor:'#6b3fa0',txt:'#fff',arte:`<svg class="ac" viewBox="0 0 150 96" aria-hidden="true"><line x1="37" y1="24" x2="113" y2="24"/><line x1="62" y1="24" x2="62" y2="74" style="animation-delay:.6s;stroke:#1c9a62"/><g fill="#fff" font-size="21" font-weight="800" text-anchor="middle">${['GOLA','TARS','REMO'].map((l,y)=>[...l].map((c,x)=>`<text x="${37+x*25.3}" y="${31+y*25}">${c}</text>`).join('')).join('')}</g></svg>`},'Palavras',{
  itens:p=>[p.tema],
  cria(d){const N=TEMAS_PAL.map(x=>x.t),i=d==null?N.indexOf(inedito('caca',N)[0]):doDia(TEMAS_PAL,d,11,3),P=mistura(TEMAS_PAL[i].p).slice(0,8),G=grade(P.map(letras));return{tema:TEMAS_PAL[i].t,w:P,g:G.g,pos:G.pos,seg:0}},
  venceu:p=>p.p.length===p.w.length,fim:p=>p.p.length===p.w.length,resp:p=>p.tema,
  pontos:p=>p.p.length===p.w.length?Math.max(50,100-Math.max(0,p.seg-45)/5):p.p.length*5,prog:p=>p.p.length/p.w.length,
  texto:p=>p.p.length===p.w.length?`Você achou as ${p.w.length} palavras em ${hora(p.seg)}.`:`Você achou ${p.p.length} de ${p.w.length} palavras.`,
  arteFim:p=>`<strong>${esc(p.tema)}</strong>`,
  ajuda:'<p>Ache as oito palavras do tema. Elas podem estar deitadas, em pé ou na diagonal.</p><p>Arraste o dedo da primeira até a última letra, ou toque na primeira e depois na última. Quanto mais rápido, mais pontos.</p>',
  sai(){clearInterval(tempo)},
  monta(){
    const f=fim('caca',j);casca(`<b class="tm">${esc(j.tema)}</b><b id="rl">${hora(j.seg)}</b>`,`<div class="gc" id="gc"><svg viewBox="0 0 ${N} ${N}" id="gl"></svg>${[...j.g].map((c,i)=>`<span data-c="${i}">${c}</span>`).join('')}</div><div class="wl" id="wl"></div>`)
    ini=null;this.pinta();if(f)return verRes()
    $('pe').innerHTML='<div class="acoes"><button class="bt i-band fuga" id="bDes3">Desistir</button></div>';let c=0;$('bDes3').onclick=e=>{if(!c++){e.target.textContent='Toque de novo para desistir';return}clearInterval(tempo);j.desistiu=true;this.pinta();fechou(1400)}
    clearInterval(tempo);tempo=setInterval(()=>{if(document.hidden||document.querySelector('dialog[open]'))return;j.seg++;$('rl').textContent=hora(j.seg);if(j.seg%5===0)salva()},1000)
    const G=$('gc'),cel=e=>{const b=G.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*N|0,y=(e.clientY-b.top)/b.height*N|0;return x<0||y<0||x>=N||y>=N||e.clientX<b.left||e.clientY<b.top?null:y*N+x};let a=null,b=null,arr=false
    const tenta=(x,y)=>{const L=x!=null&&y!=null&&linha(x,y);if(!L||L.length<3)return false;const t=L.map(i=>j.g[i]).join(''),v=[...t].reverse().join(''),k=j.w.findIndex((w,i)=>!j.p.includes(i)&&(letras(w)===t||letras(w)===v));if(k<0)return false
      j.p.push(k);j.pos[k]=[x,y];vibra([15,30,15]);toca([[523+j.p.length*45,0,.09],[784+j.p.length*45,.09,.14]]);this.pinta(k);if(fim('caca',j)){clearInterval(tempo);fechou(1200)}else salva();return true}
    G.onpointerdown=e=>{if(fim('caca',j))return;a=cel(e);b=a;arr=false;G.setPointerCapture(e.pointerId);this.previa(ini??a,a)}
    G.onpointermove=e=>{if(a==null)return;const n=cel(e);if(n!=null&&n!==b){b=n;arr=true;if(linha(a,b)){this.previa(a,b);vibra(5)}}}
    G.onpointerup=()=>{if(a==null)return;if(arr){if(!tenta(a,b))this.previa();ini=null}else if(ini!=null&&ini!==a){if(!tenta(ini,a))this.previa();ini=null}else{ini=a;this.previa(a,a)}a=null}
    G.onpointercancel=()=>{a=null;this.previa()}
  },
  previa(a,b){$('gl').querySelector('.pv')?.remove();if(a!=null&&linha(a,b))$('gl').insertAdjacentHTML('beforeend',traco(a,b,'var(--on)','pv'))},
  pinta(novo){const des=j.desistiu;$('gl').innerHTML=j.w.map((w,i)=>j.p.includes(i)?traco(...j.pos[i],LUZ[i%8],i===novo?'nv':''):des?traco(...j.pos[i],'#8d8a96','nv'):'').join('')
    $('wl').innerHTML=j.w.map((w,i)=>`<span class="${j.p.includes(i)?'ok':''} ${i===novo?'nv':''}" style="--c:${LUZ[i%8]}">${esc(w)}</span>`).join('')}
})}

/* ---------- Emojis ---------- */
const LAMP='<svg class="lp" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4.200 12.600c.9.700 1.400 1.600 1.400 2.600h5.600c0-1 .5-1.900 1.400-2.600A7 7 0 0 0 12 2z"/><path d="M9.500 19h5M10.500 21.500h3" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" fill="none"/></svg>'
const bLamp=(t,n,tot=3)=>`<button class="bt s lampada ${n?'ac':''}" id="bDica">${LAMP}<span>${t}</span><i class="dt">${Array.from({length:tot},(_,i)=>`<u class="${i<n?'on':''}"></u>`).join('')}</i></button>`
function jogoEmoji(g,LISTA,info,secao,ajuda){
  const R=5,FAC=LISTA.map((_,i)=>i).filter(i=>LISTA[i].n===1),MED=LISTA.map((_,i)=>i).filter(i=>LISTA[i].n===2);let bk=[],sl=[],oc=false,parou=null
  const cap=t=>nome1(t,g==='emofut'),porque=x=>x.q||(cap(x.r)+': '+x.c[0].toLowerCase()+x.c.slice(1))
  // Quatro fáceis e a última um pouco mais difícil
  const acha=(L,n)=>inedito(g,L.map(i=>LISTA[i].r),n).map(r=>LISTA.findIndex(x=>x.r===r)),bloco=(L,d,n,s)=>{const B=Math.floor(L.length/n);return comSemente(Math.floor(d/B)*7+s,()=>mistura([...L])).slice(mod(d,B)*n).slice(0,n)}
  registra(g,info,secao,{itens:p=>p.r.map(i=>LISTA[i].r),
  cria:d=>({r:d==null?[...acha(FAC,R-1),...acha(MED,1)]:[...bloco(FAC,d,R-1,900),...bloco(MED,d,1,930)],aj:[],dc:0,v:3}),
  venceu:p=>p.p.length===R&&p.p.filter(x=>x>0).length>=3,fim:p=>p.p.length===R,resp:p=>`${p.p.filter(x=>x>0).length} de ${R} emojis`,
  pontos:p=>p.p.reduce((a,b)=>a+b,0),prog:p=>p.p.length/R,
  texto:p=>`Você acertou ${p.p.filter(x=>x>0).length} de ${R}.`,arteFim:p=>`<div class="ef">${p.r.map((i,k)=>`<div class="${p.p[k]>0?'':'fa'}"><em>${LISTA[i].e}</em><span>${esc(cap(LISTA[i].r))}${LISTA[i].q?`<small>${esc(LISTA[i].q)}</small>`:''}</span></div>`).join('')}</div>`,
  copia:p=>p.p.map(x=>x>=20?'🟩':x>0?'🟨':'⬛').join(''),ajuda,
  monta(){
    parou=null;if(fim(g,j)){casca('<span>Você já fez os cinco</span>',this.arteFim(j));return verRes()}
    const k=j.p.length,x=LISTA[j.r[k]],W=x.r.split(' ');oc=false;j.dc??=0
    // banco de letras: as da resposta e poucas a mais, sempre as mesmas para esta rodada
    bk=comSemente(j.r[k]*31+7,()=>{const L=[...letras(x.r)].map(l=>({l,u:false})),ext=Math.min(x.n+1,Math.max(0,24-L.length));for(let i=0;i<ext;i++)L.push({l:'aeiosrtnlmcdp'[sorte(13)],u:false,ex:1});return mistura(L)});sl=[...letras(x.r)].map(()=>null)
    let n=0;casca(`<span class="tp">${esc(x.t)}</span><span>${bolinhas(k,R,i=>i<k?j.p[i]>0?'ce':'ea':'')}</span>`,`<div class="emo">${x.e}</div><p class="fr2" id="fr2" ${j.dc?'':'hidden'}>${LAMP}<span>${esc(x.c)}</span></p><div class="slo" id="slo">${W.map(w=>`<span class="pa">${[...letras(w)].map(()=>`<button data-s="${n++}"></button>`).join('')}</span>`).join('')}</div>`,`<div class="bnc" id="bnc"></div><div class="acoes" id="acE"></div>`)
    ;(j.aj||[]).forEach(i=>this.revela(i));this.pinta();this.botoes()
    $('slo').onclick=e=>{const i=e.target.dataset.s;if(i!=null&&sl[i]&&!sl[i].fx&&!oc){bk[sl[i].b].u=false;sl[i]=null;som('tira');this.pinta()}}
    $('bnc').onclick=e=>{const b=e.target.dataset.b;if(b!=null)this.poe(+b)}
  },
  // Lâmpada: primeiro uma frase, depois tira as letras que sobram, depois põe letra certa
  botoes(){$('acE').innerHTML=bLamp(['Dica: uma frase','Dica: tirar letras','Dica: uma letra'][Math.min(2,j.dc)],Math.min(3,j.dc))+'<button class="bt s i-pula" id="bPula">Pular</button>'
    $('bDica').onclick=()=>this.dica();$('bPula').onclick=()=>{if(!oc)this.passa(0,LISTA[j.r[j.p.length]])}},
  dica(){if(oc)return;const n=j.dc++;som('pista');vibra(12)
    if(n===0)$('fr2').hidden=false
    else if(n===1){sl=sl.map(s=>{if(s&&bk[s.b].ex){bk[s.b].u=false;return null}return s});$('bnc').querySelectorAll('button').forEach((b,i)=>bk[i].ex&&b.classList.add('xo'))}
    else{const i=sl.findIndex((s,i)=>!j.aj.includes(i));if(i<0)return;j.aj.push(i);this.revela(i)}
    salva();this.botoes();if(n===1){const J=j;setTimeout(()=>{if(j===J&&tela===g&&!parou&&$('bnc'))this.pinta()},330)}else{this.pinta();this.confere()}},
  revela(i){const l=letras(LISTA[j.r[j.p.length]].r)[i];if(sl[i])bk[sl[i].b].u=false;let b=bk.findIndex(x=>x.l===l&&!x.u&&!x.ex);if(b<0){const s=sl.findIndex(s=>s&&!s.fx&&bk[s.b].l===l&&!bk[s.b].ex);b=sl[s].b;sl[s]=null}bk[b].u=true;sl[i]={b,fx:true}},
  poe(b){if(oc||bk[b].u||bk[b].ex&&j.dc>1)return;const i=sl.indexOf(null);if(i<0)return;bk[b].u=true;sl[i]={b,nv:1};som('tec');vibra(8);this.pinta();sl[i].nv=0;this.confere()},
  tira(){const i=sl.findLastIndex(s=>s&&!s.fx);if(i>=0&&!oc){bk[sl[i].b].u=false;sl[i]=null;som('tira');this.pinta()}},
  tecla(l){const b=bk.findIndex(x=>x.l===l&&!x.u&&!(x.ex&&j.dc>1));b<0?treme($('bnc')):this.poe(b)},
  segue(){if(parou){const f=parou;parou=null;f()}},
  pinta(){$('slo').querySelectorAll('button').forEach((e,i)=>{const s=sl[i];e.textContent=s?bk[s.b].l:'';e.className=s?(s.fx?'fx':'d')+(s.nv?' nv':''):'';e.setAttribute('aria-label',s?bk[s.b].l:'vazio')});$('bnc').innerHTML=bk.map((x,i)=>x.ex&&j.dc>1?'':`<button data-b="${i}" ${x.u?'disabled':''}>${x.l}</button>`).join('')},
  confere(){if(sl.includes(null))return;const x=LISTA[j.r[j.p.length]];if(sl.map(s=>bk[s.b].l).join('')===letras(x.r))return this.passa(Math.max(5,20-j.dc*5),x)
    oc=true;som('erro');vibra(60);treme($('slo'));setTimeout(()=>{if(tela!==g)return;oc=false;sl=sl.map(s=>{if(s.fx)return s;bk[s.b].u=false;return null});this.pinta()},550)},
  // Mostra a resposta com o porquê e espera o toque em Próximo
  passa(pt,x){oc=true;j.p.push(pt);j.aj=[];j.dc=0;const eu=j,ult=fim(g,j);if(pt){$('slo').classList.add('ganhou');toca([[523,0,.08],[659,.08,.08],[784,.16,.16]]);vibra([20,30,20]);fala(`+${pt} pontos`,1100)}else som('perde')
    if(ult)conta();salva()
    $('fr2').hidden=true;$('slo').insertAdjacentHTML('afterend',`<div class="pq ${pt?'':'nao'}">${pt?'':`<b>Era ${esc(cap(x.r))}</b>`}<p>${esc(porque(x))}</p></div>`);if(!pt)$('slo').hidden=true;$('bnc').hidden=true
    $('acE').innerHTML=`<button class="bt i-seta" id="bSeg">${ult?j.sala?'Terminar':'Ver resultado':'Próximo'}</button>`;$('bSeg').onclick=()=>this.segue()
    parou=()=>{if(j!==eu||tela!==g)return;if(ult)termina(j,300);else{this.monta();$('meio').classList.add('troca')}}
    if(ult&&j.sala)setTimeout(()=>this.segue(),1500)}
})
addEventListener('keydown',e=>{if(tela!==g||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;if(parou){if(e.key==='Enter'){e.preventDefault();MOD[g].segue()}return}if(fim(g,j))return;if(e.key==='Backspace')MOD[g].tira();else if(/^[a-zç]$/i.test(e.key))MOD[g].tecla(limpa(e.key))})}
const AJE='<p>Descubra o que os emojis querem dizer e monte a resposta tocando nas letras. São cinco por partida: quatro fáceis e uma mais difícil. Você joga quantas quiser.</p><p>Cada acerto vale 20 pontos. A lâmpada ajuda três vezes: uma frase, menos letras e uma letra certa. Cada ajuda tira 5. Tocou errado? Toque na letra de cima para devolver.</p>'


/* ---------- Roda de letras ---------- */
{const T=()=>RODAS.find(x=>x.b===j.b),plano=x=>x.W.map(p=>limpa(p.t));let L=[],sel=[],tap=false,oc=false,ord=null
const celulas=p=>[...p.t].map((_,i)=>p.d?`${p.x},${p.y+i}`:`${p.x+i},${p.y}`)
registra('roda',{nome:'Roda de letras',sub:'Ligue e forme palavras',cor:'#ffd257',txt:'#17161b',arte:'<svg class="arR" viewBox="0 0 150 96" aria-hidden="true"><circle cx="75" cy="48" r="44" fill="#fff"/><path class="tr" d="M75 18L104 44L88 76" fill="none" stroke="#f0652f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><g font-size="19" font-weight="800" text-anchor="middle"><circle cx="75" cy="18" r="13" fill="#f0652f"/><text x="75" y="25" fill="#fff">G</text><circle cx="104" cy="44" r="13" fill="#f0652f"/><text x="104" y="51" fill="#fff">O</text><circle cx="88" cy="76" r="13" fill="#f0652f"/><text x="88" y="83" fill="#fff">L</text><text x="57" y="81" fill="#17161b">A</text><text x="47" y="51" fill="#17161b">R</text></g></svg>'},'Palavras',{
  itens:p=>[p.b],
  cria(d){const B=RODAS.map(x=>x.b);return{b:d==null?inedito('roda',B)[0]:B[mod(d*67+13,B.length)],ex:[],rv:[],dc:0}},
  venceu:p=>!p.desistiu&&p.p.length>=RODAS.find(x=>x.b===p.b).W.length,fim:p=>!!p.desistiu||p.p.length>=RODAS.find(x=>x.b===p.b).W.length,resp:p=>p.b,
  pontos:p=>{const t=RODAS.find(x=>x.b===p.b).W.length;return Math.max(p.p.length===t?20:0,Math.round(p.p.length/t*100)-Math.max(0,p.dc-Math.floor(p.ex.length/3))*8)},
  prog:p=>p.p.length/RODAS.find(x=>x.b===p.b).W.length,
  texto:p=>`Você achou ${p.p.length} de ${RODAS.find(x=>x.b===p.b).W.length} palavras${p.ex.length?` e mais ${p.ex.length} ${p.ex.length===1?'extra':'extras'}`:''}.`,
  arteFim:p=>`<div class="wl">${RODAS.find(x=>x.b===p.b).W.map(w=>`<span class="${p.p.includes(limpa(w.t))?'ok':''}" style="--c:var(--ok);text-decoration:none">${esc(w.t)}</span>`).join('')}</div>`,
  ajuda:'<p>Passe o dedo pelas letras da roda para formar palavras. Também dá para tocar uma por uma e depois tocar na palavra.</p><p>As certas caem na cruzadinha. Quem completa tudo ganha 100 pontos.</p><p>Achou uma palavra que existe mas não está na cruzadinha? É extra: a cada três, você ganha uma dica de graça. As outras dicas tiram 8 pontos.</p>',
  monta(){
    const x=T(),f=fim('roda',j),V=new Map();oc=false;sel=[];tap=false
    if(!ord||ord.b!==j.b)ord={b:j.b,o:comSemente(j.b.length*97+j.b.charCodeAt(0),()=>mistura([...j.b].map((_,i)=>i)))};L=ord.o
    x.W.forEach(p=>{const w=limpa(p.t);celulas(p).forEach((c,i)=>V.set(c,w[i]))})
    casca(`<span><b id="rdN">${j.p.length}</b> de ${x.W.length} palavras</span><span class="rdx" id="rdX"></span>`,`<div class="cz" style="--w:${x.w};--h:${x.h}">${[...V].map(([c,l])=>{const[a,b]=c.split(',');return`<i data-c="${c}" data-l="${l}" style="grid-column:${+a+1};grid-row:${+b+1}"></i>`}).join('')}</div>`,
      f?'':`<button class="fala2" id="rdP" aria-live="polite"></button><div class="rda" id="rda"><svg viewBox="0 0 200 200" aria-hidden="true"><polyline id="rdL" points=""/></svg>${L.map((i,k)=>`<b data-i="${i}" style="${ptR(k,L.length)}">${j.b[i]}</b>`).join('')}<button id="rdM" aria-label="Misturar as letras"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3c5 0 6 10 11 10h4M3 17h3c2 0 3-1.500 4-3.300M13.500 9c.9-1.200 2-2 3.500-2h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg></button></div><div class="acoes"><button class="bt s lampada" id="bDica">${LAMP}<span>Dica</span></button><button class="bt i-band fuga" id="bDes4">Desistir</button></div>`)
    this.pinta();if(f)return verRes()
    const R=$('rda'),letra=e=>{const r=R.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*200,Y=(e.clientY-r.top)/r.height*200;let m=null,md=27;L.forEach((i,k)=>{const[a,b]=xyR(k,L.length),d=Math.hypot(a-X,b-Y);if(d<md){md=d;m=i}});return m}
    let baixo=false,andou=false
    R.onpointerdown=e=>{if(oc||e.target.closest('#rdM'))return;const i=letra(e);if(i==null)return;e.preventDefault();try{R.setPointerCapture(e.pointerId)}catch{}baixo=true;andou=false
      if(tap&&sel.at(-1)===i){baixo=false;return this.manda()}if(!tap)sel=[];this.liga(i)}
    R.onpointermove=e=>{if(!baixo)return;const i=letra(e);if(i!=null&&i!==sel.at(-1)){if(!andou&&tap&&sel.length>1&&!sel.includes(i)){}andou=true;tap=false;if(sel.at(-2)===i){sel.pop();som('tira');this.traco()}else this.liga(i)}this.traco(e)}
    R.onpointerup=R.onpointercancel=()=>{if(!baixo)return;baixo=false;if(andou&&sel.length>1)this.manda();else{tap=true;this.traco()}}
    $('rdP').onclick=()=>this.manda();$('rdM').onclick=()=>{if(oc)return;som('tec');vibra(12);sel=[];tap=false;const v=[...L];do ord.o=mistura([...L]);while(ord.o.join()===v.join());L=ord.o;R.querySelectorAll('b').forEach(b=>b.style.cssText=ptR(L.indexOf(+b.dataset.i),L.length));this.traco()}
    $('bDica').onclick=()=>this.dica();let c=0;$('bDes4').onclick=e=>{if(!c++){e.target.textContent='Desistir mesmo?';return}j.desistiu=true;this.monta();document.querySelectorAll('.cz i:not(.on)').forEach(x=>{x.textContent=x.dataset.l;x.className='on nao'});fechou(1500)}
  },
  liga(i){if(sel.includes(i))return;sel.push(i);toca([[380+sel.length*55,0,.05]]);vibra(8);this.traco()},
  traco(e){const P=$('rdL');if(!P)return;const n=L.length,A=sel.map(i=>xyR(L.indexOf(i),n).join());if(e&&sel.length){const r=$('rda').getBoundingClientRect();A.push([((e.clientX-r.left)/r.width*200).toFixed(1),((e.clientY-r.top)/r.height*200).toFixed(1)].join())}
    P.setAttribute('points',A.join(' '));$('rda').querySelectorAll('b').forEach(b=>b.classList.toggle('on',sel.includes(+b.dataset.i)));const p=$('rdP');p.textContent=sel.map(i=>j.b[i]).join('');p.className='fala2'+(sel.length?' on':'')},
  // Preenche a cruzadinha com o que já foi achado ou revelado
  pinta(nova){const x=T(),on=new Map();x.W.forEach(p=>{const w=limpa(p.t);if(j.p.includes(w))celulas(p).forEach((c,i)=>on.set(c,w===nova?i:-1))})
    document.querySelectorAll('.cz i').forEach(e=>{const k=on.get(e.dataset.c),r=j.rv.includes(e.dataset.c);if(k!=null){e.textContent=e.dataset.l;e.className='on'+(k>=0?' nv':'');if(k>=0)e.style.setProperty('--i',k)}else if(r){e.textContent=e.dataset.l;e.className='rv1'}})
    $('rdN').textContent=j.p.length;const g=Math.floor(j.ex.length/3)-j.dc;$('rdX').innerHTML=`Extras ${bolinhas(j.ex.length%3,3)}`;const b=$('bDica');if(b)b.querySelector('span').textContent=g>0?`Dica grátis (${g})`:'Dica'},
  manda(){const w=sel.map(i=>j.b[i]).join(''),x=T(),p=$('rdP'),lim=(c,ms)=>{oc=true;p.classList.add(c);setTimeout(()=>{oc=false;if(tela==='roda'&&$('rdP')){sel=[];tap=false;this.traco()}},ms)}
    if(w.length<2){sel=[];tap=false;return this.traco()}
    if(j.p.includes(w)){fala('Essa você já achou',1200);x.W.forEach(q=>{if(limpa(q.t)===w)celulas(q).forEach(c=>{const e=document.querySelector(`.cz [data-c="${c}"]`);e.classList.remove('nv');e.offsetWidth;e.classList.add('nv')})});return lim('ja',350)}
    if(plano(x).includes(w))return this.acha(w,lim)
    if(x.x.includes(w)){if(j.ex.includes(w)){fala('Essa extra você já achou',1200);return lim('ja',350)}j.ex.push(w);salva();toca([[660,0,.07],[880,.07,.1]]);vibra(15);fala(j.ex.length%3?'Palavra extra!':'Três extras: ganhou uma dica!',1500);this.pinta();return lim('ext',420)}
    som('erro');vibra(40);treme(p);lim('nao',380)},
  acha(w,lim){j.p.push(w);toca([[523,0,.07],[659,.07,.07],[784,.14,.12]]);vibra([15,25,15]);this.pinta(w);lim?.('sim',420);this.junta()
    if(fim('roda',j)){oc=true;fechou(900)}else salva()},
  // Palavra que ficou completa só com letras de outras e de dicas também vale
  junta(){const x=T(),tem=c=>{const e=document.querySelector(`.cz [data-c="${c}"]`);return e&&e.className&&e.textContent};for(const p of x.W){const w=limpa(p.t);if(!j.p.includes(w)&&celulas(p).every(tem)){j.p.push(w);this.pinta(w)}}},
  dica(){if(oc)return;const x=T(),F=x.W.filter(p=>!j.p.includes(limpa(p.t))).sort((a,b)=>a.t.length-b.t.length);const p=F[0];if(!p)return;const c=celulas(p).find(c=>{const e=document.querySelector(`.cz [data-c="${c}"]`);return!e.textContent});if(!c)return
    j.rv.push(c);j.dc++;som('pista');vibra(12);this.pinta();this.junta();if(fim('roda',j)){oc=true;fechou(900)}else salva()}
})
const xyR=(k,n)=>{const a=-Math.PI/2+k/n*Math.PI*2;return[+(100+70*Math.cos(a)).toFixed(1),+(100+70*Math.sin(a)).toFixed(1)]}
const ptR=(k,n)=>{const[a,b]=xyR(k,n);return`left:${a/2}%;top:${b/2}%`}
addEventListener('keydown',e=>{if(tela!=='roda'||e.ctrlKey||e.metaKey||oc||document.querySelector('dialog[open]')||!j||fim('roda',j)||!$('rda'))return;const M=MOD.roda;if(e.key==='Enter'&&sel.length){e.preventDefault();M.manda()}else if(e.key==='Backspace'){sel.pop();M.traco()}else{const l=limpa(e.key);if(/^[a-z]$/.test(l)){const i=L.find(i=>j.b[i]===l&&!sel.includes(i));if(i!=null){tap=true;M.liga(i)}}}})
}

// 3, 2, 1 na tela
function contagem(cb){const d=document.createElement('div');d.className='cont';document.body.append(d);let n=3;const p=()=>{if(!n){d.remove();toca([[880,0,.2]]);return cb()}d.innerHTML=`<b>${n}</b>`;toca([[440,0,.09]]);vibra(20);n--;setTimeout(p,700)};p()}

/* ---------- Ligue os clubes ---------- */
{const R=5,VID=3;let oc=false
const quemPassou=(a,b)=>CRAQUES.filter(c=>c.clubes.includes(a)&&c.clubes.includes(b)).map(c=>c.nome)
// Passagens que as fontes contam de jeitos diferentes: não entram como resposta errada
const DUVIDA={Edmundo:'Parma','Bruno Henrique':'Cruzeiro',Bebeto:'Bahia'}
// Só clubes conhecidos: por onde passaram pelo menos quatro craques
let PARES;const pares=()=>{if(PARES)return PARES;const T=TIMES.filter((_,i)=>VEZES[i]>=4);PARES=[];T.forEach((a,i)=>T.slice(i+1).forEach(b=>{if(quemPassou(a,b).length)PARES.push([a,b])}));return PARES}
// Um certo e três que passaram só por um dos dois
const nomes4=([a,b])=>{const ok=quemPassou(a,b),so=CRAQUES.filter(c=>!ok.includes(c.nome)&&![a,b].includes(DUVIDA[c.nome])),um=mistura(so.filter(c=>c.clubes.includes(a)||c.clubes.includes(b))),re=mistura(so.filter(c=>!um.includes(c)));return mistura([ok[sorte(ok.length)],...[...um,...re].slice(0,3).map(c=>c.nome)])}
registra('ligue',{nome:'Ligue os clubes',sub:'Quem jogou nos dois?',cor:'#0f6b4f',txt:'#fff',arte:'<svg class="al2" viewBox="0 0 150 96" aria-hidden="true"><path class="lg" d="M46 48h58" stroke="#f0b429" stroke-width="6" stroke-linecap="round"/><g><path d="M14 22h42v26c0 13-10 19-21 25-11-6-21-12-21-25z" fill="#fff"/><path d="M35 22h21v26c0 13-10 19-21 25z" fill="#d8423a"/></g><g><path d="M94 22h42v26c0 13-10 19-21 25-11-6-21-12-21-25z" fill="#fff"/><path d="M94 22h21v51c-11-6-21-12-21-25z" fill="#2456c7"/></g><circle cx="75" cy="48" r="15" fill="#f0b429"/><text x="75" y="56" text-anchor="middle" font-size="22" font-weight="800" fill="#17161b">?</text></svg>'},'Futebol',{
  itens:p=>p.par.map(x=>[...x].sort().join('|')),
  cria(){const V=new Set(RND===Math.random?S.vis.ligue:[]),M=mistura(pares()),K=x=>V.has([...x].sort().join('|')),P=[...M.filter(x=>!K(x)),...M.filter(K)],U={},L=[];for(const x of P){if(L.length===R)break;if(!U[x[0]]&&!U[x[1]]){L.push(sorte(2)?x:[x[1],x[0]]);U[x[0]]=U[x[1]]=1}}return{par:L,op:L.map(nomes4),k:0,ok:0,vid:VID,hs:[],dc:0,fora:null,v:2}},
  venceu:p=>MOD.ligue.fim(p)&&p.ok>=3,fim:p=>p.k>=R||p.vid<=0,resp:p=>`${p.ok} de ${R} ligações`,pontos:p=>Math.max(0,p.ok*20-p.dc*5),prog:p=>p.k/R,
  texto:p=>`Você ligou ${p.ok} de ${R}.`,arteFim:p=>`<div class="lf">${p.par.slice(0,Math.max(p.k,1)).map((x,i)=>`<div class="${p.hs[i]?'':'fa'}">${escudo(x[0])}${escudo(x[1])}<span>${esc(p.hs[i]||p.op[i].find(n=>quemPassou(...x).includes(n)))}</span></div>`).join('')}</div>`,
  ajuda:'<p>Aparecem dois escudos e quatro jogadores. Toque em quem jogou nos dois clubes.</p><p>São cinco rodadas e três vidas. Cada acerto vale 20 pontos. A lâmpada tira dois nomes errados e custa 5 pontos.</p>',
  monta(){oc=false;if(fim('ligue',j)){casca('<span>Fim de jogo</span>',this.arteFim(j));return verRes()}
    const[a,b]=j.par[j.k];casca(`<span>${bolinhas(j.k,R,i=>i<j.k?j.hs[i]?'ce':'ea':'')}</span><b class="vd">${Array.from({length:VID},(_,i)=>`<svg class="${i<j.vid?'':'pd'}" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C4 15 1 11 1 7a5.500 5.500 0 0 1 11-1.500A5.500 5.500 0 0 1 23 7c0 4-3 8-11 14z"/></svg>`).join('')}<span class="so">${j.vid} vidas</span></b>`,`<h2 class="lgT">Quem jogou nos dois?</h2><div class="lig" id="lig"><div>${escudo(a)}<b>${esc(a)}</b></div><div class="fio2"><i></i><svg class="bl2" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="16" fill="#fff" stroke="#17161b" stroke-width="1.500"/><path fill="#17161b" d="M17 10l6.700 4.900-2.600 7.800h-8.200l-2.600-7.800zM17 1l4 2.500-4 3-4-3zM32.300 13l-1 4.500-3.800-2.800 1.500-4.500zM1.700 13l3.300-2.800 1.500 4.500-3.800 2.800zM26.500 29.500l-4.500.5 1.500-4.500h4.500zM7.500 29.500L6 25.500h4.500l1.500 4.500z"/></svg></div><div>${escudo(b)}<b>${esc(b)}</b></div></div><div class="op4" id="op4">${j.op[j.k].map((n,i)=>`<button data-n="${esc(n)}" style="--i:${i}" ${j.fora?.includes(n)?'disabled':''}>${esc(n)}</button>`).join('')}</div>`,`<div class="acoes">${bLamp(j.fora?'Já tirei dois':'Dica: tirar dois nomes',j.fora?1:0,1)}</div>`)
    $('bDica').disabled=!!j.fora;$('bDica').onclick=()=>{if(oc||j.fora)return;const L=quemPassou(...j.par[j.k]);j.fora=j.op[j.k].filter(n=>!L.includes(n)).slice(0,2);j.dc++;som('pista');vibra(12);salva();document.querySelectorAll('#op4 button').forEach(b=>{if(j.fora.includes(b.dataset.n))b.disabled=true});$('bDica').disabled=true;$('bDica').classList.add('ac');$('bDica').querySelector('span').textContent='Já tirei dois';$('bDica').querySelector('u').className='on'}
    $('op4').onclick=e=>{const b=e.target.closest('[data-n]');if(b&&!b.disabled)this.tenta(b)}},
  tenta(b){if(oc)return;oc=true;const n=b.dataset.n,L=quemPassou(...j.par[j.k]),ok=L.includes(n),eu=j,B=[...document.querySelectorAll('#op4 button')]
    B.forEach(x=>x.classList.add(L.includes(x.dataset.n)?'certo':x===b?'err':'ap'))
    if(ok){j.ok++;$('lig').classList.add('uniu');toca([[523,0,.08],[659,.08,.08],[880,.16,.16]]);vibra([20,30,20]);fala('+20 pontos',1100)}
    else{j.vid--;som('erro');vibra(60);treme(b);document.querySelectorAll('.vd svg')[j.vid]?.classList.add('pd');fala(`${n} não jogou nos dois`,1800)}
    j.hs[j.k]=ok?n:'';j.k++;j.fora=null;j.p.push(n);const f=fim('ligue',j);if(f)conta();salva()
    setTimeout(()=>{if(j!==eu)return;if(f)termina(j,200);else if(tela==='ligue'){this.monta();$('meio').classList.add('troca')}},ok?1500:2200)}
})}
jogoEmoji('emofut',EMOJIS_FUT,{nome:'Craque em emojis',sub:'Que jogador é esse?',cor:'#b9e34b',txt:'#17161b',arte:'<div class="ae"><i>🦆</i><i>👨‍🦲</i><i>🧛</i></div>'},'Futebol','<p>Os emojis formam o nome ou o apelido de um jogador brasileiro. Exemplo: 🎯 + 🚶 = mira + anda = <b>Miranda</b>.</p>'+AJE)
