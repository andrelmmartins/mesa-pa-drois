import { doc, foto, audio, chat, app } from './forma.js';
export default {
  id: 'botija', titulo: 'A Botija do Capitão Brasa', nivel: 4, min: [100, 120],
  resumo: 'Um historiador aparece morto na boca de uma gruta, com marca de cobra na perna. Ele tinha acabado de achar um tesouro enterrado há quase cem anos.',
  abertura: 'Sábado, 17 de outubro. Um vaqueiro encontra o professor Heitor Quental, 52 anos, morto na entrada da Gruta do Morcego, em São Serafim do Cariri. Na perna direita há dois furos. Todo mundo diz a mesma coisa: cascavel. Heitor passou quatro anos procurando a botija do Capitão Serafim Brasa, cangaceiro que enterrou alguma coisa antes de morrer. Na véspera, ele escreveu para cinco pessoas: "Achei. E não é ouro". Uma delas não gostou da notícia.',
  som: ['botija-vaqueiro', 'O vaqueiro que achou o corpo', 'Doutor, eu conheço cobra desde menino. Cascavel avisa, doutor. E ali não tinha rastro de cobra, não tinha rastro era de nada! O homem tava deitadinho, de braço cruzado, feito santo em altar. Cobra não arruma defunto, não senhor.'],
  recado: 'Boa tarde, detetives. A prefeitura quer enterrar o professor hoje como acidente. O vaqueiro me ligou chorando e disse uma coisa que não sai da minha cabeça: cobra não arruma defunto. São três envelopes. Dois deles só abrem para quem pensar como o Capitão.',
  pessoas: [['Laís Andrade', 38, 'Professora. Dividia a pesquisa com Heitor e brigava pelo crédito.', 0], ['Carlo Ventresca', 63, 'Antiquário italiano. Compra peças antigas sem fazer pergunta.', 3], ['Tião Gavião', 55, 'Guia das trilhas. Conhece cada pedra e cada cobra da região.', 5], ['Ivone Telles', 46, 'Veterinária. Dona da Fazenda Santa Brasa.', 2], ['Damiana Brasa', 29, 'Cordelista. Lidera a associação do Sítio Brasa.', 4], ['Padre Bento', 70, 'Guarda os livros antigos da paróquia.', 1]],
  envelopes: [
    { id: 'e1', tit: 'Envelope 1', sub: 'A gruta e a cobra', itens: [
      doc('Boletim de ocorrência', 'oficio', `
        # Delegacia de São Serafim do Cariri
        Boletim 318, 17 de outubro, 7h15
        | Vítima | Heitor Quental, 52 anos, historiador |
        | Local | Entrada da Gruta do Morcego |
        | Encontrado por | Vaqueiro, às 6h40 |
        Dois furos na perna direita, acima da bota. Celular no bolso. Mochila ao lado, fechada, com água e lanterna desligada.
        A trilha até a gruta tem 2 quilômetros de barro vermelho. Choveu na sexta à tarde.
        ^ Acidente com cobra`),
      foto('As botas', 'botija-botas', 'Botas da vítima, fotografadas no necrotério. A sola está limpa e seca.'),
      doc('Primeiro exame', 'oficio', `
        # Posto de Saúde, exame inicial
        | Hora da morte | Entre 21h e 22h de sexta-feira |
        | Causa | Veneno de cascavel |
        Dois furos, um ao lado do outro, a 4 centímetros de distância. Os dois têm a mesma profundidade e a mesma direção.
        Quase não há inchaço em volta.
        Anotação do médico: "Nunca vi mordida tão certinha".`),
      doc('Cordel: A Botija do Capitão', 'cordel', `
        # A Botija do Capitão Brasa
        versos de Damiana Brasa, aprendidos com a bisavó
        ---
        Um homem marcado de bala e espinho
        Mandou enterrar o que tinha guardado
        Bem longe da serra, bem longe do ninho
        Um pote de barro com pano amarrado
        Zangou-se com quem lhe roubou o caminho
        E disse: quem lê o começo, sozinho,
        Irá pela letra, de lado a lado
        Resposta não fala, mas fica plantada
        Onde a sombra é doce e a terra é sagrada
        ---
        No ano de mil novecentos e trinta e dois
        fechou-se a botija, e a morte veio depois.`),
      doc('Depoimento de Laís', 'depoimento', `
        # Laís Andrade, professora
        "Quatro anos de pesquisa, e ele ia publicar só com o nome dele. Eu disse que ele ia engolir aquele livro. Disse, sim, na frente do hotel inteiro.
        Na sexta à noite, dei aula pela internet, do quarto do hotel, das oito às dez. Trinta e dois alunos me viram.
        Ele não ia para a gruta. A gruta foi descartada em março! A botija nunca esteve lá."`),
      doc('Depoimento de Carlo', 'depoimento', `
        # Carlo Ventresca, antiquário
        "Io? Sou um amante da história, signore. Vim ver a paisagem.
        O professore tinha um punhal que me interessava, sì. Ofereci um preço honesto. Ele recusou. Pazienza.
        Na sexta de noite, eu jantava na pensão da dona Lourdes. Comi buchada. Passei a noite inteira arrependido, a dona Lourdes é testemunha."`),
      doc('Depoimento de Tião', 'depoimento', `
        # Tião Gavião, guia
        "Eu levava o professor para todo canto. Na sexta ele me dispensou. Disse que tinha hora marcada com gente importante e que depois me contava.
        De noite eu estava na novena, na casa de comadre Nenê. Puxei o terço.
        Cascavel não vai na boca daquela gruta, não. Ali é morcego demais e pedra fria. Ela gosta é de sol."`),
      doc('Depoimento de Ivone', 'depoimento', `
        # Ivone Telles, veterinária e fazendeira
        "O professor Heitor era bem-vindo na fazenda. Ele me pediu para cavar perto do açude, e eu deixei, em setembro.
        Na sexta? Não, na sexta ele não esteve comigo. Fechei a clínica às cinco e fui dormir cedo. Eu acordo às quatro para tirar leite.
        Uma tragédia. Mas quem anda no mato de noite sabe o risco que corre."`),
      doc('Depoimento de Damiana', 'depoimento', `
        # Damiana Brasa, cordelista
        "O Capitão era meu bisavô. Aqui no sítio somos catorze famílias, e a gente planta numa beirada de terra que dizem que não é nossa.
        O professor veio me ver na quinta, tremendo de alegria. Disse assim: "Damiana, a terra é de vocês, e eu posso provar". Não quis falar mais, para não me pôr em perigo.
        Eu estava ensaiando com o grupo de coco na sexta, na praça. A cidade toda viu."`),
      doc('Bilhete na recepção do hotel', 'manuscrito', `
        ~ Professore Quental,
        ~ trezentos mil pelo punhal e pelo que mais houver dentro do pote.
        ~ Sem papel, sem recibo, sem pergunta. Saio do Brasil no domingo.
        ~ C. V.`)
    ] },
    { id: 'e2', tit: 'Envelope 2', sub: 'A botija aberta', trava: { perg: 'O cordel esconde o lugar da botija. Debaixo de que árvore ela estava enterrada?', resp: ['umbuzeiro'], dica: 'O verso avisa: "quem lê o começo, sozinho, irá pela letra". Leiam só a primeira letra de cada verso.' }, itens: [
      foto('O pote embaixo do umbuzeiro', 'botija-pote', 'A polícia cavou onde o cordel mandava. Havia terra mexida de poucos dias. Dentro do pote: um punhal, moedas sem valor e uma caderneta enrolada em couro.'),
      foto('A última página da caderneta', 'botija-caderneta', 'Escrita pelo Capitão em 1932. As linhas finais estão em código.'),
      doc('A regra do Capitão', 'manuscrito', `
        ~ Para quem souber ler:
        ~ Escrevi os nomes com medo, e por isso cada letra fugiu um passo para a frente.
        ~ Faça cada uma voltar um passo, e o ladrão aparece.
        ~ S. Brasa, 1932`),
      doc('Segundo exame', 'oficio', `
        # Laboratório Central
        | Veneno | De cascavel, confirmado |
        | No sangue | Xilazina, dose alta |
        | Nos furos | Corte em bisel, de agulha grossa |
        Xilazina é sedativo de cavalo e boi. Não se vende em farmácia de gente.
        A vítima estava desacordada quando o veneno entrou. Isso explica por que não há sinal de luta nem de corrida.
        > Dr. Emanuel Prata`),
      doc('Centro de Estudo de Serpentes', 'oficio', `
        # Parecer
        Uma cascavel adulta deixa furos a cerca de 2 centímetros um do outro, inclinados, quase nunca iguais. O inchaço aparece na maioria dos casos.
        Os furos da vítima estão a 4 centímetros, retos e iguais. Nenhuma cobra da região faz isso.
        Veneno puro se consegue de duas formas: com a cobra mordendo ou extraído por alguém com licença. Na região, há um único serpentário licenciado.`),
      doc('Hotel Serra Bonita', 'tela', `
        # Registro da rede do hotel, 16 de outubro
        | Quarto 8, L. Andrade | Aula ao vivo, 20h01 às 22h07 |
        | Alunos ligados | 32 |
        A gravação mostra Laís o tempo todo. Às 21h15 ela diz: "O professor Heitor manda um abraço, ele está numa reunião".`)
    ] },
    { id: 'e3', tit: 'Envelope 3', sub: 'A terra e o vento', trava: { perg: 'Decifrem a última página da caderneta. Qual é o sobrenome do coronel?', resp: ['Telles', 'Teles'], dica: 'Voltem cada letra um passo no alfabeto: B vira A, C vira B. O nome é a segunda palavra do código.' }, itens: [
      doc('Ventos do Cariri S.A.', 'oficio', `
        # Contrato de uso da terra para energia eólica
        | Dona da terra | Ivone Telles, Fazenda Santa Brasa |
        | Prazo | 20 anos |
        | Valor total | R$ 12.000.000,00 |
        | Assinatura | Segunda-feira, 19 de outubro, 9h |
        Cláusula 4: a empresa desiste do contrato se houver qualquer dúvida sobre quem é o dono da terra.
        > Falta assinar`),
      doc('Escritura de 1933', 'oficio', `
        # Cartório de São Serafim
        "O Sítio Brasa, com suas casas e roçados, passa ao Coronel Aristides Telles, por venda de Serafim Brasa e mais treze famílias, em 4 de março de 1933."
        Assinam, com o polegar, os catorze vendedores.
        ---
        Anotação de Padre Bento, no livro da paróquia: "Serafim Brasa foi enterrado em 11 de novembro de 1932. Que Deus o tenha".`),
      doc('Serpentário Santa Brasa', 'oficio', `
        # Licença ambiental 77/2021
        | Responsável | Ivone Telles, veterinária |
        | Animais | 22 cascavéis |
        | Finalidade | Extração de veneno para produção de soro |
        Última entrega ao laboratório: 14 de outubro. Faltaram 2 frascos na contagem. Justificativa: "quebraram".`),
      foto('Armário da clínica', 'botija-armario', 'Clínica veterinária da Fazenda Santa Brasa, fotografada com ordem do juiz. Há seringas grossas, frascos e um espaço vazio na prateleira dos sedativos.'),
      foto('Posto Cariri, 22h12', 'botija-posto', 'Sexta-feira. Caminhonete branca com o desenho de uma cascavel na porta, na estrada que leva à gruta. Tem alguém deitado no banco de trás, coberto com lona.'),
      doc('Pensão da dona Lourdes', 'depoimento', `
        # Dona Lourdes, dona da pensão
        "O gringo comeu duas buchadas, contra o meu conselho. Das oito da noite até de manhã, ele não saiu do banheiro. Eu fiz chá, eu rezei, eu mandei chamar o doutor às dez e meia. Quem ouviu aquilo não esquece."`),
      doc('Alfândega, mala de Carlo', 'oficio', `
        # Apreensão no aeroporto, 18 de outubro
        Passageiro: Carlo Ventresca. Na mala, embrulhados em cuecas:
        - 1 imagem de santo do século 18, furtada de uma igreja em agosto
        - 3 esporas de prata
        - 1 mapa da região, com anotações
        O punhal do Capitão não estava com ele.
        ^ Contrabando`),
      doc('Carta da advogada', 'carta', `
        Dra. Ivone,
        Respondendo à sua pergunta de quinta-feira: sim. Se existir um documento de 1932 provando que as terras foram tomadas, a escritura do seu avô cai. A fazenda volta para os descendentes, e o contrato com a eólica acaba no mesmo dia.
        Recomendo conversar com o professor antes de segunda.
        > Dra. Míriam Lobo, 16 de outubro, 8h20`)
    ] }
  ],
  aparelhos: [{ id: 'cel', nome: 'Celular de Heitor', envelope: 'e1', fundo: 'sertao', hora: '06:40', data: 'sábado, 17 de outubro',
    trava: { perg: 'Senha de 4 números', num: 4, resp: ['1932'], dica: 'Ele só pensava nisso há quatro anos: o ano em que a botija foi fechada. Está no fim do cordel.' },
    apps: [
      app('Papo', 'conversas',
        chat('Laís', `
          * 12 de outubro
          Laís 19:02 Vi a capa. "Heitor Quental". E eu sou o quê, a nota de rodapé?
          E 19:20 É só um rascunho da editora
          Laís 19:21 Eu vou fazer você engolir esse livro folha por folha
          * 15 de outubro
          E 16:48 Achei. E não é ouro. Teu nome vai na capa, primeiro que o meu
          Laís 16:50 O quê?? Onde??
          E 16:51 Onde a gente devia ter olhado desde o começo. No começo, Laís. No começo!
          * 16 de outubro
          E 18:40 Vou conversar com a dona da terra. Ela merece saber por mim
          Laís 18:42 Não vai sozinho
          E 18:43 É uma veterinária, não uma onça`),
        chat('Ivone Telles', `
          * 20 de setembro
          Ivone 10:00 Pode cavar perto do açude, professor. Só não assuste minhas vacas rs
          * 15 de outubro
          E 16:52 Dra. Ivone, achei. E não é ouro. Preciso falar com a senhora
          Ivone 17:30 Que maravilha! O que é?
          E 17:41 A verdade sobre o seu avô. Sinto muito
          * 16 de outubro
          Ivone 11:15 Professor, venha hoje às 19h30 na clínica. Traga o que achou. Tomamos um café e resolvemos como gente civilizada
          E 11:20 Vou. A caderneta deixei no lugar dela, por segurança. Levo as fotos
          Ivone 11:21 No lugar dela?
          E 11:22 Onde ficou 94 anos sem ninguém achar`),
        chat('Carlo V.', `
          * 14 de outubro
          Carlo 20:10 @botija-carlo|Professore Quental, buonasera. Eu sou um homem paciente, ma la pazienza tem um preço. Trezentos mil, em dinheiro, pelo punhal. O senhor assina nada, eu pergunto nada. No meu paese, quando um amico faz uma oferta assim... é falta de educação dizer não.
          E 20:32 Isso é patrimônio público, não é mercadoria
          Carlo 20:33 Tudo é mercadoria, professore. Até o silêncio`),
        chat('Tião Gavião', `
          * 16 de outubro
          Tião 13:05 Professor, a chuva vai pegar a trilha da gruta. Amanhã aquilo é barro até o joelho
          E 13:10 Não vou pisar na gruta nunca mais, Tião. Hoje tenho hora marcada
          Tião 13:12 @botija-tiao|Professor, o senhor abra o olho, visse? Eu tava na bodega e ouvi conversa. Tem gente graúda perguntando do senhor. Aqui no Cariri, meu patrão, quem mexe com terra dos outros amanhece com a boca cheia de formiga.
          E 13:15 Fica tranquilo, meu amigo`),
        chat('Damiana', `
          * 15 de outubro
          E 16:49 Damiana, achei. E não é ouro. É muito melhor
          Damiana 16:55 Meu bisavô não mentia!
          E 17:02 Não mentia e sabia escrever. Guarda bem teu cordel. Ele é o mapa`)),
      app('Fotos', 'fotos',
        foto('O punhal', 'botija-punhal', 'Fotografado no local e devolvido ao pote.', '15 out, 15:20'),
        foto('Caderneta, lista das famílias', 'botija-lista', 'Página com os nomes das catorze famílias, na letra do Capitão.', '15 out, 15:26'),
        foto('Café na clínica', 'botija-cafe', 'Última foto do rolo. Uma xícara com o desenho de uma cascavel.', '16 out, 19:52')),
      app('Trilha', 'mapa',
        doc('Percurso de 16 de outubro', 'tela', `
          # Trilha, registro automático
          | 19h10 | Saída do Hotel Serra Bonita | a pé, 5 km/h |
          | 19h38 | Fazenda Santa Brasa, clínica | parado |
          | 21h58 | Saída da fazenda | 46 km/h |
          | 22h12 | Posto Cariri | 40 km/h |
          | 22h25 | Fim da estrada da gruta | 6 km/h |
          | 22h41 | Entrada da gruta | parado |
          Passos dados hoje depois das 19h40: 0`)),
      app('Gravador', 'ligacoes',
        audio('Diário de campo 212', 'botija-diario', 'Heitor, na quinta-feira', 'Quinze de outubro, três e meia da tarde. Laís, você tinha razão. Era um acróstico. Um acróstico! A gente cavou quatro anos, e a resposta tava impressa num folheto de dois reais. O que tem nesse pote não vale um centavo no antiquário. Mas vale a terra de catorze famílias.', 'Ao fundo, vento e cabras.')),
      app('Notas', 'notas',
        doc('O que eu sei', 'nota', `
          # O que eu sei
          - O coronel tomou o sítio e disse que comprou
          - A venda é de 1933. O Capitão morreu quando??? Ver com Padre Bento
          - Defunto não assina escritura
          - Quem perde com isso? Só uma pessoa`),
        doc('Comprar', 'nota', `
          # Comprar
          - pilha
          - rapadura para a Laís (pedido de paz)
          - cadeado para a mochila`))
    ] }],
  pontos: [
    { perg: 'Quem matou o professor Heitor?', quem: 'ivone|telles|veterinari|fazendeira|dona da (terra|fazenda)', outros: ['lais', 'carlo|italiano|antiquario', 'tiao|gaviao|guia', 'damiana', 'padre|bento'], certo: 'Ivone Telles, veterinária e dona da Fazenda Santa Brasa.', dicas: ['Ivone disse que Heitor não esteve com ela na sexta. O celular dele concorda?', 'Vejam a última foto do rolo e o percurso no aplicativo Trilha.'] },
    { perg: 'Como ele morreu de verdade?', chave: ['injet|injec|seringa|agulha|aplic', 'veneno|xilazina|sedativ|dopad|dopou|anestes|sedou'], certo: 'Foi sedado com xilazina no café e recebeu veneno de cascavel com uma seringa. Nenhuma cobra o mordeu.', dicas: ['Os furos são retos, iguais e estão longe demais um do outro.', 'O segundo exame achou um sedativo de cavalo e marca de agulha.'] },
    { perg: 'Onde ele morreu, e como se sabe disso?', chave: ['clinica|fazenda|santa brasa', 'bota|passos|trilha|gps|percurso|barro|celular|caminhonete|posto|levad|carreg|transport|xicara|cafe'], certo: 'Na clínica da fazenda. O celular parou lá às 19h38 e só saiu às 21h58, de carro e sem dar nenhum passo. As botas estão limpas, e a trilha era só barro.', dicas: ['Choveu, e a trilha da gruta era barro puro. Como estão as botas dele?', 'O aplicativo Trilha conta os passos. Quantos ele deu depois das 19h40?'] },
    { perg: 'Onde estava a botija?', chave: ['umbuzeiro|umbu'], certo: 'Debaixo do umbuzeiro. As primeiras letras do cordel formam a palavra.', dicas: ['Leiam a primeira letra de cada verso do cordel.'] },
    { perg: 'O que a caderneta prova?', chave: ['terra|sitio|fazenda|escritura|roca', 'roub|tom(ou|ada|adas)|gril|fals|coronel|aristides|avo|catorze|14|familias'], certo: 'Que o coronel Aristides Telles, avô de Ivone, tomou a terra das catorze famílias. A escritura é falsa: o Capitão "assinou" quatro meses depois de morto.', dicas: ['Decifrem a última página: cada letra volta um passo.', 'Comparem a data da escritura com a data em que o Capitão foi enterrado.'] },
    { perg: 'Por que a morte tinha que acontecer antes de segunda-feira?', chave: ['eolic|vento|contrato|12 milho|doze milho|energia|torre'], certo: 'Na segunda, Ivone assinaria um contrato de R$ 12 milhões com a empresa de energia eólica, que desistiria se houvesse dúvida sobre a terra.', dicas: ['O que estava marcado para segunda-feira, 19 de outubro, às 9h?'] },
    { perg: 'O que o antiquário italiano fazia de errado, já que não matou ninguém?', chave: ['contraband|furt|roubad|trafic|ilegal|ilicit|desvi', 'santo|imagem|peca|antig|antiguidade|espora|obra|igreja|patrimonio|historic|arte|mala'], certo: 'Contrabandeava peças antigas, como a imagem de santo furtada de uma igreja.', dicas: ['Vejam o que a alfândega achou na mala dele no domingo.'] }
  ],
  final: { img: 'botija-folheto', som: ['botija-final', 'Central, segunda-feira, 9h30', 'Detetives, a caneta tava na mão dela quando a gente entrou. Ela perguntou se podia pelo menos terminar o café. Na caminhonete tinha barro da gruta e um botão da camisa do professor. Hoje de tarde, a Damiana leu um cordel novo na praça. O último verso é dele: a terra é de vocês, e eu posso provar.'],
    txt: 'Em 1932, o coronel Aristides Telles tomou as terras do Sítio Brasa. O Capitão Serafim escreveu tudo numa caderneta e a enterrou debaixo do umbuzeiro. Meses depois da morte dele, apareceu uma escritura "assinada" pelo defunto.\nHeitor decifrou o cordel na quinta-feira. Por respeito, quis contar primeiro a Ivone, neta do coronel. Ela tinha um contrato de 12 milhões para assinar na segunda.\nNa clínica, serviu café com sedativo de cavalo. Com ele desacordado, aplicou o veneno que tirava das próprias cobras, com duas agulhadas para parecer mordida. Às 21h58, pôs o corpo na caminhonete e o deixou na gruta. Arrumou os braços dele. Esqueceu que as botas estavam limpas e que o celular contava passos.\nA caderneta foi para o museu da cidade. As catorze famílias receberam a terra de volta, e hoje são elas que decidem se o vento pode girar ali. O livro saiu com dois nomes na capa. O de Laís vem primeiro.' }
};
