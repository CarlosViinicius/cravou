// Base dos mini games: registro, recordes e sons
const MINIS=[]
function registraMini(g,info,m){JOGOS[g]=info;MOD[g]=m;MINIS.push(g);SECOES.find(x=>x[0]==='Mini games')[1].push(g)}
SECOES.push(['Mini games',[]])
const recM=g=>S.recM?.[g]||0,novoRec=(g,v)=>{S.recM??={};if(v>recM(g)){S.recM[g]=v;return true}return false}
const ruido=(d=1.3,v=.12)=>{if(S.mudo)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.min(1,i/n*8)*(1-i/n)**1.500;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=v*2;s.connect(f).connect(g).connect(AC.destination);s.start()}catch{}}
const apito=()=>toca([[2350,0,.07],[2500,.09,.2]]),chuteS=f=>toca([[150,0,.05],[90+f*40,.02,.07]])
