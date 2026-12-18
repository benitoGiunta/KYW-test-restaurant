# QA build : brasserie-126 / legacy (phase test)

Build : `scripts/q.sh brasserie-126-legacy-build-build` exit 0 (3 pages, sortie dans `dist/brasserie-126/legacy/`).
Serveur local : port 4503, arrêté après les captures. Crawl : 1 page (`/brasserie-126/legacy/`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/brasserie-126/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-build/home/planche.png` |
| « page introuvable » (URL factice `__shoot-missing-page-*`, pas la page 404 du site) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-build/404/planche.png` |

Résumé : `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-build/summary.json`.
Pages `/privacy/` et `/404.html` du build : pas capturées (le crawl n'a trouvé qu'une page).

## Chiffres (report.json)

| Mesure | Accueil (home) | Introuvable (404) |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop | 364 ms (img) | 32 ms (p) |
| LCP mobile (throttled) | 768 ms (img) | 228 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles trop petites | desktop : 1 (« Page Facebook » 102x22) ; mobile : 0 | desktop : 1 (« la page d'accueil » 128x20) ; mobile : 1 (même cible) |
| Texte caché (reduced motion) | 0 | 0 |
| Mouvement en reduced motion | non | non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 |
| Hover | 7 cibles testées, 6 changent (5 en couleur seule), 1 sans changement (« Brasserie 126 ») | 2 cibles, aucun changement au survol |
| Clavier : ordre des arrêts | « Aller au contenu », Brasserie 126, La cuisine, La terrasse, Les soirées, Horaires, Appeler, Réserver…, Voir les horaires, Appeler le…, Ouvrir dans Google Maps, adresse courriel (12 arrêts) | « la page d'accueil », « Réalisé par », sortie du body |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non |
| Lien d'évitement en premier | flag `skipLinkFirst` = false, bien que le premier arrêt soit « Aller au contenu » | flag `skipLinkFirst` = false |
| H1 | « Viandes grillées en maison de maître » | « Page introuvable » |
| Titre | « Brasserie 126, brasserie française et méditerranéenne à Jambes, Namur » | « Page introuvable · KYW » |

## Audit (audit.mjs)

- Résumé : **0 FAIL, 11 WARN**.
- WARN (`/brasserie-126/legacy/`) : pas de lien canonique ; og:title, og:description, og:image absents ; twitter:card absent ; phrase répétée 5 fois : « 12 h 00 à 14 h 30 et 18 h 00 à 20 h 30 » ; 3 polices ttf/otf livrées (préférer woff2).
- WARN (site) : pas de robots.txt ; pas de sitemap.
- Journal : `/home/user/KYW-test-restaurant/.logs/brasserie-126-legacy-build-audit.log`.

## Journaux

`.logs/brasserie-126-legacy-build-build.log`, `-shoot.log`, `-audit.log`, `-ping.log`, `serve-legacy.log`.
