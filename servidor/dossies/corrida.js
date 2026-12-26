import { doc, foto, audio, chat, app } from './forma.js';
export default {
  id: 'corrida', titulo: 'A Última Corrida', nivel: 3, min: [60, 80],
  resumo: 'Um motorista de aplicativo morre no mirante, na madrugada do Dia dos Pais. A polícia fala em assalto. O celular dele fala em outra coisa.',
  abertura: 'Domingo, 9 de agosto, Dia dos Pais. Às 5h20, um corredor encontra um carro prata com a porta aberta e o farol aceso no Mirante do Farol, em Barra do Sal. Ao lado, no chão, está Edmilson Barros, 44 anos, motorista do aplicativo VaiJá. A carteira sumiu. O delegado quer fechar o caso como assalto até o fim do dia. A família não acredita. Vocês têm o que estava no carro e o celular dele, que ninguém conseguiu abrir.',
  som: ['corrida-viatura', 'Rádio da viatura, 5h31', 'Central, aqui é a viatura doze. Confirma um corpo no Mirante do Farol. Homem, uns quarenta e poucos anos. O farol do carro ainda tá aceso... Tem um cartão de Dia dos Pais no banco da frente, Central. Manda a perícia.'],
  recado: 'Bom dia, detetives. O delegado quer carimbar assalto e ir almoçar. Eu não gosto de carimbo fácil. Achem quem fez, como fez e por quê. Quando tiverem a história, escrevam aqui com as provas. Se travar, escrevam Ajuda.',
  pessoas: [['Rosane Barros', 41, 'Esposa. Técnica de enfermagem, estava de plantão.', 0], ['Juarez Pontes', 49, 'Dono da Pontes Auto. Amigo de 20 anos da família.', 3], ['Wellington Barros', 35, 'Irmão mais novo. Joga e perde. Brigou com Edmilson.', 1], ['Norma Lisboa', 52, 'Despachante. Cuida de documento de carro.', 2], ['Cláudio Sena', 38, 'Motorista do mesmo ponto. Já ameaçou Edmilson.', 5], ['Abílio Torres', 60, 'Empresta dinheiro a juros. Edmilson devia a ele.', 3]],
  envelopes: [
    { id: 'e1', tit: 'Envelope 1', sub: 'O carro e as primeiras conversas', itens: [
      doc('Boletim de ocorrência', 'oficio', `
        # Polícia Civil de Barra do Sal
        Boletim 4471, domingo, 9 de agosto, 6h05
        | Vítima | Edmilson Barros, 44 anos |
        | Profissão | Motorista de aplicativo |
        | Local | Mirante do Farol, sem câmeras |
        | Encontrado por | Corredor, às 5h20 |
        Corpo ao lado da porta do motorista. Chave na ignição, farol aceso.
        Carteira não localizada. O celular estava caído embaixo do banco, com a tela quebrada, mas funcionando.
        Primeira hipótese: assalto seguido de morte.
        ^ Em aberto`),
      doc('Exame do corpo', 'oficio', `
        # Instituto de Perícia
        | Hora da morte | Entre 2h e 2h40 |
        | Causa | Uma única pancada atrás da cabeça |
        | Bebida ou droga | Negativo |
        Não há sinais de luta. As mãos estão limpas. A vítima estava de pé, fora do carro, e de costas para quem bateu.
        A ferida tem borda reta, em ângulos, como a ponta de uma peça sextavada de uns 2 centímetros.
        Havia graxa escura com grafite dentro do ferimento. Não é graxa de cozinha nem de bicicleta.
        > Dra. Selma Couto, perita`),
      foto('Objetos do carro', 'corrida-objetos', 'O que estava no banco e no porta-luvas: carregador, bala de gengibre, documento do carro, terço, um ímã de oficina e o cartão que a filha fez. No banco de trás não havia nada, nem marca de alguém sentado.'),
      doc('Cartão da filha', 'manuscrito', `
        ~ Pai, feliz dia!!!
        ~ Você sempre conta que eu nasci num 19 de julho de chuva e que foi o dia mais feliz da sua vida.
        ~ Pra mim o dia mais feliz é todo domingo, quando você não trabalha.
        ~ Não trabalha amanhã tá?
        ~ Um beijo do tamanho do mar, Júlia
        ~ (o tio Juarez ajudou a escolher seu presente, ele disse que padrinho serve pra isso)`),
      doc('Ímã de geladeira', 'recibo', `
        # Pontes Auto
        Mecânica, lataria e compra e venda de seminovos
        Rua do Cais, 200, Barra do Sal
        ---
        Oficina: 3331-2000
        Guincho 24 horas: 98840-7742
        ---
        "Com Juarez você chega!"`),
      doc('Depoimento de Rosane', 'depoimento', `
        # Rosane Barros, esposa
        "Eu estava no hospital desde as sete da noite. Falei com ele por mensagem umas dez horas. Ele disse que só ia fazer mais umas corridas para pagar o presente da Júlia, a bicicleta.
        Ele andava estranho fazia umas três semanas. Olhava o carro, abria o capô, tirava foto. Perguntei o que era. Ele disse: "Se eu te contar, você não dorme".
        Assalto? Edmilson dava a carteira na hora. Ele sempre falou que carteira se compra outra."`),
      doc('Depoimento de Wellington', 'depoimento', `
        # Wellington Barros, irmão
        "A gente brigou, foi. Na quarta. Eu pedi dinheiro e ele me chamou de irresponsável, na frente de todo mundo. Falei que ele ia se arrepender. Todo irmão fala isso.
        Onde eu estava de madrugada? Prefiro não dizer. Não tem nada a ver com meu irmão. Tenho vergonha, só isso."`),
      doc('Depoimento de Cláudio', 'depoimento', `
        # Cláudio Sena, motorista
        "Ele furou a minha fila no aeroporto duas vezes. Eu escrevi um monte de besteira no grupo, escrevi mesmo. Mas eu estava rodando. É só olhar no aplicativo.
        Vou contar uma coisa que achei esquisita. Umas duas semanas atrás, ele foi de carro em carro no ponto, perguntando para os colegas onde cada um tinha comprado o seu. E anotando."`),
      doc('Bilhete no para-brisa', 'manuscrito', `
        ~ Edmilson
        ~ Dia 7 é o último dia. São 6 mil.
        ~ Depois do dia 7 eu não mando bilhete. Mando gente.
        ~ A. T.`),
      doc('Coisas achadas no mirante', 'oficio', `
        # Busca no local, 9 de agosto, 11h
        | 11h10 | Carteira da vítima no mato, a 30 metros do carro |
        | Conteúdo | R$ 340, cartões e documentos. Nada faltando |
        | 11h40 | Marcas de pneu duplo na terra, de veículo pesado |
        Observação: quem assalta leva o dinheiro. Quem quer parecer assaltante só leva a carteira.`)
    ] },
    { id: 'e2', tit: 'Envelope 2', sub: 'O que a polícia foi buscar depois', trava: { perg: 'O problema começou no próprio carro de Edmilson. O que ele descobriu sobre o carro? Respondam em uma palavra: o carro é...', resp: ['clonado', 'clone', 'duble', 'roubado', 'clonada', 'adulterado', 'furtado'], dica: 'Olhem as fotos do celular: a multa, a corrida do mesmo dia e os dois números que deveriam ser iguais.' }, itens: [
      doc('Resposta do VaiJá', 'oficio', `
        # VaiJá Mobilidade, resposta ao ofício
        | Corrida | 88-20417 |
        | Pedida em | 9 de agosto, 1h40 |
        | Embarque | Rua do Cais, 200 |
        | Destino | Mirante do Farol |
        | Passageira | Carla M. |
        | Fim | 2h11, no destino |
        A conta "Carla M." foi criada em 8 de agosto, às 22h10. Não tem foto, cartão nem outra corrida. O pagamento era em dinheiro.
        Telefone usado no cadastro: 9 8840-7742.
        O número não pertence a nenhuma Carla. Está no nome de uma empresa, e o juiz ainda não liberou qual.`),
      foto('Oficina de Juarez', 'corrida-oficina', 'Foto feita pela polícia em 10 de agosto. Cada ferramenta tem o contorno pintado na parede, para saber quando falta alguma. O guincho amarelo está no pátio.'),
      foto('Avenida da Praia, 2h27', 'corrida-guincho', 'A câmera de um quiosque pegou um guincho amarelo descendo do mirante. Só um lado da luz do teto funciona. A placa está coberta de barro.'),
      foto('Cartaz do Forró do Cais', 'corrida-cartaz', 'Estava colado no poste em frente ao salão. Mostra a programação de agosto.'),
      doc('Depoimento de Juarez', 'depoimento', `
        # Juarez Pontes, amigo da família
        "Edmilson era meu irmão de vida. Sou padrinho da menina. Estou destruído.
        No sábado, eu estava no Forró do Cais, dançando até umas três e meia. Mandei até foto para ele, está no celular dele, pode olhar. Fui com uns amigos, mas não lembro o nome de todos, porque bebi um bocado.
        O guincho? Fica no pátio, com a chave no painel. Qualquer um pega.
        Foi assalto, doutor. Esse mirante é perigoso. Eu sempre avisei."`),
      doc('Extrato de Norma Lisboa', 'extrato', `
        # Banco Maré, conta de Norma Lisboa
        | 14 mar | Pontes Auto, "serviço" | + 1.500,00 |
        | 02 abr | Pontes Auto, "serviço" | + 1.500,00 |
        | 27 abr | Pontes Auto, "serviço" | + 1.500,00 |
        | 19 mai | Pontes Auto, "serviço" | + 1.500,00 |
        | 11 jun | Pontes Auto, "serviço" | + 1.500,00 |
        | 10 ago | Pontes Auto, "adiantamento viagem" | + 8.000,00 |`),
      doc('Caderno de Norma', 'manuscrito', `
        ~ J. P., prata, igual ao de Pedra Alta: QFS-3B18, doc pronto 14/3
        ~ J. P., branco, igual ao de Serrinha: RLT-7C02, doc pronto 2/4
        ~ J. P., preto, igual ao de Monte Belo: QWA-1D55, doc pronto 27/4
        ~ J. P., prata, igual ao de Pedra Alta 2: RMB-4F90, doc pronto 19/5
        ~ J. P., vermelho: PEX-6A21, doc pronto 11/6
        ~ não atender o E. B. !!! ele já sabe`),
      doc('Prédio de Norma', 'oficio', `
        # Registro da portaria, Edifício Marlim
        | 8 ago, 21h52 | Norma Lisboa entra |
        | 9 ago, 8h14 | Norma Lisboa sai |
        A garagem e a escada têm câmera. Ela não saiu nesse intervalo.`),
      doc('Operação Cartela Cheia', 'oficio', `
        # Bingo clandestino fechado em 8 de agosto
        A equipe entrou às 23h50. As 41 pessoas ficaram retidas até 4h15, para identificação.
        | 17 | Marinês Coelho |
        | 18 | Wellington Barros |
        | 19 | Severino Pacheco |
        O detido número 18 pediu várias vezes que não avisassem o irmão.`),
      doc('Hospital Santa Rita', 'oficio', `
        # Informações pedidas pela polícia
        Rosane Barros: ponto registrado às 18h58 e às 7h03. Assinou a medicação do leito 12 às 2h15.
        Abílio Torres: internado desde 7 de agosto, às 16h, com a perna quebrada em dois lugares. Caiu da escada. Não se levanta sem ajuda.`),
      doc('Corridas de Cláudio', 'tela', `
        # VaiJá, histórico de Cláudio Sena
        | 1h12 | Rodoviária para Vila Nova | 23 min |
        | 1h50 | Aeroporto para Centro | 38 min |
        | 2h41 | Centro para Praia do Meio | 14 min |
        Carro acompanhado por satélite em todas elas.`)
    ] }
  ],
  aparelhos: [{ id: 'cel', nome: 'Celular de Edmilson', envelope: 'e1', fundo: 'mar', hora: '05:20', data: 'domingo, 9 de agosto',
    trava: { perg: 'Senha de 4 números', num: 4, resp: ['1907'], dica: 'Ele usava o dia mais feliz da vida dele. Alguém escreveu sobre isso.' },
    apps: [
      app('Papo', 'conversas',
        chat('Juarez Compadre', `
          * 14 de março
          Juarez 10:12 Compadre, achei teu carro. Sedã prata, de leilão, 38 mil. Pra tu eu faço 36
          E 10:15 Tem documento?
          Juarez 10:16 Tudo com a Norma, zero problema. Confia em mim
          * 21 de julho
          E 19:40 Juarez, chegou uma multa de um lugar que eu nunca pisei
          Juarez 19:58 Erro de radar, acontece demais. Deixa que a Norma recorre
          E 20:01 No mesmo dia eu tava rodando aqui
          Juarez 20:20 Esquece isso homem
          * 30 de julho
          E 08:15 Preciso falar contigo sobre o chassi
          Juarez 12:40 Tô viajando. Semana que vem
          * 6 de agosto
          E 21:33 @corrida-ultimato|Juarez, tu és padrinho da minha filha. Eu comi na tua mesa vinte anos. Tu me vendeu um carro roubado, homem! E não foi só eu, foram cinco pais de família. Eu te dou até segunda-feira. Devolve o dinheiro de todo mundo. Se não devolver, eu vou na delegacia com tudo que eu tenho.
          Juarez 23:05 Compadre, calma. Segunda a gente resolve. Tu contou pra alguém?
          E 23:07 Ainda não
          * 8 de agosto
          Juarez 23:14 #corrida-forro|Olha onde eu tô! Forró do Cais, a noite toda. Aparece aí!
          E 23:20 Tô rodando. Segunda a gente conversa
          Juarez 23:21 Segunda, sem falta`),
        chat('Rosane ❤', `
          * 8 de agosto
          Rosane 21:50 Jantou?
          E 22:02 Comi um pastel. Só mais umas corridas e eu vou
          Rosane 22:03 Tu tá diferente faz dias. Fala comigo
          E 22:09 Segunda eu te conto tudo. É coisa séria, mas não é comigo não, eu não fiz nada errado
          Rosane 22:10 Me assustou agora
          E 22:11 Fica tranquila. A bicicleta tá escondida na casa da vizinha
          * 9 de agosto
          Rosane 04:48 Cadê tu
          Rosane 05:02 Edmilson??`),
        chat('Wellington', `
          * 5 de agosto
          Wellington 16:20 Preciso de 800 pra hoje
          E 16:31 Não tenho. E se tivesse não dava. Tu vai perder tudo de novo
          Wellington 16:32 Tu vai se arrepender de falar assim comigo
          * 7 de agosto
          E 09:10 Desculpa por quarta. Domingo almoça aqui, a mãe quer
          Wellington 11:45 Tá. Vou`),
        chat('Abílio T.', `
          * 3 de agosto
          Abílio 18:22 @corrida-agiota|Edmilson, meu filho... eu sou um homem velho, eu não gosto de confusão. São seis mil. Dia sete. Eu sei onde tu mora, eu sei onde a menina estuda. Não me faça levantar da cadeira.
          E 18:40 Dia 7 o senhor recebe
          * 7 de agosto
          E 10:02 Enviei. Seis mil. Acabou, seu Abílio
          Abílio 10:15 Recebido. Homem de palavra`),
        chat('Motoristas do Cais', `
          * 23 de julho
          E 13:05 Pessoal, quem comprou carro com o Juarez me chama no privado
          Dedé 13:09 Eu, o branco. Por quê?
          Nivaldo 13:12 Eu comprei o preto em abril
          Cláudio 13:30 Vai furar fila e agora quer fazer pesquisa kkk
          * 1 de agosto
          Cláudio 22:10 EDMILSON FUROU DE NOVO. Um dia alguém te ensina com um pau na cabeça
          E 22:12 Cláudio, a fila é do aplicativo
          Dedé 22:15 Calma gente
          * 2 de agosto
          Dedé 09:30 Galera, quem foi no Xote Bom ontem? Que show!`),
        chat('Norma Despachante', `
          * 27 de julho
          E 09:00 Dona Norma, o documento do meu carro saiu com a senhora. Queria ver a pasta
          Norma 09:45 Bom dia. Arquivo antigo, difícil de achar
          E 09:47 É de março
          * 29 de julho
          E 08:30 Dona Norma?
          E 14:12 A senhora me bloqueou?`)),
      app('Fotos', 'fotos',
        foto('A multa', 'corrida-multa', 'Recebida em 20 de julho.', '20 jul, 18:52'),
        foto('Chassi do vidro', 'corrida-chassi1', 'Gravação no vidro da porta.', '28 jul, 07:10'),
        foto('Chassi do motor', 'corrida-chassi2', 'Plaquinha embaixo do capô.', '28 jul, 07:14'),
        foto('Folha na mesa do Juarez', 'corrida-folha', 'Tirada escondido, pela porta do escritório.', '4 ago, 11:38')),
      app('VaiJá', 'corridas',
        doc('Corridas de 8 e 9 de agosto', 'tela', `
          # Suas corridas
          | 21h15 | Shopping para Vila Nova | R$ 18,40 |
          | 22h20 | Vila Nova para Orla | R$ 14,10 |
          | 23h35 | Orla para Rodoviária | R$ 21,00 |
          | 0h48 | Rodoviária para Rua do Cais, 180 | R$ 16,70 |
          | 1h40 | Rua do Cais, 200 para Mirante do Farol | em andamento |
          Mensagem da passageira Carla M.: "Moço, meu irmão vai no meu lugar encontrar o senhor lá em cima. O pagamento está com ele. Pode ir com o carro vazio."`),
        doc('Corridas de 11 de julho', 'tela', `
          # Suas corridas
          | 13h30 | Centro para Praia do Meio | R$ 17,90 |
          | 14h05 | Praia do Meio para Aeroporto | R$ 32,60 |
          | 14h58 | Aeroporto para Orla | R$ 29,00 |
          Neste dia, o carro não saiu de Barra do Sal.`),
        audio('Gravação de segurança, 2h09', 'corrida-gravacao', 'Áudio automático do aplicativo', 'Oxente... compadre? Cadê a moça? Pensei que tu tava no forró... Baixa isso aí, homem. Bora conversar.', 'O aplicativo grava o som da corrida. O arquivo termina aos 21 segundos.')),
      app('Notas', 'notas',
        doc('Os carros', 'nota', `
          # Os carros
          - Dedé: branco, RLT-7C02
          - Nivaldo: preto, QWA-1D55
          - Seu Ivo: prata, RMB-4F90
          - Moça da farmácia: vermelho, PEX-6A21
          - Eu: prata, QFS-3B18
          Todos comprados no mesmo lugar. Todos com a mesma despachante.
          O verdadeiro QFS-3B18 é de um professor de Pedra Alta. Liguei para ele. O carro dele está na garagem dele!!!
          Então o meu é o quê?`),
        doc('Lista de domingo', 'nota', `
          # Domingo
          - buscar a bicicleta na vizinha
          - carvão
          - ligar para a mãe
          - não atender passageiro`)),
      app('Ligações', 'ligacoes',
        doc('Chamadas recentes', 'tela', `
          # Recentes
          | 9 ago, 1h52 | Número 98840-7742 | recebida, 40 s |
          | 8 ago, 20h31 | Juarez Compadre | recebida, 6 min |
          | 7 ago, 9h58 | Abílio T. | feita, 1 min |
          | 28 jul, 7h31 | Professor Otoniel, Pedra Alta | feita, 14 min |
          | 27 jul, 9h50 | Norma Despachante | não atendida |`)),
      app('Banco Maré', 'banco',
        doc('Extrato', 'extrato', `
          # Edmilson Barros
          | 14 mar | Pontes Auto, carro | - 36.000,00 |
          | 03 ago | Venda da moto | + 6.500,00 |
          | 07 ago | Abílio Torres | - 6.000,00 |
          | 08 ago | Bicicletaria Roda Viva | - 480,00 |
          | Saldo | | 212,35 |`))
    ] }],
  pontos: [
    { perg: 'Quem matou Edmilson?', quem: 'juarez|pontes|compadre|dono da oficina|padrinho', outros: ['rosane', 'wellington', 'claudio', 'abilio'], certo: 'Juarez Pontes, dono da oficina e padrinho da filha.', dicas: ['Ouçam a gravação de segurança. Como Edmilson chama a pessoa que aparece?', 'Quem é padrinho da filha de alguém vira o quê dessa pessoa?'] },
    { perg: 'Como Edmilson foi levado até o mirante?', chave: ['corrida|chamad|passageir|aplicativo|vaija|carla', 'fals|fake|inexist|nao exist|inventad|conta nova|armad|embosc|guincho|7742|fingi|se pass|atrai|isca'], certo: 'Uma corrida pedida por uma passageira que não existe, a Carla M., com o telefone do guincho da oficina.', dicas: ['A última corrida foi pedida por uma tal de Carla M. O que dá para saber sobre ela?', 'Comparem o telefone do cadastro da Carla com os papéis que estavam no carro.'] },
    { perg: 'Qual foi a arma?', chave: ['chave de roda|chave de porca|chave sextavada|chave da roda|chave em cruz'], certo: 'Uma chave de roda, que falta no painel da oficina.', dicas: ['A ferida tem o formato de uma peça sextavada e graxa de mecânica.', 'Olhem o painel de ferramentas da oficina. Um contorno está vazio.'] },
    { perg: 'O que Edmilson tinha descoberto?', chave: ['clon|duble|roubad|furtad|adulter|placa.{0,30}(igual|copiad|fals)', 'carro|veicul|oficina|esquema|vend'], certo: 'Juarez vendia carros roubados com placa e documento copiados de carros iguais. O de Edmilson era um deles.', dicas: ['Ele levou uma multa numa cidade onde nunca esteve. Na mesma hora, onde ele estava?', 'Dois carros não podem ter a mesma placa. Um deles é uma cópia.'] },
    { perg: 'Por que o álibi do assassino não vale?', chave: ['foto|forro|imagem|cartaz|banda|show', 'antig|sabado anterior|outro (dia|sabado)|semana (anterior|passada|antes)|1 ?o? de agosto|primeiro de agosto|dia 1\\b|dia primeiro|velha|xote|nao (e|era|foi) (do|daquele|de) (dia|sabado|dia 8)|banda errada|outra banda|banda (diferente|era outra)'], certo: 'A foto no forró é do sábado anterior, 1º de agosto. A banda no fundo não tocou no dia 8.', dicas: ['Comparem a foto que Juarez mandou com o cartaz do Forró do Cais.', 'Que banda aparece atrás dele? E em que dia ela tocou?'] },
    { perg: 'Quem ajudava no esquema, e fazendo o quê?', chave: ['norma|despachante', 'document|papel|papeis|registr|legaliz|falsific'], certo: 'Norma Lisboa, a despachante, que fazia os documentos falsos por R$ 1.500 cada.', dicas: ['Carro roubado precisa de documento para ser vendido. Quem cuidava disso?', 'Vejam o extrato e o caderno que estão no Envelope 2.'] }
  ],
  final: { img: 'corrida-jornal', som: ['corrida-final', 'Central, segunda-feira, 19h10', 'Detetives, pegamos o homem. Juarez tava com a mala no guincho, na saída da cidade. A chave de roda apareceu no fundo do poço da oficina. Quando eu pus a gravação pra tocar, e ele ouviu o Edmilson chamando ele de compadre... ele sentou no chão e chorou. A menina ganhou a bicicleta. Bom trabalho.'],
    txt: 'Juarez Pontes comprava carros roubados, copiava a placa de carros iguais de outras cidades e vendia tudo com documento feito por Norma. Edmilson descobriu por causa de uma multa e deu ao compadre um prazo para devolver o dinheiro das cinco famílias.\nNo sábado, Juarez mandou uma foto antiga do forró para ter um álibi. Às 22h10, criou a conta de Carla M. com o número do guincho. Subiu na frente, esperou no mirante e acertou Edmilson pelas costas com a chave de roda. Jogou a carteira no mato para parecer assalto e desceu a avenida às 2h27, com um lado da luz do guincho queimado.\nNorma foi presa no aeroporto, com os 8 mil do "adiantamento viagem". Os cinco motoristas vão receber o dinheiro de volta com a venda da oficina.' }
};
