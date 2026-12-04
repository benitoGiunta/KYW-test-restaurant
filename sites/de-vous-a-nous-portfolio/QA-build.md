# QA build — de-vous-a-nous / portfolio (phase test)

## Build
- `scripts/build-site.mjs sites/de-vous-a-nous-portfolio` : exit 0, 7 pages, sortie `dist/de-vous-a-nous/portfolio/`.

## Captures (INCOMPLÈTES)
- Dossier : `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-build/home/` (seule page capturée).
- Planche : `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-build/home/planche.png` (19 images).
- `shoot.mjs --crawl --nav` bloqué : dernière capture `k-04-focus.png` à 10:53:34, processus PID 15736 toujours vivant, aucun `report.json` produit. Arrêt demandé, refusé par le contrôle d'autorisation : processus laissé en cours.
- Pages `carte`, `histoire`, `menu`, `privatisation`, `reservation` : non capturées par cette passe.
- Pas de `report.json` : extraction des chiffres console, axe, CLS, LCP, débordement et clavier impossible pour cette passe.

## Audit (`audit.mjs`, exit 0)
- 6 pages crawlées ; `0 FAIL, 8 WARN`.
- WARN :
  - `/de-vous-a-nous/portfolio/` : meta description de 172 caractères (cible 50-160).
  - `/de-vous-a-nous/portfolio/` : phrase répétée 2x « mercredi, jeudi, vendredi et dimanche, 12:00 à 14:00 ».
  - `/de-vous-a-nous/portfolio/` : phrase répétée 2x « mercredi, jeudi, vendredi et samedi, 19:00 à 21:00 ».
  - `/de-vous-a-nous/portfolio/` : phrase répétée 2x « lundi, mardi, samedi midi et dimanche soir ».
  - `/de-vous-a-nous/portfolio/carte/` : phrase répétée 2x « Filet de biche +4 €, fromages à la place du dessert +12 € ».
  - `/de-vous-a-nous/portfolio/reservation/` : phrase répétée 3x « 12:00 à 14:00, 19:00 à 21:00 ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Poids de la page la plus lourde (`/de-vous-a-nous/portfolio/`) : ~1269 KB ; images 1141 KB, polices 109 KB.

## Serveur
- `serve.mjs dist --port 4501` toujours actif (PID 15665), journal `.logs/serve-portfolio.log`.
