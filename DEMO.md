# Scénario de démonstration (environ 3 minutes)

## Préparation, avant le passage du jury
1. `npm install`, `npm run build`, puis `npm run preview`.
2. Ouvrir http://localhost:4173/nuit_info_2026/ et faire `Ctrl+Maj+R`.
3. Vérifier que la langue est le français et que le quiz est à la question 1 (recharger la page).

## Déroulé

| Temps | Action | Ce qu'on dit |
|---|---|---|
| 0:00 | Page d'accueil | « En 2046, nous avons visité un musée des réussites de l'Humanité. Le voici. » |
| 0:20 | Menu : Salles, Visite guidée | Montrer les salles et la visite. |
| 1:00 | Bouton `English`, puis `Français` | Le musée est bilingue et mémorise le choix. |
| 1:15 | `F12` > Network > `Offline`, puis recharger | Sous la Manche, le réseau coupe : le musée reste utilisable. |
| 1:35 | Page Le musée > `Entrer dans le musée`, puis `Démarrer la traversée` | Le train part de Calais. |
| 1:40 | `Événement suivant`, une fois par explication | Remous (tremblement), tunnel (ombre), contrôle britannique (anglais), retour (français). |
| 2:15 | `Jouer au quiz`, répondre à 2 questions | Une activité en famille, réussites réelles et futur imaginé. |
| 2:45 | Appuyer sur `Tab` après un rechargement | Lien d'évitement et navigation au clavier : un musée accessible. |

## Si quelque chose se passe mal
- Ancienne version affichée : `Ctrl+Maj+R`.
- Traversée bloquée ou à refaire : `Arrêter la traversée`, puis la relancer.
- Sans toucher à rien, les événements s'enchaînent toutes les 12 secondes.

## À compléter
La ligne « Salles, Visite guidée » dépend des contenus encore à écrire (#9, #10, #11).
