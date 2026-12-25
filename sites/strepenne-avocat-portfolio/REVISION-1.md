# Révision 1 · strepenne-avocat · portfolio

F2 seulement (révision ciblée). Les F3 (6 à 12) ne sont pas traités.

| Id | Décision | Changement | Preuve |
| --- | --- | --- | --- |
| 1 | corrigé | `matieres.astro`, `base.css` : lien « Prendre rendez-vous », intitulé complet en `.sr` ; blocs sans texte resserrés (`.matiere--nue`), aucun texte ajouté | captures 390 et 1440 ; blocs sans texte de 99 à 158 px à 390 ; 5 liens nommés « Prendre rendez-vous : … » ; débordement 0 à 320, 390, 1440 |
| 2 | corrigé | `cabinet.astro` : adresse, téléphones et e-mail du bloc remplacés par les cinq matières liées ; Structure et Langue gardées ; « Voir les matières » retiré (doublon) | captures 390 et 1440 ; débordement 0 à 320, 390, 1440 |
| 3 | corrigé | `index.astro` : « Voir le cabinet » | build, source |
| 4 | corrigé | `Fourche.astro` : la note précède la route et les bandes dans le DOM (position absolue inchangée au bureau) | 390 : bas de la note 283 px, première bande 331 px ; 320 : 302 et 350 px |
| 5 | corrigé | `Fourche.astro`, `base.css` : `.route__jonction` supprimée, tronc porté à 58 (bords 473 à 531, ceux des voies, au lieu des 480,5 à 523,5 suggérés : les voies font 58) | capture 1440 : aucun renflement ni marche |

À noter, antérieur à la révision et hors revue : quand une voie est choisie, le départ de la voie grisée recouvre celui de
la voie active près de la jonction (ordre de peinture du SVG).

Contrôles : build OK ; contrôle métier, seules alertes « préférentiel » (fiche annuaire, justifiées) ; 0 erreur console.
`og.jpg` inchangée (déjà sans renflement, texte du premier écran identique).
