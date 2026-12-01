# CLAUDE.md · Microsoft Certification Learning Hub

Site estático (GitHub Pages, base `/simulados-microsoft/`), sem build e sem dependências em runtime. Português do Brasil. Não usar travessão em textos.

## Comandos

- `npm run serve`: servidor local em http://localhost:4173/simulados-microsoft/
- `npm run sync`: regenera `data/catalog.json` (nunca editar à mão)
- `npm run check`: validação de dados e links + testes unitários
- `npm run e2e`: Playwright (desktop e celular) com axe
- `npm run images`: regenera ícones PNG e `icons/og.png`

## Mapa

- `assets/prefs.js`: tema e acessibilidade, síncrono no head de TODAS as páginas, expõe `window.MSLH`
- `assets/lib.js`: funções puras (filtros, progresso, backup, `esc`); qualquer lógica nova testável vai aqui
- `assets/hub.js`: DOM do hub; `assets/hub.css`: design system (tokens em `:root`)
- `scripts/catalog-source.mjs`: pôster oficial transcrito; `IMPLEMENTED` em `sync-catalog.mjs` marca simulados prontos
- `ai-200/index.html`: gerado; fontes em `ai-200/src/` (`data.js` tem as questões)

## Regras

- Não alterar questões, gabaritos ou explicações sem pedido explícito; `tests/data.test.mjs` confere 128 questões e 14 labs.
- A chave `ai200-estudo-v1` é do motor do simulado: o hub só lê.
- Certificação sem simulado fica "Em breve", sem conteúdo inventado.
- Todo texto dinâmico passa por `esc()`; CSP do hub proíbe script inline.
- Mudou HTML, CSS ou JS servido: subir `VERSION` em `sw.js` e registrar no `CHANGELOG.md`.
- Nenhuma chave de API no front-end; IA só via backend futuro (docs/roadmap.md).
