# fgscaglioni · sistema de design 2.10.1

Identidade **pessoal**. Não é marca de empresa, produto ou negócio: é a assinatura de uma pessoa que
constrói software. Quando houver empresa, ela vem depois e não muda este sistema.

Especificação do sistema. A página `index.html` da pasta é a aplicação dele, não a fonte.
A fonte são os três arquivos CSS e o script de máscara.

## O que é

Identidade acromática com uma cor funcional. Uma pessoa, vários trabalhos, a mesma moldura.
O sistema entrega cor, tipo, espaço, forma, movimento, dezoito componentes de interface, leitura longa,
gráfico e mapa, documento A4, e dois scripts: máscara e tema.
Não entrega layout de produto: layout é decisão de cada projeto dentro da moldura.

## Arquivos

| Arquivo | O que define | Não pode conter |
|---|---|---|
| `tokens.css` | cor, tipo, espaço, raio, movimento, foco, breakpoints de token | seletor de componente |
| `base.css` | reset, títulos, parágrafo, link, foco, listas, filete, layout de documento | cor literal |
| `componentes.css` | dezoito peças: formulário, calendário, tabela, mensagem e sobreposição | valor literal de cor ou de tamanho de fonte |
| `prose.css` | leitura longa: título, parágrafo, lista, citação, código, tabela, mídia | cor literal |
| `graficos.css` | gráfico de coluna e linha, mapa de região e rampa, legenda | cor literal |
| `documento.css` | documento A4: capa, sumário, seção, página impressa (opt-in) | cor literal |
| `layout.css` | casca de página: container, barra, menu, abas, shell, auth, landing, app (opt-in) | cor literal |
| `print.css` | folha de impressão, opt-in | cor literal |
| `fonts.css` | carregamento de fonte por conveniência, opt-in | estilo |
| `tailwind.css` | bridge Tailwind 4: tokens viram utilitários | valor próprio |
| `design.css` | agregador dos cinco CSS de tela, nesta ordem | qualquer valor próprio |
| `mascaras.js` | máscara e dígito verificador de campo brasileiro | estilo |
| `theme.js` | tema e acento com persistência e `prefers-color-scheme` | estilo |
| `assets/` | marca: favicon, mark-icon e template de card social | — |

**Regra que sustenta o resto:** nenhum componente define cor ou tamanho de fonte próprios. Se um componente precisa de um
valor que não existe, o valor entra em `tokens.css` primeiro. Componente com hex ou fonte soltos é dívida.
Espaçamento de respiro usa `--sp-*`. Tamanho de caixa é do componente, salvo o alvo mínimo, que mora em `--h-ctl` e `--h-field`.
`npm run check` reprova hex e tamanho literal fora de tokens, contraste abaixo do piso e versão divergente entre arquivos.

## Instalação

```html
<link rel="stylesheet" href="design.css">
<script src="mascaras.js" defer></script>
```

Fontes não vêm carregadas. Carregue só os pesos usados, antes dos CSS:
Inter Tight 600, Inter 400/500/600 e JetBrains Mono 400/500. Sem isto, o token cai para a fonte de sistema.

O tema padrão quem consome declara com script inline antes dos CSS: lê `localStorage`
(`fgscaglioni-theme`), cai para `prefers-color-scheme` e grava de volta a cada troca. Sem isto, a
primeira pintura pisca o tema errado.

Tema e acento por atributo no `<html>`:

```html
<html data-theme="dark" data-accent="brasa">
```

Acentos: `tinta` (padrão), `brasa`, `verde`, `grafite`.

## Princípios

1. **A marca é a palavra, em minúsculas.** `fgscaglioni`, sem monograma e sem sigla. O símbolo reduzido
   (`fg` em bloco) existe só como ícone de app e favicon.
2. **A cor não decora.** O acento existe no anel de foco, no link e no estado ativo pontual
   (etiqueta, confirmação). O botão primário é tinta, não acento. Fora disso é erro de sistema.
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
| `--line-strong` | `#8A8A82` | `#707078` | borda de controle, 3:1 ou mais |
| `--text` | `#16161A` | `#F3F2EE` | título e texto principal |
| `--text-2` | `#4B4B53` | `#B6B5AE` | corpo de texto |
| `--text-3` | `#6E6E78` | `#8A8A92` | metadado e nota |
| `--text-4` | `#A2A2AA` | `#5E5E66` | placeholder, nunca conteúdo |
| `--accent` | `#1B44D6` | `#7E97FF` | foco, link, ativo, caixa marcada |
| `--series-1` | `#A63D00` | `#7FC4F0` | série de dado 1 |
| `--series-2` | `#00664D` | `#E88A8A` | série de dado 2 |
| `--series-3` | `#8E5A96` | `#E8B44A` | série de dado 3 |
| `--series-4` | `#1B1815` | `#EDE7DA` | série de dado 4 |
| `--ok` | `#15604A` | `#4FA98A` | selo de verificação aprovada |
| `--warn` | `#8A6A00` | `#D9B75A` | selo de verificação parcial |
| `--danger` | `#A83A22` | `#E0714F` | selo de verificação reprovada |
| `--overlay` | `rgba(0,0,0,.45)` | idem | fundo do diálogo |

### Contraste medido (WCAG 2.1)

Claro: texto 17,58:1 · texto-2 8,42:1 · texto-3 4,91:1 · texto-4 2,47:1 · acento 7,19:1 · filete 1,26:1 · borda de controle 3,39:1.
Escuro: 17,45:1 · 9,50:1 · 5,71:1 · 3,04:1 · 7,22:1 · 1,30:1 · 3,98:1.

`--text-4` reprova por projeto: é placeholder. `--line` reprova por natureza: é filete.
`--line-strong` não reprova: é borda de controle e mede 3:1 ou mais sobre fundo, superfície e poço nos dois temas.
Acentos alternativos, todos AA ou melhor sobre o fundo: brasa 10,63:1 claro e 9,72:1 escuro, verde
12,73:1 e 11,80:1, grafite 10,62:1 e 7,02:1. Nenhum acento alternativo repete o valor de `--ok` ou de
`--danger` no mesmo tema.

A página confere esses números no carregamento e marca divergência acima de 0,05.

### Tinta alternativa

`--text` tem uma variante fora do padrão. `<html data-ink="navy">` troca `#16161A` por `#111184` no
tema claro, 14,23:1. O tema escuro ignora a variante e mantém `#F3F2EE`. Serve para projeto que pede
tinta azul sem mudar o resto do sistema.

### Tipografia

| Token | Valor | Uso |
|---|---|---|
| `--font-sans` | Inter | corpo, interface, botão |
| `--font-display` | Inter Tight | título e marca |
| `--font-mono` | JetBrains Mono | rótulo, número, código |
| `--fs-display` | `clamp(34px, 8vw, 76px)` | capa |
| `--fs-h1` | 34 → 38 px | título de página |
| `--fs-h2` | 28 px | título de seção |
| `--fs-h3` | 16 px | título de bloco e `h4` |
| `--fs-field` | 16 px | campo. Piso do iOS: abaixo de 16 px o Safari dá zoom ao focar |
| `--fs-body` | 17 px / 1,6 | interface |
| `--fs-lead` | 18 px / 1,68 | leitura |
| `--fs-sm` | 14 px | nota |
| `--fs-mono` | 11,5 px | rótulo |
| `--fs-2xs` | 9 px | último degrau: recorte do calendário e rótulo da barra inferior |
| `--fs-xs` | 12 px | dica, erro, legenda e nota de cartão |
| `--fs-cmd` | 14,5 px | texto de botão |
| `--fs-base` | 15 px | título de diálogo e de alerta, mês do calendário |
| `--fs-md` | 17 px | título de card (igual a `--fs-body`) |
| `--fs-lg` | 18 px | título de acesso e de aviso passageiro, `h4` de leitura |
| `--fs-xl` | 24 px | assinatura `fgscaglioni` e `h3` de leitura |
| `--fs-2xl` | 32 px | valor de métrica |
| `--fs-3xl` | 40 px | assinatura grande |
| `--h-ctl` | 36 px | alvo mínimo de botão, ícone de fechar e dia do calendário |
| `--h-field` | 40 px | altura mínima de campo, `select` e área de texto |
| `--measure` | 62ch | medida de parágrafo |
| `--tr-display` | −0,045 em | tracking só acima de 32 px |

### Espaço, forma, movimento, foco

Base 4 com degraus de 8: `--sp-1..8` = 4, 8, 12, 16, 24, 32, 48, 64 px.
Raio: `--r: 2px`, `--r-pill: 999px`.
Duração: `--dur-fast: 120ms`, `--dur: 180ms`, `--ease: cubic-bezier(.2,.6,.2,1)`.
Foco: anel de `--focus-w: 2px` com `--focus-o: 2px`.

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
| gráfico | `.chart` + `__head`, `__title`, `__note`, `__foot`; `.chart-bars` / `.chart-bar`; `.chart-line` | coluna `--s1..s4`, linha `--s2..s4` |
| legenda de gráfico | `.chart-legend` + `.marker` | cor `--s1..s4`, forma `--square`, `--circle`, `--triangle`, `--diamond` |
| mapa | `.map` + `.map__region`, `.map__label`, `.map-legend` + `__step` | categórico `--s1..s4`, calor `--q1..q4` |
| documento | `.doc`, `.doc-cover` + `__brand`, `__eyebrow`, `__title`, `__subtitle`, `__meta`; `.doc-toc`; `.doc-section` | A4, capa, sumário, seção |
| link de conteúdo | `.link-plain` (base.css) | na cor de texto, acento no hover |
| casca | `.container`, `.appbar`, `.nav` + `__link`, `.shell` + `.sidenav`, `.site-footer` | ativo por `aria-current="page"` |
| abas | `.tabs` + `.tab` | ativo por `aria-selected="true"` |
| autenticação | `.auth` + `__card`, `__brand`, `__title`, `__lead`, `__foot` | login, registro |
| landing | `.hero` + `__eyebrow`, `__title`, `__lead`; `.cta-row`; `.cards` | 2 e 3 colunas |
| app | `.app` + `__main`; `.tabbar` + `__item`, `__icon` | ativo por `aria-current="page"` |

## Leitura longa

`.prose` é o contêiner de artigo. Uma medida (`--measure-read`), uma entrelinha (`--lh-read`) e
hierarquia com o resto do sistema: título em display, parágrafo em corpo, lista com marcador de
`--text-3`. Dentro do artigo o subtítulo sobe um degrau — h2 28 px, h3 24 px (`--fs-xl`), h4 18 px —
porque `--fs-h3` (16 px) é tamanho de título de interface e ficaria menor que o corpo de 17 px. O
ritmo entre blocos vale para parágrafo, lista, código, citação, tabela e figura, não só para
título: as regras que zeram `margin` nesses elementos têm a mesma especificidade do seletor de
ritmo e o repetem no fim do arquivo. Cor de texto e de fundo vêm de token. Bloco de código usa `--sunken` e aceita realce de
sintaxe por custom property (`--code-fg`, `--code-bg`), então Shiki e Prism aplicam cor sem hex no CSS
do sistema. Tabela dentro de artigo herda a linha de 1 px e o cabeçalho em `--text`.

## Impressão

`print.css` é opt-in (`media="print"`). Na folha os tokens de cor são remapeados para as cores de
sistema: `--bg`, `--surface` e `--sunken` viram `Canvas`, `--text*` viram `CanvasText`, `--line*`
viram `GrayText`. Papel não tem tema escuro, e sem o remapeamento quem imprime a partir do escuro
leva texto cinza-claro para a folha branca. Some na folha só a casca de fora (`body > header`,
`body > nav`, `body > footer`, `[role="banner"]`): um `header` genérico apagaria também o cabeçalho
do artigo. Link sai por extenso, bloco que não se parte fica inteiro, `--fs-print` assume o corpo.

## Série de dados

Quatro matizes, `--series-1` a `--series-4`, no claro e no escuro. A separação é por croma, não por
luminância, e continua distinta sob protanopia, deuteranopia e tritanopia. Cor de série nunca é o
canal único: a legenda leva o nome e o traço leva o marcador de forma. Série não divide valor com
`--accent`, `--ok`, `--warn` nem `--danger`.

## Formulários

### Máscara

O contrato é um atributo. `mascaras.js` lê `data-mask` e aplica o padrão enquanto se digita, sem perder a
posição do cursor.

| `data-mask` | Formato | Dígitos |
|---|---|---|
| `cpf` | `000.000.000-00` | 11 dígitos |
| `cnpj` | `00.000.000/0000-00` numérico ou alfanumérico nas 12 primeiras posições | 14 caracteres |
| `cpfcnpj` | troca em 11 dígitos ou ao receber letra | 14 caracteres |
| `telefone` | `(00) 0000-0000` ou `(00) 00000-0000` | 10 ou 11 |
| `data` | `dd/mm/aaaa` | 8 |
| `hora` | `hh:mm` | 4 |
| `cep` | `00000-000` | 8 |

### Validação

`data-validate` confere ao sair do campo. Aceita `cpf`, `cnpj`, `cpfcnpj`, `data`, `hora`,
`cep` e `telefone`.
`data` confere dia real no mês, com ano bissexto. `hora` confere 00 a 23 e 00 a 59.
`cep` exige oito dígitos. `telefone` exige 10 ou 11 dígitos com DDD a partir de 11. Os dois
reprovam sequência de dígito repetido, como `00000000`.
`cnpj` aceita o formato alfanumérico da IN RFB 2.229/2024: letras maiúsculas de A a Z ou dígitos
nas 12 primeiras posições, verificadores numéricos nas duas últimas. O valor de cada caractere no
módulo 11 é o código ASCII menos 48, então A vale 17 e Z vale 42. O formato numérico antigo é o
mesmo cálculo, sem caso especial. Letra nos verificadores, caractere repetido nos 14 e DV trocado
reprovam. `cpfcnpj` joga para CNPJ ao receber letra ou passar de 11 caracteres.
O campo válido dispara `mascara:valid`. O inválido dispara `mascara:invalid`, recebe
`aria-invalid="true"` e o ancestral `.field` recebe `.field--error`. Apagar o campo desfaz a
marca: `aria-invalid` sai e `.field--error` é removida, sem evento. `init()` é idempotente:
chamar de novo não duplica o ouvinte.

### Regras

- Valor de máquina em mono: `.field__input--mono`. CPF, CNPJ, telefone, data, hora e CEP são dado, não
  prosa.
- O padrão aparece no placeholder, nunca como texto pré-digitado.
- Campo `cnpj` e `cpfcnpj` usam `inputmode="text"`. Teclado numérico não digita letra, e CNPJ alfanumérico tem letra.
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

**Use.** Linha de 1 px ou tom para separar. Raio 2 px. Acento no foco, no link e no estado ativo pontual. Mono só em rótulo.
Botão com verbo curto e voz ativa. Máscara em dado brasileiro.

**Exceção declarada.** `--ok`, `--warn` e `--danger` existem para o selo de verificação do documento de
especificação. Nenhum outro componente pode usá-las: estado de produto é texto, não cor.

**Não use.** Um segundo raio. Acento decorativo. Cor de status, porque o texto carrega o estado.
`--text-4` como conteúdo. Pílula em botão de ação. Data falsa em campo de texto livre. Tabela de 4+
colunas sem `.table-scroll` ou sem `.table--stack`: ela empurra a página e cria rolagem horizontal.

## Acessibilidade

- Alvo mínimo: 36 px em botão, ícone de fechar e dia do calendário (`--h-ctl`), 40 px em campo (`--h-field`), 44 px em caixa de seleção.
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
- `2.3.0` corrigiu a auditoria de 2026-12-05: borda de controle em 3:1, campo em 16 px, alvos de
  toque em 36 px, acentos alternativos com tom próprio, versão unificada, agregador `design.css`,
  portão `npm run check` e validação de faixa em data e hora.
- `2.4.0` aceita CNPJ alfanumérico: máscara e dígito nos dois formatos, letra digitada vira
  maiúscula e `cpfcnpj` troca ao receber letra.
- `2.5.0` fecha as lacunas do consumidor real: `prose.css` para leitura longa, série de dados
  `--series-1..4` nos dois temas, `theme.js` com persistência e detecção de tema, bridge Tailwind em
  `css/tailwind.css`, `print.css`, `fonts.css` opt-in, kit de marca em `assets/` e CI que roda o
  portão em push e pull request.
- `2.6.0` acrescenta `graficos.css`: gráfico de coluna e de linha, mapa categórico e de calor,
  legenda com forma além da cor. A rampa do mapa sai do `--accent` por `color-mix`, sem hex novo.
- `2.7.0` acrescenta `documento.css`: documento A4 com capa, sumário, seção e página impressa, e o
  modelo `templates/relatorio/relatorio.html`. Exporta PDF pelo navegador; número de página por
  caixa de margem onde o motor suporta.
- `2.8.0` acrescenta `layout.css`: container, barra superior, menu horizontal e lateral, abas, shell,
  autenticação, landing e app com barra inferior. Entram as páginas de exemplo em `examples/`:
  landing, login, register, dashboard e app mobile com navegação por abas.
- `2.9.0` corrige o consumidor real de novo: ritmo do `.prose` (parágrafo, lista e código colados
  depois de um bloco), h3/h4 da leitura acima do corpo, impressão remapeando os tokens para as cores
  de sistema e escondendo só a casca de fora. Entra `.link-plain`, para link que carrega conteúdo
  (título, nome de tecnologia) não sair na cor de acento.
- `2.10.0` tira o número da versão do cabeçalho de cada CSS e JS: treze arquivos repetiam o número e
  envelheciam sozinhos. A versão fica em `package.json`, `README`, nesta especificação e no índice.
- `2.10.1` fecha lacunas de campo e de casca: `cep` e `telefone` passam a conferir comprimento e DDD,
  apagar o campo desfaz a marca de erro, o grupo de campo acompanha `--h-field`, a tabela em bloco
  quebra palavra longa, o bridge Tailwind expõe raio e `design.css` entra em camadas.

## Pendências

1. Acento oficial: hoje `tinta`.
2. Família oficial: hoje Inter Tight + Inter + JetBrains Mono. Source Sans 3 e Geist continuam
   candidatas, e trocar significa mexer em três variáveis.
3. Distribuição: repositório público para leitura, com licença de uso restrito e agregador `design.css`. O pacote não vai ao registro npm.
4. Registro de marca: decisão pessoal, sem empresa envolvida. Se acontecer, é em nome de pessoa física,
   classes 09 e 42.
