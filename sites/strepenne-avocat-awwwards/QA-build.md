# QA build : strepenne-avocat / awwwards (avocat-v3, passe build)

Source : `dist/strepenne-avocat/awwwards/` (build `scripts/build-site.mjs`, 6 pages, exit 0).
Serveur de contrôle : port 4896, arrêté après les captures.

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /strepenne-avocat/awwwards/ | `.shots-strepenne-avocat-awwwards-build/home/` | `.shots-strepenne-avocat-awwwards-build/home/planche.png` |
| Matières | /strepenne-avocat/awwwards/matieres/ | `.shots-strepenne-avocat-awwwards-build/strepenne-avocat-item/` | `.shots-strepenne-avocat-awwwards-build/strepenne-avocat-item/planche.png` |
| 404 du site | /strepenne-avocat/awwwards/404.html | `.shots-strepenne-avocat-awwwards-build/404-site/` | `.shots-strepenne-avocat-awwwards-build/404-site/planche.png` |

Le dossier `.shots-strepenne-avocat-awwwards-build/404/` (URL inexistante sous la racine du site) est la 404 de la racine `dist/` (restaurants) : ignorée comme demandé, elle ne mesure pas ce site.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- /strepenne-avocat/awwwards/cabinet/
- /strepenne-avocat/awwwards/mentions/
- /strepenne-avocat/awwwards/rendez-vous/

## Chiffres (report.json)

| Page | Console (erreurs) | Requêtes en échec | Axe (violations / sérieuses) | LCP bureau / mobile (ms) | CLS bureau / mobile | Débordement X bureau / mobile | Éléments cachés, cibles petites | Hover | Mouvement réduit |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 84 / 776 | 0,001 / 0,01 | non / non | 0 / 0 | cibles réagissent (h-01) | pas de mouvement |
| Matières | 0 | 0 | 0 / 0 | 56 / 1876 | 0 / 0 | non / non | 0 / 0 | cibles réagissent (h-01) | pas de mouvement |
| 404 du site | 0 | 0 | 0 / 0 | 44 / 804 | 0 / 0 | non / non | 0 / 0 | cibles réagissent (h-01) | pas de mouvement |

Clavier (accueil) : premier arrêt sur le lien « Aller au contenu », puis marque, Matières, Cabinet, Rendez-vous, téléphone. Les autres pages ont le même ordre de tabulation en tête.
FPS défilement bureau : 60 (valeur plancher, rendu logiciel). Page la plus lourde (audit) : /cabinet/, ~118 Ko, 17 images.

## Audit (`audit.mjs`, 5 pages crawlées)

FAIL : aucun (0 FAIL).
WARN : 4
- /matieres/ : phrase répétée 2 fois « Droit des contrats et de la distribution »
- /matieres/ : phrase répétée 2 fois « Droit de la concurrence, des pratiques du commerce et de la consommation »
- site : pas de robots.txt
- site : pas de sitemap (le build crée pourtant `sitemap-index.xml` ; l'audit ne le reconnaît pas)

## Contrôle métier (`agents/avocat/v3/controle-metier.sh strepenne-avocat awwwards`)

- Lien 200 : https://avocats.be/deontologie
- Code de déontologie lié sur 1 page(s)
- Polices tierces : 0
- 404 du site : dist/strepenne-avocat/awwwards/404.html
- Mentions : protection des données présente
- Pied KYW : surcharge ≥ 17 px (font-size:1.0625rem)
- ALERTE préférentiel (annuaire de la personne ?) : 6 lignes, toutes dans les balises meta, le texte de la page (« Avec les impôts directs et indirects, les matières préférentielles de Me Strepenne ») et le libellé « Matières préférentielles » du sélecteur de langue et de la page Matières.
- « à juger » : aucune ligne
- « montant sur » : aucune ligne

## Points de méthode

- `planche.py` : les options `--colonnes 4 --largeur 480` ne sont pas reconnues par le script (« ignoré 4 », « ignoré 480 » dans le journal) ; la planche est générée avec les réglages par défaut (1920 px de large, 19 vignettes pour l'accueil et la page Matières, 14 pour la 404, 19 pour la 404 racine).
- Aucun serveur n'est tombé pendant les captures : les planches ne montrent aucune page d'erreur du navigateur, les étapes 2 à 4 n'ont pas été refaites.
- Aucun fichier source modifié, aucun commit.
