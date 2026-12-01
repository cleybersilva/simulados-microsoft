# Roadmap

O que ficou pronto nesta entrega está no [README](../README.md). Abaixo, o que foi pedido e **ainda não existe**, em ordem sugerida. Nada disso aparece no site como funcionalidade: o site mostra só o que funciona.

## Fase 4: experiência de aprendizagem

1. **Dashboard por certificação** com gráficos acessíveis (evolução das notas, radar por domínio, distribuição de respostas, desempenho semanal, mapa de calor de atividade). Hoje o histórico guarda só nota total por simulado: precisa passar a guardar acertos por domínio e tempo por questão.
2. **Modo adaptativo local**: priorizar domínios com menor acerto e repetição espaçada (SM-2 simplificado) usando o histórico acima.
3. **Flashcards** a partir dos "números para decorar" e pegadinhas, com virada de cartão (e alternativa sem movimento), repetição espaçada e atalhos de teclado.
4. **Relatório de simulado** com pontos fortes e de atenção, exportação em CSV/JSON e PDF (via impressão do navegador) e card de desempenho para compartilhar.
5. **Gamificação equilibrada**: XP por aprendizagem (acertar questões novas, concluir labs), conquistas, metas diárias e semanais, sem punir pausas.
6. **Plano configurável**: 7, 10, 15, 30 dias ou personalizado, considerando horas por dia.
7. **Novos tipos de questão**: múltiplas respostas, verdadeiro ou falso, estudo de caso, associação, ordenação (drag and drop com alternativa por teclado). Exige evoluir o formato `{id,d,r,p,o,c,e}` com campo `type` mantendo compatibilidade.
8. **Favoritos, anotações e dificuldade por questão** no modo treino.

## Migração de stack

Quando os itens 1 a 5 começarem, migrar para Vite + TypeScript (React opcional) com:

- motor do simulado extraído de `ai-200/index.html` para módulos tipados, com testes de regressão comparando a correção antiga e a nova nas 128 questões;
- schemas Zod para `catalog.json` e para o banco de questões;
- IndexedDB (histórico detalhado, flashcards) com migração lendo `ai200-estudo-v1` e mantendo a chave antiga como backup;
- mesma base `/simulados-microsoft/` e mesmas URLs.

## Novos simulados

Candidatos pelo pôster: AZ-900, AI-901, SC-900, PL-900 (Fundamentals); AZ-104, AI-103, DP-600, DP-700, SC-200, SC-300 (Associate); AZ-305, AZ-400, SC-100 (Expert). Cada um exige banco de questões próprio, revisado contra o guia oficial.

## Certification Copilot

Camada `services/ai-tutor` com interface única (`explain(question)`, `recommend(progress)`) e provedores plugáveis (Azure OpenAI, Anthropic Claude, OpenAI, Gemini, modelo local). A versão 1 é **local** (regras sobre o histórico). Integração com LLM só através de backend próprio (por exemplo, Azure Functions com Key Vault e limite de uso), nunca com chave no navegador ou no GitHub Pages. RAG sobre os guias oficiais e a documentação do Microsoft Learn.
