# Lumina — Cabinet de Psihologie

Website editorial one-page pentru un cabinet de psihologie, construit cu accent pe claritate, accesibilitate și o experiență fluidă pe orice ecran.

## Tehnologii

- TypeScript pentru verificarea tipurilor și refactorizări sigure
- React 19 pentru componente reutilizabile și interacțiuni izolate
- Vinext + Vite pentru dezvoltare și build rapid
- Tailwind CSS 4 pentru sistemul vizual și responsive
- Lucide pentru iconografie vectorială coerentă

## Dezvoltare locală

Necesită Node.js 22.13 sau mai nou și pnpm.

```bash
pnpm install
pnpm dev
```

Verificare înainte de livrare:

```bash
pnpm lint
pnpm build
```

## Structură

```text
app/                      rută, metadata și stiluri globale
components/site/          componentele și comportamentele site-ului
components/site/sections/ secțiunile independente ale paginii
content/                  conținut și configurări centralizate
public/                   imagini și fișiere publice
```

Datele demonstrative despre cabinet, experiență și contact sunt centralizate în `content/site-content.ts` și trebuie înlocuite cu informațiile finale verificate înainte de publicare.
