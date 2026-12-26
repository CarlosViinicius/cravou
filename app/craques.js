// nome | seleção | posição | clubes na ordem. Conferidos em 25/12/2026 (Wikipédia e notícias); clubes sem escudo no app ficam de fora
const CRAQUES=`Ronaldo Fenômeno|Brasil|Atacante|Cruzeiro;PSV;Barcelona;Inter de Milão;Real Madrid;Milan;Corinthians
Ronaldinho Gaúcho|Brasil|Meia-atacante|Grêmio;PSG;Barcelona;Milan;Flamengo;Atlético-MG;Querétaro;Fluminense
Rivaldo|Brasil|Meia-atacante|Santa Cruz;Mogi Mirim;Corinthians;Palmeiras;Deportivo La Coruña;Barcelona;Milan;Cruzeiro;Olympiacos;AEK Atenas;Bunyodkor;São Paulo;São Caetano;Mogi Mirim
Romário|Brasil|Atacante|Vasco;PSV;Barcelona;Flamengo;Valencia;Flamengo;Vasco;Fluminense;Al-Sadd;Fluminense;Vasco
Kaká|Brasil|Meia|São Paulo;Milan;Real Madrid;Milan;São Paulo;Orlando City
Roberto Carlos|Brasil|Lateral-esquerdo|União São João;Atlético-MG;Palmeiras;Inter de Milão;Real Madrid;Fenerbahçe;Corinthians;Anzhi
Cafu|Brasil|Lateral-direito|São Paulo;Zaragoza;Juventude;Palmeiras;Roma;Milan
Adriano Imperador|Brasil|Atacante|Flamengo;Inter de Milão;Fiorentina;Parma;Inter de Milão;São Paulo;Flamengo;Roma;Corinthians;Athletico-PR
Neymar|Brasil|Atacante|Santos;Barcelona;PSG;Al-Hilal;Santos
Dida|Brasil|Goleiro|Vitória;Cruzeiro;Corinthians;Milan;Portuguesa;Grêmio;Internacional
Taffarel|Brasil|Goleiro|Internacional;Parma;Reggiana;Atlético-MG;Galatasaray;Parma
Bebeto|Brasil|Atacante|Vitória;Flamengo;Vasco;Deportivo La Coruña;Flamengo;Sevilla;Vitória;Cruzeiro;Botafogo;Kashima Antlers;Vitória;Vasco
Dunga|Brasil|Volante|Internacional;Corinthians;Santos;Vasco;Pisa;Fiorentina;Pescara;Stuttgart;Júbilo Iwata;Internacional
Juninho Pernambucano|Brasil|Meia|Sport;Vasco;Lyon;Al-Gharafa;Vasco;New York Red Bulls;Vasco
Zé Roberto|Brasil|Meia e lateral|Portuguesa;Real Madrid;Flamengo;Bayer Leverkusen;Bayern de Munique;Santos;Bayern de Munique;Hamburgo;Al-Gharafa;Grêmio;Palmeiras
Lúcio|Brasil|Zagueiro|Internacional;Bayer Leverkusen;Bayern de Munique;Inter de Milão;Juventus;São Paulo;Palmeiras
Gilberto Silva|Brasil|Volante|América-MG;Atlético-MG;Arsenal;Panathinaikos;Grêmio;Atlético-MG
Luís Fabiano|Brasil|Atacante|Ponte Preta;Rennes;São Paulo;Porto;Sevilla;São Paulo;Tianjin Quanjian;Vasco
Fred|Brasil|Atacante|América-MG;Cruzeiro;Lyon;Fluminense;Atlético-MG;Cruzeiro;Fluminense
Elano|Brasil|Meia|Santos;Shakhtar Donetsk;Manchester City;Galatasaray;Santos;Grêmio;Flamengo;Chennaiyin;Santos
Diego Ribas|Brasil|Meia|Santos;Porto;Werder Bremen;Juventus;Wolfsburg;Atlético de Madrid;Wolfsburg;Atlético de Madrid;Fenerbahçe;Flamengo
David Luiz|Brasil|Zagueiro|Vitória;Benfica;Chelsea;PSG;Chelsea;Arsenal;Flamengo;Fortaleza
Marcelo|Brasil|Lateral-esquerdo|Fluminense;Real Madrid;Olympiacos;Fluminense
Zico|Brasil|Meia-atacante|Flamengo;Udinese;Flamengo;Kashima Antlers
Sócrates|Brasil|Meia|Botafogo-SP;Corinthians;Fiorentina;Flamengo;Santos;Botafogo-SP
Pelé|Brasil|Atacante|Santos;New York Cosmos
Careca|Brasil|Atacante|Guarani;São Paulo;Napoli;Kashiwa Reysol;Santos
Falcão|Brasil|Volante|Internacional;Roma;São Paulo
Raí|Brasil|Meia|Botafogo-SP;Ponte Preta;São Paulo;PSG;São Paulo
Leonardo|Brasil|Lateral e meia|Flamengo;São Paulo;Valencia;São Paulo;Kashima Antlers;PSG;Milan;São Paulo;Flamengo;Milan
Júlio César|Brasil|Goleiro|Flamengo;Chievo;Inter de Milão;Queens Park Rangers;Toronto FC;Benfica;Flamengo
Rogério Ceni|Brasil|Goleiro|Sinop;São Paulo
Maicon|Brasil|Lateral-direito|Cruzeiro;Monaco;Inter de Milão;Manchester City;Roma;Avaí;Criciúma
Alexandre Pato|Brasil|Atacante|Internacional;Milan;Corinthians;São Paulo;Chelsea;Villarreal;Tianjin Quanjian;São Paulo;Orlando City;São Paulo
Paulo Henrique Ganso|Brasil|Meia|Santos;São Paulo;Sevilla;Amiens;Fluminense
Hulk|Brasil|Atacante|Vitória;Kawasaki Frontale;Consadole Sapporo;Tokyo Verdy;Porto;Zenit;Shanghai SIPG;Atlético-MG;Fluminense
Thiago Silva|Brasil|Zagueiro|Juventude;Porto;Dínamo Moscou;Fluminense;Milan;PSG;Chelsea;Fluminense;Porto;Fluminense
Vinícius Júnior|Brasil|Atacante|Flamengo;Real Madrid
Rodrygo|Brasil|Atacante|Santos;Real Madrid
Casemiro|Brasil|Volante|São Paulo;Real Madrid;Porto;Real Madrid;Manchester United;Inter Miami
Philippe Coutinho|Brasil|Meia|Vasco;Inter de Milão;Espanyol;Liverpool;Barcelona;Bayern de Munique;Aston Villa;Al-Duhail;Vasco;Santos
Roberto Firmino|Brasil|Atacante|Figueirense;Hoffenheim;Liverpool;Al-Ahli;Al-Sadd
Gabriel Jesus|Brasil|Atacante|Palmeiras;Manchester City;Arsenal;Barcelona
Oscar|Brasil|Meia|São Paulo;Internacional;Chelsea;Shanghai SIPG;São Paulo
Willian|Brasil|Ponta|Corinthians;Shakhtar Donetsk;Anzhi;Chelsea;Arsenal;Corinthians;Fulham;Olympiacos;Fulham;Grêmio
Ramires|Brasil|Volante|Cruzeiro;Benfica;Chelsea;Jiangsu Suning;Palmeiras
Paulinho|Brasil|Volante|Bragantino;Corinthians;Tottenham;Guangzhou Evergrande;Barcelona;Guangzhou Evergrande;Al-Ahli;Corinthians
Vágner Love|Brasil|Atacante|Palmeiras;CSKA Moscou;Palmeiras;Flamengo;CSKA Moscou;Flamengo;CSKA Moscou;Shandong Luneng;Corinthians;Monaco;Alanyaspor;Besiktas;Corinthians;Sport;Avaí
Nilmar|Brasil|Atacante|Internacional;Lyon;Corinthians;Internacional;Villarreal;Al-Rayyan;El Jaish;Internacional;Santos
Jô|Brasil|Atacante|Corinthians;CSKA Moscou;Manchester City;Everton;Galatasaray;Internacional;Atlético-MG;Al-Shabab;Jiangsu Suning;Corinthians;Nagoya Grampus;Corinthians;Ceará
Alex|Brasil|Meia|Coritiba;Palmeiras;Parma;Flamengo;Palmeiras;Cruzeiro;Palmeiras;Cruzeiro;Fenerbahçe;Coritiba
Denílson|Brasil|Ponta|São Paulo;Betis;Flamengo;Betis;Bordeaux;Al-Nassr;FC Dallas;Palmeiras
Edmundo|Brasil|Atacante|Vasco;Palmeiras;Flamengo;Corinthians;Vasco;Fiorentina;Vasco;Santos;Napoli;Cruzeiro;Tokyo Verdy;Urawa Reds;Vasco;Fluminense;Figueirense;Palmeiras;Vasco
Élber|Brasil|Atacante|Londrina;Milan;Grasshopper;Stuttgart;Bayern de Munique;Lyon;Borussia Mönchengladbach;Cruzeiro
Amoroso|Brasil|Atacante|Guarani;Tokyo Verdy;Flamengo;Udinese;Parma;Borussia Dortmund;Málaga;São Paulo;Milan;Corinthians;Grêmio;Guarani
Garrincha|Brasil|Ponta|Botafogo;Corinthians;Fortaleza;Flamengo;Olaria
Rivellino|Brasil|Meia|Corinthians;Fluminense;Al-Hilal
Tostão|Brasil|Atacante|América-MG;Cruzeiro;Vasco
Jairzinho|Brasil|Ponta|Botafogo;Olympique de Marselha;Cruzeiro;Botafogo
Gérson|Brasil|Meia|Flamengo;Botafogo;São Paulo;Fluminense
Carlos Alberto Torres|Brasil|Lateral-direito|Fluminense;Santos;Botafogo;Santos;Fluminense;Flamengo;New York Cosmos
Renato Gaúcho|Brasil|Ponta|Grêmio;Flamengo;Roma;Flamengo;Grêmio;Botafogo;Cruzeiro;Flamengo;Atlético-MG;Fluminense;Flamengo;Bangu
Djalminha|Brasil|Meia|Flamengo;Guarani;Shimizu S-Pulse;Guarani;Palmeiras;Deportivo La Coruña;Austria Viena
Juninho Paulista|Brasil|Meia|Ituano;São Paulo;Middlesbrough;Atlético de Madrid;Middlesbrough;Vasco;Flamengo;Middlesbrough;Celtic;Palmeiras;Flamengo;Sydney FC;Ituano
Müller|Brasil|Atacante|São Paulo;Torino;São Paulo;Kashiwa Reysol;Palmeiras;São Paulo;Perugia;Santos;Cruzeiro;Corinthians;São Caetano;Portuguesa
Viola|Brasil|Atacante|Corinthians;Valencia;Palmeiras;Santos;Vasco;Santos;Gaziantepspor;Guarani;Bahia;Flamengo
Marquinhos|Brasil|Zagueiro|Corinthians;Roma;PSG
Alisson|Brasil|Goleiro|Internacional;Roma;Liverpool
Ederson|Brasil|Goleiro|Rio Ave;Benfica;Manchester City;Fenerbahçe
Gabigol|Brasil|Atacante|Santos;Inter de Milão;Benfica;Santos;Flamengo;Cruzeiro;Santos
Everton Ribeiro|Brasil|Meia|Corinthians;São Caetano;Coritiba;Cruzeiro;Al-Ahli Dubai;Flamengo;Bahia
Filipe Luís|Brasil|Lateral-esquerdo|Figueirense;Deportivo La Coruña;Atlético de Madrid;Chelsea;Atlético de Madrid;Flamengo
Miranda|Brasil|Zagueiro|Coritiba;Sochaux;São Paulo;Atlético de Madrid;Inter de Milão;Jiangsu Suning;São Paulo
Fernandinho|Brasil|Volante|Athletico-PR;Shakhtar Donetsk;Manchester City;Athletico-PR
Douglas Costa|Brasil|Ponta|Grêmio;Shakhtar Donetsk;Bayern de Munique;Juventus;Bayern de Munique;Grêmio;LA Galaxy;Fluminense;Sydney FC;Chievo
Lucas Moura|Brasil|Ponta|São Paulo;PSG;Tottenham;São Paulo
Everton Cebolinha|Brasil|Ponta|Grêmio;Benfica;Flamengo;Santos
Raphinha|Brasil|Ponta|Vitória de Guimarães;Sporting;Rennes;Leeds United;Barcelona
Bruno Guimarães|Brasil|Volante|Audax;Athletico-PR;Lyon;Newcastle;Arsenal
Richarlison|Brasil|Atacante|América-MG;Fluminense;Watford;Everton;Tottenham
Mauro Silva|Brasil|Volante|Guarani;Bragantino;Deportivo La Coruña
César Sampaio|Brasil|Volante|Santos;Palmeiras;Yokohama Flügels;Palmeiras;Deportivo La Coruña;Corinthians;Kashiwa Reysol;São Paulo
Emerson|Brasil|Volante|Grêmio;Bayer Leverkusen;Roma;Juventus;Real Madrid;Milan;Santos
Juan|Brasil|Zagueiro|Flamengo;Bayer Leverkusen;Roma;Internacional;Flamengo
Aldair|Brasil|Zagueiro|Flamengo;Benfica;Roma;Genoa
Diego Souza|Brasil|Meia-atacante|Fluminense;Benfica;Flamengo;Grêmio;Palmeiras;Atlético-MG;Vasco;Cruzeiro;Metalist Kharkiv;Sport;Fluminense;Sport;São Paulo;Botafogo;Grêmio;Sport
Diego Tardelli|Brasil|Atacante|São Paulo;Betis;São Caetano;PSV;São Paulo;Flamengo;Atlético-MG;Anzhi;Al-Gharafa;Atlético-MG;Shandong Luneng;Grêmio;Atlético-MG;Santos
Ricardo Oliveira|Brasil|Atacante|Portuguesa;Santos;Valencia;Betis;São Paulo;Milan;Zaragoza;Betis;Al-Jazira;São Paulo;Santos;Atlético-MG;Coritiba
Marcelinho Carioca|Brasil|Meia|Flamengo;Corinthians;Valencia;Corinthians;Santos;Gamba Osaka;Vasco;Al-Nassr;Corinthians
Washington Coração Valente|Brasil|Atacante|Internacional;Grêmio;Paraná;Ponte Preta;Fenerbahçe;Athletico-PR;Tokyo Verdy;Urawa Reds;Fluminense;São Paulo;Fluminense
Cássio|Brasil|Goleiro|Grêmio;PSV;Corinthians;Cruzeiro
Fábio|Brasil|Goleiro|Athletico-PR;Cruzeiro;Vasco;Cruzeiro;Fluminense
Dudu|Brasil|Ponta|Cruzeiro;Coritiba;Dínamo de Kiev;Grêmio;Palmeiras;Al-Duhail;Palmeiras;Cruzeiro;Atlético-MG
Bruno Henrique|Brasil|Ponta|Goiás;Wolfsburg;Santos;Flamengo
Rafael Sobis|Brasil|Atacante|Internacional;Betis;Al-Jazira;Internacional;Fluminense;Tigres;Cruzeiro;Internacional;Ceará;Cruzeiro
Thiago Neves|Brasil|Meia|Paraná;Fluminense;Hamburgo;Fluminense;Al-Hilal;Flamengo;Fluminense;Al-Hilal;Al-Jazira;Cruzeiro;Grêmio;Sport
Gustavo Scarpa|Brasil|Meia|Fluminense;Palmeiras;Nottingham Forest;Olympiacos;Atlético-MG
Renato Augusto|Brasil|Meia|Flamengo;Bayer Leverkusen;Corinthians;Beijing Guoan;Corinthians;Fluminense
Elias|Brasil|Volante|Ponte Preta;Corinthians;Atlético de Madrid;Sporting;Flamengo;Corinthians;Atlético-MG;Bahia
Luizão|Brasil|Atacante|Guarani;Paraná;Palmeiras;Deportivo La Coruña;Vasco;Corinthians;Grêmio;Hertha Berlim;Botafogo;São Paulo;Nagoya Grampus;Santos;Flamengo;São Caetano
Paulo Nunes|Brasil|Atacante|Flamengo;Grêmio;Benfica;Palmeiras;Grêmio;Corinthians;Al-Nassr;Mogi Mirim
Evair|Brasil|Atacante|Guarani;Atalanta;Palmeiras;Yokohama Flügels;Atlético-MG;Vasco;Portuguesa;Palmeiras;São Paulo;Goiás;Coritiba;Figueirense
Túlio Maravilha|Brasil|Atacante|Goiás;Sion;Botafogo;Corinthians;Vitória;Botafogo;Fluminense;Cruzeiro;São Caetano;Botafogo;Santa Cruz;Juventude;Botafogo
Felipe Melo|Brasil|Volante|Flamengo;Cruzeiro;Grêmio;Mallorca;Racing Santander;Almería;Fiorentina;Juventus;Galatasaray;Inter de Milão;Palmeiras;Fluminense
Ricardinho|Brasil|Meia|Paraná;Bordeaux;Corinthians;São Paulo;Middlesbrough;Santos;Corinthians;Besiktas;Al-Rayyan;Atlético-MG;Bahia
Vampeta|Brasil|Volante|Vitória;PSV;Fluminense;PSV;Corinthians;Inter de Milão;PSG;Flamengo;Corinthians;Vitória;Goiás;Corinthians
Emerson Leão|Brasil|Goleiro|Palmeiras;Vasco;Grêmio;Corinthians;Palmeiras;Sport
Hernanes|Brasil|Meia|São Paulo;Lazio;Inter de Milão;Juventus;Hebei;São Paulo;Sport`.split("\n").map(l=>{const[nome,pais,pos,c]=l.split("|");return{nome,pais,pos,clubes:c.split(";")}})
// Só aparecem como opção de palpite
const OUTROS="Marcos, Robinho, Emerson Sheik, Dodô, Taison, Endrick, Daniel Carvalho, Zé Maria, Mauro Galvão, Branco, Jorginho, Mazinho, Zinho, Márcio Santos, Ricardo Rocha, Zetti, Kléberson, Edmílson, Roque Júnior, Belletti, Josué, Gilberto, Cicinho, Luisão, Nílton Santos, Didi, Vavá, Zagallo, Bellini, Djalma Santos, Clodoaldo, Éder Aleixo, Toninho Cerezo, Júnior, Roberto Dinamite, Reinaldo, Casagrande, Neto, Daniel Alves, Bernard, Luan, Lucas Paquetá, Pedro, Bremer, Militão, Fabinho, Arthur, Antony, Gabriel Martinelli, Matheus Cunha, João Pedro, Estêvão, Savinho, Danilo, Alex Sandro, Weverton, Hernane Brocador, Kleber Gladiador, Obina, Keirrison, Borges, Jadson, Michel Bastos, Fágner".split(", ")
