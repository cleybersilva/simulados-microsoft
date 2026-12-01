# Como contribuir

1. Crie uma branch a partir de `main`.
2. `npm ci` e `npm run serve` para ver o site em http://localhost:4173/simulados-microsoft/.
3. Antes do PR: `npm run check` e `npm run e2e`.
4. Abra o PR; o CI precisa ficar verde.

## Regras de conteúdo

- Questões são escritas a partir do guia oficial do exame. Nunca copie questões reais de prova (é proibido pelo contrato de exame da Microsoft) nem de outros simulados.
- Toda questão tem 4 alternativas, um gabarito e uma explicação com o porquê; o validador confere.
- Mudar o sentido ou o gabarito de uma questão existente exige registrar o motivo no PR e no CHANGELOG.
- Certificação sem simulado pronto fica "Em breve". Não publique questões provisórias.

## Regras de código

- Sem dependências em runtime. Dependência de desenvolvimento só com motivo no PR.
- Texto dinâmico sempre passa por `esc()`.
- Estado nunca só por cor: use texto ou ícone junto.
- Animação só com `transform` e `opacity` e precisa respeitar `a11y-reduce-motion`.
- `data/catalog.json` é gerado: edite `scripts/catalog-source.mjs` ou os dados do simulado e rode `npm run sync`.
- O motor do AI-200 é gerado por `ai-200/src/build.py` a partir de um modelo fora do repositório; para correções pequenas, edite `ai-200/index.html` e `ai-200/src/*` no mesmo commit.
