// Quiz: tema | pergunta | certa | erradas. Só fatos que não mudam com o tempo
const QUIZ=`Futebol|Quantos jogadores cada time tem em campo?|11|10|12|9
Futebol|Quantas Copas do Mundo o Brasil ganhou até 2002?|5|4|6|3
Futebol|Onde foi a final da Copa de 2014?|Maracanã|Mineirão|Morumbi|Arena Corinthians
Futebol|Quem ganhou a Copa de 2014?|Alemanha|Argentina|Brasil|Holanda
Futebol|Quem ganhou a Copa de 2018?|França|Croácia|Bélgica|Inglaterra
Futebol|Quem ganhou a Copa de 2022?|Argentina|França|Marrocos|Brasil
Futebol|Em que país foi a Copa de 2002, junto com o Japão?|Coreia do Sul|China|Tailândia|Austrália
Futebol|Qual clube revelou o Pelé para o mundo?|Santos|Corinthians|Palmeiras|Vasco
Futebol|Quantos minutos tem um jogo, sem os acréscimos?|90|80|100|60
Futebol|Que cartão expulsa o jogador?|Vermelho|Amarelo|Azul|Verde
Futebol|De qual país é o Messi?|Argentina|Uruguai|Chile|Espanha
Futebol|De qual país é o Cristiano Ronaldo?|Portugal|Espanha|Brasil|Itália
Futebol|Em que cidade joga o Grêmio?|Porto Alegre|Curitiba|Florianópolis|Caxias do Sul
Futebol|Em que estado fica o Bahia?|Bahia|Sergipe|Pernambuco|Ceará
Futebol|Qual destes clubes é de Minas Gerais?|Cruzeiro|Coritiba|Goiás|Sport
Futebol|Qual é a cor da camisa principal do Palmeiras?|Verde|Azul|Vermelha|Preta
Futebol|Quem marcou os gols do Brasil na final de 2002?|Ronaldo|Rivaldo|Ronaldinho Gaúcho|Cafu
Futebol|De quanto foi o Brasil e Alemanha da Copa de 2014?|7 a 1|5 a 0|3 a 1|6 a 2
Futebol|Qual jogadora é chamada de Rainha do futebol?|Marta|Formiga|Cristiane|Hope Solo
Futebol|Como se chama quando o jogador faz três gols no mesmo jogo?|Hat-trick|Dobradinha|Goleada|Tabelinha
Futebol|O Camp Nou é o estádio de qual clube?|Barcelona|Real Madrid|Valencia|Sevilla
Futebol|Quem pode pegar a bola com a mão dentro da área?|O goleiro|O capitão|O zagueiro|O lateral
Futebol|O pênalti é batido a quantos metros do gol?|11|9|13|7
Futebol|Qual país ganhou a primeira Copa, em 1930?|Uruguai|Brasil|Argentina|Itália
Futebol|Qual clube tem o apelido de Peixe?|Santos|Sport|Fortaleza|Botafogo
Futebol|Qual clube tem o apelido de Galo?|Atlético-MG|Athletico-PR|Goiás|Vitória
Filmes e séries|Em que filme um navio bate num iceberg?|Titanic|Avatar|Piratas do Caribe|Tubarão
Filmes e séries|Quem é o inimigo mais famoso do Batman?|Coringa|Thanos|Loki|Lex Luthor
Filmes e séries|Qual é o nome do leão filhote em O Rei Leão?|Simba|Mufasa|Scar|Timão
Filmes e séries|Que escola de magia o Harry Potter frequenta?|Hogwarts|Nárnia|Mordor|Gotham
Filmes e séries|Que bicho é o Nemo?|Peixe-palhaço|Tubarão|Baleia|Cavalo-marinho
Filmes e séries|Qual é o nome do boneco cowboy de Toy Story?|Woody|Buzz|Rex|Andy
Filmes e séries|Que cor é o Hulk?|Verde|Azul|Vermelho|Roxo
Filmes e séries|Em que país se passa La Casa de Papel?|Espanha|México|Itália|Argentina
Filmes e séries|Quem mora num abacaxi no fundo do mar?|Bob Esponja|Patrick|Nemo|Ariel
Filmes e séries|Qual é o sobrenome do Homer?|Simpson|Griffin|Smith|Flintstone
Filmes e séries|Que boxeador sobe uma escadaria correndo no treino?|Rocky|Rambo|Neo|Popeye
Filmes e séries|De que cor é a pílula que o Neo escolhe em Matrix?|Vermelha|Azul|Verde|Amarela
Filmes e séries|Que herói usa um escudo com uma estrela?|Capitão América|Homem de Ferro|Thor|Superman
Filmes e séries|Qual é a arma do Thor?|Martelo|Espada|Arco|Machadinha
Filmes e séries|Onde mora o Chaves?|Na vila|No sítio|No castelo|Na praia
Filmes e séries|Quem é a melhor amiga da Mônica nos quadrinhos?|Magali|Cebolinha|Rosinha|Marina
Filmes e séries|Que letra o Cebolinha troca quando fala?|R por L|S por Z|P por B|T por D
Filmes e séries|Em Stranger Things, qual é o número da menina com poderes?|Onze|Sete|Treze|Vinte
Filmes e séries|Que filme brasileiro tem a frase "Pede pra sair"?|Tropa de Elite|Cidade de Deus|Central do Brasil|Carandiru
Filmes e séries|Em Auto da Compadecida, quem é o parceiro do Chicó?|João Grilo|Zé Pequeno|Severino|Mazzaropi
Filmes e séries|De que cor é o Shrek?|Verde|Azul|Laranja|Cinza
Filmes e séries|Em Frozen, qual é o poder da Elsa?|Gelo|Fogo|Vento|Voar
Filmes e séries|Quem fala "Eu sou seu pai" em Star Wars?|Darth Vader|Yoda|Han Solo|Obi-Wan
Filmes e séries|Que animal é o Scooby-Doo?|Cachorro|Gato|Urso|Lobo
Música|Quantas cordas tem um violão comum?|6|4|5|8
Música|Quem ficou conhecido como Rei do Pop?|Michael Jackson|Elvis Presley|Prince|Freddie Mercury
Música|De que banda era o Freddie Mercury?|Queen|The Beatles|Nirvana|U2
Música|De que país eram os Beatles?|Inglaterra|Estados Unidos|Austrália|Canadá
Música|De que banda era o Chorão?|Charlie Brown Jr.|Raimundos|Skank|CPM 22
Música|Quem era o vocalista da Legião Urbana?|Renato Russo|Cazuza|Dinho|Herbert Vianna
Música|Qual destes é um instrumento de percussão?|Pandeiro|Flauta|Violino|Trompete
Música|Que ritmo é o mais ligado ao Carnaval do Rio?|Samba|Forró|Tango|Fado
Música|O tango nasceu na região de que país?|Argentina|México|Cuba|Portugal
Música|Qual instrumento tem teclas brancas e pretas?|Piano|Violão|Bateria|Saxofone
Música|De que banda era o Kurt Cobain?|Nirvana|Metallica|Guns N' Roses|Pearl Jam
Música|Quem é a Rainha do Rock brasileiro?|Rita Lee|Elis Regina|Ivete Sangalo|Anitta
Música|Qual banda usava roupas de presidiário, coelho e Robin em shows?|Mamonas Assassinas|Titãs|Os Paralamas|Engenheiros do Hawaii
Música|Quantas notas musicais existem de dó a si?|7|5|8|10
Games|Qual é a profissão do Mario?|Encanador|Bombeiro|Pedreiro|Médico
Games|Qual é o nome do irmão do Mario?|Luigi|Wario|Toad|Yoshi
Games|Que bicho é o Sonic?|Ouriço|Raposa|Gato|Coelho
Games|Que tipo é o Pikachu?|Elétrico|Fogo|Água|Planta
Games|Em Minecraft, qual monstro explode?|Creeper|Zumbi|Esqueleto|Aranha
Games|Que empresa faz o PlayStation?|Sony|Microsoft|Nintendo|Sega
Games|Que empresa faz o Xbox?|Microsoft|Sony|Nintendo|Atari
Games|Em Free Fire, vence quem...|Fica vivo por último|Corre mais|Junta mais moedas|Constrói mais
Games|Como se chama o rival do Ryu em Street Fighter?|Ken|Scorpion|Kratos|Link
Games|Em que jogo aparece o CJ, da Grove Street?|GTA San Andreas|GTA V|Mafia|Bully
Games|Quem é o deus da guerra dos games?|Kratos|Link|Dante|Master Chief
Games|Que forma o Pac-Man tem?|Círculo|Quadrado|Triângulo|Estrela
Games|Em Counter-Strike, o que os terroristas plantam?|Bomba|Árvore|Bandeira|Antena
Games|Que peça completa quatro linhas de uma vez no Tetris?|A comprida|O quadrado|A em L|A em T
Games|Em The Legend of Zelda, qual é o nome do herói?|Link|Zelda|Ganon|Epona
Brasil|Qual é a capital do Brasil?|Brasília|São Paulo|Rio de Janeiro|Salvador
Brasil|Quantos estados o Brasil tem, sem contar o Distrito Federal?|26|27|25|24
Brasil|Qual é a capital do Paraná?|Curitiba|Londrina|Maringá|Florianópolis
Brasil|Qual é a capital da Bahia?|Salvador|Recife|Aracaju|Maceió
Brasil|Qual é o maior estado do Brasil em tamanho?|Amazonas|Pará|Minas Gerais|Mato Grosso
Brasil|Qual é o menor estado do Brasil em tamanho?|Sergipe|Alagoas|Espírito Santo|Acre
Brasil|Em que estado fica Gramado?|Rio Grande do Sul|Santa Catarina|Paraná|São Paulo
Brasil|Em que cidade fica o Cristo Redentor?|Rio de Janeiro|São Paulo|Salvador|Niterói
Brasil|As Cataratas do Iguaçu ficam em que estado brasileiro?|Paraná|Santa Catarina|Mato Grosso do Sul|Goiás
Brasil|Que idioma se fala no Brasil?|Português|Espanhol|Brasileiro|Inglês
Brasil|Qual moeda o Brasil usa?|Real|Peso|Cruzeiro|Dólar
Brasil|Que cor não está na bandeira do Brasil?|Vermelho|Azul|Branco|Verde
Brasil|O que está escrito na bandeira do Brasil?|Ordem e Progresso|Paz e Amor|Independência ou Morte|Deus e Pátria
Brasil|Em que mês é o Dia da Independência?|Setembro|Abril|Novembro|Outubro
Brasil|Qual é a capital de Pernambuco?|Recife|Olinda|Natal|Fortaleza
Brasil|Fernando de Noronha pertence a que estado?|Pernambuco|Bahia|Rio Grande do Norte|Ceará
Brasil|De qual região é típico o açaí?|Norte|Sul|Sudeste|Centro-Oeste
Brasil|Qual é a capital do Rio Grande do Norte?|Natal|João Pessoa|Teresina|Fortaleza
Brasil|Quem é o personagem do folclore que tem uma perna só?|Saci|Curupira|Boitatá|Lobisomem
Brasil|Que personagem do folclore tem os pés virados para trás?|Curupira|Saci|Iara|Boto
Ciência|Qual é o planeta mais perto do Sol?|Mercúrio|Vênus|Terra|Marte
Ciência|Qual é o maior planeta do Sistema Solar?|Júpiter|Saturno|Terra|Netuno
Ciência|Qual planeta é conhecido como planeta vermelho?|Marte|Vênus|Júpiter|Mercúrio
Ciência|Qual planeta é famoso pelos anéis?|Saturno|Marte|Vênus|Terra
Ciência|Quantos planetas tem o Sistema Solar?|8|9|7|10
Ciência|A que temperatura a água ferve, ao nível do mar?|100 graus|90 graus|80 graus|120 graus
Ciência|A que temperatura a água congela?|0 grau|10 graus|5 graus|4 graus
Ciência|Qual é a fórmula da água?|H2O|CO2|O2|NaCl
Ciência|Que gás a gente precisa respirar para viver?|Oxigênio|Hélio|Gás carbônico|Metano
Ciência|Qual é o maior órgão do corpo humano?|Pele|Fígado|Cérebro|Pulmão
Ciência|Que órgão bombeia o sangue?|Coração|Pulmão|Rim|Estômago
Ciência|Quantos dentes um adulto costuma ter, contando os do siso?|32|28|30|36
Ciência|O que o Sol é?|Uma estrela|Um planeta|Um cometa|Um satélite
Ciência|Qual é o satélite natural da Terra?|Lua|Sol|Marte|Vênus
Ciência|Quem criou a teoria da relatividade?|Albert Einstein|Isaac Newton|Galileu Galilei|Charles Darwin
Ciência|Segundo a história famosa, que fruta inspirou Newton?|Maçã|Banana|Laranja|Pera
Ciência|O que as plantas usam para fazer fotossíntese?|Luz do Sol|Vento|Som|Areia
Ciência|Quantos lados tem um hexágono?|6|5|8|7
Ciência|Quanto é 7 vezes 8?|56|54|64|48
Ciência|Quantos segundos tem um minuto?|60|100|50|30
Ciência|Quantos ossos tem um adulto, mais ou menos?|206|106|306|406
Ciência|Qual metal é líquido na temperatura ambiente?|Mercúrio|Ferro|Ouro|Prata
Ciência|Que símbolo representa o ouro na química?|Au|Ag|Ou|Fe
História|Em que ano o homem pisou na Lua pela primeira vez?|1969|1959|1979|1989
História|Quem foi o primeiro homem a pisar na Lua?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin|Santos Dumont
História|Em que ano os portugueses chegaram ao Brasil?|1500|1492|1822|1600
História|Quem proclamou a Independência do Brasil?|Dom Pedro I|Dom Pedro II|Tiradentes|Dom João VI
História|Em que ano foi a Independência do Brasil?|1822|1889|1500|1808
História|Quem comandava a frota que chegou ao Brasil em 1500?|Pedro Álvares Cabral|Cristóvão Colombo|Vasco da Gama|Dom Pedro I
História|Que brasileiro voou com o 14-Bis?|Santos Dumont|Barão de Mauá|Oswaldo Cruz|Rui Barbosa
História|Que povo construiu as pirâmides de Gizé?|Egípcios|Romanos|Gregos|Maias
História|Que povo construiu o Coliseu?|Romanos|Gregos|Egípcios|Vikings
História|Que povo construiu Machu Picchu?|Incas|Astecas|Maias|Egípcios
História|Em que ano caiu o Muro de Berlim?|1989|1979|1999|1969
História|Em que ano terminou a Segunda Guerra Mundial?|1945|1918|1939|1950
História|Quem pintou a Mona Lisa?|Leonardo da Vinci|Van Gogh|Picasso|Michelangelo
História|Qual pintor cortou parte da própria orelha?|Van Gogh|Picasso|Monet|Salvador Dalí
História|Quem escreveu Dom Casmurro?|Machado de Assis|Jorge Amado|José de Alencar|Monteiro Lobato
História|Quem criou o Sítio do Picapau Amarelo?|Monteiro Lobato|Mauricio de Sousa|Ziraldo|Machado de Assis
História|Quem criou a Turma da Mônica?|Mauricio de Sousa|Ziraldo|Monteiro Lobato|Walt Disney
História|Quem escreveu Romeu e Julieta?|Shakespeare|Camões|Homero|Cervantes
Mundo|Qual é a capital da França?|Paris|Londres|Roma|Lyon
Mundo|Qual é a capital da Argentina?|Buenos Aires|Montevidéu|Santiago|Córdoba
Mundo|Qual é a capital da Itália?|Roma|Milão|Veneza|Nápoles
Mundo|Qual é a capital do Japão?|Tóquio|Osaka|Pequim|Seul
Mundo|Qual é a capital dos Estados Unidos?|Washington|Nova York|Los Angeles|Chicago
Mundo|Qual é a capital da Austrália?|Camberra|Sydney|Melbourne|Perth
Mundo|Qual é a capital do Canadá?|Ottawa|Toronto|Vancouver|Montreal
Mundo|Em que país fica a Torre de Pisa?|Itália|França|Espanha|Grécia
Mundo|Em que país fica o Taj Mahal?|Índia|China|Egito|Turquia
Mundo|Qual é o maior oceano do mundo?|Pacífico|Atlântico|Índico|Ártico
Mundo|Qual é o maior país do mundo em tamanho?|Rússia|China|Canadá|Brasil
Mundo|Qual é a montanha mais alta do mundo?|Everest|Aconcágua|K2|Kilimanjaro
Mundo|Em que continente fica o Egito?|África|Ásia|Europa|América
Mundo|Em que continente fica a China?|Ásia|África|Europa|Oceania
Mundo|Que país tem o formato de uma bota?|Itália|Portugal|Chile|Grécia
Mundo|Que país tem uma folha na bandeira?|Canadá|Suíça|Austrália|Irlanda
Mundo|Quais são as cores da bandeira do Japão?|Branco e vermelho|Azul e branco|Vermelho e amarelo|Verde e branco
Mundo|Que país não faz fronteira com o Brasil?|Chile|Argentina|Peru|Bolívia
Mundo|Que língua se fala no México?|Espanhol|Português|Inglês|Francês
Mundo|Em que cidade fica a Estátua da Liberdade?|Nova York|Washington|Paris|Miami
Mundo|Em que cidade fica o Big Ben?|Londres|Dublin|Paris|Berlim
Mundo|Qual moeda se usa na França e na Alemanha?|Euro|Dólar|Libra|Franco
Animais|Qual é o animal terrestre mais rápido?|Guepardo|Leão|Cavalo|Avestruz
Animais|Qual é o maior animal do mundo?|Baleia-azul|Elefante|Tubarão-branco|Girafa
Animais|Qual animal tem o pescoço mais comprido?|Girafa|Avestruz|Camelo|Lhama
Animais|Quantas patas tem uma aranha?|8|6|10|4
Animais|Quantas patas tem um inseto?|6|8|4|10
Animais|Que ave não voa e vive no gelo?|Pinguim|Avestruz|Galinha|Pavão
Animais|O que o panda mais come?|Bambu|Peixe|Mel|Banana
Animais|Que animal muda de cor para se esconder?|Camaleão|Jacaré|Coelho|Sapo
Animais|Qual é o único mamífero que voa de verdade?|Morcego|Esquilo-voador|Pinguim|Coruja
Animais|Como se chama o filhote da vaca?|Bezerro|Potro|Cabrito|Leitão
Animais|Como se chama o filhote do cavalo?|Potro|Bezerro|Cordeiro|Leitão
Animais|Que bicho está na nota de 200 reais?|Lobo-guará|Onça-pintada|Garoupa|Arara
Animais|Que bicho está na nota de 50 reais?|Onça-pintada|Mico-leão-dourado|Tartaruga|Lobo-guará
Animais|Quantos braços tem um polvo?|8|6|10|12
Animais|Que inseto faz o mel?|Abelha|Vespa|Formiga|Borboleta
Animais|Que animal carrega o filhote numa bolsa na barriga?|Canguru|Urso|Zebra|Macaco
Animais|A lagarta vira o quê?|Borboleta|Abelha|Besouro|Libélula
Comida|De que país vem o sushi?|Japão|China|Tailândia|Coreia do Sul
Comida|De que é feito o pão de queijo, além do queijo?|Polvilho|Farinha de trigo|Aveia|Milho
Comida|De que fruta é feito o vinho?|Uva|Maçã|Ameixa|Morango
Comida|De que é feito o chocolate?|Cacau|Café|Coco|Amendoim
Comida|De que é feita a paçoca de festa junina?|Amendoim|Castanha|Milho|Coco
Comida|Que bebida é típica dos gaúchos?|Chimarrão|Caldo de cana|Guaraná|Cajuína
Comida|De que país são os tacos?|México|Espanha|Argentina|Itália
Comida|De que é feito o guacamole?|Abacate|Pepino|Kiwi|Limão
Comida|Que doce brasileiro leva leite condensado e chocolate em pó?|Brigadeiro|Beijinho|Quindim|Cocada
Comida|De que é feita a tapioca?|Mandioca|Milho|Arroz|Batata
Comida|Que fruta tem as sementes do lado de fora?|Morango|Uva|Melancia|Mamão
Comida|De que país é a paella?|Espanha|Itália|Portugal|Grécia
Comida|De que é feita a pipoca?|Milho|Arroz|Trigo|Soja
Dia a dia|Quantos dias tem um ano bissexto?|366|365|364|360
Dia a dia|Quantas horas tem um dia?|24|12|48|20
Dia a dia|Misturando azul e amarelo, que cor dá?|Verde|Roxo|Laranja|Marrom
Dia a dia|Misturando vermelho e azul, que cor dá?|Roxo|Verde|Laranja|Marrom
Dia a dia|Quantas peças cada jogador tem no começo do xadrez?|16|12|18|20
Dia a dia|Quantas cartas tem um baralho comum, sem os curingas?|52|48|54|40
Dia a dia|Quantos centímetros tem um metro?|100|10|1000|50
Dia a dia|Quantas letras tem o alfabeto português?|26|23|25|28
Dia a dia|Que mês tem 28 ou 29 dias?|Fevereiro|Abril|Junho|Novembro
Dia a dia|Quantos anéis tem o símbolo das Olimpíadas?|5|4|6|7
Dia a dia|De quantos em quantos anos tem Copa do Mundo?|4|2|3|5
Dia a dia|Em que esporte a cesta vale 2 ou 3 pontos?|Basquete|Vôlei|Handebol|Tênis
Dia a dia|Quantos jogadores tem um time de vôlei em quadra?|6|5|7|11
Dia a dia|Em que esporte o Ayrton Senna foi campeão?|Fórmula 1|Motociclismo|Rally|Ciclismo
Dia a dia|Em que esporte o Guga foi campeão?|Tênis|Vôlei|Judô|Surfe
Dia a dia|Quantos lados tem um dado comum?|6|4|8|12`.split('\n').map(l=>{const[t,q,...o]=l.split('|');return{t,q,o}})
