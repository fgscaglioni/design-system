# fgscaglioni · design system

Identidade pessoal em código. Acromática com uma cor funcional, mobile first, sem dependência.
Serve a vários projetos com a mesma moldura: site, produtos, documentos.

Versão atual: **2.10.1**.

## O que tem aqui

```
css/tokens.css        cor (inclui série de dados), tipo, espaço, raio, movimento, foco
css/base.css          reset, tipografia, link, foco, layout de documento
css/componentes.css   dezoito peças: campo, máscara, calendário, tabela, card, alerta, diálogo, aviso
css/prose.css         leitura longa: título, parágrafo, lista, citação, código, tabela, mídia
css/graficos.css      gráfico (coluna, linha, legenda) e mapa (região, rampa, legenda)
css/documento.css     documento A4: capa, sumário, seção, página impressa (opt-in)
css/layout.css        casca: container, barra, menu, abas, shell, auth, landing, app (opt-in)
css/print.css         folha de impressão (opt-in, media="print")
css/fonts.css         carregamento de fonte por conveniência (opt-in)
css/tailwind.css      bridge Tailwind 4: tokens viram utilitários
css/design.css        agregador: importa tokens, base, componentes, prose e graficos
js/mascaras.js        máscara e dígito verificador (CPF, CNPJ, telefone, data, hora, CEP)
js/theme.js           tema e acento com persistência e prefers-color-scheme
assets/               marca: favicon.svg, mark-icon.svg, og-template.svg
templates/relatorio/  modelo de relatório técnico A4 (HTML + PDF)
examples/             páginas de exemplo: landing, login, register, dashboard, app mobile
docs/index.html       especificação viva, que importa os CSS
docs/DESIGN.md        a especificação em texto
docs/FONTES.md        fontes, normas e método de medição, com evidência por arquivo
docs/AVALIACAO-2026-12-05.md  avaliação PDCA em 3 ciclos, com medição
scripts/              portão sem dependência: contraste, literais, ΔE, versão, exports e máscaras
.github/workflows/    CI: roda o portão em push e pull request
```

## Como usar

### 1. Copiar os arquivos

Para um projeto que não tem gerenciador de pacote, ou para um documento avulso:

```html
<link rel="stylesheet" href="css/design.css">
<script src="js/mascaras.js" defer></script>
```

`design.css` importa tokens, base e componentes nesta ordem. Importar um arquivo só dos três quebra as variáveis dos outros dois.

As fontes não vêm carregadas: os tokens nomeiam Inter, Inter Tight e JetBrains Mono.
Carregue só os pesos que o sistema usa, antes dos CSS:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Sem este carregamento, a página cai para a fonte de sistema em silêncio.

Tema e acento vão no `<html>`, sem reescrever CSS:

```html
<html data-theme="dark" data-accent="brasa">
```

Acentos: `tinta` (padrão), `brasa`, `verde`, `grafite`.

O tema e o acento persistem sozinhos. `js/theme.js` lê `localStorage`, cai para
`prefers-color-scheme` e escreve `data-theme` e `data-accent` antes da primeira pintura. Carregue de
forma síncrona no `<head>`, antes dos CSS:

```html
<script src="js/theme.js"></script>
```

O alternador chama a API em `window.FGTheme`: `FGTheme.toggle()`, `FGTheme.setAccent('brasa')`.
Chaves: `fgscaglioni-theme` e `fgscaglioni-accent`. Sem o script, o atributo no `<html>` continua mandando.

### 2. Instalar como pacote

O repositório é público para leitura. O pacote não é publicado no registro npm; a instalação por git
serve aos meus projetos, sob a licença de uso restrito (ver `LICENSE`).

```bash
pnpm add "github:fgscaglioni/design-system#v2.10.1"
# ou
npm i "github:fgscaglioni/design-system#v2.10.1"
```

Importar no CSS da aplicação:

```css
@import "@fgscaglioni/design/css/design.css";
```

Ou os três arquivos, nesta ordem, quando o projeto precisa sobrescrever um deles:

```css
@import "@fgscaglioni/design/css/tokens.css";
@import "@fgscaglioni/design/css/base.css";
@import "@fgscaglioni/design/css/componentes.css";
```

A tag fixa a versão. Sem tag, o projeto puxa a `main` e a versão deixa de ser previsível.

### 3. Projeto que já usa Tailwind

O sistema é CSS puro com custom properties. O pacote traz o bridge pronto em `css/tailwind.css`, que
importa os tokens e mapeia cor e série para o `@theme inline`:

```css
@import "tailwindcss";
@import "@fgscaglioni/design/css/tailwind";
```

Os utilitários saem prontos: `bg-bg`, `text-text-2`, `border-line`, `bg-series-1`. O `inline` mantém a
custom property como ponte, então o tema escuro troca o valor sem recompilar classe.

### 4. Leitura longa (prose)

Envolva o artigo em `<article class="prose">`. O `prose.css` já vem no agregador e estiliza título,
parágrafo, lista, citação, link, código inline, bloco de código, tabela, figura e mídia, sempre por
token. O realce de sintaxe entra por custom property (`--code-fg`, `--code-bg`), então o Shiki ou o
Prism do projeto aplicam cor sem o sistema fixar hex.

### 5. Série de dados

Gráfico usa `--series-1` a `--series-4` no claro e no escuro. A escolha é por matiz distinto sob as
três simulações de daltonismo, mas cor não é o único canal: a legenda leva o nome e o traço leva o
marcador de forma.

### 6. Impressão

Folha de impressão é opt-in, para não custar nada na tela:

```html
<link rel="stylesheet" href="css/print.css" media="print">
```

Some navegação e controle, o link sai por extenso e o bloco não se parte no meio.

### 7. Marca

O conjunto de arquivo da marca vive em `assets/`: `favicon.svg`, `mark-icon.svg` (o símbolo reduzido,
só ícone de app e favicon) e `og-template.svg` (card social 1200×630). A marca em página continua
sendo a palavra `fgscaglioni` em minúsculas.

### 8. Fontes

`css/fonts.css` carrega os pesos usados em uma linha (`@import` do Google Fonts), como conveniência.
Para privacidade e desempenho, auto-hospede: gere os `.woff2`, troque o `@import` por `@font-face`
local e mantenha a mesma lista de pesos.

### 9. Gráficos e mapas

`css/graficos.css` (no agregador) veste gráfico e mapa sobre os tokens de série.

- Moldura: `.chart` + `__head`, `__title`, `__note`, `__foot`.
- Legenda: `.chart-legend` + `.marker`. A cor vem de `.marker--s1..s4`, a forma de
  `.marker--square|--circle|--triangle|--diamond`. Cor nunca é o canal único.
- Coluna: `.chart-bars` + `.chart-bar--s1..s4` + `.chart-bar__fill` (altura por estilo).
- Linha: SVG inline com `.chart-line` e as classes `.line`, `.area`, `.dot`, `.grid`, `.axis`, `.tick`.
- Mapa: `.map` com SVG de regiões. Categórico em `.map__region--s1..s4`; calor em
  `.map__region--q1..q4`, rampa do `--accent` por `color-mix`. Legenda em `.map-legend`.

Os exemplos vivos estão na seção 09 de `docs/index.html`.

### 10. Documento A4 (relatório)

`css/documento.css` (opt-in) monta documento de página: capa, sumário, seção e página impressa. Junte
`design.css` com `documento.css` e envolva o conteúdo em `<article class="doc">`:

```html
<link rel="stylesheet" href="design.css">
<link rel="stylesheet" href="documento.css">
```

Peças: `.doc` (folha), `.doc-cover` + `__brand`, `__eyebrow`, `__title`, `__subtitle`, `__meta`;
`.doc-toc` + `__num`, `__label`, `__page`; `.doc-section`. Na tela a folha aparece em A4 com moldura de
1 px. Na impressão a moldura sai, a capa e o sumário quebram página e cada seção começa em página nova.

Exportar PDF: abra `templates/relatorio/relatorio.html`, clique em Exportar PDF e escolha "Salvar como
PDF" (A4, margens padrão). Números de página saem automáticos em motor com caixa de margem (WeasyPrint,
Prince); no Chrome, ligue "Cabeçalho e rodapé" no diálogo de impressão.

Modelo pronto em `templates/relatorio/relatorio.html`.

### 11. Layout e páginas de exemplo

`css/layout.css` (opt-in) dá a casca: `.container`, `.appbar` (barra superior), `.nav` (menu
horizontal), `.tabs`/`.tab` (abas), `.shell` + `.sidenav` (menu lateral), `.auth` (login/registro),
`.hero` + `.cards` (landing), `.app` + `.tabbar` (app com barra inferior). O estado ativo usa
`aria-current="page"` (menu e barra) ou `aria-selected="true"` (aba), com o acento no filete inferior.

Carregue junto de `design.css`:

```html
<link rel="stylesheet" href="design.css">
<link rel="stylesheet" href="layout.css">
```

Páginas de exemplo prontas em `examples/`: `landing.html`, `login.html`, `register.html`,
`dashboard.html` (com gráfico e tabela) e `app-mobile.html` (menu por abas na barra inferior).

## Regras que o sistema garante

1. A marca é a palavra, em minúsculas: `fgscaglioni`, sem monograma.
2. Cor de acento vive no foco, no link e no estado ativo pontual (etiqueta, confirmação). O botão primário é tinta, não acento.
3. Superfície se separa por linha de 1 px ou degrau de tom, nunca por sombra.
4. Um raio: 2 px. Pílula só em etiqueta e selo.
5. Mono é rótulo, nunca parágrafo.
6. Gravidade de mensagem se escreve no rótulo, não em cor de status.
7. Mobile first: a base é o celular, o desktop só ganha margem e escala.

## Versionamento

Semver por token, não por página. `MAJOR` quando um token muda de nome, de papel ou a marca muda.
`MINOR` quando entra token ou componente. `PATCH` quando muda valor mantendo o papel, com a tabela de
contraste atualizada no mesmo commit. Histórico em `CHANGELOG.md`.

## Contraste

Medido pela fórmula WCAG 2.1 e conferido no carregamento da especificação. Claro: texto 17,58:1 ·
texto-2 8,42:1 · texto-3 4,91:1 · acento 7,19:1 · borda de controle 3,39:1. Escuro: 17,45:1 · 9,50:1 · 5,71:1 · 7,22:1 · 3,98:1.
O placeholder (`--text-4`, 2,47:1) reprova por projeto: nunca é conteúdo.
`npm run check` recalcula tudo, reprova hex ou tamanho de fonte literal fora de tokens, confere o
specifier do README contra `exports`, checa a sintaxe de `js/theme.js` e testa as máscaras. A CI roda
o mesmo portão em push e pull request.

Fontes, normas e método de medição, com evidência por arquivo, estão em `docs/FONTES.md`.

## Licença

Uso restrito. Código e marca são pessoais e todos os direitos são reservados. O repositório é público
apenas para leitura e referência; copiar, modificar, distribuir ou usar, no todo ou em parte, exige
autorização prévia e escrita do autor. O texto completo está em `LICENSE`.
