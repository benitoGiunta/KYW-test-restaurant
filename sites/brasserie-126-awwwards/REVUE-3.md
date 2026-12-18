# Revue awwwards · Brasserie 126 · passe 3
Verdict : PUBLIABLE (technique, 0 F0, 0 F1). Publication subordonnée à la décision de la session mère sur l'alerte d'activité (F2-A) : sans elle, ne pas publier.
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une maison de maître parcourue de la rue au chalet, nuit encre et or, « 126 » monumental en condensé, plaque fixe de pièce et deux battants de porte en transition ; inchangé depuis la passe 2.

Méthode : `dist/` (09:09:53) postérieur à `src/` et `public/` (`find -newer` vide) ; captures et planches de QA-revue3 (09:12 à 09:17) postérieures au dist, donc réutilisées (planches accueil, carte, 404 lues). La « 404 » de la planche QA est la réponse brute de `serve.mjs` (« Page introuvable », police système, lien « la page d'accueil » de 128 x 20 px) : le `color-contrast` et la cible trop petite de QA-revue3 viennent de cette page, pas du site (faux positif, leçon commune du 15). La vraie `404.html` a été mesurée et capturée à part. Serveur propre port 4937 (PID 8321, arrêté par `kill`). Trois scripts maison via `scripts/q.sh` : (1) axe-core complet (`node_modules`), console, requêtes >= 400, débordement, h1, lang, robots, méta, mention, logo, nom du lien-logo, cibles < 24 px, 5 pages (dont `404.html` réelle) x 1440 et 390 px, après défilement par 300 px et repos ; (2) contraste nœud par nœud (canvas 1x1, opacité cumulée, 8 positions de défilement, 1,7 s de repos) + LCP/CLS mobile sous CDP CPU x4 et 1,6 Mbit/s, 2 passes ; (3) CLS avec `sources`. Plus : extraction du texte de dist confrontée à `donnees.json` et `dossier.md`, `reduced-motion`, capture de la vraie 404 à 1440 et 390 px, 8 URL en 200.

## Vérification des corrections annoncées (REVISION-2)
| id | verdict | preuve |
|---|---|---|
| F0 | sans objet | aucun F0 en passe 2 ; aucun n'apparaît en passe 3 |
| F1-A | **confirmé** | `Header.astro:13-14` : le lien `.tete__marque` n'a plus d'`aria-label` (`aria` = null sur les 10 vues) ; le `.tete__nom` garde « , accueil » en `sr-only`. axe complet : **0 violation** sur 5 pages à 1440 px et 5 pages à 390 px (`label-content-name-mismatch` et `link-name` absents) ; `grep 'aria-label="Brasserie 126, accueil"'` dans dist : 0 |
| F2-A (code) | confirmé | `site.ts:3-4` : le commentaire d'en-tête dit maintenant que seule la réserve « illustratif, activité à confirmer » figure dans le hero ; exact (présente sur l'accueil, absente des autres pages). L'arbitrage lui-même reste non décidé (voir F2-A ci-dessous) |

Aucune régression : build annoncé exit 0 (QA), 5 pages, DESIGN.md inchangé.

## Contrôles (tous verts sauf mention)
- Console 0 erreur, 0 requête >= 400 ou échouée (10 vues) ; 0 débordement (`scrollWidth` = `clientWidth` à 1440 et 390 px, 5 pages) ; 1 `h1` par page ; `lang="fr"` ; `noindex, nofollow` (conforme au prompt § 3.3) ; title, description et `og:image` présents partout ; JSON-LD `Restaurant` avec adresse, téléphone et horaires sur chaque page ; un seul `<footer>` (pas de `landmark-no-duplicate-contentinfo`).
- Mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW (`kyw-signature`) sur les 5 pages.
- Contraste : 0 nœud sous le seuil (4,5 : 1, ou 3 : 1 en grand texte) sur 5 pages x 2 largeurs, mesuré nœud par nœud ; les 9 à 63 « à vérifier » d'axe (fond en lueur) sont tous levés.
- Cibles tactiles : 0 sous 24 px sur les 10 vues (vraie 404 comprise). `reduced-motion` : 0 texte à l'opacité < 0,2 sur l'accueil mobile. 8 URL internes en 200 (pages, `404.html`, `og.png`, sitemap, favicon) ; liens externes = ceux du dossier (Facebook `126lugardelgeo`, Maps `LW7Sm94oRTCmVHrY7`, `tel:+32478607505`, `mailto:brasserie0126@gmail.com`).
- Texte : horaires, adresse, téléphone, e-mail, spécialités, chalet (STUDIO126 vendredi et samedi, KARAOKE126 une à deux fois par mois), cuisine non-stop 14 h 30 à 18 h hors grillades et fritures conformes à `donnees.json` ; chalet et non-stop marqués « à confirmer » ; carte entièrement « exemple » avec bandeau « Carte illustrative » ; aucun avis, chiffre, récompense ni e-mail inventés ; réservation « par téléphone » alignée sur le dossier ; 0 tiret cadratin, 0 apostrophe droite, vouvoiement tenu.
- Performance mobile (CPU x4, 1,6 Mbit/s, 150 ms, 2 passes concordantes) : LCP accueil 2 272 / 2 276 ms, carte 2 088 / 2 080 ms ; CLS accueil 0,01 ; **CLS carte 0,079 (voir F2-B)**.

Scores /10
- Design 7 : identité nette et tenue (encre, or, condensé géant, plaque de pièce), vraie 404 dessinée (« 404 », « Cette porte ne s'ouvre pas. ») ; reste très typographique, une seule photo 851 x 315.
- Usabilité 8 : réservation par téléphone claire, menu mobile, lien-logo nommé sans conflit, 0 cible trop petite, clavier sans piège (QA).
- Créativité 7 : parcours de la rue au chalet et battants de porte ; exécution sage, sans effet de survol marquant (QA : 7 cibles de survol).
- Contenu 8 : 0 invention non marquée, tout ce qui n'est pas prouvé est marqué ; reste quelques finitions de ponctuation.
- Technique 7 : 0 violation axe, 0 erreur ; un CLS mobile de 0,079 sous bridage (bascule de police) et LCP mobile accueil à 2,27 s.

## Findings

### F2 (mineur)
- **F2-A · Arbitrage de l'alerte d'activité toujours non rendu (décision de la session mère).** Dossier : faillite de la SRL GODELFRAY ouverte le 06/03/2026, « à confirmer avant tout développement » ; `restaurants.json` : « si aucune [activité] n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ». Aucune source de fermeture ni de reprise n'a été trouvée, le site client est en ligne avec horaires et contact. Le site publie horaires, téléphone, e-mail, JSON-LD et un statut d'ouverture calculé (« Fermé pour l'instant. On ouvre à 12 h ») ; la seule réserve est la note « · illustratif, activité à confirmer » du hero (accueil uniquement). Ce n'est pas un défaut de code : publier ou non est à décider et à consigner (par exemple dans `RAPPORT.md` ou le message de publication). Sans décision explicite, ne pas publier.
- **F2-B · CLS mobile de la carte : 0,079 sous CPU x4 + 4G lente (seuil 0,05), 0 sans bridage (QA : 0).** `layout-shift` unique à 1 204 ms, source `section.sec.sec--serre` (premier bloc de la carte), qui passe de y 487 / h 357 à y 369 / h 475 : bascule de la police au-dessus (h1 « La carte » et chapo). Cause : `tokens.css:4-13` déclare Big Shoulders et Schibsted Grotesk en `font-display: swap` avec `preload`, sans police de repli ajustée (`size-adjust`, `ascent-override`). Mesure identique en deux passes ; l'accueil est à 0,01. Correction attendue : `@font-face` de repli (Arial ou Helvetica avec `size-adjust` et `ascent-override`/`descent-override` calés sur Big Shoulders) placé après la famille dans `--font-display`, ou `font-display: optional` pour la police de titre ; remesurer la carte à 390 px sous bridage (cible < 0,05).

### F3 (finitions, non bloquantes)
- **F3-1** Espace simple avant « : » : 4 occurrences sur l'accueil, 3 sur la carte, 3 sur l'histoire, 5 sur la réservation (dont « Photo : Brasserie 126 », « Revenez à l'entrée : la salle… ») ; 0 insécable dans le texte rendu. Non corrigé depuis la passe 2. Correction : U+00A0.
- **F3-2** Repère « La maison » au-dessus du h1 « La maison » (`histoire.astro:9-10`) : répétition mot pour mot ; mettre « Del et Geo » ou « Notre histoire » en repère, ou le retirer.
- **F3-3** Mobile 390 px : la note du statut passe en seconde colonne et commence par un « · » orphelin (« · illustratif, activité à confirmer », capture `homem`, hero) ; retirer le point médian en mobile.
- **F3-4** LCP mobile accueil 2,27 s (marge 0,23 s sous 2,5 s) et photo unique 851 x 315 affichée à 560 px au plus : correct, à surveiller si un élément s'ajoute au hero.
- **F3-5** `404.html` : l'URL canonique/sitemap pointe vers `/brasserie-126/awwwards/404/` alors que le fichier servi est `404.html` (URL inexistante) ; et « Del » / « Geo » portent « Co-exploitante / Co-exploitant » sans « à confirmer » alors que `donnees.json` précise que le rapprochement avec les administrateurs BCE reste à confirmer (`histoire.astro`, section « Aux commandes »).

## Ce qui est bien (à ne pas casser)
1. Honnêteté du contenu : carte entièrement marquée « exemple », réservation par téléphone d'abord, chalet et non-stop « à confirmer », rien d'inventé.
2. Accessibilité propre : 0 violation axe à 1440 et 390 px sur 5 pages (404 comprise), contraste mesuré partout, lien-logo correctement nommé, `reduced-motion` sans texte caché.
3. Identité tenue de la 404 à la réservation : « 126 » or sur encre, plaque de pièce, mobile pensé (hero qui tient, CTA au-dessus de la flottaison).
