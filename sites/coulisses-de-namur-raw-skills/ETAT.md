# ETAT — coulisses-de-namur · raw-skills · phase 1 sur 3 (30/12/2026)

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

## Reste (phases 2 et 3)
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
