# Révision 1 · mon-epi raw-skills (REVUE-1 : 0 F0, 6 F1, 4 F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | seconde ligne d'en-tête sous 40rem, nav visible à toutes largeurs (site.css) | 3 liens visibles sur les 4 pages de 320 à 1920 px, débordement 0 ; index de la carte collé sans jour sous l'en-tête à 320, 360, 390, 640 |
| F1-2 | corrigé | « quatre farines pour toute la carte » et « Les mêmes farines » retirés (index.astro, data.ts) | grep dist : 0 |
| F1-3 | corrigé | nom et prix du cramique retirés sous la photo (index.astro) | 0 « Cramique / 5,60 » dans l'accueil |
| F1-4 | corrigé | titre limité à la colonne 1 et corps réduit entre 60 et 110rem (site.css) | bord droit du titre avant la photo à 1024 (437/512), 1280 (543/640), 1440 (605/720), 1680 (698/856), 1920 (976/1036) ; captures 1024 et 1280 |
| F1-5 | corrigé | « sacs » remplacés par une liste compacte (index.astro, site.css) ; taux non affichés car le dossier ne dit pas à quoi ils se rapportent | captures du bloc à 1440 et 390 |
| F1-6 | corrigé | photo de gaufres supprimée (carte/index.astro) | aucune image de gaufres dans le build |
| F2-1 | corrigé | trois produits sous le titre « Trois pains », phrase coupée en deux | relecture du code, F1-3 |
| F2-2 | corrigé | chapeau : « Compositions, et poids quand ils sont connus » (carte) | « dit sa farine » : 0 |
| F2-3 | corrigé | quatre points de vente « à confirmer », Facebook réduit à un lien (infos, site.css) | capture du bloc à 1440 |
| F2-4 | corrigé | voûte de 75 cm, forme ovale, « four à arômes », chauffe de 3 h à 4 h dans le chapeau (four-et-moulin) ; aucune date de construction | build OK, titres non rognés à 11 largeurs |

F3 : non traités (hors périmètre de la révision ciblée). Pas de QA complète.
