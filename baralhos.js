// Palavras e perguntas dos jogos. Edite à vontade: cada item é separado por vírgula ou por linha.
const lista = t => t.split(/,|\n/).map(x => x.trim()).filter(Boolean);

const COCHICHO = lista(`abacaxi, abraço, academia, agulha, anel, aniversário, avião, bagunça, banho, barulho, bateria, beijo, biblioteca, bicicleta, boia, bolha, borboleta, botão, brigadeiro, cachoeira, cadeado, café, camarão, caminhão, canudo, caranguejo, carnaval, carteiro, castelo, chaveiro, chinelo, chuva, chuveiro, cinema, circo, cobertor, cofre, colchão, coroa, corrente, cortina, coruja, cuscuz, dentista, despertador, diamante, domingo, dragão, elevador, escada, escola, espelho, espirro, estátua, estrela, farinha, farol, feira, férias, ferrugem, festa, figurinha, fogueira, foguete, forno, fotografia, freio, frigideira, fumaça, gaita, gaveta, geladeira, gelo, girafa, goiaba, gravata, guarda-chuva, helicóptero, herança, igreja, ilha, ímã, inverno, isqueiro, janela, jangada, joelho, jornal, labirinto, ladeira, lâmpada, lanterna, leite, lençol, limão, lua, luva, mágico, mala, mapa, máscara, medalha, melancia, mercado, mochila, montanha, moeda, mosquito, namoro, navio, neve, noiva, nuvem, óculos, orelha, orquestra, padaria, palhaço, panela, papagaio, passaporte, pastel, pescoço, piada, pijama, pimenta, pipoca, pirata, piscina, ponte, porteiro, preguiça, presente, professor, quintal, raiz, rapadura, receita, rede, relâmpago, relógio, robô, sabonete, saudade, segredo, semáforo, sereia, sobremesa, sofá, soluço, sombra, sorvete, susto, tapete, tapioca, teatro, telhado, tempero, tesoura, tesouro, toalha, tomada, travesseiro, trovão, umbigo, uniforme, vassoura, vela, ventilador, viagem, violão, vizinho, vulcão, xadrez, xícara, zíper`);

const DESENHOS = lista(`árvore de Natal, abacaxi, aranha, arco-íris, avião, baleia, balão, banana, barco, bicicleta, bolo, bota, boneco de neve, borboleta, cacto, cadeira, caminhão, caracol, carro, casa, castelo, cenoura, chapéu, chave, chuva, cobra, coelho, coração, coroa, dado, dinossauro, elefante, escada, escova de dentes, estrela, farol, flor, fogueira, foguete, formiga, gaita, garfo, gato, girafa, guarda-chuva, igreja, ilha, joaninha, lâmpada, lápis, livro, lua, maçã, martelo, melancia, montanha, morcego, nave espacial, óculos, ovo frito, palhaço, panela, pato, peixe, piano, pinguim, pipa, pipoca, pirâmide, pirulito, pizza, ponte, porco, presente, queijo, rede, relógio, robô, sanduíche, sapato, sapo, sereia, sol, sorvete, tartaruga, telefone, televisão, tesoura, trem, tubarão, uva, vaca, vela, vestido, violão, vulcão, xícara, zebra`);

const GESTOS = lista(`acampar na chuva, acordar atrasado, amarrar o cadarço, andar de patins, apagar uma vela, assoprar comida quente, atender o telefone, bater um pênalti, beber água de coco, brigar com a impressora, cantar no chuveiro, carregar as compras, chorar no filme, colocar lente de contato, comer macarrão, consertar o chuveiro, cortar cebola, dançar forró, dar banho no cachorro, derreter no calor, dirigir no trânsito, dormir no ônibus, empinar pipa, escolher melancia, escorregar na casca de banana, escovar os dentes, espantar mosquito, esquecer a senha, estacionar o carro, estender roupa, fazer massa de pão, fazer selfie, fritar pastel, fugir de barata, gaita desafinada, galinha botando ovo, ganhar na loteria, garçom equilibrista, goleiro distraído, jogar boliche, ler no escuro, levantar peso, limpar a janela, maestro de orquestra, montar um móvel, nadar cachorrinho, noiva jogando o buquê, passar fio dental, passar roupa, pedir em casamento, pegar o elevador, perder as chaves, pescar um peixe enorme, pintar a parede, pular corda, robô sem bateria, sair do mar, segurar um espirro, soltar foguete, subir na jangada, surfar, tirar leite de vaca, tocar sanfona, tocar violino, tomar injeção, tomar sorvete derretendo, trocar fralda, trocar pneu, usar óculos 3D, varrer a casa, ver um fantasma, vestir calça apertada`);

const QUEM = {
  Personagens: lista(`Cinderela, Branca de Neve, Peter Pan, Pinóquio, Chapeuzinho Vermelho, Lobo Mau, Saci-Pererê, Curupira, Iara, Papai Noel, Coelhinho da Páscoa, Drácula, Frankenstein, Sherlock Holmes, Robin Hood, Rei Arthur, Dom Quixote, Batman, Homem-Aranha, Mulher-Maravilha, Superman, Harry Potter, Darth Vader, Shrek, Mickey, Mônica, Cebolinha, Chaves, Seu Madruga, Bob Esponja, Pikachu, Super Mario, Scooby-Doo, Chicó, João Grilo, Visconde de Sabugosa, Emília, Capitu, Rapunzel, Aladdin`),
  Famosos: lista(`Pelé, Marta, Ayrton Senna, Neymar, Ronaldo Fenômeno, Silvio Santos, Xuxa, Faustão, Luiz Gonzaga, Elba Ramalho, Jackson do Pandeiro, Roberto Carlos, Ivete Sangalo, Anitta, Gilberto Gil, Caetano Veloso, Fernanda Montenegro, Lázaro Ramos, Ariano Suassuna, Mauricio de Sousa, Michael Jackson, Madonna, Beyoncé, Elvis Presley, Lionel Messi, Cristiano Ronaldo, Usain Bolt, Michael Jordan, Will Smith, Charles Chaplin, Steve Jobs, Rebeca Andrade`),
  História: lista(`Albert Einstein, Isaac Newton, Marie Curie, Leonardo da Vinci, Cleópatra, Napoleão Bonaparte, Júlio César, Dom Pedro I, Dom Pedro II, Princesa Isabel, Tiradentes, Santos Dumont, Zumbi dos Palmares, Lampião, Maria Bonita, Cristóvão Colombo, Pedro Álvares Cabral, William Shakespeare, Machado de Assis, Mozart, Beethoven, Galileu Galilei, Joana d'Arc, Martin Luther King, Nelson Mandela, Gandhi, Frida Kahlo, Van Gogh, Neil Armstrong, Charles Darwin`),
  Bichos: lista(`cachorro, gato, elefante, girafa, pinguim, canguru, tartaruga, jacaré, papagaio, tubarão, polvo, borboleta, formiga, abelha, bode, jumento, galinha, coruja, morcego, camelo, urso-polar, zebra, macaco-prego, bicho-preguiça, tatu, capivara, tamanduá, golfinho, baleia, caranguejo, sapo, cobra, leão, onça, cavalo, coelho`),
  Objetos: lista(`guarda-chuva, geladeira, escova de dentes, travesseiro, tesoura, controle remoto, vassoura, violão, relógio, espelho, panela de pressão, ventilador, chinelo, óculos, mochila, lâmpada, chave, bicicleta, garfo, rede, fogão, livro, celular, sofá, colher de pau, cuscuzeira, tomada, vela, balde, escada, mala, microfone`),
  Profissões: lista(`professora, bombeiro, dentista, padeiro, astronauta, palhaço, piloto de avião, veterinária, juiz de futebol, jardineiro, carteiro, garçom, mágico, cabeleireira, programador, fotógrafa, policial, pescador, arquiteta, pedreiro, médica, cantor, costureira, detetive, motorista de ônibus, eletricista, agricultor, jornalista, barista, pintor`),
  Comidas: lista(`cuscuz, tapioca, pizza, feijoada, brigadeiro, pamonha, canjica, pão de queijo, lasanha, sushi, coxinha, pastel, churrasco, açaí, sorvete, macarronada, bolo de rolo, queijo coalho, baião de dois, carne de sol, hambúrguer, pipoca, melancia, abacaxi, ovo frito, sopa, café, rapadura, pudim, salada de frutas`),
  Bíblia: lista(`Adão, Eva, Noé, Abraão, Sara, Isaque, Jacó, José do Egito, Moisés, Arão, Josué, Raabe, Débora, Gideão, Sansão, Dalila, Rute, Samuel, Davi, Golias, Salomão, Elias, Eliseu, Ester, Jó, Daniel, Jonas, João Batista, Maria, José, Pedro, Paulo, Tomé, Zaqueu, Lázaro, Marta, Judas Iscariotes, Pôncio Pilatos`)
};

// Quem de nós dois...
const QUEM_DE_NOS = `dorme primeiro no meio do filme
demora mais para se arrumar
esquece onde deixou o celular
come o último pedaço sem avisar
dirige melhor
chora mais fácil em filme
acorda de melhor humor
é mais teimoso
gasta mais no mercado
pede desculpa primeiro
sobreviveria mais tempo numa ilha deserta
conta melhor uma história
tem mais frio à noite
cozinha melhor
começa mais séries sem terminar
faria amizade na fila do banco
tem o pior gosto para meme
planeja melhor uma viagem
se perde mais fácil na rua
canta mais alto no carro
guarda mais coisa sem usar
ganharia numa corrida até a esquina
fala mais dormindo
tem mais medo de barata
responde mensagem mais rápido
trapacearia num jogo de tabuleiro
manda mais áudio longo
fica mais bravo com fome
tem mais paciência
lembra melhor das datas`.split('\n');

// Isso ou aquilo
const PREFERE = `praia|serra
café|suco
cuscuz|tapioca
filme em casa|cinema
acordar cedo|dormir tarde
doce|salgado
frio|calor
cachorro|gato
viajar de carro|viajar de avião
livro|série
pizza|hambúrguer
festa cheia|jantar a dois
cozinhar|lavar a louça
forró|samba
planejar tudo|decidir na hora
mensagem|ligação
Natal|São João
sorvete de chocolate|sorvete de fruta
rede|sofá
montanha-russa|roda-gigante
saber o futuro|mudar o passado
ser invisível|poder voar
casa no campo|apartamento no centro
ganhar flores|ganhar chocolate
museu|parque
comédia|suspense
janela|corredor
guardar dinheiro|gastar em viagem
surpresa|saber antes
karaokê|jogo de tabuleiro`.split('\n').map(l => l.split('|'));

// Palavras boas para começar e terminar a Escadinha
const PONTAS = {
  3: lista(`SOL, PAO, MAO, MAR, CEU, LUA, RUA, BAR, MEL, SAL, CAO, OVO, RIO, TIO, TIA, PAI, MAE, VOZ, LUZ, GOL, SOM, COR, FIO, LAR, AVE, ASA, DOR, NOZ, GEL, GAS, BOI, CHA`),
  4: lista(`FACA, MESA, CASA, GATO, PATO, RATO, BOLO, BOLA, SACO, SAPO, DEDO, BOCA, CAMA, FOGO, JOGO, LOBO, LAGO, MATO, MURO, NAVE, NOTA, PEIXE, PIPA, POTE, RODA, ROSA, SALA, SOFA, SOPA, TELA, VACA, VELA, VILA, VOTO, CABO, CAFE, CAPA, CARA, COPO, COLA, COCO, CUBO, DADO, DAMA, DUNA, FADA, FILA, FITA, FOCA, FOTO, GALO, GOLA, ILHA, LAMA, LATA, LEAO, LIMA, LUVA, MAGO, MALA, MAPA, MOTO, NETO, NOVE, OURO, PERA, PENA, PELE, PISO, PNEU, REDE, REMO, SELO, SINO, SUCO, TAPA, TATU, TETO, TIME, TOCA, TUBO, URSO, VALE, VASO, VINO, ZERO, AMOR, VIDA, BEBE, RICO, DOCE, LEITE, MOLA, BALA, CEIA, MEIA, TEIA, SEDA`),
  5: lista(`CARTA, PORTA, TERRA, CARRO, BARRO, PEDRA, PRATO, PRATA, PRAIA, FESTA, FOLHA, MILHO, FILHO, GARFO, GLOBO, GRAMA, LIVRO, LINHA, MANTA, MASSA, MANGA, METRO, NOITE, NORTE, PALCO, PALHA, PASTA, PEITO, PLACA, PONTE, PONTO, PORCO, PORTO, POSTE, PRAÇA, QUEDA, REINO, ROUPA, SALTO, SANTO, TANGO, TARDE, TESTA, TINTA, TORRE, TRIGO, TROCA, VENTO, VERDE, VINHO, ZEBRA, BANCO, BARCO, BANDA, BOLSA, BOLHA, BRAÇO, CAMPO, CANTO, CARNE, CERCA, CHAVE, CINTO, COBRA, CORDA, COSTA, DANCA, DENTE, FERRO, FONTE, FORNO, GANSO, GENTE, GORRO, LENTE, LOUSA, MUNDO, NINHO, PARDO, PINTO, SENHA, TELHA, VELHA, OVELHA`)
};
