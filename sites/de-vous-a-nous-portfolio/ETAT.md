# ETAT — de-vous-a-nous · portfolio · construction phase 2/3

## Fait
- Gabarit velours copié (sans photos d'origine), package renommé, `pnpm install` OK, `pnpm build:site` OK (7 pages, dist 2,5 Mo).
- `src/data/site.ts` entièrement remplacé (dossier + donnees.json) ; helper `horairesResume` réécrit (midi, soir, fermé calculés).
- Pages : accueil, menu (Menu Dégustation + suggestions), formules, la maison, groupes, réservation, 404 ; en-tête/pied adaptés.
- 19 photos WebP via sharp, OG, favicon DN. DESIGN.md écrit. Aucun « Potes/Namur/tiret cadratin » dans src ni dist.

## Reste (phases 2 et 3)
- QA navigateur (desktop, mobile 320/360/390, reduced motion), clics réels d'en-tête, bas de page visible (leçon intégrée).
- Vérifier : cercle « DN » de l'en-tête, hero 1440, chapitre « 2005 » (chiffre à 4 chiffres, largeur du `.chiffre` sur mobile), onglets à 3 offres, alt/CLS.
- Animations avancées : aucune ajoutée, celles du gabarit sont intactes.
- RAPPORT.md (placeholders, audit) ; `scripts/q.sh` shoot/audit par l'agent captures.

## Décisions et hypothèses
- Baseline illustrative (marquée) ; citation = extrait Google via Restaurant Guru (« à confirmer ») ; distinctions Michelin/G&M marquées « à confirmer ».
- Horaires : site actuel (fermé lun, mar, sam midi, dim soir) + créneaux Guru, mention « à confirmer » sur /reservation/.
- Réservation par téléphone uniquement (url RestoBookings inconnue) ; e-mail affiché dans le pied (visible sur le site actuel).
- Photo N&B de la main : jamais attribuée à François Duvivier. Textes des 3 espaces de groupes marqués « illustratif ».
- Champs `chefs` et `ouverture` de `site.chiffres` détournés (2005, 40 personnes), noté dans site.ts.
- `gabarits/UTILISATION.md` non mis à jour (dossier protégé) : ajouter « velours : de-vous-a-nous ».

## Phase 2 (motion, interactions, états, mobile, finitions) — faite
- Motion et signature : le rideau du gabarit (loader, transition, pans de chapitre, compteurs, citation au scrub, onglets 6 s) est conservé tel quel et fonctionne (0 erreur console, `is-loaded` atteint sur 6 pages x 5 profils).
- Corrigé : débordement horizontal à 320 px (chiffre « 2005 » trop large) via `.chiffre--annee` (Chapitre.astro + base.css, `clamp(6.5rem, 30vw, 10rem)` sous 768) et `grid-template-columns: minmax(0,1fr)` sur `.chapitre__photo` mobile. Mesuré : plus aucun overflow en 320 et 390.
- Corrigé : voile des onglets « Les groupes » passé sous les photos (z-index -1 ex aequo) ; remplacé par un voile gauche->droite (mobile : vertical), texte lisible sur la photo claire.
- Ajouté : état « ouvert maintenant » (`statut()` dans motion/setup.ts, `horairesJson()` dans site.ts, `<p class="statut" data-statut hidden>` sur la clôture d'accueil et /reservation/). Heure de Bruxelles, données de `site.horaires`, tag « horaires à confirmer » ; testé avec horloge simulée (ouvert midi, ce soir, demain, jour nommé) ; sans JS : masqué. Point cuivre qui pulse, coupé en reduced motion.
- Tactile : liens de texte, `.btn--petit` et liens du pied à 44 px sous `(pointer: coarse), (max-width: 767px)`. Reste 24 px pour le lien « Réalisé par » du paquet `kyw-footer` (non touché, conforme WCAG 2.2 AA 24 px).
- Contrôles faits : clics réels sur chaque lien d'en-tête en 1440 (6 pages, aucun recouvert, navigation OK) ; menu mobile (ouverture, Escape) ; onglets au clavier (flèche droite) ; reduced motion 1440 et 390 (pas d'overflow, `is-loaded`).
- Build : `pnpm build:site` OK (7 pages). dist/de-vous-a-nous/portfolio/ à jour.

## Reste (phase 3)
- Shoot/audit complets par l'agent captures (desktop, mobile, reduced motion, clavier), `QA-*.md` ; vérifier la capture du bas de page (mention KYW + logo KYW visibles) après défilement à la molette.
- RAPPORT.md (placeholders : baseline, citation, distinctions, horaires, textes des 3 espaces de groupes ; résultat audit).
- `gabarits/UTILISATION.md` : ajouter « velours : de-vous-a-nous » (session mère).

## Pièges
- Playwright : `page.clock.install({time})` + `runFor` pour tester le statut ; `/menu/`, `/carte/` etc. n'ont pas de statut (seulement accueil et réservation).
- Gabarit velours : le voile `.onglets::before` en z-index -1 est masqué par les photos ; même défaut dans `gabarits/velours/` (non corrigé, dossier interdit) : à reporter.

## Phase 3 (QA) — faite
- Meta description accueil raccourcie (136 car.), build OK. Mesures DOM 7 pages x 2 largeurs : 0 erreur, 0 overflow. Bas de page vérifié. RAPPORT.md écrit.
- Reste : session mère (UTILISATION.md, publication). Serveur 4501 (PID 15665) appartient à l'agent captures, non tué.
