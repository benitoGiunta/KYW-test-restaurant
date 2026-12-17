# ETAT pizzeria-treviglio · legacy · phase 1/3 (17/12/2026)

## Fait
- Audit (`AUDIT.md`, sloplint `--before` : 226 FAIL, 46 REFLEX), approche conservée, deal/draw/scaffold/stamp (Vellum, oxblood reversed, draw 81b1bd), 2 comps (`comp.md`, c1 retenue), `DESIGN.md` (Picks, Approche, Tokens, Composants, Sur-utilisation).
- Contenu : `src/data/site.ts` + `carte.json` (68 plats, prix, horaires, deux téléphones, réseaux, 3 avis du site mot pour mot). Aucun contenu inventé.
- 5 pages statiques : `/` (hero index de la carte, pâte et four, 6 plats, avis, Venez nous voir), `/menu/` (6 chapitres, 68 plats), `/about/` (Letter, texte du site), `/contact/` (formulaire `data-endpoint=""`, coordonnées, logo), `/404.html`. Barre de réservation collante, pied mast + `KywFooter`.
- Build OK (`dist/pizzeria-treviglio/legacy/`), noindex, mention Maquette KYW et pied KYW vérifiés sur les 5 pages. Sloplint `--render` sur 4 URL : 0 FAIL, 0 REFLEX, 14 waivés (8, 59, 77, 44c, 79) au format trois champs, 4 NOTE.
- Entrée ajoutée au journal `.hallmark/log.json` (20 sur 20).

## Reste (phases 2 et 3)
- Phase 2 : nav mobile (liens qui wrappent à 375 px, pas de menu), états du formulaire et validation, jour courant dans les horaires, un reveal au plus, les trois questions de reproduction (`comp.md`), revue du hero, QA navigateur (captures 375, 1280, 1920, contraste de l'or sur lie-de-vin, filtre sépia des photos).
- Phase 3 : sweep, RAPPORT.md, ligne Sweep du Picks.
- Pas encore faits : `pnpm index`, QA du `RAPPORT.md`, publication (non demandée en phase 1).

## Décisions et hypothèses
- Thème Vellum en colourway oxblood (lie-de-vin en fond, jamais en pigment) : rappel du rouge du client sans copier son rouge vif ; pigment or. Hero tiré au sort « Index » gardé et justifié (la carte ouvre le site) ; barre de nav « search-led » du tirage échangée contre un masthead (4 pages).
- Photos : 8 vignettes de 300 px agrandies à 720 px (WebP) et jamais affichées au-delà de 440 px, en tirages ; aucune photo libre ajoutée (`theme.mjs photos` non utilisé : pas de clé et rien de plus fidèle que celles du client).
- Avis : repris mot pour mot du site (apostrophes typographiques seulement), attribués « site actuel, auteur et plateforme non indiqués (à vérifier) », à confirmer.
- Liens : confidentialité et mentions légales pointent vers le site d'origine (textes juridiques non reproduits). Lien Itinéraire = lien Google Maps du site actuel, dont les coordonnées (50.45969, 4.84142) diffèrent du GPS du dossier (50.4605, 4.7977) : à vérifier avant publication. Waze non repris (URL absente du HTML sauvegardé).
- Retirés (dits au DESIGN) : bandeau cookies, vidéo « Signature Treviglio » (fichier absent), carte Leaflet, avertissement sans JavaScript, pastilles d'ingrédients, galerie de 8 images (5 tirages).
- Placeholders : `data-placeholder="true"` sur la ligne « Envoi non branché sur la maquette » ; aucun autre fait fictif, aucun `.fill`.
- Écart de procédure : les comps c1 et c2 ont été capturées l'une sur l'autre (un seul PNG `screen-home-desktop.png`, celui de c2) ; les fichiers HTML restent la référence.
