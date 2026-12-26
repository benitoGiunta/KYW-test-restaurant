# Révision final3 · entreprise-generale-v3-d12 (26/12/2026)

Entrée : verdict calculé `JURY-final3.md` (A_REVISER, 6,75), `jury/final2/PREUVES.md`, `CRITIQUE.md`.
Sortie : build OK, `dist/gabarits/entreprise-generale-v3-d12/` élagué, **controle-gabarit 0 FAIL, 30 WARN**
(`qa/controle-revision.json` : page-pauvre 14, cliche-metier 13, image-surdimensionnee 2, phrases-copiees-accueil 1),
contrôle ciblé de la fiche combles après le dernier réglage : 0 FAIL. `apercu.png` recopié (héros changé).

## Arbitrages
- **F1 envoi du formulaire (#12)** contre la garantie du socle (`Formulaire.astro` : « aucun envoi externe branché, le
  succès ne simule jamais une réception ») et la charte de véracité : non appliqué. Le point d'envoi est déjà dans
  `client/a-demander-au-client.md` ; le site réel branchera l'adresse de réception.
- **Signature (#1, #15) contre « pas de CLS » du cahier** : la bande grandit (42 → 56 vh) sans changer de boîte : sa
  photo déborde en haut et en bas par-dessus les voisines (z-index, ombre). Le résumé reste visible au repos (#15 du
  critique) ; l'état actif agrandit la photo et remplit le lien. Le voile flou est supprimé : la photo s'arrête net au
  bord de l'aplat (texte et image séparés).
- **Avant/après de la grange (#22)** : le cahier n'autorise l'avant/après que sur une série vérifiée au même point de
  vue ; transformation-01/02/03 n'en sont pas une. Intention gardée : vues de séquence éclaircies, cadre commun.
- **Fiches racontées (#17)** : commune, durée, difficulté, solution sont `null` au dossier (déjà demandés au client,
  `a-demander-au-client.md` l. 46, 62, 72, 78) : rien d'inventé, bloc recomposé (voir #5).

## Corrections
| # | Niv. | Fait ? | Ce qui a été fait / pourquoi | Preuve |
|---|---|---|---|---|
| 11 | F1 | fait | Héros sur la maison en brique à baie cintrée (neuf-01, nette, menuiseries posées), cadre carré ≤ 760 px (44vw), cover sans agrandir (largeur_max 1200). Réalisations de l'accueil : maison, annexe bois, combles, garage, salle de bain, abords (2/6 dallage ou piscine au lieu de 3) ; la carte de la maison passe sur neuf-03 (jamais la photo du héros). | `a-1440.jpg`, `a-1366.jpg`, `a-390.jpg` ; grep dist : carte = neuf-03 |
| 12 | F1 | non fait | Arbitrage socle/charte ci-dessus. | `Formulaire.astro` l. 9-10 |
| 26 | F1 | fait (partiel) | R8 relief : section « Nos engagements » sur blanc cassé avec trois tirages blancs en relief (filet bleu 4 px, ombre) ; bandes actives avec ombre portée ; alternance franc / nuit / casse (séquence) / casse (engagements) / blanc / nuit à l'accueil. | `eng-1440.jpg`, `bandes-1440.jpg` |
| 1 | F2 | fait | Bande active : scène de 504 px pour une boîte de 378 px à 1440×900 (56 vh), une seule active, boîte inchangée. | mesure : `[1,378,504]` sur la 3e bande, `[0,378,…]` ailleurs ; scrollWidth 1440 |
| 2 | F2 | fait | Sous 700 px : une carte par ligne (photo carrée à gauche, nom, résumé, lien) ; résumé visible 6/6. | `bandes-390.jpg` |
| 3/14 | F2 | fait | « Nos six métiers en images » et la phrase sur l'interface retirés ; titre « Quel est votre projet ? » ; bouton « Nos services » remplacé par le téléphone. | `a-1440.jpg` |
| 4 | F2 | fait | `engagements[]` des données affichés (qualité du travail, écoute, présence sur le terrain), le bloc méthode retiré du devis. | `eng-1440.jpg` |
| 5 | F2 | fait | « Pour un projet semblable » en duo (titre / service) quand il y a une séquence ; galerie de moins de trois grandes vues en une rangée à hauteur commune (grandes et petites ensemble, sous leur largeur_max, éclaircies). | `garage-1440.jpg`, `combles-1440.jpg` |
| 13 | F2 | fait | Flèche en ligne après le dernier mot (insécable), lignes de 44 px régulières, une colonne sous 1024. | `a-1366.jpg`, `a-390.jpg` |
| 15 | F2 | fait | Voir #1. | `bandes-1440.jpg` |
| 16 | F2 | fait | Étapes en lecture empilée : cadre commun 4:3 (≤ 480 px), vues éclaircies (`brightness 1.1`). | `gabarit.css` |
| 17 | F2 | non fait | Données null (arbitrage). | — |
| 18 | F2 | fait | Filtres à la ligne sous 640 px, tous visibles. | `rea-390.jpg` ; scrollWidth 390 |
| 19 | F2 | fait | 390 : phrase, « Demander un devis » et téléphone sous le h1, puis filet et services ; photo 27 svh. | `a-390.jpg` |
| 20 | F2 | fait | Pages service : texte sur l'aplat bleu plein, photo dans un cadre à côté (variante `fiche` de `Tete`). | `svc-1440.jpg`, `svc-390.jpg` |
| 21 | F2 | fait | Vue des fondations (garage-piscine-04) intégrée à la séquence (« Fondations »). | `garage-1440.jpg` |
| 22 | F2 | partiel | Arbitrage cahier (série non vérifiée) ; vues éclaircies. | — |
| 27 | F2 | fait | R2 : un titre au lieu de titre + phrase mécanique, un seul bouton de section en moins au héros. | — |
| 28 | F2 | fait | R10 : voir #11. | — |
| 6 | F3 | fait | Cadre d'ouverture 518 → 634 px à 1440. | `a-1440.jpg` |
| 24 | F3 | fait | « Toutes les réalisations » en bouton secondaire (`RangeeRealisations`). | — |
| 25 | F3 | fait (filet) | Le filet s'arrête avant la gouttière ; horaires du contact non touchés (composant du socle). | `a-1440.jpg` |
| 7, 8, 9, 10, 23 | F3 | non faits | Coûtent plus d'une ligne (photos sources sombres, libellés des cartes, menu du socle). | — |

## Pièges
- La bande qui déborde de sa boîte demande `overflow-y: visible` : avec `overflow: visible` partout, la photo à
  `scale: 1.04` élargissait le document (scrollWidth 1469 à 1440) ; `overflow-x: clip` + `overflow-y: visible`.
- Captures pleine page : les images paresseuses (séquence, « À voir aussi ») restent vides, ce n'est pas un défaut.
