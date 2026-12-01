# Arquitetura

## Discovery (estado encontrado em 2026-12-01)

| Item | Achado |
|---|---|
| Hospedagem | GitHub Pages servindo a branch `main`, base `/simulados-microsoft/` |
| Build | Nenhum. `ai-200/index.html` é gerado offline por `ai-200/src/build.py` a partir de um motor de simulado anterior (`exemplo.html`, fora do repositório) |
| Dependências | Zero em runtime. Google Fonts no simulado |
| Dados | `ai-200/src/data.js`: 128 questões (`{id,d,r,p,o[4],c,e}`), 14 labs, plano de 10 dias com 41 tarefas, 4 domínios com peso |
| Persistência | `localStorage` chave `ai200-estudo-v1` (`tasks, studied, wrong, history, best, bm, mod, labs, updatedAt`) |
| Testes | Nenhum |
| Riscos | Motor legado de 196 KB em JS puro sem testes; head do HTML fechado cedo (herança do esqueleto de artifact); sem `lang`; sem CI |

## ADR-0001: manter o site estático, sem migrar para React agora

**Contexto.** A stack de referência sugerida (React, TypeScript, Vite, Tailwind, Zustand) exigiria reescrever o motor do simulado, que concentra todo o valor do produto (questões, modos, correção, persistência) e não tinha nenhum teste.

**Decisão.** Manter HTML, CSS e JavaScript moderno (módulos ES) sem etapa de build. O hub novo é escrito do zero em módulos pequenos; o motor do simulado é preservado e recebe só ajustes cirúrgicos e testados via `build.py`.

**Consequências.**

- A favor: zero dependências em runtime, deploy idêntico ao atual, Lighthouse 98 a 100 medido, nenhum risco de perder progresso dos estudantes, nenhuma questão tocada.
- Contra: sem tipagem estática (mitigado com funções puras testadas em `assets/lib.js`, validação de dados no CI e JSDoc onde ajudar); componentes reaproveitados por convenção de CSS, não por framework.
- Quando revisitar: ao implementar o dashboard com gráficos, flashcards e modo adaptativo (roadmap), que somam estado e telas. Nesse ponto, migrar para Vite + TypeScript faz sentido; o plano de migração está em [roadmap.md](roadmap.md#migração-de-stack). Os dados (`catalog.json`, `data.js`) e as chaves de armazenamento já ficam no formato que a nova stack consumiria.

## ADR-0002: catálogo orientado a dados a partir do pôster oficial

O catálogo (`data/catalog.json`) é gerado por `scripts/sync-catalog.mjs` a partir de:

1. `scripts/catalog-source.mjs`: transcrição do pôster oficial "Become Certified" (aka.ms/CertificationsPoster, atualizado em nov/2026), com código, título oficial, área, tipo, tecnologias e marcações (novo, Expert, pré-requisito).
2. Os dados reais de cada simulado implementado (contagem de questões, labs, dias de plano, horas de lab, domínios).

Os números exibidos no site (128 questões, 14 labs...) saem desse cálculo, nunca de texto fixo. O CI falha se o JSON estiver desatualizado (`sync-catalog.mjs --check`) ou se o banco de questões tiver problema (`validate-data.mjs`). Certificações sem simulado ficam "Em breve" e não podem ter questões ou caminho (o validador garante).

## ADR-0003: preferências compartilhadas entre hub e simulados

`assets/prefs.js` é um script clássico e síncrono carregado no `<head>` de todas as páginas. Ele lê `mslh-prefs-v1`, aplica tema (`data-theme`) e classes de acessibilidade (`a11y-*`) antes da primeira pintura e expõe `window.MSLH` (`get`, `set`, `reset`). O simulado lê `MSLH` para tempo extra e simulado sem cronômetro. Mudanças em outra aba chegam pelo evento `storage`.

## Componentes

```
index.html ──> assets/prefs.js (síncrono)        tema e acessibilidade antes de pintar
           └─> assets/hub.js (módulo) ──> assets/lib.js   filtros, ordenação, progresso, backup (puro, testado)
                            └─> data/catalog.json         catálogo + estatísticas reais
ai-200/index.html ──> ../assets/prefs.js
                  └─> motor original (inline) + patches do build.py
sw.js: rede primeiro para HTML e JSON, cache com revalidação para CSS, JS e ícones
```

## Persistência

| Chave | Dono | Conteúdo |
|---|---|---|
| `ai200-estudo-v1` | motor do AI-200 | progresso do simulado (formato original, intocado) |
| `mslh-prefs-v1` | `prefs.js` | tema e acessibilidade |
| `mslh-view-v1` | hub | grade ou lista |

O hub **lê** o progresso do simulado sem migrar nem reescrever a chave: o progresso de quem já estudava aparece no hub sem nenhuma ação (testado em E2E). Backup exporta todas as chaves em `mslh-backup` v1; a importação aceita só chaves conhecidas com JSON válido. IndexedDB entra quando houver dados estruturados maiores (histórico detalhado, flashcards), ver roadmap.

## Roteamento

Sem SPA: cada página é um arquivo real, então não há problema de rota no GitHub Pages. `/simulados-microsoft/ai-200/` continua igual. O hub usa âncoras e query string (`?tech=ai&level=Associate`) para filtros compartilháveis. `404.html` usa caminhos absolutos com a base.

## Tutor com IA (preparação)

Fica para depois e não roda no navegador com chave: qualquer integração com LLM passa por um backend próprio (por exemplo, uma Azure Function) que guarda a chave em Key Vault. O desenho da camada de provedores está em [roadmap.md](roadmap.md#certification-copilot).
