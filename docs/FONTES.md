# Fontes e referências do sistema de design

Este documento reúne as fontes que sustentam o sistema. Foi reconstruído a partir do código e da
documentação do repositório, não de um diário de leitura: o projeto não guardava um registro de autoria.
Nada aqui é inventado. Cada item diz onde aparece, e o que não tem evidência está marcado como decisão
de autor ou como pendência de confirmação.

Três tipos de item convivem:

- **Norma**: especificação externa que o sistema cita e mede contra.
- **Plataforma**: comportamento de navegador ou padrão da web que o código usa.
- **Decisão de autor**: escolha de identidade sem fonte externa. É escolha, não citação.

## 1. Normas

| Fonte | Para que o sistema usa | Evidência no repositório |
|---|---|---|
| **WCAG 2.1** (W3C Recommendation, 2018), critérios 1.4.3 (contraste de texto), 1.4.11 (contraste não textual), 2.4.7 (foco visível) | Piso de contraste 4,5:1 para texto, 3:1 para borda de controle e foco; tabela de contraste publicada | `docs/DESIGN.md` §"Contraste medido (WCAG 2.1)"; `README.md` §Contraste; `docs/index.html` (razão `(L1+0,05)/(L2+0,05)`) |
| **WCAG 2.2** (W3C Recommendation, 2023), critério 2.5.8 (tamanho do alvo) | Alvo mínimo de 24 px (AA) e recomendação de 44 px; o sistema adota 36 px em botão/ícone (`--h-ctl`) e 40 px em campo (`--h-field`), acima do mínimo | `css/tokens.css`; `docs/AUDIT-2026-12-05.md` (P1). Garantido por token, **sem verificação automática**: o portão mede contraste e distância de cor, não alvo |
| **IN RFB nº 2.229/2024** (Receita Federal do Brasil) | Formato do CNPJ alfanumérico: 12 primeiras posições com letra ou dígito, 2 verificadores numéricos; valor no módulo 11 = código ASCII menos 48 | `js/mascaras.js` (cabeçalho, bloco cnpj); `docs/DESIGN.md` §Máscara; `CHANGELOG.md` 2.4.0 |
| **HTTP/Living Standard** e **CSS Color 5** (`color-mix`) | Uso de `color-mix()` em componentes e na rampa de mapa, sem hex literal | `css/componentes.css`, `css/graficos.css` |
| **Design Tokens Format Module** (Design Tokens Community Group, versão 2025.10) | Conceito de token e de referência entre tokens | `css/tokens.css` usa custom properties de CSS, **não** o formato JSON da especificação — o vocabulário é adotado, o formato não. O documento é *Draft Community Group Report*: declara não ser padrão do W3C nem estar na trilha de padronização, e avisa para não ser citado como autoritativo |

Referências canônicas (URL):
- WCAG 2.1: https://www.w3.org/TR/WCAG21/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- IN RFB 2.229/2024: https://www.gov.br/receitafederal/ (buscar "Instrução Normativa 2.229")

## 2. Vocabulário de arquitetura

A divisão do CSS em arquivos não nasceu aqui. Os nomes vêm de dois métodos publicados, adotados de forma
parcial — o sistema usa o vocabulário e a ordem por especificidade, não a metodologia inteira:

| Método | O que o sistema adotou | O que não adotou |
|---|---|---|
| **ITCSS** (Harry Roberts), camadas *settings, tools, generic, elements, objects, components, utilities* | ordem por especificidade: token antes de base, base antes de componente, componente antes de página | as sete camadas. `tokens.css` faz o papel de *settings* e `base.css` junta *generic* e *elements*; não há *objects* nem *utilities* |
| **SMACSS** (Jonathan Snook), categorias *base, layout, module, state, theme* | a separação de **layout** em arquivo próprio (`layout.css`) e a ideia de categoria por papel, não por tecnologia | as categorias *state* e *theme*: estado mora no seletor (`[aria-current]`, `[data-theme]`), tema mora em `tokens.css` |

O que **não** tem método por trás e é decisão de autor: `prose.css` (leitura longa), `documento.css`
(folha A4), `graficos.css` (série de dados) e `print.css`. Nenhum dos dois métodos trata de texto longo,
de impressão ou de dado, e é justamente onde o sistema resolve problemas que eles não resolvem.

Referências:
- ITCSS: https://www.xfive.co/blog/itcss-scalable-maintainable-css-architecture/ (o método não tem
  documentação aberta; este artigo, escrito por Harry Roberts com a Xfive, é a referência publicada)
- SMACSS: http://smacss.com/book/categorizing
- Design Tokens Format Module: https://www.designtokens.org/tr/drafts/format/

## 3. Fórmulas e métodos de medição

O portão `scripts/check-tokens.mjs` recalcula tudo a cada execução. Os métodos:

| Método | Como o sistema usa | Evidência |
|---|---|---|
| **Luminância relativa e razão de contraste (WCAG)** | `(L1+0,05)/(L2+0,05)` sobre `#hex` normalizado | `scripts/check-tokens.mjs` (`lum`, `ratio`); `docs/index.html` (mesmo cálculo no navegador) |
| **CIE Lab** | Conversão de sRGB para Lab para medir distância entre cores | `scripts/check-tokens.mjs` (`lab`) |
| **Distância em Lab (euclidiana)** | Separação de acento alternativo e de token semântico (piso ΔE 15, mínimo sob simulação 12) | `scripts/check-tokens.mjs` (`dE`, `distinctCheck`) |
| **Simulação de dicromacia (matriz 3x3, espaço LMS)** | Distinguibilidade de `--series-1..4` e dos acentos sob protanopia, deuteranopia e tritanopia | `scripts/check-tokens.mjs` (`SIMS`); `css/tokens.css` (comentário da série) |

Observação de método: a distância é euclidiana em Lab, **não** CIEDE2000. Para o uso do sistema
(separar pares, não publicar ΔE como número absoluto) é suficiente, mas não é o padrão CIE mais recente.

As matrizes de simulação usadas são:

```
protan: [0.567 0.433 0] [0.558 0.442 0] [0 0.242 0.758]
deutan: [0.625 0.375 0] [0.700 0.300 0] [0 0.300 0.700]
tritan: [0.950 0.050 0] [0.000 0.433 0.567] [0 0.475 0.525]
```

PENDÊNCIA DE CONFIRMAÇÃO: o código não cita a origem dessas matrizes. O método de simulação por
projeção no espaço LMS é o de Brettel, Viénot & Mollon (1997), "Computerized simulation of color
appearance for dichromats", que descreve a geometria da confusão de cor para cada tipo de dicromacia.
O artigo não publica matrizes RGB→RGB prontas como as do script: elas derivam da projeção LMS descrita
ali, e a conferência dos coeficientes continua aberta. Não cite 1999 nem trate os valores como
autoritativos antes de comparar com a fonte primária.

## 4. Tipografia

| Fonte | Licença | Onde o sistema usa |
|---|---|---|
| **Inter** (Rasmus Andersson) | SIL Open Font License 1.1 | `--font-sans`, corpo e interface |
| **Inter Tight** (Rasmus Andersson) | SIL Open Font License 1.1 | `--font-display`, título e marca |
| **JetBrains Mono** (JetBrains) | SIL Open Font License 1.1 | `--font-mono`, rótulo, número, código |

Carregamento: `css/fonts.css` traz os pesos usados por `@import` do Google Fonts
(`Inter Tight 600`, `Inter 400/500/600`, `JetBrains Mono 400/500`). O README recomenda auto-hospedar.
Origem do arquivo de fonte no site irmão: Google Fonts, com subset latin e latin-ext.

Fontes do sistema anterior (site fgscaglioni, ainda não migrado): **Instrument Serif**, **Manrope** e
**JetBrains Mono**. Não fazem parte do sistema 2.x; entram aqui só como origem histórica.

Referências:
- Inter: https://rsms.me/inter/
- JetBrains Mono: https://www.jetbrains.com/lp/mono/
- Google Fonts: https://fonts.google.com/

## 5. Formato e versionamento

São **convenções de engenharia**, não normas de acessibilidade: valem porque o projeto as adota, não
porque uma autoridade as impõe.

| Fonte | Natureza | Uso | Evidência |
|---|---|---|---|
| **Semantic Versioning 2.0.0** | especificação contratual, escrita pelos autores do SemVer | MAJOR troca nome/papel de token ou marca, MINOR entra token/componente, PATCH muda valor; exige API pública documentada e proíbe alterar versão já publicada | `README.md` §Versionamento; `docs/DESIGN.md` §Versionamento |
| **Keep a Changelog 1.1.0** | convenção de opinião, declarada como tal pelo autor | Estrutura de `CHANGELOG.md` (Adicionado/Alterado/Corrigido), data em formato ISO 8601 e seção para o que ainda não foi lançado | `CHANGELOG.md` (cabeçalho) |

Referências:
- Semver: https://semver.org/lang/pt-BR/
- Keep a Changelog: https://keepachangelog.com/pt-BR/1.1.0/

## 6. Plataforma e ferramentas citadas

| Item | Uso | Evidência |
|---|---|---|
| **Shiki** (temas `github-light` / `github-dark`) | Realce de sintaxe em dois temas no site; o sistema expõe `--code-fg`/`--code-bg` para o realce entrar por custom property | `css/prose.css`; `README.md` §Leitura longa; site `src/styles/global.css` |
| **Prism** | Alternativa de realce citada no mesmo contrato | `css/prose.css`; `docs/DESIGN.md` |
| **`<dialog>` nativo (HTML)** | Foco preso e ESC sem trap manual | `css/componentes.css`; `docs/DESIGN.md` §Mensagens |
| **`prefers-reduced-motion`, `prefers-color-scheme`** | Respeitar movimento e tema do sistema operacional | `css/base.css`, `css/graficos.css`, `js/theme.js` |
| **Safari iOS: zoom ao focar campo abaixo de 16 px** | Piso de 16 px em `--fs-field` | `css/tokens.css`; `docs/DESIGN.md` §Tipografia |
| **GitHub Actions** | CI que roda o portão em push e pull request | `.github/workflows/check.yml` |

## 7. Decisões de autor sem fonte externa

Estes pontos definem a identidade e **não têm citação** no repositório. São escolha, não norma:

- Paleta acromática com uma única cor funcional; acento no foco, link e estado ativo.
- Um raio de 2 px; pílula só em etiqueta e selo; zero sombra, zero gradiente, zero blur.
- Marca como a palavra `fgscaglioni` em minúsculas, sem monograma em página.
- Gravidade de mensagem escrita no rótulo, nunca em cor de status.
- Escala de espaço em base 4, degraus de 8; dois breakpoints de token.
- Série de dados em quatro matizes escolhidos por croma, não por luminância.

Se um dia esses pontos forem justificados por leitura externa (livro, artigo, guia de marca), a citação
entra aqui, com o trecho e a página. Até então ficam como decisão de autor.

## 8. Como manter este documento

1. Toda norma ou fonte nova que entrar no código entra aqui na mesma alteração.
2. Toda citação duvidoso fica marcada como PENDÊNCIA DE CONFIRMAÇÃO até ter a referência primária.
3. Fonte removida do código sai daqui no mesmo commit, para o documento não virar catálogo morto.

Última revisão: 2026-12-07 · sistema 2.10.1
