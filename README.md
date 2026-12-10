# João Terêncio · Site de currículo

Site pessoal com o resumo do meu currículo como desenvolvedor, em português e inglês.

**Stack:** Vite + React + TypeScript, publicado no GitHub Pages.

**Design:** estilo Minimalism & Swiss gerado com a skill UI UX Pro Max. Tema escuro e claro, fontes IBM Plex Sans e JetBrains Mono.

## Rodar localmente

```bash
npm install
npm run dev
```

## Atualizar o conteúdo

Todo o texto do site (PT e EN) fica em [`src/data/resume.ts`](src/data/resume.ts). Para atualizar o currículo, edite só esse arquivo.

## Deploy

Cada push na `main` publica o site pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
Antes do primeiro deploy, ative em **Settings > Pages > Source: GitHub Actions**.
O site fica em https://jh-terencio.github.io/Profile/.
