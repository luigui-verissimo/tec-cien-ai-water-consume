# Registro de fontes científicas — TEC//CIEN

Consulta das fontes primárias em 05/12/2026. A conferência abaixo verifica a correspondência entre o texto das fontes e as afirmações **qualitativas** do protótipo P0; não substitui a revisão metodológica e a aprovação do responsável humano. **Nenhuma conclusão científica está aprovada para publicação.** O protótipo não apresenta volumes por pergunta, consumo de instalações específicas ou resultados de simulação física.

## IEA-2025 — infraestrutura da IA

- **Afirmações sustentadas no protótipo:** treinamento e uso de modelos de IA ocorrem principalmente em data centers; data centers abrigam servidores e equipamentos auxiliares; servidores processam tarefas e a operação exige controle térmico.
- **Autor ou instituição:** International Energy Agency (IEA).
- **Título da publicação:** *Energy and AI*, seção “Energy demand from AI”, subtítulo “What is a data centre?”.
- **Data:** 2025.
- **URL:** https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai
- **Tipo de evidência:** análise técnica institucional; descrição de infraestrutura, não medição deste projeto.
- **Limitação metodológica:** a descrição é geral. Não identifica o serviço que receberia a pergunta da abertura, a rota de rede, a instalação física ou seu consumo de água. Não fundamenta volume por prompt.
- **Status de validação:** fonte primária e trechos pertinentes conferidos em 05/12/2026; **revisão humana pendente**. Uso do texto no protótipo é provisório.

## DOE-2019 — retirada de calor em sistemas com torre

- **Afirmações sustentadas no protótipo:** equipamentos de TI geram calor; em um **exemplo de sistema com torre**, o calor passa por etapas de refrigeração até ser dissipado e parte da água evapora. O esquema interativo de três etapas resume esse mecanismo.
- **Autor ou instituição:** U.S. Department of Energy, Federal Energy Management Program (FEMP); ilustração do esquema por Michael Perkins, Pacific Northwest National Laboratory.
- **Título da publicação:** “Cooling Water Efficiency Opportunities for Federal Data Centers”, seção “Typical Data Center Cooling System”.
- **Data:** 09/01/2019.
- **URL:** https://www.energy.gov/cmei/femp/cooling-water-efficiency-opportunities-federal-data-centers
- **Tipo de evidência:** orientação técnica institucional e esquema conceitual de sistema evaporativo.
- **Limitação metodológica:** a página descreve uma configuração com torre de resfriamento, não todos os data centers. O desenho e a interação do site não representam instalação específica nem simulam temperatura ou volume de água. A página é voltada a instalações federais dos EUA; eficiência e consumo variam conforme tecnologia e operação.
- **Status de validação:** fonte primária e mecanismo conferidos em 05/12/2026; **revisão humana pendente**. Uso do texto no protótipo é provisório.

## IEA-2026 — água direta e indireta

- **Afirmações sustentadas no protótipo:** o uso de água associado a data centers pode ocorrer na refrigeração da instalação e fora dela, na produção da energia que a abastece; tecnologia de refrigeração e origem da eletricidade afetam a avaliação. Não se pode inferir volume de água para a pergunta inicial a partir dessas descrições gerais.
- **Autor ou instituição:** International Energy Agency (IEA).
- **Título da publicação:** *Powering Artificial Intelligence: Strategies for integrating data centres into electricity systems*, seção 2, quadro “When does water become a constraint for data centres?”.
- **Data:** 14/10/2026.
- **URL:** https://www.iea.org/files/cd360a30-aaef-43cd-84e6-a125c3a0bc67/PoweringArtificialIntelligence.pdf#page=31
- **Tipo de evidência:** análise técnica institucional, com distinção entre processos da cadeia de suprimento e resfriamento direto; não é medida da instalação do visitante.
- **Limitação metodológica:** a decomposição apresentada no relatório é agregada e depende das fronteiras da análise. A parcela ligada à energia inclui suprimento primário e geração elétrica; não se deve atribuir sua proporção a uma instalação ou prompt. O relatório observa que a base de instalações analisada não revela as tecnologias de resfriamento utilizadas, impedindo deduzir consumo local.
- **Status de validação:** PDF primário e quadro pertinente conferidos em 05/12/2026; **revisão humana pendente**. Uso do texto no protótipo é provisório.

## Mapa das afirmações do P0

| Etapa | Afirmações e elementos | Fonte | Limite editorial |
| --- | --- | --- | --- |
| Interação | “Como uma IA realmente funciona?” | Pergunta de investigação, não afirmação quantitativa. | Nenhuma rota física de uma pergunta específica é afirmada. |
| Computação | Modelos, data centers, servidores e processamento em racks. | IEA-2025. | Descrição geral; não identificar serviço ou instalação. |
| Energia e calor | Consumo elétrico dos servidores e geração contínua de calor. | IEA-2025; DOE-2019. | Sem conteúdo de fabricação de chips; descrição qualitativa. |
| Refrigeração | Exemplo com torre; retirada de calor e evaporação. | DOE-2019. | Manter “em sistemas com torre”; não generalizar para toda instalação. |
| Pegada hídrica | Água direta na refrigeração e indireta na energia elétrica. | DOE-2019; IEA-2026. | Manter “pode”; sem estimativa por pergunta por falta de dados públicos. |
| Resposta da IA | Síntese do percurso físico e exibição de `"Acho que já foi respondido😅"`. | IEA-2025; DOE-2019; IEA-2026. | Síntese qualitativa com declaração de dados ausentes. Revisão humana e aprovação editorial pendentes. |

## Dados indisponíveis e próximos passos

- **Indisponível para este protótipo:** identidade do serviço que processaria a pergunta, instalação usada, sistema de refrigeração, origem real da eletricidade, medições locais de água, volume por pergunta e dados de Osasco/Barueri.
- **Não executar ainda:** calculadora por prompt, números locais, mapa de instalações, comparação quantitativa ou conclusão causal.
- **Para publicação científica:** o responsável humano deve conferir cada frase final contra a fonte, aprovar o alcance metodológico e registrar essa aprovação aqui. Mudanças de redação ou fontes exigem nova conferência.
