# QA revue 1 : wallaw, variante legacy (avocat-v2)

Build : `scripts/q.sh wallaw-legacy-revue1-build` exit 0, `dist/wallaw/legacy/`, 9 pages (dont 404).
Serveur local : port 5797, arrêté après capture.
Captures : `.shots-wallaw-legacy-revue1/`. Le crawl n'a capturé que 3 dossiers (voir « Pages non capturées »).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/wallaw/legacy/` | `.shots-wallaw-legacy-revue1/home/` | `.shots-wallaw-legacy-revue1/home/planche.png` |
| Équipe `/wallaw/legacy/equipe/` | `.shots-wallaw-legacy-revue1/wallaw-item/` | `.shots-wallaw-legacy-revue1/wallaw-item/planche.png` |
| 404 du site `/wallaw/legacy/404.html` | `.shots-wallaw-legacy-revue1/404-site/` | `.shots-wallaw-legacy-revue1/404-site/planche.png` |

La 404 de la racine `dist/` (`.shots-wallaw-legacy-revue1/404/`, URL `__shoot-missing-page`) n'est pas celle du site : ignorée.

## Chiffres (report.json)

| Mesure | Accueil | Équipe | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious / contrastNeedsReview) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 72 (img) | 104 (img) | 44 (p.pied__mot) |
| LCP mobile (ms, élément) | 1116 (img) | 1192 (img) | 872 (p.pied__mot) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors gabarit (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier invisible | aucun | aucun | aucun |

## Audit (`scripts/q.sh wallaw-legacy-revue1-audit`)

- FAIL : 0
- WARN : 4
  - `/wallaw/legacy/equipe/` : phrase répétée 2 fois : « Inscrite au barreau de Namur depuis le 1er octobre 2022. »
  - `/wallaw/legacy/mentions-legales/` : phrase répétée 2 fois : « WALLAW est une marque déposée et protégée. »
  - site : pas de robots.txt
  - site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`)
- Audit : 8 pages explorées, poids le plus lourd `/wallaw/legacy/` ~266 KB.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw legacy`, exit 0)

Aucune ligne ALERTE, « à juger » ou « montant sur ». Sortie complète (8 lignes) :

```
== wallaw/legacy : 8 pages
lien 200 https://avocats.be/
lien 200 https://avocats.be/aide-juridique
lien 200 https://avocats.be/deontologie
code de déontologie lié sur 1 page(s)
polices tierces : 0
404 du site : dist/wallaw/legacy/404.html
§9 : class="liste"> Diplôme d’études spécialisées en droit international et européen
```

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Pages du build absentes des captures : `/contact/`, `/honoraires/`, `/liens/`, `/mentions-legales/`, `/plan/`.
L'audit en a crawlé 8 ; seules l'accueil et l'équipe sont dans `.shots-wallaw-legacy-revue1/`.

## Points relevés (faits)

- Aucune erreur console, aucune requête en échec, aucune violation axe sur les 3 captures.
- Le LCP mobile de l'accueil et de l'équipe (~1,1 s à 1,2 s) est le seul chiffre au-dessus de 1 s.
- Les 2 WARN de répétition de phrase portent sur l'équipe et les mentions légales (non capturées pour ces dernières).
- Absence de robots.txt et de sitemap signalée par l'audit ; le sitemap-index.xml existe pourtant dans `dist/`.
