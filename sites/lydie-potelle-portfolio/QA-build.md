# QA build : lydie-potelle / portfolio (avocat-v3)

Build : `scripts/build-site.mjs sites/lydie-potelle-portfolio` OK (17 pages, dist/lydie-potelle/portfolio/).
Serveur : port 6005, journal « serving », vivant pendant toute la passe. Arrêté ensuite.
Planches contrôlées à l'outil Read : accueil et matières, pages réelles, aucune page d'erreur navigateur.

## Captures et planches

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/` | .shots-lydie-potelle-portfolio-build/home/ | .shots-lydie-potelle-portfolio-build/home/planche.png |
| Matières `/matieres/` | .shots-lydie-potelle-portfolio-build/lydie-potelle-item/ | .shots-lydie-potelle-portfolio-build/lydie-potelle-item/planche.png |
| 404 du site `/404.html` | .shots-lydie-potelle-portfolio-build/404-site/ | .shots-lydie-potelle-portfolio-build/404-site/planche.png |

Le dossier `.shots-lydie-potelle-portfolio-build/404/` est la 404 racine de dist/ (restaurants), ignorée comme demandé.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe | CLS bureau / mobile | LCP bureau / mobile | Débordement X | Éléments cachés | Clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 / 0 | 120 ms / 968 ms | non / non | aucun | pas de focus invisible, pas de blocage |
| Matières | 0 | 0 | 0 | 0 / 0 | 72 ms / 1000 ms | non / non | aucun | idem |
| 404 site | 0 | 0 | 0 | 0 / 0 | 60 ms / 980 ms | non / non | aucun | idem |

## Audit (audit.mjs)

- Crawl : 16 pages. Poids le plus lourd : /a-propos/ (~273 KB).
- Résultat : 0 FAIL, 7 WARN.
- WARN « sentence repeated 2x » :
  - / : « Infractions au code de la route », « Défense pénale devant le tribunal de police », « Indemnisation des victimes d'accidents de la route »
  - /a-propos/ : « L'écoute attentive est fondamentale dans ma pratique. »
  - /message/code-de-la-route/ : « Infractions au code de la route »
- WARN site « no robots.txt » et « no sitemap » : ces fichiers existent pourtant dans dist/lydie-potelle/portfolio/ (robots.txt, sitemap-index.xml, sitemap-0.xml). À vérifier : la vérification de l'audit semble viser une autre racine.

## Axe sur la 404 racine (hors périmètre)

La 404 racine (`/__shoot-missing-page`) porte 1 violation serious color-contrast sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1). Aucune violation sur les pages du site.

## Contrôle métier (controle-metier.sh)

- ALERTE : aucune.
- À juger :
  - §9 : « Master en droit à finalité spécialisée en gestion, ULiège (2020) » (texte de rang, liste de formation)
  - §9 : « choix des experts médicaux ou techniques : choix des experts, coordination des évaluations. » (deux occurrences)
  - §9 : « Master en gestion à finalité spécialisée en droit, ULiège (2019) »
- Montant sur : aucune ligne.
- Vérifications OK : liens avocats.be 200 (aide juridique, déontologie) ; code de déontologie lié sur 17 pages ; polices tierces 0 ; 404 du site présente ; mentions (protection des données) présentes.
- Pied KYW : surcharge de taille ≥ 17 px (font-size 1.0625rem) à juger.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

/a-propos/, /honoraires/, /rendez-vous/, /contact/, /mentions/, et 9 pages /message/ : decheance, victimes-de-la-route, code-de-la-route, construction, tribunal-de-police, dommage-corporel, assurances, responsabilite-medicale, accident-du-travail.

## Pièges

- Le shoot a pris plus de 120 s : la commande a été passée en arrière-plan, puis attendue. Aucune relance nécessaire.
- Le crawl n'a capturé que 3 pages sur 16 (voir ci-dessus).
