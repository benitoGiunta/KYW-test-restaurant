# QA revue 1 : huet-duvivier / portfolio (avocat-v3)

Serveur local : `dist/` servi sur http://127.0.0.1:5355/huet-duvivier/portfolio/ (arrêté après les captures).
Build : `scripts/build-site.mjs`, exit 0, 13 pages HTML (dont 404.html), sitemap-index créé.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-huet-duvivier-portfolio-revue1/home/` | `.shots-huet-duvivier-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-huet-duvivier-portfolio-revue1/huet-duvivier-item/` | `.shots-huet-duvivier-portfolio-revue1/huet-duvivier-item/planche.png` |
| 404 du site `/404.html` | `.shots-huet-duvivier-portfolio-revue1/404-site/` | `.shots-huet-duvivier-portfolio-revue1/404-site/planche.png` |
| 404 racine (restaurants, hors site) | `.shots-huet-duvivier-portfolio-revue1/404/` | `.shots-huet-duvivier-portfolio-revue1/404/planche.png` (ignorée) |

Les planches ont été produites à 1920 px de large ; les options `--colonnes 4 --largeur 480` ont été signalées « ignoré » par `planche.py` (dispositif de mise en page par défaut utilisé).

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Contraste à vérifier (axe) | 6 | 2 | 4 |
| LCP desktop (ms) | 60 (h1.scene__titre) | 60 (p) | 176 (h1) |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1016 (p) | 964 (p) | 972 (address) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (mode réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Clavier bloqué (stuck) | non | non | non |
| Survol sans changement | 2 (« Infractions », téléphone) | à relire | à relire |
| Survol : changement de couleur seul | 2 (« Précédente », « Prendre rendez-vous ») | à relire | à relire |

Sur l'accueil et les matières, le premier élément de la navigation clavier est « Aller au contenu » (lien d'évitement présent). Sur la 404 racine (hors site), une violation `color-contrast` sérieuse (2 nœuds, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis) est relevée ; elle concerne le pied KYW (`.kyw-footer__note`).

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## WARN de l'audit (10)

- `/huet-duvivier/portfolio/` : phrase répétée 5x « Infractions, accidents, permis, assurances et conséquences civiles ou … »
- `/huet-duvivier/portfolio/` : phrase répétée 4x « Évaluation du dommage, expertises, négociation et indemnisation des vi… »
- `/huet-duvivier/portfolio/` : phrase répétée 2x « Responsabilité, assurances et litiges liés au dommage. »
- `/huet-duvivier/portfolio/` : phrase répétée 5x « Droit de la famille, contrats, bail, biens et conflits civils du quoti… »
- `/huet-duvivier/portfolio/contact/` : phrase répétée 2x « de 14 h 30 à 17 h » ; 2x « de 14 h 30 à 16 h »
- `/huet-duvivier/portfolio/rendez-vous/` : phrase répétée 2x « de 14 h 30 à 17 h » ; 2x « de 14 h 30 à 16 h »
- `site` : pas de robots.txt ; pas de sitemap (le sitemap-index existe pourtant dans dist/, à vérifier)

## Contrôle métier

Sortie complète de `agents/avocat/v3/controle-metier.sh huet-duvivier portfolio` (journal `.logs/huet-duvivier-portfolio-revue1-metier.log`) :

- ALERTE préférentiel (annuaire de la personne ?) : lien `/">Famille et patrimoine Matières préférentielles : Responsabilité, assura…` (à vérifier : le texte ressemble à une liste de matières préférentielles dans une page d'accueil de type annuaire)
- à juger : aucune ligne
- montant sur : aucune ligne
- Informations : 12 pages ; liens `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` en 200 ; code de déontologie lié sur 13 pages ; polices tierces : 0 ; 404 du site : `dist/huet-duvivier/portfolio/404.html` ; mentions : protection des données présente
- pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)

## Pages du site non capturées par le crawl

Le crawl a relevé 12 pages ; le shoot a capturé 3 dossiers (accueil, matières, 404). Restent à capturer :

- `/avocats/`
- `/contact/`
- `/honoraires/`
- `/matieres/circulation-routiere/`
- `/matieres/famille-et-patrimoine/`
- `/matieres/prejudice-corporel/`
- `/matieres/responsabilite-civile/`
- `/matieres/responsabilite-medicale/`
- `/mentions/`
- `/rendez-vous/`

Journaux : `.logs/huet-duvivier-portfolio-revue1-*.log`.
