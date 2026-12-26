# Mesa pa Drois

Dezenove jogos de festa para duas pessoas para o celular, em HTML, CSS e JavaScript puros, sem build.

- **Letra Quente**: 10 segundos para dizer uma palavra, travar a letra e passar a vez. Modo normal com 20 letras e difícil com 23 (Q, X e Z).
- **Céu Aberto**: uma pessoa dá a pista, a outra arrasta o sol até o ponto secreto.
- **Escadinha**: de uma palavra a outra trocando uma letra por vez, com roleta de letras.
- **Cochicho**: pistas de uma palavra só, contra o tempo.
- **Quem Sou Eu**: um personagem por pessoa, perguntas de sim ou não.
- **Rabisco**: desenhar com o dedo para o outro adivinhar.
- **Só no Gesto**: mímica contra o tempo.
- **Combinou**: respostas secretas para ver se a dupla pensa igual.
- **Quadradinho**: ligar pontos e fechar quadrados.
- **Velha sem Fim**: três em linha, com só três peças para cada um.
- **Salve a Galinha**: adivinhar a palavra antes que os balões estourem.
- **Memória**: pares com os personagens dos outros jogos.
- **Conta Rápida**: contas na tela dividida, os dois ao mesmo tempo.
- **Cofre do Milhão**: quiz de dez perguntas com três ajudas.
- **Disco Doido**: hóquei de mesa.
- **Minhocão**: minhoca em duelo ou sozinho.
- **Dedo Ligeiro**: corrida de toques e reflexo.
- **Solta o Som**: reconhecer melodias em domínio público.
- **Canta Aí**: cantar uma música que tenha a palavra.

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
- `base.js`: sons sintetizados com Web Audio
- `letras.js`: constante `TEMPO` e regras de Letra Quente
- `ceu.js`: regras de Céu Aberto

## Créditos

`dicionario.js` deriva do corretor ortográfico VERO, de Raimundo Moura (LGPL-3.0 ou MPL-2.0), e das frequências do pacote wordfreq (CC BY-SA 4.0).
