# Changelog

Formato baseado em Keep a Changelog. Versões semânticas.

## [2.2.0] - 2026-12-19 · Trilha de engenharia de dados

### Adicionado
- Simulados DP-700 (Microsoft Fabric), DP-750 (Azure Databricks) e DP-800 (SQL com IA): 128 questões cada, plano de 10 dias e 41 labs no total. DP-750 e DP-800 seguem os guias que passam a valer em 14/01/2027.
- Registro dos simulados publicados desde a 2.1.0: AB-900, AI-103, AI-300, AI-500, AI-901, AZ-104, AZ-305, AZ-400, AZ-700, AZ-802, DP-300, DP-600, DP-900, GH-300, GH-900, PL-300, PL-900, SC-200, SC-300, SC-900.

## [2.1.0] - 2026-12-01 · Simulados para todo o catálogo

### Adicionado
- Gerador `scripts/build-exams.mjs`: cada exame é um pacote em `<slug>/src/` (meta.json, data.js, body.html) e a página usa o motor do AI-200.
- Simulado AZ-900 (Azure Fundamentals): 128 questões, plano de 7 dias, 9 labs.
- Validação por exame (`validate-data.mjs --exam <slug>`) com checagem cruzada entre plano, teoria, labs e links oficiais.
- Teste E2E de fumaça para todos os simulados; seletor de exame nos laboratórios do hub.
- Guia `docs/novo-simulado.md`.

### Alterado
- Catálogo marca como "Disponível" todo exame com pacote gerado; "Meu progresso" mostra só os exames começados.
- Hero com menos espaço no topo; selo mostra quantos simulados estão disponíveis.

## [2.0.0] - 2026-12-01 · Microsoft Certification Learning Hub

### Adicionado
- Novo hub: navbar responsiva, hero com ilustração animada de serviços Azure, indicadores calculados dos dados reais, catálogo com busca, filtros (tecnologia, área, nível, disponibilidade), ordenação, grade e lista, filtros na URL.
- Catálogo com as 53 certificações do pôster oficial (nov/2026), gerado por `scripts/sync-catalog.mjs`; só o AI-200 está "Disponível".
- Trilhas por tecnologia, vitrine de simulados, os 14 labs do AI-200 e "Meu progresso" (anéis, simulados, melhor nota, labs, backup JSON, importação e reset com confirmação).
- Tema claro, escuro e sistema, persistido e compartilhado com o simulado.
- Central de acessibilidade: fonte, espaçamento, fonte para leitura, alto contraste, reduzir animações, ocultar decorativos, modo foco, leitura em voz alta, tempo extra e simulado sem cronômetro.
- PWA (manifest, service worker, ícones), SEO (Open Graph, Twitter Card, sitemap, robots, dados estruturados) e 404.
- Testes: unitários (`node:test`), E2E em desktop e celular, axe WCAG 2.2 AA, 8 larguras de tela.
- CI (validação, unitários, `npm audit`, E2E, Lighthouse CI, deploy opcional via Actions), CodeQL, Dependabot e monitoramento sintético a cada 6 h.
- Documentação: arquitetura e ADRs, design system, relatórios de acessibilidade, performance e segurança, SRE, deploy e rollback, roadmap.

### Alterado (simulado AI-200)
- `lang="pt-BR"`, head montado corretamente, meta description e Open Graph.
- Fontes sem bloquear renderização (LCP no celular de 2,8 s para 2,0 s).
- Contraste do status de sincronização, alvos de toque de 24 px, blocos de código focáveis.
- Link para o hub e para tema e acessibilidade na barra lateral.
- Nenhuma questão, alternativa, gabarito, explicação, lab ou tarefa do plano foi alterada (verificado por teste).

## [1.1.0] - 2026-12-01
- Repositório renomeado para `simulados-microsoft` e transformado em portal; AI-200 em `/ai-200/`.

## [1.0.0] - 2026-12-01
- Simulado AI-200 em 10 dias.
