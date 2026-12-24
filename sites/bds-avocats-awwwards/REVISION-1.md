# Révision 1 · BDS Avocats · awwwards

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | h1 `.col-a` en `clamp(3.2rem, 7.2vw, 7.5rem)` au-dessus de 900 px (site.css) | texte hors boîte : 0 px à 360, 390, 901, 1024, 1180, 1280, 1440, 1920 |
| F1-1 | corrigé | même règle ; « rendez-vous » insécable (rendez-vous.astro) | capture 1440 : « Prendre / rendez-vous » ; 0 débordement aux 8 largeurs |
| F1-2 | corrigé | ligne `role="status"` visible avec liens vers les fiches, sans JS aussi (QuiSurLaRive.astro) | « Droit pénal : Didier D'Harveng, Guillaume Tellier » à 1440 et 390 |
| F2-1 | corrigé | couvert par la ligne de F1-2 | idem à 390 |
| F2-2 | corrigé | masque par segments sur `.ligne-eau` (rive.ts) | capture 1440 : filet sous les 2 retenus seulement |
| F2-3 | corrigé | lien d'évitement translaté de `-100% - gutter - 1rem` (engine.css) | plus de bande sombre sur les captures 1440 |
| F2-4 | corrigé | logo à 84 px (bureau), 64 px (mobile), non redessiné (site.css) | hauteurs mesurées 84 / 64, 0 débordement à 360 |
| F2-5 | corrigé | `--t-s` 17 px, `--t-xs` 15 px, fonctions de la bande en `--t-s` (tokens.css, site.css) | 0 nom ou fonction débordant sur l'accueil aux 8 largeurs |
| F2-6 | corrigé | « Huit avocats à Namur. », « Parlons-en. » (index.astro, Base.astro) ; 404 inchangée | grep de dist : 0 occurrence des anciennes phrases sur l'accueil |
| F2-7 | corrigé | titre plus court sur une ligne : la photo remonte | capture 1440 x 900 : visages entiers |

Findings F3 hors périmètre (révision ciblée). Aucune erreur JS à la mesure. Build via `scripts/q.sh` réussi. Rien n'est commité ni publié.
