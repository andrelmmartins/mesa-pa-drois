// Casos originais do Caso da Vez.
// Cada prova: área, ato em que aparece, título e conteúdo (img, texto, audio ou chat).
// Suspeito: nome, idade, descrição e tipo de cabelo do retrato.
// No chat, o quarto item de uma mensagem é o arquivo de áudio, e o texto vira a transcrição.
export const AREAS = {
  policia: 'Polícia', pericia: 'Perícia', celular: 'Celular', imprensa: 'Imprensa',
  financas: 'Finanças', cameras: 'Câmeras', testemunhas: 'Testemunhas', arquivo: 'Arquivo'
};
export const CARGOS = {
  policia: 'Policial', pericia: 'Perita-chefe', celular: 'Analista de celular', imprensa: 'Jornalista',
  financas: 'Auditora', cameras: 'Operador de câmeras', testemunhas: 'Entrevistadora', arquivo: 'Arquivista'
};
const img = (area, ato, tit, arq, txt) => ({ area, ato, tit, tipo: 'img', img: arq, txt });
const texto = (area, ato, tit, txt) => ({ area, ato, tit, tipo: 'texto', txt });
const audio = (area, ato, tit, arq, quem, fala, txt) => ({ area, ato, tit, tipo: 'audio', audio: arq, quem, fala, txt });
const chat = (area, ato, tit, contato, msgs) => ({ area, ato, tit, tipo: 'chat', contato, msgs });

export const CASOS = [
  {
    id: 'brinde', titulo: 'O Brinde das Dez', nivel: 'Fácil', atos: 2,
    resumo: 'O dono de um hotel morre no escritório enquanto a festa de aniversário acontece no andar de baixo.',
    abertura: 'Sábado, 14 de março. O Hotel Miramar da Serra completa 40 anos com uma festa para 120 convidados. Às 22h12, uma camareira encontra o dono, Otávio Rebouças, sem vida à mesa do escritório. Há dois copos diante dele. Lá embaixo, a música não parou.',
    som: ['brinde-emergencia', 'Ligação para a emergência, 22h14', 'Alô? É do Hotel Miramar da Serra! Pelo amor de Deus, manda alguém... É o seu Otávio. Ele tá sentado na mesa, eu chamei, ele não responde. Ele tá gelado, moça. Tem dois copos aqui... e a festa tá rolando lá embaixo, ninguém sabe de nada!'],
    suspeitos: [
      ['Helena Rebouças', 55, 'Esposa. Organizou a festa e fez o brinde oficial.', 0],
      ['Caio Rebouças', 29, 'Filho. Trabalhou um mês no hotel e saiu brigado.', 1],
      ['Lívia Prado', 38, 'Gerente do hotel. Braço direito de Otávio.', 2],
      ['Nestor Falcão', 63, 'Médico e sócio minoritário do hotel.', 3],
      ['Bruna Sales', 33, 'Cantora contratada para a noite.', 4],
      ['Josué Lima', 47, 'Jardineiro. Cuida do depósito de produtos do jardim.', 5]
    ],
    como: ['Remédio do coração trocado', 'Veneno do jardim posto no copo', 'Empurrão na escada do escritório', 'Fumaça da lareira entupida'],
    porque: ['Receber a herança', 'Ciúme de um caso antigo', 'Esconder um desvio de dinheiro', 'Dívida de jogo'],
    solucao: { quem: 2, como: 1, porque: 2 },
    final: 'Lívia Prado criou uma empresa de fachada, a Serra Alta Eventos, e cobrou do hotel a mesma nota várias vezes. Otávio descobriu e marcou uma conversa às 21h55, antes de contar tudo aos convidados. À tarde, ela pegou no quadro da recepção a chave do depósito do jardim. À noite, desligou a câmera com a senha da gerência, subiu com dois copos e só bebeu do dela. O batom Vinho 07 e a cicatriz no polegar ficaram no vidro. Todos os outros estavam à vista de alguém entre 21h50 e 22h10.',
    provas: [
      texto('policia', 1, 'Boletim de ocorrência', 'Vítima: Otávio Rebouças, 61 anos.\nEncontrado morto às 22h12 pela camareira, sentado à mesa do escritório, no 2º andar.\nCausa provável: envenenamento. Lábios azulados e espuma no canto da boca.\nVisto com vida pela última vez às 21h45, subindo a escada sozinho.\nHora estimada da morte: entre 21h50 e 22h10.\nPorta fechada, mas sem trancar. Nada foi levado. Sem sinais de luta.\nHavia dois copos na mesa. Alguém bebeu com ele.'),
      texto('policia', 2, 'O quadro de chaves', 'O produto encontrado no copo é o mesmo guardado no depósito do jardim. Falta um frasco.\nA fechadura do depósito não foi forçada. A chave fica no quadro atrás do balcão da recepção, e só funcionários da recepção e da gerência passam por ali.\nO caderno mostra a chave retirada às 15h20, sem assinatura, e devolvida às 15h50.'),
      img('pericia', 1, 'Os dois copos', 'brinde-copos', 'Copo A, da vítima: vazio, com resíduo de um produto tóxico de jardinagem.\nCopo B, do visitante: quase cheio e sem veneno. Tem uma marca de batom escuro na borda e uma digital parcial.'),
      img('pericia', 2, 'Laudo do copo B', 'brinde-laudo', 'O batom do copo é do tom Vinho 07. As bolsas de Helena e de Bruna só tinham o tom Carmim 12.\nA digital é de um polegar direito cortado por uma cicatriz na diagonal. Não é da vítima.'),
      chat('celular', 1, 'Conversa com Caio', 'Caio (filho)', [['Caio', 'Pai, preciso daquele dinheiro até segunda', '18:02'], ['Eu', 'Já paguei suas contas duas vezes este ano', '18:10'], ['Caio', 'Então não me chama pra festa nenhuma', '18:11'], ['Eu', 'Venha. Hoje eu resolvo muita coisa. A sua também', '18:15'], ['Caio', 'Pai, eu cansei, viu? Eu sei muito bem o que o senhor acha de mim. Vou falar com o doutor Nestor lá na garagem, que ele pelo menos me escuta. E cuidado com quem o senhor confia aí dentro. O problema desse hotel nunca fui eu.', '21:44', 'brinde-caio']]),
      chat('celular', 2, 'Conversa com o advogado', 'Dr. Amaro (advogado)', [['Eu', 'Achei as notas repetidas. É gente minha, trabalha comigo há dez anos', '17:20'], ['Dr. Amaro', 'Chame a polícia antes de falar com qualquer pessoa', '17:24'], ['Eu', 'Dez anos merecem uma conversa. Marquei às 21h55 no escritório', '17:31'], ['Eu', 'Às 22h15 eu desço e conto para todo mundo', '17:32'], ['Dr. Amaro', 'Não vá sozinho, Otávio', '17:33']]),
      audio('celular', 2, 'Caixa postal, 19h10', 'brinde-contador', 'Meireles, contador', 'Otávio, é o Meireles, da contabilidade. Conferi tudo de novo. A nota cento e treze foi paga três vezes. E quem autorizou usou a senha da gerência. Liguei para essa tal de Serra Alta Eventos... caiu na caixa postal de uma mulher. Não fale com ninguém antes de falar comigo.', 'O recado nunca foi ouvido.'),
      img('imprensa', 1, 'Programa da festa', 'brinde-jornal', 'O jornal da serra publicou a programação. Bruna Sales cantou sem intervalo das 21h40 às 22h20, com transmissão no telão do salão.'),
      img('imprensa', 2, 'Foto da coluna social', 'brinde-foto', 'Helena Rebouças faz o brinde no salão principal. O relógio atrás dela marca 22h em ponto. O vídeo do brinde começou às 21h48 e ela não sai do quadro até 22h09.'),
      img('financas', 1, 'Nota amassada no lixo', 'brinde-nota', 'Estava na lixeira do escritório. A nota 0113 da Serra Alta Eventos foi paga três vezes, sempre com o mesmo número e o mesmo valor. Total: R$ 144 mil.'),
      texto('financas', 2, 'Quem é a Serra Alta Eventos', 'Empresa aberta há 14 meses. Nunca organizou um evento.\nEndereço: Rua das Hortênsias, 40, uma casa.\nSócia única: L. P. Moura.\nTodo o dinheiro recebido do hotel saiu da conta em até dois dias.'),
      img('cameras', 1, 'Corredor, 21h51', 'brinde-camera', 'Último quadro antes de a câmera do 2º andar apagar. Alguém de saia caminha para o escritório com dois copos em uma bandeja. O rosto não aparece.'),
      texto('cameras', 2, 'Registro do sistema', '21h52: câmera do corredor desligada pelo painel, com a senha GERÊNCIA.\n22h06: câmera religada com a mesma senha.\nConhecem essa senha: Otávio Rebouças, Lívia Prado e Caio Rebouças, que a recebeu quando trabalhou no hotel.'),
      texto('testemunhas', 1, 'O garçom Raimundo', '"Levei gelo para a garagem às 21h50. O dr. Nestor e o Caio estavam lá discutindo sobre dinheiro. Fiquei arrumando as caixas ali do lado, com vergonha de passar. Só às 22h05 os dois se abraçaram e voltaram juntos para o salão. Não saíram da minha vista."'),
      texto('testemunhas', 2, 'A cozinheira Socorro', '"O Josué jantou comigo na cozinha das nove e meia até a gritaria começar. Repetiu a sobremesa duas vezes.\nE digo mais: lá pelas três e meia da tarde vi uma mulher de crachá e sapato baixo saindo do lado do jardim com uma sacolinha. Pensei que fosse buscar flor para a mesa."'),
      texto('arquivo', 1, 'Tempo de casa', 'Josué Lima: jardineiro, 22 anos de hotel.\nLívia Prado: gerente, 10 anos de hotel.\nNestor Falcão: sócio há 15 anos, não é funcionário.\nCaio Rebouças: estagiou em janeiro, por 30 dias.\nBruna Sales: contratada só para esta noite.'),
      img('arquivo', 2, 'Ficha de acidente de trabalho', 'brinde-ficha', 'Ficha de 2019. Funcionária: Lívia Prado Moura. Corte no polegar direito com vidro, cinco pontos, cicatriz permanente na diagonal.')
    ]
  },
  {
    id: 'sanfona', titulo: 'A Sanfona de Prata', nivel: 'Médio', atos: 2,
    resumo: 'Na véspera de São João, o vigia do museu amanhece morto e a sanfona mais famosa da cidade desaparece.',
    abertura: 'Madrugada de 23 de junho. A sanfona de prata do mestre Zé Baraúna, feita em 1948, ia sair do museu pela primeira vez para abrir o São João. Às 6h10, o vigia do dia chega para trabalhar e encontra o colega da noite, Seu Damião, morto na guarita. A vitrine está quebrada e a sanfona sumiu. O último sinal de vida de Damião é um áudio, mandado à 1h04.',
    som: ['sanfona-vigia', 'Último áudio de Seu Damião, 1h04', 'Ô Wesley... tu deixou café pra mim na guarita, foi? Tinha até um bilhetinho... Rapaz, tá me dando um sono esquisito... as vista tudo embaçada. Se eu não atender, tu liga pra cá, visse? Liga pra cá...'],
    suspeitos: [
      ['Tonho Candeeiro', 58, 'Sanfoneiro famoso. Sempre disse que a sanfona devia ser dele.', 5],
      ['Marilda Queiroga', 51, 'Diretora do museu, que está afundado em dívidas.', 2],
      ['Wesley Nunes', 34, 'Vigia do dia. Achou o corpo e devia dinheiro ao morto.', 1],
      ['Dalva Firmino', 45, 'Restauradora. Cuidou da sanfona nos últimos meses.', 0],
      ['Anselmo Bellini', 66, 'Colecionador italiano. Dizem que tem negócios sujos.', 3],
      ['Ritinha Baraúna', 27, 'Neta do mestre. Acha que a sanfona é da família.', 4]
    ],
    como: ['Arrombou o museu, dopou o vigia e levou a peça', 'Comprou o vigia para abrir a porta e depois o calou', 'Trocou a peça antes, dopou o vigia e encenou o roubo', 'Escondeu a peça numa visita e voltou para matar o vigia'],
    porque: ['Receber o seguro', 'Vender a original para um colecionador', 'Rivalidade entre sanfoneiros', 'Devolver a peça à família'],
    solucao: { quem: 3, como: 2, porque: 1 },
    final: 'Dalva Firmino passou 47 dias com a sanfona na oficina e fez uma réplica com resina e botões de molde. Em 10 de junho, saiu do museu com a original dentro de uma caixa que dizia levar um suporte. Só que o museu resolveu usar a peça no show, e qualquer sanfoneiro notaria a diferença no primeiro acorde. Ela precisava sumir com a cópia. Deixou na guarita um café cheio de calmante, com um bilhete simpático. Queria que Damião dormisse, mas ele tomava remédio para o coração, e a dose o matou. Dalva passou pelo corpo duas vezes naquela noite e não chamou ninguém. Abriu a vitrine com a chave do restauro e quebrou o vidro depois, por dentro. O botão de resina no chão, a altura na régua da porta e o 7 cortado do bilhete contaram o resto. A original estava no forro da oficina, embrulhada para viajar.',
    provas: [
      texto('policia', 1, 'Boletim de ocorrência', 'Vítima: Damião Araújo, 64 anos, vigia da noite.\nEncontrado morto às 6h10 por Wesley Nunes, vigia do dia. Estava caído sobre a mesa da guarita, ao lado de uma garrafa de café.\nNenhuma porta ou janela foi forçada. O alarme foi desligado com chave.\nExistem três chaves: a da diretora, a dos vigias e a da oficina de restauro.\nSó a sanfona foi levada. Havia dinheiro na bilheteria, e ninguém mexeu.'),
      chat('policia', 2, 'Mensagens ao colecionador', 'Entregue por Anselmo Bellini', [['Anônimo', 'Tenho a original do mestre Baraúna. Acompanha laudo de quem cuidou dela por meses.', '5 jun'], ['Anselmo', 'A original está no museu.', '5 jun'], ['Anônimo', 'Por pouco tempo. Entrego depois da festa. Só dinheiro vivo.', '6 jun'], ['Anselmo', 'Escuta bem, signore. Anselmo Bellini não compra fantasma. Você me diz que tem la fisarmonica original, com laudo de quem cuidou dela. Allora, me mostra esse laudo! Dinheiro vivo, eu tenho. Mas se for falsa... capisce? Eu acho você.', '7 jun', 'sanfona-bellini']]),
      img('pericia', 1, 'A vitrine quebrada', 'sanfona-vitrine', 'Quase todos os cacos caíram do lado de fora. O vidro foi quebrado de dentro para fora, com a porta da vitrine já aberta. A fechadura da vitrine está intacta.'),
      img('pericia', 2, 'Botão achado no chão', 'sanfona-botao', 'Caiu da sanfona levada. É de resina, feito em molde, e a cola tem poucas semanas. Não há nenhum desgaste de uso.\nSobre o corpo: Damião morreu entre 1h30 e 2h. O café tinha calmante suficiente para derrubar três pessoas.'),
      chat('celular', 1, 'Celular da vítima: conversas', 'Várias conversas', [['Ritinha', 'Seu Damião, deixa eu ver a sanfona do meu avô hoje à noite?', '18:40'], ['Eu', 'Posso não, minha filha. Amanhã tu vê no show', '18:52'], ['Ritinha', 'Vou ficar com minha avó no hospital, então. Ela piorou', '18:55'], ['Wesley', 'Os 4 mil eu te pago depois do São João. Para de me cobrar na frente dos outros', '19:12'], ['Eu', 'Tu diz isso desde o Carnaval', '19:15']]),
      img('celular', 2, 'Celular da vítima: foto do bilhete', 'sanfona-bilhete', 'Damião fotografou o bilhete que veio com a garrafa de café, deixada na guarita antes de ele chegar. Perguntou a Wesley se a letra era dele. Wesley só respondeu de manhã: "Não fui eu".'),
      img('imprensa', 1, 'Rádio na madrugada', 'sanfona-jornal1', 'Tonho Candeeiro tocou ao vivo no estúdio da rádio da 1h às 3h, com plateia. O repórter tirou fotos com ele durante todo o programa.'),
      img('imprensa', 2, 'Prêmio em Recife', 'sanfona-jornal2', 'Marilda Queiroga recebeu um prêmio em Recife na noite do dia 22 e dormiu lá. A chave dela estava no cofre do hotel. Anselmo Bellini entregou o prêmio e jantou na mesma mesa até 1h30.'),
      texto('financas', 1, 'Apólice de seguro', 'Em abril, a diretora dobrou o valor do seguro da sanfona, para R$ 900 mil. Quem recebe é o museu, não ela.\nCláusula 7: a seguradora só paga se o laudo provar que a peça levada é a original. Sem isso, não paga nada.'),
      img('financas', 2, 'Recibo amassado', 'sanfona-recibo', 'Achado no lixo da rua de trás do museu. Casa do Artesão, 28 de maio: resina, molde para 120 botões, verniz prateado e papelão para fole. Cliente: D. F. Pago em dinheiro.'),
      img('cameras', 1, 'Porta dos fundos, 2h14', 'sanfona-camera1', 'Uma pessoa de capa e capuz sai com uma caixa de instrumento. A régua pintada ao lado da porta marca a altura: pouco mais de 1,60 m.'),
      img('cameras', 2, 'Porta de serviço, 10 de junho', 'sanfona-camera2', 'Às 19h40, duas semanas antes, alguém da oficina sai com uma caixa de instrumento. No caderno está escrito: D. Firmino, suporte da vitrine para conserto.'),
      audio('testemunhas', 1, 'A vendedora de pamonha', 'sanfona-pamonha', 'Dona Zefinha, gravado na rua', 'Oxente, moço, eu vi, sim senhor! Passava das duas da madrugada. Saiu uma criatura de capa, miudinha, com a caixa da sanfona balançando que nem travesseiro. Meu pai era sanfoneiro, visse? Sanfona de verdade arria o braço do cabra! Aquela ali não pesava era nada.', 'Ela estava montando a barraca para a feira, na rua de trás do museu.'),
      texto('testemunhas', 2, 'A enfermeira do plantão', '"A Ritinha chegou ao hospital às 20h e só saiu às 7h da manhã. Passou a noite segurando a mão da avó. Levei café para ela às 2h, com certeza, porque é a hora da medicação."'),
      texto('arquivo', 1, 'Fichas de visitantes e funcionários', 'Altura registrada nos crachás:\nTonho Candeeiro, 1,84 m\nMarilda Queiroga, 1,75 m\nWesley Nunes, 1,80 m\nDalva Firmino, 1,62 m\nAnselmo Bellini, 1,72 m\nRitinha Baraúna, 1,63 m'),
      img('arquivo', 2, 'Ficha de restauro', 'sanfona-ficha', 'Preenchida à mão por Dalva Firmino em maio: 120 botões de osso, todos originais de 1948. A peça ficou 47 dias na oficina. Repare no jeito de escrever o número 7.')
    ]
  },
  {
    id: 'nina', titulo: 'O Último Episódio de Nina', nivel: 'Difícil', atos: 2,
    resumo: 'Uma podcaster aparece morta na manhã seguinte à noite em que derrubaria um político.',
    abertura: 'Sexta-feira, 18 de setembro. Nina Valente, do podcast Fio Solto, prometeu publicar à meia-noite um episódio que acabaria com a carreira de um deputado. Às 22h55, ela saiu de casa com uma mochila. O episódio nunca foi ao ar. Às 5h30 de sábado, um pescador encontrou o corpo de Nina no canal, atrás do Posto Avenida.',
    som: ['nina-podcast', 'Chamada do episódio, sexta-feira', 'Aqui é Nina Valente, e este é o Fio Solto. À meia-noite de hoje, eu vou contar quem comprou o silêncio de uma cidade inteira. E se este episódio não for ao ar... é porque alguém puxou o fio antes de mim.'],
    suspeitos: [
      ['Igor Matos', 35, 'Produtor e sócio de Nina no podcast.', 1],
      ['Pedro Valente', 28, 'Irmão mais novo. Vivia pedindo dinheiro.', 5],
      ['Cecília Rios', 40, 'Apresentadora e ex-colega. Perdeu audiência para Nina.', 4],
      ['Haroldo Pimenta', 57, 'Deputado. O episódio era sobre ele.', 3],
      ['Léo Duarte', 33, 'Ex-namorado. Não aceitou bem o fim.', 1],
      ['Tânia Braga', 62, 'Síndica do prédio. Vivia brigando por causa do barulho.', 2]
    ],
    como: ['Forçou Nina a entrar num carro na portaria', 'Atraiu Nina ao estúdio antigo com uma mensagem falsa', 'Seguiu Nina pela rua e a empurrou no canal', 'Esperou Nina no posto de gasolina'],
    porque: ['Ciúme do fim do namoro', 'Disputa por audiência', 'Vendeu o silêncio do episódio ao deputado', 'Briga antiga por causa do barulho'],
    solucao: { quem: 0, como: 1, porque: 2 },
    final: 'Igor Matos recebeu R$ 40 mil da empresa do deputado para o episódio não sair. Comprou um chip na farmácia e se passou pela fonte de Nina. Queria só ficar com o HD. Mas errou num detalhe: falou do cano que pinga no estúdio velho, que só a equipe antiga conhecia. Quando Nina chegou, já sabia quem estava esperando. Os dois brigaram, ela foi empurrada, bateu a cabeça no cano enferrujado e não se levantou mais. Igor cortou a mão no mesmo cano. Abriu a porta dos fundos, que dá para o canal, deixou a água levar o corpo e trancou a frente com cadeado. Depois jogou o celular dela na lixeira do posto, para todo mundo procurar no lugar errado. Só não revistou a meia de Nina. Lá estava a cópia do episódio, que foi ao ar no domingo, com um capítulo a mais.',
    provas: [
      texto('policia', 1, 'Boletim de ocorrência', 'Vítima: Nina Valente, 31 anos. Saiu a pé do prédio às 22h55.\nCorpo encontrado às 5h30 no canal, atrás do Posto Avenida.\nO celular dela estava numa lixeira do mesmo posto, desligado.\nDinheiro e documentos ficaram na mochila. Só falta o HD onde ela guardava os episódios.'),
      texto('policia', 2, 'O número desconhecido', 'O número que falou com Nina às 23h08 é de um chip ativado no mesmo dia, às 18h40.\nEntre 23h05 e 0h05, ele se conectou à antena da estação velha. Às 0h12, à antena do Posto Avenida. Depois foi desligado.\nO canal corre da estação velha para o posto. São 800 metros.'),
      img('pericia', 1, 'Papel amassado do lixo', 'nina-bilhete', 'Estava na lixeira do quarto de Nina. A letra é dela. Ela anotou o encontro e jogou fora.\nPrimeiro exame do corpo: morte entre 23h30 e 0h, por pancada na cabeça. Não foi afogamento. Quando caiu na água, já estava morta.'),
      texto('pericia', 2, 'Vestígios e análise do áudio', 'No ferimento há ferrugem. Na manga da blusa, tinta azul de parede.\nHavia sangue de outra pessoa na alça da mochila. Quem fez isso também se cortou.\nO áudio do número desconhecido foi gravado num lugar fechado e vazio. Ao fundo, gotas caindo em metal e o apito de um trem. Os trens dali apitam às 23h05 e às 23h40.'),
      chat('celular', 1, 'Celular da vítima: conversas', 'Várias conversas', [['Léo', 'Nina, vi você em todo lugar hoje. Desculpa por tudo', '20:15'], ['Assessor H. P.', 'Dona Nina, boa noite. Falo em nome do deputado Haroldo Pimenta. Ele é um homem paciente, mas tem família, tem nome. A senhora ainda tem até a meia-noite para escolher o lado certo dessa história. Não me faça ligar de novo.', '20:48', 'nina-assessor'], ['Cecília', 'Boa sorte hoje. Sem ironia. Bem, com um pouco', '21:10'], ['Igor', 'Tudo pronto. Deixa que eu publico à meia-noite, descansa', '21:32'], ['Pedro', 'Tô na dona Tânia consertando a pia. Janta amanhã?', '21:50']]),
      chat('celular', 2, 'Celular da vítima: número desconhecido', 'Número desconhecido', [['Desconhecido', 'Sou a fonte. Tenho a gravação que falta no seu episódio', '22:31'], ['Eu', 'Quem é você?', '22:33'], ['Desconhecido', 'Estúdio velho, 23h30. Traz o HD para eu copiar', '22:36'], ['Eu', 'Como você conhece o estúdio velho?', '22:37'], ['Desconhecido', 'O cano ainda pinga... mas aqui ninguém escuta a gente. Vem logo. E vem sozinha.', '23:08', 'nina-voz']]),
      img('imprensa', 1, 'Debate ao vivo', 'nina-jornal', 'O deputado Haroldo Pimenta participou do debate ao vivo das 22h à meia-noite e meia. Quem mediou foi Cecília Rios. Os dois ficaram no estúdio da TV o tempo inteiro.'),
      img('imprensa', 2, 'Foto do show em Natal', 'nina-show', 'Léo Duarte aparece na primeira fila de um show em Natal, a mais de duas horas de estrada. A foto foi publicada às 23h20.'),
      texto('financas', 1, 'Contrato do podcast', 'Nina e Igor dividem o podcast meio a meio.\nSe um episódio for cancelado, os dois perdem o patrocínio do mês, R$ 6 mil para cada um.\nIgor deve R$ 38 mil no cartão. Pedro deve R$ 2 mil à irmã. Cecília não tem dívidas.'),
      img('financas', 2, 'Comprovante e cupom', 'nina-cupom', 'Cupom de farmácia, sexta, 18h22: um chip pré-pago, com CPF de final 418 na nota.\nComprovante de quinta: R$ 40.000 da Pimenta Consultoria para IM Produções.'),
      img('cameras', 1, 'Portaria, 22h55', 'nina-camera1', 'Nina sai sozinha, com a mochila nas costas e o celular na mão. Ninguém a segue. Ela olha para os dois lados e vira à esquerda, na direção da estação velha.'),
      img('cameras', 2, 'Posto Avenida, 0h12', 'nina-camera2', 'Um carro hatch cinza com bagageiro no teto para ao lado da lixeira. O motorista joga algo pela janela e vai embora. A placa está ilegível.'),
      texto('testemunhas', 1, 'A síndica Tânia', '"Brigava com ela, sim, por causa daquela gravação de madrugada. Mas matar a menina? Deus me livre! O irmão dela passou a noite aqui consertando a minha pia. Chegou às nove e só saiu à meia-noite e quinze, todo molhado. Tem até vídeo da minha neta rindo dele."'),
      audio('testemunhas', 2, 'O guarda da estação velha', 'nina-guarda', 'Seu Gildo, guarda noturno', 'O trem de carga passou faltando vinte pra meia-noite, como sempre. Tinha um carro cinza parado no galpão, com um bagageiro em cima, desses de levar prancha. Eu ouvi um grito, doutor. Pensei que era gato. Depois saiu um homem só, com um pano enrolado na mão, e passou o cadeado por fora. Se eu tivesse ido lá...', 'Seu Gildo não viu o rosto do homem.'),
      texto('arquivo', 1, 'Veículos', 'Igor Matos: hatch cinza, com bagageiro de teto.\nPedro Valente: van branca.\nCecília Rios: moto vermelha.\nHaroldo Pimenta: sedã preto, com motorista.\nLéo Duarte: hatch cinza, sem bagageiro.\nTânia Braga: não dirige.'),
      texto('arquivo', 2, 'Aluguel do estúdio velho', 'Galpão 3, ao lado da estação velha. A porta dos fundos dá para o canal. Alugado de 2021 a 2023.\nInquilino: Igor Matos, CPF de final 418.\nObservação: "Cano do banheiro enferrujado, com vazamento. Conserto por conta do inquilino."\nTrabalharam lá Igor, Nina, Pedro, que pintou as paredes de azul, e Cecília, por dois meses.\nAs cópias das chaves nunca foram devolvidas.')
    ]
  },
  {
    id: 'arraia', titulo: 'Quadrilha sem Noivo', nivel: 'Médio', atos: 2, min: [30, 40],
    resumo: 'No arraiá da escola, o professor que puxava a quadrilha some minutos antes de dançar e é achado no almoxarifado.',
    abertura: 'Sábado, 20 de junho. O arraiá do Colégio São Bento está lotado. Às 20h30, a quadrilha devia entrar, mas o noivo não aparece. Às 20h40, o porteiro acha o professor Rodrigo Leal caído no almoxarifado, atrás do palco. Ao lado dele, a caixa do dinheiro da festa está aberta. E cheia.',
    som: ['arraia-chamada', 'Ligação para a emergência, 20h42', 'Moça, é do Colégio São Bento, do arraiá! O professor Rodrigo tá caído aqui no almoxarifado, tem sangue na cabeça dele... Não, não tá respirando. A quadrilha tá esperando ele lá fora, ninguém sabe ainda. Pelo amor de Deus, vem logo!'],
    suspeitos: [
      ['Celeste Amorim', 58, 'Diretora da escola. Apresentava o bingo no palco.', 0],
      ['Fábio Leal', 33, 'Irmão da vítima. Sanfoneiro do trio da festa.', 1],
      ['Mirela Souto', 29, 'Professora. Ex-noiva de Rodrigo e noiva da quadrilha.', 2],
      ['Benedito Ramos', 66, 'Porteiro há 30 anos. Achou o corpo.', 3],
      ['Kauan Matos', 24, 'Ex-aluno. DJ da rádio da escola.', 4],
      ['Vera Lúcia Pinto', 45, 'Presidente da associação de pais. Cuida das barracas.', 5]
    ],
    como: ['Empurrão da escada do almoxarifado', 'Pancada com o troféu da quadrilha', 'Choque no fio das bandeirinhas', 'Fumaça da fogueira na sala fechada'],
    porque: ['Ciúme do noivado desfeito', 'Vingança por uma reprovação', 'Esconder um desvio no dinheiro das fichas', 'Ficar com o cargo de diretor'],
    solucao: { quem: 5, como: 1, porque: 2 },
    final: 'Desde o arraiá do ano passado, Vera Lúcia passava parte do dinheiro das fichas para a própria conta. Rodrigo, que cuidava do caixa, contou as fichas e achou o buraco de R$ 9 mil. Marcou com ela às 20h no almoxarifado, antes de mostrar o caderno à diretora. Vera pegou no palco o troféu do concurso, bateu nele por trás e levou o caderno. Lavou o troféu na tina da pescaria e o enterrou na serragem. A caixa ficou cheia porque ela nunca quis o dinheiro da noite. Queria o caderno.',
    provas: [
      texto('policia', 1, 'Boletim de ocorrência', 'Vítima: Rodrigo Leal, 36 anos, professor de Educação Física e tesoureiro da festa.\nAchado às 20h40 no almoxarifado, caído de bruços no meio da sala, longe da escada.\nMorte entre 20h05 e 20h30. Pancada forte atrás da cabeça.\nA caixa do dinheiro estava aberta, com R$ 18 mil dentro.\nO caderno de contas que ele carregava sumiu.'),
      texto('policia', 2, 'Busca nas barracas', 'O troféu do concurso de quadrilhas sumiu do palco durante a festa.\nApareceu enterrado na serragem da barraca da pescaria, às 23h.\nFoi lavado, mas ficou sangue na rosca da base. Nenhuma digital.'),
      texto('pericia', 1, 'Exame do corpo', 'A ferida tem borda reta, com cantos, de uns 8 centímetros. Dentro dela havia purpurina dourada.\nSem fratura de queda. Sem queimadura de choque. Pulmões limpos, sem fumaça.\nEle estava de pé, de costas para quem bateu.'),
      texto('pericia', 2, 'O troféu', 'Base quadrada de 8 cm por 8 cm, pintada de dourado com purpurina. Pesa 2 quilos.\nO sangue na rosca é de Rodrigo.\nNa serragem em volta, uma presilha de cabelo em forma de flor de chita.'),
      chat('celular', 1, 'Conversa com Fábio', 'Fábio (irmão)', [['Fábio', 'Mano, me empresta 2 mil até o fim do mês', '15:10'], ['Eu', 'De novo, Fábio? Não dá', '15:22'], ['Fábio', 'Tu vai ver quando precisar de mim', '15:23'], ['Fábio', 'Tô brincando, besta. Toca comigo hoje no palco?', '15:40'], ['Eu', 'Só se for no xote', '15:41']]),
      chat('celular', 2, 'Conversa com a diretora', 'Dona Celeste', [['Eu', 'As fichas não batem com o dinheiro. Falta uns 9 mil desde o arraiá passado', '18:05'], ['Celeste', 'Tem certeza, Rodrigo?', '18:07'], ['Eu', 'Contei duas vezes. Tá tudo no caderno', '18:08'], ['Eu', 'Quem cuida das fichas pediu pra explicar antes. Vou conversar às 20h no almoxarifado', '18:10'], ['Eu', 'Depois da quadrilha mostro o caderno pra senhora', '18:11']]),
      img('imprensa', 1, 'Programa do arraiá', 'arraia-programa', 'Folheto da festa. O trio de Fábio Leal toca no palco das 19h30 às 21h, sem pausa. O bingo com Dona Celeste vai das 20h às 20h30, no outro lado do pátio.'),
      texto('imprensa', 2, 'Rádio da escola', 'A rádio transmitiu a festa ao vivo, com voz e uma câmera no pátio.\nKauan Matos fala no microfone da cabine das 19h às 20h50, com pausas de no máximo três minutos.\nNo vídeo, o trio de Fábio toca no palco o tempo todo, e Dona Celeste canta o bingo das 20h às 20h31.'),
      img('financas', 1, 'Planilha das fichas', 'arraia-fichas', 'Folha do caderno de Rodrigo, achada em foto no celular dele. Em 2025, foram vendidas fichas que somam R$ 31 mil, mas só entraram R$ 22 mil no caixa.'),
      texto('financas', 2, 'Conta da associação de pais', 'Seis transferências da conta da associação para uma conta pessoal, entre julho de 2025 e maio de 2026.\nTotal: R$ 9.200.\nTitular da conta que recebeu: V. L. Pinto.'),
      img('cameras', 1, 'Pátio, 20h02', 'arraia-camera', 'A câmera do pátio pega alguém de chapéu de palha e vestido xadrez entrando no corredor do almoxarifado. Quase todo mundo na festa está vestido assim.'),
      texto('cameras', 2, 'Câmera da portaria', 'Benedito Ramos aparece sentado na portaria das 19h50 às 20h38, conferindo os ingressos.\nÀs 20h38, ele sai correndo em direção ao palco, depois de um garoto chamar por ele.'),
      texto('testemunhas', 1, 'A mãe de uma noivinha', '"Fiquei no camarim das meninas das 19h40 até a hora da quadrilha. A professora Mirela maquiou as quinze, uma por uma, e não saiu de lá.\nEla me disse que o Rodrigo ia resolver um rolo de dinheiro antes de dançar."'),
      texto('testemunhas', 2, 'O vendedor de pamonha', '"Lá pelas oito e vinte e cinco, vi a dona Vera voltando para a pescaria com o braço molhado e serragem no vestido. Disse que tinha derramado quentão.\nE estava sem uma das presilhas de flor no cabelo."'),
      texto('arquivo', 1, 'Quem cuida do quê', 'Caixa da festa: Rodrigo Leal.\nFichas e barraca da pescaria: associação de pais.\nSom e rádio: Kauan Matos.\nPortaria: Benedito Ramos.\nTroféu do concurso: fica no palco, à vista de todos.'),
      texto('arquivo', 2, 'Ata da associação', 'Vera Lúcia Pinto assumiu a presidência e as fichas em junho de 2025.\nNos três anos anteriores, o arraiá deu lucro de R$ 8 mil a R$ 10 mil.\nEm 2025, deu lucro de R$ 400.')
    ]
  },
  {
    id: 'balsa', titulo: 'A Balsa da Meia-Noite', nivel: 'Médio', atos: 2, min: [30, 40],
    resumo: 'Na travessia mais vazia da noite, o dono de uma peixaria é achado morto dentro do próprio carro, no convés.',
    abertura: 'Madrugada de 3 de novembro. A balsa sai do Porto da Ilha às 23h50 com quarenta carros e meia dúzia de passageiros acordados. Às 0h35, o marinheiro que confere as amarras acha Gilvan Rocha morto no banco do motorista. As janelas estão abertas. Falta um quarto de hora para atracar, e ninguém desceu.',
    som: ['balsa-radio', 'Rádio da balsa para a capitania, 0h37', 'Capitania, aqui é a Balsa Estrela do Mar, câmbio. Temos um passageiro sem vida no convés de veículos. Homem, uns cinquenta anos, dentro do carro dele. Ninguém desce, ninguém sobe. Peço polícia no cais na chegada, câmbio. Repito: ninguém desce.'],
    suspeitos: [
      ['Selma Rocha', 49, 'Esposa. Viajava no salão de passageiros.', 0],
      ['Tiago Rocha', 26, 'Filho. Quer vender a peixaria do pai.', 1],
      ['Elias Neném', 61, 'Comandante da balsa há vinte anos.', 2],
      ['Jurema Dias', 38, 'Sócia de Gilvan na peixaria.', 3],
      ['Dudu Cardoso', 30, 'Marinheiro. Amarra os carros e achou o corpo.', 4],
      ['Abdias Lima', 55, 'Vende cocada na travessia toda noite.', 5]
    ],
    como: ['Empurrado no mar e trazido de volta', 'Envenenado no café da lanchonete', 'Estrangulado com uma corda', 'Asfixiado com a fumaça do escapamento'],
    porque: ['Ficar com a herança da peixaria', 'Esconder a pesca de lagosta no defeso', 'Ciúme de um caso antigo', 'Pagar uma dívida de jogo'],
    solucao: { quem: 3, como: 2, porque: 1 },
    final: 'Jurema guardava lagosta pescada no defeso no fundo da câmara fria da peixaria e vendia com nota de peixe. Gilvan achou as caixas naquela tarde e disse que ia ao Ibama na segunda. Na balsa, ela vestiu a capa amarela, entrou no carro dele pela porta do passageiro e o estrangulou com a corda azul dos manzuás que levava no porta-malas. Abriu as janelas para parecer que ele dormia. Voltou ao próprio carro e fingiu dormir. A corda de 8 milímetros não existe na balsa. Só nas armadilhas de lagosta.',
    provas: [
      texto('policia', 1, 'Boletim de ocorrência', 'Vítima: Gilvan Rocha, 52 anos, dono da Peixaria Rocha.\nAchado às 0h35 no banco do motorista, com o cinto solto e as janelas abertas.\nMorte entre 0h05 e 0h25.\nCarteira e celular no bolso. Motor desligado, chave no painel.\nA balsa saiu às 23h50 e só atracou às 0h50. Ninguém deixou o barco.'),
      texto('policia', 2, 'Revista dos carros', 'Todos os carros do convés foram abertos no cais.\nNo porta-malas do carro de Jurema Dias: oito armadilhas de lagosta, chamadas manzuás, e um rolo de corda azul de 8 milímetros, com um pedaço recém-cortado.'),
      texto('pericia', 1, 'Exame do corpo', 'Marca fina e trançada em volta do pescoço, de uns 8 milímetros.\nSem água nos pulmões. Sem veneno no sangue. Sem fumaça no sangue.\nNas unhas de Gilvan, fibras azuis e um fio de plástico amarelo.'),
      texto('pericia', 2, 'As cordas da balsa', 'As cordas da balsa, usadas para prender os carros, são amarelas e grossas, de 20 milímetros.\nA fibra azul nas unhas da vítima é de uma corda fina, de 8 milímetros, do tipo usado em armadilha de lagosta.'),
      chat('celular', 1, 'Conversa com Tiago', 'Tiago (filho)', [['Tiago', 'Pai, o comprador quer ver a peixaria segunda', '19:02'], ['Eu', 'Não vendo. Já disse', '19:05'], ['Tiago', 'O senhor é teimoso que só', '19:06'], ['Eu', 'Teimoso e vivo. Vem jantar amanhã?', '19:10'], ['Tiago', 'Vou. Mas vou falar da venda', '19:11']]),
      chat('celular', 2, 'Conversa com o fiscal', 'Romeu (Ibama)', [['Eu', 'Romeu, achei lagosta no fundo da minha câmara fria. Em pleno defeso', '17:40'], ['Romeu', 'Quem tem a chave?', '17:44'], ['Eu', 'Eu e a minha sócia. Eu não fui', '17:45'], ['Eu', 'Ela disse pra eu esperar, que explicava na travessia', '17:46'], ['Romeu', 'Não espere. Segunda cedo no escritório', '17:48']]),
      texto('imprensa', 1, 'Live do filho', 'Tiago Rocha fez uma transmissão ao vivo no convés de cima, mostrando as luzes da cidade.\nA live vai de 0h01 a 0h31, sem cortes. Ele aparece o tempo inteiro, encostado na grade.'),
      texto('imprensa', 2, 'Notícia antiga', 'Jornal da Ilha, março: "Ibama apreende 300 quilos de lagosta pescada no defeso no Porto da Ilha. A carga ia para restaurantes da capital. Ninguém foi preso."'),
      img('financas', 1, 'Nota fiscal na peixaria', 'balsa-nota', 'Achada na gaveta da peixaria. Compra de 40 manzuás e 200 metros de corda azul de 8 mm, em agosto, em nome de Jurema Dias. A peixaria não pesca. Só compra e vende.'),
      texto('financas', 2, 'Vendas da peixaria', 'Em outubro, a peixaria vendeu 280 quilos de "badejo" para dois restaurantes da capital, a preço de lagosta.\nAs notas foram emitidas pelo celular de Jurema Dias.'),
      img('cameras', 1, 'Convés de veículos, 0h09', 'balsa-camera', 'Câmera do convés. Uma pessoa de capa de chuva amarela, com o capuz na cabeça, passa entre os carros em direção à fila do meio. Às 0h21, volta pelo mesmo caminho.'),
      texto('cameras', 2, 'Câmera da lanchonete', 'Selma Rocha aparece numa mesa da lanchonete das 23h55 às 0h33, jogando dominó com Abdias Lima e duas passageiras.\nO café que Gilvan tomou às 23h52 foi servido no mesmo bule de todo mundo.'),
      texto('testemunhas', 1, 'O comandante', '"Fiquei na cabine de comando a travessia toda. O rádio grava minha voz a cada dez minutos, pode ouvir.\nO Dudu passou pela proa às 0h10 para conferir a rampa e ficou comigo na escada até 0h30, me ajudando com uma luz queimada."'),
      texto('testemunhas', 2, 'Uma passageira', '"Desci ao convés para pegar meu casaco às 0h20. Vi a moça da peixaria saindo do carro do homem, pelo lado do passageiro, tirando uma capa amarela.\nEla entrou no carro dela e deitou o banco."'),
      texto('arquivo', 1, 'Lista dos carros', 'Fila do meio: carro de Gilvan Rocha, logo atrás o de Jurema Dias.\nSelma e Tiago viajaram no carro de Gilvan, mas subiram para o salão logo na saída.\nAbdias não tem carro. Viaja a pé.'),
      texto('arquivo', 2, 'Contrato da peixaria', 'Sociedade entre Gilvan Rocha e Jurema Dias, metade para cada um.\nCláusula 9: se um sócio for condenado por crime ambiental, perde a parte dele para o outro.\nSe um sócio morrer, a parte dele vai para a família.')
    ]
  },
  {
    id: 'circo', titulo: 'O Salto do Falcão', nivel: 'Médio', atos: 2, min: [30, 40],
    resumo: 'Diante de trezentas pessoas, o trapezista mais famoso do sertão cai, e a rede que devia segurá-lo cede.',
    abertura: 'Sexta, 11 de setembro. O Circo Estrela do Sertão faz a estreia na praça de Taperoá. Às 21h18, no meio do número mais esperado, Leandro "Falcão" Brito solta o trapézio e cai. A rede de segurança abre de um lado. A plateia pensa que é parte do show até ver a avó dele correr para o picadeiro.',
    som: ['circo-chamada', 'Ligação para a emergência, 21h20', 'Ambulância, pelo amor de Deus! Circo Estrela do Sertão, na praça! O trapezista caiu, a rede abriu... Ele não se mexe. Tem trezentas pessoas aqui, criança chorando... A avó dele tá do lado dele, não deixa ninguém chegar. Vem rápido!'],
    suspeitos: [
      ['Zefinha Brito', 70, 'Dona do circo e avó da vítima.', 0],
      ['Marlon Brito', 35, 'Primo de Leandro. Apresentador do circo.', 1],
      ['Kátia Lins', 28, 'Trapezista. Parceira de número e namorada de Leandro.', 2],
      ['Tião Pipoca', 59, 'Palhaço do circo há quarenta anos.', 3],
      ['Ivan Soares', 44, 'Chefe da montagem. Cuida da lona, das cordas e da rede.', 4],
      ['Laila Duarte', 33, 'Contorcionista. Saiu do circo brigada e voltou este ano.', 5]
    ],
    como: ['Corda do trapézio cortada', 'Ganchos da rede abertos no intervalo', 'Calmante no suco antes do número', 'Holofote apontado nos olhos'],
    porque: ['Ciúme da namorada', 'Pagar uma dívida de jogo', 'Vingança por uma demissão', 'Ficar com o circo da família'],
    solucao: { quem: 1, como: 1, porque: 3 },
    final: 'Na segunda, Zefinha assinou um testamento novo e deixou o circo para Leandro. Marlon, que já tinha prometido vender a lona e os trailers a um empresário, ficou sem nada. No intervalo, com a lona escura, disse que ia ao banheiro, passou por baixo da arquibancada e abriu dois ganchos da rede com o alicate que guardava na caixa do microfone. Voltou ao picadeiro a tempo de anunciar o salto do primo. A graxa amarela dos ganchos ficou na luva branca de apresentador.',
    provas: [
      texto('policia', 1, 'Boletim de ocorrência', 'Vítima: Leandro Brito, 31 anos, trapezista.\nCaiu às 21h18, de 9 metros de altura. A rede abriu do lado esquerdo e ele bateu no chão.\nO número começou às 21h10, logo depois do intervalo, que foi das 20h50 às 21h05.\nDurante o intervalo, a luz da lona fica apagada.'),
      texto('policia', 2, 'A caixa do microfone', 'Na caixa do microfone sem fio do apresentador, a polícia achou um alicate de bico com graxa amarela.\nA graxa é a mesma dos ganchos da rede.\nSó o apresentador abre essa caixa. A chave fica com ele.'),
      texto('pericia', 1, 'O trapézio e o corpo', 'A corda do trapézio está inteira, sem cortes.\nNo sangue de Leandro não há calmante nem álcool.\nO holofote estava fixo, apontado para o centro do picadeiro, como em todos os ensaios.'),
      img('pericia', 2, 'A rede de segurança', 'circo-rede', 'Dos 12 ganchos que prendem a rede, dois do lado esquerdo estavam abertos. Os ganchos não abrem sozinhos: é preciso girar a rosca com uma ferramenta. Nas roscas, graxa amarela de montagem.'),
      chat('celular', 1, 'Conversa com Kátia', 'Kátia', [['Kátia', 'Hoje a gente faz o salto triplo?', '17:10'], ['Eu', 'Faz. Pra vó ver', '17:12'], ['Kátia', 'Tô com medo, viu', '17:13'], ['Eu', 'Com a rede do Ivan, nem eu caio', '17:14'], ['Kátia', 'Te amo, besta', '17:14']]),
      chat('celular', 2, 'Conversa com a avó', 'Vó Zefinha', [['Vó Zefinha', 'Assinei os papéis hoje, meu filho. O circo é teu quando eu me for', 'seg 10:02'], ['Eu', 'Vó, e o Marlon?', 'seg 10:05'], ['Vó Zefinha', 'O Marlon quer vender tudo. Já mandou até homem vir medir a lona', 'seg 10:07'], ['Vó Zefinha', 'Não contei pra ele. Mas ele desconfia', 'seg 10:08']]),
      img('imprensa', 1, 'Cartaz da estreia', 'circo-cartaz', 'Programa da noite: Tião Pipoca abre às 20h, o intervalo vai das 20h50 às 21h05, e "Falcão e Kátia, o salto triplo" fecha o espetáculo. Apresentação de Marlon Brito.'),
      texto('imprensa', 2, 'Live da contorcionista', 'Laila Duarte fez uma transmissão ao vivo de dentro do trailer dela, das 20h45 às 21h12, respondendo perguntas dos fãs.\nO trailer fica atrás da lona, a 40 metros da entrada dos artistas.'),
      texto('financas', 1, 'Proposta pelo circo', 'Carta de um empresário de Campina Grande para Marlon Brito, de agosto:\n"Confirmo a compra da lona, dos seis trailers e do caminhão por R$ 900 mil, assim que o senhor for o dono legal do circo."'),
      img('financas', 2, 'O testamento novo', 'circo-testamento', 'Testamento de Zefinha Brito, assinado em cartório na segunda-feira, 7 de setembro. O circo, a lona e os trailers ficam para o neto Leandro. O neto Marlon recebe uma lembrança: o primeiro microfone do avô.'),
      texto('cameras', 1, 'Câmera da bilheteria', 'A câmera da bilheteria mostra Zefinha Brito vendendo ingressos e pipoca das 20h40 às 21h15. Ela não sai do lugar.'),
      texto('cameras', 2, 'Câmera do gerador', 'Ivan Soares aparece do lado de fora da lona das 20h48 às 21h08, consertando o gerador com um eletricista.\nÀs 20h35, antes disso, ele fotografou a rede presa e assinou a ficha de conferência.'),
      texto('testemunhas', 1, 'O preparador físico', '"A Kátia aqueceu comigo atrás da cortina o intervalo todo. Não soltou da minha mão no último alongamento.\nO Marlon passou por nós às 20h52, disse que ia ao banheiro. Voltou às 21h03, suado, ajeitando a luva."'),
      texto('testemunhas', 2, 'Uma mãe na plateia', '"No intervalo, levei minha filha para tirar foto com o palhaço na porta da lona. O Tião ficou ali com as crianças do começo ao fim, fazendo bicho de bexiga.\nDepois, vi o apresentador anunciando o salto com uma luva manchada de amarelo."'),
      texto('arquivo', 1, 'Ficha de conferência', 'Conferência da rede, 20h35, assinada por Ivan Soares: "12 ganchos fechados e travados".\nA foto anexada mostra os 12 ganchos fechados.\nEntre 20h35 e 21h10, ninguém da equipe de montagem voltou ao picadeiro.'),
      texto('arquivo', 2, 'Quem é quem no circo', 'Marlon Brito: apresentador há 12 anos. Usa luvas brancas no espetáculo.\nLaila Duarte: voltou em março, depois de três anos fora.\nIvan Soares: contratado há 8 anos.\nTião Pipoca: no circo desde 1986.')
    ]
  }
];
CASOS.forEach(c => c.provas.forEach((p, i) => { p.id = `${c.id}-${i}` }));
