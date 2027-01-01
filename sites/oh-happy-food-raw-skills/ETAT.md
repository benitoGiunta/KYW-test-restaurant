# ETAT · oh-happy-food-raw-skills · phases 1 et 2 (01/01/2027)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (fiche recette 12, bocaux vichy 22-23-27, pomme-cuillère du logo 00), choix motivé : **la fiche recette dessinée de Gwen** (`photos/12-croissants-apero.jpg`).
- `DESIGN.md` : front matter (couleurs, typo, composants), implementation principles, palette du lieu avec fichiers, deux voix (Kalam 700 / Zilla Slab 400), 5 composants de l'objet (fiche, numéro surligné, surligneur, papier sulfurisé, trait de feutre) et leurs pages, table photo → emplacement avec écartées justifiées, R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O6, O7, O9, O10 retenus ; 8 écartés avec raison). Lint `npx @google/design.md lint` : 0 erreur, 5 avertissements (jetons orphelins, sans effet).
- `PLAN-SECTIONS.md` : sections et motifs par page, R11/R13/R15/R16 logés.
- Site : accueil (scène fiche + photo 30, 5 étapes, plaque du goûter sur fond feutre, appel), `ateliers/` (2 fiches chiffrées 65 € / 25 €, 75 € HTVA ; reste de l'offre ; « Tarif sur demande » une fois), `gwen/` (recette de la maison = 5 valeurs, fiche 12 montrée en entier, bocaux), `infos/` (numéro géant unique, plan stylisé dessiné, déroulé en 3 étapes), 404 de marque.
- Données : `src/data.js`, faits de donnees.json seulement. Polices woff2 auto-hébergées 46,5 Ko, préchargées. Photos via `astro:assets` (AVIF/WebP, repli WebP). og 1200×630 composées (4), favicon, apple-touch-icon, canonical, JSON-LD.
- Build : `scripts/q.sh … node scripts/build-site.mjs sites/oh-happy-food-raw-skills` ; contrôle `verifier-livraison.mjs dist/oh-happy-food/raw-skills` : **OK R19** (5 pages, polices 46,4 Ko, aucune image hors AVIF/WebP), dist 15 Mo.

## Fait en phase 2 (construction-2, 01/01/2027)
- `src/styles/mouvement.css` (importé après global.css) + 2 scripts inline dans `Base.astro` (classe `html.motion` en tête si mouvement permis ; IntersectionObserver de révélation en fin de body). Détail dans DESIGN.md « Mouvement (R10) ».
- Entrée de la fiche d'accueil, révélation fiches / numéros / trait, signature « cocher la fiche » (index.astro, cases natives + coche SVG, note CSS :has), survols à 2 propriétés et plus (logo, liens d'en-tête, liens, bouton, numéro d'Infos sans letter-spacing), View Transition inter-documents sur le h1 (560 ms).
- Corrigé : rotation de la plaque du goûter (les sélecteurs `nth-child` visaient la figure, toujours 1re enfant) ; débordement 390 sur Ateliers/Gwen (399-406 px) par `main { overflow-x: clip }`.
- Mesures Playwright (script de la passe, serveur tué) : scrollWidth = largeur sur 5 pages à 390 et 1440 ; survols faibles : 0 ; mouvement réduit : pas de `html.motion`, 0 animation, 0 élément caché ; 0 erreur console ; cases : note affichée quand les 3 (390) ou 6 (1440) cases visibles sont cochées. R17 accueil 390×844 : logo, photo (90-461), h1 (447-657), CTA bas à 825 px. R4 h1 accueil 109 px à 1440. Glyphes R21 dans dist : 0.
- Build : OK ; `verifier-livraison.mjs` : OK R19 (5 pages, polices 46,4 Ko).

## Fait en phase 3 (construction-3, 01/01/2027)
- QA et corrections : CONTROLE.md, RAPPORT.md. Reste possible : ouverture propre à Gwen (R2), vignettes mobiles (R20).

## Ancien « reste » de phase 2 (traité)
- Contrôle C complet en navigateur (R3, R5 naturalWidth, R8 contrastes, R9, R11, R12, R20, R22 390 → 800 → 390), `CONTROLE.md`, relecture R20. Captures complètes : agent « captures ».
- À regarder : CTA d'accueil mobile à 19 px du pli (825/844) : ne rien ajouter au-dessus ; la note « Tout y est » s'insère sous la liste après interaction (décalage voulu, hors CLS) ; numéros des étapes dans le carrousel mobile révélés seulement quand on les fait glisser (IO sur la fenêtre).
- Transition de page : vérifiée sur 3 images (accueil → ateliers), aucune superposition des deux titres ; le morph du h1 se voit surtout en fin de groupe (textes éteints au milieu, choix de lisibilité).

## Décisions et hypothèses
- Pas un restaurant (donnees.json) : la « carte » devient `ateliers/` (7 lignes d'offre → R11 une composition) ; JSON-LD `LocalBusiness` et non `Restaurant` (le vérificateur R19 contrôle `LocalBusiness`).
- Horaires inconnus : une phrase (« Sur réservation »), aucun tableau ni statut (R14) ; stage de décembre 2026 passé, non cité.
- Écartées : portrait 20 (identité non confirmée), 21 (mineur), logos partenaires 17-19 (« à confirmer »), bandeaux 01/29 (logo incrusté).
- E-mail : `gwen.evrard@gmail.com` (donnees.json), pas l'adresse divergente de la page contact.
- Partenaire Les Epicurieux : seul lien social réel (Facebook de l'asbl), signalé comme partenaire.
- Baseline du logo non reprise en texte (lecture incertaine).
- Kalam choisie plutôt que Caveat (50 Ko seule, budget 60 Ko dépassé).
- Phase 2 : pas de CTA collant mobile (atelier sur réservation, pas un restaurant de commande) ; numéro en très grand seulement sur Infos (inchangé) ; signature en cases natives plutôt qu'en boutons scriptés (fonctionne sans JS, clavier natif).
