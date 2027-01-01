Anti-slop : avant 19/5 → après 19/5 (Impeccable 4.13.20)

# Correction 2 — brasserie-du-quai portfolio (01/01/2027, approche 7)

Marqueur : refusé (journal de lecture tenu par un hook inactif dans cette session) ; les 6 planches ont été lues, corrections faites sans le marqueur.
Preuves : captures après (accueil, réservation, histoire, terrasse, desktop + mobile) regardées puis supprimées ; frise et en-tête revus à 393, 834, 1194 et 1440 px.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| portfolio-01 | brouillon | corrige | « formulaire de maquette » et message d'envoi réécrits (`reservation.astro`) | capture après ; scan 0 |
| portfolio-02 | brouillon | corrige | « (résumé, pas une citation mot à mot) » retiré, source « Tripadvisor, résumé d'avis » (`histoire.astro`, `site.ts`) | capture après |
| portfolio-03 | contenu | corrige | `horairesGroupes` : « lundi, jeudi à samedi » au lieu de « Lundi à samedi » ; mardi, mercredi, dimanche renvoient au téléphone (`site.ts`, `Footer.astro`) | HTML et capture après |
| portfolio-04 | contenu | corrige | note sous la frise et badge neutre les jours inconnus (`Maree.astro`, `motion/setup.ts`) | capture après ; badge des jours inconnus non rejoué |
| portfolio-05 | disposition | corrige | frise sans largeur minimale (`base.css`) | accueil 1440 : services du soir visibles (capture) ; 22 px restants dus aux info-bulles masquées |
| portfolio-06 | disposition | corrige | sous-titres du menu masqués sous 1240 px (`base.css`) | capture 1194 |
| portfolio-07 | disposition | corrige | libellé « maintenant » décalé selon le curseur (`base.css`) | capture 393 |
| portfolio-08 | lisibilite | corrige | légendes au-dessus du voile (`base.css`) | capture après |
| portfolio-09 | lisibilite | corrige | lien de marque à 32 px de haut en mobile (`base.css`) | parcours après : signalement disparu |
| portfolio-10 | slop | corrige | « une vraie brasserie » → « une brasserie » (`site.ts`) | capture après |
| parcours P02 | animation | refuse (faux positif) | contenu « invisible » sur histoire (iPad paysage) et accueil (PC 1280) : légendes et mots-clés visibles après défilement lent ; y≈1668 = bas de l'écran | captures 1194 et 1280 |

## À vérifier
- Jours d'ouverture : lundi et jeudi à samedi affichés (marqués « à confirmer » dans donnees.json) ; mardi, mercredi, dimanche inconnus.
