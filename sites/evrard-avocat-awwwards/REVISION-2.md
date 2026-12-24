# Révision 2 · Avocats Evrard (awwwards) · révision ciblée sur REVUE-2.md

Liste F0, F1, F2 : F0 aucun, F1 un seul, F2 aucun. Les F3 sont hors périmètre (non traités).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 boutons de groupe de Matières sans effet | corrigé | `src/engine/scroll.ts` : option Lenis `anchors: true` retirée (elle traitait le même clic que le `ClientRouter`) ; au clic sur un lien `#…`, l'inertie de la molette est annulée (`stop()` puis `start()`) | 1280×720, 1366×768, 1920×1080, 1440×900, 390×844, 1440×900 mouvement réduit ; 3 boutons × (clic, Entrée, clic pendant l'inertie) : 54/54 à 0 px de la cible, sans rechargement, 0 erreur JS |

- `data-astro-reload` (piste de la revue) non retenu : il recharge la page.
- Lien d'évitement (non mesuré par la revue) : il échouait aussi avant correction (y 1500 → 1500) ; il ramène désormais au début de `#main` (top=0) aux 6 formats.
- Non-régression : les 12 liens de l'accueil vers Matières arrivent sur la matière (12/12 à 1280×720).
- Les ancres sautent maintenant directement (défilement natif), sans glissement animé.
- Rebuild par `scripts/q.sh` réussi (7 pages). Aucun texte ni style modifié. Non commité : l'arbre partagé contient des conflits non résolus d'autres travaux.
