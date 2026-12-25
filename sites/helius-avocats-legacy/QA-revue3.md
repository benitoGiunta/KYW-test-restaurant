# QA revue 3 : helius-avocats / legacy (avocat-v3)

Build : OK (9 pages, `dist/helius-avocats/legacy/`). Serveur local port 5102, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-helius-avocats-legacy-revue3/home/` | `.shots-helius-avocats-legacy-revue3/home/planche.png` |
| Notre cabinet (`notre-cabinet/`) | `.shots-helius-avocats-legacy-revue3/helius-avocats-item/` | `.shots-helius-avocats-legacy-revue3/helius-avocats-item/planche.png` |
| 404 du site (`404.html`) | `.shots-helius-avocats-legacy-revue3/404-site/` | `.shots-helius-avocats-legacy-revue3/404-site/planche.png` |

Le dossier `.shots-helius-avocats-legacy-revue3/404/` est la 404 de la racine de `dist/` (restaurants) : ignorée.
Vérification des planches : pas de page d'erreur navigateur, serveur vivant pendant les captures.

## Chiffres (report.json / summary.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement | Petites cibles | Éléments cachés |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 116 / 1332 | 0 / 0 | non | 0 | 0 |
| Notre cabinet | 0 | 0 | 0 | 80 / 772 | 0 / 0 | non | 0 | 0 |
| 404 du site | 0 | 0 | 0 | 60 / 804 | 0 / 0 | non | 0 | 0 |

Clavier : pas de focus invisible, pas de focus absent, lien d'évitement (« Aller au contenu ») en premier arrêt sur les pages capturées (contrôle `skipLinkFirst` à false dans summary.json : à vérifier par le juge).
FPS scroll : 60 à 61 (desktop et mobile). Mouvement : pas de mouvement réduit détecté (`movingReduced` false), pas de mouvement en veille.
Hover : pas de changement au survol sur 1 à 2 éléments par page (`noHoverChange` : accueil 1, notre cabinet 1, 404 2). Signal de couleur seul : accueil 4, notre cabinet 1, 404 0.

Accueil : axe 0 violation ; contraste à revoir (`contrastNeedsReview`) : 0.

## Audit (`audit.mjs`)

8 pages crawlées. Résultat : 0 FAIL, 23 WARN. Poids de la page la plus lourde : ~287 KB (HTML 3, JS 1 gz, CSS 4 gz, polices 40, images 239).

## Captures non couvertes par le crawl (à capturer par l'agent suivant)

- `contact`
- `cookies`
- `faqs`
- `mentions-legales`
- `nos-competences`
- `vie-privee`

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh helius-avocats legacy` (8 pages) :

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 2 page(s)
- polices tierces : 0
- ALERTE titre en question : Comment les honoraires sont-ils déterminés ?
- ALERTE titre en question : Comment protégeons-nous vos données personnelles ?
- ALERTE titre en question : Existe-t-il une aide pour les personnes aux faibles ressources ?
- ALERTE titre en question : Le tribunal est-il le seul recours pour régler un problème ?
- ALERTE titre en question : Que prévoit la prévention du blanchiment de capitaux ?
- ALERTE titre en question : Quelles données collectons-nous ?
- ALERTE titre en question : Quels sont les principes et devoirs des avocats ?
- 404 du site : dist/helius-avocats/legacy/404.html
- à juger : §9 : (frais de justice, d'huissier ou d'expert). Des demandes de provisions son…
- Mentions : protection des données présente
- à juger : pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem )

Pas de ligne « montant sur » dans la sortie.

## Pièges

- `shoot.mjs` a crawlé 8 pages mais n'a produit des captures que pour 3 (accueil, notre cabinet, 404 du site).
- `planche.py` lit `--colonnes` et `--largeur` par position dans argv : les valeurs sont aussi prises pour des fichiers et signalées « ignoré » (sans effet sur la planche produite).
