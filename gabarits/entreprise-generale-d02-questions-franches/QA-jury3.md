# QA jury 3 : entreprise-generale-d02-questions-franches

Build : `scripts/build-site.mjs`, sortie OK (6 pages). Serveur local port 4502, arrêté ensuite.
Captures : `.shots-entreprise-generale-d02-questions-franches-jury3/<page>/` (rapports `report.json`).
Shoot : 3 pages (`home`, `gabarits-item`, `404`). Audit : 5 pages crawlées.

## Planches (chemins)
- home : `.shots-entreprise-generale-d02-questions-franches-jury3/home/planche.png` (1920x5280, 19 images)
- gabarits-item : `.shots-entreprise-generale-d02-questions-franches-jury3/gabarits-item/planche.png` (1920x5280, 19 images)
- 404 : `.shots-entreprise-generale-d02-questions-franches-jury3/404/planche.png` (1920x5280, 19 images)
- Note : `planche.py` n'accepte pas `--largeur` (l'argument `480` est lu comme fichier, ignoré avec un message). Les planches ont été produites sans cette option.

## Chiffres par page

| Mesure | home (/) | gabarits-item (/questions/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) ; 44 contrastes à vérifier | 0 (0 grave) ; 16 contrastes à vérifier | 1 (`color-contrast`, grave) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS desktop / mobile | 0,004 / 0 | 0,003 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 404 (em) / 1216 (h1) | 208 (em) / 1064 (em) | 104 (p) / 292 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments GL cachés | aucun | aucun | aucun |
| FPS scroll desktop / mobile | 53 / 51 | (desktop 60 ; mobile 61) | 60 / (mobile non relevé) |
| Clavier | ordre des focus : lien d'évitement, marque, 5 liens de nav, 6 questions ; pas de focus invisible ; pas de blocage | lien d'évitement, marque, 5 liens de nav, 6 liens/summary ; pas de focus invisible ; pas de blocage | lien d'accueil, « Réalisé par » ; « focus left the page » ; pas de focus invisible |
| Mouvement réduit | 0 texte caché, pas de mouvement | 0 texte caché, pas de mouvement | 0 texte caché, pas de mouvement |
| Survol | réaction sur les cibles primaires (translate, backgroundSize) | réaction sur les cibles primaires (backgroundSize) | aucune réaction (liens du pied de page) |

Note du rapport : FPS desktop mesuré sur GPU logiciel (plancher, pas mesure matérielle) ; mobile à ralentissement CPU x4.

## Audit (`scripts/audit`, 5 pages crawlées)
- FAIL : 0
- WARN : 8
  - Répétitions de phrases : « Réponse d’exemple, à valider par l’entreprise » (`/` 3x ; `/questions/` 3x) ; « L’entreprise s’engage à la transparence, du devis à la fin du chantier » (`/questions/` 2x) ; « Ce qui dépend de la visite » (`/questions/` 7x) ; « Le patron est présent chaque jour sur le chantier. » (`/questions/` 2x) ; « Un projet du même genre ? » (`/realisations/` 7x)
  - Site : pas de `robots.txt`, pas de `sitemap` (le sitemap-index est pourtant généré par le build dans `dist/`; à vérifier côté serveur de test)
- Page la plus lourde : `/realisations/`, ~2913 Ko (images 2778 Ko)

## Lignes FAIL de l'audit
Aucune.

Aucune source modifiée.
