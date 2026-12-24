# QA revue 1 — goisse-lamal / portfolio (avocat-v2)

Faits uniquement. Build : `dist/goisse-lamal/portfolio/` (15 pages HTML, dont `404.html`). Serveur local : port 5700, arrêté après capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/goisse-lamal/portfolio/` | `.shots-goisse-lamal-portfolio-revue1/home/` | `.shots-goisse-lamal-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` (gabarit « goisse-lamal-item ») | `.shots-goisse-lamal-portfolio-revue1/goisse-lamal-item/` | `.shots-goisse-lamal-portfolio-revue1/goisse-lamal-item/planche.png` |
| 404 du site `/404.html` | `.shots-goisse-lamal-portfolio-revue1/404-site/` | `.shots-goisse-lamal-portfolio-revue1/404-site/planche.png` |

Dossier `.shots-goisse-lamal-portfolio-revue1/404/` : 404 racine de `dist/` (restaurants), ignorée.

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites malgré tout (1920 px de large, 19 images pour l'accueil et la page matières, 14 pour la 404).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) | 0 (0 sérieuse) | 0 (0 sérieuse) |
| Contraste à vérifier (axe) | 2 | 2 | 2 |
| LCP desktop (ms) | 84 | 48 | 44 |
| LCP mobile (ms) | 988 | 924 | 916 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 0 |
| Survol couleur seule | 2 | 1 | 1 |

Notes du rapport : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile en ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`)

- 14 pages crawlées.
- Résultat : 0 FAIL, 3 WARN.
- WARN 1 : `/goisse-lamal/portfolio/` — phrase répétée 8 fois : « Gaëtan Goisse Avocat, fondateur du cabinet ».
- WARN 2 : site — pas de `robots.txt`.
- WARN 3 : site — pas de `sitemap`.
- Poids de la page la plus lourde : `/goisse-lamal/portfolio/avocats/`, ~264 KB.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh goisse-lamal portfolio`)

- `== goisse-lamal/portfolio : 14 pages`
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/goisse-lamal/portfolio/404.html`
- § 9 (ligne « à juger ») : « entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, pr… » (texte tronqué par l'encodage du journal)
- § 9 (ligne « à juger ») : « insi que les frais de procédure et d'expertise, dans les limites du plafond du cont… »
- § 9 (ligne « à juger ») : « om du client (huissiers, remplacements, experts) et remboursés au prix coûtant. »
- Aucune ligne ALERTE. Aucune ligne « montant sur ».

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Le crawl a visité 14 pages ; seules l'accueil, `/matieres/` et la 404 du site ont été capturées (gabarits). Non capturées :

- `/avocats/`
- `/contact/`
- `/honoraires/`
- `/mentions/`
- `/rendez-vous/`
- `/matieres/bail-a-ferme/`
- `/matieres/droit-civil/`
- `/matieres/droit-familial/`
- `/matieres/droit-penal/`
- `/matieres/droit-rural/`
- `/matieres/immobilier/`
- `/matieres/planification/`
