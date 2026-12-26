# Révision final2 · entreprise-generale-v3-d10 (26/12/2026)

Verdict calculé recopié dans `JURY-final2.md` (A_REVISER, note stricte 6,65). Rebuild par `scripts/build-site.mjs`, élagage,
`controle-gabarit` : **0 FAIL, 14 WARN** (16 avant : page-pauvre 15 → 12, image-surdimensionnee 1, cliche-metier 1),
`qa/controle-revision.json`. Mesures avant/après : script Playwright maison (`.logs/entreprise-generale-v3-final2-mesure-avant.log`
et `-apres.log`) : services visibles au premier écran, état de la bascule, facteur d'agrandissement des images, cadre de séquence.

## Arbitrages
- **Titres de colonnes (n° 13)** : « intituler les deux colonnes comme sur mobile » contredit la F1 R2 de la revue de collection
  (« Dehors »/« Dedans » écrits une fois). Règle v3 et F1 d'abord : la bascule, posée sur la rangée des têtes, reste le titre des
  colonnes en bureau ; seul l'état actif par défaut est appliqué. Sous 900 px, la même règle supprime maintenant le doublon (n° 7).
- **Photo du seuil 3:4 (n° 5)** : arbitrage de REVISION-collection.md maintenu (photo agrandie en largeur) ; à 390 la photo passe en
  16:9 bornée à 26svh pour remonter la liste (n° 14), ce qui l'éloigne encore du 4:5 du cahier : choix de R1/R12 (services d'abord).
- **Photo unique pleine largeur (n° 16)** : la photo prend toute la ligne mais reste bornée à sa `largeur_max` (600 px, photo floue
  des combles) : consigne du cahier, jamais une photo au-delà de sa largeur max.
- **Envoi réel (n° 18)** : maquette statique sans serveur et formulaire du socle intact : forme minimale demandée par le critique,
  « Copier ma demande » ajouté hors du composant (script de `Base.astro`).
- **Besoin, contrainte, résultat des fiches (n° 16)** : `contrainte`, `surface_m2`, `duree_mois`, `commune` sont `null` dans les données ;
  rien n'est inventé. À demander au client (déjà noté : phrases de contexte par chantier).

## Corrections
| # | Niveau | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 contenu | Déroulé des pages service | FAIT | `pages.ts` : « Décrivez ce que vous voulez changer… » (exemples.json visite-sur-place) et « Avant l'ouverture du chantier, mieux vaut avoir arrêté l'ordre des travaux… ; Eric Depasse est ensuite présent chaque jour sur place » (conseil + `methode`). grep dist : 0 « Vous venez avec », 0 « est fixé avant » |
| 2 | F2 design | `sizes` sous-estimés | PARTIEL | `sizes` des rangées, du registre, des héros intérieurs et des séquences recalés sur la mise en page. Accueil 768 : 2,97 → 1,34 max ; 1024 : 2,20 → 1,32. Restent les vues bornées par `largeur_max` ou floues (combles renovation-01/03 jusqu'à 2,6 à 1024 ; recadrage annexe-05 2,05 sur /services/extensions/ à 1440) : à borner par cadre (`:has(img[data-lmax])`) à la passe suivante |
| 3 | F2 contenu | Rénovation : cartes d'autres services | FAIT | les cartes de la page portent « Rénovation et transformations » (prop `service` de `RangeeRealisations`), chantiers tirés de `servicesDe` |
| 4 | F2 contenu | « compris » le plus court | FAIT | remplacé par le résumé du n° 12 |
| 5 | F3 design | Seuil en largeur, filets | ARBITRÉ | voir Arbitrages ; relief : plan mousse décalé sous la photo du seuil et des héros intérieurs (n° 22) |
| 6 | F3 design | Vide sous la séquence ; colonne Dedans | PARTIEL | séquence : voir n° 11 ; colonne Dedans non traitée (deux services seulement) |
| 7 | F3 usabilité | Doublon Dehors/Dedans < 900 px | FAIT | têtes de liste masquées visuellement quand la bascule existe (lecteurs d'écran gardés) |
| 8 | F3 usabilité | Barre de filtre à 390 sur la 1re photo | FAIT (non mesuré) | `scroll-margin-top` de la grille = en-tête + 4,5rem |
| 9 | F3 usabilité | « Demander un devis » sous le sous-titre | FAIT | bouton principal vers `#devis` + « Voir les réalisations » en secondaire (R2 : 1 + 1) |
| 10 | F1 contenu | Filtre sans Rénovation ; un service par chantier | FAIT | `servicesDe` (metier.ts) : principal + services cités par la moitié au moins des photos (≥ 2). Registre : `data-services`, filtre `~=` ; `filtre-renovation` présent ; bâtiment en pierre = toiture-façade + rénovation, combles = intérieur + rénovation, annexe foncée = extensions + neuf |
| 11 | F1 design | Une étape par écran, moitié vide | FAIT | cadre collant à hauteur utile (766 × 736 à 1440, 562 × 648 à 1024 ; 766 × 363 avant), photo centrée en `contain`, étapes 42svh (378 px à 1440) |
| 12 | F1 contenu | Sous-libellés fragments | FAIT | résumé de 3 à 6 mots par service tiré des `inclus` (« Terrassement, dalle, maçonnerie, ossature bois »…), identique au repos et actif (plus de suite dévoilée, plus de saut de texte) ; mesuré à 1440/1024 |
| 13 | F2 usabilité | Aucun état actif ; Dehors = allée | FAIT | `data-cote="dehors"` et `aria-pressed="true"` dès le HTML, vue Dehors = façade neuf-03, lien vers la maison à baie cintrée ; un clic choisit un côté (plus de retour à un repos neutre) |
| 14 | F2 design | 4e service coupé à 1024 ; 2/6 à 390 | PARTIEL | 1024×768 : 5/6 → **6/6** (h1 sur une ligne à 4vw dès 900 px) ; 768 : 2/6 → 4/6 ; 390 : **2/6 inchangé** malgré la photo à 26svh (h1 deux lignes, deux boutons, bascule) : à reprendre (liste avant la photo sous 600 px) |
| 15 | F2 design | Bandes beiges du cadre collant | FAIT | fond du cadre retiré, ombre portée par la photo (`drop-shadow`) : plus de bande visible |
| 16 | F2 contenu | Fiches pauvres ; photo orpheline | PARTIEL | photo unique en pleine ligne (bornée) ; page-pauvre 15 → 12 grâce aux étapes propres ; données null (voir Arbitrages) |
| 17 | F2 contenu | Déroulé identique, réponses évasives | FAIT | étape Échange propre à chaque service (6 phrases) en plus de l'étape Devis ; « Cela dépend du chantier » supprimé (grep 0), question de fin de chantier (exemples.json) à la place |
| 18 | F2 technique | Envoi par messagerie seule | FAIT (forme minimale) | bouton « Copier ma demande » après « Préparer », copie du corps du brouillon (presse-papiers) |
| 19 | F2 design | Photos sombres | FAIT | versions redressées (niveaux + gamma) dans `photos/exposees/`, servies par `Photo.astro` (actif d'origine gardé) : bâtiment en pierre 115/103/102 → 126/115/121 de luminance moyenne, annexe-04 111 → 120, renovation-03 98 → 116 ; les autres (≥ 118) gardées |
| 20 | F3 design | Traits verts verticaux | FAIT | filets du survol en cadre complet (4 côtés), photo resserrée de 0,75rem sur les 4 côtés |
| 21 | F3 usabilité | « 2 chantiers » sous l'en-tête | FAIT (non mesuré) | `scroll-margin-top` de `#filtres` |
| 22 | F1 design | R8 site cru | PARTIEL | relief par superposition maîtrisée : plan mousse décalé sous la photo du seuil, des héros intérieurs et des étapes ; cadres complets ; photos redressées. Pas de nouvelle section ni d'effet |
| 23 | F2 design | R2 trop de texte | PARTIEL | sous-libellés courts et uniques ; Dehors/Dedans une fois à toutes les largeurs |

`apercu.png` recopié (1440×900). Non vérifié par capture faute de budget de réponses : survol des cartes, bouton copier en situation, barre de filtre à 390.
