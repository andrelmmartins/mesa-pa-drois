# Mesa da Turma

Coleção de 37 jogos de festa para 1 a 8 pessoas, no mesmo celular ou tablet, em HTML, CSS e JavaScript puros, sem build. O **Caso da Vez**, o **Bingo** e o **Finge Costume** são online: cada pessoa entra com o próprio celular.

| Jogo | O que é | Pessoas |
| --- | --- | --- |
| Caso da Vez | Investigação online: sete casos, de meia hora a duas horas e meia. | 1 a 8, cada um no seu celular |
| Letra Quente | Diga a palavra, trave a letra e passe a vez em 10 segundos. | 2 a 8 |
| Céu Aberto | Dê uma pista. Quem ouve arrasta o sol até o ponto secreto. Em dupla, dois times ou a turma toda. | 2 a 8 |
| Escadinha | Vá de uma palavra a outra trocando uma letra por vez. | 1 a 2 |
| Cochicho | Pista de uma palavra só. O tempo está correndo. | 2 a 8 |
| Quem Sou Eu | Um personagem na sua testa. Descubra só com sim ou não. | 2 a 8 |
| Rabisco | Desenhe com o dedo e torça para o outro entender. | 2 a 8 |
| Só no Gesto | Mímica contra o relógio, sem dar um pio. | 2 a 8 |
| Combinou | Respondam em segredo e vejam se pensam igual. | 2 |
| Quadradinho | Ligue os pontos, feche o quadrado e jogue de novo. | 2 |
| Velha sem Fim | Três em linha, mas cada um só tem três peças na mesa. | 2 |
| Salve a Galinha | Adivinhe a palavra antes que os balões estourem. | 2 |
| Memória | Ache os pares com a turma toda dos outros jogos. | 1 a 8 |
| Conta Rápida | Os dois calculam ao mesmo tempo. Quem acerta mais? | 2 |
| Cofre do Milhão | Dez perguntas, três ajudas. Você para ou arrisca tudo? | 1 a 8 |
| Disco Doido | Hóquei de mesa: um dedo de cada lado e muito gol. | 2 |
| Minhocão | Coma as folhas, cresça e não bata em ninguém. | 1 a 2 |
| Dedo Ligeiro | Corrida de toques e reflexo. Um dedo, sem trapaça. | 2 |
| Solta o Som | Reconheça a melodia com o mínimo de notas. | 2 a 8 |
| Canta Aí | Saiu a palavra? Cante uma música que tenha ela. | 2 a 8 |
| Penetra na Festa | Todo mundo recebeu a mesma palavra. Quase todo mundo. Dá para escolher se entra o penetra, o confuso ou se é surpresa. | 3 a 8 |
| Exagerado | Suba o palpite sem passar da conta. Alguém vai duvidar. | 2 a 8 |
| Batata Quente | Fale a palavra e passe adiante antes do estouro. | 2 a 8 |
| Aponta! | No três, todos apontam para quem é a cara da frase. | 3 a 8 |
| Verdade ou Mico | A seta gira e escolhe quem responde ou paga o mico. | 2 a 8 |
| Eu Nunca | Já fez? Perde um coração. E conta a história. | 2 a 8 |
| Causos do Além | Um caso esquisito, uma verdade escondida. Só vale pergunta de sim ou não. | 2 a 8 |
| Noite do Lobisomem | De noite alguém some. De dia, a vila decide quem mandar embora. | 5 a 8 |
| Apelido Trocado | Desenho igual? Grite o apelido do outro primeiro. E os apelidos trocam de dono. | 3 a 8 |
| Telefone Rabiscado | Desenha, passa, adivinha, passa. A história nunca chega inteira. | 3 a 8 |
| Adedonha | Uma letra, seis temas e alguém gritando PARE! | 1 a 8 |
| Ludo da Turma | Dado, corrida e peça voltando para casa. Com robôs se faltar gente. | 1 a 4 |
| Cuia, Bode, Rede | A voz diz uma coisa e a carta mostra outra. Quando bater, bata! | 2 a 8 |
| Corrida da Roça | Toque sem parar para correr. E segure o dedo quando mandarem parar. | 2 a 8 |
| Siga o Batuque | Repita a sequência e acrescente um toque. A roda só cresce. | 1 a 8 |
| Bingo | O mestre sorteia e canta a pedra, de 1 a 75. Cartela de 15 ou 24 números, cada um no seu celular. | 1 a 16, cada um no seu celular |

## Caso da Vez: o servidor

A pasta `servidor/` é um programa Node com WebSocket que guarda as salas na memória, sem banco de dados. Está no Render (serviço `mesa-pa-drois-salas`, plano grátis) e sobe sozinho a cada push que mexe nela. No plano grátis ele dorme sem uso, e a primeira sala do dia demora até um minuto.

São dois tamanhos de caso:

- **Casos de uma noite** (`servidor/casos.js`): três histórias de 20 a 30 minutos, em dois atos, com as provas repartidas por área e uma acusação no fim. Tem modo Infiltrado.
- **Casos longos** (`servidor/dossies/`): quatro dossiês de 1 a 2 horas e meia, com envelopes lacrados por charada, celular da vítima para vasculhar e uma central que lê a teoria escrita em texto livre e diz o que ficou de pé. A turma pode pedir `Ajuda` e ganha de 1 a 5 estrelas no fim.

| Caso | Nível | Duração |
| --- | --- | --- |
| A Última Corrida | 3 de 5 | 60 a 80 min |
| O Apagão do 1102 | 4 de 5 | 80 a 100 min |
| A Botija do Capitão Brasa | 4 de 5 | 100 a 120 min |
| Maresia | 5 de 5 | 120 a 150 min |

Arquivos:

- `servidor/casos.js`: histórias curtas, suspeitos, provas e soluções
- `servidor/dossies/`: os casos longos. `forma.js` tem o jeito curto de escrever documentos, conversas e aplicativos
- `servidor/dossie.js`: o andamento de um caso longo (travas, quem vê o quê, estrelas)
- `servidor/juiz.js`: lê a teoria e diz o que está provado. Funciona sozinho; com `GROQ_API_KEY` no Render, a central entende respostas escritas de outro jeito e responde melhor
- `servidor/contas.js` e `contas/`: as contas ficam numa Neon Function, com a lógica toda em `contas/banco.sql`. Guardam o nome, a senha e os casos já encerrados, para o cadeado não deixar ninguém repetir um caso que já sabe o fim
- `servidor/sala.js`: regras da sala. Só o que passa por `visao()` chega ao jogador. `previa()` devolve a chamada do caso (abertura, áudio e números) para quem ainda está escolhendo
- `online.js`: a tela do Caso da Vez
- `bingo.js` e `servidor/bingo.js`: o bingo online, com salas no mesmo servidor
- `medida.js`: Na Medida, números secretos em ordem pelas pistas
- `finge.js` e `servidor/finge.js`: Finge Costume, dedução em tempo real; o servidor move os figurantes e as pessoas e só manda posições, sem dizer quem é quem
- `qr.js`: gerador de QR Code em JavaScript puro (modo byte, correção M, versões 1 a 9), sem biblioteca de fora. A sala mostra o QR do próprio convite; quem aponta a câmera cai no site já com o código e, se o aparelho já souber o nome, entra sem tocar em nada
- `casos/`: imagens e áudios das provas
- `ferramentas/marca.py`: desenha o ícone do app, o favicon e a imagem de preview (`og.png`)
- `ferramentas/`: programas que desenham as imagens (`provas.py`, `provas2.py`) e tratam os áudios (`som.py`, `som2.py`). As falas foram feitas no ElevenLabs

Para testar no computador: `cd servidor && npm install && npm start`, abra o site em `localhost` e grave `mpd-servidor` com `"ws://localhost:8788"` no localStorage.

As soluções ficam no repositório, então quem ler `servidor/casos.js` ou `servidor/dossies/` estraga a surpresa.

## Publicar na Vercel

Importe o repositório com Framework Preset "Other", sem comando de build e com a raiz como pasta de saída.

## Onde mexer

- `cartas.js`: categorias e extremos das cartas
- `baralhos.js`: palavras e perguntas dos outros jogos
- `perguntas.js`: perguntas do Cofre do Milhão
- `musica.js`: melodias, nota por nota, e palavras do Canta Aí
- `mesas.js`, `acao.js`: regras dos jogos de mesa e de ação
- `dicionario.js`: palavras aceitas na Escadinha
- `comum.js`: tela, cronômetro e cartão secreto usados pelos jogos novos
- `escada.js`, `rodadas.js`, `duplas.js`: regras dos jogos novos
- `turma.js`: quem joga, bichos e pódio
- `textos.js`, `causos.js`: palavras, perguntas e causos dos jogos de grupo
- `festa1.js`, `festa2.js`, `festa3.js`: regras dos jogos de grupo
- `base.js`: sons sintetizados com Web Audio
- `letras.js`: constante `TEMPO` e regras de Letra Quente
- `ceu.js`: regras de Céu Aberto

## Créditos

`dicionario.js` deriva do corretor ortográfico VERO, de Raimundo Moura (LGPL-3.0 ou MPL-2.0), e das frequências do pacote wordfreq (CC BY-SA 4.0).
