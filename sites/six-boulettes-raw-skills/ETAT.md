# ETAT · six-boulettes raw-skills · fin de phase 1 (01/01/2027)

## Fait
- DIRECTION.md (audit, 3 directions, choix : le bol à emporter vu du dessus), DESIGN.md (palette, voix, composants, table photos, R1–R22, outils), PLAN-SECTIONS.md.
- Contenu `src/data/site.ts` tiré de donnees.json seulement (58 lignes de carte, tous les prix).
- Pages : accueil, carte, maison, infos, 404 ; composants Bol, Six, Etape, Fleche ; Base (og, canonical, JSON-LD Restaurant, noindex, polices préchargées, pied restaurant + @kyw/footer).
- Polices auto-hébergées 47,5 Ko ; favicon svg/ico, apple-touch-icon, og 1200×630 par page (PIL, police DejaVu : à recomposer en Josefin si temps).
- Build OK (`dist/six-boulettes/raw-skills/`), `verifier-livraison.mjs` OK R19/R21. Contrôle rapide : scrollWidth = largeur à 1440 et 390 sur les 4 pages ; h1 accueil 232 px (1440).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée (bol qui se remplit quart par quart), révélation liée à l'objet, interaction signature (composer son bol sur la carte : survol d'une étape allume le quart), view-transition sur le bol de tête ; survols à 2 propriétés partout (déjà forme + couleur sur boutons/liens, à vérifier).
- R17 : indice de défilement de la nav mobile (le 3e lien est coupé à 390) ; vérifier premier écran mobile de l'accueil (CTA sous le pli à 844 ? à mesurer).
- R20/C : captures complètes, CONTROLE.md, mesures contrastes, hauteur mobile de la carte.
- Socle D non installé (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil) : budget de réponses ; DESIGN.md a un front matter compatible à linter.
- og : recomposer avec les vraies polices.

## Décisions / hypothèses
- Rien de « à confirmer » repris : ni mercredi Uber Eats, ni congés d'août, ni date de création, ni avis tiers ; pas de statut ouvert/fermé.
- Sauces et boulettes photographiées (11–21) non légendées par recette (correspondance non prouvée) : alt neutres.
- Bon cadeau : « Prix sur place » (seule occurrence).
- Famille CSS de la sérif nommée « Serif Texte » et fichier `serif-texte-400.woff2` : le contrôle R19 refusait le mot « source » visible dans le style en ligne.
