# Portal de Simulados · Certificações Microsoft

Simulados, planos de estudo e laboratórios em português para certificações Microsoft.

**Acesse:** https://cleybersilva.github.io/simulados-microsoft/

## Simulados disponíveis

| Exame | Certificação | Link |
|---|---|---|
| AI-200: Developing AI Cloud Solutions on Azure | Azure AI Cloud Developer Associate | [ai-200/](https://cleybersilva.github.io/simulados-microsoft/ai-200/) |

Cada simulado traz:

- Plano de estudo por dias, com tarefas e progresso salvo no navegador
- Teoria dos domínios do guia oficial, com trechos de código e CLI
- Questões em modo treino e modo prova, aleatório, por domínio e revisão de erros
- Laboratórios práticos, marcadores de documentação oficial, pegadinhas e números para decorar

As questões são escritas a partir dos guias oficiais de estudo. Não são questões reais dos exames. Material independente, sem vínculo com a Microsoft.

## Estrutura

```
index.html          página inicial do portal
ai-200/index.html   simulado AI-200
ai-200/src/         fontes do simulado (body.html, data.js, theme.css, build.py)
```

Para um novo exame: criar a pasta `<codigo>/` com o `index.html` do simulado e adicionar um cartão em `index.html`.

## Como reconstruir o AI-200

`ai-200/index.html` é gerado por `ai-200/src/build.py` a partir de `body.html`, `data.js` e `theme.css` sobre o motor de um simulado anterior (`exemplo.html`, não versionado). Para pequenas correções, edite o `ai-200/index.html` direto.
