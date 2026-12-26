# Révision final 3 — entreprise-generale-v3-d08 (JURY-final3, 26/12/2026)

## Arbitrages
- **H1 (n° 19, F2)** : le cahier impose le h1 et le sous-titre exacts (DESIGN.md, « Consignes du cahier ») ; la consigne
  l'emporte sur un F2. H1 gardé.
- **Repères « + » nommés à l'accueil (n° 18, F2)** : le cahier interdit toute étiquette sur le trait (« repères nommés
  seulement en aria-label »). Gardé ; la légende-bouton annonce désormais « Voir les trois services de cette annexe »
  (les trois services concernés, au lieu de « chaque partie »).
- **Combles « En photos » (n° 3 F2 « retirer ou intégrer au texte » contre n° 17 F1 « grille pleine largeur »)** : les
  vues des combles sont à largeur_max 200 (cahier : jamais au-delà). La grille pleine largeur les agrandirait ; on
  retient l'intégration : les deux vues sont posées sous « Les travaux réalisés », à leur taille, sans grande boîte.
- **Illustrer toiture et extérieur par d'autres chantiers (n° 21)** contre la variante de signature des pages service :
  la section « Sur une de nos annexes » ne reste que sur la page dont la photo est l'annexe (extensions).

## Corrections

| # | Niv. | Fait | Comment / preuve |
| --- | --- | --- | --- |
| 1, 12 | F1, F0 | fait | Table `TRAVAUX` (pages.ts) : une phrase par service et par chantier, écrite d'après les sujets des photos et le texte du dossier ; plus aucune ligne du catalogue (« Terrasse en pierre, klinkers ou bois », « Maçonnerie en blocs… »), plus de légendes recopiées ni de doublon (combles : rénovation et intérieur ont chacun leur phrase ; annexe bois : extérieur = « la terrasse en dalles claires »). Preuve : grep du HTML des 9 fiches. |
| 2 | F2 | fait | `Sequence.astro` : cadre au format de la première vue (`formatDe`), largeur bornée à la plus petite largeur_max des vues (600 px pour garage-piscine), `sizes` = cette largeur. Mesuré 600 px de large (avant 650×630). |
| 3, 17 | F2, F1 | fait | Combles : plus de section « En photos » à grandes boîtes ; deux vues de 200 px sous les travaux (capture combles 1440). Section « Autres chantiers » repassée en blanc (pas deux gris de suite). |
| 4, 13 | F2, F1 | fait | `.liste-travaux` en une colonne sous 1200 px, `overflow-wrap: normal; hyphens: manual` sur les puces. Mesuré : 0 puce en débord à 900 et 1024 (21 puces). |
| 5, 14 | F2, F1 | fait | ≥ 1024 px : le cartouche se pose sur la photo, en bas à gauche (56 %, 34rem max). Mesuré après clic sur un repère : 1366×768 panneau 531-719 (écran 768) ; 1440×900 597-785 ; 1280×720 472-692 ; scrollY 0. Reste : quand le cartouche est ouvert, le repère du volume passe dessous (la liste des services l'ouvre toujours au survol). |
| 6 | F2 | fait | Accueil, section sombre : « Entreprise inscrite à la BCE » (n°, TVA depuis 2010) et « Capacités entrepreneuriales » tirées de `garanties` ; la ligne « Le devis » (redite du sous-titre) retirée. |
| 7 | F2 | fait | « Eric Depasse » une seule fois (titre) ; l'équipe s'écrit « Deux ouvriers qualifiés et un apprenti ; le fondateur est bachelier en construction. » |
| 8, 15 | F2, F1 | fait | Phrase de procédé remplacée par « Sur cette annexe bardée de bois, voici ce que nous avons fait : » ; section retirée des pages toiture-façade et extérieur (n° 21) ; titre de la fiche renommé « Qui a fait quoi sur cette annexe ». |
| 16 | F1 | fait | Couverture des combles = renovation-01 (palier ouvert sur la salle de bain, clair) au lieu de renovation-03 (fenêtre de toit sombre) : vignette de l'index, des pages rénovation et intérieur et tête de fiche. |
| 21 | F2 | fait | Voir arbitrage : toiture et extérieur n'affichent plus l'annexe en section propre. |
| 22 | F2 | fait | Filtres de l'index en rangée défilante sous 768 px (fieldset `min-width: 0`, relatif). Mesuré à 390 : rangée 48 px, première carte à 330 px, scrollWidth 390. |
| 23 | F2 | fait | Sous 640 px, la légende-bouton passe sous la photo. Mesuré à 390 : bas du dessin 571, bouton à 579, scrollWidth 390. |
| 25 | F2 | fait | /services/ : sommaire de tête retiré ; une puce déjà dite par le résumé n'est plus répétée (extensions) ; chaque carte cite ses chantiers (liens, données réelles). |
| 26 | F3 | fait | « Présent chaque jour / Il est présent » → « Sur place » ; « devis gratuit, clair et détaillé » n'apparaît plus qu'au sous-titre de l'accueil (imposé). |
| 29 | F3 | fait | 404 : « Page introuvable ». |
| 28 | F3 | fait | Étapes de la séquence à 42 svh (55 avant). |
| 18, 19 | F2 | non fait | Arbitrage (cahier). |
| 20 | F2 | non fait | Redessiner la maison voisine du trait : relevé à refaire sur la photo, hors budget de cette passe. |
| 24 | F2 | non fait | Formulaire (composant du socle) : « Copier ma demande » demande une évolution du socle ; le téléphone est déjà dans la colonne de gauche du bloc devis. |
| 30 | F1 | partiel | R8 : relief renforcé par la structure (cartouche ombré sur la photo, section sombre plus riche, cartes /services/ avec chantiers) ; pas de nouvel effet. |
| 31 | F2 | partiel | R2 : sommaire et redites retirés (/services/, accueil). |
| 32 | F2 | partiel | R4 : cartouche et repère visibles ensemble à 1366×768. |
| 9, 10, 27 | F3 | non fait | Hors budget (F3 à plus d'une ligne). |
| 11 | F3 | laissé | WARN page-pauvre (15) : aucune donnée nouvelle. |

## Contrôle
`controle-gabarit` (rebuild `scripts/build-site.mjs`, élagage) : 20 pages, **0 FAIL**, 18 WARN (page-pauvre 15,
cible-trop-petite 1, cliche-metier 1, phrases-copiees-accueil 1) — `qa/controle-revision.json`.
apercu.png non recopié : le premier écran de l'accueil à 1440 ne change pas (seul le libellé de la légende-bouton).
