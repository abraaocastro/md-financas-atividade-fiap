# MD Finanças — Tela Início (Dashboard)

Tela principal da fintech **MD Finanças**, onde o cliente vê o resumo da conta: saldo disponível, entradas e saídas do mês, ações rápidas, gastos por mês, últimas transações e a meta de reserva de emergência.

## Como abrir

Abra o arquivo **`index.html`** direto no navegador (duplo clique). Não precisa de internet, servidor nem instalação: o CSS do Tailwind já está compilado em `css/style.css` e a fonte Lato está na pasta `fonts/`.

## Tecnologias

- HTML5 semântico
- Tailwind CSS 3 (compilado para um arquivo `.css` estático)
- Sem JavaScript: o gráfico de barras, os efeitos de hover e a responsividade são feitos só com CSS
- Ícones em SVG embutidos no HTML; logo e ilustração em `img/`

## Identidade visual

| Elemento | Padrão |
----------------
| Fonte | Lato (400, 700, 900) |
| Azul-marinho | `#1E3A8A` / escuro `#16264F` |
| Amarelo | `#F2B705` / suave `#FDF1C7` |
| Fundo | creme `#FCF5EA` |
| Entradas / Saídas | verde `#16A34A` / vermelho `#C62828` |
| Cards | cantos de 14px, borda `#ECE7DD`, sombra leve |
| Botões | primário amarelo com texto azul; secundário com borda azul |

Os padrões ficam definidos em `tailwind.config.js` (cores, fonte, raios, sombras) e em `src/input.css` (classes de componente como `.card`, `.btn-primario`, `.nav-link`, `.acao-rapida`).

## Responsividade

- **Desktop (≥ 1024px):** menu lateral fixo, resumo em 3 colunas, gráfico e transações lado a lado.
- **Tablet:** barra superior, resumo em 2 colunas, ações rápidas em 4 colunas.
- **Celular:** barra superior, menu inferior fixo com botão central de Transferir, ações rápidas em grade 2×2.

## Estrutura

```
index.html            tela Início
css/style.css         CSS final (gerado pelo Tailwind)
src/input.css         código-fonte do Tailwind (padrões da identidade visual)
tailwind.config.js    tema: cores, fonte, raios e sombras
fonts/                fonte Lato (woff2)
img/                  logo e ilustração (SVG)
package.json          script de build
```

## Recompilar o CSS (opcional)

Só é necessário se alterar o HTML ou o `src/input.css`:

```bash
npm install
npm run build
```
