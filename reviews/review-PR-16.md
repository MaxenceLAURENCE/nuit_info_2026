# Review de la PR #16 : refonte visuelle du site

**Verdict : fusionnée après corrections.**

## Ce qui est réussi
- Charte cohérente, avec modes clair et sombre.
- Les effets de la traversée (`#bandeau`, `body.tunnel`, `body.remous`) ont bien été conservés lors de la mise à jour avec `dev`.
- Aucune ressource externe : le site reste utilisable hors connexion.
- `prefers-reduced-motion` et `:focus-visible` sont pris en compte.

## Corrigé sur ta branche
| Problème | Correction | Fichiers |
|---|---|---|
| Le lien d'évitement `href="#app"` passait par le routeur par hash et renvoyait à l'accueil | Le clic est intercepté et le focus va sur `#app` | `src/app.ts` |
| Sur mobile, le lien « Quiz » sortait de l'écran (menu sur une seule ligne) | Le menu passe à la ligne | `src/style.css` |
| Réponses du quiz peu lisibles (`opacity: 0.5` sur les boutons désactivés) | Couleurs dédiées pour bonne, mauvaise et autres réponses | `src/style.css`, `src/quiz/quiz.ts` |
| Bande vide sous l'en-tête : `#bandeau:empty` ne s'appliquait jamais, le bandeau contenant des éléments masqués | `#bandeau:has(p:empty)` retire l'espacement | `src/style.css` |

Tests ajoutés dans `e2e/affichage.spec.ts` et dans les tests unitaires.

## À faire plus tard
- L'attribut `aria-label="Navigation principale"` ne se traduit pas en anglais.
- Plusieurs styles ne sont pas encore utilisés (`.grid`, `.card`, `.badge`, `progress`, `fieldset`, `.alert`) : les utiliser dans les salles et la visite guidée (#9, #11), ou les supprimer à la fin.
- `main button` impose `display: inline-flex` : un bouton masqué avec l'attribut `hidden` dans `main` resterait visible. Prévoir `[hidden] { display: none !important; }` si le cas se présente.
- Les titres « Salles thématiques » et « Visite guidée » ne sont pas traduits : utiliser `t()` (voir `TODO.md`).

## Rappel
Avant de continuer : `git checkout dev`, `git pull`, `npm install`.
