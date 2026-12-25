# QA revue 2 : stubla / legacy (avocat-v3)

Build : `dist/stubla/legacy/`, 11 pages HTML, rc 0. Serveur local 4867, arrêté après les captures.
Serveur : aucune page d'erreur navigateur dans les planches lues (accueil, fiche matière), pas de relance nécessaire.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/stubla/legacy/` | `.shots-stubla-legacy-revue2/home/` | `.shots-stubla-legacy-revue2/home/planche.png` |
| Matière `expertises-en-droit-fiscal-et-droit-patrimonial/` | `.shots-stubla-legacy-revue2/stubla-item/` | `.shots-stubla-legacy-revue2/stubla-item/planche.png` |
| 404 du site `404.html` | `.shots-stubla-legacy-revue2/404-site/` | `.shots-stubla-legacy-revue2/404-site/planche.png` |

Dossier `404/` : 404 de la racine de `dist/` (restaurants), ignorée.
Note outil : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont sorties en 1920 px de large, 19 vignettes (14 pour la 404).

## Chiffres (report.json)

| Mesure | Accueil | Matière | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Axe « serious » | 0 | 0 | 0 |
| Axe « contrast needs review » | 1 | 1 | 1 |
| LCP desktop | 132 ms (img) | 64 ms (h1) | 52 ms (h1) |
| LCP mobile | 1016 ms (img) | 776 ms (h1) | 764 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier : arrêts / focus invisible / sans focus visible | 12 / 0 / 0 | 12 / 0 / 0 | 12 / 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Animation d'inactivité | non | non | non |

Le lien d'évitement n'est pas le premier arrêt clavier sur les trois pages.

## Audit (audit.mjs, accueil + 10 pages crawlées)

0 FAIL, 21 WARN :
- `missing twitter:card` sur 10 pages (toutes sauf accueil et matière : toutes les pages, selon la liste)
- `sentence repeated 2x` : « Me Fatmir Stubla, Me Florence Urbain » (accueil, matière) ; plusieurs phrases répétées sur `vie-privee/`
- `meta description is 31 chars (aim 50-160)` sur `cookies/`
- `no robots.txt`, `no sitemap` (le build écrit pourtant `sitemap-index.xml` dans `dist/stubla/legacy/`)

## Contrôle métier

Sortie complète : `.logs/stubla-legacy-revue2-metier.log`.
- ALERTE titre en question : « 2. Quelles sont les données personnelles qui sont traitées par le cabinet et d’où proviennent-elles ? »
- ALERTE titre en question : « 7. Quels sont les droits des clients et comment nous contacter ? »
- ALERTE titre en question : « 8. Quel est le droit applicable et la juridiction compétente ? »
- ALERTE préférentiel (annuaire de la personne ?) : « professionnelle en matière fiscale Matières préférentielles Droit f… »
- ALERTE pied KYW : surcharge ≥ 17 px (`font-size:1.0625rem`)
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie` ; code de déontologie lié sur 1 page ; polices tierces : 0 ; mentions protection des données présentes ; 404 du site : `dist/stubla/legacy/404.html`.
- À juger (§9, texte de mentions) : fragments répétés issus des conditions de traitement des données, sur `vie-privee/`.

## Pages non capturées par le crawl

Le crawl n'a capturé que l'accueil, une fiche matière et la 404. Restent à capturer (agent suivant) :
- `/stubla/legacy/equipe/`
- `/stubla/legacy/actualites/`
- `/stubla/legacy/carriere-avocat-fiscaliste-namur/`
- `/stubla/legacy/contact/`
- `/stubla/legacy/mentions-legales/`
- `/stubla/legacy/conditions-generales/`
- `/stubla/legacy/vie-privee/`
- `/stubla/legacy/cookies/`
- autres fiches matières (`expertises-…` déjà capturée ; `/stubla/legacy/` contient 10 pages crawlées au total)

## Lignes FAIL

Aucune.
