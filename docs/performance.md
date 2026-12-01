# Relatório de performance

## Medição local (2026-12-01)

Condições: Lighthouse 12 com o Chromium do Playwright (build 1255), Windows 11, servidor local `scripts/serve.mjs` (sem compressão, sem CDN), perfil padrão do Lighthouse (celular: Moto G Power emulado, 4G lento simulado; desktop: `--preset=desktop`). Uma execução por linha.

| Página | Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Hub | celular | 99 | 100 | 100 | 100 | 1,7 s | 0 | 0 ms |
| Hub | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms |
| AI-200 (antes) | celular | 91 | 100 | 100 | 90 | 2,8 s | 0,007 | 0 ms |
| AI-200 (depois) | celular | 98 | 100 | 100 | 100 | 2,0 s | 0,007 | 0 ms |
| AI-200 (depois) | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0,019 | 0 ms |

Metas pedidas: Lighthouse 95 ou mais nas 4 categorias, LCP até 2,5 s, CLS até 0,1: **atingidas nessas medições locais**. INP não é medido pelo Lighthouse em laboratório (TBT 0 ms é o indicador substituto); INP real só com dados de campo, que este projeto não coleta.

No CI, o Lighthouse CI roda 3 vezes por página (mediana) e falha abaixo de 95 em qualquer categoria ou CLS acima de 0,1.

## O que foi feito

- Hub sem dependências e sem fontes externas; CSS de 25 KB e JS em módulos (`hub.js` + `lib.js`), sem bloqueio de renderização além do `prefs.js` (2 KB, necessário para não piscar o tema).
- Catálogo em JSON com `preload`; renderização em uma passada.
- Simulado: fontes do Google sem bloquear a renderização (LCP 2,8 s para 2,0 s no celular); head montado corretamente.
- Animações só com `transform` e `opacity`; contadores com `requestAnimationFrame`.
- Service worker: segunda visita sai do cache.

## Não feito (e por quê)

- Minificação e compressão: o GitHub Pages já serve gzip; minificar exigiria build. Ganho estimado pequeno diante dos números acima.
- Carregamento sob demanda do banco de questões: hoje é um simulado de 128 questões embutido (196 KB). Vale quando houver vários exames, junto com a migração de stack.
- Medição no site publicado: rodar o Lighthouse CI contra a URL pública depois do merge.
