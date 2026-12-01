# Microsoft Certification Learning Hub

**Aprenda. Pratique. Evolua. Conquiste sua certificação.**

Plataforma gratuita e independente para estudar para certificações Microsoft em português: simulados com modo treino e modo prova, laboratórios práticos, planos de estudo e um catálogo completo das certificações.

**Acesse:** https://cleybersilva.github.io/simulados-microsoft/

> Projeto independente, sem vínculo, patrocínio ou aprovação da Microsoft. As questões são escritas a partir dos guias oficiais de estudo e não são questões reais dos exames. A nota dos simulados é uma estimativa educacional.

## O que tem hoje

| Recurso | Situação |
|---|---|
| Catálogo de 53 certificações (pôster oficial, nov/2026) com busca, filtros, ordenação, grade e lista | pronto |
| Simulado **AI-200** (Azure AI Cloud Developer Associate): plano de 10 dias, 128 questões, 3 simulados, 14 labs | pronto |
| Modo treino, modo prova, aleatório, por domínio e revisão de erros | pronto (motor original preservado) |
| Trilhas por tecnologia (Fundamentals até Expert) | pronto |
| Meu progresso: anéis, simulados feitos, melhor nota, labs, backup JSON, importar e apagar | pronto |
| Tema claro, escuro e sistema, com transição | pronto |
| Central de acessibilidade (fonte, espaçamento, contraste, movimento, fonte para dislexia, modo foco, leitura em voz alta, tempo extra, sem cronômetro) | pronto, vale também no simulado |
| PWA instalável com uso offline depois da primeira visita | pronto |
| SEO, Open Graph, sitemap, robots, 404 | pronto |
| CI (dados, links, testes, E2E, axe, Lighthouse), CodeQL, Dependabot, monitoramento sintético | pronto |
| Dashboard com gráficos, modo adaptativo, flashcards, gamificação, relatório em PDF, tutor com IA | planejado, ver [docs/roadmap.md](docs/roadmap.md) |

## Rodar localmente

Requer Node 20 ou mais novo. Não há build: os arquivos do repositório são o site.

```powershell
npm ci
npm run serve        # http://localhost:4173/simulados-microsoft/
```

## Qualidade

```powershell
npm run validate     # catálogo em dia, integridade de questões e labs, links internos
npm test             # testes unitários (node:test)
npx playwright install chromium
npm run e2e          # E2E em desktop e celular, axe WCAG 2.2 AA, 8 larguras de tela
```

## Estrutura

```
index.html               hub (landing, catálogo, trilhas, labs, progresso)
assets/                  prefs.js (tema e acessibilidade), hub.js, lib.js (funções puras), hub.css (design system)
data/catalog.json        catálogo gerado por scripts/sync-catalog.mjs (não editar à mão)
ai-200/index.html        simulado AI-200 (gerado por ai-200/src/build.py)
ai-200/src/              fontes do simulado: data.js (questões, labs, plano), body.html, theme.css, a11y.css
scripts/                 sync do catálogo, validação de dados, links, servidor local, imagens, auditoria axe
tests/  e2e/             testes unitários e E2E
sw.js  manifest.webmanifest  icons/   PWA
docs/                    arquitetura, design system, relatórios, SRE, deploy e rollback, roadmap
```

## Adicionar uma certificação

1. Criar a pasta `<codigo>/` com o simulado (mesmo formato de `ai-200/src/data.js`).
2. Registrar em `IMPLEMENTED` dentro de `scripts/sync-catalog.mjs` (caminho, chave de armazenamento, descrição).
3. `npm run sync` e `npm run check`. O cartão passa de "Em breve" para "Disponível" sozinho.

Detalhes em [CONTRIBUTING.md](CONTRIBUTING.md) e [docs/architecture.md](docs/architecture.md).

## Documentação

- [Arquitetura e decisões](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Relatório de acessibilidade](docs/accessibility.md)
- [Relatório de performance](docs/performance.md)
- [Relatório de segurança](docs/security.md)
- [SRE: SLIs, SLOs e monitoramento](docs/sre.md)
- [Deploy e rollback](docs/deploy-e-rollback.md)
- [Roadmap](docs/roadmap.md)
- [CHANGELOG](CHANGELOG.md) · [SECURITY](SECURITY.md)
