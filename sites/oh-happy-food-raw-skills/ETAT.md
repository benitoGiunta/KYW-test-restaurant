# ETAT · oh-happy-food-raw-skills · phase 1 (construction-1, 01/01/2027)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (fiche recette 12, bocaux vichy 22-23-27, pomme-cuillère du logo 00), choix motivé : **la fiche recette dessinée de Gwen** (`photos/12-croissants-apero.jpg`).
- `DESIGN.md` : front matter (couleurs, typo, composants), implementation principles, palette du lieu avec fichiers, deux voix (Kalam 700 / Zilla Slab 400), 5 composants de l'objet (fiche, numéro surligné, surligneur, papier sulfurisé, trait de feutre) et leurs pages, table photo → emplacement avec écartées justifiées, R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O6, O7, O9, O10 retenus ; 8 écartés avec raison). Lint `npx @google/design.md lint` : 0 erreur, 5 avertissements (jetons orphelins, sans effet).
- `PLAN-SECTIONS.md` : sections et motifs par page, R11/R13/R15/R16 logés.
- Site : accueil (scène fiche + photo 30, 5 étapes, plaque du goûter sur fond feutre, appel), `ateliers/` (2 fiches chiffrées 65 € / 25 €, 75 € HTVA ; reste de l'offre ; « Tarif sur demande » une fois), `gwen/` (recette de la maison = 5 valeurs, fiche 12 montrée en entier, bocaux), `infos/` (numéro géant unique, plan stylisé dessiné, déroulé en 3 étapes), 404 de marque.
- Données : `src/data.js`, faits de donnees.json seulement. Polices woff2 auto-hébergées 46,5 Ko, préchargées. Photos via `astro:assets` (AVIF/WebP, repli WebP). og 1200×630 composées (4), favicon, apple-touch-icon, canonical, JSON-LD.
- Build : `scripts/q.sh … node scripts/build-site.mjs sites/oh-happy-food-raw-skills` ; contrôle `verifier-livraison.mjs dist/oh-happy-food/raw-skills` : **OK R19** (5 pages, polices 46,4 Ko, aucune image hors AVIF/WebP), dist 15 Mo.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée de la fiche, révélation des étapes, survol de fiche qui se redresse, view-transition sur le h1 400-700 ms), reduced-motion ; télécharger Emil Kowalski / Modern Web Guidance / Refero (non faits en phase 1 par sobriété).
- Phase 3 : contrôle C complet en navigateur (R3, R4 ≥ 88 px à 1440, R5 naturalWidth, R8 contrastes, R17 390×844, R22 largeurs), `CONTROLE.md`, relecture R20.
- Points à vérifier en priorité : hauteur de la scène d'accueil mobile (photo 44svh + fiche : CTA dans 844 px ?), chevauchement fiche/photo à 1440 (`margin-right: -6rem`), taille du h1 d'accueil (clamp max 112 px, 7,6vw → ~109 px à 1440), bord déchiré (`.dechire::before`) sur chaque fond, barre de navigation mobile défilante.

## Décisions et hypothèses
- Pas un restaurant (donnees.json) : la « carte » devient `ateliers/` (7 lignes d'offre → R11 une composition) ; JSON-LD `LocalBusiness` et non `Restaurant` (le vérificateur R19 contrôle `LocalBusiness`).
- Horaires inconnus : une phrase (« Sur réservation »), aucun tableau ni statut (R14) ; stage de décembre 2026 passé, non cité.
- Écartées : portrait 20 (identité non confirmée), 21 (mineur), logos partenaires 17-19 (« à confirmer »), bandeaux 01/29 (logo incrusté).
- E-mail : `gwen.evrard@gmail.com` (donnees.json), pas l'adresse divergente de la page contact.
- Partenaire Les Epicurieux : seul lien social réel (Facebook de l'asbl), signalé comme partenaire.
- Baseline du logo non reprise en texte (lecture incertaine).
- Kalam choisie plutôt que Caveat (50 Ko seule, budget 60 Ko dépassé).
