// Atualização automática: baixa do GitHub só o que mudou, confere cada arquivo e guarda para a próxima abertura
const OTA_URL='https://raw.githubusercontent.com/CarlosViinicius/cravou/main/app/',otaLig=()=>!!window.Capacitor?.isNativePlatform?.()&&window.CRAVOU_V>0
const otaBanco=(modo,f)=>new Promise((ok,no)=>{const a=indexedDB.open('cravou_ota',1);a.onupgradeneeded=()=>a.result.createObjectStore('f');a.onerror=()=>no(a.error);a.onsuccess=()=>{const t=a.result.transaction('f',modo),q=f(t.objectStore('f'));t.oncomplete=()=>{a.result.close();ok(q?.result)};t.onerror=t.onabort=()=>{a.result.close();no(t.error)}}})
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,'0')).join('')
let otaT=0,otaVai=false
// achou(nota) avisa que existe versão nova; anda(0 a 1) conta o quanto já baixou
async function buscaNova(achou,anda){
  if(!otaLig()||otaVai||Date.now()-otaT<20*6e4)return false;otaVai=true;otaT=Date.now()
  try{const r=await fetch(OTA_URL+'versao.json?'+Date.now(),{cache:'no-store'});if(!r.ok)return false;const M=await r.json(),pron=+(localStorage.cravou_nova||0)
    if(!(M.v>window.CRAVOU_V)||M.v<=pron||M.v===+(localStorage.cravou_ruim||0)||!M.f?.['app.html'])return false
    const dentro=achou?.(M.nota)
    const tem=await(await fetch('versao.json')).json().catch(()=>({f:{}})),velho=(await otaBanco('readonly',s=>s.get('pacote')))||{t:{}},T={},L=Object.keys(M.f).filter(n=>tem.f?.[n]!==M.f[n]);let k=0
    for(const n of L){if(!/^[\w.-]+\.(js|html)$/.test(n))throw Error('nome '+n);let t=velho.t[n];if(!t||await sha(t)!==M.f[n]){const x=await fetch(OTA_URL+n+'?'+M.v,{cache:'no-store'});if(!x.ok)throw Error(n+' '+x.status);t=await x.text();if(await sha(t)!==M.f[n])throw Error('conferência '+n)}T[n]=t;anda?.(++k/L.length)}
    await otaBanco('readwrite',s=>s.put({v:M.v,t:T},'pacote'));localStorage.cravou_nova=M.v;if(!dentro||!document.getElementById('abre'))avisaNova(M.nota);return true
  }catch(e){console.warn('atualização',e);otaT=Date.now()-15*6e4;return false}finally{otaVai=false}}
/* Na abertura: se tem novidade, a bola fica quicando e as letras acendem conforme baixa; no fim, abre já atualizado */
function abreBaixando(){
  const A=document.getElementById('abre');if(!A||!otaLig()||!window.ABRIU_AGORA)return;let alvo=0,mostra=0,tm=0,t0=0,viva=false
  const entra=nota=>{const q=A.getAnimations({subtree:false})[0]?.currentTime??9999;if(!A.isConnected||q>1500)return false;viva=true;t0=Date.now();A.onclick=null;A.classList.add('esp');const d=A.firstChild,L=[...d.querySelectorAll('span')],b=d.querySelector('.bl1'),e=document.createElement('section');e.className='car9';e.innerHTML='Baixando novidades<div><i></i></div><b>0%</b>';A.append(e)
    const w=()=>L[1].offsetLeft-L[0].offsetLeft;let i=0,dir=1;const P=290,passo=()=>{if(!A.isConnected)return;const n=i+dir;if(n>5||n<0){dir*=-1;return passo()}const x0=L[i].offsetLeft-L[0].offsetLeft,x1=x0+dir*w();b.style.left='0';b.animate([{transform:`translate(${x0}px,0)`,easing:'cubic-bezier(.2,.7,.5,1)'},{transform:`translate(${(x0+x1)/2}px,-52px)`,easing:'cubic-bezier(.5,0,.8,.3)'},{transform:`translate(${x1}px,0)`}],{duration:P,fill:'forwards'});i=n
        tm=setTimeout(()=>{L[i].animate([{transform:'none'},{transform:'translateY(10px) scale(1.06,.86)'},{transform:'translateY(-5px)'},{transform:'none'}],{duration:260});mostra+=(alvo-mostra)*.55;if(alvo===1&&mostra>.93)mostra=1;L.forEach((s,k)=>s.classList.toggle('ace',mostra>=(k+1)/6-.02));e.querySelector('i').style.transform=`scaleX(${Math.max(.03,mostra)})`;e.querySelector('b').textContent=mostra===1?'Pronto!':Math.round(mostra*100)+'%';passo()},P)};passo();return true}
  const sai=()=>{clearTimeout(tm);localStorage.removeItem('cravou_teste');try{sessionStorage.setItem('abriu','fim')}catch{}location.replace('index.html')}
  buscaNova(entra,p=>alvo=p).then(ok=>{if(!viva)return;alvo=1;const v=()=>mostra===1||!ok||Date.now()-t0>9e4?setTimeout(sai,ok?420:0):setTimeout(v,80);v()})
  // Internet muito lenta: libera o app e continua baixando por trás
  setTimeout(()=>{if(viva&&alvo<1&&A.isConnected){viva=false;clearTimeout(tm);A.remove()}},25000)}
function avisaNova(nota){const mostra=()=>{if(tela||document.querySelector('.cer,.rol,.gab,dialog[open]'))return setTimeout(mostra,4000);document.querySelector('.nova')?.remove();const d=document.createElement('div');d.className='nova';d.innerHTML=`${bicho('',S.perfil,'festa')}<div><b>Tem novidade no Cravou!</b><small>${esc(nota||'Já baixei tudo')}</small></div><button class="bt">Atualizar</button>`;d.querySelector('button').onclick=()=>location.replace('index.html');document.body.append(d);som('vence');setTimeout(()=>d.remove(),15000)};mostra()}
// Abriu e funcionou: a versão atual está aprovada
setTimeout(()=>{if(typeof S==='object'&&document.querySelector('#casa .jg,#adv *,#grupo *,#perfil *')){localStorage.removeItem('cravou_teste');if(!window.ABRIU_AGORA)buscaNova()}},3500)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>buscaNova(),1500)})
// Botão do Perfil: procura na hora e diz o que aconteceu
async function procuraJa(b){otaT=0;b.disabled=true;b.textContent='Procurando…';const ok=await buscaNova(()=>{b.textContent='Baixando…';return true},p=>b.textContent=`Baixando ${Math.round(p*100)}%`)
  if(ok||+(localStorage.cravou_nova||0)>window.CRAVOU_V){b.textContent='Pronto! Abrindo…';setTimeout(()=>{try{sessionStorage.setItem('abriu','fim')}catch{}location.replace('index.html')},500);return}b.disabled=false;b.textContent=otaT<Date.now()-1e4?'Sem internet. Tentar de novo':`Você já está na versão mais nova (${window.CRAVOU_V})`}
abreBaixando()
