# REVISION-2 · entreprise-generale-v2-d08 « Calque annoté »

Verdict traité : `JURY-2.md` (A_REVISER, note stricte 6,7). Build OK (`scripts/build-site.mjs`), `controle-gabarit`
0 FAIL, 26 WARN (`qa/controle-revision.json` ; un passage intermédiaire a donné 21 FAIL chevauchement-texte
« Entreprise Depasse » × « Appeler » à 390, corrigé). Mesure Playwright maison (1440, 1024, 390, 360 ; accueil,
réalisations, fiche combles, devis) : 0 étiquette rognée, « Appeler » visible à 390 et 360, aucun « fermé »,
scrollWidth = largeur. Captures du héros : scratchpad `entreprise-generale-v2-revision2/accueil-{1440,390}.png`.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Horaires inventés | fait | `Horaires.astro` : n'affiche que les jours publiés ; statut calculé seulement si les 7 jours sont publiés. `grep -l fermé dist/…` : 0 page. |
| 2 | F0 | « C'est lui que vous avez au téléphone » | fait | Phrase retirée ; texte remplacé par la réponse FAQ « Qui suit le chantier ? ». grep : 0. |
| 3 | F1 | Unité de chantier affirmée | fait | Accueil : « Deux étapes du même type d'ouvrage, photographiées sur nos chantiers » ; fiches : « Postes de travaux illustrés », récit sans « ce chantier ». |
| 4 | F2 | Libellés rognés | fait | `PhotoReperee` : étiquette centrée sous le repère entre 38 et 62 %, à gauche au-delà. Mesure : 0 rognée de 1440 à 360. |
| 5 | F2 | Signature partielle (trait qui ne désigne rien) | fait | Trait supprimé ; le nom de l'ouvrage s'affiche contre le repère actif (`.ouv__nom`), relié au numéro du cartouche. Capture 1440/390. |
| 6 | F3 | Menu à 360, nom tronqué | non fait | Seul l'en-tête est corrigé (nom sur deux lignes sous 480 px) ; panneau du menu non revérifié. |
| 7 | F3 | Numéros de postes non suivis | fait | Postes en liste sans numéro (fiches et accueil). |
| 8 | F3 | « portique » → « Annexes. » | fait | Nouveau héros : repère 1 « bardage bois » → « Bardage bois ou Eternit. Toiture, isolation et façade ». |
| 9 | F1 | Récits en points-virgules | fait | Une phrase : nombre de photos, lots, part en cours / terminée (ex. combles : « 3 en cours d'exécution, 1 une fois l'ouvrage terminé »). Les sujets ne sont plus redits. |
| 10 | F1 | Statuts contradictoires | fait en partie | Annexe bois : couverture = `annexe-05` (finie). Combles : la fiche dit désormais explicitement « 3 en cours, 1 terminée » ; la carte garde le statut de sa photo de couverture (seule vue finie). |
| 11 | F1 | Héros sur gros œuvre | fait | Héros = annexe bardée de bois finie, 3 repères dans la fenêtre 3:1 (ratio réel 1805/984), statut « ouvrage terminé ». |
| 12 | F1 | Trois numérotations | fait | Chiffres cerclés réservés aux repères ; postes sans numéro sur l'accueil et les fiches. Services : numéro de repère = numéro de poste (même liste), phrase de renvoi raccourcie. |
| 13 | F1 | « Marches d'entrée » coupée | fait | Voir 4 (x = 50 → étiquette centrée dessous). |
| 14 | F1 | Portraits à 166 px | fait en partie | < 720 px : pleine largeur (357 px à 390, 328 à 360) ; les très petits formats restent à leur largeur source (200 px). Appariement au bureau non repris. |
| 15 | F1 | « Appeler » en en-tête mobile | fait en partie | `appelerEnTete` = numéro publié ; « Appeler » à 390/360, numéro en clair au bureau. Numéro dans le héros non ajouté : le cahier exclut le téléphone du premier écran. |
| 16 | F2 | Textes qui parlent de la maquette | fait | Sous-titre (offre, fondateur sur chantier, devis gratuit), « Six réalisations, de l'annexe à la salle de bain », « Qui fait vos travaux », h1 des réalisations. |
| 17 | F2 | Entreprise sans photo, registre envahissant | fait en partie | Photo d'un chantier fini à côté du fondateur, équipe en 3 colonnes, registre sur une ligne + source, capacités repliées. Photo d'Eric Depasse : `null` au dossier (déjà dans `a-demander-au-client.md`), non inventée. |
| 18 | F2 | Blanc des réalisations, petites vignettes de lot | non fait | Plafond de réponses. |
| 19 | F2 | Services trop semblables | non fait | Déroulé et points à vérifier absents du dossier ; à recomposer avec les données existantes au prochain tour. |
| 20 | F2 | « Services » jamais actif, pas d'index | non fait | Plafond de réponses. |
| 21 | F2 | Usage des données, mentions légales | fait en partie | Phrase d'usage sous le formulaire de devis. Lien mentions légales : aucune page ni donnée au dossier. |
| 22 | F2 | Carte de zone schématique | non fait | Contours réels des provinces à tracer ; plafond de réponses. |
| 23 | F3 | Cellules orphelines | fait | Engagements : 5 colonnes ≥ 1100 px, dernière pleine largeur en 2 colonnes ; équipe 3 colonnes. |
| 24 | F3 | 404 | non fait | Plafond de réponses. |
