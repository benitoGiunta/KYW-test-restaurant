# REVISION-1 · entreprise-generale-v3-d11 (Panneau de chantier)

Verdict d'entrée : A_REVISER (note stricte 6,55 ; 8 F0/F1 ; 4 F2 design/usabilité). Session reprise après une
interruption : la plupart des corrections étaient déjà dans `src/` (fichiers modifiés après JURY-1.md) ; elles ont été
re-mesurées une par une avant d'écrire ce bilan. Ajouts de cette reprise : section « Inscrite et déclarée » condensée,
bouton sorti du déroulé des services, case gauche du panneau devis remplie.

## Arbitrages
- Photos floues (renovation-01, transformation-03, garage-piscine-04) : consigne du cahier « jamais au-delà de
  largeur_max » gardée contre l'agrandissement. La photo de tête est bornée à sa largeur_max (600 / 500) dans une case
  qui se resserre ; garage-piscine-04 (panorama 2,7:1) est montrée entière (`object-fit: contain`) dans la séquence.
- Pages chantier maigres (commune, année, durée, contrainte, solution demandées) : données `null` au dossier, rien
  n'est inventé. Ajout à `client/a-demander-au-client.md` ; la page gagne la séquence de phases et des légendes réelles.
- Envoi réel du formulaire : aucun point d'envoi au dossier. Garanties du socle gardées (mailto), avec copie du texte et
  repli téléphone en bouton ; point d'envoi demandé au client.
- R5 : Sequence.astro posée là où il y a au moins trois photos de phases ; le parti M1 (sans mouvement) est respecté par
  la lecture statique en mouvement réduit.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Étiquettes d'état (grange « En cours », combles « Terminé ») | fait | batiment-en-pierre : « Avant travaux : la grange », « En cours : l'isolation », « En cours : le parement » ; combles : renovation-03 sans état ; ordre avant / en cours / sans état / terminé (`rangEtat`) |
| 2 | F1 | combles : photo de tête floue à 1184 px | fait | renovation-01 mesurée à 600 px (= largeur_max) à 1440 |
| 3 | F1 | grange : état « En cours » sur l'avant travaux | fait | voir 1 |
| 4 | F1 | Héros : gravats en image molle | fait | annexe-05 (annexe bardée de bois, terrasse) en tête de l'accueil, capture 1440 |
| 5 | F1 | En-tête de l'accueil sans téléphone ni devis | fait | 1440 : « 0479 25 26 16 » + « Demander un devis » ; 390 après défilement : « Appeler », « Devis », « Menu » |
| 6 | F1 | Vitrine en tableau à vignettes | fait | 9 grandes cartes photo (367 px à 1440, 341 à 390), filtres gardés |
| 7 | F1 | Services sans photo | fait | vignette par service sur /services/ ; photo dans le panneau de tête de chaque fiche (capture extensions 1440) |
| 8 | F1 | R8 site cru | fait | panneaux à double filet et ombre portée (`0 22px 40px -22px`), plans de fond alternés sable / crème / nuit, photos dans tous les premiers écrans |
| 9 | F2 | grange : transformation-03 agrandie | fait | 500 px (= largeur_max) |
| 10 | F2 | Phases en grille au lieu de Sequence (R5), garage à rebours | fait | Sequence sur garage-et-piscine (terrassement → fondations → dalle → élévation → terminé), maison-brique (4), annexe-brique (4), batiment-en-pierre (3) |
| 11 | F2 | « Inscrite et déclarée » en pavé | fait | une phrase en gras (BCE, TVA, ONSS), le n° en libellé, les capacités du dossier en liste courte (capture `#entreprise`) |
| 12 | F2 | Grilles à moitié vides, FAQ étroite | fait | `panneaux--peu` (1-2 cartes : auto-fit, carte seule à 46rem), repères en auto-fit, FAQ d'une question sur toute la largeur |
| 13 | F2 | Formulaire mailto sans repli | fait en partie | « Copier le texte », phrase « Sans messagerie sur cet appareil… », bouton « Appeler le 0479 25 26 16 » ; envoi réel non fait (pas de point d'envoi au dossier) |
| 14 | F2 | Bloc Échange / Devis / Chantier identique, bouton dans l'étape 1 | fait | retiré des réalisations ; sur les services, étapes propres au service (`etapesService`) et 0 bouton dans `.deroule` (mesure) |
| 15 | F2 | Pages chantier maigres | non fait | données null (arbitrage) ; WARN page-pauvre restant sur 7 réalisations |
| 16 | F2 | Registre absent des réalisations (créativité) | fait | filtres « Travaux » par les trois verbes + service, verbe en libellé sur chaque carte et fiche, séquence avant / en cours / terminé |
| 17 | F3 | Survol des services | fait | filet intérieur violet (`box-shadow: inset 0 0 0 3px var(--c-accent)`) |
| 18 | F3 | Ordre mobile | fait | 390 : h1 (112) → Travaux → photo (897) → pied du panneau (1154) |
| 19 | F3 | Longueurs sous le cahier | non fait | même cause que 15 (12 WARN page-pauvre, aucun FAIL) |
| 20 | F3 | « Sur nos chantiers » d'autres services | fait | phrase « Certains de ces chantiers sont rangés sous un autre service… » quand c'est le cas |
| 21 | F3 | Case gauche du panneau devis vide | fait | liste « Utile pour chiffrer, si vous les avez » (capture 1440) |
| 22 | F3 | annexe-08 / annexe-01 floues en galerie | fait | galerie d'annexe-bois-terrasse : direct-2593 seule |
| 23 | F3 | /contact/ phrases copiées | non fait | notes du Formulaire du socle (WARN phrases-copiees-accueil 1) |
| 24 | F3 | Photos principales sombres | fait | `tete-photo--sombre` (luminosité 1,22) |
| 25 | F3 | Colonne Type = Service | fait | tableau remplacé par les cartes |
| 26 | F3 | BCE dans le héros | fait | absent du panneau d'accueil |
| 27 | F3 | Téléphone en lien texte dans le menu 390 | fait | bouton principal « Appeler le 0479 25 26 16 » dans le menu ouvert |

## Contrôle
`controle-gabarit` complet après le dernier build (20 pages) : **0 FAIL**, 13 WARN (page-pauvre 12 : réalisations
133-221 mots et services 165-232, données manquantes ; phrases-copiees-accueil 1 : /contact/, socle). Aucun débordement
à 1440 ni à 390. `apercu.png` : haut de l'accueil inchangé par cette reprise (copie du 26/12 03:22 gardée).
