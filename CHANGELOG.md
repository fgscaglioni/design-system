# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versionamento semântico por token.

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
