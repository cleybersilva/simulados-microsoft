# Como criar um simulado novo

Cada exame é um pacote de três arquivos em `<slug>/src/` (slug = código em minúsculas, ex.: `az-104`). A página `<slug>/index.html` é gerada a partir do motor do AI-200, que é o modelo de referência. Não edite `index.html` à mão.

```
<slug>/src/meta.json   código, nome da certificação e do exame, descrição do cartão
<slug>/src/data.js     domínios, plano, questões, links, marcadores e labs (mesmo formato de ai-200/src/data.js)
<slug>/src/body.html   barra lateral, plano, teoria por domínio, simulados, labs, marcadores, sobre a prova
```

## Antes de escrever

1. Leia **inteiros** `ai-200/src/data.js` e `ai-200/src/body.html`. Eles são o contrato: mesmas variáveis, mesmos ids, mesmas classes, mesma estrutura de seções. Só o conteúdo muda.
2. Abra o guia de estudo oficial: `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<codigo-em-minusculas>`. Anote a data de atualização, os grupos de habilidades com o peso em %, e cada habilidade listada. A página da certificação (`learn.microsoft.com/credentials/certifications/...`) dá duração, formato, idiomas e avaliação prática. Se o guia não existir ou o exame estiver aposentado, pare e relate.
3. Fontes aceitas para o conteúdo: Microsoft Learn (`learn.microsoft.com`), GitHub Docs (`docs.github.com`) e links `aka.ms` oficiais. Nada de dumps, perguntas "reais" de prova ou sites de terceiros. Tudo o que entrar precisa ser verificável nessas fontes.

## meta.json

```json
{ "code": "AZ-104", "title": "Azure Administrator Associate", "exam": "Microsoft Azure Administrator",
  "description": "Uma ou duas frases em pt-BR sobre o que o exame cobre (aparece no cartão do hub).",
  "guideUpdated": "2026-10-24" }
```
Não inclua `published`: quem revisa o pacote marca `"published": true` e só então o exame entra no catálogo. `title` exatamente como no catálogo (`scripts/catalog-source.mjs`). `guideUpdated` = a data de "Skills measured as of ..." do guia (formato AAAA-MM-DD).

Confira cada URL de `LINK`, `MSMOD` e `GO` com `curl -sIL -o /dev/null -w "%{http_code}"` (precisa dar 200). Exemplo pronto de pacote Fundamentals: `az-900/src/`.

## data.js

- `DN`: um domínio por grupo de habilidades do guia, na ordem do guia, ids `d1`, `d2`, ... Nome curto em pt-BR.
- `WEIGHT`: questões de cada domínio por simulado, proporcional ao peso do guia, somando 20 (como o AI-200).
- `Q`: **128 questões** (aceitável 120 a 140), distribuídas na proporção dos pesos. Cada uma: `{id, d, r, p, o:[4], c, e}`.
  - `id` único (prefixo por domínio, ex.: `a1`, `b1`...). `r` = chave de `LINK` (opcional; sem `r` usa `DLINK` do domínio).
  - Enunciado em cenário, como na prova: empresa, requisito, restrição. Misture níveis (conceito, escolha de serviço, configuração, troubleshooting).
  - 4 alternativas plausíveis e distintas; `c` é o índice da correta (o motor embaralha a ordem na tela).
  - `e` explica por que a correta resolve e por que o distrator principal não. Comandos e nomes de configuração entre crases.
  - Cubra todas as habilidades do guia ao menos uma vez.
- `PLAN`: dias de estudo (`label:"Dia N"`) mais a etapa final de prova, como no AI-200. Fundamentals: 7 dias. Associate e Specialty: 10. Expert: 14. Ids de tarefa únicos; o terceiro campo aponta para uma chave de `GO`, um `dNq` (simulado do domínio) ou um id que existe no `body.html` (ex.: `d2-3`).
- `GO`: mantenha as chaves internas; `ms` aponta para a avaliação prática oficial do exame se existir (confira na página da certificação), senão para o guia de estudo; `video` só se houver Exam Prep oficial, senão remova a chave e as tarefas que a usam; `sandbox` = `https://aka.ms/examdemo`.
- `LINK`, `DLINK`, `MSMOD`, `MODDOM`, `MAPMS`, `RMAP`, `LA`, `ML`: mesmo formato; só URLs oficiais que você abriu e confirmou.
- `LABS`: 10 a 14 labs práticos (Fundamentals: 6 a 10), com `l0` de preparação. Diga o custo real (`Grátis`, `Custo baixo (...)`, `Trial de 30 dias`, `Ambiente de desenvolvedor`) e o requisito de licença quando houver (Microsoft 365 E5 trial, Dynamics 365 trial, Power Platform developer plan, GitHub Free). Passos executáveis, `code` quando fizer sentido, `check` verificável, `tp` com ids de tópicos que existem no body, `ms` com chaves de `MSMOD`, e sempre a limpeza de recursos pagos.

## body.html

Copie a estrutura do `ai-200/src/body.html` e troque o conteúdo:

- Barra lateral: código, nome, número de domínios, "de N" dias, um link `data-nav` por domínio com o peso do guia (`25–30%`) e a barra `wbar` (`left` = mínimo/escala, `width` = (máximo − mínimo)/escala, em %, escala 30% ou o maior teto do guia arredondado para cima a múltiplo de 10; ajuste o texto "Barras na escala"). Rodapé com a data do guia e o link oficial.
- Plano: `eyebrow` com o nome da certificação, título "Plano de N dias", texto de abertura.
- Uma `<section data-view="dN">` por domínio, com tópicos `id="dN-1"`, `dN-2`... (um por habilidade ou grupo do guia), teoria densa e correta no mesmo estilo (tabelas, listas, `pre` com comandos), e `id="dN-peg"` com as pegadinhas do domínio, terminando com o botão `data-quiz="dN"`.
- Simulados: `#domsel` com uma `<option>` por domínio.
- Pegadinhas e cola, laboratórios, marcadores: mesma estrutura.
- Sobre a prova (`data-view="relatos"`): formato, duração, nota de aprovação 700, idiomas, renovação, avaliação prática, o que mudou recentemente. Só fatos das páginas oficiais.

## Regras de texto

Português do Brasil, termos técnicos no original em inglês quando é assim que aparecem na prova e no portal. **Nunca use travessão (—)**: use vírgula, dois-pontos, parênteses ou ponto. Sem emojis. Não invente números, preços, limites ou recursos: na dúvida, não afirme.

## Validar

```
node scripts/build-exams.mjs <slug>
node scripts/validate-data.mjs --exam <slug>
```
Os dois precisam passar sem erro. Não rode `sync-catalog.mjs` nem faça commit: o catálogo é regenerado uma vez no fim.
