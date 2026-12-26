# Révision final 3 · entreprise-generale-v3-d05 (26/12/2026)

Verdict recopié dans `JURY-final3.md`. Port 6368, mesures Playwright maison (`launch` du skill), contrôle final
`qa/controle-revision.json` : **0 FAIL, 20 WARN** (image-surdimensionnee 15 à ×2,0-2,1, page-pauvre 5).

## Arbitrages
- **Photo d'ouverture (F1 n° 14, F2 n° 4, F3 n° 9)** : la consigne du cahier (exterieur-04) était écartée parce que la carte
  « abords » de la rangée la montre ; exterieur-01 (trottoir) est jugée molle. Retenue : `recadrages/exterieur-08`, volume
  neuf en brique claire autour d'une cour pavée, nette, largeur_max 1600 (chantier maison-brique-claire : d03 l'ouvre sur
  une autre prise, exterieur-07 ; 2 accueils au plus par chantier respecté). `directions.json` à jour (photo, chantier,
  imagerie, grille 60/40, consigne « Critique tour 2 ») ; matrice : 0 FAIL, 1 WARN (« chantier en cours présenté comme
  réalisation » : aucune légende ne la présente comme finie, c'est le « Construire » du h1).
- **Couleur par famille sur les colonnes Construire / Rénover / Aménager (F2 n° 18)** : non appliquée. Le cahier dit
  « services crème sans teinte de catégorie » ; les teintes sont celles des matières des chantiers, pas des familles
  (le critique lit un code que le système n'a pas). Consigne du cahier avant F2.
- **Bloc « Comment se passe le chantier » adapté au service (F2 n° 20)** : non appliqué. La méthode du client est une
  seule méthode (`methode` des données) ; écrire un déroulé par service inventerait des faits. Fiches courtes : matière
  épuisée (WARN page-pauvre gardés, aucun remplissage).
- **Agrandir la photo de la séquence garage (F2 n° 19)** : bornée par garage-piscine-04 (largeur_max 600, format 1,78) :
  le cadre ne peut grandir sans peindre au-delà de la consigne. Étapes gardées à 30 svh.

## Corrections
| n° | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 11, 1 | F0/F1 | H1 coupé dans un mot | **fait** | `base.css` : `h1-h4 { overflow-wrap: normal }` (le body pose break-word) ; fiche ≥ 900 : h1 `min(t-xxl, 4,2vw)`, colonne photo 44vw de 900 à 1199. Mesure par caractère (Range) : 0 coupure dans un mot sur les 9 fiches × 12 largeurs (360 à 1440), scrollWidth = largeur partout |
| 12, 6 | F1/F3 | « Suivant » illisible au survol, transition au retrait | **fait** | `ChampTeinte.astro` : remplissage de teinte et texte `--sur` d'un seul coup, sans transition, spécificité au-dessus de l'état focus. Mesure 1440 et 1366 : survol crème sur brique, après clic crème sur pierre (150 et 750 ms), retrait à 20 ms encre sur crème : aucun état intermédiaire |
| 13, 3 | F1/F2 | 3e étape jamais active, photo jamais entière | **fait** | `Sequence.astro` : étape active = dernière dont le haut a passé 50 % ; `base.css` : réserve de 22 svh sous la liste. Balayage par 20 px, pas où l'étape i est active avec sa vue et le cadre entier sous l'en-tête : pierre 1440×900 [7, 15, 11], 1366×768 [5, 14, 8], 1280×720 [5, 13, 8] ; garage [21, 15, 16, 25] ; annexe foncée [15, 15, 19] |
| 14, 4 | F1/F2 | Héros trottoir | **fait** | exterieur-08 (voir Arbitrages) ; capture 1440×900, 1366×768, 390 : construction lisible, photo 864 × 745 à 1440 (cover ≤ 1600 px) ; `apercu.png` refait |
| 5 | F2 | « à transformer en habitation, abords compris » | **fait** | `d05.ts` : « Une ancienne grange en pierre et en brique, avant sa transformation. » (fait de PROJETS) |
| 2 | F2 | Photos agrandies (têtes de fiche, /services/ à 768) | **fait** | têtes : `sizes` = max(largeur de boîte, min(72vh, hmax) × format) aux trois plages ; `Services.astro` : 100vw sous 900. Mesure (rapport peint / fichier du srcset) à 1440, 1024, 768, 390 sur accueil, /services/, 9 fiches, un service : 0 agrandissement > ×1,08 ; reste renovation-03 sur la carte du registre à 768 et 390 (×1,3, fichier plafonné à 600 px) |
| 15 | F2 | Combles : aplat ocre sous la photo | **fait** | marge verticale du panneau `clamp(1.25rem, 3vh, 3.5rem)` : la bande ne dépasse plus la hauteur de la photo bornée (avant : bande 363 px, photo 336) |
| 16 | F2 | Chapô collé aux filtres | **fait** | `realisations/index.astro` : 36 px au-dessus des filtres |
| 17 | F2 | Filtre toiture sans lien visible | **fait** | `RangeeRealisations` (grille) : étiquette « service · Toiture, isolation et façade » sur les cartes filtrées par ce service secondaire |
| 18 | F2 | Couleur par colonne de famille | non fait | consigne du cahier (Arbitrages) |
| 19, 8 | F2/F3 | Séquences clairsemées | **en partie** | la réserve de fin ajoute du vide utile (étape 3 lisible) ; cadre garage borné par largeur_max (Arbitrages) |
| 20 | F2 | Déroulé identique | non fait | donnée unique du client (Arbitrages) |
| 21 | F3 | Double exposition | **fait** | fondu de la nouvelle photo 0,5 → 0,3 s |
| 22 | F3 | Vignettes 915 plus étroites que la colonne | **fait** | `width: 100%; justify-self: stretch` de 900 à 1199 |
| 23 | F3 | « Appeler » à 1024 | **fait** | `base.css` : le numéro reste affiché de 1024 à 1279 (contrôle : 0 FAIL chevauchement) |
| 7, 24 | F3 | Menu 390 sans les six services | non fait | `EnTete.astro` est un composant du socle : pas de version maison pour un F3 |
| 9 | F3 | Consigne exterieur-04 non mise à jour | **fait** | `directions.json` |
| 10 | F3 | WARN | **en partie** | 20 WARN gardés : ×2,0-2,1 à 390 (voisines, densité 2) et fiches sous 250 mots, matière épuisée |
| 25-28 | F1/F2 | R8, R2, R4, R10 | **fait en partie** | R2 : titres sans coupure ; R4 : bouton lisible, chaque étape montre sa photo ; R10 : le héros montre une construction neuve, la rangée reste variée ; R8 : bande des combles pleine, chapô détaché, numéro gardé ; sans ombre ni rayon (DESIGN.md) |
