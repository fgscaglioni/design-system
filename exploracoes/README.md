# Acervo de identidade — experimentações de 05.12.2026

**Status: acervo histórico.** Nada nesta pasta é o sistema vigente. Estes arquivos não são
importados por nenhum CSS ou JS, não entram no `files` do `package.json`, não são varridos pelo
`npm run check` e não vão para o pacote publicado. Servem para responder uma pergunta só: de onde
saíram as decisões da versão 2.x e o que foi testado e recusado no caminho.

Origem: `~/vault/00-Inbox/marca-scaglioni` (05.12.2026). Cópia feita em 08.12.2026 com os bytes
intactos; os SHA-256 estão no fim deste arquivo. Nenhum arquivo foi editado.

## Linha do tempo das decisões

A sequência real de trabalho foi: medir a base herdada, propor alternativas, comparar, testar em
aplicação e auditar o risco jurídico. A leitura abaixo segue essa ordem, não a ordem alfabética.

1. **`identidade-0.1.html`** — o deck da base herdada. É o vocabulário de Vercel/Linear/Resend/xAI:
   branco frio `#FCFCFB`, tinta `#16161A`, acento `#1B44D6`, borda de 1 px, zero sombra, raio de 2 px,
   Inter + Inter Tight + JetBrains Mono, mono só em rótulo. Estes valores são exatamente os tokens da
   2.x: a base sobreviveu, o que mudou depois foi a consciência de que ela era linhagem e não marca.

2. **`referencias.html`** — a medição da linhagem. Compara valor por valor com Vercel, Linear, Resend e
   xAI e conclui que 85% da forma do deck é vocabulário comum. Lista as três decisões próprias
   (wireframe como material final, monograma dentro de moldura, regra de quatro usos do acento) e as
   quatro alavancas para sair da linhagem: papel no lugar de tela, sair da tríade Inter, cota como
   dispositivo, ação primária em contorno.

3. **`prancheta.html`** — a proposta 0.2 ("a marca mede, não decora"), construída sobre as quatro
   alavancas: papel quente `#F7F4EE`, tinta `#14120F`, azul de prumo `#17456B`, Instrument Sans +
   Martian Mono, cota e régua como dispositivo repetido, botão primário em contorno.

4. **`comparacao.html`** — 0.1 e 0.2 lado a lado, mesma estrutura e mesma copy, dois vocabulários.
   É o documento que torna a escolha explícita em vez de gosto.

5. **`documento.html`** e **`web-1-0.html`** — a 0.2 aplicada a dois formatos: um documento de leitura
   e uma página com arquitetura de 1998 ("estrutura de 1998 · ofício de 2026"). Provam que a proposta
   funcionava fora do deck, o que não bastou para adotá-la.

6. **`1996/index.html` + `1996/POV.md`** — a tese oposta: as regras da web de 1996 (uma coluna, link
   sempre sublinhado, texto antes de imagem) são regras de celular, então valem como contrato e não
   como figurino. Paleta web-safe, Newsreader + Courier Prime, alvo de toque de 44 px.

7. **`auditoria-de-semelhança.html`** — dez sistemas comparados com licença e teste de semelhança
   substancial. Veredito: a forma é vocabulário, não plágio; o CSS é autoral; a sigla FS saiu e a marca
   passou a ser o nome próprio em minúsculas. É a origem da regra de marca que o sistema pratica hoje.

8. **`DESIGN-POV.md`** — o documento de posição que amarra tudo: frase de posição, adjetivos,
   anti-objetivos, cinco regras mensuráveis e o que ainda dependia de decisão.

## O que sobreviveu e o que foi recusado

| Decisão | Onde nasceu | Destino na 2.10.1 |
|---|---|---|
| Acromático, um acento, quatro usos | 0.1 e auditoria | adotado (`--accent` em `tokens.css`) |
| Borda de 1 px, zero sombra, raio 2 px | 0.1 | adotado (`--line`, `--r`) |
| Mono só em rótulo, caixa alta, tracking | 0.1 | adotado (`--font-mono` e rótulos) |
| Marca é o nome em minúsculas; FS sai; símbolo só em favicon e app icon | auditoria | adotado (`docs/DESIGN.md`, `assets/`) |
| Papel quente `#F7F4EE` e azul de prumo `#17456B` | 0.2 | recusado; o fundo segue `#FCFCFB` |
| Instrument Sans + Martian Mono | 0.2 | recusado; segue Inter/Inter Tight/JetBrains Mono |
| Cota e régua como dispositivo repetido | 0.2 | recusado |
| Ação primária em contorno | 0.2 | recusado; botão primário é tinta |
| Paleta web-safe e Newsreader/Courier Prime | 1996 | recusado |
| Link sempre sublinhado | 1996 | parcial: o sistema usa filete de 1 px em todo link, não sublinhado textual |
| Alvo de toque de 44 px | 1996 | recusado; o sistema fixa 36 px (`--h-ctl`) e 40 px (`--h-field`) |
| Uma coluna, texto antes de imagem | 1996 | já era doutrina: mobile first, o desktop só ganha margem e escala |

A leitura honesta do acervo é esta: a 0.2 e a 1996 foram alternativas medidas e recusadas. O sistema
publicado é a base 0.1 corrigida, com a doutrina de marca que saiu da auditoria de semelhança.

## Como abrir

Os decks são HTML autocontido, sem build e sem dependência de servidor: abra por `file://` no
navegador.

Exceção: `auditoria-de-semelhança.html` linka `../css/tokens.css`, `../css/base.css` e
`../css/componentes.css`. Ele foi escrito para viver um nível abaixo da raiz do repo, e nesta pasta
esse caminho resolve para o CSS vigente. Consequência: o texto, os números e as conclusões são os do
original de 05.12.2026, mas a pele é a da versão atual. Pequenas diferenças visuais em relação à
captura da época são esperadas e não indicam erro de cópia.

## Isolamento do produto

- `package.json` → `files` não inclui `exploracoes/`; o tarball não carrega esta pasta.
- `npm run check` não varre estes arquivos: `check-tokens.mjs` usa lista fixa de CSS e
  `check-exports.mjs` lê `exports`.
- Nenhum arquivo aqui tem `<link>` para o pacote, exceto a auditoria citada acima, que só lê.

## Integridade

SHA-256 dos arquivos copiados, conferido contra a origem em 08.12.2026:

```
ccc7014edae844c99027c78dbfdf0efbb76750db7008f4700278778d3cc38308  1996/POV.md
23a47eba7f2497104e4359bd29c5f2373ede3c9d6ceab5ef2fa588f4bfe884b8  1996/index.html
a9bc8676b18e039066031f16edd86c258225115f37e36ea00dfe1d36023bae23  DESIGN-POV.md
150a05bb9910edc0267a03ef041e6929f02bb3d09b575c73533c5824c56addba  auditoria-de-semelhanca.html
9afcd0834dd3bd36d86e6f4b5affb6e46194e5f68f570e19ec5886f3d59e0630  comparacao.html
34d503976af12208e3619723cfcdebf9345cc1a747d416cfa718c90551de3fea  documento.html
2d79e73cefa60058ec9f8d779eb1ef243019ffb61c4f35630356163348800ac6  identidade-0.1.html
66843fe302d8e93f569a4a87f4112eff9a582ed7b285d6c185bf0d36fd1b0d93  prancheta.html
8e48b812b7382392bf3bfb4f7c617c706fb99c709a9483c47d60487d63e711db  referencias.html
cb2114a966019cb64e5d2e51607f5ea0767f2b4f5e5d16031d3579bb754b8e97  web-1-0.html
```
