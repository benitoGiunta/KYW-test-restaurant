# Révision finale d03 « Index des réalisations » (revue de collection, 24/12/2026)

Source : `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md`, section 7 « d03 », et défauts communs 1, 2 et 5.
Preuves : `qa/revision-collection/` (captures avant/après, `mesures.log`), contrôle dans `qa/controle-revision.json`.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Méta-discours retiré : « Encore visible sur le chantier », « N vue(s) finie(s) sur N », « Travaux finis, d'après les photos », « En cours au moment des photos », « Première étape photographiée », « la vue finie d'abord » (description des fiches). | fait | `grep -rlE "Encore visible\|vues? finies? sur\|après les photos\|moment des photos\|photographiée\|vue finie" dist/gabarits/entreprise-generale-v2-d03` : 0 fichier (avant : l'accueil et les 9 fiches). |
| 2 | F0 contenu | État vérifié photo par photo (`actifs.json` : `phase` et `type`). | fait | Accueil : 7 « Terminé », 2 « En cours » (avant : 9 « En cours »). |
| 3 | F1 design | Fiches en 1440 : rangée d'ouverture pleine largeur, vues remplies. | fait | 27 mesures (9 fiches à 1440, 1024 et 390) : rangée remplie à ±1 px de la largeur de `.large` ; 0 débordement ; mouvement normal = réduit. |

## 1. Méta-discours
- `voix.ts` : `etatDe` ne donne plus de compte de vues (`detail: null`) ; `recitDe` ne renvoie plus `reste` et retire de
  chaque phrase les fragments d'inachevé (« abords en terre », « sol brut », « film de protection »…).
- `[slug].astro` : les intertitres du récit deviennent « Au départ » / « Première étape », « Travaux réalisés »,
  « Étapes du chantier ». Ils décrivent l'ouvrage, pas les photos.

## 2. État « en cours »
Cause (défaut commun 2) : une vue d'ouvrage posée (salle de bain, piscine, grange) était marquée `en_cours` dans
`actifs.json` à cause du sol brut ou des abords en terre, et une réalisation ne passait à « Terminé » que si TOUTES ses
photos étaient finies. Or les photos de gros œuvre sont des étapes, pas l'état final.
- Règle : une réalisation est terminée si au moins une de ses vues est finie (`phase: fini`) ou si son sujet dit
  « rénovée » (grange). Le suffixe « , en cours » ne s'ajoute plus qu'aux photos de type `chantier`. Le chargeur porte
  maintenant le champ `type` d'`actifs.json`.
- Détail, photo par photo :
  - terrasses : terrasse-01/02/03/05 finies → Terminé ;
  - annexe bois : annexe-05 et annexe-08 finies → Terminé ;
  - annexe brique : 5 vues `en_cours` (gros œuvre, menuiseries non posées) → **En cours** (vrai) ;
  - maison à baie cintrée : neuf-01/03/07/02 « menuiseries posées » mais abords en terre et film de protection, aucune vue finie → **En cours** (vrai) ;
  - grange : transformation-03 « Grange rénovée » → Terminé ;
  - abords en pierre bleue : exterieur-01/04/05 finis → Terminé ;
  - salle de bain : sanitaire-04 finie, les 3 autres sont des vues posées (sol en panneaux bruts) → Terminé, sans « en cours » sur leurs légendes ;
  - garage et piscine : garage-piscine-08 finie → Terminé ;
  - combles : renovation-03 finie → Terminé.
- Le titre « Neuf réalisations » reste juste : il compte des réalisations, sans prétendre qu'elles sont toutes finies.

## 3. Fiches en 1440
Avant : photo de tête de 760 × 400 px dans les colonnes 1 à 7, récit à droite sur moins de la moitié de la hauteur
(garage : 230 px de texte contre 400 px de photo), galerie dessous, et la photo d'intérieur agrandie à 1369 px malgré
le plafond de 640 px du cahier.

Après :
- La rangée `.chantier__rangee` occupe toute la largeur de `.large`. Les vues y ont la même hauteur (`flex: ratio`),
  et cette hauteur est bornée à l'écran sous l'en-tête.
- La composition se calcule au build : la vue de tête est seule si sa largeur maximale couvre la rangée. Sinon, on
  prend la combinaison de 1 à 4 vues qui remplit la rangée avec la plus grande hauteur, sans dépasser la largeur
  maximale d'aucune vue, et en laissant au reste de quoi remplir sa propre rangée.
- Le récit passe dessous, en colonnes auto-fit.
- La galerie respecte enfin `--max` : une photo d'intérieur ne dépasse plus 640 px.
- Mesures à 1440 (image, largeur × hauteur) :
  - pleine largeur, 1369 px : terrasses 768 px, annexe bois 746 px, annexe brique 768 px, abords 768 px, garage 720 px ;
  - plusieurs vues : maison 2 × 678 × 509 ; grange 278 + 278 + 788 × 419 ; salle de bain 4 vues × 272 ; combles 4 vues × 284.
- La hauteur des intérieurs (salle de bain, combles) est bornée par les 640 px du cahier et par des largeurs
  maximales de 200 à 700 px. La rangée est remplie, mais les photos ne peuvent pas être plus grandes sans violer le
  cahier.
- À 390, les vues s'empilent à pleine largeur (bornées à `--max`). La hauteur des fiches à 390 ne monte pas, voire
  baisse (garage 3250 → 3294, terrasses 3737 → 3738, salle de bain → 3337).

## Fin
- Build : `scripts/build-site.mjs gabarits/entreprise-generale-v2-d03`.
- Contrôle : **0 FAIL**, 22 WARN (page-pauvre 17, cliche-metier 3, formulaire-envoi-rempli 1, phrases-copiees-accueil 1), 142 s.
- `apercu.png` recopié : l'état de la ligne 01 de l'accueil est passé de « En cours · 4 vues finies sur 5 » à « Terminé ».
