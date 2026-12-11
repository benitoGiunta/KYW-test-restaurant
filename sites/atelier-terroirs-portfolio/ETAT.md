# ETAT : atelier-terroirs-portfolio, phase 1 sur 3 (construction-1)

## Fait
- Gabarit **cahier** copié, adapté (voir DESIGN.md) : concept, tokens (vert profond, terracotta), `site.ts` + `carte.json`, 8 pages statiques (`/`, carte, origines, emporter, salles, maison, reservation, 404), header et footer.
- Photos : 19 WebP dans `public/photos/` (≤ 1800 px, sans agrandissement), favicon, `og.jpg` (bar, 1200×630).
- Build OK : `node scripts/build-site.mjs sites/atelier-terroirs-portfolio` → `dist/atelier-terroirs/portfolio/`. Contrôles : noindex et mention « Maquette KYW » sur les 9 HTML, aucun tiret cadratin, aucun reste « Potes au Feu ».

## Reste (phases 2 et 3)
- QA navigateur : shoot, audit, clics réels sur l'en-tête, bas de page, mobile 390 px, reduced motion (rien lancé en phase 1).
- Vérifier visuellement : couverture avec photo paysage, `.mur` à 4 vignerons (3 colonnes, nth-child du gabarit), mascotte en marge, tampon « du 7 au 20 décembre », mobile du sommaire de 31 lignes.
- Animations : moteur du gabarit inchangé (menu tracé, timbres, reveal) ; rien d'ajouté.
- `pnpm index`, commit de `dist/`, publication par la session de correction.
- Mettre à jour `gabarits/UTILISATION.md` (non touché) ; RAPPORT.md (placeholders : aucun).

## Décisions et hypothèses
- Adresse : Floreffe (BCE, Nominatim) ; le titre du site actuel dit « Namur (Suarlée) », à confirmer.
- Horaires : ceux du site (lun à mer 10 h à 16 h, jeu et ven 10 h à 23 h, sam 18 h à 23 h, dim fermé). Les salles : « demi-journée 8 h à 12 h, journée 13 h à 17 h » repris tel quel du site.
- Aucun `placeholder: true` : aucune donnée inventée. Baseline = description factuelle, pas un slogan. Numéro de cahier (1) et saison (hiver 2026) = décor.
- Ligne « spécialité à la trancheuse » (tableau illisible, prix `null`) omise. Menu des Fêtes : lien vers fetes.atelierterroirs.be.
- Photos de vins mises en regard des domaines d'après le sujet (Alsace, Bordeaux, Passot) ; Bastide Saint-Dominique sans photo : mascotte ; mention « à confirmer » visible.
- Photos des salles non rattachées à un nom de salle (inconnu).
- Réservation : formulaire de démonstration du gabarit qui ouvre le module Odoo du client.
- `gabarits/` non modifié (consigne).
