# Instruções centrais para agentes — TEC//CIEN

## Identidade e fontes de verdade

Este repositório contém **A água por trás da IA**, experiência educativa da Tec//Cien da ETEC André Bogasian sobre a infraestrutura física da IA e seu uso de água. O objetivo é entregar uma experiência interativa, compreensível e cientificamente fundamentada para a feira de dezembro de 2026.

Este arquivo rege o trabalho dos agentes em todo o repositório. `docs/AGENTS.md` apenas aponta para esta instrução central; não estabelece regras adicionais. Consulte:

- `docs/PROJECT-INSTRUCTIONS.md` para objetivo, escopo e critérios científicos;
- `PROJECT_STATUS.md` para o estado observado do código;
- `ROADMAP.md` para prioridades e critérios de aceitação;
- `docs/SCIENTIFIC_SOURCES.md` para a rastreabilidade das afirmações;
- `CHANGELOG.md` para mudanças confirmadas.

Confira o código e o Git antes de usar qualquer registro de estado: documentos podem ficar desatualizados. Se houver conflito de escopo ou decisão estratégica, apresente a evidência ao responsável humano.

## Prioridades e autonomia

- **P0:** indispensável para a apresentação; primeira entrega guiada por **Abertura → Infraestrutura → Refrigeração e água → Conclusão científica**.
- **P1:** importante para enriquecer a experiência após a base P0 funcional e validada.
- **P2:** opcional, após as entregas prioritárias.

Agentes podem executar tarefas já aprovadas, corrigir bugs, escrever testes e documentação e fazer refatorações localizadas dentro do escopo autorizado. Exigem aprovação humana: mudanças de escopo, alterações arquiteturais importantes, novas dependências relevantes, mudanças de metodologia científica e publicação de conclusões científicas. Não interprete uma proposta do roadmap como aprovação automática para mudar escopo ou método.

## Responsabilidades

- **Codex, agente principal de desenvolvimento:** inspecionar o estado real, implementar tarefas autorizadas em incrementos pequenos, preservar trabalho existente, validar o comportamento e registrar mudanças e pendências com evidência. Coordenar alterações de arquivos para evitar edição simultânea por agentes diferentes.
- **ChatGPT, pesquisador científico principal:** localizar e avaliar fontes confiáveis, registrar o que cada uma sustenta e suas limitações, distinguir medições de estimativas e revisar afirmações antes de sua incorporação ao produto. Outros agentes podem apoiar a pesquisa, mas seus resultados precisam ser conferidos.
- **Responsável humano:** aprovar as decisões estratégicas e científicas indicadas acima e revisar as entregas.

## Rigor científico

Não invente números de consumo, localização ou capacidade de instalações, dados de empresas, valores por prompt ou projeções. Separe explicitamente dados medidos, dados publicados por empresas, estimativas, simulações, hipóteses e informações indisponíveis. Não confunda treinamento de modelos com inferência. Não deduza consumo de água de uma instalação apenas por sua capacidade.

Registre em `docs/SCIENTIFIC_SOURCES.md` a afirmação, autoria, publicação, data, URL, tipo de evidência, limitação e estado de validação antes de apresentar uma afirmação científica relevante. Prefira fontes primárias. Se a evidência não bastar, mostre a limitação; simulações devem exibir premissas e não se apresentar como medidas reais.

## Engenharia, Git e conclusão

1. Antes de trabalhar, leia `PROJECT_STATUS.md` e `ROADMAP.md`, confira os arquivos envolvidos e execute `git status`. Preserve alterações locais, inclusive as não rastreadas.
2. Defina uma entrega pequena com critérios observáveis. Separe conteúdo/dados, lógica e interface quando a funcionalidade exigir; reutilize componentes sem criar abstrações prematuras. Não adicione bibliotecas ou serviços sem necessidade demonstrada e autorização quando relevante.
3. Implemente, teste o fluxo real e confira TypeScript, build, responsividade, teclado/toque, acessibilidade básica e console conforme a mudança. Não declare validação que não foi executada; registre **NÃO VERIFICADO** para o restante.
4. Atualize estado, roadmap e changelog quando o trabalho mudar o projeto. Uma tarefa só fica **concluída** após cumprir seus critérios de aceitação e ter evidência de validação. Código gerado ou componente com nome correspondente não bastam.
5. Use Git para inspecionar diferenças e manter mudanças revisáveis. Não use `reset` ou `clean` para descartar trabalho. Não faça commit, push, merge ou alteração de GitHub/Vercel sem autorização da tarefa ou do responsável humano. PRs e auto-merge condicionado são futuros e dependem de verificações e regras aprovadas.

Priorize uma versão online demonstrável e confiável. A versão offline robusta é uma etapa posterior e só poderá ser considerada pronta após teste sem conexão.
