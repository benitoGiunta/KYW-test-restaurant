# Révision 1 · Champs Elysées · raw-skills

13 corrigés (4 F1, 9 F2), 0 refusé, 0 impossible. F3 non traités (hors consigne). Publiable : oui, sous réserve de la revue suivante.
Chemins relatifs à `src/`.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | médaillons et h1 bornés en svh, h1 sur deux lignes, texte de droite resserré (`styles/site.css`) | bas du bouton : 684/720, 732/768, 864/900, 702/720 (1024), 980/1080 ; 0 chevauchement titre / texte |
| F1-2 | corrigé | liens `nowrap`, en-tête mobile compacté, index collé dessous (`site.css`) | en-tête 91 px et liens 30 px à 320, 360, 375, 390 ; index à 91 px ; pas de débordement |
| F1-3 | corrigé | à haut égal, première rubrique ou rubrique cliquée (`scripts/vivant.ts`) | 15 clics à 1440, 0 écart |
| F1-4 | corrigé | 1984 en vert forêt, « Dimanche » en encre (`site.css`) | axe : 0 violation serious/critical (accueil, carte, maison, infos ; 390 et 1440) |
| F2-1 | corrigé | phrase réécrite (`pages/index.astro`) | grep dist « Ouverte le » : 0 |
| F2-2 | corrigé | deux phrases (`pages/maison.astro`) | grep dist |
| F2-3 | corrigé | « plats et boissons », nombre seul en tête de rubrique, « résultats » au filtre | grep dist « lignes » : 0 page |
| F2-4 | corrigé | surtitre « Maison » retiré, prix affiché (`pages/carte.astro`) | capture carte 1440 |
| F2-5 | corrigé | héros accueil : photo 07 (`pages/index.astro`) | capture 1366, grep « casserole » : 0 |
| F2-6 | corrigé | « Prix relevés sur la carte d'octobre, à confirmer. » (`pages/carte.astro`) | grep dist |
| F2-7 | corrigé | h1 « Un café de quartier devenu brasserie », h2 « Maurice et Teresa », « Albert Ier » insécable (`pages/maison.astro`) | capture maison 1440 |
| F2-8 | corrigé | légende visible « Plan illustratif, sans échelle. » (`pages/infos.astro`) | grep dist |
| F2-9 | corrigé | `public/og.png` recomposée (photo 05 décalée, adresse réduite) | lecture de l'image |

Vérifications : build OK, 0 erreur console, captures ciblées (pas de QA complète).
