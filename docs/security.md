# Relatório de segurança

Data: 2026-12-01. Escopo: site estático no GitHub Pages, sem backend, sem login, sem coleta de dados.

## Superfície e controles

| Risco | Controle |
|---|---|
| XSS por dados do catálogo ou do armazenamento | todo texto dinâmico passa por `esc()` (`assets/lib.js`, testado); valores numéricos vêm de cálculo |
| XSS por backup importado | `validateBackup`: só chaves conhecidas, só JSON válido, limite de tamanho, confirmação antes de gravar; nada vira HTML |
| Scripts injetados | CSP no hub via `<meta>`: `script-src 'self'`, sem `unsafe-inline` para script, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'` |
| Links externos | `rel="noopener noreferrer"` em todos os `target="_blank"`; links verificados no monitoramento |
| Segredos | nenhum segredo no repositório nem no front-end; nenhuma chave de API; tutor com IA só via backend futuro |
| Dependências | zero em runtime; dev (Playwright, axe) com versão fixa, `npm audit` no CI (0 vulnerabilidades em 2026-12-01), Dependabot semanal |
| Código | CodeQL (JavaScript) em push, PR e semanal |
| Path traversal no servidor local | `scripts/serve.mjs` recusa caminhos fora da raiz (só uso local e no CI) |
| Privacidade | sem cookies, sem analytics, sem rastreadores; progresso só no `localStorage` do navegador |

## Limitações conhecidas

- GitHub Pages não permite cabeçalhos HTTP próprios: CSP vai por `<meta>` (não cobre `frame-ancestors`), sem HSTS próprio (o domínio `github.io` já é HSTS preload).
- O simulado AI-200 usa script inline e Google Fonts, então não tem CSP restritiva. Para isso, extrair o motor para arquivo `.js` (item do roadmap).
- Secret scanning e push protection dependem das configurações do repositório (Settings > Code security), que ficam com o dono.

## Recomendações

1. Ativar secret scanning e push protection no repositório.
2. Proteger a branch `main` exigindo os checks do CI antes do merge.
3. Trocar a origem do Pages para GitHub Actions, para o deploy só acontecer com o CI verde (ver [deploy-e-rollback.md](deploy-e-rollback.md)).
