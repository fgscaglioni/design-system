# fgscaglioni · sistema de design 2.2.0

Identidade **pessoal**. Não é marca de empresa, produto ou negócio: é a assinatura de uma pessoa que
constrói software. Quando houver empresa, ela vem depois e não muda este sistema.

Especificação do sistema. A página `index.html` da pasta é a aplicação dele, não a fonte.
A fonte são os três arquivos CSS e o script de máscara.

## O que é

Identidade acromática com uma cor funcional. Uma pessoa, vários trabalhos, a mesma moldura.
O sistema entrega cor, tipo, espaço, forma, movimento, dezoito componentes e um script de máscara.
Não entrega layout de produto: layout é decisão de cada projeto dentro da moldura.

## Arquivos

| Arquivo | O que define | Não pode conter |
|---|---|---|
| `tokens.css` | cor, tipo, espaço, raio, movimento, foco, breakpoints de token | seletor de componente |
| `base.css` | reset, títulos, parágrafo, link, foco, listas, filete, layout de documento | cor literal |
| `componentes.css` | dezoito peças: formulário, calendário, tabela, mensagem e sobreposição | valor literal de cor, espaço ou tipo |
| `mascaras.js` | máscara e dígito verificador de campo brasileiro | estilo |

**Regra que sustenta o resto:** nenhum componente define valor próprio. Se um componente precisa de um
valor que não existe, o valor entra em `tokens.css` primeiro. Componente com número solto é dívida.

## Instalação

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="componentes.css">
<script src="mascaras.js" defer></script>
```

Tema e acento por atributo no `<html>`:

```html
<html data-theme="dark" data-accent="brasa">
```

Acentos: `tinta` (padrão), `brasa`, `verde`, `grafite`.

## Princípios

1. **A marca é a palavra, em minúsculas.** `fgscaglioni`, sem monograma e sem sigla. O símbolo reduzido
   (`fg` em bloco) existe só como ícone de app e favicon.
2. **A cor não decora.** O acento existe em quatro lugares: anel de foco, link, item ativo de navegação
   e ação primária. Fora disso é erro de sistema.
3. **Superfície se separa por linha de 1 px ou por degrau de tom.** Nunca por sombra.
4. **Um raio.** 2 px em controle e cartão, 0 em tabela e mídia. Pílula só em etiqueta e selo.
5. **Mono é rótulo.** Mono em metadado, número e código. Nunca em parágrafo.
6. **Mobile first.** A base é o celular. O desktop só ganha margem e escala, nunca uma segunda coluna de
   texto.

## Tokens

### Cor

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | `#FCFCFB` | `#0C0C0E` | fundo único |
| `--surface` | `#FFFFFF` | `#131316` | painel, cartão, campo |
| `--sunken` | `#F5F4F1` | `#0A0A0C` | cabeçalho, poço |
| `--line` | `#E3E2DD` | `#26262C` | filete de 1 px |
| `--line-strong` | `#C6C4BD` | `#3A3A42` | borda de controle |
| `--text` | `#16161A` | `#F3F2EE` | título e texto principal |
| `--text-2` | `#4B4B53` | `#B6B5AE` | corpo de texto |
| `--text-3` | `#6E6E78` | `#8A8A92` | metadado e nota |
| `--text-4` | `#A2A2AA` | `#5E5E66` | placeholder, nunca conteúdo |
| `--accent` | `#1B44D6` | `#7E97FF` | foco, link, ativo, ação |
| `--ok` | `#15604A` | `#4FA98A` | selo de verificação aprovada |
| `--warn` | `#8A6A00` | `#D9B75A` | selo de verificação parcial |
| `--danger` | `#A83A22` | `#E0714F` | selo de verificação reprovada |
| `--overlay` | `rgba(0,0,0,.45)` | idem | fundo do diálogo |

### Contraste medido (WCAG 2.1)

Claro: texto 17,58:1 · texto-2 8,42:1 · texto-3 4,91:1 · texto-4 2,47:1 · acento 7,19:1 · filete 1,26:1.
Escuro: 17,45:1 · 9,50:1 · 5,71:1 · 3,04:1 · 7,22:1 · 1,30:1.

`--text-4` reprova por projeto: é placeholder. `--line` reprova por natureza: é filete.
Acentos alternativos, todos AA ou melhor sobre o fundo: brasa 6,21:1 claro e 6,18:1 escuro, verde
7,30:1 e 6,86:1, grafite 10,62:1 e 7,02:1.

A página confere esses números no carregamento e marca divergência acima de 0,05.

### Tipografia

| Token | Valor | Uso |
|---|---|---|
| `--font-sans` | Inter | corpo, interface, botão |
| `--font-display` | Inter Tight | título e marca |
| `--font-mono` | JetBrains Mono | rótulo, número, código |
| `--fs-display` | `clamp(34px, 8vw, 76px)` | capa |
| `--fs-h1` | 34 → 38 px | título de página |
| `--fs-h2` | 28 px | título de seção |
| `--fs-h3` | 16 px | título de bloco |
| `--fs-body` | 17 px / 1,6 | interface |
| `--fs-lead` | 18 px / 1,68 | leitura |
| `--fs-sm` | 14 px | nota |
| `--fs-mono` | 11,5 px | rótulo |
| `--measure` | 62ch | medida de parágrafo |
| `--tr-display` | −0,045 em | tracking só acima de 32 px |

### Espaço, forma, movimento, foco

Base 4 com degraus de 8: `--sp-1..8` = 4, 8, 12, 16, 24, 32, 48, 64 px.
Raio: `--r: 2px`, `--r-pill: 999px`.
Duração: `--dur-fast: 120ms`, `--dur: 180ms`, `--ease: cubic-bezier(.2,.6,.2,1)`.
Foco: anel de `--focus-w: 2px` com `--focus-offset: 2px`.

## Componentes

| Peça | Classe | Variantes |
|---|---|---|
| ação | `.btn` | `--ghost`, `--quiet`, `--danger`, `[disabled]` |
| campo | `.field` + `__label`, `__input`, `__textarea`, `__select`, `__hint`, `__error` | `--error`, `--mono` |
| campo composto | `.input-group` + `__addon--prefix`, `--suffix` | R$, kg, unidade |
| caixa de seleção | `.check` + `__label` | checkbox, radio |
| formulário | `.form` + `__full`, `__actions` | 1 coluna, 2 colunas em 640 px |
| painel | `.panel` | `--flush` |
| cartão | `.card` + `__title`, `__body`, `__foot` (conteúdo) ou `__label`, `__value`, `__note` (métrica) | — |
| alerta | `.alert` + `__label`, `__title`, `__body`, `__actions` | `--ok`, `--atencao`, `--erro` |
| diálogo | `.dialog` + `__head`, `__title`, `__close`, `__body`, `__foot` | `<dialog>` nativo |
| aviso passageiro | `.toasts` (recipiente) + `.toast` + `__body`, `__title`, `__text`, `__close` | `--ok`, `--erro` |
| etiqueta | `.tag` | `--on`, `--pill` |
| selo | `.badge` | `--pass`, `--warn`, `--fail` |
| tabela | `.table` | `--compact`, `--num`, `--stack`, e `.table-scroll` no entorno |
| calendário | `.datepicker` + `__head`, `__month`, `__nav`, `__grid`, `__dow`, `.dp-day` | selecionado, hoje, fora do mês, indisponível |
| assinatura | `.wordmark` + `--lg`, `--sm`; `.lockup` + `__sep`, `__meta` | — |
| símbolo reduzido | `.mark-icon` + `--sm` | só ícone de app e favicon |
| esqueleto | `.skeleton` | `--line`, `--box` |
| segmentado | `.seg` + `.seg__btn` | `[aria-pressed]` |
| aviso | `.note` | — |

## Formulários

### Máscara

O contrato é um atributo. `mascaras.js` lê `data-mask` e aplica o padrão enquanto se digita, sem perder a
posição do cursor.

| `data-mask` | Formato | Dígitos |
|---|---|---|
| `cpf` | `000.000.000-00` | 11 |
| `cnpj` | `00.000.000/0000-00` | 14 |
| `cpfcnpj` | troca em 11 dígitos | 14 |
| `telefone` | `(00) 0000-0000` ou `(00) 00000-0000` | 10 ou 11 |
| `data` | `dd/mm/aaaa` | 8 |
| `hora` | `hh:mm` | 4 |
| `cep` | `00000-000` | 8 |

### Validação

`data-validate="cpf|cnpj|cpfcnpj"` confere o dígito verificador ao sair do campo. O campo inválido recebe
`aria-invalid="true"`, o ancestral `.field` recebe `.field--error` e o input dispara `mascara:invalid`.

### Regras

- Valor de máquina em mono: `.field__input--mono`. CPF, CNPJ, telefone, data, hora e CEP são dado, não
  prosa.
- O padrão aparece no placeholder, nunca como texto pré-digitado.
- Erro não usa cor: a borda engrossa para 2 px em tinta e o texto abaixo diz o que houve.
- Data e hora são **dois campos** quando o dado é duas coisas. Intervalo inventado em campo único não
  entra.

## Calendário

`.datepicker` desenha mês, dias da semana e a grade de 7 colunas. Estados: dia escolhido em bloco de
tinta, hoje por contorno de 1 px, dia fora do mês e dia indisponível em `--text-4`. Nenhuma cor de
destaque, nenhum raio acima de 2 px, célula de 36 px.

## Tabelas

| Variante | Quando |
|---|---|
| `.table` | padrão, 3 a 5 colunas |
| `.table--compact` | lista longa, leitura rápida |
| `.table--num` | coluna numérica, alinhada à direita, com dígito estável |
| `.table--stack` | 4 colunas ou mais em tela estreita: linha vira bloco, rótulo vem de `data-label` |

`.table__toolbar` e `.table__count` fecham a tabela com título, contagem e ação.

## Mensagens e sobreposição

Gravidade se escreve, não se pinta. O sistema não tem vermelho nem amarelo: o que muda é a espessura da
barra e o rótulo em mono.

| Peça | Quando | Como se distingue |
|---|---|---|
| `.alert--ok` | confirmação que fica na página | barra de 2 px no acento |
| `.alert--atencao` | informação que exige atenção | barra de 3 px em tinta |
| `.alert--erro` | falha que bloqueia | barra de 3 px, borda inteira em tinta, rótulo com código |
| `.toast` | resultado passageiro, sem bloquear | canto inferior direito, sai em 4,5 s, no máximo dois |

- `.dialog` usa o elemento nativo: `showModal()` já prende o foco, fecha com ESC e escurece o fundo. Não
  escrever trap de foco na mão.
- `.toasts` tem `aria-live="polite"`. No celular ocupa a largura toda, acima da área segura do dedo.
- Aviso passageiro nunca carrega a única cópia de uma informação: o que importa fica na página.
- `prefers-reduced-motion` remove a animação de entrada.

## Regras de uso

**Use.** Linha de 1 px ou tom para separar. Raio 2 px. Acento nos quatro lugares. Mono só em rótulo.
Botão com verbo curto e voz ativa. Máscara em dado brasileiro.

**Exceção declarada.** `--ok`, `--warn` e `--danger` existem para o selo de verificação do documento de
especificação. Nenhum outro componente pode usá-las: estado de produto é texto, não cor.

**Não use.** Um segundo raio. Acento decorativo. Cor de status, porque o texto carrega o estado.
`--text-4` como conteúdo. Pílula em botão de ação. Data falsa em campo de texto livre. Tabela de 4+
colunas sem `.table-scroll` ou sem `.table--stack`: ela empurra a página e cria rolagem horizontal.

## Acessibilidade

- Alvo mínimo: 36 px em botão, 40 px em campo, 44 px em caixa de seleção, 36 px em dia do calendário.
- Foco sempre visível, com contorno de 2 px deslocado.
- Nenhum significado depende só de cor: estado vai no texto, link vai no sublinhado, erro vai na borda e
  na mensagem.
- Contraste conferido a cada carga, com registro da versão publicada.
- Máscara não bloqueia colagem nem teclado numérico: `inputmode` é declarado no HTML.

## Versionamento

Semver por token, não por página. `MAJOR` quando um token muda de nome ou de papel, ou quando a marca
muda. `MINOR` quando entra token ou componente. `PATCH` quando muda um valor mantendo o papel, com a
tabela de contraste atualizada no mesmo commit.

- `1.1.0` subiu um degrau na escala tipográfica.
- `1.2.0` acrescentou `.table--stack`.
- `2.0.0` trocou a marca: sai o monograma FS, entra `fgscaglioni` em minúsculas. Entram formulário
  completo, máscaras, calendário e variantes de tabela.
- `2.1.0` acrescentou card de conteúdo, alerta, diálogo, aviso passageiro e `.table-scroll`.
- `2.2.0` zerou valor literal: toda cor e todo tamanho agora vêm de token. Versão unificada.

## Pendências

1. Acento oficial: hoje `tinta`.
2. Família oficial: hoje Inter Tight + Inter + JetBrains Mono. Source Sans 3 e Geist continuam
   candidatas, e trocar significa mexer em três variáveis.
3. Distribuição: pasta copiada hoje. Pacote npm ou arquivo único compilado, quando houver um segundo
   consumidor.
4. Registro de marca: decisão pessoal, sem empresa envolvida. Se acontecer, é em nome de pessoa física,
   classes 09 e 42.
