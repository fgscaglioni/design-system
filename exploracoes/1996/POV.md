# POV — Scaglioni 1996

Versão 1.0, 05/12/2026. Recomeço sobre a era, não sobre o pastiche. Deck: `1996/index.html`.

## 1. Posição

A web de 1996 acertou em três coisas por limitação técnica: uma coluna, link sempre sublinhado, texto
antes de imagem. Em 2026 o celular devolveu as três limitações. Portanto: as regras de 1996 são regras
de celular, e a identidade as adota como contrato, não como figurino.

## 2. Adjetivos e anti-objetivos

Adjetivos: documental, sóbrio, legível.
Anti-objetivos: nostalgia com GIF, página de fã de banda, portfólio de agência.

## 3. Cinco regras mensuráveis

1. Uma coluna. Medida entre 32 e 38 rem, sempre. Duas colunas de texto reprovam por definição.
2. Link sempre sublinhado, em qualquer contexto, com contraste mínimo de 4,5:1 sobre o papel.
3. Nada de texto abaixo de 14 px em corpo, nem abaixo de 10 px em rótulo.
4. Paleta fechada em sete valores web-safe. Qualquer tom fora dos múltiplos de 51 reprova.
5. Alvo de toque de 44 px de altura em elemento clicável que não seja link dentro de parágrafo.

## 4. Referências medidas

- **Paleta de 216 cores web-safe**, canal em múltiplos de 51 (00, 33, 66, 99, CC, FF). Verificado: os sete
  tokens usados caem em 00, 33, 66, CC, EE e 551A8B, todos valores históricos de navegador, não escolha
  estética.
- **Contraste WCAG 2.1**, medido no navegador: `#000000` sobre `#FFFFFF` 21,00:1; `#333333` 12,63:1;
  `#666666` 5,74:1; `#0000EE` 9,40:1; `#551A8B` 11,01:1; `#CCCCCC` 1,61:1, reprova para texto e fica
  restrito a filete.
- **Tipografia da era**: Times como padrão do navegador e Courier como padrão de código, de 1993 a 1999.
  A identidade usa equivalentes desenhados para tela, Newsreader e Courier Prime, em vez de imitar o
  original com serifa de sistema.
- **Medida de 1996**: página de 640 × 480 com margem de 20 px resultava em cerca de 600 px de coluna,
  o mesmo valor de um celular moderno. A coincidência é o argumento da tese.

## 5. Decisões que um template de 1996 não tomaria

1. **Monograma de bitmap em grade de 10 × 7**, com escala só em múltiplos inteiros (10, 20, 30, 40…).
   A regra existe porque tamanho fracionário desmancha o pixel.
2. **Paleta derivada da limitação**, não da nostalgia: os sete tokens são os únicos que a tela de 8 bits
   entregava com segurança.
3. **Mobile first real**: o CSS nasce no celular e o desktop só acrescenta margem, corpo e a coluna de data
   do índice. Nada é escondido em tela pequena.
4. **Proibição escrita de oito peças da era** (blink, frames, mosaico de fundo, contador, selo de resolução,
   texto em imagem, botão com relevo, "em construção" sem data).

## 6. Teste do detalhe

- Trocar o link sublinhado por link só colorido: no celular não existe cursor, então o link deixa de ser
  reconhecível. Estraga a regra 2.
- Trocar a escala inteira do monograma por escala livre: o pixel vira mancha em 18 px. Estraga a marca.
- Trocar `#333333` por `#999999` no corpo: cai de 12,63:1 para 2,85:1. Reprova.
- Trocar a coluna de 38 rem por 60 rem: passa de 70 caracteres por linha e a leitura perde o ritmo.

## 7. Pendências

Serifa em tudo ou sans nos títulos de interface; visitado em roxo histórico ou em cinza; descritor
"software e método" na assinatura; Courier Prime ou mono contemporânea.
