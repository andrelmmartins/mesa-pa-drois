// Edite à vontade: cada linha é uma carta.
const CATEGORIAS = `Coisas que tem na feira
Comida de festa junina
Sabores de pizza
O que se leva para a praia
Desculpas para chegar atrasado
Coisas que fazem barulho à noite
Presentes de casamento
Nomes de cachorro
Cidades do Nordeste
Coisas dentro da geladeira
Objetos de uma sala de aula
Profissões que usam uniforme
Coisas que quebram fácil
Frutas e legumes
Bichos que voam
Bichos do mar
Coisas redondas
Coisas que grudam
Algo que se pede emprestado ao vizinho
Coisas de vó
Países para conhecer
Instrumentos musicais
Coisas que cabem no bolso
Coisas que não cabem no elevador
Partes do corpo
Marcas famosas
Cantores e bandas do Brasil
Filmes
Séries e novelas
Personagens de desenho
Esportes e brincadeiras
Sobremesas
Coisas que se compra na farmácia
Motivos para ligar para a mãe
Itens de uma mala de viagem
Coisas da cozinha
Ferramentas
Coisas do Natal
Coisas que a gente perde em casa
Coisas verdes
Coisas vermelhas
Coisas com botão
Coisas com cheiro forte
Coisas com rodas
Algo que se faz no domingo
Palavras românticas
Apelidos carinhosos
Coisas que dão medo
Coisas geladas
Coisas que ficam melhores com queijo
Recheios de tapioca
Bebidas
Coisas de um churrasco
Tipos de loja
O que se vê da janela do ônibus
Coisas de hotel
Coisas de fazenda
Coisas do céu e do espaço
Coisas de escritório
Coisas de médico
Roupas e acessórios
Móveis e eletrodomésticos
Coisas que crianças colecionam
Coisas que se faz no celular
Aplicativos e sites
Palavras de programador
Super-heróis e vilões
Nomes de mulher
Nomes de homem
Flores e plantas
Coisas que crescem
Coisas que derretem
Coisas que se penduram
Coisas de papel
Coisas de metal
Lugares para um encontro
Lugares onde se faz silêncio
Coisas que se faz escondido
Coisas caras
Coisas de graça
Defeitos de um colega de quarto
Qualidades de um amigo
Coisas que se compra e não usa
Assuntos de elevador
Coisas de um aniversário infantil
Coisas que você ensinaria a um ET
Comidas que sujam a mão
Coisas de acampamento
Animais com quatro patas
Coisas que dão sono
Coisas que dão fome
Coisas que a gente assopra
Coisas com tampa
Coisas que esquentam
Verbos que se faz sentado
Coisas de banheiro
Coisas que têm fila
Coisas da infância
Lugares do Brasil
Coisas que se conta em dúzia
Palavras em inglês`.split('\n');

const EXTREMOS = `Dá para comer com a mão|Só com talher
Presente de última hora|Presente inesquecível
Conversa de elevador|Conversa de madrugada
Ruim de perder|Bom de perder
Cheiro de infância|Cheiro de hospital
Coisa de segunda-feira|Coisa de sábado
Todo mundo sabe fazer|Ninguém sabe fazer
Cabe na mochila|Precisa de caminhão
Pequeno luxo|Luxo absurdo
Roupa de ficar em casa|Roupa de casamento
Mico leve|Mico eterno
Silencioso|Barulhento
Comida de dia de chuva|Comida de dia de sol
Preguiça boa|Esforço enorme
Vilão que assusta|Vilão que diverte
Filme para dormir|Filme para gritar
Envelhece mal|Envelhece bem
Barato que sai caro|Caro que vale a pena
Dá para fingir|Impossível fingir
Programa a dois|Programa para multidão
Inútil no apocalipse|Essencial no apocalipse
Dura um segundo|Dura para sempre
Macio|Áspero
Sem graça|Hilário
Perdoável|Imperdoável
Superestimado|Injustiçado
Assunto proibido no almoço|Assunto perfeito no almoço
Animal de colo|Animal de longe
Trabalho de sonho|Trabalho de pesadelo
Precisa de manual|Já nasce sabendo
Coisa de criança|Coisa de idoso
Ninguém percebe|Todo mundo nota
Fácil de limpar|Impossível de limpar
Tempero leve|Tempero que derruba
Viagem de fim de semana|Viagem da vida
Mentira inocente|Mentira grave
Música para lavar louça|Música para chorar
Talento inútil|Talento valioso
Medo bobo|Medo justo
Bonito de perto|Bonito de longe
Dá para viver sem|Não dá para viver sem
Hábito saudável|Vício disfarçado
Lugar vazio|Lugar lotado
Feito em casa é melhor|Comprado é melhor
Tranquilo|Radical
Notícia boa|Notícia ruim
Doce de menos|Doce demais
Discreto|Espalhafatoso
Coisa que se empresta|Coisa que não se empresta
Antiguidade|Coisa do futuro
Regra que todos seguem|Regra que ninguém segue
Combina com café|Não combina com café
Romântico|Nada romântico
Nome de bicho|Nome de gente
Fácil de explicar|Difícil de explicar
Só no Brasil|No mundo inteiro
Aprende em um dia|Leva a vida toda
Ótimo com frio|Ótimo com calor
Herói de verdade|Herói de mentira
Vale acordar cedo|Não vale sair da cama`.split('\n').map(l => l.split('|'));
