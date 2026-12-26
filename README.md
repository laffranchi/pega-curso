# Pega!

https://laffranchi.github.io/pega-curso/

Curso interativo, em português, sobre as ideias do livro “Contágio”. Resumo independente, não oficial. É um site instalável (PWA), sem etapa de compilação, servido pelo GitHub Pages a partir da raiz da `main`.

- `dados.js`: lições e exercícios. As missões saíram na versão 4; o texto delas fica só para mostrar respostas antigas. Não troque os `id`: o progresso salvo depende deles.
- `app.js` e `index.html`: o app.
- `sw.js`: abre sem internet e controla as atualizações.

## Toda alteração precisa disto

Rode `python3 lanca.py "O que mudou"` e só então faça commit e push na `main`. Sem esse passo, quem já instalou continua na versão antiga.
