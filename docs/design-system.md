# Design system

Implementado em `assets/hub.css`. Identidade própria (logo em gradiente Azure, azul elétrico e roxo, com uma linha de progresso que sobe), sem marcas da Microsoft.

## Tokens

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | #F8FAFC | #070B14 | fundo |
| `--surface` / `--surface-2` | #FFFFFF / #F1F5F9 | #111827 / #172033 | cartões, campos |
| `--ink` / `--ink-2` / `--muted` | #0B1220 / #334155 / #526077 | #E6EDF7 / #C3CEDD / #94A3B8 | texto |
| `--primary` (texto) | #0067B8 | #38BDF8 | links, destaques |
| `--primary-fill` | #0078D4 | #0078D4 | botão principal |
| `--accent` | #6D28D9 | #A78BFA | selo "Novo" |
| `--ok` / `--warn` / `--bad` | #047857 / #92400E / #B91C1C | #34D399 / #FBBF24 / #F87171 | estados |

As cores da paleta pedida (#0078D4, #38BDF8, #8B5CF6, #10B981, #06B6D4, #F59E0B, #EF4444) entram como preenchimento, gradiente e decoração. Para **texto** sobre fundo claro foram escurecidas até passar 4,5:1 (por exemplo, #10B981 tem 2,5:1 sobre branco, então texto de sucesso usa #047857). O modo escuro não usa preto absoluto: fundo #070B14 e superfícies #111827.

Tipografia: pilha de fontes do sistema (`Inter`, `Geist`, `Plus Jakarta Sans` se instaladas, depois `Segoe UI Variable`, `system-ui`), sem download. Código em `JetBrains Mono`, `Cascadia Code` ou `Consolas`. Fonte para leitura: `Atkinson Hyperlegible`, `Lexend` ou `Verdana`.

Espaço: escala de 4 px (`--s-1` a `--s-8`). Raios: 8, 12, 18 px e pílula. Alvos de toque com no mínimo 44 px nos botões e 36 px nos controles compactos.

## Componentes

| Classe | O que é |
|---|---|
| `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-sm`, `.icon-btn` | botões com microinteração (sobe 1 px, sombra, escala no clique) |
| `.badge`, `.badge-ok`, `.badge-soon`, `.badge-new`, `.badge-level` | selos; estado sempre com texto e ícone, nunca só cor |
| `.card`, `.card.interactive`, `.card.glow` | cartão; `glow` acende a borda seguindo o ponteiro |
| `.progress`, `.ring` | barra e anel de progresso com `role="progressbar"` ou `role="img"` e rótulo |
| `.input`, `.select`, `.field`, `.seg`, `.switch`, `.chip` | formulários; `.seg` e `.switch` são botões e checkboxes nativos |
| `dialog.panel` | modal nativo (`<dialog>`), com foco preso e Esc pelo navegador |
| `.toast` | aviso com `role="status"` |
| `.reveal` | entrada suave quando entra na tela (desligada com movimento reduzido) |

## Movimento

Só `transform` e `opacity`. Durações de 180 a 600 ms com `cubic-bezier(.2,.7,.2,1)`. Troca de tema usa View Transitions quando o navegador suporta. Tudo desliga com `prefers-reduced-motion`, com o interruptor "Reduzir animações" ou com "Ocultar elementos decorativos".
