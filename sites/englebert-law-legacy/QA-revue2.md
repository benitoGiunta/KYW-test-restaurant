# QA revue 2 — englebert-law / legacy (avocat-v1)

Build : `node scripts/build-site.mjs sites/englebert-law-legacy` → exit 0, 14 pages construites, sortie `dist/englebert-law/legacy/`.
Serveur : `serve.mjs dist --port 4503`, arrêté après usage.

## Captures et planches

Captures : `/home/user/KYW-test-restaurant/.shots-englebert-law-legacy-revue2/<page>/`
(d-* desktop, m-* mobile, h-* hover, k-* clavier, r-* rendu, report.json)

| Page | Dossier | Planche |
|---|---|---|
| home (`/englebert-law/legacy/`) | `.shots-englebert-law-legacy-revue2/home/` | `.shots-englebert-law-legacy-revue2/home/planche.png` |
| englebert-law-item (`/englebert-law/legacy/le-cabinet/`) | `.shots-englebert-law-legacy-revue2/englebert-law-item/` | `.shots-englebert-law-legacy-revue2/englebert-law-item/planche.png` |
| 404 (page introuvable) | `.shots-englebert-law-legacy-revue2/404/` | `.shots-englebert-law-legacy-revue2/404/planche.png` |

Décompte : 13 captures desktop et 6 mobile par page.

**Écart de couverture** : `shoot.mjs --crawl` n'a photographié que 3 pages (home, le-cabinet, 404). `audit.mjs` a crawlé 13 pages. Les 10 autres pages (honoraires, nos-opinions, notre-doctrine, mentions-legales, vie-privee, droit-de-l-information, droits-auteurs, droit-procedure-civile, credit-photographique, etc.) n'ont pas de capture ni de rapport de shoot.

## Chiffres par page (report.json)

| Mesure | home | le-cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1) |
| CLS desktop | 0,004 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 72 (img) | 44 (h1) | 24 (p) |
| LCP mobile throttlé (ms) | 592 (img) | 532 (p) | 204 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 1 / 1 (« Aller au contenu » 1×1) | 1 / 1 (idem) | 1 / 1 (« la page d'accueil » 128×20) |
| Lien d'évitement en premier focus | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non (le focus quitte la page après 2 arrêts) |
| Arrêts clavier | 12 | 12 | 2 |
| Hover sans changement | 0 | 0 | 2 |
| Hover changeant seulement la couleur | 5 | 5 | 0 |
| FPS défilement desktop | 61 | 61 | 60 |
| Mouvement en veille | non | non | non |
| Mouvement réduit (`movingReduced`) | false | false | — |
| Texte masqué réduit | 0 | 0 | 0 |

Titres h1 : home « Jacques Englebert, un avocat engagé » ; le-cabinet « Virtuel, mais aussi réel et rationnel » ; 404 « Page introuvable ».

## Audit (audit.mjs, 13 pages crawlées)

- **FAIL : 0**
- **WARN : 33**, dont :
  - 13 × `no canonical link`
  - 13 × `missing twitter:card`
  - 4 × « phrase répétée 2 fois » (dont « Liberté d’expression et droit de l’information » sur droit-de-l-information, droits-auteurs, droit-procedure-civile)
  - 1 × `title is 73 chars (keep <= 70)`
  - 1 × `no robots.txt`, 1 × `no sitemap` (niveau site ; un sitemap-index.xml est pourtant généré dans `dist/englebert-law/legacy/`, à vérifier)
- Page la plus lourde : `/englebert-law/legacy/droit-de-l-information/`, ~260 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 46, images 206).

## Pour mémoire

Lignes FAIL de l'audit : aucune. Violation axe unique : contraste de `.kyw-footer__note` et d'un `span` sur la page 404 (4,36:1).
