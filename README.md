# fgscaglioni · design system

Identidade pessoal em código. Acromática com uma cor funcional, mobile first, sem dependência.
Serve a vários projetos com a mesma moldura: site, produtos, documentos.

Versão atual: **2.4.0**.

## O que tem aqui

```
css/tokens.css        cor, tipo, espaço, raio, movimento, foco
css/base.css          reset, tipografia, link, foco, layout de documento
css/componentes.css   dezoito peças: campo, máscara, calendário, tabela, card, alerta, diálogo, aviso
css/design.css        agregador: importa os três arquivos acima, nesta ordem
js/mascaras.js        máscara e dígito verificador (CPF, CNPJ, telefone, data, hora, CEP)
docs/index.html       especificação viva, que importa os três CSS
docs/DESIGN.md        a especificação em texto
scripts/              portão sem dependência: contraste, literais, ΔE, versão e máscaras (`npm run check`)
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

O sistema não guarda tema nem detecta preferência sozinho. Quem consome declara o padrão com um
script inline antes dos CSS, para não pintar o tema errado na primeira pintura:

```html
<script>
  var t = localStorage.getItem('fgscaglioni-theme');
  if (!t) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
</script>
```

O alternador de tema grava a escolha na mesma chave.

### 2. Instalar como pacote

O repositório é um pacote npm privado. Funciona por git, sem publicar no registro:

```bash
pnpm add "github:fgscaglioni/design-system#v2.4.0"
# ou
npm i "github:fgscaglioni/design-system#v2.4.0"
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

O sistema é CSS puro com custom properties. Tailwind 4 lê os mesmos tokens no `@theme`, então os dois
convivem sem que nenhum precise ser reescrito:

```css
@import "tailwindcss";
@import "@fgscaglioni/design/css/tokens.css";

@theme {
  --color-bg: var(--bg);
  --color-text: var(--text);
  --color-accent: var(--accent);
}
```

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
`npm run check` recalcula tudo e reprova hex ou tamanho literal fora de tokens.

## Licença

Sem licença aberta. Código e marca são pessoais e todos os direitos são reservados. O sistema é feito
para os meus projetos, não para distribuição. Se um dia fizer sentido abrir, a decisão vem com uma
licença escrita e um commit marcado, não por omissão.
