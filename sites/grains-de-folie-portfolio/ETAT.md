# ETAT, grains-de-folie portfolio, phase 1 sur 3 (construction)

## Fait
- Gabarit choisi : collage (voir DESIGN.md, matrice). Copié sans `dist/`, `node_modules/`, photos, notes du gabarit ; package renommé `grains-de-folie-portfolio`.
- `src/data/site.ts` réécrit entièrement (types adaptés : activités, formules, concepts, salles, références) ; `src/data/photos.json` généré (30 photos WebP + variantes 640/960, script hors dépôt).
- Pages : index, formules, salles, concepts, maison, devis, 404 ; en-tête, pied de page, JSON-LD (FoodEstablishment) adaptés ; `og.jpg` et favicon refaits.
- `vert` renommé `orange` (#ff7a1a) dans CSS, types et composants.
- Build : `node scripts/build-site.mjs sites/grains-de-folie-portfolio` passe (7 pages), `dist/grains-de-folie/portfolio/` produit. `noindex, nofollow` et mention « Maquette KYW » présents dans la page d'accueil.

## Reste (phases 2 et 3)
- QA navigateur : captures desktop/mobile/reduced motion, clic réel sur chaque lien d'en-tête, bas de page en 1440, débordements à 320/360/390 px.
- Animations : le gabarit garde le loader, les cases qui se collent, ScrollTrigger et la case de section ; l'idle `data-derive` (tasse) n'a plus d'objet : dessiner un objet SVG (coupe de champagne ou verrine) ou supprimer `.tasse` et le code `setup.ts`. Le CSS de `.tasse` reste.
- Vérifier : contrastes (orange + encre, bleu, rose), `.agenda` réutilisé pour les concepts (jour « 01 / hiver »), `.galerie` de la page maison (6 figures), `select` du formulaire de devis (style), `Footer` (colonne zone).
- `pnpm index`, commit de `dist/`, RAPPORT.md (placeholders, shoot, audit).

## Décisions et hypothèses
- Traiteur sans carte : prix `null`, « sur devis » ; pas de réservation : page « Un devis », formulaire de démonstration (`data-demo="devis"`, aucun envoi).
- Téléphone affiché : celui du site actuel (+32 490 11 25 52) ; l'autre numéro (restaurants.json) est montré « à confirmer » sur la page devis. Adresse affichée : siège BCE Namur, Ciney « à confirmer ».
- Portraits de l'équipe non utilisés (identité non prouvée) ; équipe en fiches « photo à venir ». Noms et fonctions viennent de la page contact du site actuel.
- Les photos de salles partenaires ne sont pas attribuées à une salle précise (note affichée page salles). Photo du « Cocon d'Hiver » = photo d'ambiance de table (note affichée).
- Références clients : noms lus sur les logos du site actuel (mention affichée).
- `gabarits/` non modifié : `gabarits/UTILISATION.md` à compléter par la session mère (collage : grains-de-folie). Défaut de gabarit noté : `Agenda.astro` force la variante `-640` (déjà connu) ; contourné en réécrivant la page concepts sans ce composant.
- Activité : alerte du dossier (traiteur événementiel, aucune offre publique) à arbitrer par l'orchestrateur.
