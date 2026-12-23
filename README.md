# Mesa pa Drois

Dois jogos de festa para o celular, em HTML, CSS e JavaScript puros, sem build.

- **Letra Quente**: 10 segundos para dizer uma palavra, travar a letra e passar a vez. Modo normal com 20 letras e difícil com 23 (Q, X e Z).
- **Céu Aberto**: uma pessoa dá a pista, a outra arrasta o sol até o ponto secreto.

## Publicar na Vercel

Importe o repositório com Framework Preset "Other", sem comando de build e com a raiz como pasta de saída.

## Onde mexer

- `cartas.js`: categorias e extremos das cartas
- `base.js`: sons sintetizados com Web Audio
- `letras.js`: constante `TEMPO` e regras de Letra Quente
- `ceu.js`: regras de Céu Aberto
