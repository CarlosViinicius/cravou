// Camisa de cada pessoa. O código "k" + cinco letras guarda pele, cabelo e cor do cabelo (jogador do pênalti), modelo e estampa; as cores vêm do tema
const hashU=u=>[...String(u)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0
const MODELOS=['Mangas','Lisa','Listras','Argolas','Faixa','Metade','Xadrez','Ombros','Onda','Degradê'],MARCAS=['Número','Inicial','Estrela','Raio','Fogo','Coração','Coroa','Controle','Patinha','Nada']
const PARTES={pele:['Pele',6],cabelo:['Cabelo',10],cor:['Cor',9],modelo:['Modelo',MODELOS.length],marca:['Estampa',MARCAS.length]},ORDP=['pele','cabelo','cor','modelo','marca']
const pecas=est=>{const m=/^([jk])([0-9a-z]{5})$/.exec(est||'');if(!m)return null;const L=[...m[2]].map((c,i)=>Math.min(parseInt(c,36),PARTES[ORDP[i]][1]-1));if(m[1]==='j')L[3]=L[4]=0;return L},codP=L=>'k'+L.map(n=>n.toString(36)).join('')
const deN=h=>{const p=h%6;return[p,1+(h>>>4)%9,p>2?(h>>>9)%2:(h>>>9)%6,(h>>>14)%10,(h>>>18)%3?0:1+(h>>>20)%8]},sorteiaB=()=>codP(deN(Math.random()*4294967295>>>0))
const dePessoa=(u,m)=>pecas(m?.est)||deN(hashU(u||(m?.nome||'')+(m?.num??'')+(m?.tema||''))*2654435761>>>0)
const visual=(u,m)=>{const[pele,cab,cor]=dePessoa(u,m);return{pele,cab,cor,ext:0}},uniforme=(m,u='')=>{const t=TEMAS[m?.tema]||TEMAS.verde;return{a:t[1],b:t[3],t:t[2],num:String(m?.num??10).slice(0,2),nome:m?.nome||'',cal:t[3],mei:t[1],chu:'#16151a',mod:dePessoa(u,m)[3]}}
const EST9={6:'<path d="M3 25L1 9l8 6 7-10 7 10 8-6-2 16z"/>',7:'<path fill-rule="evenodd" d="M9 8h14c6 0 9 13 8 17-1 3-5 3-7 0l-2-4H10l-2 4c-2 3-6 3-7 0C0 21 3 8 9 8zM8 11v2.500H5.500v2.500H8v2.500h2.500V16H13v-2.500h-2.500V11zM21.500 11a1.700 1.700 0 1 0 .1 0zM25 15a1.700 1.700 0 1 0 .1 0z"/>',8:'<ellipse cx="6" cy="14" rx="3.200" ry="4.200"/><ellipse cx="12" cy="8" rx="3.300" ry="4.600"/><ellipse cx="20" cy="8" rx="3.300" ry="4.600"/><ellipse cx="26" cy="14" rx="3.200" ry="4.200"/><path d="M16 14c5 0 9 6 9 10 0 5-5 4-9 4s-9 1-9-4c0-4 4-10 9-10z"/>'}
const corte='M34 6C27 8 17 12 10 17L2 38l14 7 8-9c1 18 1 34 0 50q26 6 52 0c-1-16-1-32 0-50l8 9 14-7-8-21C83 12 73 8 66 6c-5 9-27 9-32 0z'
let nCam=0
function desenhaCam(m,mod,mar,cls=''){const t=TEMAS[m?.tema]||TEMAS.verde,a=t[1],c=t[3],id='cm'+(++nCam)
  const D=[`<path d="M0 0h21v60H0zM79 0h21v60H79z" fill="${c}"/>`,'',`<path d="M27 0h9v92h-9zM45.500 0h9v92h-9zM64 0h9v92h-9zM9 0h8v60H9zM83 0h8v60h-8z" fill="${c}"/>`,`<path d="M0 26h100v10H0zM0 46h100v10H0zM0 66h100v10H0z" fill="${c}"/>`,`<path d="M12 8L30 0l58 76-14 14z" fill="${c}"/>`,`<path d="M50 0h50v92H50z" fill="${c}"/>`,`<path d="M20 0h15v23H20zM50 0h15v23H50zM80 0h20v23H80zM5 23h15v23H5zM35 23h15v23H35zM65 23h15v23H65zM20 46h15v23H20zM50 46h15v23H50zM35 69h15v23H35zM65 69h15v23H65z" fill="${c}"/>`,`<path d="M0 0h100v44L78 30Q50 40 22 30L0 44z" fill="${c}"/>`,`<path d="M0 58q12-10 25 0t25 0 25 0 25 0v40H0z" fill="${c}"/>`,`<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient><path d="M0 0h100v92H0z" fill="url(#${id}g)"/>`][mod]||''
  const cheio=mod>1&&mod!==7,tr=cheio?`paint-order="stroke" stroke="${a}" stroke-width="W" stroke-linejoin="round"`:'',txt=mar===0?esc(String(m?.num??10).slice(0,2)):esc(([...(m?.nome||'')][0]||'C').toUpperCase()),sim=mar>1&&mar<9?mar<6?SIM[['estrela','raio','fogo','cer'][mar-2]]:EST9[mar]:''
  const M=mar<2?`<text x="50" y="69" text-anchor="middle" font-size="${mar?40:36}" font-weight="800" letter-spacing="-1.500" fill="${t[2]}" ${tr.replace('W','8')}>${txt}</text>`:sim?`<g transform="translate(32.500 37.500) scale(1.090)" fill="${t[2]}" ${tr.replace('W','6')}>${sim}</g>`:''
  return`<svg class="bic cams ${cls}" viewBox="0 0 100 94" aria-hidden="true"><defs><clipPath id="${id}"><path d="${corte}"/></clipPath></defs><path d="${corte}" fill="${a}"/><g clip-path="url(#${id})">${D}<path d="M60 0h40v94H68q6-40-8-94z" fill="#000" opacity=".10"/><path d="M24 36q3 5 4 14M76 36q-3 5-4 14M30 84q4-9 3-18M70 84q-4-9-3-18" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/><path d="M1 35l15 7.500M99 35l-15 7.500M23 82q27 6 54 0" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.600"/></g><path d="M31.500 6.800c6 12.500 31 12.500 37 0L66 6c-5 9-27 9-32 0z" fill="${c}"/><path d="${corte}" fill="none" stroke="#00000038" stroke-width="2" stroke-linejoin="round"/>${M}</svg>`}
/* O retrato sai do jogador em 3D uma vez só; depois fica guardado no celular */
const RET={m:new Map(),fila:[],t:0,V:'r4',
  pega(k){let v=this.m.get(k);if(v==null){try{v=localStorage['rt:'+k]}catch{}if(v)this.m.set(k,v)}return v},
  pede(k,f){if(!this.fila.some(x=>x[0]===k))this.fila.push([k,f]);if(!this.t)this.t=setTimeout(()=>this.anda(),30)},
  anda(){this.t=0;const x=this.fila.shift();if(!x)return;const u=x[1]();if(u){this.m.set(x[0],u);this.guarda(x[0],u);document.querySelectorAll(`image[data-r="${x[0]}"]`).forEach(e=>{e.setAttribute('href',u);e.classList.add('chg')})}if(this.fila.length)this.t=setTimeout(()=>this.anda(),12)},
  guarda(k,u){try{const L=Object.keys(localStorage).filter(x=>x.startsWith('rt:'));if(L.length>70)L.slice(0,30).forEach(x=>localStorage.removeItem(x));localStorage['rt:'+k]=u}catch{}}}
try{Object.keys(localStorage).filter(k=>k.startsWith('rt:')&&!k.startsWith('rt:'+RET.V)).forEach(k=>localStorage.removeItem(k))}catch{}
// Nos jogos cada pessoa é uma camisa; só o pênalti usa o jogador em 3D
function bicho(u,m,humor='feliz',todo=0){if(!/^(voo|chute|pronto|jogo)$/.test(humor)){const p=dePessoa(u,m);return desenhaCam(m,p[3],p[4],'h-'+humor)}
  const L=visual(u,m),K=uniforme(m,u),k=[RET.V,L.pele,L.cab,L.cor,K.mod,K.num,TEMAS[m?.tema]?m.tema:'verde',hashU(K.nome)%999,humor+(todo?'T':'')].join('-'),v=RET.pega(k);if(!v)RET.pede(k,()=>JOG3.retrato(L,K,humor,todo))
  return`<svg class="bic ${todo?'todo':''}" viewBox="0 0 100 100" aria-hidden="true"><image data-r="${k}" width="100" height="100" ${v?`href="${v}"`:''}/></svg>`}

/* Tela inicial: a sua camisa recebe você e reage */
let heroi={h:'',m:'',t:0}
function estadoH(nf,tot){const h=new Date().getHours(),n=S.perfil.nome?', '+esc(S.perfil.nome):'',D=S.dias,ult=D.ult,H=hoje()
  if(nf===tot&&tot)return['festa',`Mandou bem${n}! Fez tudo hoje`]
  if(ult!=null&&ult<H-1&&D.seq>=3&&!nf)return['triste',`Perdemos os ${D.seq} dias seguidos… bora de novo?`]
  if(h<6)return['sono','Shhh… quase dormindo']
  if(ult===H-1&&D.seq>=2&&h>=18)return['uau',`Jogue hoje para não perder os ${D.seq} dias!`]
  if(nf)return['feliz',tot-nf===1?'Só falta um!':`Isso aí${n}! Faltam ${tot-nf}`]
  return['feliz',h<12?`Bom dia${n}!`:h<18?`Boa tarde${n}!`:`Boa noite${n}!`]}
const CUTUCA=[['uau','Opa! Que susto!'],['festa','Hahaha, para!'],['pensa','Hmm… qual a gente joga?'],['feliz','Chama a turma!'],['festa','Hoje eu ganho de todo mundo'],['triste','Ai! Vai amassar!'],['pensa','Será que tem letra Z no Stop?'],['feliz','Me deixa do seu jeito lá no Perfil!']]
function pintaH(nf,tot){const[h,m]=estadoH(nf,tot);heroi={h,m};return`<div class="hero"><div><span class="hsau">${m}</span></div><button id="hB" aria-label="Cutucar a sua camisa">${bicho('',S.perfil,h)}</button></div>`}
function ligaH(){const b=$('hB');if(!b)return;b.onclick=()=>{const L=CUTUCA.filter(x=>x[1]!==heroi.u),[h,m]=L[Math.random()*L.length|0];heroi.u=m;const f=document.querySelector('.hsau');f.textContent=m;f.classList.remove('tr2');f.offsetWidth;f.classList.add('tr2');b.innerHTML=bicho('',S.perfil,h);b.classList.remove('pul2');b.offsetWidth;b.classList.add('pul2');vibra(15);toca([[330+Math.random()*200,0,.06],[520+Math.random()*300,.07,.1]]);clearTimeout(heroi.t);heroi.t=setTimeout(()=>{if(b.isConnected){b.innerHTML=bicho('',S.perfil,heroi.h);f.textContent=heroi.m}},2600)}}
