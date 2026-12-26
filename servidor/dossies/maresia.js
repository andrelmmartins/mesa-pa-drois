import { doc, foto, audio, chat, app } from './forma.js';
export default {
  id: 'maresia', titulo: 'Maresia', nivel: 5, min: [120, 150],
  resumo: 'Uma chef morre na cozinha do próprio restaurante. Dois anos antes, um garçom morreu na mesma casa. A cidade acha que foi azar.',
  abertura: 'Noite de sexta, 5 de junho. O Maresia serve o último jantar antes de fechar para reforma. À 1h10, a chef Vivian Noronha, 44 anos, é encontrada de bruços na câmara fria, com o rosto dentro de uma caixa de gelo. O laudo rápido diz afogamento. Em 2024, na mesma casa, o garçom Ruan Pires caiu na escada do depósito e morreu. Ninguém nunca juntou as duas coisas. Vocês vão.',
  som: ['maresia-saleiro', 'Chamada perdida para o salão, 0h58', 'Rafa, é a Vivian. Desce aqui na câmara fria agora, e vem sozinha. Eu achei. Tava na terceira caixa, onde ninguém olha. A gente tinha razão sobre o menino... [pausa] Quem é? Quem tá aí?',
  ],
  recado: 'Detetives, boa noite. Duas mortes, dois anos de diferença, mesma cozinha. Ou essa casa dá azar, ou alguém está limpando a própria sujeira. Quero quem matou a chef, como, por quê, e o que isso tem a ver com o garçom de 2024. São três envelopes. Escrevam aqui a teoria completa.',
  pessoas: [['Rafaela Pires', 31, 'Gerente de salão. Irmã do garçom Ruan.', 4], ['Dante Mesquita', 48, 'Sócio investidor. Pôs o dinheiro e cobra retorno.', 3], ['Yuri Kasai', 36, 'Sous-chef. Esperava a vaga de chef há anos.', 1], ['Norma Quirino', 57, 'Copeira há 19 anos. Vê tudo e fala pouco.', 2], ['Benício Alencar', 40, 'Crítico de gastronomia. Destruiu o restaurante na imprensa.', 5], ['Sandrine Vilela', 29, 'Confeiteira. Era namorada de Ruan.', 0]],
  envelopes: [
    { id: 'e1', tit: 'Envelope 1', sub: 'A última noite do Maresia', itens: [
      doc('Boletim de ocorrência', 'oficio', `
        # Delegacia do 7º Distrito
        Boletim 2208, 6 de junho, 2h40
        | Vítima | Vivian Noronha, 44 anos, chef |
        | Local | Câmara fria do Maresia |
        | Encontrada por | Rafaela Pires, à 1h10 |
        A porta da câmara fria é pesada e abre pelos dois lados. Não tem tranca.
        A vítima estava de bruços, com o rosto dentro de uma caixa de gelo derretendo. Jaleco com o nome bordado.
        A cozinha estava vazia: a equipe tinha subido às 0h45, para o brinde de despedida no terraço.
        ^ Acidente`),
      doc('Exame do corpo', 'oficio', `
        # Instituto de Perícia
        | Hora da morte | Entre 0h50 e 1h10 |
        | Causa | Afogamento em água gelada |
        | Nos pulmões | Água doce com sal grosso e cloro de gelo industrial |
        Na nuca, marca larga de pressão, sem unha, compatível com antebraço.
        Fratura antiga no punho direito, de 2024, mal consolidada.
        Debaixo da unha do indicador: fiapo de tecido preto com fio prateado.
        > Dra. Selma Couto, perita`),
      foto('A câmara fria', 'maresia-camara', 'Prateleiras de inox, caixas de gelo empilhadas, uma bancada. Na terceira caixa da esquerda, a tampa está fora do lugar e falta um saco plástico.'),
      doc('Depoimento de Rafaela', 'depoimento', `
        # Rafaela Pires, gerente
        "Ela me ligou à 0h58. Eu estava no terraço, com barulho de gente, e não ouvi o telefone. Quando vi a chamada perdida, desci correndo.
        Meu irmão morreu aqui em 2024, e eu continuo trabalhando nesta casa. As pessoas acham estranho. Eu fiquei porque eu não acredito que ele caiu daquela escada bêbado. Ruan não bebia.
        A Vivian era a única que me escutava. Nessas últimas semanas ela andava procurando alguma coisa, e não dizia o quê."`),
      doc('Depoimento de Yuri', 'depoimento', `
        # Yuri Kasai, sous-chef
        "Estava no terraço, com todo mundo, servindo o espumante. Depois fui à adega pegar mais duas garrafas, cinco minutos no máximo.
        Sim, eu queria ser chef. Quem não quer? Mandei currículo para o Porto Velho Gastronômico, pode conferir.
        Vivian era dura comigo. Dura com todo mundo. Ela gritava, mas era a melhor cozinheira que eu já vi."`),
      doc('Depoimento de Dante', 'depoimento', `
        # Dante Mesquita, sócio
        "Pus 1,8 milhão nesta casa. A reforma era minha ideia: a Vivian queria cozinha de autor, e eu queria mesa cheia.
        Estávamos brigando, não vou esconder. Sobre dinheiro, sempre.
        À meia-noite e meia eu estava no estacionamento, ao telefone com meu contador. Passei um bom tempo lá, pode ver no meu celular.
        Olha, a cozinha é perigosa. Piso molhado, faca, fogo. Todo ano morre gente em cozinha."`),
      doc('Depoimento de Norma', 'depoimento', `
        # Norma Quirino, copeira
        "Dezenove anos aqui. Já vi muita coisa.
        Eu vi o moço descer, sim. Não vi a cara, vi as costas. Terno escuro, daqueles que brilham na luz. Desceu às onze e pouco com uma caixa e subiu depois sem ela.
        Não, não era do Yuri, Yuri andava de jaleco. Eu falo o que eu vi, doutor. O resto é invenção."`),
      doc('Depoimento de Benício', 'depoimento', `
        # Benício Alencar, crítico
        "Comi aqui em 2024 e escrevi que a cozinha era desonesta. Mantenho cada palavra.
        Nesta sexta eu voltei, convidado para a despedida. Saí à meia-noite e quinze, antes do brinde. Odeio brinde.
        Ruan? Era um garçom que me serviu mal uma vez. Não guardo nome de garçom."`),
      doc('Depoimento de Sandrine', 'depoimento', `
        # Sandrine Vilela, confeiteira
        "Eu namorava o Ruan. Ele morreu, e eu continuei nesta cozinha porque é o que eu sei fazer. Faço a sobremesa que ele gostava até hoje.
        Na sexta, saí às 23h40, de bicicleta. Minha mãe estava com febre, posso mostrar as mensagens.
        O Ruan tinha descoberto alguma coisa na casa. Ele me disse: "Sandy, essa gente mexe com coisa que não é comida". Eu achei que era briga de cozinha."`),
      foto('Terraço, 0h47', 'maresia-terraco', 'Foto publicada por um funcionário. Quatorze pessoas, taças erguidas. Dá para ver quem está ali.'),
      doc('A reforma', 'oficio', `
        # Alvará de obras
        | Obra | Reforma do Maresia |
        | Início | 8 de junho |
        | Serviços | Piso novo, derrubada de parede, nova câmara fria |
        | Valor | R$ 740.000,00 |
        A câmara fria atual seria desmontada e o depósito, aterrado.`)
    ] },
    { id: 'e2', tit: 'Envelope 2', sub: 'O garçom de 2024', trava: { perg: 'A chef dizia ter achado "na terceira caixa". A terceira caixa de quê, na câmara fria?', resp: ['gelo', 'caixa de gelo'], dica: 'Leiam de novo a ligação dela e a foto da câmara fria: uma caixa está com a tampa fora do lugar.' }, itens: [
      doc('Inquérito de 2024, arquivado', 'oficio', `
        # Morte de Ruan Pires, 22 anos, garçom
        | Data | 11 de março de 2024, 23h50 |
        | Local | Escada do depósito do Maresia |
        | Causa | Traumatismo craniano por queda |
        No sangue: 2,1 g/l de álcool. A família contestou: Ruan não bebia, por causa de remédio.
        O celular dele nunca foi encontrado.
        Depoimento de D. Mesquita, folha 14: "O rapaz bebeu na festa da casa. Eu mesmo vi."
        ^ Arquivado em 2024`),
      doc('O que Vivian guardava', 'oficio', `
        # Saco plástico lacrado, achado atrás da terceira caixa de gelo
        - 1 celular antigo, com a tela rachada, sem bateria
        - 1 crachá do Maresia com o nome RUAN
        - 1 bilhete com a letra de Vivian`),
      doc('Bilhete de Vivian', 'manuscrito', `
        ~ Se acharem isto e eu não estiver aqui:
        ~ o celular é do Ruan. Estava no fundo do freezer velho, embaixo do gelo, há dois anos.
        ~ Ele não caiu. Ele viu.
        ~ A senha é o aniversário da Sandrine. Ela sabe.
        ~ V.`),
      doc('Laudo do celular do Ruan', 'oficio', `
        # Perícia digital
        Aparelho recuperado e carregado. Última atividade: 11 de março de 2024, 23h41.
        A memória tem 3 vídeos, 1 conversa e o registro de uma chamada não atendida.
        Senha aberta com a data informada no bilhete.
        O aparelho ficou dois anos dentro de gelo, o que preservou a memória.`),
      doc('Exame do sangue de Ruan, 2024', 'oficio', `
        # Reexame pedido agora
        O sangue guardado de 2024 foi testado de novo.
        | Álcool | 2,1 g/l |
        | Conteúdo do estômago | Sem resto de bebida |
        Conclusão: o álcool não foi bebido. Foi colocado depois, direto no sangue.
        > Dr. Emanuel Prata`),
      doc('Hospital São Lucas, 2024', 'oficio', `
        # Atendimento de 12 de março de 2024, 2h10
        Paciente: Vivian Noronha. Fratura no punho direito.
        Relato da paciente: "Prendi a mão na porta da câmara fria".
        Observação da enfermeira: "A paciente chorava muito e repetia que precisava voltar ao trabalho. Chegou acompanhada por um homem de terno, que falou por ela".`),
      foto('Terno de Dante', 'maresia-terno', 'Apreendido na casa dele. Terno escuro com fio prateado na trama. No punho esquerdo falta um pedaço de tecido, arrancado.'),
      doc('Contas do Maresia', 'extrato', `
        # Movimento do caixa, resumo de 3 anos
        | Jantares servidos por mês | cerca de 900 |
        | Entradas em dinheiro | 61% do total |
        Em restaurantes parecidos, dinheiro vivo fica perto de 15%.
        Fornecedor "Atlântico Pescados Ltda": R$ 148.000 por mês, sempre no dia 5, em dinheiro.
        A empresa existe no papel, tem um galpão vazio e nunca comprou peixe de ninguém.`)
    ] },
    { id: 'e3', tit: 'Envelope 3', sub: 'Quem mandou', trava: { perg: 'A chef gravou a confissão num arquivo. Qual é o nome do arquivo?', resp: ['memoria 11', 'memoria11', 'memória 11', '11'], dica: 'Procurem no gravador do celular dela. O número é o dia em que Ruan morreu.' }, itens: [
      doc('Atlântico Pescados', 'oficio', `
        # Receita Federal, resposta
        | Sócio administrador | Dante Mesquita |
        | Sócia | Lucimar Mesquita, mãe, 81 anos |
        | Funcionários | Nenhum |
        | Notas emitidas | Só para o Maresia |
        Dinheiro recebido do Maresia entra, vira transferência para três empresas de fachada e volta como "lucro".
        Isso é lavagem de dinheiro. Alguém precisava que o Maresia parecesse vender muito mais do que vende.`),
      doc('Dívida de Dante', 'extrato', `
        # Banco Litoral, conta de Dante Mesquita
        | Dívida com a agiotagem Prado | R$ 2.400.000,00 |
        | Último pagamento | 4 de junho |
        | Aviso do gerente | "Garantia: as cotas do restaurante" |
        O seguro de vida da chef, feito pela sociedade, paga R$ 3 milhões ao sócio sobrevivente.
        O contrato diz: só vale se a morte acontecer enquanto o restaurante estiver aberto. Depois da reforma, começaria um contrato novo.`),
      doc('Celular de Dante', 'tela', `
        # Registro da operadora, 5 e 6 de junho
        | 0h31 | Chamada para o contador | 4 min |
        | 0h35 a 1h22 | Nenhuma chamada |
        | 1h24 | Chamada para "Prado" | 1 min |
        A antena usada em todas as conexões é a mesma que atende o restaurante e o estacionamento. Não dá para dizer em qual dos dois ele estava.`),
      foto('Lixo do estacionamento', 'maresia-lixo', 'Sacola encontrada na caçamba, na manhã de sábado: um saco plástico vazio igual ao do depósito, luvas de cozinha molhadas e um botão prateado.'),
      doc('Crítica de 2024', 'jornal', `
        # Maresia: peixe fresco, contas estranhas
        por Benício Alencar
        "Comi um robalo irretocável. Também vi, da minha mesa, um salão com dez pessoas e uma fila de notas que não para de sair. Alguém aqui está vendendo mais jantares do que serve.
        A chef cozinha com honestidade. A casa, não."`),
      doc('Depoimento de Benício, segunda vez', 'depoimento', `
        # Benício Alencar
        "Depois daquele texto, recebi uma visita. Educada. O homem disse que meu filho estudava num colégio muito bom e que seria uma pena ele mudar de escola.
        Nunca mais escrevi sobre o Maresia. Virei crítico de padaria.
        Sou covarde, não sou assassino. Saí à meia-noite e quinze, e o manobrista me viu."`),
      doc('Manobrista', 'depoimento', `
        # Edvaldo, manobrista
        "O crítico saiu 0h15, me deu cinco reais de gorjeta.
        O doutor Dante? Ele saiu da casa umas 0h30, ficou no telefone perto do carro. Aí voltou pra dentro, por aquela porta lateral da cozinha. Umas 0h50. Saiu de novo depois de uma e pouco, com a camisa molhada. Disse que tinha caído água nele."`),
      doc('Perícia do fiapo', 'oficio', `
        # Comparação de tecidos
        O fiapo preto com fio prateado, achado sob a unha da chef, é do mesmo tecido do terno apreendido.
        O botão achado no lixo do estacionamento é do mesmo terno, punho esquerdo.`)
    ] }
  ],
  aparelhos: [
    { id: 'cel', nome: 'Celular de Vivian', envelope: 'e1', fundo: 'mar', hora: '01:10', data: 'sábado, 6 de junho',
      trava: { perg: 'Senha de 4 números', num: 4, resp: ['1103'], dica: 'Ela guardava a data da morte de Ruan: dia e mês, em quatro números.' },
      apps: [
        app('Papo', 'conversas',
          chat('Rafa Salão', `
            * 20 de maio
            Vivian 23:10 Rafa, teu irmão não caiu daquela escada
            Rafa 23:12 Eu sei. Eu sempre soube
            Vivian 23:15 Eu vi uma coisa naquela noite e me calei por dois anos. Me perdoa
            Rafa 23:20 Me conta
            Vivian 23:22 Quando eu tiver prova. Prova de verdade, não história de cozinha
            * 2 de junho
            Vivian 15:02 A reforma começa dia 8. Se tiver alguma coisa escondida nesta casa, some junto com o piso
            Rafa 15:05 Então acha antes
            * 5 de junho
            Vivian 22:40 Hoje eu viro essa cozinha do avesso
            Vivian 00:58 Desce aqui AGORA. Sozinha`),
          chat('Dante Sócio', `
            * 28 de maio
            Vivian 10:12 Quero ver as notas da Atlântico Pescados. Todas
            Dante 10:40 Isso é a parte chata, deixa comigo
            Vivian 10:41 148 mil de peixe por mês numa casa que serve 900 pratos? Eu sei quanto custa peixe, Dante
            Dante 10:55 Você cozinha. Eu cuido do resto. Foi sempre assim
            * 4 de junho
            Vivian 19:30 Depois da reforma, eu quero sair da sociedade. Já falei com advogado
            Dante 19:44 Ninguém sai dessa sociedade, Vivian. Nem você, nem eu
            Vivian 19:45 Isso é ameaça?
            Dante 19:50 @maresia-dante|Isso é um lembrete, minha querida. Eu te tirei de uma cozinha de hotel e te dei uma casa com o seu nome na porta. Dois anos atrás eu resolvi um problema seu, com estas mãos, e você dormiu bem desde então. Não me obrigue a lembrar você de quem paga a conta aqui.
            * 5 de junho
            Dante 23:50 Vi você mexendo na câmara fria. Perdeu alguma coisa?
            Vivian 23:58 Perdi dois anos`),
          chat('Sandrine', `
            * 3 de junho
            Vivian 08:30 Sandy, o aniversário do Ruan era em agosto, né? E o seu?
            Sandrine 08:33 O meu é 4 de abril. Por quê?
            Vivian 08:34 Coisa minha. Um dia eu conto`),
          chat('Yuri', `
            * 1 de junho
            Yuri 14:00 Chef, me chamaram para uma entrevista no Porto Velho
            Vivian 14:20 Vai lá. E volta. Esta cozinha vai ser sua quando eu sair
            Yuri 14:21 A senhora vai sair??
            Vivian 14:25 Depois da reforma. Tem coisa aqui que eu não aguento mais`),
          chat('Dra. Antônia, advogada', `
            * 4 de junho
            Vivian 16:00 Dra., e se eu levar à polícia uma coisa que eu escondi por dois anos?
            Antônia 16:30 Depende do que a senhora escondeu e por quê. Sendo medo, pesa a favor. Venha segunda com tudo que tiver.
            Vivian 16:32 Segunda eu levo o que achei e a minha gravação`)),
        app('Gravador', 'ligacoes',
          audio('Memória 11', 'maresia-memoria', 'Vivian, gravando sozinha na cozinha', 'Cinco de junho, dez e meia da noite. Se alguém ouvir isso, é porque aconteceu alguma coisa comigo. Em onze de março de dois mil e vinte e quatro, eu desci no depósito e vi o Dante com o Ruan no chão. Ele me disse que o menino caiu. Tinha uma garrafa aberta ao lado, que não era da casa. Eu gritei e ele segurou meu pulso até estalar. Me disse que eu tinha uma filha e que cozinha é lugar perigoso. Eu me calei por dois anos. Hoje eu procurei em cada canto e achei o telefone do menino. Segunda-feira eu entrego tudo. Que Deus me ajude.', 'Gravado às 22h30 de 5 de junho.')),
        app('Fotos', 'fotos',
          foto('A terceira caixa', 'maresia-caixa', 'Foto feita por Vivian às 22h50 de 5 de junho: um saco plástico com um celular dentro, sobre o gelo.', '5 jun, 22:50'),
          foto('Cozinha vazia', 'maresia-cozinha', 'A casa toda arrumada para a última noite.', '5 jun, 18:10'))
      ] },
    { id: 'ruan', nome: 'Celular de Ruan (2024)', envelope: 'e2', tipo: 'antigo', fundo: 'noite', hora: '23:41', data: '11 de março de 2024',
      trava: { perg: 'Senha de 4 números. Vivian escreveu de quem é a data', resp: ['0404'], dica: 'É o aniversário de Sandrine, e ela respondeu isso numa conversa com a chef. Dia e mês.' },
      apps: [
        app('Vídeos', 'fotos',
          foto('Vídeo 1, 23h02', 'maresia-video1', 'Filmado do alto da escada do depósito. Dante entrega um envelope grosso a um homem de boné, que lhe devolve um papel. Ouve-se: "diz ao Prado que o mês que vem é mais".', '11 mar 2024, 23:02'),
          foto('Vídeo 2, 23h30', 'maresia-video2', 'A porta do escritório, entreaberta. Dante conta maços de dinheiro e os põe no cofre. Na mesa há um carimbo da Atlântico Pescados e um bloco de notas em branco.', '11 mar 2024, 23:30'),
          foto('Vídeo 3, 23h40', 'maresia-video3', 'Dura 9 segundos. A imagem balança, mostra o teto do depósito e o rosto de Dante perto demais. Ouve-se: "Me dá isso aqui, moleque". Depois o vídeo acaba.', '11 mar 2024, 23:40')),
        app('Papo', 'conversas',
          chat('Sandy ❤', `
            * 11 de março de 2024
            Ruan 22:50 Sandy, essa gente mexe com coisa que não é comida
            Sandrine 22:52 Como assim?
            Ruan 23:05 Gravei. Amanhã eu te mostro e a gente decide o que fazer
            Ruan 23:34 Guarda uma coisa pra mim? Se eu sumir, procura no gelo
            Sandrine 23:35 Ruan, tu tá me assustando
            Ruan 23:39 Te amo. Amanhã eu te explico`)),
        app('Ligações', 'ligacoes',
          doc('Chamadas', 'tela', `
            # Recentes
            | 11 mar 2024, 23h41 | Emergência, 190 | não completada, 3 s |`))
      ] }
  ],
  pontos: [
    { perg: 'Quem matou Vivian?', quem: 'dante|mesquita|socio|investidor', outros: ['rafa|rafaela', 'yuri', 'norma', 'benicio|critico', 'sandrine|sandy'], certo: 'Dante Mesquita, o sócio investidor.', dicas: ['O fiapo debaixo da unha dela e o que a copeira viu apontam para a mesma roupa.', 'Vejam o depoimento do manobrista: quem voltou para dentro às 0h50?'] },
    { perg: 'Como ela foi morta?', chave: ['afog|afund|segur(ou|ando) a cabeca|mergulh|empurr(ou|ando) a (cabeca|cara)|sufoc', 'gelo|caixa|agua|camara fria|cabeca|rosto|antebraco|braco'], certo: 'Ele segurou a cabeça dela dentro da caixa de gelo derretido, com o antebraço na nuca, até ela se afogar.', dicas: ['O que o laudo achou nos pulmões dela?', 'A marca na nuca é larga e não tem unha. Que parte do corpo faz isso?'] },
    { perg: 'Por que ele a matou agora?', chave: ['prova|celular|telefone|gravac|denunc|policia|advogad|entregar|segunda|reforma|falar', 'achou|encontr|segunda|ia (entregar|levar|contar|falar|denunciar)|descobr|sair da socied|reforma|seguro|dinheiro|divida'], certo: 'Ela achou o celular do garçom e ia entregar tudo à polícia na segunda. Além disso, ele estava afundado em dívida e a morte antes da reforma liberava o seguro de R$ 3 milhões.', dicas: ['O que ela combinou com a advogada para segunda-feira?', 'Leiam a condição do seguro de vida da sociedade e a data da reforma.'] },
    { perg: 'O que acontecia no Maresia além de comida?', chave: ['lavagem|lavar dinheiro|caixa dois|dinheiro suj|fachada|atlantico|notas fals|falsas'], certo: 'Lavagem de dinheiro: a Atlântico Pescados vendia peixe que não existia, e o caixa em dinheiro inflava as vendas.', dicas: ['Quanto do caixa entrava em dinheiro, comparado com outros restaurantes?', 'Procurem quem é dono da Atlântico Pescados.'] },
    { perg: 'O que aconteceu com Ruan em 2024?', chave: ['ruan|garcom|menino|irmao', 'film|grav|video|viu|flagr|descobr|testemunh'], certo: 'Ruan filmou a entrega do dinheiro, foi pego por Dante e morreu na escada do depósito. Não foi queda de bêbado.', dicas: ['Vejam os três vídeos no celular dele, principalmente o último.', 'O reexame do sangue mostra que o álcool não foi bebido.'] },
    { perg: 'Por que Vivian se calou por dois anos?', chave: ['punho|pulso|quebr|fratur|ameac|medo|filha|apanh', 'medo|ameac|filha|calada|silenci|2024|punho|pulso|protege'], certo: 'Ela viu tudo em 2024, ele quebrou o punho dela e ameaçou a filha dela. Ela ficou calada por medo.', dicas: ['Ouçam a Memória 11 no gravador dela.', 'Vejam a ficha do hospital de 12 de março de 2024.'] },
    { perg: 'Por que o crítico nunca mais escreveu sobre a casa?', chave: ['ameac|visita|medo|intimid|filho|colegio|escola|calar|silenci|pression'], certo: 'Recebeu uma visita e uma ameaça velada ao filho dele.', dicas: ['Leiam o segundo depoimento de Benício.'] }
  ],
  final: { img: 'maresia-jornal', som: ['maresia-final', 'Central, segunda-feira, 11h', 'Detetives, está tudo em cima da mesa do promotor: o terno, o botão, o fiapo, a gravação da chef e os três vídeos do menino. Dante Mesquita responde por dois homicídios e por lavagem. A Rafaela pediu para ouvir a última mensagem do irmão. Ficou uma hora com o telefone na mão. Depois me disse só isso: dois anos, mas chegou. A reforma não vai mais acontecer. A casa reabre em setembro, com o Yuri na cozinha e o nome do Ruan na parede.'],
    txt: 'O Maresia servia de máquina de lavar dinheiro para Dante Mesquita. Em março de 2024, o garçom Ruan Pires filmou uma entrega no depósito. Dante o pegou, bateu a cabeça dele na escada e forjou uma queda de bêbado, pondo álcool no corpo depois da morte. Vivian chegou a tempo de ver e se calou: ele quebrou o punho dela e falou da filha dela.\nAntes de a reforma apagar tudo, Vivian achou o celular de Ruan dentro de uma caixa de gelo e escondeu o pacote. Combinou de entregar à polícia na segunda. Dante percebeu o que ela procurava.\nEnquanto todos brindavam no terraço, ele voltou pela porta da cozinha às 0h50, encontrou Vivian na câmara fria e afogou a chef na caixa de gelo derretido. Ela arrancou um pedaço do terno e um botão, que ele jogou na caçamba, junto com as luvas.\nMorrer antes da reforma valia 3 milhões de seguro para o sócio sobrevivente. Valeu prisão perpétua.' }
};
