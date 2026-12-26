# Révision finale 3 · entreprise-generale-v3-d13 (26/12/2026)

Verdict calculé : A_REVISER, note stricte 6,66 (JURY-final3.md). Preuves : sonde Playwright
(`<scratchpad>/entreprise-generale-v3-final3-d13/sonde.mjs` : accueil à 1366×768, 390×844, 360×740 ; étape budget via
`?travaux=renovation` ; déroulé à 1440 ; contact au survol ; fiches pierre et combles à 768), greps dans `dist/`,
`qa/controle-revision.json`.

## Arbitrages
- **R8 (F1) contre F3 n° 19 (liste à filets)** : R8 se corrige par la structure et le relief, pas par un effet. Relief
  posé sur les plans (dégradé de lumière sur la nuit, arête claire/sombre des blocs, ombres portées des photos de
  services, rangées et cartes) ; les cases « champ » deviennent une liste à filets (plus professionnelle, pas plus plate :
  les plans portent le relief).
- **F2 n° 10 « recadrer en pleine largeur »** : transformation-03 (portrait, largeur_max 500) et renovation-01
  (largeur_max 600) ne s'agrandissent pas au-delà de leur largeur_max (consigne du cahier). La bande vide à 768 est
  supprimée en posant la photo à côté du titre de 640 à 899 px ; les vues de tête restent les plus abouties disponibles
  (transformation-02 est bâchée, renovation-03 « faible lumière », phase vérifiée dans actifs.json). Exposition relevée en
  CSS (luminosité 1,16, contraste 1,08) sur les photos de ces deux fiches seulement.
- **F2 n° 16 (besoin, contrainte, résultat)** : `contrainte`, `commune`, `duree_mois`, `surface_m2` sont `null` pour
  toutes les réalisations : rien n'est inventé. À demander au client (besoin de départ, contrainte, durée, commune par
  chantier). Non fait.
- **F3 n° 4 (envoi par messagerie) et n° 8 (h1)** : arbitrages antérieurs gardés (maquette statique, Formulaire du socle ;
  h1 de la révision 2).
- **F1 n° 9, libellé « Devis gratuit »** : demandé mot pour mot par le critique ; il fait passer `cliche-metier` de 1 à 2
  WARN (« devis gratuit » est aussi dans les données). Gardé : la lecture en 5 s prime.

## Corrections
| n° | Niveau | Fait | Preuve |
| --- | --- | --- | --- |
| 9 | F1 usabilité | Fait. Question 1 « Devis gratuit : quels travaux ? », bouton « Demander mon devis » ; la phrase sur l'e-mail n'apparaît plus qu'au récapitulatif (`mode.hidden = i !== dernière`). Contact reçoit la même question. | Sonde : `suiv` = « Demander mon devis », `mode` caché à 1366/390/360 ; grep dist accueil et contact. |
| 24 | F1 design (R8) | Fait par le relief et la structure (voir arbitrages), aucun effet ajouté. | `d13.css` › « Révision finale 3 ». |
| 1 | F2 design | Fait. Montants avec insécables (groupes de chiffres et « € »), donc aussi dans le récapitulatif et le brouillon. | Capture budget 1366 : chaque montant sur une ligne ; `od -c` dist : U+00A0. |
| 10 | F2 design | En partie (arbitrage) : exposition, photo à côté du titre à 768. | Sonde 768 : scrollWidth 768, photo 317 px à côté du titre. |
| 11, 3 | F2 / F3 usabilité | Fait. Sous 1024 px, la photo ne reste qu'à la première question (`[data-etape]:not([data-etape='0'])`). | Sonde : `display: none` à l'étape 3 à 390 et 360. |
| 12 | F2 design | Fait. Libellés en sans serif 600 alignés à gauche, toute la demande dans une colonne à gauche (titre, réponses, navigation) ; lien « Voir les services » retiré de la demande. | Capture budget 1366 ; grep « Voir les services » accueil = 0. |
| 13 | F2 créativité | Fait. Photo légendée par le chantier montré, lien vers sa fiche quand elle existe (sinon le sujet court) ; composant `PhotoDemande.astro` partagé : même échange de photo sur Contact (survol, focus, choix, donc au toucher). | Sonde : légende « Annexe bardée de bois et terrasse » ; Contact au survol : « Annexe en brique foncée ». |
| 14, 6 | F2 / F3 design | Fait. Déroulé à gauche (titre au fer à gauche), photo à droite à la hauteur exacte de la séquence (cover). | Sonde 1440 : séquence 479 px, photo 479 px ; agrandissement 1,17. |
| 15 | F2 contenu | Fait. Sous le h1 : « Eric Depasse, bachelier en construction, est chaque jour sur le chantier. Entreprise fondée en 2010. » (equipe, faq, entreprise.fondee). | Sonde : ligne finie à 314 px (1366) et 248 px (390), bouton dans l'écran (714/768, 825/844). |
| 16 | F2 contenu | Non fait (données null, voir arbitrages). | — |
| 17 | F2 usabilité | Fait. Sous 480 px : nom sur une ligne, « Appeler » et « Menu » en icônes de 44 px (texte gardé pour les lecteurs d'écran, croix à l'ouverture). | Sonde : nom 18 px de haut à 390 et 360, scrollWidth = largeur ; contrôle 0 navigation-hors-ecran. |
| 2 | F3 usabilité | Fait. Surface et budget en deux questions (7 segments). | Capture budget 1366. |
| 5 | F3 design | Fait par le n° 10 (tête en deux colonnes de 640 à 899). | Sonde 768. |
| 19 | F3 design | Fait (liste à filets). Intertitres de catégories non touchés. | — |
| 21 | F3 design | Fait. Filtres aérés, défilement horizontal sous 640 px. | Contrôle : 0 débordement. |
| 7, 18, 20, 22, 23 | F3 | Non faits (hors budget de réponses). | — |

## Contrôle
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` : **0 FAIL, 17 WARN** (page-pauvre 14, cliche-metier 2,
  phrases-copiees-accueil 1), `qa/controle-revision.json`. `apercu.png` recopié (capture 1366×768 de l'accueil).
- Reste vu à la sonde : avec `?travaux=renovation`, la photo garde la vue de repos tant qu'aucune réponse n'est survolée
  (F3, à reprendre).
