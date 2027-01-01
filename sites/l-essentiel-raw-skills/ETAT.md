# ETAT · l-essentiel-raw-skills · fin de phase 1 (01/01/2027)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels, choix motivé : **la signature en laiton sur le panneau noir de l'enseigne** (`photos/01-facade-enseigne.jpg`), brique de la tannerie en matière.
- DESIGN.md : principes, palette mesurée sur les photos, deux voix (Cormorant Garamond 500 / Jost 400–600, 48,7 Ko woff2), 5 composants (Panneau, Paraphe, Brique, Signature, Fleche), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O5, O7, O8, O11 retenus). `npx @google/design.md lint` : 0 erreur, 1 avertissement (pas de couleur nommée `primary`).
- PLAN-SECTIONS.md : 5 pages, motifs par section.
- Pages statiques : accueil, carte, maison (histoire, espaces, chambres d'hôtes), infos (horaires en grille, fermetures, plan SVG, numéro en grand une seule fois), 404. Données dans `src/data/site.ts`, tirées de donnees.json.
- R14 : l'état d'ouverture est calculé à la date de build (`etat()` dans site.ts). Au build du 01/01/2027 : « Fermeture annuelle jusqu'au 5 janvier 2027. Réouverture le mercredi 6 janvier. » Le jour courant n'est surligné que hors fermeture.
- Logo réel recoloré en laiton (`src/assets/logo-or.png`), OG 1200×630 par page (PIL), favicon svg/ico, apple-touch-icon.
- Build OK (`scripts/q.sh l-essentiel-raw-skills-build node scripts/build-site.mjs sites/l-essentiel-raw-skills`), `verifier-livraison.mjs` : OK R19 (og, canonical, JSON-LD, 404, polices ≤ 60 Ko, images AVIF/WebP, glyphes R21, mention unique).

## Reste (phases 2 et 3)
- R10 mouvement : entrée (tracé du paraphe), révélation du panneau au défilement, interaction signature, view transition sur le h1 ; survols à 2 propriétés déjà posés sur les liens, à vérifier.
- QA navigateur (section C de regles.md) : R3 premier écran 1440×900, R4 taille h1, R5 naturalWidth, R17 héros mobile 390×844, R18, R22 largeurs 390/768/1280, contrastes ; CONTROLE.md à écrire (tableau R1–R22).
- Vérifier en capture : paraphe `.souligne` (position sous le mot, débordement à 390), h1 maison avec `margin-left` négatif qui croise le joint (peut passer sur la photo à certaines largeurs), tableau d'horaires à 390 (défilement horizontal dans `.horaires-wrap`), sommaire collant de la carte sous l'en-tête mobile (hauteur d'en-tête sur deux rangs).
- Socle D non installé (Refero, web-typography, Emil Kowalski, Modern Web Guidance) et skills du harnais non copiées dans `~/.claude/skills/` : faute de budget de réponses, elles ont été appliquées de mémoire ; à faire en phase 2 si utile.
- OG : police Liberation Serif (pas Cormorant) ; recomposer par capture Playwright en phase 3 si besoin.

## Décisions et hypothèses
- 5 pages ; les chambres d'hôtes vont dans « La maison » (pas de page propre : contenu court).
- Photos de plats (2018) jamais nommées comme plats de la carte d'hiver : alt neutres. Photos 14, 15, 17, 19, 20 écartées.
- Menu Plaisir : composition non affichée (donnée mal formée dans donnees.json) ; seuls « 4 services » et les accords.
- Note Google 4,8 non affichée (nombre d'avis discordant) ; distinctions : Michelin 2026 et Gault&Millau 16,5/20 (2024).
- Mention « Maquette KYW… » : écrite par `@kyw/footer` seul (prop `note` par défaut).
- Aucun commit de `pnpm-lock.yaml` ; `agents/` non modifié ; leçon proposée dans `data/usage/raw-skills-3/lecons-proposees/l-essentiel.md`.
