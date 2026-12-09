# Roadmap — TEC//CIEN

Base: dez tarefas identificadas na auditoria de 28/11/2026, reordenadas para a primeira entrega P0 exigida nesta missão. Estados permitidos: **não iniciada**, **em andamento**, **bloqueada** e **concluída**. A conclusão exige os critérios abaixo e validação registrada; a existência de código ou documento, isoladamente, não basta.

**Auditoria de 05/12/2026:** o checkout de trabalho contém um protótipo qualitativo das quatro etapas P0. `npm test` passou 6/6, `npm run build` passou e o fluxo foi percorrido no Chrome local por QA. Revisão científica humana, dispositivos físicos e publicação continuam pendentes. Os estados abaixo não equivalem a publicação.

**Primeira entrega P0:** Abertura → Infraestrutura → Refrigeração e água → Conclusão científica. A realidade local, calculadora e visualizações ampliam essa base conforme evidências e tempo disponíveis.

## P0 — indispensável para a primeira entrega

### 1. Fixar estado e regras de coordenação — em andamento

- **Objetivo:** centralizar instruções e registrar o estado real do repositório.
- **Dependências:** inspeção do código, do Git e revisão humana do escopo mínimo.
- **Critérios de aceitação:** `AGENTS.md`, `PROJECT_STATUS.md`, `ROADMAP.md` e `CHANGELOG.md` coerentes com os arquivos reais; links documentais corretos; revisão humana concluída.

### 2. Registrar fontes e método científico — em andamento

- **Objetivo:** sustentar as afirmações da primeira entrega e delimitar o que não pode ser concluído.
- **Dependências:** pesquisa e revisão científica coordenadas pelo ChatGPT; modelo em `docs/SCIENTIFIC_SOURCES.md`.
- **Critérios de aceitação:** cada afirmação relevante tem fonte, data, URL, tipo de evidência, limitação e status de validação; ausência de dados é declarada; premissas são aprovadas antes de cálculos ou conclusões.
- **Evidência atual:** três fontes primárias e limites das afirmações qualitativas constam em `docs/SCIENTIFIC_SOURCES.md`; aprovação metodológica e editorial humana pendente. Nenhum cálculo foi criado.

### 3. Conectar a abertura à investigação — em andamento

- **Objetivo:** permitir que o visitante avance da pergunta para a próxima etapa.
- **Dependências:** percurso da primeira entrega definido; tarefa 1 revisada.
- **Critérios de aceitação:** após a abertura, há avanço e retorno por mouse e teclado; iniciar, concluir e reiniciar continuam funcionando; foco e estados são verificados.
- **Evidência atual:** navegação híbrida implementada (teclado `ArrowLeft`/`ArrowRight` respeitando `ready`, limites e elementos editáveis; controles preservados para toque e tecnologias assistivas); `npm test` 13/13 e `npm run build` passaram. Validação no navegador e toque real: **NÃO VERIFICADO**.

### 4. Explicar a infraestrutura física da IA — em andamento

- **Objetivo:** mostrar processamento, servidores, calor e demanda de refrigeração de forma compreensível.
- **Dependências:** tarefas 2 e 3.
- **Critérios de aceitação:** seção acessível no percurso, com explicação cientificamente revisada e ligação clara para a etapa de refrigeração; interação, se houver, tem finalidade educativa.
- **Evidência atual:** seção qualitativa codificada com referência IEA/DOE e Incremento 1A implementado (primeiro rack 3D em Three.js puro sob demanda, com iluminação, câmera guiada e fallback `.rack-scene` para ausência de WebGL ou `prefers-reduced-motion: reduce`). `npm test` e `npm run build` passaram; verificação visual WebGL no navegador e revisão científica humana pendentes.

### 5. Explicar refrigeração e água — em andamento

- **Objetivo:** distinguir mecanismos de resfriamento e consumo hídrico direto e indireto.
- **Dependências:** tarefas 2 e 4.
- **Critérios de aceitação:** seção revisada e navegável; qualquer simulação expõe suas premissas e é identificada como ilustrativa; funcionamento por mouse/toque e leitura em celular são verificados se houver interação.
- **Evidência atual:** exploração conceitual de sistema com torre codificada, sem cálculo físico, com limites explícitos. Space funcionou no Chrome local e layout foi inspecionado em 320/414 px; revisão científica humana e toque em dispositivo real pendentes.

### 6. Concluir a narrativa com referências — em andamento

- **Objetivo:** fechar a primeira entrega com reflexão científica, soluções sustentáveis e referências acessíveis.
- **Dependências:** tarefas 2, 4 e 5.
- **Critérios de aceitação:** conclusão não excede as evidências; vantagens e limitações das soluções aparecem; afirmações relevantes apontam a fontes; o percurso completo é validado em tela de apresentação e celular.
- **Evidência atual:** fechamento provisório e links de fontes codificados e percorridos no Chrome local. Revisão humana, análise de soluções sustentáveis e validação em tela de apresentação/dispositivo real pendentes; não declarar concluída.

## P1 — enriquecimento após a base P0

### 7. Apresentar Osasco e Barueri — não iniciada

- **Objetivo:** contextualizar a infraestrutura regional com instalações verificadas.
- **Dependências:** tarefa 2 e fontes específicas da região.
- **Critérios de aceitação:** operador e localização de cada instalação citada são verificáveis; dados de consumo não divulgados são identificados como indisponíveis; mapa, se usado, funciona em celular.

### 8. Construir calculadora por cenários — não iniciada

- **Objetivo:** explorar estimativas de uso de água sem afirmar um valor universal por prompt.
- **Dependências:** tarefa 2 e aprovação humana das premissas científicas.
- **Critérios de aceitação:** entradas alteram os resultados; unidades, períodos e contas são verificados; fontes, incertezas e natureza estimativa aparecem junto ao resultado.

### 9. Validar e automatizar a entrega — em andamento

- **Objetivo:** reduzir regressões e verificar a experiência publicada.
- **Dependências:** fluxo P0 estável; autorização para configurar GitHub/Vercel quando necessária.
- **Critérios de aceitação:** TypeScript, build e testes dos fluxos principais passam; revisão manual cobre celular, teclado e tela de apresentação; CI e publicação são verificadas quando configuradas. Nenhuma configuração remota faz parte desta missão documental.
- **Evidência atual:** `npm test` 13/13, TypeScript sem emissão, `npm run build` (27 módulos, com chunk 3D isolado) e `git diff --check` passaram em 05/12/2026. QA em Chrome local anterior ao Incremento 1A cobriu o protótipo inicial. Inspeção visual da cena 3D e do fluxo atual de 6 telas no navegador, dispositivos reais/touch, leitor de tela, CI e publicação: **NÃO VERIFICADO**.

## P2 — após as entregas prioritárias

### 10. Acrescentar mapa mundial e gráficos de impacto — não iniciada

- **Objetivo:** ampliar a comparação entre regiões e a leitura de séries históricas.
- **Dependências:** tarefa 2, dados rastreáveis e base P0 validada; nova biblioteca relevante exige aprovação humana.
- **Critérios de aceitação:** cada ponto e série tem fonte, legenda e limites; interações funcionam em telas pequenas; falta de dados não é preenchida por estimativa sem método explícito.
