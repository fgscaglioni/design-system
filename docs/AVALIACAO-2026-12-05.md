# Avaliação PDCA do design system

Alvo: versão 2.7.0. Data: 2026-12-05. Método: ciclo Plan–Do–Check–Action em três rodadas, um foco por
rodada, cada afirmação conferida por comando ou por medição no navegador, não por leitura no olho.

Critério de avaliação: a própria especificação (`docs/DESIGN.md`), a tabela de contraste publicada, o
portão `npm run check` e a WCAG 2.1/2.2 AA.

## Nota geral: 8,7 de 10

O sistema é disciplinado no que automatiza e ainda tem drift no que só a leitura guarda. O portão cobre
cor e tamanho de fonte; a documentação descrevia o agregador e a contagem de componentes com um estado
anterior. Este ciclo corrigiu os quatro drifts e ampliou a cobertura do portão.

| Dimensão | Nota | Motivo curto |
|---|---|---|
| Identidade e longevidade | 9 | Acromática, um acento, um raio, zero sombra e gradiente |
| Cor e contraste | 9 | Tabela publicada confere ao centésimo nos dois temas |
| Tipografia e leitura | 8 | Escala por token; agora com `prose`; falta confirmar pesos no auto-host |
| Componentes | 8 | Interface, prose, gráfico, mapa, documento; contagem documentada corrigida |
| Portão e distribuição | 8 | `check` cobre 9 CSS, exports e tema; faltava `fonts`/`tailwind` na varredura |
| Acessibilidade | 8 | Alvos 36/40, foco visível, erro por texto; série ainda sem medição própria |
| Coerência de documentação | 7 | Quatro drifts encontrados e corrigidos; risco de voltar sem portão de doc |

## Ciclo 1 — Estrutura e coerência

**Plan.** Ler inventário de arquivos, `exports`, lista de varredura do portão, e a forma como os
documentos descrevem o agregador. Âncoras: número de imports do `design.css`, número de chaves em
`exports`, versão em cada arquivo.

**Do.** Comandos:

```
grep -rnE '#[0-9a-fA-F]{3,8}' css | grep -v css/tokens.css
grep -rnE 'font-size\s*:\s*[^v;]' css
node -e "Object.keys(require('./package.json').exports)"
grep -n 'for (const file of' scripts/check-tokens.mjs
```

**Check (medido).**
- Hex literal fora de `tokens.css`: nenhum, em todos os 10 CSS.
- `font-size` literal: nenhum, em todos os 10 CSS.
- `exports`: 23 entradas, todas apontando arquivo real; `check-exports` valida os 5 specifier citados no README.
- Portão varria 7 CSS; **faltavam `fonts.css` e `tailwind.css`**.
- Versão unificada confirmada pelo `check-tokens` (tokens, base, componentes, mascaras, README, DESIGN, index).

**Action.** Os dois CSS fora da varredura entram no portão. Hoje os dois só usam token, mas a cobertura
fecha a porta para um literal futuro.

## Ciclo 2 — Números

**Plan.** Conferir contraste, alvos de toque, campo e rolagem. Âncoras: os 9 pares da tabela de contraste,
`--h-ctl` (36 px), `--h-field` (40 px), `--fs-field` (16 px), largura 390 e 780 px.

**Do.** Medição no navegador com `Emulation.setDeviceMetricsOverride` e `getComputedStyle`.

**Check (medido).**
- 390 px: `scrollWidth` 390 = `innerWidth` 390, sem rolagem horizontal.
- 780 px: sem rolagem horizontal.
- Alvos: `.btn` 36 px, `.seg__btn` 36 px, `.dp-nav` 36 px. Campo: `font-size` 16 px, altura 40 px.
- Contraste claro: os 9 pares batem com o registrado (17,58 · 8,42 · 4,91 · 2,47 · 7,19 · 17,58 · 18,04 · 1,26 · 3,39).
- Contraste escuro: os 9 pares batem (17,45 · 9,50 · 5,71 · 3,04 · 7,22 · 17,45 · 16,55 · 1,30 · 3,98).
- `check-tokens` recalcula contraste e ΔE de acento: 45 ok, 0 falha.

**Action.** Nenhum defeito de número. Registro que `.dialog__close` só tem alvo medido com o diálogo
aberto; no CSS declara 36 px, coerente com a norma.

## Ciclo 3 — Uso, documentação e impressão

**Plan.** Conferir coerência entre documento e código, tema escuro, template A4 no mobile e na impressão.

**Do.** Leitura cruzada de README/DESIGN/FONTES contra o código, e medição do template.

**Check (medido).**
- Template a 390 px: sem rolagem horizontal.
- Impressão emulada: moldura do `.doc` em 0, capa e sumário com `break-after: page`, seção com
  `break-before: page`, barra `.no-print` oculta.
- Tema escuro: `--accent` vira `#7E97FF` e a tabela recalcula para os valores escuros.
- **Quatro drifts de documentação** (defeitos reais, corrigidos neste ciclo):
  1. README dizia que o agregador importa "tokens, base, componentes e prose"; faltava `graficos`.
  2. DESIGN dizia "agregador dos quatro CSS de tela"; são cinco.
  3. DESIGN dizia "dezoito componentes e um script de máscara"; hoje são dezoito de interface, mais
     prose, gráfico, mapa, documento e dois scripts.
  4. FONTES dizia "sistema 2.6.0"; o alvo é 2.7.0.

**Action.** Os quatro textos corrigidos no mesmo commit. A lição: o portão guarda número, não prosa.
Contagem e descrição de agregador voltam a drift sozinhas a cada arquivo novo.

## Achados por gravidade

- **P2, corrigido.** Drift de documentação em quatro pontos (contagem, agregador, versão em FONTES).
- **P3, corrigido.** Portão não varria `fonts.css` e `tailwind.css`.
- **P3, aberto por decisão.** A série de dados é verificada por distância de matiz dos acentos, mas não
  tem contraste próprio medido no portão. Se a série for usada como texto sobre cor, precisa de check.
- **P3, aberto.** A origem das matrizes de dicromacia segue como pendência de confirmação em FONTES.
- **P3, limite de plataforma.** Número de página do documento sai automático só em motor com caixa de
  margem; no Chrome depende de ligar cabeçalho e rodapé no diálogo. O documento no mobile é prévia, não
  alvo de leitura.

## O que vigiar

1. Toda afirmação de contagem ou de composição no README/DESIGN entra no mesmo commit do arquivo novo.
2. Arquivo CSS novo entra na lista de varredura do portão junto com o arquivo.
3. `docs/FONTES.md` sobe a versão a cada release, como os outros documentos.
