# Deploy e rollback

## Como está hoje

O GitHub Pages publica direto da branch `main` (pasta raiz). Qualquer merge em `main` vai ao ar em cerca de 1 minuto.

Fluxo recomendado: branch de trabalho, PR, CI verde, merge.

## Deploy só com CI verde (recomendado, exige 2 passos do dono do repositório)

O workflow `ci.yml` já tem o job `deploy` (upload só dos arquivos públicos e `actions/deploy-pages`), que roda depois de `validate`, `e2e` e `lighthouse`. Ele fica desligado até:

1. Settings > Pages > Build and deployment > Source: **GitHub Actions**.
2. Settings > Secrets and variables > Actions > Variables: criar `PAGES_VIA_ACTIONS` = `true`.

Opcional: Settings > Branches > proteger `main` exigindo os checks `Dados, links e testes unitários`, `E2E e acessibilidade` e `Lighthouse CI`.

## Rollback

| Situação | Ação |
|---|---|
| Merge quebrou o site | `git revert <commit>` e push em `main` (ou PR de revert). O Pages republica a versão anterior. |
| Deploy via Actions | Actions > CI > execução anterior verde > Re-run jobs > `deploy` (republica aquele commit). |
| Cache do service worker preso | subir `VERSION` em `sw.js`; o navegador baixa o novo SW e apaga o cache antigo. |
| Dado do catálogo errado | corrigir `scripts/catalog-source.mjs`, `npm run sync`, PR. |

O progresso dos estudantes fica no navegador deles e não é afetado por deploy ou rollback.

## Checklist antes do merge

- [ ] `npm run check` e `npm run e2e` verdes localmente
- [ ] `CHANGELOG.md` atualizado
- [ ] `VERSION` do `sw.js` atualizado se mudou HTML, CSS ou JS
- [ ] Se mudou o simulado: `ai-200/src/*` e `ai-200/index.html` no mesmo commit
