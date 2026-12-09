# A água por trás da IA — TEC//CIEN

Experiência educativa interativa sobre a infraestrutura física da inteligência artificial e a relação entre refrigeração de data centers, energia e água, para a feira Tec//Cien da ETEC André Bogasian.

## Estado do protótipo local

O percurso P0 implementado neste **checkout de trabalho** conduz o visitante por **Interação → Computação → Energia e calor → Refrigeração → Pegada hídrica → Resposta da IA**. Na abertura (`Interação`), a pergunta “Como uma IA realmente funciona?” pode ser iniciada, concluída antecipadamente e reiniciada. No desktop convencional, a navegação entre telas usa as teclas `←` e `→` (com controles mantidos acessíveis a tecnologias assistivas); celulares, tablets e notebooks com toque mantêm botões discretos. A etapa `Computação` carrega sob demanda o primeiro rack 3D em Three.js com fallback `.rack-scene`, e a etapa `Refrigeração` apresenta uma exploração conceitual em um **exemplo com torre de resfriamento**, sem simulação física nem cálculo de água.

As afirmações qualitativas e seus limites estão em [docs/SCIENTIFIC_SOURCES.md](docs/SCIENTIFIC_SOURCES.md). A interpretação e a redação final ainda dependem de **revisão e aprovação científica humana**. O protótipo não estima água por pergunta, não identifica a instalação de um serviço e não apresenta dados locais de Osasco/Barueri. A versão publicada na Vercel **não foi verificada** nesta missão; este README não indica que o percurso P0 já esteja publicado.

Mapas, dados regionais, calculadora, gráficos e funcionamento offline robusto permanecem no [roadmap](ROADMAP.md). O CSS usa Google Fonts pela rede, com alternativas locais.

## Executar e testar localmente

Requisitos: Node.js e npm. Na raiz do repositório:

```powershell
npm install
npm run dev
```

Abra a URL indicada pelo Vite. Para executar os testes automatizados e verificar a compilação:

```powershell
npm test
npm run build
npm run preview
```

`npm test` executa testes do percurso, limites de navegação por teclado/toque, contratos do rack 3D e rastreabilidade das fontes. `npm run build` verifica TypeScript e gera `dist/`; `npm run preview` serve essa versão localmente. Em 05/12/2026, os 13 testes e o build passaram no checkout de trabalho; detalhes e verificações pendentes em navegador/dispositivos estão em [PROJECT_STATUS.md](PROJECT_STATUS.md).

## Estrutura

- `src/components/Opening.tsx` e `src/hooks/useOpening.ts`: abertura e estados da pergunta.
- `src/App.tsx`: navegação entre abertura e investigação.
- `src/components/Journey.tsx`: etapas e interação conceitual de refrigeração.
- `src/content/journey.ts`: conteúdo e links de fontes, separados da interface.
- `docs/SCIENTIFIC_SOURCES.md`: afirmações, fontes, limites e situação da revisão científica.
- `docs/PROJECT-INSTRUCTIONS.md`: objetivo, escopo e critérios do projeto.

## Publicação

O projeto está preparado para build estático com Vite (`npm run build`, saída `dist`). Publicação, CI e estado da versão remota exigem verificação separada. Não publicar conclusões científicas antes da aprovação humana documentada.
