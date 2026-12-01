# Changelog

Formato baseado em Keep a Changelog. Versões semânticas.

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
