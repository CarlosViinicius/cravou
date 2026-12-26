// Aparência de cada pessoa. O código "j" + cinco letras guarda pele, cabelo, cor do cabelo, detalhe e roupa; as cores vêm do tema
const hashU=u=>[...String(u)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0
const PARTES={pele:['Pele',6],cabelo:['Cabelo',10],cor:['Cor',9],ext:['Extra',7],roupa:['Roupa',6]},ORDP=['pele','cabelo','cor','ext','roupa'],ABAP=['cabelo','cor','pele','roupa','ext'],TRAVA={cor:{6:3,7:4,8:5}}
const pecas=est=>{const m=/^j([0-9a-z]{5})$/.exec(est||'');return m?[...m[1]].map((c,i)=>Math.min(parseInt(c,36),PARTES[ORDP[i]][1]-1)):null},codP=L=>'j'+L.map(n=>n.toString(36)).join('')
const deN=h=>{const p=h%6;return[p,1+(h>>>4)%9,p>2?(h>>>9)%2:(h>>>9)%6,[0,4,1,2,0,5,6,0][(h>>>14)%8],(h>>>18)%6]},sorteiaB=()=>codP(deN(Math.random()*4294967295>>>0))
const dePessoa=(u,m)=>pecas(m?.est)||deN(hashU(u||(m?.nome||'')+(m?.num??'')+(m?.tema||''))*2654435761>>>0)
const visual=(u,m)=>{const[pele,cab,cor,ext,roupa]=dePessoa(u,m);return{pele,cab,cor,ext,roupa}},uniforme=m=>{const t=TEMAS[m?.tema]||TEMAS.verde;return{a:t[1],b:t[3],t:t[2],num:String(+m?.num||10),nome:m?.nome||'',cal:t[3],mei:t[1],chu:'#16151a'}}
/* O retrato sai do jogador em 3D uma vez só; depois fica guardado no celular */
const RET={m:new Map(),fila:[],t:0,V:'r3',
  pega(k){let v=this.m.get(k);if(v==null){try{v=localStorage['rt:'+k]}catch{}if(v)this.m.set(k,v)}return v},
  pede(k,f){if(!this.fila.some(x=>x[0]===k))this.fila.push([k,f]);if(!this.t)this.t=setTimeout(()=>this.anda(),30)},
  anda(){this.t=0;const x=this.fila.shift();if(!x)return;const u=x[1]();if(u){this.m.set(x[0],u);this.guarda(x[0],u);document.querySelectorAll(`image[data-r="${x[0]}"]`).forEach(e=>{e.setAttribute('href',u);e.classList.add('chg')})}if(this.fila.length)this.t=setTimeout(()=>this.anda(),12)},
  guarda(k,u){try{const L=Object.keys(localStorage).filter(x=>x.startsWith('rt:'));if(L.length>70)L.slice(0,30).forEach(x=>localStorage.removeItem(x));localStorage['rt:'+k]=u}catch{}}}
try{Object.keys(localStorage).filter(k=>k.startsWith('rt:')&&!k.startsWith('rt:'+RET.V)).forEach(k=>localStorage.removeItem(k))}catch{}
// humor: feliz, pensa, uau, triste, sono ou festa
function bicho(u,m,humor='feliz',todo=0){const L=visual(u,m),K=uniforme(m),fut=/^(voo|chute|pronto)$/.test(humor);if(!fut)K.r=L.roupa;const k=[RET.V,L.pele,L.cab,L.cor,L.ext,fut?'f':L.roupa,TEMAS[m?.tema]?m.tema:'verde',L.roupa===3?(m?.nome||'C')[0].toUpperCase().replace(/[^A-Z]/,'C'):'',humor+(todo?'T':'')].join('-'),v=RET.pega(k);if(!v)RET.pede(k,()=>JOG3.retrato(L,K,humor,todo))
  return`<svg class="bic h-${humor}${todo?' todo':''}" viewBox="0 0 100 100" aria-hidden="true"><image data-r="${k}" width="100" height="100" ${v?`href="${v}"`:''}/>${humor==='sono'?'<g class="zz" fill="#fff" stroke="#17161b" stroke-width="1" font-weight="800"><text x="76" y="24" font-size="20">z</text><text x="89" y="10" font-size="15">z</text></g>':''}</svg>`}

/* Tela inicial: o seu personagem recebe você e reage */
let heroi={h:'',m:'',t:0}
function estadoH(nf,tot){const h=new Date().getHours(),n=S.perfil.nome?', '+esc(S.perfil.nome):'',D=S.dias,ult=D.ult,H=hoje()
  if(nf===tot&&tot)return['festa',`Mandou bem${n}! Fez tudo hoje`]
  if(ult!=null&&ult<H-1&&D.seq>=3&&!nf)return['triste',`Perdemos os ${D.seq} dias seguidos… bora de novo?`]
  if(h<6)return['sono','Shhh… quase dormindo']
  if(ult===H-1&&D.seq>=2&&h>=18)return['uau',`Jogue hoje para não perder os ${D.seq} dias!`]
  if(nf)return['feliz',tot-nf===1?'Só falta um!':`Isso aí${n}! Faltam ${tot-nf}`]
  return['feliz',h<12?`Bom dia${n}!`:h<18?`Boa tarde${n}!`:`Boa noite${n}!`]}
const CUTUCA=[['uau','Opa! Que susto!'],['festa','Hahaha, para!'],['pensa','Hmm… qual a gente joga?'],['feliz','Chama a turma!'],['festa','Hoje eu ganho de todo mundo'],['triste','Ai! Meu cabelo!'],['pensa','Será que tem letra Z no Stop?'],['feliz','Corta meu cabelo lá no Perfil!']]
function pintaH(nf,tot){const[h,m]=estadoH(nf,tot);heroi={h,m};return`<div class="hero"><div><span class="hsau">${m}</span></div><button id="hB" aria-label="Cutucar o seu personagem">${bicho('',S.perfil,h)}</button></div>`}
function ligaH(){const b=$('hB');if(!b)return;b.onclick=()=>{const L=CUTUCA.filter(x=>x[1]!==heroi.u),[h,m]=L[Math.random()*L.length|0];heroi.u=m;const f=document.querySelector('.hsau');f.textContent=m;f.classList.remove('tr2');f.offsetWidth;f.classList.add('tr2');b.innerHTML=bicho('',S.perfil,h);b.classList.remove('pul2');b.offsetWidth;b.classList.add('pul2');vibra(15);toca([[330+Math.random()*200,0,.06],[520+Math.random()*300,.07,.1]]);clearTimeout(heroi.t);heroi.t=setTimeout(()=>{if(b.isConnected){b.innerHTML=bicho('',S.perfil,heroi.h);f.textContent=heroi.m}},2600)}}
