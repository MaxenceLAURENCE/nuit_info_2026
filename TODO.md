# Répartition des tâches

Règle : ne pas modifier les fichiers de l'autre sans lui demander.

## Enzo

- [x] Squelette : Vite, TypeScript, ESLint, Vitest, Playwright
- [x] Mode hors connexion (PWA) et bascule FR/EN : `src/i18n/`, `src/traversee/`
- [x] Événements de la traversée : `src/traversee/`
- [x] Quiz « pause en famille » : `src/quiz/`
- [x] Démo : scénario dans `DEMO.md`

Fichiers communs gérés par Enzo : `src/main.ts`, `src/app.ts`, `src/router.ts`, `src/dom.ts`, `index.html`.

## Maxence

- [ ] CI des Pull Requests, workflow Toyota, SonarCloud, protection de `main`, déploiement Pages : `.github/`
- [ ] Salles thématiques et fiches : `src/salles/`
- [ ] Contenus des expositions (FR et EN) : `src/data/`
- [ ] Visite guidée : `src/visite/`
- [ ] Accessibilité

Fichier partagé : `src/style.css` (ajouter ses règles à la fin, ou créer un CSS dans son dossier).

## Textes bilingues et hors connexion

Écrire chaque texte avec `t` (`src/i18n/i18n.ts`), à côté du code qui l'utilise :

```ts
renderTitle(container, t({ fr: 'Salles thématiques', en: 'Themed rooms' }));
```

La page est redessinée au changement de langue. Placer les images dans `public/` ou `src/` : un lien vers un site externe ne marchera pas hors connexion.
