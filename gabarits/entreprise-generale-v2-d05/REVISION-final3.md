# REVISION-final3 · entreprise-generale-v2-d05 « Ton sur ton »

Verdict d'entrée : `JURY-final3.md` (A_REVISER, note stricte 6,9 ; 34 corrections). Disque plein en cours de session
(0 Mo libre) : ~510 Mo libérés en supprimant les captures brutes ignorées par git de ce gabarit (`jury/final|p2|p3/captures`,
`qa/captures`, `dist/` local) ; planches des jurys conservées. Preuves : grep sur `dist/gabarits/entreprise-generale-v2-d05/`
et sonde Playwright (`<scratchpad>/entreprise-generale-v2-d05/cap.mjs`, 7 pages à 1440 et 390, mouvement réduit : bords
gauches des h1/h2, images au-delà de `--lmax`, hauteur de la marque, scrollWidth).

## Fait

| # | Niv. | Correction | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F0 | Visite avant devis (/zone/) | `visiteSurPlace` et le bloc « Venir voir la maison » supprimés. | grep « on vient voir la maison » : 0 page. |
| 2 | F0 | Tour de fin de chantier | `finDeChantier` (entreprise) et « Le tour des pièces » (intérieur) supprimés de `conseils.ts`. | grep « tour des travaux », « tour des pièces » : 0. |
| 3 | F0 | Démarches / permis | Conseil `neuf` supprimé. | grep « le permis » : 0. |
| 4 | F1 | « On le constate ensemble » | Engagement retiré ; le bloc ne garde que le constat du métier (linteau, poutre, conduit), et seulement sur Rénovation. | grep « constate ensemble » : 0. |
| 5, 6, 14 | F1/F2/F3 | Photos agrandies (combles, entreprise) | Plus aucune `.vue` au-delà de `min(100%, --lmax)` (règles 1,6× et `max-width: none` de la galerie neutralisées) ; héros des combles = renovation-01. | Sonde : 0 image > lmax sur combles et entreprise à 1440 (avant : 768/600, 300/200, 614/600). |
| 7, 21 | F2 | Deux bords gauches | `.enveloppe.mesure` garde le bord de l'enveloppe, seul le texte est borné à 46 rem. | Sonde : un seul x (80 px) des h1/h2 sur entreprise et réalisations ; zone : 80 + 746 (colonne « Le siège » du duo). |
| 8, 30 | F2/F3 | Carte de la zone | Carte simplifiée en trois aplats d'une teinte, Malonne en point étiqueté hors des formes, pavés des communes retirés (zones plus listées deux fois, plus de « province de Namur » en titre de pavé). | Capture `_zone_-1440.jpg`. |
| 10 | F2 | Légendes = descriptions (/entreprise/) | Légende de l'échantillon = titre du chantier (l'ouvrage). | `entreprise.astro`. |
| 11 | F2 | « Chiffrage poste par poste » | Remplacé par « devis clair et détaillé » (accueil, /devis/). | grep « poste par poste » : 0. |
| 12 | F3 | epdm / eternit | Plus de `toLowerCase()` sur la liste ; seule l'initiale d'un mot courant passe en minuscule. | grep « couverture epdm » : 0. |
| 13, 29 | F3/F2 | Marque sur deux lignes à 390/360 | Sous 480 px la marque devient « Depasse » (préfixe masqué, nom complet dans l'aria-label). | Sonde : hauteur de `.entete__nom` 18 px à 390 (une ligne). |
| 16 | F0 | Photo « baie cintrée » sans cintre | Tuile Brique et tête de Construction neuve sur neuf-08 (angle à baie cintrée) ; /entreprise/ garde neuf-03 légendée « Maison neuve en brique, entrée encadrée de pierre bleue ». (neuf-01 reste réservée à la vignette de 320 px du cahier.) | `index.astro`, `services/[id].astro`, `entreprise.astro`. |
| 17 | F1 | Type de travaux | Choix = les six services + « Autre demande » (`champs.ts`). | `value="Construction neuve et gros œuvre"`… dans /devis/. |
| 18 | F1 | Matière des combles, vignette Blocs | Groupe « Carrelage » renommé « Plâtre et carrelage » ; combles (Plâtre) et salle de bain (Carrelage) y vont ensemble ; Garage et piscine illustré par le mur en blocs (garage-piscine-07). | grep « Bois et plâtre » : 0. |
| 19 | F1 | Toiture coiffée « Brique » | Mot de tête « Toiture et bardage » ; gros plan = façade en cours d'isolation (transformation-02) avec un texte isolation/bardage/EPDM. | `matieres.ts`, `conseils.ts` (`BLOC_SERVICE`). |
| 20 | F1 | Fiches génériques | Partiel : la liste générique « Compris » est remplacée par les seuls postes que les photos du chantier montrent (« Visible sur les photos : … »). Demande, contrainte, solution, commune, durée sont `null` : rien d'inventé (règle 2 du rôle), ajoutés à `client/a-demander-au-client.md`. | grep « Visible sur les photos » sur les 9 fiches. |
| 23 | F2 | Titre à côté d'une image haute | Titre calé en haut (`align-items: start`) dans `.fiche__haut` à ≥ 1000 px. | CSS « Jury final 3 ». |
| 24 | F2 | Fiches noyées dans l'aplat | Galerie et « Le chantier » sur le crème ; la teinte reste au héros et au pied. | `realisations/[slug].astro`. |
| 25 | F2 | Même arche / même pierre sur plusieurs services | Un gros plan et un texte par service (`BLOC_SERVICE`) : arche (neuf), annexe en gros œuvre + raccord (extensions), isolation de façade (toiture), ouverture d'un mur porteur (rénovation), carrelage (intérieur), pavage pierre bleue exterieur-05 (extérieur). La photo « Pavés de pierre bleue » n'est plus utilisée. | `services/[id].astro`. |
| 26 | F2 | Équipe légendée « Garage et piscine » | Légendée « L'équipe sur les fondations d'un garage ». Photo de garage : absente du dossier, demandée au client ; chantier non renommé (titre des données). | `entreprise.astro`. |
| 27 | F2 | « Du gros œuvre aux abords » | Vignettes 15 rem (au lieu de 9), nom, résumé et matière groupés dans une colonne. | CSS « Jury final 3 ». |
| 28 | F2 | Engagements génériques | Ne restent que « La présence sur le terrain » et « La transparence » (faits des données). | `entreprise.astro`. |
| 31 | F3 | Extensions « Annexes, Garages » | Détaillé par le bloc « Le raccord à la maison » (fondations, ossature, toit plat raccordé). | idem #25. |
| 33 | F3 | Curseur avant/après à 50 % | Position initiale 30 %. | `Comparateur.astro`. |

## Non fait

| # | Niv. | Pourquoi |
|---|---|---|
| 9 | F2 | Avant/après recomposé : non repris (budget ; la source fait 657 px). Le curseur à 30 % montre mieux le pignon. |
| 15 | F3 | Cahier (`directions.json`) à mettre à jour pour le sous-titre, l'ordre des tuiles et la tuile Brique (désormais neuf-08) : hors gabarit, à faire par la clôture. |
| 22 | F2 | Moment signature au choix d'une matière (tuile qui teinte la page à la transition) : non fait (budget) ; la transition de vue existe déjà en mouvement normal. |
| 32 | F3 | Cadre du libellé « Pierre » : non traité. |
| 34 | F3 | srcset de transformation-03-expo : non traité. |

## Contrôle

Rebuild `scripts/build-site.mjs gabarits/entreprise-generale-v2-d05` (21 pages). `controle-gabarit` (`qa/controle-revision.json`) :
premier passage 6 FAIL typo-espace-ponctuation (« Visible sur les photos : … ; … », hors `fr()`) corrigés par insécables ;
WARN image-surdimensionnee disparu. **Résultat final : 0 FAIL, 26 WARN** (page-pauvre 15, phrases-copiees-accueil 8, cliche-metier 3). `apercu.png` recopié (tuile Brique changée).
Reste vu à la sonde : la carte de la zone reste centrée dans sa figure ; deux images au-delà de lmax hors liste du jury
(`/realisations/` carte à un chantier 627/480, chantier lié de /services/toiture-facade/ 621/500).
