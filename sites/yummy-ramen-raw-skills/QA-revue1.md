# QA revue 1 : yummy-ramen / raw-skills (faits)

Build : `scripts/q.sh yummy-ramen-raw-skills-revue1-build` : exit 0, 5 pages, `dist/yummy-ramen/raw-skills/`.
Serveur local : port 4504 (PID 19289, arrêté après captures). Journaux : `.logs/yummy-ramen-raw-skills-revue1-{shoot,audit}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yummy-ramen/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue1/home/planche.png` |
| Carte `/yummy-ramen/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue1/yummy-ramen-item/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue1/yummy-ramen-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue1/404/planche.png` |

Planches : 1920 x 5280 px (4 colonnes de 480 px), 19 images chacune.
Pages non capturées par `shoot.mjs` : esprit/ et infos/ (présentes dans l'audit, absentes des captures).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations | 0 (serious 0) | 0 (serious 0) | 1 règle : color-contrast (2 nœuds, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe, à vérifier (contrastNeedsReview) | 23 | 88 | 0 |
| LCP desktop | 68 ms (span.marque__nom) | 60 ms (h1#titre-carte) | 36 ms (p) |
| CLS desktop | 0 | 0,002 | 0 |
| LCP mobile (throttled) | 1048 ms (p.surtitre) | 732 ms (h1#titre-carte) | 228 ms (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 x 20) |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS desktop / mobile (défilement) | 60 / 61 | 61 / 60 | 60 / 61 |
| Mouvement réduit | non | non | non |
| Animation au repos | non | non | non |
| Hover : cibles sans changement | 0 | 2 | 2 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non (focus sorti de la page en fin de parcours) |
| Titre (balise title) | « Yummy Ramen · ramen à Namur, rue de Bruxelles » | « La carte · Yummy Ramen, Namur » | « Page introuvable · KYW » |

Parcours clavier (accueil) : « Aller au contenu », « Yummy Ramen », « La carte », « Le bol », « Infos », « Commander en ligne (nouvel onglet) » (x2), etc.

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**.

WARN :
- `/yummy-ramen/raw-skills/` : 3 tirets em/en dans le texte visible
- `/yummy-ramen/raw-skills/carte/` : 3 tirets em/en
- `/yummy-ramen/raw-skills/esprit/` : 3 tirets em/en
- `/yummy-ramen/raw-skills/infos/` : 5 tirets em/en
- site : pas de robots.txt
- site : pas de sitemap

Pages crawlées par l'audit : 4 (accueil, carte, esprit, infos). Poids de la page la plus lourde (carte) : ~393 KB (HTML 6, JS 1 gz, CSS 6 gz, polices 25, images 355).

Remarque : `planche.py` a accepté les options `--colonnes 4 --largeur 480` (planches 1920 px de large). La 404 est capturée mais l'audit ne la compte pas comme page.
