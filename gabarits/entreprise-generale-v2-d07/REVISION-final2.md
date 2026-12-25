# REVISION-final2 · entreprise-generale-v2-d07 « Maison en coupe »

Verdict : `JURY-final2.md` (A_REVISER, 6.75). Plafond de réponses atteint (disque plein du conteneur pendant ~2 min,
0 Mo libre puis ~270 Mo) : F0 et F1 de contenu d'abord, puis ce qui tenait en une ligne. Build OK (21 pages).
**controle-gabarit : 0 FAIL, 18 WARN** (page-pauvre 14, cliche-metier 3, phrases-copiees-accueil 1) →
`qa/controle-revision.json`.

| # | Niv. | État | Ce qui est fait / pourquoi, preuve |
|---|---|---|---|
| 1 | F0 | fait | `data/site.ts` : semaine calculée et statut d'ouverture retirés ; seule la ligne publiée « Du lundi au vendredi · 8 h-19 h », mention « Horaires de bureau. ». grep dist : 0 « samedi », 0 « ouvre lundi » (21 pages). |
| 2, 9 | F1/F0 | fait | Fiches : plus aucun « Après » (grep : 0) ; un seul statut par photo, celui de `phase`. Les légendes d'étape d'une photo `en_cours` passent « rénovée » → « en cours de rénovation » comme `legendeCourte` ailleurs : la grange transformation-03 est « En cours · Grange en cours de rénovation » sur l'accueil, /realisations/ et la fiche (« Grange rénovée » ne reste que dans l'alt, sujet brut d'actifs.json). |
| 3 | F1 | fait (fiches) | Fiche : photo d'ouverture plafonnée à sa `largeur_max` (Cliche `max` = largeur_max, plus de `max-width: none`), intérieurs ≤ 640 px ; étapes à `--l` = largeur_max (avant × 1,3). Mesure dist : combles 600/600 et 200/200. Non traité : garage-piscine-04 sur /entreprise/ (non relu faute de réponses). |
| 4 | F1 | fait | `Panneau.astro` : chaque photo porte le titre de sa réalisation (accueil : 10 titres). Annexe : annexe-05 (annexe bois) → annexe-04 (même chantier brique foncée que annexe-07), plus de faux avant-après. Réserve : transformation-04 (Murs) et direct-2592 (Intérieur) n'appartiennent à aucune réalisation, donc sans titre (rien à inventer). |
| 11 | F1 | fait | Face-à-face « Pendant / Après » retiré de toutes les fiches (aucune série même lieu / même vue vérifiée). Garage : `garage-piscine-03` (élévation d'un garage, même `chantier`) ajouté aux étapes de la fiche (grep dist : présent). Titre « Garage et piscine » = donnée du client, gardé. |
| 13 | F1 | fait | Accueil < 1100 px : ligne `.rappel` sous les boutons, à l'aplat de la partie (« n. nom du service » + « Décrire ces travaux »), mise à jour au toucher ; h1 mobile 8,6vw → 7,6vw. Non capturé (plafond). |
| 14 | F2 | fait | Étapes : légende alignée en haut contre la photo, colonne image à la largeur de la photo (`min(--l, 62 %)`), côtés alternés ≥ 900 px ; pas de numéro quand il n'y a qu'une étape. Corrige aussi #6 (F3, combles : plus de vignettes décalées avec un vide). |
| 17 | F2 | partiel | H1 d'accueil à 1440 : `clamp(2.4rem, 6.6cqi, 4rem)` (≈ 41 → 48 px). « Une grande image par page » non fait. |
| 22 | F3 | fait | Fiche salle de bain : l'ouverture est la photo finie la plus large si elle existe (`phase: fini`, ≥ 800 px, hors détail), chaque photo garde son état. |
| 10, 12 | F1 | non fait | /realisations/ famille Toiture sans photo ; /services/construction-neuve/ doublon galerie / réalisations liées : plafond de réponses atteint. Repris dans ETAT.md. |
| 5, 19 | F2 | non fait | Grille « L'équipe » de /entreprise/ : idem. Aucune photo du fondateur au dossier (déjà dans `a-demander-au-client.md`). |
| 15, 16, 18, 20 | F2 | non fait | Réaction de la partie (créativité), dessin neutre du bloc devis, registre de /entreprise/, carte de zone : plafond. |
| 21 | F2 | non fait (donnée null) | Commune, demande du client, résultat : `null` au dossier, déjà demandés au client ; rien n'est inventé. |
| 7, 8, 23, 24 | F3 | non fait | Plafond. |

Preuves : greps sur `dist/gabarits/entreprise-generale-v2-d07/` ci-dessus ; journaux `.logs/entreprise-generale-v2-d07f2-*.log`.
Aucune capture ciblée faite (disque plein, plafond) : la passe suivante doit vérifier à 1440 et 390 la ligne `.rappel`,
les étapes alternées et la hauteur de la scène épinglée avec le h1 agrandi (filet `sans-epingle`).
