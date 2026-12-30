# ETAT — coulisses-de-namur · raw-skills · phases 1 et 2 sur 3 (30/12/2026)

## Fait
- Direction « L'ardoise des Coulisses » (objet : `photos/lescoulisses-08.jpg`, ardoise bleu-noir dans un cadre de bois rouge-brun, nom écrit à la craie) : `DIRECTION.md` (audit observations / hypothèses, 3 directions, grille de choix).
- `DESIGN.md` (front matter design.md, palette du lieu avec fichiers, 2 voix Playwrite BE WAL + Figtree, 5 composants R1, table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » : O2, O6, O7, O12 retenus, autres écartés).
- `PLAN-SECTIONS.md` : motifs par page, formes exclusives (scène ardoise / index + familles repliables / affichettes / plan stylisé).
- Pages : accueil, carte, coulisses (esprit et histoire), infos, 404 de marque. Données lues dans `src/lib/donnees.ts` depuis `donnees.json` (prix, horaires en phrase R15, formules, avis, valeurs).
- Composants : `Fleche.astro` (seule source des flèches SVG, R21), `Trait.astro` (trait de craie), `Chevalet.astro` (appel de fin de page), classes `.ardoise`, `.affichette`, `.acte`.
- Polices auto-hébergées : playwrite.woff2 (sous-ensemble latin/français via `text=`, 32,9 Ko) + figtree.woff2 (20,2 Ko) = 51,9 Ko, préchargées.
- og.jpg 1200×630 composé (PIL), favicon.svg, favicon-32.png, apple-touch-icon.png, JSON-LD Restaurant, canonical.
- Build OK (`scripts/q.sh crs-build node scripts/build-site.mjs sites/coulisses-de-namur-raw-skills`), `verifier-livraison.mjs` : OK R19 (dont 0 glyphe R21, mention KYW unique, aucune mention de méthode).
- Contrôles rapides : carte 98 prix rendus pour 95 prix connus (R12), 4 plats + 5 formules avec prix sur l'accueil (R13), numéro en grand une seule fois (infos, R16), 12 familles de boissons repliées.

## Fait en phase 2 (30/12/2026)
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06, dans `~/.claude/skills/emil/`) : courbes `--ease-out` (0.23, 1, 0.32, 1) et `--ease-in-out` (0.77, 0, 0.175, 1), transform/opacity (clip-path en exception), décalages 30 à 80 ms, `:active` scale .97 en 160 ms, survols ≤ 300 ms.
- Script de tête (Base.astro, inline) : `html.motion` posé seulement si reduced-motion = no-preference ; un seul IntersectionObserver (classe `.vu`, une fois). Sans JS ou en reduced motion, tout est peint et immobile ; aucun contenu n'est caché avant révélation (seuls les ornements le sont : traits, pieds du chevalet).
- R10 : (1) entrée : le h1 s'écrit à la craie (clip-path 1 s), le trait se trace, chapeau et actions se posent, la photo du héros se rapproche (scale 1,06 → 1, sans opacité pour ne pas retarder le LCP) ; (2) révélation au défilement : chaque trait de craie se trace (`pathLength="1"`), les pieds du chevalet se déplient, les affichettes se punaisent de biais ; (3) signature « l'éponge et la craie » : au survol d'une famille de boissons l'éponge passe (balayage de fond), à l'ouverture la liste s'écrit ligne à ligne (35 ms, plafond 14) ; sur l'accueil, le plat survolé se souligne et son prix avance ; (4) transition de page native (`@view-transition`, sous no-preference) : h1 partagé `view-transition-name: titre` 560 ms, ancien effacé en 200 ms avant que le nouveau entre à 260 ms (aucune superposition, capture vérifiée), en-tête fixe (`entete`). Arrivée par VT : `html.arrivee-vt` (événement `pagereveal`) coupe la seconde entrée.
- Survols : 96 liens mesurés sur les 5 pages (en-tête, main, pied restaurant), 0 à moins de 2 propriétés (flèches qui avancent, bouton fond + rayon + translation, nav bordure + couleur + translation, logo rotation + translation, téléphone sans letter-spacing). Pied KYW intact.
- R16 : bouton d'en-tête au contour sur accueil, infos et 404 (le bouton plein est dans l'ouverture), plein sur carte et coulisses (seul appel du premier écran). Pas de CTA collant (restaurant à table, réservation).
- R17 à 390×844 : accueil h1 bas 529, CTA bas 816, image 132-380 ; pages intérieures : h1 ≤ 377 px, bouton d'en-tête dans le premier écran.
- Corrections : débordement de la carte à 390 (index collant à marges négatives, 413 px) → `overflow-x: clip` sur `.carte-corps` ; le téléphone géant survolé recouvrait les liens de contact (pile) → `.contact__liens` en z-index 1 ; descendantes cursives du h2 des boissons sur la première famille → marge.
- Reduced motion : 0 animation, h1 sans clip-path ; 390 → 800 → 390 : scrollWidth = 390 sur les 5 pages ; 0 erreur console.
- Build OK, `verifier-livraison.mjs` OK R19.

## Reste (phase 3)
- Captures 1440/390 de chaque page par l'agent captures ; contrôle C complet, `CONTROLE.md`, relecture R20.
- Les traits de craie hors tête de page ne sont tracés qu'au défilement : une capture pleine page sans défilement les montre vides (ornement seulement, pas de contenu caché).
- Toujours pas fait : lint `npx @google/design.md lint DESIGN.md` (socle D, phase 1).

## Reste noté en phase 1 (pour mémoire)
- Phase 2 : mouvement R10 (entrée, trait de craie qui se trace au défilement, interaction signature « effacer l'ardoise » au survol des familles, transition de page à élément partagé sur le h1), skills Emil Kowalski ; tout coupé en reduced-motion.
- Phase 3 : captures 1440/390, contrôle C (R3 vides du premier écran, R4 h1 ≥ 88 px — la cursive est à clamp(3rem, 7.2vw, 6.75rem) soit ~104 px à 1440, vérifier ; R17 héros mobile : photo 4:3 + texte remonté de 5rem, vérifier titre et CTA dans 844 px ; R22 débordements, index de carte collant sous l'en-tête mobile `top: 6.4rem` à mesurer), `CONTROLE.md`, relecture R20.
- Non fait en phase 1 : téléchargement du socle D (Refero, design.md lint/export, web-typography, Modern Web Guidance) — contraintes de budget de réponses ; DESIGN.md suit le format design.md mais n'a pas été linté (`npx @google/design.md lint DESIGN.md` à lancer par q.sh).

## Décisions et hypothèses
- Photos = ancien local de Namur : héros de l'accueil sans légende de lieu ; les petites photos vont sur la page coulisses, légendées « rue de la Tour » (première adresse selon `histoire`). Écartées (< 300 px) : 36, lescoulisses-02/03/04/09.
- Non affichés (R14) : « depuis 2010 » et White Star (marqués à confirmer), notes Google/Tripadvisor (inconnues), menus de Noël (édition 2025 passée), jours fériés, parking et terrasse (hors donnees.json). Affiché : Resto.be 9,1/10 sur 407 avis (page lue le 30/12/2026 selon le dossier) et le certificat Tripadvisor 2018 « à Namur ».
- Avis : l'avis négatif (lenteur) n'est pas cité ; les trois autres sont attribués par prénom.
- Vins sans prix publiés : « Prix des vins affichés sur place » une seule fois (R11).
- Droit de bouchon développé une seule fois (appel de fin de la carte), retiré des valeurs de la page coulisses (R15).
- `verifier-livraison.mjs` repris de bayti et adapté (pages, og.jpg à la racine et favicon-32.png exclus du contrôle AVIF/WebP).
- `pnpm-lock.yaml` non commité.

## Fait en phase 3 (30/12/2026) — terminé
QA et corrections : voir RAPPORT.md et CONTROLE.md (remplacent « Reste (phase 3) »). Build et verifier-livraison OK.
Piège : Playwrite BE WAL demande un interligne d'au moins 1,5 (boucles des f et l).
