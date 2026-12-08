# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versionamento semântico por token.

## [2.10.1] — 2026-12-07

### Corrigido
- `js/mascaras.js`: campo com `data-validate` que o usuário apagava ficava marcado com
  `aria-invalid="true"` e `.field--error` até a próxima digitação válida. Ao sair do campo vazio, a marca
  agora sai, sem disparar evento.
- `data-validate="cep"` e `"telefone"` não conferiam nada: a função `valida()` devolvia `true` para
  qualquer tipo fora de cpf, cnpj, cpfcnpj, data e hora. Agora `cep` exige oito dígitos e `telefone` exige
  10 ou 11 com DDD a partir de 11. Os dois reprovam sequência de dígito repetido.
- `.input-group .field__input` tinha `min-height: 38px` literal. Passa a `calc(var(--h-field) - 2px)`,
  que mantém os 38 px atuais e acompanha o token se ele mudar.
- `.table--stack td` não quebrava palavra longa: hash e URL sem espaço passavam de `max-width: 46ch` e
  estouravam o painel no celular. Entra `overflow-wrap: anywhere`.
- `css/tailwind.css`: o bloco `@theme inline` só expunha cor. Entram `--radius-xs` e `--radius-sm`
  apontando para `--r`. Fonte fica de fora de propósito: a chave do Tailwind e o token têm o mesmo nome,
  então `--font-sans: var(--font-sans)` é referência circular e resolve para valor inválido.
- `css/design.css` passa a declarar as camadas `tokens, base, components, prose, charts` e a importar cada
  arquivo na sua camada, para o utilitário do Tailwind v4 vencer o componente sem `!important`. A ordem de
  camada depende da primeira declaração: importe `design.css` antes de `tailwindcss`.
- `docs/DESIGN.md`: `--accent` dizia "ação" no uso, contra o Princípio 2 (botão primário é tinta). Passa a
  "foco, link, ativo, caixa marcada". A tabela de tipografia recebe os degraus que faltavam (`--fs-2xs` a
  `--fs-3xl`) e as alturas `--h-ctl` e `--h-field`. A seção de validação documenta `cep`, `telefone` e a
  limpeza de erro ao esvaziar.
- `scripts/check-mascaras.mjs` cobre CEP, telefone e o blur de campo apagado, com campo falso no lugar do
  DOM.

## [2.10.0] — 2026-12-07

### Mudado
- Cabeçalho de cada arquivo de CSS e JS deixa de carregar o número da versão (`SCAGLIONI · base.css`, sem `· vX.Y.Z`). O número repetido em treze arquivos envelhecia sozinho — no dia da mudança, `graficos.css` estava em 2.6.0, `layout.css` e `design.css` em 2.8.1 e `fonts.css` e `tailwind.css` em 2.5.0 — e transformava cada release em treze edições sem efeito no conteúdo.
- `scripts/check-tokens.mjs` deixa de exigir a versão nos arquivos de CSS/JS; a verificação de versão fica restrita a `package.json`, `README.md`, `docs/DESIGN.md`, `docs/index.html` e à prosa de `docs/FONTES.md`. O restante do portão (hex, `font-size` literal, contraste, ΔE, daltonismo, acentos) não muda.

## [2.9.0] — 2026-12-07

### Corrigido
- Ritmo do `.prose`: `.prose p`, `ul/ol`, `pre`, `blockquote` e as regras de tabela e figura zeram `margin` com especificidade (0,1,1) e venciam o seletor de ritmo `.prose > * + *` (0,1,0). Parágrafo, lista e bloco de código logo depois de um bloco saíam colados nele. O respiro passa a ser declarado com a mesma especificidade, depois das regras de margem.
- Hierarquia de leitura: `.prose h3` usava `--fs-h3` (16 px) e ficava menor que o corpo (17 px). Agora h3 é `--fs-xl` (24 px) e h4 é `--fs-lg` (18 px), mantendo h2 em 28 px.
- Impressão a partir do tema escuro: `print.css` trocava `html/body` para `Canvas`/`CanvasText`, mas os elementos que leem `--text-*` continuavam com as cores do tema escuro e saíam cinza-claro sobre a folha branca. Os tokens passam a ser remapeados dentro de `@media print`.
- Impressão escondia todo `header`, inclusive o cabeçalho do artigo. A regra passa a valer só para a casca de fora (`body > header`, `body > nav`, `body > footer`, `[role="banner"]`).
- `js/theme.js` trazia a sequência de fechamento de `<script>` dentro do comentário de uso, o que quebra a página de quem injeta o arquivo inline (build que importa o arquivo como texto). O comentário foi reescrito e o contrato de escape ficou documentado.

### Adicionado
- `.link-plain` em `base.css`: link que carrega conteúdo (título de item, nome de tecnologia) fica na cor de texto, com acento no hover. Antes, todo link herdava o acento do `a` global e título virava link azul.

## [2.8.1] — 2026-12-05

### Corrigido
- `.auth__card` deixa de herdar a grade de duas colunas de `.form` e passa a coluna única (flex), com campo e botão na largura do cartão. Antes, em `login` e `register`, e-mail, senha e botão se intercalavam em duas colunas a partir de 640 px.
- `examples/login.html` e `examples/register.html` não usam mais a classe `.form` no cartão de acesso.

### Adicionado
- Seção 12 "Layout, menu e autenticação" na especificação viva (`docs/index.html`): barra e menu, abas, cartão de acesso e barra inferior, com links para as páginas de exemplo.

### Alterado
- Repositório publicado para leitura, com licença de uso restrito em `LICENSE`; o e-mail dos commits foi mantido.

### Ferramentas
- `check-tokens` passa a reprovar versão antiga citada em prosa: `sistema X.Y.Z` em índice, DESIGN e FONTES, o lockup do índice e `vX.Y.Z` no README. O histórico do changelog (número solto) e versão de produto de exemplo (`v0.4.2`) não são marcados.

## [2.8.0] — 2026-12-05

### Adicionado
- `css/layout.css` (opt-in): casca de página. `.container` (larguras), `.appbar` (barra superior), `.nav` + `.nav__link` (menu horizontal), `.tabs` + `.tab` (abas), `.shell` + `.sidenav` (menu lateral), `.auth` (login/registro), `.hero` + `.cta-row` + `.cards` (landing), `.site-footer`, `.app` + `.tabbar` (app com barra inferior). Estado ativo por `aria-current="page"` ou `aria-selected="true"`, com o acento no filete.
- `examples/`: cinco páginas de exemplo — `landing.html`, `login.html`, `register.html`, `dashboard.html` (métricas, tabela e gráfico) e `app-mobile.html` (navegação por abas na barra inferior).
- `package.json` expõe `./css/layout` e inclui `examples` em `files`.

### Alterado
- `layout.css` entra no portão de literais; toda cor e todo tamanho vêm de token.

## [2.7.0] — 2026-12-05

### Adicionado
- `css/documento.css`: documento A4 (opt-in). `.doc` (folha), `.doc-cover` com marca, título, subtítulo e metadados, `.doc-toc` com líder pontilhado e `.doc-section`. Na tela, folha A4 com moldura de 1 px; na impressão, moldura fora, capa e sumário com quebra de página e cada seção em página nova. `@page` A4 com número de página por caixa de margem onde o motor suporta.
- `templates/relatorio/relatorio.html`: modelo de relatório técnico com capa, sumário, objetivo, método (tabela), resultados (gráfico) e conclusão. Botão de exportar PDF.
- `package.json` expõe `./css/documento` e inclui `templates` em `files`.

### Alterado
- `documento.css` entra no portão de literais; toda cor e todo tamanho vêm de token.

## [2.6.0] — 2026-12-05

### Adicionado
- `css/graficos.css`: gráfico de coluna (`.chart-bars`, `.chart-bar--s1..s4`) e de linha (`.chart-line` com `.line`, `.area`, `.dot`, `.grid`, `.axis`, `.tick`), moldura `.chart` e legenda `.chart-legend` com marcador de cor e forma (`--square`, `--circle`, `--triangle`, `--diamond`).
- Mapa: `.map` com regiões SVG. Categórico em `.map__region--s1..s4`; calor em `.map__region--q1..q4`, rampa do `--accent` por `color-mix`. Legenda em `.map-legend`.
- Seção 09 "Gráficos e mapas" na especificação viva, com coluna, linha e mapa renderizados.

### Alterado
- `graficos.css` entra no agregador `design.css` e no portão de literais.
- `package.json` expõe `./css/graficos`.

## [2.5.0] — 2026-12-05

Fecha as lacunas do consumidor real (o site): leitura longa, série de dados, fonte, tema e distribuição.

### Adicionado
- `css/prose.css`: tipografia de leitura longa. Título, parágrafo, lista, citação, link, código inline, bloco de código, tabela, figura e mídia, todos por token. Entra no agregador `design.css`.
- Série de dados `--series-1..4` no claro e no escuro, distinta sob protanopia, deuteranopia e tritanopia. Cor não é canal único: legenda leva o nome, traço leva o marcador de forma.
- `js/theme.js`: aplica `data-theme` e `data-accent` antes da primeira pintura, com `localStorage` e `prefers-color-scheme`. API em `window.FGTheme` (`toggle`, `setTheme`, `setAccent`).
- `css/tailwind.css`: bridge Tailwind 4 com `@theme inline`, mapeando cor, texto e série para utilitários.
- `css/print.css`: folha de impressão opt-in, com link por extenso e bloco que não se parte.
- `css/fonts.css`: carregamento de fonte por conveniência (opt-in), com a lista de pesos que o sistema usa.
- Kit de marca em `assets/`: `favicon.svg`, `mark-icon.svg` e `og-template.svg` (card 1200×630).
- `.github/workflows/check.yml`: CI roda `npm run check` em push e pull request.

### Alterado
- `npm run check` passa a conferir também `css/prose.css` e `css/print.css`, validar a sintaxe de `js/theme.js` e rodar `check-exports`. O portão de exports, antes escrito e não executado, entra na sequência.
- `--fs-print: 11pt` entra para a folha impressa não usar tamanho literal.
- `package.json` expõe `./css/prose`, `./css/print`, `./css/fonts`, `./css/tailwind` e `./js/theme`; `assets` entra em `files`.

## [2.4.0] — 2026-12-05

### Adicionado
- CNPJ alfanumérico da IN RFB 2.229/2024 em `mascaras.js`: máscara e dígito aceitam letra maiúscula nas 12 primeiras posições, com os 2 verificadores numéricos. Valor no módulo 11 é ASCII menos 48, então o formato numérico antigo continua valendo pelo mesmo cálculo.
- `data-mask="cpfcnpj"` troca para o formato CNPJ ao receber letra, não só ao passar de 11 caracteres.
- `Mascara.alnum` exposto, ao lado de `digits`.

### Corrigido
- Letra digitada em campo CNPJ era removida caractere a caractere, deformando o número em vez de formatar. Agora minúscula normaliza para maiúscula e a máscara preserva a letra.
- Cursor restaurado por caractere mantido, não só por dígito, em campo alfanumérico.
- Exemplos da especificação com `inputmode="numeric"` em CNPJ e CPF-ou-CNPJ viram `inputmode="text"`. Teclado numérico não digita letra.

## [2.3.0] — 2026-12-05

Correções da auditoria `AUDIT-2026-12-05.md`, na ordem de gravidade.

### Corrigido
- Borda de controle em 3:1 ou mais nos dois temas: `--line-strong` claro `#8A8A82` (3,39:1) e escuro `#707078` (3,98:1). Antes 1,70:1 e 1,73:1.
- Alvos de toque no mínimo declarado: `.seg__btn` mede 36 px, `.dp-nav` e `.dialog__close` em 36 px, `.toast__close` sai de 24 px para 36 px. Mínimo tokenizado em `--h-ctl`.
- Campo em 16 px: entra `--fs-field` e vale para o campo comum e para o mono. Abaixo de 16 px o iOS dá zoom ao focar.
- Versão unificada em 2.3.0 em todos os arquivos. README dizia 2.1.0, `mascaras.js` dizia 1.0.0 e contava dezenove peças.
- `--text-4` saiu de conteúdo: número de seção e dia fora do mês usam `--text-3`.
- Especificação corrigida: `--focus-o` é o nome do token, e o botão primário é tinta, não acento. A frase dos quatro lugares do acento saiu.
- Classe `grid--1` inexistente removida do documento. Regra `@media` sem efeito em `tokens.css` removida.

### Adicionado
- `css/design.css`: agregador dos três arquivos. O ponto raiz do pacote deixa de apontar para `componentes.css` sozinho.
- `npm run check`: portão sem dependência. Reprova hex e tamanho literal fora de tokens, contraste abaixo do piso, colisão de acento alternativo com `--ok` e `--danger` e versão divergente. Testa `mascaras.js` com 18 casos.
- Contrato de fontes e de tema no README e na especificação: pesos usados, script inline pré-pintura com `localStorage` e `prefers-color-scheme`.
- Validação de faixa em `data-validate="data"` e `"hora"`, com dia real no mês e hora 00 a 23. Evento `mascara:valid` para campo bom. `init()` idempotente.
- `h4` com tamanho tokenizado. `prefers-reduced-motion` desliga transição e animação em todo o sistema.

### Alterado
- Acentos alternativos com tom próprio na mesma família de matiz: brasa claro `#6E2413` e escuro `#F2A488`, verde claro `#06382A` e escuro `#8FD8B8`. Antes repetiam `--danger` e `--ok`. Alternativa registrada e rejeitada: trocar o matiz para laranja vivo e petróleo, que passa no ΔE com folga mas muda a identidade dos dois acentos.
- `--fs-md` e `--fs-lg` viram alias de `--fs-body` e `--fs-lead`, sem número repetido.
- Regra do sistema delimitada ao que a 2.2.0 entregou: cor e tamanho de fonte vêm de token, com portão. Tamanho de caixa é do componente, salvo o alvo mínimo.

## [2.2.0] — 2026-12-05

### Corrigido
- Toda cor literal saiu dos componentes: o selo usa `--ok`, `--warn` e `--danger`, e o fundo do diálogo usa `--overlay`. Antes eram sete valores fora de token, o que violava a regra de ouro do sistema.
- Toda `font-size` literal virou token. Entram `--fs-2xs`, `--fs-cmd`, `--fs-base`, `--fs-md`, `--fs-lg`, `--fs-xl`, `--fs-2xl` e `--fs-3xl`, que eram degraus da escala preenchidos à mão.
- Versão unificada nos três CSS, no pacote e na documentação. `tokens.css` e `base.css` ainda diziam 1.1.0.
- `--on-accent` removido: era redundante com `--bg` e nunca foi usado.
- Bloco 15 renomeado de "aviso" para "nota"; o aviso passageiro é o 18.

### Alterado
- Documentação corrigida para dezoito peças, que é o número real de blocos no CSS.
- Campos de exemplo do documento de máscara passam a abrir vazios: o padrão vive no placeholder, e valor pré-preenchido inválido marcava erro ao sair do campo.

## [2.1.0] — 2026-12-05

### Adicionado
- Card de conteúdo: `__title`, `__body`, `__foot`. O card de métrica continua com `__label`, `__value`, `__note`.
- Alerta: `.alert` com `--ok`, `--atencao`, `--erro`. Gravidade pela espessura da barra e pelo rótulo, sem cor de status.
- Diálogo: `.dialog` sobre o elemento nativo `<dialog>`, com cabeçalho, corpo e rodapé.
- Aviso passageiro: `.toasts` e `.toast`, no máximo dois, saída automática em 4,5 s.
- `.table-scroll`: tabela larga rola na moldura em vez de empurrar a página.

### Corrigido
- Tabela de quatro colunas a 390 px estourava o container e criava rolagem horizontal na página.

## [2.0.0] — 2026-12-05

### Alterado
- Marca: sai o monograma FS, entra `fgscaglioni` em minúsculas. O símbolo reduzido (`fg` em bloco) fica restrito a ícone de app e favicon.
- Documentação passa a declarar identidade pessoal, sem empresa ou produto.

### Adicionado
- Formulário completo: `.form`, `.form__full`, `.form__actions`.
- Campo: `__textarea`, `__select`, `--mono`, `--error`.
- Campo composto: `.input-group` com prefixo e sufixo.
- Caixa de seleção: `.check` para checkbox e radio.
- Calendário: `.datepicker` com mês, grade de sete colunas e estados.
- `js/mascaras.js`: CPF, CNPJ, CPF-ou-CNPJ, telefone, data, hora e CEP, com dígito verificador.
- Variantes de tabela: `--compact`, `--num`.

## [1.2.0] — 2026-12-05

### Adicionado
- `.table--stack`: linha vira bloco abaixo de 640 px, com rótulo vindo de `data-label`.

## [1.1.0] — 2026-12-05

### Alterado
- Escala tipográfica sobe um degrau: corpo 17, leitura 18, nota 14, rótulo 11,5.
- `--fs-display` passa a `clamp(34px, 8vw, 76px)`.
- `--text-3` de `#75757E` para `#6E6E78`: 4,44:1 reprovava em AA, agora 4,91:1.

## [1.0.0] — 2026-12-05

### Adicionado
- Primeira versão como sistema: `tokens.css`, `base.css`, `componentes.css`.
- Dez tokens de cor, escala tipográfica, espaço em base 4, raio único, movimento e foco.
- Nove componentes base e a especificação que confere contraste no carregamento.
