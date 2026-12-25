# QA build : helius-avocats-legacy (avocat-v3)

Build : `scripts/q.sh helius-avocats-legacy-build-build` exit 0, 9 pages dans `dist/helius-avocats/legacy/`.
Serveur : port 5102, arrêté après les captures. Aucune page d'erreur navigateur dans les planches lues.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/helius-avocats/legacy/` | `.shots-helius-avocats-legacy-build/home/` | `.shots-helius-avocats-legacy-build/home/planche.png` |
| Notre cabinet `/notre-cabinet/` | `.shots-helius-avocats-legacy-build/helius-avocats-item/` | `.shots-helius-avocats-legacy-build/helius-avocats-item/planche.png` |
| 404 site `404.html` | `.shots-helius-avocats-legacy-build/404-site/` | `.shots-helius-avocats-legacy-build/404-site/planche.png` |
| 404 racine (`__shoot-missing-page`) | `.shots-helius-avocats-legacy-build/404/` | ignorée (404 de `dist/`, pas du site) |

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe violations / serious | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X | Petites cibles mobile | Clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 84 / 1272 | 0 / 0 | non / non | 2 (Eve Ramaekers 137x20, Gilles Vandermeeren 182x20) | pas de piège, 0 focus invisible |
| Notre cabinet | 0 | 0 | 0 / 0 | 68 / 860 | 0 / 0 | non / non | 0 | pas de piège, 0 focus invisible |
| 404 site | 0 | 0 | 0 / 0 | 160 / 788 | 0 / 0 | non / non | 0 | pas de piège, 0 focus invisible |

FPS défilement (desktop, rendu logiciel headless) : 61 à 61, plancher uniquement. Mobile : 60 à 61 fps.

## Audit (`audit.mjs`)

- 0 FAIL, 47 WARN.
- Page la plus lourde : `/helius-avocats/legacy/`, ~287 KB ; HTML 3, JS 1 (gz), CSS 4 (gz), polices 40, images 239.

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh helius-avocats legacy` (8 pages) :

- ALERTE titre en question : « Comment les honoraires sont-ils déterminés ? »
- ALERTE titre en question : « Comment protégeons-nous vos données personnelles ? »
- ALERTE titre en question : « Existe-t-il une aide pour les personnes aux faibles ressources ? »
- ALERTE titre en question : « Le tribunal est-il le seul recours pour régler un problème ? »
- ALERTE titre en question : « Que prévoit la prévention du blanchiment de capitaux ? »
- ALERTE titre en question : « Quelles données collectons-nous ? »
- ALERTE titre en question : « Quels sont les principes et devoirs des avocats ? »
- lien 200 : https://avocats.be/aide-juridique
- lien 200 : https://avocats.be/deontologie
- code de déontologie lié sur 2 page(s)
- polices tierces : 0
- 404 du site : `dist/helius-avocats/legacy/404.html`
- §9 : mention de frais de justice, d'huissier ou d'expert ; demandes de provisions présentes
- Mentions : protection des données présente
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cookies/`
- `/faqs/`
- `/mentions-legales/`
- `/nos-competences/`
- `/vie-privee/`

## Points à noter (faits)

- Le contraste de `.kyw-footer__note` (4,36:1, seuil 4,5:1) n'apparaît que sur la 404 racine de `dist/` (hors site), pas sur les pages du site.
- Accueil mobile : deux cibles tactiles de 20 px de haut (liens nom d'avocat).
