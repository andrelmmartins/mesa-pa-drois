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
  }
];
CASOS.forEach(c => c.provas.forEach((p, i) => { p.id = `${c.id}-${i}` }));
