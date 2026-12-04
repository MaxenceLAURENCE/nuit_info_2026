# Scénario de démonstration (environ 3 minutes)

## Préparation, avant le passage du jury
1. `npm install`, `npm run build`, puis `npm run preview`.
2. Ouvrir http://localhost:4173/nuit_info_2026/ et faire `Ctrl+Maj+R`.
3. Vérifier que la langue est le français.

## Déroulé

| Temps | Action | Ce qu'on dit |
|---|---|---|
| 0:00 | Page d'accueil | « En 2046, nous avons visité un musée des réussites de l'Humanité. Le voici. » |
| 0:20 | Menu : Frise (molette), puis Le musée > `Entrer dans le musée` | Quarante ans de réussites, puis les couloirs et leurs récits. |
| 1:00 | Bouton `English`, puis `Français` | Le musée est bilingue et mémorise le choix. |
| 1:15 | `F12` > Network > `Offline`, puis recharger | Sous la Manche, le réseau coupe : le musée reste utilisable. |
| 1:35 | Page Le musée > `Entrer dans le musée`, puis avancer à la molette | La traversée ne se voit pas, elle se ressent : toutes les deux à quatre travées, un événement au hasard. |
| 1:50 | Continuer à marcher, une explication par événement | Remous (tremblement), tunnel (tout le site passe en thème sombre), contrôle britannique (anglais, puis « Retour côté français » annoncé). Chaque événement s’affiche dans un cartel sous le menu. |
| 2:15 | À la pause en famille, répondre à la question qui s'ouvre, puis `Reprendre la visite` | Une activité en famille : 20 questions tirées au hasard, réussites réelles et futur imaginé. |
| 2:45 | Appuyer sur `Tab` après un rechargement | Lien d'évitement et navigation au clavier : un musée accessible. |

## Si quelque chose se passe mal
- Ancienne version affichée : `Ctrl+Maj+R`.
- Un événement dure 12 secondes (la pause, jusqu'à la réponse) ; le suivant n'arrive qu'en marchant encore.
- Pause en famille pas encore venue : continuer à marcher, elle arrive au hasard parmi les 4 événements.
- `Ressortir` arrête l'événement en cours et rend la langue d'origine.
