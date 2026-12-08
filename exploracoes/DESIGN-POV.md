# DESIGN-POV — Scaglioni

Versão 0.2, criada em 05/12/2026. Documento de posição. Duas aplicações existem: `index.html` (deck 0.1,
linhagem Vercel/Linear) e `prancheta.html` (proposta 0.2, desenho técnico). `comparacao.html` mostra as
duas lado a lado.

## 0. Situação das versões

A 0.1 é a base herdada: reconhecível como ferramenta de desenvolvimento, sem assinatura própria. A 0.2
muda quatro eixos: papel quente no lugar do branco frio, Instrument Sans e Martian Mono no lugar da
tríade Inter/Geist/JetBrains, cota e régua como dispositivo repetido, ação primária por contorno no lugar
do bloco preto. Medição da 0.2: tinta `#14120F` sobre papel `#F7F4EE` dá 17,03:1; azul de prumo `#17456B`
sobre papel dá 9,11:1.

## 1. Frase de posição

Ferramenta boa parece instrumento, não campanha. A interface mostra a estrutura, coloca o conteúdo na
frente e reserva o único gesto cromático para o ponto onde o usuário decide.

## 2. Adjetivos e anti-objetivos

Adjetivos: precisa, sóbria, legível.
Anti-objetivos: startup colorida, dashboard de vendas, template com sombra.

## 3. Cinco regras de bom, mensuráveis

1. Corpo de texto entre 16 e 18 px, entrelinha 1,6 a 1,7, medida de linha até 70 caracteres.
2. Superfícies separadas por linha de 1 px ou por degrau de tom. Nunca por sombra difusa.
3. Um raio só: 2 px em controles e cartões, 0 em tabela e mídia. Pílula apenas em etiqueta de estado.
4. Cor de acento em quatro lugares e nenhum outro: anel de foco, link, item ativo de navegação, ação
   primária. Contraste medido mínimo 4,5:1.
5. Rótulo técnico em mono, caixa alta, 10 a 11 px, tracking 0,08 em. Mono nunca em parágrafo.

## 4. Referências medidas

Estilo computado lido dos sistemas, não lembrado de imagem.

**Aviso de linhagem.** A forma do deck 0.1 é, em 85%, o vocabulário comum de Vercel, Linear, Resend e
xAI: acromático, borda de 1 px, zero sombra, tracking negativo, uma cor só, mono em rótulo. O que é
decisão própria está em `referencias.html`, seção 02. A 1.0 precisa sair dessa base, não refiná-la.

- **Vercel** (`popular-web-designs/templates/vercel.md`): borda por sombra `0 0 0 1px rgba(0,0,0,.08)`
  em vez de `border`; tracking negativo progressivo, `-2.4px` a 48 px e `normal` a 14 px; três pesos,
  400, 500, 600, sem 700; texto principal `#171717`, não preto puro.
- **Linear** (`popular-web-designs/templates/linear.app.md`): elevação em tema escuro por degrau de
  luminância do fundo (`rgba(255,255,255,.02)` a `.05`), não por sombra; uma única cor cromática no
  sistema inteiro; texto principal `#f7f8f8`, não branco puro.
- **Wikimedia** (referência de leitura, não de interface): corpo de artigo em 16 px com entrelinha 1,6
  e medida de 65 a 75 caracteres. É o piso de conforto que validei ao trocar a fonte no deck.

## 5. Decisões que um template não tomaria

1. **Wireframe como material final, não rascunho.** A seção 05 do deck mostra estado vazio de produto
   desenhado com a mesma linguagem do produto cheio (`index.html`, componentes e "wireframe como material").
2. **Identidade acromática com uma cor só, funcional.** A paleta tem dez neutros e exatamente um acento,
   com quatro usos permitidos (seção 03). Acento decorativo é erro de sistema, não gosto.
3. **Monograma tipográfico dentro de moldura de 1 px.** Sem desenho autoral de letra: FS em Inter Tight
   600, tracking -0,05 em, na caixa (seção 02). A marca fica consistente com o wordmark e escala sem
   redesenho.

## 6. Teste do detalhe

- Trocar o raio de 2 px por 8 px: o produto passa a "amigável" e perde o ar de instrumento. Muda o sentido.
- Trocar a borda de 1 px por sombra difusa: a hierarquia vira elevação material, o wireframe deixa de ser
  linguagem. Estraga.
- Trocar o acento para uma segunda cor de status: o sistema perde a regra de quatro usos, a marca vira
  dashboard. Estraga.

## 7. O que ainda depende do Fabrício

Monograma (A, B, C), acento (tinta, brasa, verde, grafite), família tipográfica (Inter, Source Sans 3,
Geist), nome jurídico ou de estúdio, wordmark só texto ou com caixa, favicon, voz do site pessoal.
