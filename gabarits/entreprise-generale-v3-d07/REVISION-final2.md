# Révision final 2 — entreprise-generale-v3-d07 (verdict JURY-final2 : A_REVISER, 7,0)

## Arbitrages
- **Combles (F1 « meilleure photo en grand ») contre la consigne du cahier « photos floues jamais en grand / jamais au-delà de largeur_max »** : F1 l'emporte sur la forme, la consigne sur la taille. renovation-03 (vue finie) ouvre la fiche, éclaircie par filtre CSS, à sa largeur_max (600 px) ; les trois autres en carrés de 194 px (≤ 200 px, leur largeur_max) ; la coupe redevient un repère (11 rem) sous le service.
- **« Bloc résultat » (F2) contre F1 « en_cours présentés comme finis »** : le second temps du récit s'intitule « À la fin du chantier » seulement si la fiche a une vue `fini` (annexe bois, abords, salle de bain, garage, terrasses, combles), sinon « Sur les dernières photos » (annexe brique, maison brique ; grange en séquence). Commune et durée null : non écrites, déjà demandées au client (`a-demander-au-client.md`, point 1).
- **Séquence grange (F2 « deux rangées photo + légende ») contre R5 (progression = `Sequence.astro`, jamais une grille de phases)** : composant gardé, mise en page reprise (photo | légende centrées).
- **Formulaire (F2/F3 envoi direct)** : composant du socle, envoi réel hors gabarit (aucun service d'envoi au dossier) : non fait.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Récits inventés (`data/travaux.ts`, R) | **fait** : récit en deux temps, uniquement texte des données et sujets d'actifs.json ; plus aucune contrainte ni intention | `grep "il fallait\|devait\|imposait"` = 0 dans src |
| 2 | F1 | en_cours présentés comme finis | **fait** : « Le résultat » retiré (annexe brique : « Sur les dernières photos… ouvertures encore sans menuiseries ») ; séquence grange titrée « Du départ aux travaux » | `grep -rn résultat src` : seulement des commentaires |
| 3 | F1 | « En photos » disparates (R8) | **fait** : vignettes floues/≤ 320 px retirées de la galerie ; grille à ratio 4:3 unique, sans largeur par case ; 6 vues = 3 × 2 ; le recadrage vertical de la vue de tête (direct-2593) n'est plus répété | maison brique et annexe brique : 4 cases 646×485 ; annexe bois : plus de bande vide |
| 4 | F2 | Séquence grange, moitié droite vide | **fait** : photo (500 px, largeur_max) et légende (30 rem) centrées, en mouvement normal et réduit | 1440 réduit : photo x198 w500, titre x762 w480 ; normal : cadre x198, étape x762 |
| 5 | F3 | Vignettes de tête combles | **fait** (voir arbitrage) | tête 600 px + 3 × 194 px |
| 6 | F3 | Accueil épinglé, quart bas vide | **fait** avec #11 | |
| 7 | F3 | Voisines du même service | non fait : le code prend déjà le même service d'abord, puis complète (peu de matière par service) | |
| 8 | F3 | Envoi par messagerie | non fait (socle) | |
| 9 | F3 | 11 pages sous le seuil | non fait : matière absente ; 12 WARN page-pauvre | controle-revision.json |
| 10 | F1 | Combles : dessin en visuel principal | **fait** | capture 1440 : photo éclaircie en grand, carrés réguliers |
| 11 | F2 | Accueil : vide sous la scène épinglée, bande avant Réalisations | **fait** : scène centrée verticalement, coupe jusqu'à 100vh − 13 rem, photo du panneau ≥ min(22 rem, 100vh − 30 rem), course 149 → 120 vh, padding bas retiré | 1440×900 : scène 220-756 (était ~255-721 haut calé) ; 1366×768 : 186-658, épinglage gardé |
| 12 | F2 | Services en 3 colonnes étroites ≥ 1366 | **fait** : catégorie en marge, deux services par ligne, titres en --t-l (30 px), deux lignes au plus | capture 1440 |
| 13 | F2 | 390 : panneau ouvert sur trois écrans | **non fait** (plafond de réponses) : à reprendre (six noms fermés au chargement sous 900 px) | |
| 14 | F2 | Héros des pages service sans photo | **fait** : photo de chantier du service dans le héros (4:3, 630 px à 1440), la coupe passe en repère dans la section « repère » | `.service__tete img` 630 px |
| 15 | F2 | Bâtiment en pierre : vide central | **fait** avec #4 | |
| 16 | F2 | Pas de résultat raconté | **fait** : section sable en duo « À la fin du chantier » / « Sur les dernières photos » + « Avant un chantier semblable » | titres h2 relevés sur 4 fiches |
| 17 | F2 | Registre 390 : filtres empilés | **fait** : filtres en bande défilante (min-width 0), dessin 11 rem | 390 : première carte à y 811 < 844, scrollWidth 390 |
| 18 | F2 | Formulaire qui prépare un e-mail | non fait (socle, voir arbitrage) | |
| 19 | F2 | « Qui suit le chantier » | **fait** : un paragraphe tiré des données (« Eric Depasse (fondateur, bachelier en construction, présent sur chantier), avec deux ouvriers qualifiés et un apprenti. »), section papier ; photo d'équipe absente, demandée au client | |
| 20 | F3 | Mini-dessins illisibles | fait en partie : repère des fiches 7,5 → 11 rem ; contact non repris | |
| 21 | F3 | FAQ en retrait | **fait** : enveloppe commune, mesure bornée sur les enfants | x du h2 FAQ = x du h2 équipe = 64 |
| 22 | F3 | Deux chantiers sur trois colonnes (services) | non fait (budget) | |
| 23 | F3 | Mouvement réduit 1024 : dernière entrée active | non vérifié (sélecteur de mesure inopérant ; budget) | |
| 24 | F1 | R8 site cru | **fait** : ombre portée douce sur photos, cartes, panneau et séquence (`--ombre-photo`), alternance fond / sable / papier / ardoise sur l'accueil (équipe en papier) | captures 1440 |

## Fin
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` : **0 FAIL, 13 WARN** (12 page-pauvre, 1 cliche-metier) → `qa/controle-revision.json`.
- 390 : scrollWidth 390 sur accueil, registre, combles, grange, service. `apercu.png` recopié (haut de l'accueil changé).
- Reste pour la passe suivante : #13 (panneau mobile), #22, #23, mini-dessin du contact.
