# Histórico de mudanças — TEC//CIEN

Este arquivo registra apenas mudanças observáveis no repositório. Uma seção de trabalho local não representa commit nem publicação.

## Trabalho local — Fluxo de 6 telas e navegação híbrida — 05/12/2026

- Atualizado `src/content/journey.ts` para o fluxo `Interação → Computação → Energia e calor → Refrigeração → Pegada hídrica → Resposta da IA` (`computation`, `energy-heat`, `cooling`, `water-footprint`, `ai-response`), sem etapa independente de transmissão de dados e sem conteúdo de fabricação de chips, exibindo exatamente `"Acho que já foi respondido😅"` na etapa final.
- Criado `src/hooks/useKeyboardNavigation.ts` e integrado em `src/App.tsx`, `src/hooks/useOpening.ts`, `src/components/Opening.tsx` e `src/components/Journey.tsx` para navegação global com `ArrowRight` e `ArrowLeft`, respeitando `phase === 'ready'`, limites das extremidades, preservação de foco e ignorando inputs/textareas/selects/editáveis/controles interativos.
- Atualizado `src/styles.css` para ocultar visualmente os botões de avanço/retorno em desktop convencional mantendo acessibilidade para tecnologias assistivas (`clip-path: inset(50%)`, revelando em `:focus-within`), exibir dica discreta de setas e preservar controles visíveis em celulares, tablets e notebooks com toque (`@media(any-pointer:coarse)`), mantendo o rack 3D e o fallback `.rack-scene` na etapa `computation`.
- Atualizados e expandidos os testes (`tests/content-contract.test.mjs`, `tests/journey.test.mjs`, `tests/scene-contract.test.mjs` e `tests/navigation-contract.test.mjs`); validados `npm test` (13/13), checagens `tsc --noEmit`, `npm run build` (27 módulos, `index-DMhQ5p5e.js` `239.03 kB` e `Rack3DCanvas-DjHz3gMN.js` `539.71 kB`) e `git diff --check`.

## Trabalho local — Incremento 1A (Primeiro Rack 3D) — 05/12/2026

- Consolidada a localização definitiva de `docs/SCIENTIFIC_SOURCES.md` nas referências documentais (`AGENTS.md`, `docs/AGENTS.md`, `PROJECT_STATUS.md`, `ROADMAP.md`, `README.md`) e corrigido o caminho em `tests/content-contract.test.mjs`.
- Instalado `three@^0.187.0` (e `@types/three@^0.187.0` em `devDependencies`, após confirmar ausência de arquivos `.d.ts` no pacote `three@0.187.0`).
- Criados `src/scene/detectWebGL.ts` (detecção WebGL e política `prefers-reduced-motion: reduce` para não carregar `three`), `src/scene/FirstRackScene.ts` (primeiro rack 3D procedural com iluminação, câmera guiada, pausa em aba oculta e `dispose()`) e `src/components/Rack3DCanvas.tsx` (integração React sob demanda com `ResizeObserver` e fallback).
- Atualizados `src/components/Journey.tsx` (apenas na etapa `infrastructure`, preservando `cooling`, `conclusion` e `.rack-scene` como fallback) e `src/styles.css` (`.rack-3d-stage`, `.rack-3d-canvas`).
- Adicionado `tests/scene-contract.test.mjs`; validados `npm test` (8/8), checagens `tsc --noEmit`, `npm run build` (`dist/assets/index-C2lpFmH8.js` `233.63 kB` e chunk assíncrono `dist/assets/Rack3DCanvas-Bj8-w0Nd.js` `539.71 kB`) e `git diff --check`. Renderização WebGL ao vivo no navegador permanece **NÃO VERIFICADA**.

## Trabalho local no checkout desta missão — 05/12/2026

- Confirmada a identidade TEC//CIEN pela conversa principal e pelo código; criado um protótipo P0 local com abertura, infraestrutura, refrigeração/água e fechamento provisório. Os arquivos `src/`, testes e `package.json` foram trabalhados por outras frentes e precisam ser revisados pelo agente principal antes de integração.
- Registradas em `SCIENTIFIC_SOURCES.md` três fontes primárias (IEA 2025, DOE 2019, IEA 2026) com afirmações sustentadas, limites e **revisão humana pendente**. Não foi aprovado resultado quantitativo nem conclusão científica.
- `docs/AGENTS.md` passou a apontar para `AGENTS.md` da raiz; corrigida a referência correspondente na raiz. Alinhada a cor `theme-color` de `index.html` ao fundo `#050b19` do CSS.
- `PROJECT_STATUS.md` e `ROADMAP.md` atualizados para distinguir implementação observada, testes executados e validações pendentes.
- Evidência executada em 05/12/2026: `npm test` passou 6/6; checagens TypeScript sem emissão, `npm run build` e `git diff --check` passaram. QA em Chrome local percorreu as quatro telas P0, testou retorno, reinício, foco, Enter e Space, não observou erros/avisos no console nem overflow horizontal nas larguras 320/414/1366/1920 px (alturas 768/1080 px).
- Toque em dispositivo real, movimento reduzido emulado, leitor de tela, tela de apresentação e publicação remota permanecem **NÃO VERIFICADOS**; revisão científica humana continua pendente.
- Nenhum commit, push, merge ou deploy foi feito nesta missão.

## Trabalho local não commitado — 28/11/2026

- Criados `AGENTS.md`, `PROJECT_STATUS.md`, `ROADMAP.md`, `CHANGELOG.md` e `SCIENTIFIC_SOURCES.md` para orientar a coordenação dos agentes e registrar o estado auditado.
- Corrigida no `README.md` a referência ao documento de escopo, agora em `docs/PROJECT-INSTRUCTIONS.md`.
- Já existiam no working tree, antes desta missão, a abertura em `src/components/Opening.tsx` e `src/hooks/useOpening.ts`, mudanças em `src/App.tsx` e `src/styles.css`, além do documento de escopo em `docs/`. Este registro não atribui data de implementação nem validação atual a essas alterações anteriores.

## Commit `acf4381` — 21/11/2026

- Criada a base React, Vite e TypeScript, conforme o commit `Cria base React, Vite e TypeScript` e seus arquivos rastreados.
