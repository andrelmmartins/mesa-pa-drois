// Cartas dos jogos de festa. Uma por linha, edite à vontade
const linhas = t => t.trim().split('\n').map(l => l.trim());

// Penetra na Festa: palavra dos convidados | palavra parecida
const PARES = linhas(`cuscuz|tapioca
praia|piscina
violão|cavaquinho
ônibus|metrô
gato|coelho
sorvete|picolé
chuva|neblina
padaria|mercado
cinema|teatro
cobertor|lençol
abacaxi|manga
dentista|médico
casamento|formatura
barco|jangada
lua|estrela
café|chá
rede|cama
futebol|vôlei
carnaval|São João
elevador|escada rolante
vela|lanterna
bicicleta|patinete
queijo|manteiga
espelho|janela
carteiro|entregador
aranha|formiga
chinelo|sandália
travesseiro|almofada
circo|parque de diversões
pipoca|amendoim
professor|treinador
relógio|despertador
milho|feijão
montanha|vulcão
sapo|lagartixa
guarda-chuva|capa de chuva
mala|mochila
pirata|marinheiro
sabonete|xampu
fogueira|churrasqueira
rei|prefeito
abelha|borboleta
hospital|farmácia
piano|sanfona
biscoito|bolo
cachoeira|rio
óculos|binóculo
fantasma|lobisomem
diário|carta
avião|helicóptero`).map(l => l.split('|'));

// Exagerado: pergunta | resposta exata | unidade
const NUMEROS = linhas(`Quantas teclas tem um piano comum?|88|teclas
Quantos ossos tem o corpo de um adulto, em geral?|206|ossos
Quantas casas tem um tabuleiro de xadrez?|64|casas
Quantos minutos tem um dia?|1440|minutos
Quantos municípios tem a Paraíba?|223|municípios
Quantos municípios tem Minas Gerais?|853|municípios
Quantos municípios tem a Bahia?|417|municípios
Quantos municípios tem o Rio Grande do Norte?|167|municípios
Quantos metros de altura tem o monte Everest?|8849|metros
Quantos metros de altura tem o Pico da Neblina?|2995|metros
Quantos segundos tem uma hora?|3600|segundos
Quantos segundos tem um dia?|86400|segundos
Quantos metros tem a Torre Eiffel, com antenas?|330|metros
Quantos metros tem o Cristo Redentor, sem o pedestal?|30|metros
Quantos dentes de leite uma criança costuma ter?|20|dentes
Quantas peças tem um dominó comum?|28|peças
Quantos pontinhos somam todas as peças do dominó comum?|168|pontinhos
Quantos países são membros da ONU?|193|países
Quantas costelas costuma ter uma pessoa?|24|costelas
Quantos metros tem uma maratona?|42195|metros
Quantos elementos tem a tabela periódica?|118|elementos
Quantos quilômetros de litoral tem o Brasil?|7491|quilômetros
Quantas cordas costuma ter uma harpa de concerto?|47|cordas
Quantos anos durou a Guerra dos Cem Anos?|116|anos
Quantos quadradinhos coloridos tem um cubo mágico 3 por 3?|54|quadradinhos
Quantos quadradinhos tem um sudoku?|81|quadradinhos
Quantos pontos somam as seis faces de um dado?|21|pontos
Quanto dá somar todos os números de 1 a 100?|5050|no total
Quantos estados têm os Estados Unidos?|50|estados
Quantos dias terrestres dura um ano em Marte?|687|dias
Quantos dias terrestres dura um ano em Mercúrio?|88|dias
Quantos quilômetros tem o raio da Terra, em média?|6371|quilômetros
Quantos quilômetros tem o diâmetro da Lua?|3474|quilômetros
A quantos graus Celsius o ouro derrete?|1064|graus
Quantos dentes tem um cachorro adulto?|42|dentes
Quantos dentes tem um gato adulto?|30|dentes
Quantas letras tem a palavra inconstitucionalissimamente?|27|letras
Quantos metros por segundo o som viaja no ar, a 20 graus?|343|metros por segundo
Quantas horas tem uma semana?|168|horas
Quantas cartas tem um baralho comum, sem curingas?|52|cartas
Quantos metros quadrados tem um hectare?|10000|metros quadrados
Quantos dias tem um século que começa em 2001?|36525|dias`).map(l => { const [t, r, u] = l.split('|'); return { t, r: +r, u } });

const SILABAS = linhas(`TRA
CHA
PRO
LHO
CON
MEN
GRA
BRI
QUE
NHA
PER
TER
CAR
SOL
BAR
RRA
FLO
PLA
MAR
VER
DOR
ESP
TAM
ZE`);

const APONTA = linhas(`esqueceria o próprio aniversário
ficaria famoso por acidente
chegaria atrasado ao próprio casamento
adotaria dez cachorros de uma vez
sobreviveria a um apocalipse zumbi
gastaria um prêmio inteiro em uma semana
faria amizade com um desconhecido na fila
dormiria no meio de um show
se perderia dentro do próprio bairro
viraria apresentador de TV
comeria a sobremesa antes do almoço
riria na hora mais séria
mandaria mensagem para o grupo errado
montaria um móvel sem ler o manual
ganharia um concurso de dança
falaria sozinho em voz alta
teria um clone e dividiria as tarefas
seria o primeiro a correr de uma barata
abriria um restaurante
moraria num sítio sem internet
faria uma tatuagem por impulso
esqueceria a mala na viagem
viraria prefeito da cidade
quebraria algo tentando consertar
cantaria no karaokê sem ninguém pedir
levaria a disputa de um jogo a sério demais
organizaria a melhor festa surpresa
ficaria sem bateria na pior hora
decoraria a fala de um filme inteiro
convenceria um guarda a dançar
faria drama por causa de um corte no dedo
guardaria um segredo para sempre
contaria um segredo em cinco minutos
teria o próprio programa de culinária
aprenderia a tocar sanfona em um mês
compraria algo só porque estava em promoção
daria a volta ao mundo de bicicleta
cairia numa pegadinha óbvia
inventaria uma palavra que pega
seria melhor detetive`);

const VERDADES = linhas(`Qual foi o maior mico que você já pagou em público?
Que comida você finge que gosta?
Qual foi a última mentirinha que você contou?
Que música você canta escondido?
Quem daqui você levaria para uma ilha deserta?
Qual foi o pior presente que você já ganhou?
Qual apelido de infância você prefere esquecer?
O que você faria se ficasse invisível por um dia?
Qual foi a compra mais inútil da sua vida?
Do que você tinha medo quando era criança?
Qual é a sua mania mais estranha?
Que talento você gostaria de ter?
Qual foi a desculpa mais esfarrapada que você já deu?
Quem daqui dá os melhores conselhos?
Qual foi a última vez que você chorou de rir?
Que filme você viu mais de cinco vezes?
Qual foi o sonho mais maluco de que você se lembra?
O que você já quebrou e não contou a ninguém?
Qual é a foto mais engraçada do seu celular?
Que regra você inventaria para esta casa?
Qual foi sua pior nota na escola?
Com qual personagem de desenho você se parece?
O que você come escondido?
Qual foi o elogio mais bonito que já recebeu?
Se pudesse trocar de vida com alguém daqui por um dia, quem seria?
Qual foi o conselho que você ignorou e se arrependeu?
O que você faria com um milhão de reais primeiro?
Que hábito você já tentou largar e não conseguiu?
Qual foi a coisa mais corajosa que você já fez?
Que segredo bobo você pode contar agora?`);

const MICOS = linhas(`Imite uma galinha até alguém rir.
Fale tudo cantando até a sua próxima vez.
Faça a melhor imitação de alguém da roda.
Dance sem música por 20 segundos.
Conte uma piada. Se ninguém rir, conte outra.
Fale com sotaque de vilão de novela até a próxima rodada.
Equilibre um chinelo na cabeça por 15 segundos.
Faça uma declaração de amor para uma cadeira.
Narre o que está acontecendo como locutor de futebol.
Ande como caranguejo até a porta e volte.
Diga o alfabeto de trás para a frente até onde conseguir.
Faça uma careta diferente para cada pessoa da roda.
Venda um objeto da sala como se fosse a melhor invenção do mundo.
Imite um robô ficando sem bateria.
Fique de estátua até a próxima vez de alguém.
Invente uma música sobre a pessoa à sua direita.
Fale sem mexer os lábios por 20 segundos.
Faça a dança da chuva.
Leia a última mensagem que recebeu com voz de terror, se puder ser lida.
Finja que é um gato pedindo comida.
Elogie cada pessoa da roda com uma palavra que comece com a letra P.
Imite três bichos em 10 segundos.
Desfile como se estivesse numa passarela.
Dê uma notícia urgente sobre um pão que caiu no chão.
Troque de lugar com alguém e aja como essa pessoa por uma rodada.
Diga um trava-língua três vezes sem errar.
Bata palmas no ritmo de uma música até alguém adivinhar qual é.
Faça mímica de como foi o seu dia.
Conte até 20 em voz alta, trocando os múltiplos de 3 por miau.
Agradeça como se tivesse ganhado o prêmio de melhor dorminhoco.`);

const NUNCA = linhas(`dormi no cinema
caí tentando parecer descolado
mandei mensagem para a pessoa errada
fingi estar no celular para não falar com alguém
esqueci o nome de alguém no meio da conversa
comi algo que caiu no chão
cantei alto no banho e alguém ouviu
ri em hora proibida
perdi o ônibus por um minuto
saí de casa com a roupa do avesso
chorei com um desenho animado
dei risada sem entender a piada
menti a idade
andei de jangada
escondi um doce para não dividir
quebrei algo e coloquei a culpa em outro
pulei onda no Ano-Novo
dancei quadrilha
fiquei preso no elevador
acordei achando que era outro dia
falei com um bicho como se ele respondesse
tentei cortar o próprio cabelo
fui perseguido por um ganso, galinha ou cachorro
esqueci uma panela no fogo
tirei nota zero
dormi na aula
ganhei alguma coisa em sorteio
fiz um castelo de areia já adulto
levei bolo em um encontro
li o final do livro primeiro
fiz cara de paisagem ao receber um presente ruim
usei a mesma desculpa duas vezes
viajei sem saber para onde ia
acampei
conheci alguém famoso
fiquei sem dinheiro na hora de pagar
passei trote
tive medo do escuro depois de grande
vi um disco voador, ou algo parecido
cozinhei algo que ninguém conseguiu comer`);
