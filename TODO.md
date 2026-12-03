# Répartition des tâches

Règle : ne pas modifier les fichiers de l'autre sans lui demander.

## Enzo (Claude)

- [x] Squelette : Vite, TypeScript, ESLint, Vitest, Playwright
- [ ] Mode hors connexion (PWA) et bascule FR/EN : `src/i18n/`, `src/traversee/`
- [ ] Événements de la traversée : `src/traversee/`
- [ ] Quiz « pause en famille » : `src/quiz/`
- [ ] Démo

Fichiers communs gérés par Enzo : `src/main.ts`, `src/app.ts`, `src/router.ts`, `src/dom.ts`, `index.html`.

## Maxence (Gemini)

- [ ] CI des Pull Requests, workflow Toyota, SonarCloud, protection de `main`, déploiement Pages : `.github/`
- [ ] Salles thématiques et fiches : `src/salles/`
- [ ] Contenus des expositions (FR et EN) : `src/data/`
- [ ] Visite guidée : `src/visite/`
- [ ] Accessibilité

Fichier partagé : `src/style.css` (ajouter ses règles à la fin, ou créer un CSS dans son dossier).
