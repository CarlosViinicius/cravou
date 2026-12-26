// Conteúdo dos jogos de palavras. Pode editar à vontade.
// Caça-palavras: tema: palavras (até 10 letras, sem espaço)
const TEMAS_PAL=`Frutas:banana,abacaxi,melancia,morango,goiaba,laranja,manga,maracujá,pitanga,acerola
Animais:cachorro,girafa,elefante,tartaruga,macaco,coelho,jacaré,golfinho,capivara,tamanduá
Cozinha:panela,fogão,colher,garfo,frigideira,tábua,peneira,forno,geladeira,concha
Praia:areia,concha,onda,sorvete,guarda,biquíni,coqueiro,canga,protetor,surfista
Escola:caderno,caneta,mochila,professor,recreio,lousa,prova,borracha,apontador,livro
Corpo:joelho,ombro,cotovelo,pescoço,barriga,orelha,cintura,tornozelo,sobrancelha,punho
Cores:amarelo,vermelho,verde,laranja,violeta,marrom,cinza,turquesa,dourado,bege
Profissões:médico,padeiro,bombeiro,pedreiro,dentista,cantor,motorista,cozinheiro,advogado,jornalista
Festa junina:fogueira,quadrilha,pamonha,canjica,bandeira,sanfona,pipoca,milho,balão,chapéu
Esportes:futebol,natação,vôlei,basquete,judô,tênis,ciclismo,surfe,ginástica,atletismo
Música:violão,bateria,pandeiro,guitarra,cavaquinho,piano,flauta,sanfona,cuíca,berimbau
Natal:presente,panetone,árvore,estrela,ceia,sino,rena,trenó,peru,rabanada
Tempo:chuva,trovão,neblina,granizo,vento,nublado,geada,relâmpago,garoa,mormaço
Casa:janela,sofá,cortina,tapete,telhado,varanda,garagem,banheiro,escada,quintal
Roupas:camisa,bermuda,vestido,casaco,meia,jaqueta,pijama,cinto,gravata,sapato
Comida de boteco:coxinha,pastel,torresmo,amendoim,linguiça,mandioca,quibe,croquete,empada,azeitona
Café da manhã:manteiga,torrada,geleia,queijo,iogurte,tapioca,mamão,cuscuz,presunto,granola
Espaço:planeta,foguete,cometa,galáxia,satélite,astronauta,estrela,órbita,telescópio,meteoro
Fazenda:trator,galinha,cavalo,porteira,curral,celeiro,ordenha,plantação,porco,colheita
Doces:brigadeiro,paçoca,cocada,pudim,beijinho,quindim,chocolate,sorvete,cajuzinho,maria
Viagem:mala,passagem,hotel,mapa,passaporte,avião,mochila,turista,estrada,fotografia
Ferramentas:martelo,alicate,serrote,furadeira,parafuso,trena,chave,prego,lixa,marreta
Mar:baleia,polvo,tubarão,caranguejo,lagosta,sardinha,coral,ostra,camarão,medusa
Computador:teclado,monitor,arquivo,senha,internet,programa,mouse,impressora,câmera,bateria
Trânsito:semáforo,buzina,ônibus,pedestre,calçada,rotatória,gasolina,faixa,caminhão,ciclista
Futebol:goleiro,escanteio,pênalti,torcida,estádio,zagueiro,trave,apito,artilheiro,chuteira
Jardim:margarida,regador,grama,borboleta,girassol,semente,formiga,adubo,orquídea,minhoca
Saúde:remédio,vacina,curativo,hospital,receita,enfermeira,termômetro,ambulância,exame,consulta
Contos:princesa,dragão,castelo,bruxa,feitiço,gigante,espelho,floresta,coroa,cavaleiro
Carnaval:fantasia,confete,serpentina,samba,desfile,bloco,máscara,passista,marchinha,glitter`.split('\n').map(l=>{const[t,p]=l.split(':');return{t,p:p.split(',').filter(x=>x.length<=10)}})

// Roda de letras: letras | largura e altura | palavras com coluna, linha e direção (0 deitada, 1 em pé) | palavras extras aceitas
const RODAS=`grande|75|grande020,negar001,renda301,grade200,dar240|ade age ande arde are dane der dera era erga gear gera gra nega negra nerd range rega rena
coisa|75|coisa301,saco330,caos611,caso010,cia140,cão300,aço001|aos cai caio cais cio cis cosa csi ias ica isa isca oca saci sai saio sao sia siao sic soa socia
parte|64|parte030,arte401,reta101,par300,ter010|ape are ate epa era eta pare pat per pera petra pra pre preta rate tape tear tera
cidade|85|cidade230,idade601,dica211,cia500,dia210,ida040|ade adi cade cai cedida ceia dai decida dedica dei die eca eia ica ice ide
forma|55|forma020,ramo411,amor101,mão240,mar000|afro amo aro far faro for fora foram mor mora ora orfa rom
lugar|45|lugar001,grau020,lua311,lar000,rua040|gra luar
volta|57|volta121,alvo040,alto160,avó020,alô201,ato200|lao lato lavo ola ota ova oval tal talo tao toa tola val vao voa vota
semana|64|semana020,mesa001,asa501,mãe311,mês000|ama amas ame ames ana asma ema emana maes mana mane mansa mas mena nas nem saem sama sana sem sena
acordo|86|acordo401,cordão140,corda320,coroa000,dor231,dar711,cor001|aco ado adoro arco aro cao caro cora coro dao doa doar doca doo dora oca oco odor ora oro roca roda
pessoa|57|pessoa411,passo050,posse020,sopa001,sapo000,peso201,pão141|aos ape apos epa esposa essa opa ops ossea paes pas passe peao pes pesa pesos poe pos posa pose poses possa sao sapos soa soe sopas sos sosa spa
escola|76|escola120,lesão111,seção301,seca300,leão521,caso040,sol450|aceso aco acoes alo aos caes cal cale calo cao caos case cela celas celso cla clas coe cola cole cosa eca eco ecos ela elas elo elos laco lacos lao laos las leoa lesa loca los oca ola saco sal sao sec seco sela selo soa soe sola
local|74|local020,cola401,laço201,aço430,cão611,alô011|cal calo cla lao loca oca ola
regiao|66|região201,giro220,agir240,raio421,rio200,ego050,rei030|age agro are aro eia era erga gari gear geo gera gira goa gore gra grao ioga ira irao ora ore orgia rega regia rego ria
partir|66|partir000,tirar301,trair130,par001,rir531,tia131,pai050|ati ira ita pari parti pat pia pira pirar pita pra ria rita tai tira trai tri
guerra|85|guerra020,regra001,gerar301,grau501,rua510,auge711|age are egua era erga erra gear gera gra rega regar regua reu rue urge
centro|86|conter501,centro010,terço311,terno101,ter530,cor711,corte711|cento certo coe cone conte core cre eco entro etc neo nero net neto noe norte note ore reno reto tenor teor torce torne
deixar|83|deixar210,dia401,dar601,ida201,rei000|ade adi arde are axe dai darei dei deixa der dera die dira eia era ide ira rex ria ride rixa
filme|55|filme020,fiel401,lei101,fim021,mel040|emi file ile lie mil
social|67|social020,coisa301,lição100,asilo011,caso240,sal441,sol260|aco ali alo aos cai caio cais cal cali calo cao caos cia cio cis cla clas cola cosa csi ias ica isa isca isla islao isola laco lacos lai laico lao laos las lia lis lisa liso loca locais los oca ola saci saco sai saio sao sia siao sic soa socia sola
corpo|65|porco140,corpo201,copo511,coro020,poço001,cor200|oco opor oro por pro
forca|85|fraco101,força100,focar040,caro020,arco501,cão520,cor711|aco afro aro cora faco far faro foca for fora oca ora orfa roca
pensar|66|pensar020,presa511,perna150,pena201,par021|ape are ares epa era eras nas paes pan pane pare pares pas penas pensa per pera pernas persa pes pesa pesar pra pras pre prensa rena sena ser sera serpa spa
ultimo|46|último001,útil000,mito040,tio020,tom331|itu luto mil milo mio moi mol mui muito multi out tulio
voltar|87|voltar040,votar321,valor111,volta320,alto721,ato401,ator400|alo alvo aro avo lao lar lato lavo ola ora oral orla ota ova oval ralo rato rol rola rota tal talo tao toa tola tora val vao var voa voar vota
marco|67|março301,amor020,caro011,ramo100,moça240,mão531,mar241|aco amo arco aro cao com coma cor cora maco macro mor mora oca ora roca rom
acesso|76|acesso601,seção250,seca300,case320,saco301,seco030,caso011|aceso aco acoes aos caes cao caos cases casos cessao coe cosa eca eco ecos essa oca ossea sacos sao sec secas secos soa soe sos sosa
campo|74|campo010,copa401,moça130,mão211,cão400,aço001,pão420|amo capo com coma maco oca opa paco poca
espaco|86|espaço040,pesca301,época200,seção320,peso121,copa711|aceso aco acoes aos ape apos caes cao caos cape capes capo case caso coe copas cosa cospe eca eco ecos epa epocas oca opa ops paco pacos paes pao pas peao peca pecas peco pes pesa poca pocas poe pos posa pose saco sao sapo sec seca seco soa soe sopa spa
entrar|56|entrar401,terra040,reta021,arte100,ter221|ante are ate entra era erra eta net neta rate rena tear tenra tera
levar|85|valer040,levar401,real211,vela420,lar621,ler400,ver010|are ave ela era erva eva lave leva rave relva val vale var vera
livre|55|livre000,lei001,rei301,vir220,ver221,ler040|ile lie live vier vil vire
lingua|75|língua010,igual301,guia030,liga011,luna340,lua621|agil agiu ali gnu lai lia lina nai nau nua nula una uni
carro|66|carro211,arco220,raro240,caro421,aço050,cão501,cor030|aro cora corra oca ora orar roca
irmao|57|irmão010,raio301,irmã101,amor130,maio231,rio060,mar041|amir amo aro iam ima ira irao maior mao mari mio mira moi mor mora ora rami ramo ria riam rim rima rom
plano|56|plano201,pano120,ano401,alô040,pão031|lao lona nao ola opa pal pan
quarto|67|quarto010,autor211,rato250,rota030,ator531,ato401,rua031|aro auto ora ota out outra quao quatro quo quota tao tau toa tora tua
ordem|55|ordem010,medo411,doer211,dor040,dom001|demo der doe doem dome dorme mero mor morde more ode ore remo rom
tomar|75|tomar301,mato010,rota030,mota320,amor001,tom300,mar611|amo aro atm ato ator mao mor mora morta ora ota ramo rato rom tao toa toma tora
mudar|55|mudar020,dar311,mau101,mar021,rua040|dum duma dura duram durma muda rum uma
valor|57|valor121,alvo040,oral060,voar120,avó321,alô201,lar401|aro lao lavo ola ora orla ova oval ralo rol rola val vao var voa
edicao|85|edição100,ácido501,doce201,dica020,eco340,dia021,ida520|aco ade adi ado cade cai caido caio cao cedo ceia cia cio coe dai dao dei die doa doca doe doi eca eia ica ice ide ido oca ode odeia
manter|85|manter010,tema311,arte111,meta040,trem501,ter500,mãe530|ame ante are ate atm ema entra entram era eram eta mane mante mar mare marte mate mena menta mera nem net neta rate rena reta tear tem tenra tera traem
epoca|67|época401,peça140,copa210,pão141,aço201,cão341,eco020|ape cape capo coe eca epa oca opa paco peao peco poca poe
artigo|86|artigo301,grato020,trigo111,grito340,tiro711,agir300,rio531|agro aro ati ato ator atrio gari gato gira giro goa gota gra grao grita ioga ira irao ita ora orgia ota raio rato ria rita rito rota tai tao tia tiao tio tira toa toga tora tori trago trai tri trio
prova|56|prova040,vapor101,voar100,avó301,par431,pão120|aro opa ora ova paro parvo pavor por pra pro proa vao var voa
sentir|56|sentir201,tênis020,rei250,ter021,set200|eis inter itens net reis rins ris sei senti ser sine site tens tire trens tres tri tris
atual|46|atual311,luta010,aula040,ala001,lua131|alta ata atua lata tal tau tua
olhar|56|olhar201,oral140,alho020,hora100,lar011,alô431|aro halo hao lao lho ola olha ora orla ralo rol rola rolha
versao|86|versão220,servo401,verso100,verão040,erva021,vaso611,ver221|aos are ares aro ave aves avo avos era eras eros ervas eva evo ora oras ore ova raso rave rosa rose sao ser sera serao serva soa soar soe sor sora vao var vas vera versa ves voa voar voe vos
contar|86|cantor100,contar101,tocar401,troca340,nota711,ano020,notar711|aco arco aro ato ator cano canto cao caro cona conta contra cor cora corta cota crato nao nato nora oca onca ora ota rato roca rota taco tao toa toca tona tora torna traco
camara|85|câmara000,marca201,arma501,amar040,cara020,raça430,cama701|ama amara ara arca carma maca mar mara rama
motivo|84|motivo010,moto501,mito301,tom101,ovo330,tio520,voo701|mio moi oito otimo tomo too vim vomito voto
rapido|85|rápido240,rádio701,odiar201,pai521,dia210,dar500,rio000|adi ado arido aro dai dao dira dirao doa doar doi dor dora doria ida ido ira irado irao opa ora pao par pardo pari paro pia pio pior piora pira podia por pra prado pro proa raio ria roda
banco|84|banco300,cano601,boca301,cabo010,cão230,aço001,ano520|abc baco bacon boa cona nao oba oca onca
jornal|66|jornal301,loja100,anjo230,oral050,alô511,lar101,ano031|aro jan lao lona nao nora ola ora orla ralo rol rola
porta|85|porta401,prato010,rato201,rota420,ator440,pato400,ato030|apto aro opa opta optar ora ota pao par paro parto pat por pra pro proa rapto tao toa top topa tora tropa
acabar|56|acabar201,cabra030,raça011,cara421,arca150,bar100|aba abarca abc abr abra abraca acaba ara barca
autor|65|autor201,rato240,rota020,ator200,ato521,rua021|aro auto ora ota out outra tao tau toa tora tua
curso|55|curso201,urso120,suco000,uso040,cor411|cru sor sou suor
radio|75|odiar601,rádio200,doar401,dia220,dor221,rio030,dar011|adi ado arido aro dai dao dira dirao doa doi dora doria ida ido ira irado irao ora raio ria roda
tornar|85|tornar040,notar501,ator211,rato020,nota410,ano530,raro701|aro ato nao nato nora ora orar ota rota tao toa tona tora torna
branco|86|branco030,banco311,barco111,braço310,boca701,obra350,cabo501|abc abr abro aco ano arco aro baco bacon bar boa bora broca bronca cano cao caro cobra cona cor cora nao nora oba oca onca ora rabo roca
comida|85|comida040,ácido101,maio000,moda511,dia020,mão510,dom530|aco adi ado amido amo cai caido caim caio cao cia cima cimo cio com coma comi comia dai dao dica doa doca doi iam ica ida ido ima macio maco mica mico mio moca moi moida oca
modelo|85|modelo020,modo111,mole511,óleo301,medo440,mel510,dom200|del demo doe doem dome doo elmo elo lodo melo mol molde ode
bairro|67|bairro201,barro030,abrir100,rabo011,obra250,rir501,bar541|abi abr abri abro aro bia bio bira birra boa boi bora ira irao oba obi ora orar raio raro ria rio
chamar|67|marcha040,chamar101,achar000,marca020,cama531,cara260,chá341|acha acham ama amar ara arca arma carma chama maca mar mara raca racha rama
costa|65|costa201,caso140,caos200,saco220,ato010,cão421,aço011|aos atos cosa cota cotas oca ota sao soa sta taco tacos tao tas toa toca tocas tos tosca
altura|77|altura120,atuar401,altar100,atual121,lutar040,aula621,luta160|ala alta ara ata atua aura lar lata laura lua luar rata rua tal tara tau tua ultra
dormir|56|dormir201,dom030,rir050,rio010,dor031,rim220|doi dormi ido mio moi mor morri rom
cabelo|86|cebola230,cabelo301,leão711,belo501,cabo300,bola250,boca010|abc abe aco alo baco bale beca beco bel bela bla boa cabe cable cal cale calo cao cela cla coe cola cole ebola eca eco ela elo laco lao leoa loba loca oba oca ola
premio|76|prêmio401,primo050,impor111,prime130,rio010,rei410,rim601|emi emir impoe irem meio mero mio moi mor more morei ore per peri pero pie pio pior poe poem por porem pre pro remo riem rom rompe rpm
sorte|75|setor020,resto001,sorte401,reto201,ter340,set400|eros esto ore retos rose ser soe sor teor tos tres
estilo|85|estilo020,leito301,selo040,lote511,lei510,tio701,sol100|eis elo elos esto ile ileso isto leio leis leitos lie lies lis liso los lotes otis sei seio set site sito soe solte tios tos
globo|74|globo030,lobo201,bolo110,golo401,gol400|blog boo logo
humano|75|humano020,mano311,unha001,ano501,mão140,mau400|ahn amo amou han hao hua hum manu mona nao nau nua num numa uma una unam uno
medico|66|médico301,décimo030,medo050,doce010,dom031,eco511|cedo cem cimo cio coe com come comi dei demo die doe doem doi dome emi ice ide idem ido medio meio mico mio moi ode
normal|85|normal010,ramo211,amor040,mano401,oral430,mar621,ano001|alo amo aro lao lar lona mal mao mol mola mona mor mora moral morna nao nora norma ola ora orla ralo rol rola rolam rom
corte|75|corte201,terço140,reto511,ter420,eco100,cor020|certo coe core cre etc ore teor torce
marca|75|marca301,cara040,cama010,arma111,raça320,amar601,maçã300|ama ara arca carma mar mara rama
perfil|74|perfil010,fiel401,rei211,lei030,ler430|file frei ile lie per peri pie pre rifle
verao|55|verão040,voar211,erva010,ver001,avó421|are aro ave era eva evo ora ore ova rave vao var vera voa voe
carta|64|carta100,cara101,raça301,arca501,taça030|ara ata cata catar rata tara traca
achar|64|achar030,raça001,cara301,arca010,chá300|acha ara racha
origem|76|grêmio000,origem501,giro001,ego201,rio020,rim420,rei440|emi emir geo gore irem meigo meio mero mio moi mor more morei ore rego remo riem rom
risco|65|risco020,riso111,rico301,cor040,rio300|cio cis cri crio cris csi ricos rios ris sic sor
seculo|76|século401,seco310,selo240,uso231,sol601,céu030,suco011|celso ceus coe cole eco ecos elo elos leu los luso ouse sec secou seu soe sou soul sue sueco sul use
classe|74|classe030,case501,cela201,seca000,sal410|caes cal cale cases celas cla clas eca ela elas essa las lesa sec secas sela
funcao|56|função201,cano020,ano240,cão050,aço011|cona faco fan foca nao nau nua nuca oca onca ouca ufa una uncao uno
evitar|85|evitar220,arte501,reta211,tia300,ter701,ver010,vir011|are ate ati atire ative ave eia eita era erva eta eva evita iate ira ita iva rate rave rei ria rita tai tear teia tera teria tira tire tive tiver trai trave tri vai var veia vera veria vetar via vier vira vire vita
marido|87|marido611,rádio340,irmão320,odiar301,mira030,irmã131,moda200|adi admiro ado amido amir amo amor arido aro dai dao dar dia dira dirao doa doar doi dom dor dora doria dormi dormia iam ida ido ima ira irado irao maio maior mao mar mari mio moi moida mor mora ora raio rami ramo ria riam rim rima rio roda rom
saida|46|saída301,saia040,ida110,asa031,dia101|ada adi aids asia dai das dias ias idas isa sada sadia sai sia sida
praca|56|praça000,arca201,capa130,raça421,cara150,par001|apa ara para pra
antigo|66|antigo040,gato221,gota220,nota011,tio301,tia300,ano521|anti ati ato goa ioga ita nai nao nato ota tai tango tao tiao tina tino toa toga tona tonga
casal|55|casal000,casa001,sala020,sal201,asa321,ala140|alas alca alcas cal cala cla clas las saca
metros|77|metros311,metrô040,termo011,resto160,setor220,sorte601,mês400|eros esto mero meros meto mor more mores morse morte mortes mostre mote ore remo reto retos rom rose sem ser set soe som some sor tem temo temor temos teor ter termos tom tome tos trem tres
trazer|65|trazer000,terra001,rezar501,arte201,reta020,ter340|are ate era erra eta rate reza tear tera traz traze zerar
troca|85|tocar310,troca701,rota440,ator301,rato020,arco011,caro511|aco aro ato cao cor cora corta cota crato oca ora ota roca taco tao toa toca tora traco
onibus|56|ônibus401,bônus050,sino100,boi220,uso131|bio bios bis bois bons ions nos nus obi sob sou sub subi subo sui uni uno uns
doenca|67|doença030,conde001,doce201,onda501,dano200,cena431,dona250|acne aco ade ado ande ando ano aonde cade cano cao cedo coe cona cone dance danco dane dao doa doca doe eca eco nado nao neo noe oca ode onca onde
lidar|55|lidar020,ida301,dia200,lar021,dar221|adi ali dai dali dira ira lai lia lida lira rali ria
duvida|47|dúvida201,vida000,uva120,dia050,ida041|adi dai diva duda iva vai via viu
graca|55|graça040,carga201,raça000,cara411,arca120|agra ara caga cagar gra
seguro|74|seguro020,euro401,urso001,uso000,ego400|eros euros geo gerou gore gus ore ouse rego reu reus rogue rose rouge rue ser seu soe sor sou sue suor surge urge use
mestre|85|mestre010,temer501,meter101,trem311,tese030,mês520,set721|este eter mete sem ser serem sete tem teme ter terem teres treme tres
padrao|66|padrão301,doar030,dar031,pão111,par300,dor250|ada adao ado adora apa ara arao aro dao dara darao doa dora opa ora para parado pardo paro por pra prado pro proa roda
buscar|66|buscar401,cuba200,cura201,usar150,rua030,bar011|abc abr abu bau brusca busca cru crua cubas cubra curas ruas sua suar sub suba urca ursa usa
diario|85|diário010,odiar001,rádio040,doar501,dar201,dor500,raio701|adi ado arido aro dai dao dia dira dirao diria doa doi dora doria ida ido ira irado irao iria ora ria rio roda
jardim|76|jardim401,rima110,irmã250,mira201,dia030,rim420,mar621|adi amir dai dar dira iam ida ima ira mari mija mijar rami ria riam
opcao|84|opção110,copo101,copa501,poço030,aço530,cão311,pão711|capo oca oco opa paco poca pocao
alegre|56|alegre101,geral050,real421,ler020,lar000|age are argel ela ele era erga gael gale gear gel gera gere gra lage reage rega rege
famoso|65|famoso020,sofá001,soma201,som421,mão501|amo amos aos fas fomos maos mas mofo sao soa soam soo
perda|75|pedra401,padre010,perda040,dar101,par400|ade ape arde are der dera epa era pare per pera pra pre
termo|57|termo000,metrô301,reto120,tom240,ter241,trem160|mero meto mor more morte mote ore remo rom tem temo temor teor tome
compra|86|compra201,campo150,março511,amor010,copa030,ramo420,moça711|aco amo arco aro cao capo caro com coma cor cora maco macro mao mar mor mora oca opa ora paco pao par paro poca pomar por porca pra pro proa roca rom rpm
ferias|86|férias301,frase050,feira130,fera501,fase010,rei520,sair701|aires are ares eia eis era eras far farei fas feia feias feiras feras fia fies frei fria frias ias ira isa reais reis ria ris safe sai sei ser sera seria sia
teatro|86|teatro501,torta340,trato320,reta300,teto321,arte030,reto050|are aro ate ato ator era eta ora ore ota rate rato rota tao tate tato tear teor ter tera terao tetra toa tora trate treta trote
terca|57|terça321,acre140,cera060,arte120,ter201,reta000|are ate cate certa cre eca ecra era eta etc rate recta tear tera trace
correr|46|correr001,crer000,erro040,cor331,eco201|cerro coe core corre cre error ore roer
teoria|76|teoria401,tiro340,arte110,trio201,raio611,tio030,tia031|are aro ate ati atire ato ator atrio eia eita era eta iate ira irao ita ora ore ota rate rato rei reta reto ria rio rita rito rota tai tao tear teia teor ter tera terao teria tiao tira tire toa tora tori trai tri
gestao|67|gestão040,gesto221,gota220,gato511,gás041,ego301,set200|age aos ate ato atos esgota esta estao esto eta gaste gasto gate gates gatos geo goa gosta goste gotas ota sage sao sega seta soa soe sta tao tas toa toga tos
portal|86|portal150,porta511,prato211,oral030,rota420,pato711,alto001|alo apto aro ato ator lao lar lato ola opa opta optar ora orla ota pal pao par paro parto pat polar por pra pro proa prol ralo rapto rato rol rola tal talo tao toa tola top topa tora tropa
predio|76|prédio201,podre150,poder200,pedir030,doer401,dor010,rio601|dei depor der die doe doi ide ido ode ore pedi pedro peido per perdi peri pero pie pio pior pode poe por pre pro rei ride
animal|86|lâmina201,animal030,mania150,lama110,mala401,mina400,alma701|ala ali alia ama ana anima iam ima lai lana lia liam lima lina maia mal mali mana mani manila mil nai
cuidar|66|cuidar301,cura210,cair501,dica040,rua350,dar330,cia131|adi cai caiu cri cria cru crua cuida dai dia dira dura ica ida ira ria rica riu rui urca uri
lutar|46|lutar011,luta010,rua050,lar301,lua231|luar tal tau tua ultra
mandar|76|mandar401,drama010,nadar201,andar230,amar601,dama011,arma350|ada adam ama ana anda andam ara dana dar dara mana manda mar mara nada nara rama rana
cartao|86|cartão001,tocar030,troca201,carta411,cara350,arco420,taça601|acao aco aorta ara arao arca aro ata ato ator cao caro cata catar cor cora corta cota crato croata oca ora ota raca racao rata rato roca rota taco tao tara toa toca tora traca tracao traco
enviar|66|enviar030,erva401,nave001,rei300,vir231,ver050|are ave eia envia era eva ira iva nai nair rave reina rena ria vai van var veia vera veria via vier vira vire
facto|56|facto111,fato020,ato040,cão301,aço200|cota faco foca oca ota taco tao toa toca
palco|75|palco020,cola201,laço000,copa411,alô440,cão621,pão021|aco cal calo capo cla lao loca oca ola opa paco pal poca
otima|47|ótima121,mito040,mato060,mota020,maio311,tom001,tia000|amo ati atm ato iam ima ita mao mio moi moita ota tai tao tiao timao tio toa toma
bater|55|bater020,arte411,reta201,ter000,bar021|abe abr abre are ate bate berta beta era eta rate tear tera
almoco|76|almoço101,calmo000,colo030,moça050,cola321,laço340,mão621|aco alo amo cal calo cao cla com coma como lao loca locao loco maco mal mocao moco mol mola oca oco ola
cadeia|64|cadeia000,dica201,dia030,cia220,ida401|acai acida ada ade adi cada cade cai caia caida ceia dai dei die eca eia ica ice ide
calor|85|colar320,coral701,calor501,oral440,laço301,caro030,cola010|aco alo arco aro cal calo cao cla claro cor cora lao lar loca lorca oca ola ora orla ralo roca rol rola
reacao|67|reação030,cera331,acre150,cara011,caro010,arco501,área201|acao aco ara arao arca are aro cao ceara coe cor cora core cre eca eco ecra era oca ora ore raca racao roca
salvar|57|salvar001,lavar020,vara221,sala000,ala301,asa250,sal441|alas alva ara ava aval lar larvas las lava lavras rasa salva sara val vala valas valsa var varal varas vas
gostar|76|gostar401,grato010,ator211,gota011,grão350,gato621,gás400|agro aos aro astro ato atos gasto gatos goa gosta gotas gra graos gratos ora oras ota raso rato ratos rosa rota rotas sao soa soar sogra sor sora sta tao tarso tas toa toga tora tos trago tras
perigo|57|perigo101,gripe020,giro140,rei341,ego421,rio260|geo gore ore pego per peri pero pie pio pior poe por pre prego pro rego
pista|55|pista040,país211,pai210,pia020,tia401|ati ias ips isa ita pas pat pisa pita psi sai sia sita spa sta tai tais tas tias
vender|75|vender100,dever401,verde101,rede601,neve330,ver040|der deve eden eve nerd rende reve vende
figura|87|figura050,fúria121,fugir030,agir401,guia100,grau410,fuga701|agiu far fia fria fugi fugia fui fura gari gira gra guiar guri ira ria riu rua rui ufa uri
fechar|66|fechar020,acre501,café001,fera200,cera221,chá050|ache are cre eca ecra era face far fecha hera
quadro|84|quadro010,duro101,doar501,rua530,dor030,dar500|ado arduo aro dao doa dora dou duo dura durao ora quao quo roda
parede|85|parede210,perda501,padre301,pedra701,rede040,dar530,par021|ade adere ape arde are der dera epa era pare pede per pera perde pra pre
servir|56|servir201,ver110,rei040,vir021,rir250|eis reis ris sei ser servi ves vier vies vire vis
cheiro|85|cheiro230,herói701,cheio501,rico211,cor010,rio040,eco001|chi choi chore chorei cio coe core cre creio cri crie crio hei ice ore rei rice
novela|67|novela010,leão301,alvo030,anel511,vela231,nave160,avó031|alo ano ave ela elo eva evo lane lao lave lavo lena leoa leva levo lona nao nela neo nevoa noe noel nov nova nove novel ola ova oval val vale van vao voa voe von
bolsa|64|bolsa100,bola101,sol401,sal030,alô320|aos bla boa boas bolas lao laos las loba los oba ola sao soa sob sola
braco|85|barco501,braço310,boca311,rabo240,obra711,cabo020,bar111|abc abr abro aco arco aro baco boa bora broca cao caro cobra cor cora oba oca ora roca
camisa|66|camisa201,cama020,saia150,casa200,maçã001,cia431,asa501|acai acima ama amas asia asma cai caia caiam caim cais camas casam cima cis cisma csi iam ias ica ima isa isca macas macia macias maia maias mais mas mica saca saci sai saiam sama sia sic sim
piada|73|piada010,dia101,pai401,ida420,pia400|ada adi apa dai
camera|85|câmera040,marca101,área511,amar000,arma020,cama410,maré701|acre ama ame ara arame arca are caem cara carma ceara cem cera cre eca ecra ema era eram maca macae mae mar mara meca mera raca rama
idiota|56|idiota201,dia050,ida220,tia100,ato030,tio240|adi ado ati dai dao dita dito doa doi ido ita ota tai tao tiao tida tido toa toda
limite|46|limite001,item010,time040,mel201,lei331|emi ile lie meti mil tem
cantar|86|cantar101,carta010,raça040,taça311,cara330,arca521,cana450|ana anta ara ata canta cata catar nara nata rana rata tara traca tranca
lancar|86|lançar201,calar230,canal501,raça410,cara050,ala010,cana001|alca ana ara arca cal cala carnal cla clara lana lanca lar nara rana
letra|66|letra000,reta301,tela030,real121,ter320,ler150,arte511|alter are ate ela era eta lar late later rate tal tear tera
arvore|67|árvore010,verão501,erva230,raro001,erro231,voar301,ver050|are aro ave avo era erra eva evo ora orar ore ova rave roer vao var vera voa voe
aldeia|65|aldeia040,ideal101,ida010,ala521,dia320,lei401|ada ade adi ali alia dai dalai dali dei del dela deli die edil eia ela ide ile lai leda leia lia lida lide lie
cortar|86|trocar240,cortar601,troca300,tocar301,carro320,arco010,raro001|aco aro ato ator cao caro cor cora corra corta cota crato oca ora orar ota rato roca rota taco tao toa toca tora traco
escala|76|escala101,casal050,seca000,sala030,casa321,case320,cela611|acesa ala alas alca alcas asa caes cal cala cale celas cla clas eca ela elas las lesa saca sal sec sela
metodo|84|método010,medo101,modo501,moto301,dom520,tom701|demo doe doem dome doo dote meto mote ode tem temo todo tome tomo too
ponta|85|ponta401,pano400,pato340,nota420,ano210,ato211,pão030|apto nao nato opa opta ota pan pat tao toa tona top topa
votar|66|votar411,voar150,rota230,ator201,avó020,ato021,rato011|aro ora ota ova tao toa tora vao var voa vota
anual|56|anual030,aluna101,luna301,aula100,lua431,ala250|ana anula lana luana nau nua nula una
piloto|46|piloto201,tipo000,topo001,polo020,tio050|oito opio pio poli pool tolo too top
solar|55|solar201,oral140,sal200,sol421,alô010,lar001|aos aro lao laos las los ola ora oras orla ralo raso rol rola rosa sao soa soar sola sor sora
tarefa|76|afetar000,tarefa301,área050,arte030,reta320,fera340,ter521|afa afeta ara are ata ate era eta far fara farta fate rafa rata rate tara tear tera
secao|84|seção020,seco201,caos401,case001,seca200,saco430,caso701|aceso aco acoes aos caes cao coe cosa eca eco ecos oca sao sec soa soe
oferta|86|oferta401,frota140,forte020,afeto000,fera410,fato701,fator701|afro are aro arte ate ato ator era eta far faro farto fate feto for fora ora ore orfa ota rate rato reta reto rota tao tear teor ter tera terao toa tora
acucar|85|açúcar110,caçar501,cacau101,arca440,caça030,cura301,rua721|ara aura cara cru crua cuca raca urca
chorar|66|chorar000,rocha501,carro001,raro030,hora321,chá150,chão150|acho aco arco aro cao caro chora cor cora corra hao oca ora orar roca
comite|85|comitê020,item501,mito311,time400,eco701,tom240,tio101|cem cimo cio cite cito coe com come cometi comi emi etc etico ice meio meti meto mico mio moi mote tem temo tico tome tomei
dancar|86|dançar401,dança040,andar111,nadar200,cana430,cara721,raça450|ada ana anda ara arca cada dana dar dara nada nara rana
causar|86|causar050,acusar501,causa100,cura101,casa030,asa540,usar721|acusa ara arca aura cara caras casar cru crua curas raca racas rasa rua ruas saca sacar sacra sara sarau sua suar urca ursa usa usara
doutor|56|doutor101,touro040,duro020,ouro321,dor100|doo doou dou douro duo odor oro out outro rodou todo too toro tudo
apoiar|76|apoiar401,praia200,raio340,rio621,pia201,pai010,pão011|apa apoia ara arao aria aro iara ira irao opa ora paira par para pari paro pio pior piora pira por pra pro proa raia ria
colega|76|colega401,lago110,leão111,cego330,gelo601,galo350,gol040|aco age algo alo cal cale calo cao cega cela cla coe cola cole eca eco ego ela elo gael gale gel geo goa goela gola gole laco lage lao lego leoa loca oca ola olga
poesia|85|poesia230,sapo211,peso511,sopa701,piso010,pai011,país011|aos ape apoie apos eia eis epa espia espiao ias ips isa opa ops paes pao pas peao pes pesa pia pie pio pisa poe pois pos posa pose psi sai saio sao sei seio sia siao soa soe spa
treino|86|treino201,noite030,reino001,terno200,neto421,tiro440,trio711|entro inter neo nero net nitro noe noir norte note notei ore rei reno reto rio rito tenor teor ter tino tio tire tori torne tornei tri
drama|74|drama000,dama001,amar201,arma401,mar420,dar601|ada adam ama ara dara mara rama
editor|66|editor020,trio321,reto521,tiro050,doer001,dor000,tio401|dei deito der die diet direto dito doe doi dote ide ido ode ore rei retido ride rio rito tedio teor ter tido tire tori tri
moeda|55|moeda401,moda140,medo211,mãe020,mão210,dom001|ade ado ame amo dao demo doa doe doem dome ema made ode
salao|74|salão130,sala401,alô410,asa211,ala010,sal001,sol601|alas aos lao laos las los ola sao soa sola
acaso|85|acaso120,casa111,saco311,caos501,caso040,asa510,aço711|acao aos cao cosa oca saca sao soa
coluna|67|coluna040,aluno101,cano000,luna020,cola511,lua241,laço160|aco alo ano cal calo calou cao cla cona lanco lancou lao loca lona louca luca nao nau nua nuca nula nulo oca ola onca ouca una uncao uno
provar|57|provar401,vapor010,prova040,voar231,raro060,avó001,par041|aro opa ora orar ova pao paro parvo pavor por porra pra pro proa vao var voa
atacar|75|atacar020,carta501,arca240,cara211,taça011,raça300|acatar ara ata ataca cata catar rata tara traca
gloria|86|glória501,loira340,ligar711,largo200,liga201,lago020,gol001|agil agir agro algo ali alo aro galo gari gira giro goa gola gorila gra grao grilo ioga ira irao lai lao lar lia ligo lira ola olga ora oral orgia orla raio rali ralo ria rio rol rola
marcar|85|marcar140,marca201,amar611,maçã200,cama420,mar020,arma001|ama ara arca arcar armar cara carma mara raca rama rara
resumo|76|resumo120,sumo321,muro340,euro101,uso150,mês000,som501|eros euros mero meros meu meus mor more mores morse mouse muros ore ouse remo reu reus rom romeu rose rue rum rumo rumos sem ser seu soe some sor sou sue suor urso use usem
tensao|86|tensão040,tenso501,santo200,nota021,neto020,ano301,set530|anoes anos anote ante antes aos ate ato atos entao esta estao esto eta nao nas nato neo nesta net neta netos noe nos notas note notes ota sao sena senao senta sento seta soa soe sta tao tas tens tensa toa tona tons tos
morar|56|morar020,ramo221,amor140,raro421,mão101,mar100|amo aro mor mora morra ora orar rom
cavalo|75|cavalo100,vocal301,cola320,laço340,vaca030,avó621,alvo011|acao aco acola ala alca alo alva ava aval cal cala calo cao cava cla cova lao lava lavo loca oca ola ova oval val vala vao voa
coroa|65|coroa101,caro040,arco020,coro311,aço000,cão310,cor501|aro cora oca oco ora oro roca
formar|85|formar020,forma501,morar201,raro040,ramo000,mar530,amor701|afro amo aro far faro for fora foram mao mor mora morra ora orar orfa rom
metal|74|metal220,meta401,tema201,tela601,mãe010,mel011|alem ame ate atm ela ema eta late lema mal male malte mate tal tem
rocha|84|rocha320,chão701,caro301,arco501,hora010,chá300,cor101|acho aco aro cao chora cora hao oca ora roca
visual|47|visual011,vila010,uva040,lua060,sal301|ali ias isa isla iva lai las lia lis lisa luas luis lusa luva luvas sai saiu sia silva sua sui sul usa uvas vai vais val vas via vias vil vilas vis visa viu
falso|55|falso201,sofá140,alô210,sol401,sal020|aos falo fas lao laos las los ola sao soa sola
mental|86|mental240,metal611,anel321,tema410,tela020,meta001,mel000|alem ame ante ate atm ela ema eta lane late lema lena lenta mae mal male malte mane mante mate mena menta nela nem net neta tal tem
ritmo|65|ritmo401,mito220,trio140,tiro200,tom201,rio010,rim011|mio moi mor rito rom timor tio tori tri
rotina|67|rotina010,notar101,trio040,nota331,raio260,tiro531,tia041|ano anti aro ati ato ator atrio intra ira irao ita nai nair nao nato nitro noir nora ora ota rato ria rio rita rito rota tai tao tiao tina tino tio tira tirano toa tona tora tori torna trai tri
escuro|86|escuro201,curso040,euro411,urso420,suco621,uso701,céu500|ceus coe cor core cores cre cru cure eco ecos eros euros ore ouse recuo recuso reu reus rose rue score sec seco secou ser seu soe sor sou sucre sue sueco suor use
major|74|major220,ramo201,amor501,mar400,mão030|amo aro mor mora ora rom
trecho|85|trecho230,corte201,terço501,reto701,ter500,eco100,cor020|certo chore coe core cre etc ore teor torce
casado|85|casado230,acaso401,saco211,casa410,caso701,asa020,caos011|acao aco ada adao ado aos cada cao cosa dao das doa doca docas dos oca saca sada sao soa soda
roubar|76|roubar140,rubro201,burro220,barro000,obra621,rabo421,bar001|abr abro abu aro bau boa bora burra oba ora orar raro rouba rua
sombra|85|sombra010,sabor501,rabo230,soma011,obra301,som500,bom520|abr abro ambos amo amor amos aos aro bar boa boas bora mao maos mar mas mor mora oba obras ora oras rambo ramo ramos raso rom rosa sao soa soam soar sob sobra sobram somar sor sora
nocao|46|noção201,cano000,ano040,aço120,cão031|cona nao oca oco onca
perdao|86|perdão220,podre501,pedra311,poder711,doer040,perda011|ade ado ape arde are aro dao dar deparo depor der dera doa doar doe dor dora epa era ode opa opera ora ore padre pao par pardo pare pareo paro peao pedro per pera perdoa pero pode podera poe por pra prado pre pro proa roda rodape
alcool|75|álcool140,local201,laço411,cola000,colo001,alô420,cão601|aco cal calo cla lao loca locao loco oca oco ola
autora|67|autora030,atuar001,autor000,ator221,rota250,rato431,rua511|aorta ara arao aro ata ato atua aura auto ora ota out outra rata tao tara tau toa tora tua
coelho|46|coelho201,óleo020,olho040,colo011,eco100|coe cole colhe elo lhe lho loco oco olhe
copia|75|cópia401,copa220,pico201,pão340,pai010,pia011,cia400|aco cai caio cao capo cio ica oca opa paco pio poca
leitor|67|leitor311,leito040,trio260,lote020,ler041,lei310,tiro501|elo ile leio lie litro ore rei reto rio rito rol role teor ter tio tire tori tri
salto|66|salto311,alto050,ato320,sal131,alô501,sol130|altos aos atos lao laos las lato los ola ota sao soa sola solta sta tal talo tao tas toa tola tos
licao|57|lição040,laço411,cola120,cia241,alô260,aço201,cão100|ali cai caio cal cali calo cio cla ica lai laico lao lia loca oca ola
limpar|76|limpar101,irmã050,mira321,rima340,rim010,pai130,pia621|ali amir iam ima impar ira lai lar lia liam lima limpa lira mal mali mar mari mil paim pal par pari pila pilar pira pra prima rali rami ria riam rpm
urbano|47|urbano011,rabo020,obra060,bar241,ano301,rua100|abr abro abu aro bau boa bora bruna bruno nao nau nora nua oba ora rouba una uno urna
oculos|67|óculos060,louco421,suco031,colo220,soco201,solo200,uso010|colou loco los loucos luso oco ouco sol soluco soo soou sou soul sul
gritar|66|gritar201,tirar010,trair011,agir240,tia431,rir050|ati gari gira girar gra grita ira ita ria rita tai tira trai tri
oceano|85|oceano100,noção501,cano201,cena020,eco011,ano340,aço530|acne cao coe cona cone eca nao neo noe oca oco onca
sentar|74|sentar130,arte201,reta501,set410,ter010|ante antes are ares artes ate entra era eras esta estar eta nas nesta net neta rate rena resta retas sena senta ser sera seta sta tas tear tenra tens tensa tera teras trans transe tras trens tres
adulto|85|adulto030,alto501,luta200,lado111,alô321,lua510,ato711|ado auto dao doa dou dual duo lao lato laudo lutado luto ola ota out tal talo tao tau toa toda tola tua tudo
avisar|67|avisar201,raiva140,sair020,saia511,vara100,asa011,vir441|ara aria arias asia ava avisa iara ias ira isa iva raia rasa ria ris sai saira sara sia sirva vai vaias vais var varas varia varias vas via vias vira vis visa
bolso|64|bolso130,bolo501,lobo201,solo000,sol001|bolos boo lobos los sob soo
basico|67|básico020,sábio221,coisa160,bico021,cabo040,boca511,boi301|abc abi aco aos baco basco bia bica bicos bio bios bis boa boas bocas bois cabos cai caio cais cao caos caso cia cio cis cosa csi ias ica isa isca oba obi oca saci saco sai saio sao sia siao sic soa sob socia
frota|85|fator210,frota601,ator401,rato430,fato211,ato040,rota011|afro aro far faro farto for fora ora orfa ota tao toa tora
manual|86|manual101,aluna110,anual511,lama040,alma450,mala721,aula430|ala ama ana anula lana lua luana luna mal malu mana manu mau mula nau nua nula num numa uma una unam
pacote|67|pacote010,época511,poeta011,pato230,pote231,copa301,peça160|aco ape apto ate ato cao cape capo cate coe cota eca eco epa eta etc oca opa opta ota paco pacto pao pat peao peco poca poe taco tao tape toa toca top topa
poeta|56|poeta020,pote021,pato411,ato240,pão101|ape apto ate epa eta opa opta ota pat peao poe tao tape toa top topa
templo|85|templo010,motel501,tempo101,pote311,mole040,mel500,lote701|elmo elo melo meto mol mote pelo poe poem pole tem temo tom tome top
barato|85|barato000,botar001,obra501,rabo040,ator220,bar510,rato711|aba abr abra abro aorta ara arao aro ata ato barao bata bato boa bora bota brota oba ora ota rata rota tao tara toa tora
emocao|56|emoção201,moça150,cão230,mãe210,eco411,aço020,mão011|ame amo caem cem coe com coma come como eca ema maco meca mocao moco oca oco
oracao|85|oração240,coroa601,caro420,coro211,arca400,arco010,cara001|acao aco ara arao aro cao cor cora oca oco ora oro raca racao roca
panico|85|pânico010,piano301,cópia501,pano011,copa240,pai520,pico711|aco ano cai caio cano cao capo cia cio cona ica inca nai nao nico oca onca opa opina paco pan pao pia pina pinca pino pio poca
abrigo|85|abrigo010,briga201,obra511,agir011,raio440,giro711,boi520|abi abr abri abro agro aro bar bia bio bira boa bora gari gira goa gra grao ioga ira irao oba obi obriga ora orgia rabo ria rio
ativo|46|ativo211,avó050,tio130,tia010,ato001|ati ita iva ota ova tai tao tiao toa vai vao via vita voa vota
ficcao|84|ficção010,coca501,cia311,aço530,fio101,cão711|caco cai caico caio cio faco fia fica fico foca foi ica oca
abraco|86|abraço201,braço030,barco100,cabra011,cabo401,obra250,boca420|aba abc abr abra abro acabo acao aco ara arao arca arco aro baco bar barao barca boa bora broca cao cara caro cobra cor cora oba oca ora rabo raca racao roca
maluco|85|maluco040,calmo501,cola111,moça020,laço300,lua301,mau530|aco alo amo amou cal calo calou cao cla com coma lao loca louca luca maco mal malu mao mol mola muco mula oca ola ouca oucam uma
nascer|86|nascer301,secar320,carne701,acre511,seca010,cena101,cera150|acne acres are ares caes carnes case cenas cesar cre eca ecra era eras nas nasce rena sec sena ser sera
painel|66|painel020,pena021,anel050,pai201,pia200,lei521|ali ape eia ela epa ile lai lane leia lena lia lie lina nai naipe nela nepal pal pan pane pela penal pie pila pina pine plane plena
pedaco|76|pedaço301,época200,doce320,copa250,peça030,eco621,pão031|aco ade ado ape cade cao cape capo cedo coe dao doa doca doe eca epa oca ode opa paco peao pecado peco poca pode poe
postar|85|postar140,porta501,prato201,sapo000,sopa001,rota410,pato701|aos apos apto aptos aro astro ato ator atos opa ops opta optar ora oras ota pao par paro parto partos pas pasto pastor pat patos por portas pos posa posar posta pra pras pratos pro proa pros prosa rapto raso rato ratos rosa rotas sao soa soar sopra sor sora spa sta tao tarso tas toa top topa tops tora tos tras tropa tropas
aluno|46|aluno311,luna010,ano150,alô001,lua131|lao lona nao nau nua nula nulo ola una uno
formal|86|formal030,farol101,forma301,flora300,ramo010,amor701,flor521|afro alo amo aro falo far faro for fora foram lao lar mal mao mar mol mola mor mora moral ola ora oral orfa orla ralo rol rola rolam rom
julgar|66|julgar001,lugar020,grau221,lua301,rua421,lar300|gra jul julga jura luar
musico|74|músico020,suco401,sumo001,uso211,som400|cimo cio cis com comi csi mico mio moi muco mui sic sim sou sui suico sumico
atrair|66|atrair030,atirar501,tirar301,trair011,rir050,tia300|ara aria ata ati atira atrai iara ira ita raia rara rata ria rita tai tara tiara tira trai trara traria tri
atraso|66|atraso301,ator020,rato101,rota250,asa330,ato300|aorta aos ara arao aro astro ata atos atras ora oras ota rasa raso rata ratos rosa rotas sao sara sata soa soar sor sora sta tao tara tarso tas toa tora tos tras
gratis|47|grátis001,agir020,sair050,gás000,tia241|ati gari gira giras gra grita ias ira isa ita ria ris rita sai sia siga sita sta tai tais tas tias tira tiras trai tras tri tris
micro|55|micro020,rico111,rim321,rio401,cor200|cimo cio com comi cri crio mico mio moi mor rom
vestir|65|vestir020,rei401,ver200,vir021,set221,ter240|eis reis ris sei ser servi site tire tive tiver tres tri tris ves vesti vier vies vire vis viste
aposta|86|aposta050,sapato201,pasta011,tapa521,sapo200,pato430,sopa721|aos apa apos apta apto aptos asa ata ato atos opa ops opta ota pao pas pasto pat pata patas patos pos posa posta sao sata soa spa sta tao tapas tas toa top topa tops tos
acido|74|ácido100,dica401,cia201,ida020,aço430,dia011,cão611|adi ado cai caido caio cio dai dao doa doca doi ica ido oca
buraco|86|buraco501,braço150,barco320,cabo301,boca711,cuba300,cura010|abc abr abro abu aco arco aro baco bar bau boa bora broca cao caro cobra cor cora cru crua cubo cubra oba obra oca ora ouca rabo roca rouba rua urca
calar|65|calar100,cara101,raça501,arca020,ala321,lar240|alca ara cal cala cla clara
chato|75|tocha020,chato401,chão140,chá400,aço101,cão000,ato601|acho chat cota hao oca ota taco tao toa toca
recado|86|acorde050,recado201,corda011,credo010,doer401,acre230,doce400|aco ade ado arco arde are aro cade cao caro cedo cedro cera coe cor cora core cre dao dar der dera doa doar doca doe dor dora eca eco ecra era oca ode ora ore roca roda
relato|67|relato000,letra201,tela220,leão040,alto521,ler041,real060|alo alter are aro arte ate ato ator ela elo era eta lao lar late later lato leoa lote ola ora oral ore orla ota ralo rate rato reta reto rol rola role roleta rota tal talo tao tear telao teor ter tera terao toa tola tolera tora
cobrir|66|cobrir201,rico140,bico220,cor200,boi511,rio010,rir011|bio cio cobri corri cri crio obi
fumaca|74|fumaça000,cama401,maçã201,fama130,mau420|afa ama faca facam fuma macau ufa uma
coleta|76|coleta101,alto150,tela030,cela301,lote010,cola300,leão501|aco alo ate ato cal cale calo cao cate celta cla coe cole cota eca eco ela elo eta etc laco lao late lato leoa loca oca ola ota taco tal talo tao tecla telao toa toca tola
crenca|56|crença401,carne020,cena150,cera201,acre011|acne are cancer cerca cre eca ecra era rena
grito|85|grito300,trigo601,giro301,trio030,tiro111,rio520,tio440|rito tori tri
meados|86|meados401,moeda020,seda211,medo021,dose430,mesa400,mês721|ade ado ame ames amo amos aos damos dao das demo demos des doa doe doem does dom dome dos ema made mae maes mao maos mas medos moda modas moedas ode saem sao sem soa soam soda soe som soma some
notar|75|notar301,ator040,rota011,rato010,nota300,ato330,ano601|aro nao nato nora ora ota tao toa tona tora torna
ladrao|67|ladrão020,dólar221,lado021,doar511,oral050,dor301,ala101|ada adao ado adora alo ara arao aro dao dar dara darao doa dora ladra lao lar ola ora orla ralado ralo roda rol rola
loira|74|loira220,raio401,oral300,alô211,rio030,lar011|ali aro ira irao lai lao lia lira ola ora orla rali ralo ria rol rola
montar|87|montar001,notar020,manto000,tomar221,mato240,mota531,mano460|amo amor ano aro atm ato ator mao mar mona monta mor mora morna morta nao nato nora norma nota notam ora ota ramo rato rom rota tao toa tom toma tona tora torna tornam
testar|74|testar130,arte201,reta501,set410,ter010|are ares artes ate era eras esta estar eta rate resta retas ser sera seta sta tas tate tear tera teras testa tetas tetra tras trate tres treta tretas
macho|75|macho201,chão220,moça511,cão440,aço040,chá021,mão200|acho amo chamo com coma hao maco oca
operar|56|operar201,raro050,erro030,par210,pão000|ape are aro epa era erra opa opera ora orar ore pare pareo paro peao per pera pero poe por porra pra pre pro proa reparo repor roer
cobrar|87|cobrar140,carro421,barro621,braço060,barco201,boca200,cabo420|abc abr abro aco arco aro baco bar boa bora broca cao caro cobra cor cora corra oba obra oca ora orar rabo raro roca
corda|85|corda501,caro320,arco301,doar010,dor101,cor500,dar440|aco ado aro cao cora dao doa doca dora oca ora roca roda
deitar|86|editar401,deitar220,dieta200,reta450,dia221,tia040,arte021|ade adi arde are ate ati atire dai dar darei date dei deita der dera die diet dira direta dita ditar edita eia eita era eta iate ida ide ira ita rate rei ria ride rita tai tarde tear teia ter tera teria tida tira tire trade trai tri triade
lesao|65|lesão301,leão040,selo100,alô330,sal021,sol521|aos ela elas elo elos lao laos las leoa lesa los ola sao sela soa soe sola
carvao|76|carvão301,voar020,caro050,arco100,vaca330,vara601,avó101|acao aco ara arao arca aro ava cao cara cava cavar cor cora cova cravo oca ora ova raca racao roca vao var varao voa
galera|76|galera101,geral100,área401,real320,lar621,ala150,ler030|age agra alega alegar alegra ara are areal argel ela era erga gael gala gale gear gel gera gra graal lage larga rega
piano|75|piano220,pano411,ano240,pia221,pai030,pão601|nai nao opa opina pan pina pino pio
soltar|86|soltar501,salto110,solar111,oral050,alto030,sal440,sol500|alo altos aos aro astro ato ator atos lao laos lar las lato los ola ora oras orla ota ralo raso rato ratos rol rola rosa rota rotas sao soa soar sola solta sor sora sta tal talo tao tarso tas toa tola tora tos tras
violao|75|violão040,vilão201,alvo000,vila411,avó001,voo410,ovo611|ali alo iva lai lao lavo lia ola oliva ova oval vai val vao via vil viola voa
dolar|66|dólar130,lado201,doar501,oral010,lar331,dar150,dor001|ado alo aro dao doa dora lao ola ora orla ralo roda rol rola
portao|86|portão050,porta411,prato020,pato410,topo611,ator221,par101|apto aro ato opa opor opta optar ora oro ota pao paro parto pat por porao porto potro pra pro proa rapto rato rota tao toa too top topa tora toro tropa
livrar|65|livrar020,virar301,vila001,vir300,rir501,lar140|ali ira iva lai lia lira livra rali ria rival vai val var via vil vira viral
escada|84|escada210,case501,seda201,casa701,seca430,asa030|acesa ada ade cada cade caes das des desca eca saca sada sec
placar|85|placar220,placa401,praça601,calar340,capa201,ala030,raça001|alca apa ara arca cal cala cara cla clara lapa lar pal pala par para pra
habito|64|hábito020,boi511,tio311,tia101,ato000|abi ati bati bato bia bio bit boa bota hao hiato ita oba obi ota tai tao tiao toa
ilusao|75|ilusão120,asilo101,uso601,lua311,sal000,sol040,alô521|ali aos ias isa isla islao isola lai lao laos las lia lis lisa liso los lousa luas luis lusa luso ola ousa sai saio saiu sao sia siao soa sola sou soul sua sui sul usa
pintar|56|pintar001,par000,tia030,pai221,pia220|anti ati intra ira ita nai nair pan pari parti pat pina pinta pira pita pra ria rita tai tina tira trai tri
eterno|57|eterno101,terno020,neto140,reto000,ter341|ente enter entre entro eter neo nero net noe norte note ore reno tenor teor torne
mensal|66|mensal020,anel421,mesa021,mel250,mãe101,sal501,mês301|alem ame ames ela elas ema lane las lema lena lesa maes mal male males mane mas mena nas nela nelas nem saem sela sem sena
patio|75|pátio201,pato200,tipo401,tio040,pai420,pia611,tia010|apito apto ati ato ita opa opta ota pao pat pio pita tai tao tiao toa top topa
patria|76|pirata601,pátria150,praia211,prata030,tapa011,pia411,pai410|apa apta ara aria ata ati atira atrai iara ira ita paira par para pari parta parti partia pat pata pira pita pra raia rata ria rita tai taipa tapar tara tia tiara tira trai tri
ritual|85|ritual220,lutar401,luta400,lar721,rua221,lua040,útil011|ali ati ira ita itu lai lia lira luar rali ria rita riu rui tai tal tau tia tira trai traiu tri trial tua ultra uri
amador|86|amador701,morada200,drama320,dama321,amar501,moda030,arma011|ada adam adao ado adora adoram ama amado amaro amo amor amora ara arao armado aro aroma dao dar dara darao doa doar doaram dom dor dora mao mar mara mor mora ora rama ramo roda rom
cambio|66|câmbio050,maio521,boca230,cabo301,bico100,boi101,bom231|abc abi aco amo baco bia bica bio bioma boa cai caim caio cao cia cima cimo cio com coma comi comia iam ica ima macio maco mao mica mico mio moca moi oba obi oca
sector|86|sector220,sorte701,terço311,setor501,corte340,seco050|certo certos cesto coe cor core cores cortes cre eco ecos eros esto etc ore resto reto retos rose score sec ser set soe sor teor ter tercos torce tos tres
trofeu|67|troféu040,fruto011,forte010,euro531,furo260,reto211,ter401|feto for furto ore out reu rue rute teor teu tofu utero
malta|54|malta000,alma401,mala001,lama201,ala030|alta ama ata atm lata mal mata tal
topico|76|tópico301,pico010,topo050,poço320,copo611,tipo101,tio300|cio cito oco oico oito opio optico pio tico toco too top
adotar|84|adotar030,doar501,data001,rato201,rota410,dor000,dar701|ada adao ado adora adota aorta ara arao aro ata ato ator dao dara darao doa dora dotar ora ota rata roda tao tara tarado tarda toa toda tora
cartaz|86|cartaz050,carta411,arca120,cara201,taça000,raça430,azar711|ara ata cata catar czar rata tara traca traz
seccao|76|secção301,seção130,caso501,case010,caos101,coca250,seco300|aceso aco acoes aos caco cacos caes cao casco coe cosa eca eco ecos oca saco sao sec seca soa soe
trato|65|torta301,trato000,ator020,rota101,rato240,ato521|aro ora ota tao tato toa tora
alivio|75|alívio030,vilão001,vila000,alvo501,avó321,alô410|ali iva lai lao lavo lia livia ola oliva ova oval vai val vao via vil viola voa
forcar|87|forçar311,fraco310,focar140,carro160,força701,arco531,raro020|aco afro aro cao caro cor cora corra faco far faro foca for fora oca ora orar orfa roca
campea|85|campeã210,capa301,maçã701,peça511,mapa030,cama011,mãe440|ama ame apa ape caem campa cape cem eca ema epa macae meca pecam
casaco|76|casaco301,acaso020,casca000,caso050,coca121,casa340,caça611|acao aco aos asa cacas caco cacos cao caos casco cosa oca saca saco sao soa
morena|86|nomear020,morena501,mano221,nome021,amor400,maré450,ramo701|ame ameno amo amore ano are aro ema era eram mae mane mao mar mena menor mera mero mona mor mora more morna nao nem neo nero noe nora norma ora ore remo rena reno rom romena
palma|74|palma230,mala601,lama310,alma301,mapa000,ala101|ama ampla apa lapa mal pal pala
receio|56|receio001,rico000,eco030,cor221,rei240,rio431|cio coe core cre creio cri crie crio ice ore rice
adorar|67|adorar000,radar301,rodar120,doar040,raro501,dor101,dar041|ada adao ado adora ara arao aro dao dara darao doa dora ora orar rara roda
grama|64|grama130,gama501,amar201,arma010,mar001|agra ama ara gra magra mara rama
piorar|57|piorar011,raro040,raio060,pia010,par201,rir220,pai200|aro ira irao opa ora orar pao pari paro pio pior piora pira pirar por porra pra prior pro proa ria rio
poeira|75|poeira120,raio611,rio201,pai121,pão440,rei200,pia040|ape apoie are aro eia epa era ira irao opa opera ora ore par pare parei pareo pari paro peao per pera peri pero pie pio pior piora pira poe por pra pre pro proa ria
atlas|64|atlas130,sala101,ala411,asa000,sal310|alas alta altas ata las lata latas salta sata sta tal tas
brigar|65|brigar020,briga201,abrir100,agir240,rir521,bar021|abi abr abri bia bira birra gari gira girar gra ira ria
credo|55|credo201,doce000,doer001,cor140,eco220,dor411|cedo cedro coe core cre der doe ode ore
escudo|84|escudo210,seco201,suco501,dose430,doce701,uso030,céu011|cedo ceus coe des desco deu deus doces doe does doeu dos dou duo eco ecos ode ouse sec secou seu soe sou sue sueco use
faltar|86|faltar030,fatal311,altar250,falar101,falta310,ala711,lar511|afa alfa alta ara ata fala far fara farta lata rafa rata tal tara
orelha|85|orelha000,olhar001,leão301,hora020,alho501,ler510,real711|alo are aro ela elo era halo hao hera lao lar leoa lhe lho ola olha olhe ora oral ore orla ralo rol rola role rolha
reagir|65|reagir000,regra001,gerar301,agir040,rir320,rei521|age are eia era erga erra gari gear gera gerir gira girar gra ira rega regar regia ria
saldo|55|saldo201,lado030,sal011,alô210,sol401|ado aos dao das doa dos lados lao laos las los ola sao soa soda sola
cacar|55|caçar201,caça000,raça020,arca140,cara001|ara
fragil|67|frágil201,ligar030,liga250,agir401,fila011,lar541|agil ali falir far fia fria gari gira gra ira lai lia lira rali ria
horta|56|horta020,hora021,rota040,rato221,ato101,ator100|aro hao ora ota tao toa tora
porcao|86|porção020,porco511,coroa111,opção301,copo040,poço450,corpo711|aco arco aro cao capo caro copa cor cora coro oca oco opa opor ora oro paco pao par paro paroco poca pocao por porao porca pra pro proa roca
vilao|55|vilão030,alvo401,vila100,avó021,alô221|ali iva lai lao lavo lia ola oliva ova oval vai val vao via vil viola voa
acervo|67|acervo001,verão040,erva020,acre000,voar431,cera260,ver221|aco arco are aro ave avo cao caro cave cervo coe cor cora core cova cravo cre eca eco ecra era eva evo evoca oca ora ore ova rave roca vao var vera voa voce voe
calmo|57|calmo101,moça040,cola100,laço120,aço401,mão041,cão241|alo amo cal calo cla com coma lao loca maco mal mol mola oca ola
variar|56|variar201,raiva030,virar011,vara421,vir200,rir050|ara aria ava iara ira iva raia rara ria vai var varia via vira
capela|66|capela201,placa140,cela200,capa020,peça001,ala521|alca apa ape apela cal cala cale cape cla eca ela epa lapa pal pala palace pela
filmar|86|filmar301,firma300,fila120,mira601,rima350,irmã040,fim031|afim ali amir falir far fia filma fria iam ima ira lai lar lia liam lima lira mal mali mar mari mil rali rami ria riam rim
patrao|86|patrão401,porta040,prata010,prato101,tapa420,pato400,par621|aorta apa apta apto ara arao aro ata ato ator opa opta optar ora ota pao para paro parta parto pat pata patroa por pra pro proa rapto rata rato rota tao tapar tara toa top topa tora tropa
boneca|86|bênção230,boneca301,banco300,boca721,cabo250,cano010,cena011|abc abe acne aco ano baco bacon bane beca beco boa bone cabe cao coe cona cone eca eco nao neo noe oba oca onca
copiar|86|copiar501,cópia320,cair321,raio711,rico300,copa030,pico101|aco arco aro cai caio cairo cao capo caro cia cio cor cora cri cria crio ica icaro ira irao oca opa ora paco pai pao par pari paro pia picar pio pior piora pira piroca poca por porca pra pro proa ria rica rio roca
pensao|66|pensão401,peso150,sopa200,pano220,sapo201,ano030,pena001|anoes anos aos ape apos epa nao nas neo noe nos opa ops paes pan pane panos pao pas peao penas pensa penso pes pesa poe pos posa pose sao sena senao soa soe spa
salada|64|salada030,sala301,ala111,asa110,sal300|ada alas das las sada
balao|55|balão101,bala100,bola040,ala401,alô020|aba abalo alba bla boa lao loba oba ola
leilao|56|leilão301,leão140,leal000,alô131,lei001|ali eia ela elo ile lai lao leia leila leio leoa lia lie lila ola
mancha|75|mancha110,manhã601,cama201,maçã340,cana411,chá030|acha acham ahn ama ana chama han mana
valido|67|válido030,vilão321,vila031,alvo060,lado501,vida101,dia010|adi ado ali alo avido avo dai dali dao diva doa doi ida ido iva lai lao lavo lia lida lido ola oliva ova oval vai val vao via viado vil viola voa
flora|65|flora100,farol101,flor040,oral020,alô501,lar321|afro aro falo far faro for fora lao ola ora orfa orla ralo rol rola
laser|47|laser321,real020,ler160,sal141,lar001|are ares ela elas era eras lares las lesa sela selar ser sera
toalha|56|toalha401,alho110,alto201,ala250,ato030,alô031|alta ata atalho halo hao lao lata latao lato lho ola olha ota tal talo tao toa tola
torcer|86|torcer301,terço300,corte330,torre150,crer020,reto721,erro101|cerro certo coe cor core corre cre eco etc ore retro roer teor ter torce
atento|66|atento030,neto221,teto411,nota001,ano050,ato310|anote ante ate entao eta nao nato neo net neta noe note ota tanto tao tate tato tenta tento toa tona tonta
maduro|86|maduro210,mudar211,mudo501,moda701,muro050,duro230,mau020|ado amo amor amou arduo armou aro dao dar doa doar dom dor dora dou dum duma duo dura duram durao durma durmo mao mar mauro mor mora moura muda ora ramo roda rom rua rum rumo uma
trauma|57|trauma411,atuar020,turma060,amar001,arma000,mar241,mau240|ama ara ata atm atua atuam atum aura mara marta mata matar maura rama rata rua rum tara tau trama tua uma
compor|85|compor140,corpo501,porco201,copo410,coro701,cor020,poço001|com como compro cromo moco mor moro oco opor oro por pro rom rpm
celula|65|célula000,leal401,cela120,céu121,lua040|cal cale cla eca ela leu luca lula
filtro|86|filtro201,flor050,trio010,tiro230,frio501,fio500,tio011|foi for frito litro rio rito rol tori tri
manto|75|manto001,nota020,mato311,mano310,mota240,mão000,tom601|amo ano atm ato mona monta nao nato notam ota tao toa toma tona
batom|75|batom140,mota211,mato411,tom010,ato001,mão410,bom601|amo atm bato boa bota oba ota tao toa toma tomba
charme|85|charme210,acre201,cera701,maré401,chá000,mar020,mãe021|ache achem ame are caem cem chame cre eca ecra ema era eram hem hera marche meca mecha mera
lanche|66|lanche201,lance110,cela230,cena501,anel050,chá031|ache acne ahn cal cale chale cla eca ela encha han lane lena lenha lhe nela
marrom|85|marrom200,morar701,amor301,ramo501,raro020,mar520,mão111|amo aro mom mor mora moram morra morram ora orar rom
postal|67|postal211,salto060,pato431,sapo230,sopa010,alto501,sol011|alo altos aos apos apto aptos ato atos lao laos lapso las lato los ola opa ops opta ota pal pao pas pasto pat patos pos posa posta sal sao soa sola solta spa sta tal talo tao tas toa tola top topa tops tos
botar|85|botar230,rota411,ator601,rabo211,rato410,bar010,obra001|abr abro aro ato bato boa bora bota brota oba ora ota tao toa tora
colina|85|colina220,lição201,cola401,laço200,cano711,ano540,cia030|aco ali alo cai caio cal cali calo canil cao cio cla cona ica inca lai laico lanco lao lia lina lino loca lona nai nao nico nilo oca ola onca
ronda|57|ronda050,dano231,onda030,dona301,doar021,dor210,dar441|ado ando ano aro dao doa dora nado nao nora ora roda
falcao|66|falcão030,cola101,laço501,ala310,aço000,cão331,alô150|acao acola afa alca alfa cal cala calo cla faca facao faco fala falo foca focal lao loca oca ola
lapis|55|lápis000,país201,pai020,pia021,sal401|ali ias ips isa isla lai las lia lis lisa pal pas pila pisa psi sai sia spa
adicao|75|adição100,ácido501,dica201,cia420,ida030,dia021,cão340|acai acao acida aco ada adao adi ado cada cai caia caiado caida caido caio cio dai dao doa doca doi ica ido oca
remoto|86|remoto210,metrô411,termo611,motor350,trem201,tom030,moto011|mero meto mor more moro morte morto mote ore oro remo reto rom tem temo temor teor ter tome tomo too toro
secar|74|secar230,seca501,case301,cera010,acre001|acres are ares caes cesar cre eca ecra era eras sec ser sera
alarme|76|alarme301,alma020,maré050,lama121,real100,mala340,área611|ala alem alema ama amar ame ara arame are areal arma ela ema era eram lar lema ler leram mae mal male mar mara mel mera rama ramal
borda|75|borda210,rabo411,doar340,obra201,dor020,bar601,dar021|abr abro ado aro boa bora dao doa dobra dora oba ora roda
misto|46|misto011,mito010,tio040,som231,tom301|isto mio mitos moi otis sim sito tios tos
rolar|74|rolar220,raro201,oral501,alô030,lar000|aro lao ola ora orar orla ralo rol rola
elogio|56|elogio201,gelo100,golo150,óleo421,ego020,gol230,lei011|elo gel geo gole ile lego leigo leio lie ligo logo
escape|65|escape010,pesca001,peça501,seca230,case211|ape caes cape capes eca epa paes pas pecas pes pesa pese sec spa
baleia|66|baleia020,baile401,bala201,baía021,ala050,lei340|aba abe abi alba ali alia bale bali bel bela bia bla eia ela ile lai leia lia lie
inseto|86|inseto201,tênis010,tenso011,sino411,neto430,set040,noite601|eis esto ions isento isto itens neo net netos nisto noe noise noites nos note notei notes otis sei seio senti sento sine sinto site sito soe tens tino tio tios tons tos
tabaco|84|tabaco010,boca501,cabo301,taça101,ato130,aço530,cão711|aba abc acabo acao ata baco bata bato boa bota cata cota oba oca ota taco tao toa toca
vocal|57|vocal050,laço231,alvo130,cola101,avó041,aço000,cão411|alo cal calo cla cova lao lavo loca oca ola ova oval val vao voa
acerto|87|acerto411,tocar040,terça010,troca260,terço101,cera420,corte601|aco acre arco are aro arte ate ato ator cao caro cate certa certo coe cor cora core corta cota crato cre eca eco ecra era eta etc oca ora ore ota rate rato recta reta reto roca rota taco tao tear teor ter tera terao toa toca tora torce trace traco
legiao|66|legião401,liga220,gelo200,galo201,lago150,ego030,gol131|age agil algo ali alo eia ela elo elogia gael gale gel geo goa goela gola gole ile ioga lage lai lao leao lego lei leia leigo leio leoa lia lie ligo ola olga
madre|66|madre401,maré230,mãe310,mar231,dar050|ade ame arde are darem der dera deram ema era eram made mera
triplo|86|triplo040,tipo321,tiro121,trio511,rio520,tio701|litro pio pior poli por pro prol rito rol top tori tri
vacuo|64|vácuo100,aço201,avó020,uva401,cão011|cova oca ouca ova vao voa vou
motel|64|motel030,mole301,lote210,tom011,mel501|elmo elo melo meto mol mote tem temo tome
solido|57|sólido001,ídolo030,idoso411,sódio221,solo000,sol160|doi dois doo dos ido idolos idos iodo lido lidos lis liso lodo los odio sido soo
elevar|85|elevar220,levar501,valer300,real211,erva440,ver010,vela011|are ave ela ele eleva era eva eve lar lave ler leva leve rave relva reve revela val vale var vera
falhar|56|falhar201,falha020,falar411,lar050,ala240|afa alfa ara fala far fara rafa
folego|86|fôlego401,golfo010,golfe030,golo101,gelo150,fogo400,óleo701|ego elfo elo foge gel geo gol gole golf lego logo
marfim|76|marfim301,firma240,mira300,rima320,irmã010,rim501,fim001|afim amir far fia fria iam ima ira mar mari mim rami ria riam
pintor|56|pintor201,tipo000,tiro050,trio001,tio230,rio411|nitro noir pino pinto pio pior por pro rito tino top tori tri
pipoca|85|pipoca230,cópia301,copa300,papo501,pico010,cia711,pop011|aco cai caio cao capo cio ica oca opa paco pai pao pia pio pipa poca popa
magoar|67|magoar030,grama001,magro501,arma210,grão301,gama231,mago160|agora agra agro ama amar amargo amaro amo amor amora ara arao aro aroma garoa goa goma gra magoa magra magrao mao mar mara mor mora ora rama ramo rom
nativo|76|nativo150,noiva211,navio210,ativo030,nota001,tia501,avó631|ano anti ati ato ita iva nai nao nato nov nova ota ova tai tao tiao tina tino tio toa tona vai van vao via vita voa von vota
alugar|67|alugar030,lugar001,aula401,água210,grau331,rua531,lua260|agra ala aluga ara aura gala gra graal guara lar larga laura luar
barro|46|barro011,rabo030,obra050,raro301,bar231|abr abro aro boa bora oba ora orar
mentor|86|mentor201,monte020,terno411,termo050,nome000,trem410,metrô711|entro menor mero meto mor more morte mote nem neo nero net neto noe norte note ontem ore remo reno reto rom tem temo temor tenor teor ter tom tome torne tornem
xicara|85|xícara230,caixa201,cara501,cair410,raça000,arca701,cia040|acai ara aria cai caia caira cri cria iara ica ira raia ria rica rixa
abismo|76|abismo110,sábio411,soma350,maio101,som601,bom030,boi031|abi ambos amo amos aos bia bio bioma biomas bios bis boa boas bois iam iamos ias ima isa mais mao maos mas mio moi oba obi sai saio sao sia siao sim simao soa soam sob
agulha|46|agulha001,água050,aula000,lua030,ala301|aluga gala hua
aperto|87|aperto040,parte321,preto160,porta320,poeta001,prato000,pote601|ape apto are aro arte ate ato ator epa era eta opa opera opta optar ora ore ota pao par pare pareo paro parto pat pato peao per pera pero perto petra poe por porte pra pre preta pro proa rapto rate rato reta reto rota tao tape tear teor ter tera terao toa top topa tora tropa
educar|66|educar301,acre000,cera040,cura220,rua350,dar511,céu131|acude ade arde are cade cre cru crua cure der dera deu dura dure eca ecra era recua reu rude rue urca
rodar|55|rodar020,raro401,doar100,dor221,dar040|ado aro dao doa dora ora orar roda
tomate|67|tomate030,meta521,teto031,tema050,mota301,mato010,mãe300|ame amo ate atm ato ema eta mao mate meto mote ota tao tate tato tem temo toa tom toma tome totem
ativar|65|ativar020,raiva201,vara140,vir000,tia401|ara aria ata ati atira ativa atrai ava iara ira ita iva raia rata ria rita tai tara tava tiara tira tirava trai trava tri vai var varia via vira vita
calhar|76|calhar201,achar100,calar020,arca150,raça421,chá440,cara611|acha ala alca ara cal cala calha cla clara lar racha
canela|86|canela301,canal300,lance340,cena521,anel721,cela050,cana010|acne ala alca ana cal cala cale cla eca ela lana lanca lane lena nela
honrar|65|honrar030,honra301,raro101,hora511,ano110|ahn aro han hao nao nora ora orar
orbita|67|órbita020,botar221,obra021,raio260,rabo511,tiro240,boi301|abi abr abri abro aro ati ato ator atrio bar bati bato bia bio bira bit boa bora bota brito brota ira irao ita oba obi ora ota rato ria rio rita rito rota tai tao tia tiao tio tira toa tora tori trai tri tribo trio
caixao|65|caixão010,caixa401,cão340,cia011,aço030|acai acao cai caia caio cio coxa ica oca
perola|76|pérola401,apelo030,leão221,oral250,real310,ler611,par021|alepo alo ape are aro ela elo epa era lao lar leoa ola opa opera ora ore orla pal pao pare pareo paro peao pela pelo per pera pero poe polar pole por pra pre pro proa prol prole ralo rol rola role
saltar|85|saltar100,atlas201,altar501,sala430,lar721,sal020,asa011|ala alas alta altas ara astral ata atras las lata latas rasa rata salta sara sata sta tal tara tas tras
timido|64|tímido010,mito301,dom501,tio011,tom230|dito doi ido mio moi tido
captar|86|captar201,praça010,carta401,prata040,taça430,tapa721,capa400|apa apta ara arca ata capta cara cata catar par para parta pat pata pra raca rata tapar tara traca
careca|67|careca030,caçar521,cera250,cara031,área101,acre301,caça000|acerca ara arca are ceara cerca cre eca ecra era raca
malha|45|malha001,mala000,alma040,lama020,ala321|ama mal
neutro|86|neutro250,terno711,turnê320,reto301,neto030,euro501,turno001|entro entrou neo nero net noe norte note ore out reno reu rue rute tenor teor ter teu torne une uno utero
vulcao|85|vulcão040,vácuo501,vocal201,laço020,alvo000,uva530,cola701|aco alo avo cal calo calou cao cla cova lao lavo lavou loca louca lua luca luva oca ola ouca ova oval val vao voa vou
aceder|66|aceder201,ceder030,rede250,cera210,acre021,dar501|ade adere arde are cade cede cre der dera eca ecra era
balcao|86|balcão230,balão301,bola300,boca721,bala450,cola010,cabo011|aba abalo abc acabo acao aco acola ala alba alca alo baco bla boa cal cala calo cao cla laco lao loba loca oba oca ola
delito|65|delito020,leito301,lote240,lei111,tio501|dei deito del deli die diet dito doe doi dote edil elo ide ido ile leio lide lido lie ode tedio tido
escova|86|escova201,seção020,caso150,caos401,saco430,seco611,vaso001|aceso aco acoes aos ave aves avo avos caes cao case cave coe cosa cova covas eca eco ecos eva evo evoca oca ova sao sec seca soa soe vao vas vasco ves voa voce voces voe vos
garcom|86|garçom401,cargo040,março011,magro211,mago450,amor410,moça601|aco agro amo arco aro cao caro com coma cor cora goa goma gra grao maco macro mao mar mor mora oca ora ramo roca rom
pisar|75|pisar201,sair220,país401,par400,pai010,pia011|ias ips ira isa pari paris pas pira pisa pra pras psi ria ris sai sia spa
cabra|64|cabra130,raça201,cara501,arca210,bar000|aba abc abr abra ara barca
perito|87|perito240,preto701,peito521,trio260,pote311,tiro020,tipo021|ore per peri pero perto pie pio pior poe por porte pre pro rei repito reto rio rito teor ter tio tire top tori tri
risada|66|risada501,saída130,sair200,saia201,ida331,dia150,asa010|ada adi adiar aids ara aria arias aridas asia dai dar dara daria das dias dira iara ias idas ira irada isa raia rasa ria ris sada sadia sai saira sara sia sida`.split('\n').map(l=>{const[b,t,w,x]=l.split('|');return{b,w:+t[0],h:+t[1],W:w.split(',').map(p=>({t:p.slice(0,-3),x:+p.at(-3),y:+p.at(-2),d:+p.at(-1)})),x:x?x.split(' '):[]}})

// Só jogadores e só o que dá para matar olhando: emojis | nome | porquê | dica | nível
const EMOJIS_FUT=`🦆|pato|Pato, igualzinho ao bicho|Atacante que surgiu no Inter e foi para o Milan|1
🦢|ganso|Ganso, igual à ave|Meia do Santos que jogou com o Neymar|1
🟢💪|hulk|Hulk, o verde fortão|Atacante que virou ídolo no Atlético-MG|1
👨‍🦲|careca|Careca, sem cabelo nenhum|Fez dupla com o Maradona no Napoli|1
🏠🎯|casemiro|casa + mira = Casemiro|Volante que ganhou tudo no Real Madrid|1
🎯🚶|miranda|mira + anda = Miranda|Zagueiro que foi ídolo no São Paulo|1
🧛😈|vampeta|vampiro + capeta = Vampeta|Volante do Corinthians, campeão do mundo em 2002|1
⚡🐭|pikachu|Pikachu, o ratinho elétrico|Lateral que jogou no Vasco e no Fortaleza|1
🧅👶|cebolinha|cebola pequena = Cebolinha|Atacante que jogou no Grêmio e no Flamengo|1
👶|nenê|Nenê, um bebê|Meia canhoto que jogou no Vasco|1
🦷👶|dentinho|dente pequeno = Dentinho|Atacante que surgiu no Corinthians|1
🏠🐘|casagrande|casa + grande = Casagrande|Atacante do Corinthians que virou comentarista|1
🌊👶|marinho|mar + inho = Marinho|Atacante do Santos na final da Libertadores de 2020|1
👼✝️|gabriel jesus|anjo Gabriel + Jesus|Atacante que saiu do Palmeiras para o Manchester City|1
👧⚽🥅|gabigol|Gabi + gol = Gabigol|Decidiu a Libertadores de 2019 pelo Flamengo|1
🍷👶|vini junior|vinho + júnior = Vini Junior|Atacante que saiu do Flamengo para o Real Madrid|1
👑🔟|pelé|O Rei do futebol, camisa 10|O maior da história do Santos|1
👸🔟|marta|A Rainha do futebol, camisa 10|Seis vezes a melhor jogadora do mundo|1
🎤🌹🎄|roberto carlos|Tem o mesmo nome do cantor das rosas e do Natal|Lateral de chute muito forte, do Real Madrid|1
🕷️🧤|aranha|Aranha, e era goleiro|Goleiro que jogou no Santos e na Ponte Preta|1
🐇|coelho|Coelho, igual ao bicho|Lateral que surgiu no Corinthians|1
🦁🧤|leão|Leão, e era goleiro|Goleiro do Palmeiras que virou técnico|1
🦅|falcão|Falcão, igual à ave|Meia que brilhou no Inter e na Roma|1
🎻|viola|Viola, o instrumento|Atacante do Corinthians que entrou na final de 1994|1
⬜|branco|Branco, a cor|Lateral que fez gol de falta na Copa de 1994|1
🎬🏆|oscar|Oscar, o prêmio do cinema|Meia que jogou no Inter e no Chelsea|1
🥰|amoroso|Amoroso, cheio de amor|Atacante campeão do mundo pelo São Paulo em 2005|1
✏️|grafite|Grafite, a ponta do lápis|Atacante do São Paulo que brilhou na Alemanha|1
🇫🇷|frança|França, o país|Atacante que fez muitos gols no São Paulo|1
🇩🇪|alemão|Alemão, quem nasce na Alemanha|Volante do Botafogo que jogou no Napoli|1
🧀⛰️|mineiro|Queijo e montanha = Mineiro|Fez o gol do Mundial de 2005 pelo São Paulo|1
🇺🇸🏛️|washington|Washington, a capital dos Estados Unidos|Atacante conhecido como Coração Valente|1
🐜|formiga|Formiga, igual ao bicho|Jogou sete Copas do Mundo pela Seleção feminina|1
🏛️🧠|sócrates|Sócrates, o filósofo grego|Doutor que foi ídolo do Corinthians|1
👑⚔️|arthur|Rei Arthur, o da espada|Volante campeão da Libertadores pelo Grêmio|1
🦤|dodô|Dodô, o pássaro que foi extinto|Atacante famoso por fazer gol bonito|1
🕊️💃|richarlison|O Pombo, por causa da dancinha|Atacante que fez gol de voleio na Copa de 2022|1
🧉😁|ronaldinho gaúcho|Chimarrão de gaúcho e o sorrisão|Craque do Barcelona que jogou no Atlético-MG|1
🧉🕶️|renato gaúcho|Chimarrão de gaúcho e os óculos escuros|Ídolo do Grêmio como jogador e técnico|1
🧤⚽🥅|rogério ceni|O goleiro que fazia gol|Só jogou no São Paulo|1
😂😂|kaká|Risada: ka ka ka|Foi o melhor do mundo em 2007, no Milan|1
🪨👶|pedrinho|pedra pequena = Pedrinho|Meia habilidoso que surgiu no Vasco|1
😇🧤|marcos|São Marcos, o goleiro santo|Goleiro do Palmeiras e da Copa de 2002|1
🎸👦|roque júnior|rock + júnior = Roque Júnior|Zagueiro campeão do mundo em 2002|1
👴👦|neto|O avô e o neto|Craque do Corinthians em 1990 que virou apresentador|1
👦🇧🇷🔟|neymar|O Menino Ney, camisa 10 da Seleção|Saiu do Santos para o Barcelona|1
🗡️🏟️|kleber gladiador|Gladiador, o lutador da arena|Atacante que jogou no Palmeiras e no Grêmio|1
👳‍♂️💰|emerson sheik|Sheik, o árabe rico|Fez os gols da final da Libertadores de 2012|1
🦕🦴👨|fred|Fred, o dos Flintstones|Atacante que foi ídolo do Fluminense|1
👑🏛️|adriano|O Imperador|Atacante de chute forte, do Flamengo e da Inter|1
😈⚽|edílson|O Capetinha|Atacante do Corinthians que fazia embaixadinha|1
⛏️7️⃣🍎|dunga|Dunga, um dos sete anões|Capitão que levantou a taça em 1994|1
👶🤱⚽|bebeto|Bebê: ele comemorou embalando o filho|Fez dupla com o Romário em 1994|1
🌙🇳|luan|lua + n = Luan|Atacante do Grêmio na Libertadores de 2017|1
💡🐘|luizão|luz grande = Luizão|Atacante reserva da Copa de 2002|1
🪖🐘|militão|militar grande = Militão|Zagueiro que saiu do São Paulo e foi para o Real Madrid|1
🏛️🧤👑|júlio césar|Júlio César, o imperador romano|Goleiro do Flamengo e da Inter de Milão|1
❤️9️⃣|vágner love|Love é amor em inglês|Atacante de trança que jogou no Palmeiras e no Flamengo|1
👼🦶|marcelinho carioca|O Pé de Anjo|Batia falta como ninguém no Corinthians|1
🌊🚶|moisés|Moisés, que abriu o mar|Meia campeão brasileiro pelo Palmeiras em 2016|1
👼|ângelo|Ângelo parece anjo|Atacante que surgiu bem novinho no Santos|1
🧱🧤|alex muralha|Muralha, e era goleiro|Goleiro que jogou no Flamengo|1
🐂🤠|boiadeiro|Boiadeiro, quem cuida do gado|Meia que jogou no Vasco e no Cruzeiro|1
🥸|valdir bigode|Olha o bigode|Atacante que fez muitos gols no Vasco|1
🐂🦹|aloísio boi bandido|boi + bandido|Atacante do São Paulo em 2013|1
🐈‍⬛|donizete pantera|Pantera, o gatão preto|Atacante campeão brasileiro pelo Botafogo em 1995|1
🪙|tostão|Tostão, uma moeda antiga|Craque do Cruzeiro e da Copa de 1970|2
🥊|taison|Parece o Tyson, do boxe|Atacante que surgiu no Inter|2
🎨|pintado|Pintado, com tinta|Volante do São Paulo campeão do mundo em 1992|2
🐓🔟|zico|O Galinho, camisa 10|O maior ídolo do Flamengo|2
🌪️7️⃣|jairzinho|O Furacão da Copa, camisa 7|Fez gol em todos os jogos da Copa de 1970|2
😲9️⃣|ronaldo|O Fenômeno, camisa 9|Fez os dois gols da final da Copa de 2002|2
🐦🦵|garrincha|Nome de passarinho e as pernas tortas|Ídolo do Botafogo, craque do drible|2
❄️❄️⚽|thiago neves|neve + neve = Neves|Fez três gols na final da Libertadores de 2008|2
🗼🗼|carlos alberto torres|Duas torres|Capitão que levantou a taça em 1970|2
🌂💃👦|juninho pernambucano|Guarda-chuva de frevo, de Pernambuco|Batia falta como ninguém no Lyon|2
🔮|hernanes|O Profeta|Meia que chutava bem com os dois pés no São Paulo|2
👦💨|euller|O Filho do Vento|Atacante muito rápido, do Palmeiras e do Vasco|2
👹🧱|thiago silva|O Monstro da zaga|Zagueiro do Fluminense, do PSG e do Chelsea|2
🪛🕳️|hernane brocador|Brocador, quem faz furo|Atacante do Flamengo na Copa do Brasil de 2013|2
🔑☁️|pedro|São Pedro, com a chave do céu|Centroavante do Flamengo|2
✡️💡|david luiz|estrela de Davi + luz = David Luiz|Zagueiro cabeludo da Copa de 2014|2
🤑🪨|ricardo rocha|rico + rocha = Ricardo Rocha|Zagueiro do grupo campeão em 1994|2
🏛️🏞️|romário|Roma + rio = Romário|O craque da Copa de 1994|2
🐅🌎|edmundo|O Animal, e o nome termina em mundo|Atacante que foi ídolo do Vasco|2
👩|müller|Müller parece mulher|Atacante bicampeão do mundo pelo São Paulo|2
🏃🇹🇷🇹🇷🇹🇷|denílson|A corrida com os turcos atrás dele|Atacante driblador da Copa de 2002|2
1️⃣3️⃣👴|zagallo|O número da sorte dele era o 13|Campeão do mundo como jogador e como técnico|2
🧤🗣️🏆|taffarel|O goleiro do grito "sai que é tua"|Goleiro do tetra, em 1994|2
🧠|cuca|Cuca quer dizer cabeça|Jogou no Grêmio e virou técnico|2
💀🐘|souza caveirão|caveira grande = Caveirão|Atacante que jogou no Corinthians e no Bahia|2
🐴🧤|diego cavalieri|Cavalieri parece cavaleiro|Goleiro campeão brasileiro pelo Fluminense em 2012|2
🐶😡|felipe melo|O Pitbull|Volante campeão da Libertadores pelo Palmeiras|2
🃏|gerson|O Coringa|Meia que jogou no Flamengo e no Fluminense|2
⚔️👱💪|rafael moura|O He-Man|Atacante que jogou no Fluminense e no Atlético-MG|2
📖⛪9️⃣|ricardo oliveira|O Pastor, camisa 9|Artilheiro do Brasileirão de 2015 pelo Santos|2
😈👱|paulo nunes|O Diabo Loiro|Atacante do Grêmio e do Palmeiras nos anos 90|2`.split('\n').map(l=>{const[e,r,q,c,n]=l.split('|');return{e,r,q,c,n:+n,t:/ \+ .* = /.test(q)?'Junte os sons':/^(O |A Rainha)/.test(q)?'Pelo apelido':'Pelo nome'}})
