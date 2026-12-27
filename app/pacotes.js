// Pacotes de conteúdo: vêm do GitHub, cada um com a data em que entra no jogo. Sempre no fim das listas
const PAC={d:{p:[]},ate:-1,t:0,base:[QUIZ.length,BLEFES.length,DESENHOS.length,TEMAS_PAL.length,TEMAS_IMP.length]}
const txtOk=(t,n)=>typeof t==='string'&&t.length>0&&t.length<=n&&!/[<>&"|;]/.test(t),TQOK=new Set(QUIZ.map(x=>x.t))
// Um pacote com erro para a fila ali: todo celular chega à mesma lista
const pacOk=p=>p&&txtOk(p.nome,30)&&/^\d{4}-\d\d-\d\d$/.test(p.de)&&(p.quiz||[]).every(q=>q.length===6&&TQOK.has(q[0])&&txtOk(q[1],110)&&q.slice(2).every(x=>txtOk(x,45))&&new Set(q.slice(2)).size===4)&&(p.blefe||[]).every(b=>b.length===5&&txtOk(b[0],150)&&b[0].split('____').length===2&&b.slice(1).every(x=>txtOk(x,50)))&&(p.desenha||[]).every(x=>txtOk(x,24)&&!/[,=]/.test(x))&&(p.caca||[]).every(c=>txtOk(c[0],24)&&c[1].length>=8&&c[1].every(w=>/^[a-zà-ú]{3,10}$/.test(w)))&&(p.impostor||[]).every(c=>txtOk(c[0],26)&&c[1].length>=10&&c[1].every(w=>w.length===2&&txtOk(w[0],26)&&txtOk(w[1],22)))
const pacCerto=d=>{const L=[];let u='';for(const p of Array.isArray(d?.p)?d.p:[]){let ok=false;try{ok=pacOk(p)&&p.de>=u}catch{}if(!ok)break;u=p.de;L.push(p)}return{p:L}}
const diaIso=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`},pacN=()=>PAC.d.p.filter(p=>p.de<=diaIso()).length
// Deixa as listas exatamente com os n primeiros pacotes. No grupo, todos usam o número de quem começou
function conteudoAte(n){n=Math.min(n,PAC.d.p.length);if(n===PAC.ate)return;PAC.ate=n;[QUIZ,BLEFES,DESENHOS,TEMAS_PAL,TEMAS_IMP].forEach((L,i)=>L.length=PAC.base[i]);for(const p of PAC.d.p.slice(0,n)){for(const[t,q,...o]of p.quiz||[])QUIZ.push({t,q,o});for(const[q,v,...f]of p.blefe||[])BLEFES.push({q,v,f});DESENHOS.push(...p.desenha||[]);for(const[t,L]of p.caca||[])TEMAS_PAL.push({t,p:L});for(const[t,L]of p.impostor||[])TEMAS_IMP.push({t,p:L})}}
async function buscaPac(ja){if(!ja&&Date.now()-PAC.t<6*36e5)return;PAC.t=Date.now();try{const r=await fetch(OTA_URL+'pacotes.json?'+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const d=pacCerto(await r.json());if(d.p.length>=PAC.d.p.length){PAC.d=d;localStorage.pac=JSON.stringify(d);if(!SALA.j){PAC.ate=-1;conteudoAte(pacN())}avisaPac()}}catch{PAC.t=Date.now()-5.5*36e5}}
// Entrou pacote novo: conta para a pessoa uma vez
function avisaPac(){const n=pacN();if(S.pacV==null||n<S.pacV){S.pacV=n;return salva()}if(n>S.pacV){const p=PAC.d.p[n-1];S.pacV=n;salva();filaM.push(['pac',p.nome,'Perguntas, palavras e desenhos novos','#2f7df0','estrela',null,'Chegou pacote novo']);mostraMed()}}
try{PAC.d=pacCerto(JSON.parse(localStorage.pac||'{}'))}catch{}
conteudoAte(pacN());setTimeout(()=>{avisaPac();buscaPac()},7000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{if(!SALA.j&&!tela)conteudoAte(pacN());avisaPac();buscaPac()},2500)})

/* Memória do grupo: cada celular guarda o que passou nas partidas da turma, e quem começa procura o que ninguém viu */
const itensG=(g,p)=>MOD[g]?MOD[g].itens?.(p):g==='craque'?[CRAQUES[p.alvo].nome]:FIG[g]?[SLT[p.alvo]]:p.alvos||[p.alvo]
function semNova(g){const um=()=>g==='impostor'?(Math.random()*1e6|0)*1000+(S.temaI||0)*2+(S.semDica?1:0):Math.random()*1e9|0;if(MOD[g]?.festa||g==='quiz'||g==='impostor'&&S.temaI===499||g==='sentido'&&!window.SENTIDO)return um()
  const V=new Set(S.vis[CHV(g)]||[]),a=SALA.sem;let m=um(),mn=1e9;try{for(let i=0;i<70&&mn>0;i++){const s=um();SALA.sem=s;RND=semente(s);const n=(itensG(g,cria(g))||[]).filter(x=>V.has(x)).length;if(n<mn){mn=n;m=s}}}catch(e){console.warn('sorteio',e)}finally{RND=Math.random;SALA.sem=a}return m}
function marcaF(g){const c=GRP?.sala?.g?.cfg,K=g==='blefe'?c?.q:g==='desenha'?c?.w:null;if(!K)return;const L=String(K).split(',').filter(x=>/^\d+$/.test(x)).map(Number),V=S.vis[g]||[];S.vis[g]=[...V.filter(x=>!L.includes(x)),...L];salva()}
