import { doc, foto, audio, chat, app } from './forma.js';
export default {
  id: 'apagao', titulo: 'O Apagão do 1102', nivel: 4, min: [80, 100],
  resumo: 'Um juiz aposentado cai da varanda do 11º andar durante 24 minutos sem luz. Há uma carta de despedida, e ela tem um erro.',
  abertura: 'Quinta-feira, 19 de novembro. Às 21h17, a luz do Edifício Solar das Palmeiras se apaga, e só a dele. Às 21h34, os moradores ouvem um baque no jardim. Às 21h41, a luz volta. O juiz aposentado Aurélio Sampaio, 71 anos, está morto embaixo da própria varanda, no 11º andar. Em cima da mesa dele há uma carta de despedida, impressa e assinada. As câmeras ficaram desligadas o tempo todo. Quase todo mundo jura que estava em outro lugar.',
  som: ['apagao-vizinha', 'Ligação para a emergência, 21h36', 'Moço, é do Solar das Palmeiras. Caiu uma pessoa... Eu tô no escuro, tô com uma vela na mão, eu ouvi um barulho no doutor Aurélio, uma coisa arrastando, e depois... Meu Deus do céu. Ele nem chegava perto daquela varanda, moço. Ele tinha pavor!'],
  recado: 'Boa noite, detetives. Todo mundo quer acreditar na carta, porque é mais fácil. Eu li três vezes e alguma coisa nela não fecha. Descubram quem esteve no 1102 naqueles 24 minutos, como entrou, por quê, e o que levou.',
  pessoas: [['Murilo Sampaio', 39, 'Filho. Endividado. Queria que o pai vendesse o apartamento.', 1], ['Renata Lins', 34, 'Fisioterapeuta. Atendia Aurélio três vezes por semana.', 4], ['Geraldo Pinho', 58, 'Síndico. Brigava com Aurélio por causa de uma obra.', 5], ['Otto Bellucci', 66, 'Advogado aposentado do 202. Subsíndico e amigo antigo.', 3], ['Zuleide Prates', 68, 'Vizinha do 1101. Ouviu barulho no escuro.', 2], ['Silas Moura', 29, 'Porteiro da noite. Religou a luz.', 1]],
  envelopes: [
    { id: 'e1', tit: 'Envelope 1', sub: 'A noite do apagão', itens: [
      doc('Boletim de ocorrência', 'oficio', `
        # Delegacia do 4º Distrito
        Boletim 9032, 19 de novembro, 22h50
        | Vítima | Aurélio Sampaio, 71 anos, juiz aposentado |
        | Local | Edifício Solar das Palmeiras, ap. 1102 |
        | Hora da queda | 21h34, segundo cinco moradores |
        | Sem luz | De 21h17 a 21h41 |
        Porta do apartamento encostada, sem sinal de arrombamento.
        Os chinelos estavam na varanda, lado a lado, virados para a parede. Os óculos estavam na mesa da sala, dobrados.
        ^ Possível suicídio`),
      doc('A carta', 'carta', `
        A quem interessar,
        Agora que a luz se apagou, dentro e fora de mim, não vejo razão para continuar.
        Errei muito e não quero levar mais ninguém comigo. Peço perdão ao meu filho.
        Não procurem culpados. A decisão é só minha.
        > Desembargador Aurélio Sampaio
        ---
        Folha impressa, sem assinatura à mão. Há um risco cinza fino de cima a baixo, do lado direito, como de impressora com defeito.`),
      foto('A sala do 1102', 'apagao-sala', 'Foto da perícia às 23h. Sobre a mesa: vela branca, óculos, a carta e uma pilha de papel. A impressora está no canto, na tomada. O sumário do manuscrito está em cima da pilha.'),
      foto('Escada de serviço', 'apagao-escada', 'Gotas de cera azul do 2º ao 11º andar, na subida e na descida. As gotas da descida estão mais espaçadas, como de alguém com pressa.'),
      doc('Exame do corpo', 'oficio', `
        # Instituto de Perícia
        | Causa da morte | Queda |
        | Hora | Entre 21h30 e 21h40 |
        Marcas de dedos nos dois braços, feitas pouco antes da morte. Alguém o segurou com força.
        A vítima tinha labirintite grave. O médico dele diz que Aurélio não ficava de pé perto de janela aberta sem cair sentado.
        Em volta do pulso esquerdo, um fio de tecido cinza, de lã.`),
      doc('Depoimento de Zuleide', 'depoimento', `
        # Zuleide Prates, 1101
        "Quando a luz caiu, acendi uma vela. Uns cinco, dez minutos depois, bateram na porta dele. Três batidas devagar. Ele abriu e disse: "Você? Entre, homem". Homem! Eu ouço mal de um lado, mas do outro ouço que é uma beleza.
        Depois ficou um silêncio, um arrastar de cadeira, e o barulho lá embaixo.
        Ele nunca abria a varanda. A chave vivia na gaveta da cozinha. A falecida tocava violoncelo ali fora, e depois que ela se foi, ele trancou."`),
      doc('Depoimento de Murilo', 'depoimento', `
        # Murilo Sampaio, filho
        "Fui lá para pedir desculpa. Tínhamos brigado por causa do apartamento. Eu devo muito dinheiro, não vou mentir.
        Entrei no elevador às 21h16 e, um minuto depois, tudo parou. Fiquei preso entre o 4º e o 5º andar até a luz voltar. Apertei o interfone, gritei. Quando a porta abriu, meu pai já estava no jardim."`),
      doc('Depoimento de Otto', 'depoimento', `
        # Otto Bellucci, 202
        "Aurélio e eu nos conhecemos há quase trinta anos. Jogávamos xadrez às terças. Era um homem atormentado, falava muito em morte.
        Naquela noite, tomei meu remédio e fui dormir às oito e meia. Nem vi a luz acabar. Só acordei com a sirene.
        Eu subir nove andares de escada? Com esta idade? O senhor está brincando."`),
      doc('Depoimento de Geraldo', 'depoimento', `
        # Geraldo Pinho, síndico
        "Eu estava na assembleia, no salão de festas, com catorze moradores. A luz caiu no meio da votação. Acendemos os celulares e continuamos, porque aqui ninguém arreda o pé.
        O doutor Aurélio me processou por causa da obra da fachada. Era chato. Mas era um chato honesto, pelo menos comigo."`),
      doc('Depoimento de Silas', 'depoimento', `
        # Silas Moura, porteiro
        "Achei que era a rua toda. Aí vi o prédio da frente aceso. Fui na casa de máquinas, lá no térreo. A porta estava trancada, normal. Peguei a chave reserva e entrei.
        O disjuntor geral estava abaixado. Não queimou nada, não desarmou. Ele estava desligado, de dedo mesmo. Levantei, e a luz voltou.
        A câmera do corredor dali parou junto com o resto, então ninguém sabe quem foi."`)
    ] },
    { id: 'e2', tit: 'Envelope 2', sub: 'O caso de 1998', trava: { perg: 'A fisioterapeuta usa só metade do nome. Qual é o sobrenome que ela esconde?', resp: ['Lira'], dica: 'O juiz mandou o capítulo 7 para uma tal de R. Olhem os arquivos do notebook. O sobrenome é o mesmo do homem que ele condenou.' }, itens: [
      foto('Jornal de 1998', 'apagao-jornal', 'Reportagem sobre o julgamento do incêndio do Galpão 9, com a foto do réu e da filha dele.'),
      doc('Resumo do Processo 417/98', 'oficio', `
        # Vara Criminal, arquivo
        | Fato | Incêndio no Galpão 9, da Têxtil Bellucci. Dois mortos |
        | Réu | Cosme Lira, vigia |
        | Juiz | Aurélio Sampaio |
        | Advogado da empresa | Otto Bellucci |
        | Sentença | 18 anos de prisão |
        Laudo dos bombeiros, folha 212: "O fogo começou em três pontos ao mesmo tempo. Recomenda-se investigar o seguro." 
        A folha 212 não foi lida no julgamento.
        Cosme Lira morreu na prisão em 2003.`),
      doc('Venda do terreno', 'oficio', `
        # Cartório do 2º Ofício, minuta
        | Imóvel | Terreno do antigo Galpão 9 |
        | Vendedor | Otto Bellucci |
        | Valor | R$ 4.200.000,00 |
        | Assinatura | 20 de novembro, 10h |
        Cláusula 9: a venda perde o efeito se aparecer processo ou fraude ligada ao incêndio de 1998. Nesse caso, o vendedor devolve à seguradora o que recebeu na época, com correção.
        > Falta assinar`),
      doc('Livro de chaves da casa de máquinas', 'oficio', `
        # Condomínio Solar das Palmeiras
        | Chave 1 | Síndico | Geraldo, no bolso, na assembleia |
        | Chave 2 | Subsíndico | Otto Bellucci, desde 2021 |
        | Chave 3 | Portaria | Lacrada até 21h38, usada por Silas |`),
      doc('Ata da assembleia', 'oficio', `
        # Assembleia de 19 de novembro, 20h
        Presentes: Geraldo Pinho (síndico) e 14 moradores.
        21h17: falta luz. Por 9 votos a 6, a reunião continua com lanternas.
        21h30: vota-se a cor da fachada. Geraldo fala por onze minutos.
        21h34: barulho no jardim. A reunião termina.
        Ausência justificada: Otto Bellucci avisou às 19h que não viria, "com dor nas costas".`),
      audio('Interfone do elevador, 21h22', 'apagao-elevador', 'Murilo, preso no elevador', 'Alô? Alô, portaria? Eu tô preso aqui, cara! Entre o quarto e o quinto... Tá tudo escuro. Silas, pelo amor de Deus. Eu tenho que falar com meu pai hoje!', 'Gravado pelo sistema de emergência, que funciona com bateria. O último aviso é das 21h40. O elevador não se moveu.'),
      doc('Cartão de ônibus', 'tela', `
        # Passe Urbano, cartão de Renata L. Lins
        | 19 nov, 20h52 | Catraca da linha 31, ponto do Solar |
        | 19 nov, 21h29 | Catraca do terminal Norte |
        O terminal fica a 14 quilômetros do prédio. A câmera do terminal mostra Renata às 21h29, comendo um pastel.`),
      foto('Avisos do subsíndico', 'apagao-avisos', 'Avisos que Otto imprimiu em casa e colou no elevador, em setembro e outubro.'),
      foto('Revista do bairro', 'apagao-revista', 'Reportagem de agosto sobre moradores antigos. Otto posa na sala do 202. Ele conta que a esposa fazia velas e deixou "uma vida inteira" delas em casa.')
    ] }
  ],
  aparelhos: [
    { id: 'cel', nome: 'Celular de Aurélio', envelope: 'e1', fundo: 'vinho', hora: '21:16', data: 'quinta-feira, 19 de novembro',
      trava: { perg: 'Senha de 5 números', num: 5, resp: ['41798'], dica: 'Na primeira página do livro, no notebook, ele conta que número digita todo dia. O processo está no Envelope 2. São os três números e os dois do ano.' },
      apps: [
        app('Papo', 'conversas',
          chat('Otto Bellucci', `
            * 3 de novembro
            Otto 18:10 Terça, xadrez?
            E 18:22 Terça. Preciso te contar uma coisa. Estou escrevendo sobre 1998
            Otto 18:23 Sobre o quê, exatamente?
            E 18:30 Sobre tudo. O capítulo 7 é nosso, Otto
            * 10 de novembro
            Otto 23:41 Aurélio, pense bem. Você também assinou. Você também recebeu
            E 23:58 Eu sei. Por isso vou contar
            * 17 de novembro
            Otto 09:12 Espere pelo menos até sexta. Só isso que eu peço
            E 09:40 Esperei 28 anos. O livro vai para a editora na sexta de manhã
            Otto 09:41 @apagao-otto|Aurélio... você não vai fazer isso comigo na véspera. Vinte e oito anos de amizade. Eu perdi a minha mulher, eu perdi a fábrica, eu não vou perder o que sobrou. Pense no seu filho. Pense bem no que uma pessoa desesperada é capaz de fazer.
            * 19 de novembro
            Otto 18:45 Não vou à assembleia. Dor nas costas. Boa noite, meu amigo`),
          chat('Renata Fisio', `
            * 5 de outubro
            Renata 08:02 Bom dia, doutor! Sessão às 10h
            * 6 de novembro
            E 20:15 Renata, eu sei de quem você é filha. Soube desde o primeiro dia
            Renata 20:47 O senhor sabia e me deixou entrar na sua casa?
            E 20:50 Você tem os olhos do seu pai. Eu olhei para eles o julgamento inteiro
            Renata 21:20 Eu vim para odiar o senhor de perto. Não consegui nem isso direito
            E 21:31 O capítulo 7 é para você. Leia antes de todo mundo
            * 18 de novembro
            Renata 22:03 Li. Chorei até agora. Publica, doutor. Limpa o nome do meu pai
            E 22:10 Sexta-feira
            * 19 de novembro
            Renata 20:49 Saí agora. O senhor fez os exercícios direitinho hoje. Até sábado!`),
          chat('Murilo Filho', `
            * 15 de novembro
            Murilo 13:20 Pai, vende esse apartamento. Resolve a minha vida e a sua
            E 13:44 A sua, você quer dizer
            Murilo 13:45 O senhor prefere essas paredes a mim
            * 19 de novembro
            Murilo 20:38 Tô indo aí. Quero pedir desculpa. Posso?
            E 20:41 Venha. Tem sopa. E tenho uma coisa para te contar antes que você leia no jornal`),
          chat('Beatriz, Editora Cais', `
            * 12 de novembro
            Beatriz 11:00 Doutor Aurélio, o conselho aprovou! Esperamos o arquivo final
            E 11:20 Sexta, dia 20, às 9h. Quero levar em mãos
            Beatriz 11:22 Pode mandar por e-mail também!
            E 11:30 Sou velho. Papel não some`),
          chat('Condomínio Solar', `
            * 19 de novembro
            Geraldo 12:00 Lembrando: assembleia hoje às 20h
            Zuleide 12:04 A sopa do seu Aurélio tá cheirando no corredor inteiro kkk
            Otto 19:02 Boa noite a todos. Não poderei ir. Dor nas costas
            Morador_702 21:18 ACABOU A LUZ
            Morador_702 21:19 Só no nosso prédio???
            Morador_904 21:25 Tem alguém subindo a escada com uma vela? Vi uma luz passar embaixo da minha porta
            Zuleide 21:36 GENTE`)),
        app('Fotos', 'fotos',
          foto('Recorte guardado', 'apagao-recorte', 'Foto de um recorte antigo, dobrado muitas vezes.', '2 nov, 03:12'),
          foto('Helena na varanda', 'apagao-helena', 'A esposa de Aurélio tocando na varanda, anos atrás.', 'álbum "Ela"'),
          foto('Xadrez de terça', 'apagao-xadrez', 'A última partida com Otto. Ele está de cachecol.', '10 nov, 20:15')),
        app('Notas', 'notas',
          doc('Para não esquecer', 'nota', `
            # Para não esquecer
            - remédio da tontura: 8h e 20h
            - trancar a varanda
            - a senha do notebook é o que ela tocava
            - levar o livro à editora na sexta, 9h
            - contar ao Murilo antes`),
          doc('Contas de 1998', 'nota', `
            # O que eu recebi
            80 mil, em duas vezes, dentro de uma caixa de peças de xadrez.
            Dei tudo a um orfanato em 2004. Não adiantou nada. Dinheiro sai, assinatura fica.`)),
        app('Gravador', 'ligacoes',
          audio('Memória 41, 16 de novembro', 'apagao-memoria', 'Aurélio, ditando o livro', 'Capítulo sete. Eu nunca fui desembargador. Não quis subir. Como é que sobe na vida um homem que mandou um inocente para a cadeia por oitenta mil? Eu fui juiz. Juiz, e basta. E quem me pagou... mora nove andares embaixo de mim.', 'Ele ditava o texto e depois digitava.')),
        app('Fechadura', 'casa',
          doc('Porta do 1102', 'tela', `
            # Porta inteligente (bateria: 82%)
            | 19 nov, 20h48 | Aberta por dentro |
            | 19 nov, 20h49 | Fechada |
            | 19 nov, 21h24 | Aberta por dentro |
            | 19 nov, 21h25 | Fechada |
            | 19 nov, 21h36 | Aberta por dentro |
            | 19 nov, 21h36 | Ficou encostada |
            Nenhuma tentativa de senha.`))
      ] },
    { id: 'note', nome: 'Notebook de Aurélio', tipo: 'notebook', envelope: 'e1', fundo: 'grafite', hora: '21:16', data: 'bateria: 64%',
      trava: { perg: 'Senha. Dica gravada por ele: o que ela tocava', resp: ['violoncelo', 'cello', 'chelo'], dica: 'A vizinha do 1101 falou da esposa dele e da varanda.' },
      apps: [
        app('O livro', 'notas',
          doc('Página 1', 'livro', `
            # O que eu não devia ter assinado
            Memórias de Aurélio Sampaio
            ---
            Há um número que eu digito todos os dias, ao acordar, no telefone, para nunca me esquecer. É o número do processo de Cosme Lira, com o ano no fim. Condenei esse homem em 1998. Ele era inocente, e eu sabia.
            Este livro não pede perdão. Só conta.`),
          doc('Sumário', 'livro', `
            # Sumário
            1. O filho do sapateiro
            2. A primeira toga
            3. Helena
            4. Um tribunal pequeno
            5. Os amigos importantes
            6. O fogo
            7. O preço (17 páginas)
            8. Vinte e oito anos
            ---
            Na pilha impressa, em cima da mesa, a perícia encontrou 7 capítulos. Pula do 6 para o 8.`)),
        app('Arquivos', 'arquivos',
          doc('Histórico de arquivos', 'tela', `
            # Atividade recente
            | 18 nov, 21h02 | capitulo7.doc enviado para "R. Lira" |
            | 19 nov, 19h10 | livro_completo.doc salvo |
            | 19 nov, 21h29 | capitulo7.doc apagado |
            | 19 nov, 21h30 | livro_completo.doc apagado |
            Observação do sistema: computador ligado na bateria desde 21h17.`),
          doc('Fila da impressora', 'tela', `
            # Impressora da sala
            | 17 nov, 16h40 | livro_completo.doc, 212 páginas | concluído |
            Nenhuma impressão depois disso.
            Estado em 19 nov, 21h17: sem energia. A impressora não tem bateria.`)),
        app('E-mail', 'email',
          chat('Seguradora Atlântica', `
            * 9 de novembro
            E 10:12 Escrevo para informar que houve fraude no seguro do Galpão 9, em 1998. Tenho provas e vou publicá-las no dia 20.
            Atlântica 15:30 Recebemos sua mensagem. Se confirmado, a empresa pedirá de volta o valor corrigido, hoje perto de R$ 9 milhões, ao beneficiário, Sr. Otto Bellucci.`),
          chat('Otto, assunto: seu parecer', `
            * 14 de novembro
            Otto 08:00 Segue o parecer que você pediu sobre a obra. Imprima aí, minha impressora anda riscando tudo.`))
      ] }
  ],
  pontos: [
    { perg: 'Quem matou Aurélio?', quem: 'otto|bellucci|subsindico|vizinho do 202|advogado', outros: ['murilo|filho', 'renata', 'geraldo|sindico', 'silas|porteiro', 'zuleide'], certo: 'Otto Bellucci, do 202, amigo antigo e subsíndico.', dicas: ['A vizinha ouviu Aurélio dizer: "Você? Entre, homem". Era alguém que ele conhecia bem.', 'Confiram, um por um, onde cada pessoa estava entre 21h24 e 21h36.'] },
    { perg: 'Como o prédio ficou sem luz, e o que o assassino ganhou com isso?', chave: ['desligou|desligad|disjuntor|casa de maquinas|chave geral|cortou a luz|apagou a luz|baixou', 'camera|escuro|elevador|ninguem (ver|visse)|sem ser vist|chave|nao ser vist|testemunh'], certo: 'Ele desligou o disjuntor geral com a chave de subsíndico, para apagar as câmeras e parar o elevador.', dicas: ['O porteiro disse que o disjuntor não queimou. Estava abaixado de dedo.', 'Só três pessoas têm a chave da casa de máquinas. E o que para de funcionar sem luz?'] },
    { perg: 'Por que a carta de despedida é falsa?', chave: ['carta|bilhete|despedida', 'impress|desembargador|juiz|risc|sem luz|sem energia|antes d(o|e) (apag|acab|a luz)|ja (estava|veio) pront'], certo: 'A carta fala do apagão, mas sem luz a impressora não funciona: ela já veio pronta. E Aurélio nunca foi desembargador.', dicas: ['A carta começa com "Agora que a luz se apagou". Como ela foi impressa?', 'Ouçam a Memória 41. Que título ele fez questão de dizer que nunca teve?'] },
    { perg: 'Que rastro liga o assassino ao 11º andar?', chave: ['cera|vela|cachecol|fio de la|la cinza|risco d(a|e) impress|impressora', 'azul|escada|cinza|202|otto|esposa|degrau|risc'], certo: 'A cera azul na escada, das velas que a esposa de Otto fazia. O fio de lã cinza e o risco da impressora também apontam para ele.', dicas: ['No 1102 a vela era branca. De que cor é a cera da escada?', 'Vejam a revista do bairro com a sala do 202.'] },
    { perg: 'Por que ele matou?', chave: ['1998|incendio|galpao|cosme|subor|propina|80 mil|sentenca|fraude|seguro|inocente', 'livro|capitulo|publi|revel|contar|terreno|venda|vender|milh|devolv|expo|memoria'], certo: 'O livro ia contar que ele pagou pela condenação de um inocente no incêndio de 1998. Isso derrubaria a venda do terreno, de R$ 4,2 milhões, e faria a seguradora cobrar tudo de volta.', dicas: ['Otto pediu a Aurélio que esperasse "pelo menos até sexta". O que aconteceria na sexta?', 'Leiam a cláusula 9 da venda do terreno.'] },
    { perg: 'O que sumiu do apartamento?', chave: ['capitulo (7|sete)|capitulo7|setimo capitulo|o preco|17 paginas'], certo: 'O capítulo 7 do livro, "O preço": as páginas impressas e os arquivos.', dicas: ['Comparem o sumário com a pilha de papel que a perícia encontrou.'] },
    { perg: 'Quem é Renata de verdade, e por que ela é inocente?', chave: ['filha|lira', 'onibus|terminal|pastel|cartao|14 (km|quilom)|longe|publicar|limpar o nome|saiu antes|nao estava'], certo: 'É filha de Cosme Lira, o homem condenado. Tinha motivo, mas estava a 14 quilômetros dali, no terminal, e queria o livro publicado.', dicas: ['Leiam a conversa dela com o juiz, em 6 de novembro.', 'O cartão de ônibus dela conta onde ela estava às 21h29.'] }
  ],
  final: { img: 'apagao-capa', som: ['apagao-final', 'Central, sexta-feira, 9h50', 'Detetives, chegamos no cartório dez minutos antes da assinatura. O Otto tava de terno, com o cachecol cinza no pescoço. Na casa dele, tinha uma caixa de velas azuis e, embaixo dela, dezessete páginas. Ele não teve coragem de queimar. E a Renata já tinha a cópia no e-mail. O livro sai. Com o nome do pai dela na dedicatória.'],
    txt: 'Otto Bellucci mandou incendiar o próprio galpão em 1998 para receber o seguro. Dois operários morreram. Ele pagou 80 mil ao juiz Aurélio para condenar o vigia Cosme Lira, que morreu preso.\nQuando soube que o livro contaria tudo na sexta, justamente no dia em que venderia o terreno, Otto escreveu a carta em casa, na impressora que risca o papel. Às 21h17, desceu à casa de máquinas com a chave de subsíndico e desligou o prédio. Subiu nove andares com uma das velas azuis da esposa. Aurélio abriu a porta para o amigo. Otto pegou o capítulo 7, apagou os arquivos às 21h29, abriu a varanda e empurrou o juiz.\nA carta falava do apagão, só que, sem luz, a impressora de Aurélio não teria como imprimi-la. E um juiz que nunca aceitou ser desembargador não assinaria assim.\nMurilo leu a última mensagem do pai no elevador: "Tem sopa". Ele e Renata lançaram o livro juntos.' }
};
