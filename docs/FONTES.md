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
| **WCAG 2.2** (W3C Recommendation, 2023), critério 2.5.8 (tamanho do alvo) | Alvo mínimo de 24 px (AA) e recomendação de 44 px; o sistema adota 36 px em botão, 40 px em campo | `docs/AUDIT-2026-12-05.md` (P1, alvos de toque) |
| **IN RFB nº 2.229/2024** (Receita Federal do Brasil) | Formato do CNPJ alfanumérico: 12 primeiras posições com letra ou dígito, 2 verificadores numéricos; valor no módulo 11 = código ASCII menos 48 | `js/mascaras.js` (cabeçalho, bloco cnpj); `docs/DESIGN.md` §Máscara; `CHANGELOG.md` 2.4.0 |
| **HTTP/Living Standard** e **CSS Color 5** (`color-mix`) | Uso de `color-mix()` em componentes e na rampa de mapa, sem hex literal | `css/componentes.css`, `css/graficos.css` |

Referências canônicas (URL):
- WCAG 2.1: https://www.w3.org/TR/WCAG21/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- IN RFB 2.229/2024: https://www.gov.br/receitafederal/ (buscar "Instrução Normativa 2.229")

## 2. Fórmulas e métodos de medição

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

PENDÊNCIA DE CONFIRMAÇÃO: o código não cita a origem dessas matrizes. A família canônica é a de
Viénot, Brettel & Mollon (1999), "Digital video colourmaps for checking the legibility of displays by
dichromats". Os valores acima batem com essa família, mas confirme na fonte antes de publicar a citação
como definitiva.

## 3. Tipografia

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

## 4. Formato e versionamento

| Fonte | Uso | Evidência |
|---|---|---|
| **Semantic Versioning 2.0.0** | MAJOR troca nome/papel de token ou marca, MINOR entra token/componente, PATCH muda valor | `README.md` §Versionamento; `docs/DESIGN.md` §Versionamento |
| **Keep a Changelog 1.1.0** | Estrutura de `CHANGELOG.md` (Adicionado/Alterado/Corrigido) | `CHANGELOG.md` (cabeçalho) |

Referências:
- Semver: https://semver.org/lang/pt-BR/
- Keep a Changelog: https://keepachangelog.com/pt-BR/1.1.0/

## 5. Plataforma e ferramentas citadas

| Item | Uso | Evidência |
|---|---|---|
| **Shiki** (temas `github-light` / `github-dark`) | Realce de sintaxe em dois temas no site; o sistema expõe `--code-fg`/`--code-bg` para o realce entrar por custom property | `css/prose.css`; `README.md` §Leitura longa; site `src/styles/global.css` |
| **Prism** | Alternativa de realce citada no mesmo contrato | `css/prose.css`; `docs/DESIGN.md` |
| **`<dialog>` nativo (HTML)** | Foco preso e ESC sem trap manual | `css/componentes.css`; `docs/DESIGN.md` §Mensagens |
| **`prefers-reduced-motion`, `prefers-color-scheme`** | Respeitar movimento e tema do sistema operacional | `css/base.css`, `css/graficos.css`, `js/theme.js` |
| **Safari iOS: zoom ao focar campo abaixo de 16 px** | Piso de 16 px em `--fs-field` | `css/tokens.css`; `docs/DESIGN.md` §Tipografia |
| **GitHub Actions** | CI que roda o portão em push e pull request | `.github/workflows/check.yml` |

## 6. Decisões de autor sem fonte externa

Estes pontos definem a identidade e **não têm citação** no repositório. São escolha, não norma:

- Paleta acromática com uma única cor funcional; acento no foco, link e estado ativo.
- Um raio de 2 px; pílula só em etiqueta e selo; zero sombra, zero gradiente, zero blur.
- Marca como a palavra `fgscaglioni` em minúsculas, sem monograma em página.
- Gravidade de mensagem escrita no rótulo, nunca em cor de status.
- Escala de espaço em base 4, degraus de 8; dois breakpoints de token.
- Série de dados em quatro matizes escolhidos por croma, não por luminância.

Se um dia esses pontos forem justificados por leitura externa (livro, artigo, guia de marca), a citação
entra aqui, com o trecho e a página. Até então ficam como decisão de autor.

## 7. Como manter este documento

1. Toda norma ou fonte nova que entrar no código entra aqui na mesma alteração.
2. Toda citação duvidoso fica marcada como PENDÊNCIA DE CONFIRMAÇÃO até ter a referência primária.
3. Fonte removida do código sai daqui no mesmo commit, para o documento não virar catálogo morto.

Última revisão: 2026-12-07 · sistema 2.10.0
