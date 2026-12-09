# Estado do projeto — auditoria do checkout de trabalho em 05/12/2026

Este registro descreve o checkout de trabalho desta missão, **não o checkout original nem a versão publicada**. Ele contém alterações locais prévias e o protótipo P0 ainda sem commit. `NÃO VERIFICADO` indica ausência de evidência nesta auditoria. As afirmações científicas do protótipo aguardam revisão e aprovação humana.

## Identidade, arquitetura e privacidade

- Projeto confirmado pela conversa principal e pelo repositório: **TEC//CIEN — A Água por Trás da IA**, `tec-cien-ai-water-consume`. Não é Maximus.
- `package.json`: React, React DOM, Three.js (`three` + `@types/three` em `devDependencies`), Vite e TypeScript; CSS próprio. `src/App.tsx` coordena a abertura e as cinco etapas seguintes da investigação. `src/hooks/useOpening.ts` controla a digitação da pergunta e `src/hooks/useKeyboardNavigation.ts` gerencia a navegação global por `ArrowLeft`/`ArrowRight`. `src/components/Opening.tsx` e `src/components/Journey.tsx` apresentam o percurso; `src/components/Rack3DCanvas.tsx`, `src/scene/FirstRackScene.ts` e `src/scene/detectWebGL.ts` implementam o primeiro rack 3D sob demanda com fallback; `src/content/journey.ts` separa textos, etapas, resposta final e links de fonte.
- Não há backend, API, formulário de coleta, conta de visitante, segredo ou telemetria no código-fonte inspecionado. Um backend não é necessário para o percurso P0 estático; necessidade futura: **NÃO VERIFICADA**.
- O CSS carrega Google Fonts pela rede; funcionamento offline completo permanece fora desta entrega e **NÃO VERIFICADO**.
- `AGENTS.md` na raiz rege os agentes; `docs/AGENTS.md` aponta para ele. O escopo fica em `docs/PROJECT-INSTRUCTIONS.md`; as fontes e limites ficam em `docs/SCIENTIFIC_SOURCES.md`.

## Funcionalidades observadas no código

| Área | Estado em 05/12/2026 |
| --- | --- |
| Abertura (Interação) | Mantém pergunta “Como uma IA realmente funciona?”, início, conclusão antecipada, reinício e opção de movimento reduzido. Avança para Computação quando `ready` (por `ArrowRight` no desktop ou botão visível em toque/tecnologias assistivas). |
| Computação | Primeira etapa após a interação (`computation`), mantendo o primeiro rack 3D em Three.js puro carregado sob demanda via `React.lazy`, com iluminação e câmera guiada; fallback automático para `.rack-scene` em ausência de WebGL, erro de contexto ou `prefers-reduced-motion: reduce`. Renderização WebGL ao vivo no navegador: **NÃO VERIFICADO**. |
| Energia e calor | Segunda etapa (`energy-heat`), explicando consumo elétrico dos servidores e geração contínua de calor com diagrama qualitativo estático (sem conteúdo sobre fabricação de chips). |
| Refrigeração | Terceira etapa (`cooling`), com exemplo de torre e exploração conceitual de três momentos da retirada de calor (`HEAT_PATH`). Não é simulação física nem cálculo. |
| Pegada hídrica | Quarta etapa (`water-footprint`), distinguindo uso direto (refrigeração local) e uso indireto (geração elétrica) com declaração de dados indisponíveis. |
| Resposta da IA | Quinta etapa (`ai-response`), exibindo a resposta `"Acho que já foi respondido😅"`, perguntas de investigação e fontes. Não é conclusão científica publicada. |
| Navegação | No desktop convencional (`hover: hover`, `pointer: fine`, sem `any-pointer: coarse` e `min-width: 769px`), botões avançar/voltar/reiniciar ficam visualmente ocultos (mantidos acessíveis a tecnologias assistivas) com dica discreta para `ArrowLeft`/`ArrowRight`; celulares, tablets e notebooks com toque preservam controles visíveis. Captura de setas ignora inputs, editáveis e controles interativos. Navegação no navegador real e dispositivos físicos: **NÃO VERIFICADO**. |
| Fontes | Três fontes institucionais ligadas às etapas e registradas em `docs/SCIENTIFIC_SOURCES.md`, com limites e aprovação humana pendente. |
| P1/P2 | Mapas, dados regionais, calculadora, gráficos e modo offline robusto não foram implementados. |

## Evidências executadas

- Em 05/12/2026 (após atualização das 6 telas e navegação híbrida), `npm test` passou: **13 testes, 0 falhas** cobrindo fluxo `Interação → Computação → Energia e calor → Refrigeração → Pegada hídrica → Resposta da IA`, limites de `ArrowLeft`/`ArrowRight`, estado `ready`, bloqueio em inputs/editáveis, acessibilidade dos controles, carregamento sob demanda do rack 3D e registro em `docs/SCIENTIFIC_SOURCES.md`.
- Em 05/12/2026 (após atualização das 6 telas e navegação híbrida), `npm run build` passou: `tsc -b` e `vite build`, com **27 módulos** transformados (`dist/assets/index-DMhQ5p5e.js`: `239.03 kB` / gzip `74.81 kB`; `dist/assets/index-CDPID06g.css`: `12.45 kB` / gzip `3.74 kB`; chunk assíncrono `dist/assets/Rack3DCanvas-DjHz3gMN.js`: `539.71 kB` / gzip `134.16 kB`).
- Em 05/12/2026, checagens TypeScript sem emissão (`tsconfig.app.json` e `tsconfig.node.json`) e `git diff --check` passaram.
- Em QA anterior (05/12/2026, sobre o protótipo de 4 telas antes do Incremento 1A), o fluxo foi percorrido no Chrome local (`localhost:5175`) nas larguras 320, 414, 1366 e 1920 px sem overflow horizontal ou erros no console. Navegação em navegador real pelas 6 telas atuais, renderização WebGL ao vivo do rack 3D, toque em dispositivo/notebook touch real, preferência por movimento reduzido emulada, leitor de tela, tela de apresentação física, rede desconectada e versão remota: **NÃO VERIFICADO**.

## Git, publicação e bloqueios

- `git status --short --branch` no checkout de trabalho mostrou `main...origin/main` e mudanças locais, incluindo documentos, aplicação e testes novos ou alterados. Nenhum commit, push, merge ou deploy foi feito nesta missão.
- O checkout original em `C:\\Users\\Luigui\\VScodePROJECTS\\tec-cien-ai-water-consume` ficou somente para leitura; a inspeção de `git status` ali foi bloqueada por permissão. Portanto, a reconciliação exata entre ambos os checkouts é **NÃO VERIFICADA**.
- A página pública/Vercel e seu vínculo ao checkout atual: **NÃO VERIFICADO**. O protótipo local não equivale a publicação.
- **Bloqueio científico:** cada frase relevante tem fonte registrada, mas o responsável humano ainda precisa aprovar a interpretação e a redação final antes de publicar conclusões. Não há dados para volume por pergunta, instalação específica ou afirmações sobre Osasco/Barueri.
- **Bloqueio de conclusão P0:** testes automatizados (13/13), checagens TypeScript e build passaram após a atualização do fluxo de 6 telas e navegação por teclado/toque. A inspeção visual do rack 3D e das novas telas no navegador/dispositivos, a revisão científica humana, aprovação editorial e verificações em dispositivo/tela de apresentação ainda são critérios pendentes. Consulte o `ROADMAP.md`.
