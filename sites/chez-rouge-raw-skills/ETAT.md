# ETAT · Chez Rouge raw-skills · fin de phase 1 (30/12/2026)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels (feuille de menu 16, store 07, assiette à double filet 12-13), choix motivé : **la feuille de menu posée sur la table rouge**.
- DESIGN.md : front matter de jetons, principes, palette du lieu (fichiers sources), deux voix (Lilita One / IBM Plex Mono, 39,9 Ko en woff2 auto-hébergé), 5 composants (feuille, table, double filet, assiette, trait), table photo → emplacement, R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O2, O5, O7, O8, O10 retenus ; les autres écartés avec raison).
- PLAN-SECTIONS.md : sections par page, motifs, fonds, R11 / R13 / R15 / R16.
- Contenu : `src/data/site.ts` lit directement `data/restaurants/chez-rouge/donnees.json` (carte normalisée : garnitures, pièces, prix fr-BE ; horaires en grille ; presse).
- Pages statiques : accueil, carte, maison, infos, 404 ; en-tête sticky au logo réel détouré (PIL), pied du restaurant en `<section>` + `KywFooter`.
- Livraison : og.png 1200×630 composé (logo blanc + façade), favicon.svg / 32 / apple-touch-icon, canonical, JSON-LD Restaurant, noindex, polices préchargées. Photos converties en WebP dans `src/assets/photos/` (sinon Astro recopie les JPG originaux dans `_astro`).
- Build OK (`scripts/q.sh chez-rouge-raw-skills-build node scripts/build-site.mjs sites/chez-rouge-raw-skills`) ; `verifier-livraison.mjs` OK (R19 + glyphes R21).

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée « la feuille se pose sur la table », révélation des rubriques, interaction signature, transition de page `view-transition-name` sur le h1), tout coupé en reduced-motion.
- Phase 3 : contrôle section C (captures 1440 / 390, mesures R3 R4 R5 R8 R17 R18 R22), CONTROLE.md, relecture R20. Aucune capture faite en phase 1 (consigne).
- Points à vérifier en premier : scène d'accueil (chevauchement h1 / photo à 1440, `margin-left: -18%`), hauteur du premier écran mobile (photo 58svh + h1), débordement de `.numero` à 390, rotation des feuilles sans débordement horizontal (`main { overflow-x: clip }`).
- R15 : les boissons sont développées à l'accueil ET sur la carte ; garder une seule version développée (probablement la carte) en phase 3.
- `pnpm index` non lancé (fait par la session de lot) ; aucune publication.

## Décisions et hypothèses
- Skills du harnais lues depuis `agents/variante-raw-skills/skills/` : la copie dans `~/.claude/skills` et les téléchargements du socle D (Refero, design.md, web-typography, Emil Kowalski) ont été refusés par le mode auto ; DESIGN.md non passé au lint `@google/design.md`.
- Squelette technique (astro.config, Base, vérificateur) repris de `sites/cafe-fleuri-raw-skills` (autre restaurant) ; le verif a reçu le contrôle R21.
- Photos de l'équipe (08) sans nom en légende (index.json : identités non légendées) ; noms de l'équipe en texte seulement.
- Dimanche / lundi : « Cuisine fermée », bar « Ouvert » (donnees.json : boissons seulement). Aucun statut ouvert/fermé calculé. L'exception mai-août du Fooding (à confirmer) n'est pas reprise.
- Distinctions affichées : Gault&Millau H!P of the Year 2027 Wallonie, Vif Weekend 4 étoiles sur 5 ; mention « New » non reprise (date d'ouverture incertaine).
- Prix « 1pc 9 / 2pc 18 » rendu « 1 pièce 9 € · 2 pièces 18 € ».
