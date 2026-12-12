# A água por trás da IA — TEC//CIEN

Experiência educativa interativa sobre a infraestrutura física da inteligência artificial e a relação entre refrigeração de data centers, energia e água, para a feira Tec//Cien da ETEC André Bogasian.

## Experiência narrativa

O site conduz o visitante em rolagem vertical contínua da pergunta de abertura (`Interação`) por seis capítulos visuais conectados:

1. **01 — O Processamento** (`#processamento`)
2. **02 — A Infraestrutura** (`#infraestrutura`, com cena 3D sob demanda em Three.js e fallback `.rack-scene`)
3. **03 — Energia e Calor** (`#energia-calor`)
4. **04 — Sistemas de Refrigeração** (`#refrigeracao`, com explorador térmico conceitual)
5. **05 — Consumo Direto e Indireto de Água** (`#pegada-hidrica`)
6. **06 — Impacto Ambiental e Resposta Final** (`#impacto`)

## Desenvolvimento local

Requisitos: Node.js e npm.

```powershell
npm install
npm run dev
```

Para validar os testes automatizados e o build de produção:

```powershell
npm test
npm run build
```
