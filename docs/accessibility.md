# Relatório de acessibilidade

Data: 2026-12-01. Referência: WCAG 2.2 AA, WAI-ARIA, DUA.

## Testes automatizados (no CI, bloqueiam o merge)

| Página | Ferramenta | Tags | Resultado |
|---|---|---|---|
| Hub, tema claro e escuro, desktop e celular | @axe-core/playwright 4.14.1 | wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa | 0 violações sérias ou críticas |
| AI-200 (#plano, #d1, #simulados, #laboratorios), claro e escuro, desktop e celular | idem | idem | 0 violações sérias ou críticas |
| Hub e AI-200 | Lighthouse 12, categoria Acessibilidade | padrão | 100 |

## Problemas que existiam no simulado e foram corrigidos

| Problema | Critério | Correção |
|---|---|---|
| `<html>` sem `lang` | 3.1.1 | `lang="pt-BR"` |
| Título, metas e CSS dentro do `<body>` (head fechado cedo) | 4.1.1 / boas práticas | head montado corretamente no build |
| Status de sincronização com contraste 2,38:1 | 1.4.3 | cor da barra lateral |
| Links da barra lateral e dos marcadores com 17 px de altura | 2.5.8 | alvo mínimo de 24 px |
| Blocos de código com rolagem sem foco por teclado | 2.1.1 | `tabindex="0"` nos `<pre>` |
| Cronômetro obrigatório no modo prova | 2.2.1 | tempo extra (+25%, +50%, dobro) ou sem cronômetro |

## Central de acessibilidade

Fonte de 90% a 150%, espaçamento ampliado, fonte para leitura (dislexia), alto contraste (claro e escuro), reduzir animações, ocultar decorativos, modo foco, leitura em voz alta (Web Speech API, quando o navegador oferece), tempo extra e simulado sem cronômetro. Tudo persiste em `mslh-prefs-v1` e vale também no simulado.

| Perfil | O que ajuda |
|---|---|
| TEA, sensibilidade visual | ocultar decorativos, reduzir animações, modo foco |
| TDAH | modo foco, sem cronômetro, plano em tarefas curtas |
| Dislexia | fonte para leitura, espaçamento ampliado |
| Baixa visão | fonte até 150%, alto contraste, zoom sem quebrar layout (testado em 320 px) |
| Daltonismo | estados sempre com texto e ícone ("Disponível ✓", "Correto", "Incorreto"), nunca só cor |
| Deficiência visual | HTML semântico, landmarks, rótulos, `aria-live` nos resultados, ordem de foco lógica |
| Deficiência motora | tudo por teclado, alvos grandes, link "Pular para o conteúdo" |

## O que não foi testado

- Leitores de tela reais (NVDA, JAWS, VoiceOver, TalkBack). A estrutura foi pensada para eles e o axe cobre regras de ARIA, mas falta uma rodada manual. Recomendado antes de divulgar.
- Teste com pessoas usuárias dos perfis acima.
- O motor do simulado foi auditado nas 4 telas principais; telas de questão aberta e resultado de prova ainda não entram no axe automatizado.
