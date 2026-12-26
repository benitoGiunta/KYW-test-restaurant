# Révision finale 2 · entreprise-generale-v3-d13 (26/12/2026)

Verdict calculé : A_REVISER, note stricte 6,45 (JURY-final2.md). Preuves : sonde Playwright
(`<scratchpad>/entreprise-generale-v3-d13-final2/sonde.mjs` : agrandissement des images = largeur affichée cover comprise /
largeur du fichier chargé, scrollWidth, légendes « Pendant le chantier », à 1440×900, 1366×768, 1024×768 et 390×844,
mouvement normal et réduit), greps dans `dist/`, `qa/controle-revision.json`, `matrice-diversite.py`.

## Arbitrages
- **R5 (séquence en cadre collant) contre F1 n° 10 (photo collante désynchronisée, vide sous la photo)** : le F1 du jury
  l'emporte sur la forme. Les fiches ne montrent plus le cadre collant : les étapes sont empilées, chaque photo à côté
  de son texte (7/5 dès 900 px, empilé au-dessous), reliées par un filet continu ; R5 reste tenue sur le fond (flux
  ordonné, une annotation par étape, jamais de grille 2×2). `Sequence.astro` (socle) n'est pas modifié.
- **Envoi depuis le site (n° 18, F2 usabilité) : non fait**, même arbitrage qu'en révision 2 : maquette statique, Formulaire
  du socle qui prépare un e-mail, aucune adresse de réception ni service fourni ; un envoi réel serait une fonction
  inventée et une version maison du socle. Décision à prendre au niveau du socle pour toute la collection.
- **« Problème, solution, résultat, commune ou durée » (n° 15)** : commune et durée des chantiers sont absentes du dossier
  (null) : rien n'est inventé. Le bloc répété « Dans la même famille de travaux » est retiré (règle : un bloc identique
  sur toutes les fiches = une ligne commune au plus, ici le lien du service sous le h1) ; le récit en 2-3 phrases
  (RECITS) reste le contexte. Commune et durée par chantier : à demander au client.
- **h1 (n° 5)** : arbitrage de la révision 2 gardé, pas de décision nouvelle.
- **Héros au repos (n° 11) et matrice** : `annexe-05` (annexe bardée de bois, finie, nette, l_max 1400). Pour ne pas répéter
  la photo à l'accueil, la rangée prend l'annexe en brique foncée à la place de l'annexe bois (R10 tenu : neuf,
  extension, rénovation, intérieur, extérieur) ; Extensions au survol passe à `annexe-06` (portique, autre chantier).
  Cahier aligné dans `directions.json` (`photo_ouverture` annexe-05, `chantier_ouverture` annexe-bois-terrasse) :
  `matrice-diversite.py` 0 FAIL, 0 WARN (l'annexe bois ouvre 2 directions, plafond 2).

## Corrections
| n° | Niveau | Fait | Preuve |
| --- | --- | --- | --- |
| 9 | F1 contenu | Fait. Plus aucune légende « Pendant le chantier » (seul « Terminé » est écrit, d'après `phase: fini`), sur toutes les fiches. | Sonde : 0 figcaption « Pendant le chantier » sur 7 pages × 8 cas ; `grep -c` dist = 0. |
| 10, 1, 24 | F1 technique, F2 technique, F2 créativité (R4) | Fait. Étapes empilées photo + texte (`.etapes-fiche`), photo à son ratio (`height: auto`), bornée à min(l_max, 1200), `sizes` min(l_max, 56vw). Plus de photo décalée du texte ni de vide. | Sonde : garage-et-piscine et annexe-brique-foncee sans aucune image agrandie > 1,1 (avant : 1,71 et 1,30-1,35), scrollWidth 0, normal et réduit, 4 tailles. |
| 11, 6 | F1 design, F3 | Fait. Héros au repos `annexe-05` ; `sizes` du héros calculé sur le recadrage cover (largeur du cadre × ratio du fichier, lu dans actifs.json brut), borné à l_max. | `apercu.png` recopié (capture 1440) ; sonde : héros non agrandi à 1440, 1366, 1024, 390. |
| 12 | F1 contenu | Fait. Récit et travaux des combles réduits à ce que montre la photo (étage habitable, palier ouvert sur la salle de bain à double vasque, avant la pose des sols) ; plus de fenêtres de toit ni de poutres promises. | `grep` dist combles : 0 « fenêtres de toit », 0 « parquet posé ». |
| 13, 7 | F2 design, F3 | Fait. Contact : « Bureau » et horaires dans la colonne des coordonnées ; « Avant d'envoyer » en trois conseils empilés (plus de case vide). | Capture 1440 `/contact/` (scratchpad). |
| 14 | F2 design | Fait. Pages service : « Ce que comprend le service » en deux colonnes dès 1024 (texte 5/12, liste 7/12) ; « Déjà réalisé » à deux vignettes en deux colonnes (piste ≤ 72rem, `sizes` adapté). | Sonde /services/interieur/ : sanitaire-08 non agrandi à 1440 (avant 1,30) ; renovation-01 1,34 (fichier source 800 px, flou au dossier, limite du dossier). |
| 15 | F2 contenu | Fait en partie (voir arbitrages) : bloc répété retiré. | `grep -c "Dans la même famille"` dist = 0. |
| 16 | F2 design | Non fait : harmoniser l'exposition demanderait des versions redressées des photos (table EXPOSEE) ; pas fait faute de budget de réponses. À reprendre. | — |
| 17 | F2 design | Fait. Accueil : déroulé en séquence verticale reliée (filet continu, repères, appel ambre sur Échange) à côté d'une photo de chantier (`exterieur-07`, chantier absent du reste de l'accueil). | Capture 1440 accueil (scratchpad). |
| 18 | F2 usabilité | Non fait (arbitrage). | — |
| 2 | F3 contenu | Fait. « chaque poste est chiffré à part » → « vous recevez un devis clair et détaillé » ; « on vous dit ce qui est faisable » → « nous vous conseillons » (mots des données). | `grep` dist. |
| 3 | F3 contenu | Fait. « Le volume est fermé » → « Le gros œuvre est terminé ». | `grep` dist. |
| 4 | F3 contenu | Fait par effet : les combles ne promettent plus que l'étage habitable ; leur place dans « Déjà réalisé » de Rénovation suit les services d'actifs.json (non changée). | — |
| 19 | F3 usabilité | Fait. Filtres des réalisations à la ligne en mobile. | Sonde : scrollWidth 0 à 390. |
| 20 | F3 design | Fait. Quatre travaux : 2×2 jusqu'à 1280, 4 colonnes au-delà. | Capture 1440 garage (4 colonnes). |
| 21 | F3 usabilité | Non fait (F3 hors budget). | — |
| 22 | F3 contenu | Fait. 404 : « Cette page n'existe pas ». | `grep` dist. |
| 23 | F1 design (R8) | En partie, par la structure : étapes reliées avec ombres portées, déroulé relié illustré, pages service et contact recomposées sans vides ; aucun effet ajouté. | Captures 1440 (scratchpad). |
| 8 | F3 technique | Inchangé : 14 page-pauvre (données maigres, rien n'est gonflé). | `qa/controle-revision.json`. |

## Contrôle
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` : **0 FAIL, 16 WARN** (page-pauvre 14, cliche-metier 1, phrases-copiees-accueil 1), `qa/controle-revision.json`. `apercu.png` recopié.
