// Perguntas do Cofre do Milhão. Uma por linha: pergunta|certa|errada|errada|errada
const PERGUNTAS = {
  facil: `Qual planeta é conhecido como planeta vermelho?|Marte|Vênus|Júpiter|Saturno
Quantos lados tem um hexágono?|6|5|7|8
Qual é a capital da Paraíba?|João Pessoa|Recife|Natal|Maceió
Qual é o maior oceano do mundo?|Pacífico|Atlântico|Índico|Ártico
Quem pintou a Mona Lisa?|Leonardo da Vinci|Michelangelo|Van Gogh|Pablo Picasso
Quantos minutos há em duas horas e meia?|150|120|130|180
Qual gás as plantas absorvem na fotossíntese?|Gás carbônico|Oxigênio|Hélio|Hidrogênio
Quantos jogadores cada time de futebol de campo põe em jogo?|11|9|10|12
Em que país fica a Torre Eiffel?|França|Itália|Espanha|Bélgica
Qual destes animais é um mamífero?|Golfinho|Tubarão|Atum|Cavalo-marinho
Qual instrumento tem teclas brancas e pretas?|Piano|Violino|Flauta|Tambor
Quantos meses do ano têm 31 dias?|7|5|6|8
Quanto é 7 vezes 8?|56|48|54|64
De que grão é feito o cuscuz nordestino?|Milho|Arroz|Trigo|Cevada
Qual é o contrário de escasso?|Abundante|Raro|Pouco|Curto
Que país tem o mapa em formato de bota?|Itália|Grécia|Portugal|Chile
Qual é a fórmula da água?|H2O|CO2|O2|NaCl
Qual é o animal mais alto do mundo?|Girafa|Elefante|Camelo|Avestruz
Que santo é festejado em 24 de junho?|São João|São Pedro|Santo Antônio|São José
Quantas cores costumam ser contadas no arco-íris?|7|5|6|9
Qual inseto produz mel?|Abelha|Formiga|Vespa|Besouro
Qual é a capital do Brasil?|Brasília|Rio de Janeiro|São Paulo|Salvador
Em que continente fica o Egito?|África|Europa|América|Oceania
Quantos dias tem um ano bissexto?|366|364|365|367`,
  medio: `Em que ano o Brasil declarou a independência?|1822|1500|1808|1889
Qual é o maior país do mundo em área?|Rússia|Canadá|China|Brasil
Quem escreveu Dom Casmurro?|Machado de Assis|José de Alencar|Graciliano Ramos|Jorge Amado
Quem escreveu Auto da Compadecida?|Ariano Suassuna|Rachel de Queiroz|Jorge Amado|José Lins do Rego
Qual é o maior osso do corpo humano?|Fêmur|Tíbia|Úmero|Rádio
Qual metal é líquido na temperatura ambiente?|Mercúrio|Chumbo|Ferro|Alumínio
Qual é a capital da Austrália?|Camberra|Sydney|Melbourne|Perth
Qual é a raiz quadrada de 144?|12|11|14|16
Luiz Gonzaga ficou conhecido como o Rei do quê?|Baião|Frevo|Samba|Maracatu
Em que ano o ser humano pisou na Lua pela primeira vez?|1969|1959|1965|1972
Quantos estados tem o Brasil, sem contar o Distrito Federal?|26|24|25|27
Que órgão produz a insulina?|Pâncreas|Fígado|Rim|Baço
Qual é a moeda do Japão?|Iene|Yuan|Won|Rupia
Quem foi o primeiro presidente do Brasil?|Deodoro da Fonseca|Floriano Peixoto|Prudente de Morais|Getúlio Vargas
Qual é o maior planeta do Sistema Solar?|Júpiter|Saturno|Netuno|Terra
Qual é o símbolo químico do ouro?|Au|Ag|Or|Go
Quantas cordas tem um violão comum?|6|4|5|8
Que cidade chama sua festa de Maior São João do Mundo?|Campina Grande|Mossoró|Petrolina|Aracaju
Qual é a capital do Canadá?|Ottawa|Toronto|Vancouver|Montreal
Que rio passa por Paris?|Sena|Tâmisa|Danúbio|Reno`,
  dificil: `Qual é o elemento químico de número atômico 1?|Hidrogênio|Hélio|Oxigênio|Lítio
Qual é a capital da Mongólia?|Ulan Bator|Astana|Bisqueque|Tashkent
Em que ano caiu o Muro de Berlim?|1989|1985|1987|1991
Qual é o menor país do mundo em área?|Vaticano|Mônaco|San Marino|Malta
Quem compôs As Quatro Estações?|Vivaldi|Bach|Mozart|Chopin
Quantos ossos tem um adulto, em geral?|206|186|216|226
Quem defendeu no século 16 que a Terra gira em torno do Sol?|Copérnico|Ptolomeu|Aristóteles|Newton
Qual é o ponto mais alto do Brasil?|Pico da Neblina|Pico da Bandeira|Pedra da Mina|Monte Roraima
Quem escreveu Vidas Secas?|Graciliano Ramos|Rachel de Queiroz|José Lins do Rego|Euclides da Cunha
Quem escreveu O Quinze?|Rachel de Queiroz|Clarice Lispector|Cecília Meireles|Lygia Fagundes Telles
Em que ano foi assinada a Lei Áurea?|1888|1822|1850|1871
Quanto somam os ângulos internos de um pentágono?|540 graus|360 graus|450 graus|720 graus
Quem pintou Guernica?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco de Goya
Como se escreve 10 em binário?|1010|1001|1100|1110
Qual destes números é primo?|97|87|91|93
Em que estado nasceu José Lins do Rego?|Paraíba|Pernambuco|Ceará|Bahia
Qual é a velocidade aproximada da luz no vácuo?|300 mil km por segundo|30 mil km por segundo|150 mil km por segundo|1 milhão de km por segundo
Entre quais países fica o monte Everest?|Nepal e China|Índia e Paquistão|Índia e Nepal|Butão e China`
};
