# QA revue 2 — bouvier-avocats / legacy (avocat-v3)

Build : `scripts/q.sh` exit 0, 15 pages (`dist/bouvier-avocats/legacy/`). Serveur local 4657, arrêté après captures.

## Captures et planches
- Accueil (`/bouvier-avocats/legacy/`) : dossier `.shots-bouvier-avocats-legacy-revue2/home/`, planche `.shots-bouvier-avocats-legacy-revue2/home/planche.png`
- Le cabinet (`/le-cabinet/`) : dossier `.shots-bouvier-avocats-legacy-revue2/bouvier-avocats-item/`, planche `.shots-bouvier-avocats-legacy-revue2/bouvier-avocats-item/planche.png`
- 404 du site (`404.html`) : dossier `.shots-bouvier-avocats-legacy-revue2/404-site/`, planche `.shots-bouvier-avocats-legacy-revue2/404-site/planche.png` (pas de report.json pour cette page)
- La 404 racine de `dist/` (restaurants) est ignorée.
- Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (ignorés) ; planches générées en 1920 px de large.

## Chiffres (report.json)
| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | CLS bureau / mobile | LCP bureau / mobile (ms) | Débordement X bureau / mobile | Cibles tactiles petites bureau / mobile | Clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0) | 0 / 0 | 172 / 1516 | non / non | 0 / 0 | pas de focus invisible, pas bloqué |
| Le cabinet | 0 | 0 | 0 (0) | 0 / 0 | 96 / 1088 | non / non | 0 / 0 | pas de focus invisible, pas bloqué |

Autres : temps stable mobile 3574 ms (accueil), 3347 ms (le cabinet) ; 0 élément hors écran signalé ; mouvement réduit : pas de mouvement persistant (accueil). Axe : 0 contraste à vérifier.

## Audit (audit.mjs)
- FAIL : 0
- WARN : 35 (exemples : pas de canonical sur l'accueil, pas de twitter:card, phrase répétée « Appeler le 081 25 01 00 Écrire au cabinet »)

## Contrôle métier (controle-metier.sh bouvier-avocats legacy, 14 pages)
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/bouvier-avocats/legacy/404.html
- §9 : Louvain1991-1992 : licence de spécialisation en droit économique, UCLouvain (ligne tronquée par le contrôle)
- §9 : Louvain1992-1993 : licence de spécialisation en droit économique et des assurances (ligne tronquée)
- §9 : i>1992-1993 : licence de spécialisation en droit fiscal, ULB (ligne tronquée)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem)
- Aucune ligne « ALERTE », « à juger » ou « montant sur ».

## Pages non capturées par le crawl (à capturer par l'agent suivant)
Crawl : 14 pages. Captures faites : accueil, le cabinet, 404 du site. Restent à capturer :
- /contact/
- /domaines-expertise/
- /faq/
- /frais-et-honoraires/
- /claire-guillaume/
- /geoffroy-bouvier/
- /henri-lesne/
- /justine-bouvier/
- /lise-roiseux/
- /mentions-legales/
- /privacy/
- /thibault-bouvier/
