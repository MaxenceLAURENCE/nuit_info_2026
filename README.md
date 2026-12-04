# Nuit de l'Info 2026 — Musée des réussites de l'Humanité

## Sujet & Défis
- **Sujet principal :** [La Nuit de l'Info 2026 — Musée des réussites de l'Humanité (2006–2046)](./LaNuitDeLInfo2026-Sujet-1-Musee-2026.md)
- **Défi 1 :** [Getlink - Eurotunnel : Mission sous la Manche](./defis1.md) (mode hors connexion / dégradé, bilingue FR/EN, mode sombre, tremblement, mini-activité famille)
- **Défi 2 :** [Toyota Motor Manufacturing France : Développez façon TPS](./defis2.md) (Quality Gate SonarCloud vert, branche `main` protégée, couverture LCOV/Vitest, workflow 3 lignes + `SONAR_TOKEN` + empreinte, ≥ 20 commits)

## Stack technique
- **Architecture :** 100 % frontend (SPA statique, aucun backend)
- **Build & Dev :** Vite (`base: '/<nom-du-repo>/'`)
- **Langage :** TypeScript (Vanilla TS, sans framework UI, typage strict)
- **Routing :** Hash routing (`window.location.hash`)
- **Style :** CSS classique (variables CSS, animations CSS)
- **Données & Persistance :** JSON / TypeScript embarqué, `localStorage`, mode hors connexion (Service Worker / PWA + `navigator.onLine`)
- **Hébergement :** GitHub Pages (déploiement via GitHub Actions sur merge `main`, `dist/` ignoré dans `.gitignore`)

## Tests & Qualité
- **Objectif de couverture :** 100 % de l'application testée à chaque Pull Request
- **Tests unitaires & DOM :** Vitest + `jsdom` + `@vitest/coverage-v8` (`coverage/lcov.info`)
- **Convention :** 1 module = 1 fichier de test (`src/module.ts` ↔ `src/module.test.ts`), logique pure séparée du DOM, seuils (`thresholds`) bloquants à 100 % dans `vitest.config.ts`
- **Tests E2E :** Playwright (parcours critiques en navigateur réel)
- **Qualité statique :** ESLint + `tsc --noEmit` + SonarCloud

## Pipeline Pull Request → `main`
1. `tsc --noEmit`
2. `eslint`
3. `vitest run --coverage`
4. `vite build`
5. `playwright test`
6. Workflow Toyota (3 lignes) → Quality Gate SonarCloud vert obligatoire avant merge
7. Merge sur `main` → déploiement automatique GitHub Pages

## Lancer le projet
Prérequis : Node.js 24.

```bash
npm install
npx playwright install chromium   # une seule fois
npm run dev                       # serveur de développement
npm run check                     # typecheck, lint, couverture, build, E2E
```

Répartition des tâches : [TODO.md](./TODO.md).

## Équipe
- **Enzo Ciuffa :** [GitHub](https://github.com/Fr0st16) · [LinkedIn](https://www.linkedin.com/in/enzo-ciuffa-482017330/)
- **Maxence Laurence :** [GitHub](https://github.com/maxenceLAURENCE/) · [LinkedIn](https://www.linkedin.com/in/maxence-laurence-937645340)

## Licence

Code sous licence [MIT](./LICENSE).
