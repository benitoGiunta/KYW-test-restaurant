# QA revue 2 — helius-avocats / legacy (avocat-v3)

Serveur : dist/ sur 127.0.0.1:5102, /helius-avocats/legacy/. Build : exit 0, 9 pages.

## Captures et planches
- Accueil (/helius-avocats/legacy/) : .shots-helius-avocats-legacy-revue2/home/ — planche : .shots-helius-avocats-legacy-revue2/home/planche.png
- Notre cabinet (/notre-cabinet/) : .shots-helius-avocats-legacy-revue2/helius-avocats-item/ — planche : .shots-helius-avocats-legacy-revue2/helius-avocats-item/planche.png
- 404 du site (404.html) : .shots-helius-avocats-legacy-revue2/404-site/ — planche : .shots-helius-avocats-legacy-revue2/404-site/planche.png
- La 404 de la racine de dist/ (restaurants) est ignorée.
- Note : scripts/planche.py a traité --colonnes et --largeur comme des fichiers (avertissements « ignoré »), les planches ont été produites en 1920 px de large.

## Chiffres (report.json)
| Page | Erreurs console | Requêtes en échec | Axe | CLS desk/mob | LCP desk/mob (ms) | Débordement X | Cibles tactiles petites | FPS scroll desk/mob |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 violation | 0 / 0 | 88 / 1296 (img) | non / non | 0 / 0 | 61 / 61 |
| Notre cabinet | 0 | 0 | 0 violation | 0 / 0 | 60 / 792 (p) | non / non | 0 / 0 | 60 / 61 |
| 404 | 0 | 0 | 0 violation | 0 / 0 | 72 / 748 (p.lead) | non / non | 0 / 0 | 61 / 60 |

- Éléments cachés (reduced-motion) : hiddenText 0, moving false (accueil).
- Clavier : aucun focus invisible ni bloqué sur les trois pages ; pas de lien d'évitement en premier (skipLinkFirst false, « Aller au contenu » présent).
- Mobile throttled : vrai pour les trois pages.
- Notes du rapport : FPS desktop en rendu logiciel (plancher), mesures mobiles en 4x CPU et 4G lente.

## Audit (audit.mjs)
- 0 FAIL, 23 WARN.
- WARN par page : « no canonical link » et « missing twitter:card » sur les 8 pages (accueil, notre-cabinet, nos-competences, faqs, contact, mentions-legales, vie-privee, cookies).
- WARN répétition de phrases : accueil (« Gilles Vandermeeren : droit de l’urbanisme et de l’environnement », « Eve Ramaekers Avocate, Barreau de Namur-Dinant », « Gilles Vandermeeren Avocat, Barreau de Namur-Dinant ») ; nos-competences (« Recours contre les décisions sur les permis », « Gilles Vandermeeren droit de l’urbanisme et de l’environnement »).
- WARN site : pas de robots.txt ; pas de sitemap (sitemap-index.xml est pourtant créé par le build dans dist/helius-avocats/legacy, à vérifier).

## Contrôle métier (controle-metier.sh, 8 pages)
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 2 page(s)
- polices tierces : 0
- ALERTE titre en question : « Comment les honoraires sont-ils déterminés ? »
- ALERTE titre en question : « Comment protégeons-nous vos données personnelles ? »
- ALERTE titre en question : « Existe-t-il une aide pour les personnes aux faibles ressources ? »
- ALERTE titre en question : « Le tribunal est-il le seul recours pour régler un problème ? »
- ALERTE titre en question : « Que prévoit la prévention du blanchiment de capitaux ? »
- ALERTE titre en question : « Quelles données collectons-nous ? »
- ALERTE titre en question : « Quels sont les principes et devoirs des avocats ? »
- 404 du site : dist/helius-avocats/legacy/404.html
- § 9 : « (frais de justice, d’huissier ou d’expert). Des demandes de provisions son… » (phrase tronquée par l'extraction, à juger)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem), à juger

## Pages non capturées par le crawl (à capturer par l'agent suivant)
- /nos-competences/
- /contact/
- /faqs/
- /mentions-legales/
- /vie-privee/
- /cookies/
(Seules les pages accueil et notre-cabinet ont été capturées par --crawl --nav, plus la 404 du site.)

## Vérification des planches
- Accueil : pas de page d'erreur du navigateur, captures conformes.
- Notre cabinet : pas de page d'erreur du navigateur.
