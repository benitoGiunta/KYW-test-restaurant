# ETAT · bienvenue-chez-vous · raw-skills · phases 1 et 2 (30/12/2026)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels (enseigne 17, carte de table 09, assiettes 03/22 éliminée), choix écrit : **l'enseigne en potence** (17-enseigne.jpg).
- DESIGN.md : principes, palette du lieu (crème, rouge enseigne #b83024, nuit, fer), 2 voix (Instrument Serif italique / Figtree), 5 composants de l'objet (Cartouche, Potence, Chaînettes, Volute, Carte d'invitation), table photo → emplacement, R1–R20 en Do's and Don'ts, « Outils raw-skills » (O2, O3, O7, O8 sans statut, O10 retenus). Lint `@google/design.md` : 0 erreur, 2 avertissements (fontStyle non reconnu, pas de couleur `primary`).
- PLAN-SECTIONS.md : sections par page, formes exclusives (scène enseigne pendue, plaques de prix, frise 2002/2016/2020, tableau horaire).
- Contenu : `src/data.ts` lit directement donnees.json et retire les annotations de méthode (« à confirmer », sources).
- Pages : accueil, carte, maison, infos, 404 ; Base.astro (og complet, canonical, JSON-LD Restaurant, favicons, polices préchargées, pied du restaurant + KywFooter).
- Logo réel extrait de la photo de l'enseigne (seuillage) → `public/logo-bienvenue.webp`, recoloré par masque CSS. og.png 1200×630 composé (logo + photo 19).
- Polices woff2 auto-hébergées : 41,3 Ko. Build OK, `verifier-livraison.mjs` : R19 complet.

## Phase 2 (30/12/2026) : fait
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06, dossier temporaire hors dépôt) ; emil-design-eng, choreograph appliqués : courbes `--ease-out` (0.23,1,0.32,1) et `--ease-in-out` (0.77,0,0.175,1), propriétés transform/rotate/opacity seulement, une entrée par conteneur, retards décroissants (130·√i ms), aucune boucle.
- **Séquence d'entrée** (accueil, CSS pur, visible sans JS) : la barre de la potence se tend (`scaleX`, 0,7 s), la volute glisse, puis l'enseigne descend au bout de ses chaînettes et se balance (pendule amorti, 7°), la photo suit (2°). 404 : la plaque se balance à l'arrivée.
- **Révélation au défilement liée à l'objet** : plaques de formules (accueil, carte), frise (maison), enseigne d'accès (infos) descendent de 1,2 rem au bout de leurs chaînettes (`@property --descente` raccourcit les chaînes en même temps) puis se balancent (3°). `IntersectionObserver` une fois ; ce qui est dans le premier écran ne bouge pas. Contenu jamais masqué (ni opacité ni clip).
- **Interaction signature** : au passage du pointeur (ou au toucher), toute plaque pendue se balance dans le sens du geste (`--sens` selon le côté d'entrée) ; pas de relance pendant un balancement ; classe `pose` en fin de course (sinon l'animation d'entrée rejoue).
- **Transition de page à élément partagé** : `@view-transition { navigation: auto }` ; `view-transition-name: titre` sur le h1 de chaque page (cartouche des pages intérieures), en-tête nommé (reste fixe) ; groupe titre 560 ms ; ancienne vue sortie en 200–220 ms puis nouvelle entrée après 180–220 ms (aucune superposition de deux textes).
- **Survols** : ≥ 2 propriétés sur les 90 liens des 5 pages (mesure getComputedStyle : 0 écart) ; logo d'en-tête : rotation + fond fer ; nav : bordure + couleur + translation ; `.lien` : épaisseur + décalage + translation. Pied KYW intact.
- **R16** : CTA d'en-tête en contour sur l'accueil tant que le CTA du héros est visible, plein ensuite (IO) ; 404 : « Revenir à l'accueil » en contour → 1 CTA plein par premier écran sur les 5 pages × 2 largeurs. Numéro géant : infos seulement.
- **R17 / R3** : accueil 1440×900 recomposé (colonnes 6/6, h1 99 px, « à Namur » insécable) : h1 en 3 lignes sans chevaucher la photo, CTA à 811–868 px (il était sous le pli à 1045 px, h1 en 4 lignes coupé au pli). 390×844 : logo, photo, h1 (bas 507) et CTA (bas 679) dans le premier écran ; scrollWidth = 390 partout (404 corrigée : 391).
- **Reduced motion** : pas de classe `motion`, aucune animation ni transition, pas de view transition (`@view-transition` dans `no-preference`).
- **Poids** : `width` = plus grande variante sur chaque `<Picture>` (le repli était généré à la taille d'origine) : dist 12 → 4,8 Mo.
- Build OK, `verifier-livraison.mjs` : R19 complet (polices 41,3 Ko). Aucune erreur console.

## Reste (phase 3)
- Captures complètes (agent captures), CONTROLE.md (R1–R20 avec preuves), relecture R20 composant par composant à 1440 et 390.
- À regarder : vide à droite sous la photo du héros 1440 (730→900 px) ; coins de `.cartouche::after` ; façade 07 1600 px encore 385 Ko en WebP (AVIF servi en priorité).
- Capture image par image de la transition de page (R10) : non faite ici (fondus séquencés par construction).

## Reste noté en phase 1 (traité en phase 2 sauf CONTROLE.md et QA)
- Mouvement R10 : entrée « l'enseigne se balance » (rotation autour des chaînettes), révélation des chaînettes au défilement, `view-transition-name` sur la cartouche du h1, survols à 2 propriétés à vérifier sur tous les liens.
- QA navigateur : R3 (vides du premier écran 1440×900), R4 (h1 accueil ≥ 88 px : clamp 9,6vw → ~138 px), R17 (premier écran 390×844 : logo, photo, CTA), R18, R11 hauteur mobile, contraste des plaques crème sur rouge, débordement du h1 accueil (`width: 132%` volontaire sur la photo, à contrôler).
- `.cartouche::after` (filet intérieur via `mask: inherit`) : vérifier le rendu des coins.
- Poids : façade 07 en 1600 px = 695 Ko en WebP : limiter `widths` ou qualité.
- CONTROLE.md (tableau R1–R20) et relecture R20.

## Décisions et hypothèses
- Skills du harnais non copiées dans `~/.claude/skills` et socle D (Refero, design.md, web-typography, Emil) non téléchargé : action refusée par le mode auto ; SKILL.md du harnais lus et appliqués directement. Le lint design.md a tourné par npx.
- E-mail non affiché (domaine incertain). Horaires affichés sans pastille ni statut (sources tierces). Mercredi : « Prix communiqué à la réservation ». Box Bienvenue chez vous : 109 € (champ prix).
- Seconde citation (paraphrase) non affichée ; une seule grande citation sur l'accueil.
- Numéro en très grand uniquement sur infos (R16). Photo 04 ajoutée sur la carte pour éviter de répéter 03 (héros de la page).
