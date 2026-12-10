# João Terêncio · Site de currículo

Site pessoal com o resumo do meu currículo como desenvolvedor, em português e inglês.

**Stack:** Vite + React + TypeScript, publicado no GitHub Pages.

**Design:** conceito "planta de arquiteto": layout em duas colunas com navegação lateral, diagrama interativo da arquitetura da calculadora de estágio e navegação rápida com Ctrl+K. Tema escuro e claro, fonte Archivo.

## Rodar localmente

```bash
npm install
npm run dev
```

## Atualizar o conteúdo

Todo o texto do site (PT e EN) fica em [`src/data/resume.ts`](src/data/resume.ts). Para atualizar o currículo, edite só esse arquivo. O diagrama da calculadora também fica lá, em `architecture` (caixas, ligações e passos).

## Deploy

Cada push na `main` publica o site pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
Antes do primeiro deploy, ative em **Settings > Pages > Source: GitHub Actions**.
O site fica em https://jh-terencio.github.io/Profile/.
