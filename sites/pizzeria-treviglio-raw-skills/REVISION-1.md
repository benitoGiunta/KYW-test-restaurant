# Révision 1 · Pizzeria Treviglio raw-skills

12 corrigés (F0, F1, F2), 0 refusé, 0 impossible. F3 (R13-R15) hors périmètre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | Desserts, boissons et « prix sur place » retirés ; « Réserver une table » + téléphone (carte.astro) | grep dist : 0 page |
| R2 | corrigé | Script : ouvre la famille au clic, au chargement avec fragment et sur hashchange (carte.astro) | 6 ancres, clic et accès direct, 390 et 1440 : open=true |
| R3 | corrigé | Titre sorti de la photo (global.css, index.astro) | boîtes mesurées : h1 sous la voûte à 360/390, à sa gauche à 860/1024/1440 ; capture |
| R4 | corrigé | `sizes` et largeurs recalculés (index, four, infos, carte) | rapport boîte/fichier <= 1,1 (DPR 1) sur 4 pages x 5 largeurs |
| R5 | corrigé | Numéro visible dès 860 px (Entete.astro, index.astro) | visible à 860/1024/1440, pas de débordement |
| R6 | corrigé | Descriptions entières (index.astro) | aucun « … » dans dist/index.html |
| R7 | corrigé | Photo retirée d'« Ossobuco » (arche de briques) ; carte « Ravioli et viande grillée » (carte.astro) | capture |
| R8 | corrigé | Grille 2×2 sous 860 px (global.css) | capture 390 |
| R9 | corrigé | `tabindex="0"` et libellé sur les deux listes défilantes (index, four) | attributs posés ; axe non relancé |
| R10 | corrigé | Voûte, devise, h1, intro, actions (global.css) | 390×844 : bas du bouton à 679 px ; capture |
| R11 | corrigé | « commander » retiré (infos.astro) | grep dist : 0 page |
| R12 | corrigé | `figcaption` « Avis relevé sur le site du restaurant » (four.astro) | 2 occurrences ; champ `source` de donnees.json |

Build, élagage et `verifier-livraison.mjs` : OK R19. 0 erreur console.
