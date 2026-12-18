# ETAT, grains-de-folie portfolio, phase 3 sur 3 faite (QA) ; phases 1 et 2 ci-dessous

## Phase 3 (18/12/2026)
- Corrigé : contraste `.footer .muted`, nom accessible du logo (sr-only). Rebuild OK (7 pages), vérifié par capture ciblée. RAPPORT.md écrit.
- Reste : contrastes « à vérifier » de home (3), arbitrage activité, UTILISATION.md (session mère).


## Fait
- Gabarit choisi : collage (voir DESIGN.md, matrice). Copié sans `dist/`, `node_modules/`, photos, notes du gabarit ; package renommé `grains-de-folie-portfolio`.
- `src/data/site.ts` réécrit entièrement (types adaptés : activités, formules, concepts, salles, références) ; `src/data/photos.json` généré (30 photos WebP + variantes 640/960, script hors dépôt).
- Pages : index, formules, salles, concepts, maison, devis, 404 ; en-tête, pied de page, JSON-LD (FoodEstablishment) adaptés ; `og.jpg` et favicon refaits.
- `vert` renommé `orange` (#ff7a1a) dans CSS, types et composants.
- Build : `node scripts/build-site.mjs sites/grains-de-folie-portfolio` passe (7 pages), `dist/grains-de-folie/portfolio/` produit. `noindex, nofollow` et mention « Maquette KYW » présents dans la page d'accueil.

## Phase 2 (faite, 18/12/2026)
- Signature de repos : composant `Coupe.astro` (SVG, 6 grains) dans la section « debout » ; `coupe()` de `src/motion/setup.ts` remplace `derive()` (tasse supprimée du CSS) : balancement, grains qui montent en boucle, bascule de -14 à +14 degrés au défilement. Bureau seulement (masquée sous 48 rem, immobile en reduced motion ; elle reste visible, statique).
- Logo-étiquette : case de section posée d'office sur les pages dédiées (`.page-hero`) ; `data-activite` ajouté sur maison (« La maison ») et devis (« Un devis ») ; plafond de la case 6,5 rem, lien Devis du bandeau masqué sous 30 rem (le CTA reste au hero et dans le menu).
- Interactions : cases du hero qui se décollent au survol (propriétés `rotate`/`translate`, sans conflit avec GSAP), état `:active` des boutons, parallaxe douce des photos hero et salles (photo agrandie, `scale`), focus visible sur fonds sombres (pied de page).
- États du formulaire de devis : champs `:focus-visible`, `:user-invalid` (rose), select personnalisé, bouton désactivé après envoi, message de démonstration focalisé (`role=status`, animation « colle »).
- Mobile : hero tient dans l'écran (bas du dernier bouton à 774 px sur 800), aucun débordement horizontal (320, 360, 390 sur 7 pages), cibles tactiles >= 24 px, menu plein écran (Échap, focus rendu).
- Finitions : `.damier__photo` en colonne flex (le bloc « Où nous trouver » de /devis/ débordait sous le pied de page), `abbr` du chiffre d'agenda sans soulignement pointillé, jour d'agenda sur fond écru (lignes de cahier).
- Contrôles passés : build OK (7 pages, `q.sh`), 0 erreur console, clic réel sur chaque lien d'en-tête (7 pages, bureau), case de section correcte sur chaque page, reduced motion sans texte caché (`motion` absent), idle de la coupe détecté (diff de pixels), aucun contenu sous le pied de page (5 pages), pas de recouvrement coupe/titre de 768 à 1440. Captures ciblées dans `.shots/gdf-p2/` (pas de shoot complet).

## Reste (phase 3)
- Shoot complet par l'agent « captures », puis revue : contrastes (orange + encre, bleu, rose), `.galerie` de la page maison, colonne « zone » du Footer, sloplint, audit axe.
- À mesurer : LCP (hero, parallaxe `scale` 1,16 posée dès le rendu), CLS du loader.
- `pnpm index` fait ; RAPPORT.md (placeholders, shoot, audit) reste à écrire ; `gabarits/UTILISATION.md` par la session mère.
- Piège : le loader dure ~2 s sur chaque page ; tout test Playwright attend `html.is-loaded` (state: 'attached').

## Décisions et hypothèses
- Traiteur sans carte : prix `null`, « sur devis » ; pas de réservation : page « Un devis », formulaire de démonstration (`data-demo="devis"`, aucun envoi).
- Téléphone affiché : celui du site actuel (+32 490 11 25 52) ; l'autre numéro (restaurants.json) est montré « à confirmer » sur la page devis. Adresse affichée : siège BCE Namur, Ciney « à confirmer ».
- Portraits de l'équipe non utilisés (identité non prouvée) ; équipe en fiches « photo à venir ». Noms et fonctions viennent de la page contact du site actuel.
- Les photos de salles partenaires ne sont pas attribuées à une salle précise (note affichée page salles). Photo du « Cocon d'Hiver » = photo d'ambiance de table (note affichée).
- Références clients : noms lus sur les logos du site actuel (mention affichée).
- `gabarits/` non modifié : `gabarits/UTILISATION.md` à compléter par la session mère (collage : grains-de-folie). Défaut de gabarit noté : `Agenda.astro` force la variante `-640` (déjà connu) ; contourné en réécrivant la page concepts sans ce composant.
- Activité : alerte du dossier (traiteur événementiel, aucune offre publique) à arbitrer par l'orchestrateur.
