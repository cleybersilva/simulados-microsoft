# SRE: SLIs, SLOs e monitoramento

Propostas para um site estático gratuito. Nenhuma métrica abaixo é coletada de usuários reais: as fontes são o CI e o teste sintético agendado.

| Dimensão | SLI | SLO proposto | Fonte hoje |
|---|---|---|---|
| Disponibilidade | % de execuções do monitoramento com as 4 URLs em 200 e com conteúdo esperado | 99,5% em 30 dias | `.github/workflows/monitor.yml` a cada 6 h |
| Performance | Lighthouse (mediana de 3) nas páginas principais | Performance ≥ 95, CLS ≤ 0,1, LCP ≤ 2,5 s | Lighthouse CI em cada PR |
| Integridade das questões | banco válido (ids únicos, 4 alternativas, gabarito 0..3, explicação, domínio válido) e catálogo em dia | 100% dos deploys | `npm run validate` |
| Funcionamento dos simulados | E2E de iniciar prova, cronômetro e sem cronômetro | 100% dos deploys | Playwright |
| Persistência | progresso antigo lido pelo hub, backup ida e volta | 100% dos deploys | E2E + unitários |
| Acessibilidade | 0 violações sérias ou críticas no axe | 100% dos deploys | Playwright + axe |
| Links | 0 links internos quebrados; externos verificados | interno 100%; externo alerta | `check-links.mjs` |

## Alertas

O monitoramento abre uma issue com o rótulo `monitoramento` quando falha (uma por vez, sem duplicar). Não há paging: é um projeto pessoal.

## Erros de JavaScript

O hub registra erros não tratados no console (`window.onerror`). Não há envio para serviço externo, por privacidade e porque não há backend. Se for preciso, a opção recomendada é Application Insights com amostragem e sem dados pessoais, decidida à parte.

## Versionamento e regressões

- `CHANGELOG.md` com versões semânticas.
- `sw.js` tem `VERSION`; mudar a versão força a limpeza do cache antigo.
- Toda mudança passa por PR com CI (dados, unitários, E2E, axe, Lighthouse).
