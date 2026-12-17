# REVISION-1 (zorba-jambes, portfolio)

Aucun F0. Un F1 et cinq F2 corrigés ; F3 non traités (hors liste ciblée).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrige | `base.css` : `.plat__prix` `flex 0 1 auto; max-width 48%; overflow-wrap anywhere`, `.plat__nom` `min-width 0` | scrollWidth = fenêtre (390/360/320/1440) sur 6 pages (404 non mesurée) |
| F2-1 | corrige | `motion/setup.ts` : « Fermé en ce moment » si le jour est ouvert, « Fermé aujourd'hui » réservé au mardi | horloge simulée : lun 22:30 et jeu 22:03 en ce moment ; mar 12:00 aujourd'hui ; mer 11:00 inchangé |
| F2-2 | corrige | `terrasse.astro` : chapeau « Les parasols de la façade (photo), terrasse à confirmer… », « Menu adapté sur demande, prix non communiqué. Réservation par téléphone au … » | lecture du fichier |
| F2-3 | corrige | `tokens.css` `--c-corail` #e8483a vers #ee5545 (ratio avec #1f1a17 : 4,94:1) | axe color-contrast : 0 violation, accueil, terrasse, carte à 390 et 1440 |
| F2-4 | corrige | `Footer.astro` : `<footer>` vers `<section aria-label="Coordonnées">` ; `Marquee.astro` : `role="region"` | axe : 0 violation (landmark dupliqué, region, aria-prohibited-attr) sur 3 pages x 2 largeurs |
| F2-5 | corrige, LCP non remesuré | `salle-800.webp` (nouveau), `srcset`/`sizes` sur l'image salle, `<link rel=preload as=image imagesrcset>` dans le head de l'accueil | présence dans `dist/` ; LCP sous CPU x4 + 4G non remesuré (budget) |

Hypothèses : la mention « horaires du site officiel » (F2-1 secondaire) n'est pas ajoutée, laissée au RAPPORT. Le rouge s'éclaircit légèrement, direction artistique conservée. Pas de capture visuelle de la carte : vérification par mesure de largeur.
