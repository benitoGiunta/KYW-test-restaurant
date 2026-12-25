# REVISION-final3 · entreprise-generale-v2-d06 (JURY-final3, 25/12/2026)

Preuves : `scratchpad/entreprise-generale-v2-d06r3/pile.mjs` (état de la pile, débordement de chaque aplat, bas du bouton),
`bords.mjs` (photo plus étroite que son cadre), captures `a1440-0/-50`, `a1366-100`, `a390-0`, `fiche1440` ; contrôle final dans
`qa/controle-revision.json`.

## F1
| # | Correction | Fait | Preuve |
|---|---|---|---|
| 1 | Pile désactivée à 1440×900, 1440×800, 1280×800, 1366×768, 1536×864 | **Fait.** Héros resserré (sous-titre et phrase d'engagement 01 retirés du premier écran, h1 `min(5.25rem, 11.5cqi, 9.5svh)`, 8.5svh sous 860 px de haut) ; phrases des volets liées à la hauteur (`6svh`, `5.4svh` sous 860 px) ; aplats 02 à 05 sans la réserve d'onglet en bas (seul le premier est recouvert par l'onglet 02). | `pile.mjs` : PILE à 1440×900, 1440×800, 1280×800, 1366×768, 1536×864, 1024×900, 1024×768, 1920×1080 (avant : FLUX sauf 1024×900 et 1920×1080). 1280×720 reste en flux (aplat 05 dépasse de 16 px : repli voulu). Capture `a1440-50` : onglets 01 à 04 empilés. |
| 5 | Empilement des onglets à 1440×900 et hauteurs courantes (créativité) | **Fait** (même correction). Repli en flux inchangé pour le mouvement réduit. | idem |
| 4 | Bouton coupé et légende hors champ à 1440×900 | **Fait.** Bouton bas = 728 px (avant 915) ; la légende du héros s'arrête au-dessus de l'onglet 02 (bas 845 px, avant 967 sous l'onglet). | `pile.mjs`, `a1440-0` |
| 2, 8 | « Couleur du métier : … Sur le chantier » et « Cinq engagements de l'entreprise… » | **Fait.** Étiquette réduite à « Sur le chantier » (le lien « Le métier : … » reste) ; le sous-titre n'est plus affiché (il était exigé mot à mot par le cahier, mais le verdict calculé prime : noté ici). | grep dist : 0 occurrence |
| 3 | Mur de texte à 390/360 | **Fait.** Sous 900 px : h1, photo (20svh, 15svh sous 800 px de haut), un seul paragraphe (faits), bouton ; sommaire des métiers ensuite. | bouton bas 834/844 à 390, 767/780 à 360 ; capture `a390-0` |
| 9 | Photos qui s'arrêtent avant le bord de leur carte | **Fait.** Cartes métiers à 480 px max (au lieu de 320) ; la carte Extensions prend `PHOTO_SERVICE` (annexe-05 apparaissait deux fois à l'accueil et doit rester à 320) ; un cadre ne dépasse plus sa photo bornée (`.cadre:has(> img[data-borne=…])`) ; volets bornés sous 900 px : figure à `--lmax`. | `bords.mjs` sur l'accueil : 25 → 0 écart de cadre (reste la vignette annexe-05 de « Allez voir », bornée à 320 par consigne, cadre réduit à 320) |
| 6 | Fiches chantier = galeries avec une phrase | **Fait en partie.** Bloc « Ce qui a été fait » (Avant / Pendant / Résultat) tiré des sujets d'`actifs.json`, à côté de la photo de tête. Commune, année, durée, demande, contrainte : `null` au dossier et interdits par le cahier (aucune commune ni année) : non inventés, ajoutés à `a-demander-au-client.md`. | page-pauvre : 147 à 211 mots (avant 103 à 143) |

## F2
| Correction | Fait | Pourquoi / preuve |
|---|---|---|
| Garage petit en bas à droite (volet 03) | **Fait.** Volet 03 sur `garage-piscine-07` (même chantier, 1600 px, mur en blocs en élévation) : colonne pleine hauteur comme 01, 02, 05. Volets bornés restants (02 grange 500 px, 05 intérieur 640 px) calés en haut à droite. | capture ; consigne largeur_max tenue |
| Photo « Résultat » petite, deux tiers vides (fiches) | **Fait.** Photo de tête dans une colonne à sa largeur bornée (`min(--une, 58 %)`), récit à droite. | `fiche1440` |
| Avant/pendant/après en intercalaires même cadrage | **Non fait.** Aucune série vérifiée au même point de vue (leçon « faux avant/après ») ; le récit par étape tient l'intention. | — |
| Carte Rénovation seule ; Zone et Mentions en bleu métier | **Fait en partie.** Zone et Mentions sur un neutre `t-encre` (couleurs réservées aux métiers). Carte seule : déjà bornée à 40 rem, non recomposée. | — |
| Étapes après la section 05 en tableau beige | **Non fait** (budget) | — |
| Zone sans carte | **Non fait.** Communes des chantiers absentes du dossier ; carte des provinces seule jugée trop pauvre ; déjà demandé au client. | — |
| Entreprise : slogans, portrait, données légales | **Fait en partie.** BCE affiché une seule fois (« BCE et TVA », inscription BCE retirée de la liste). Portrait : aucun au dossier (demandé). Récit du parcours : non fait. | grep dist |
| Devis, colonne droite | **Fait.** « Qui lit votre demande : Eric Depasse, qui suit lui-même chaque chantier, lit votre demande et vous recontacte. » Délai de rappel absent du dossier : demandé au client. | grep dist |
| Description /mentions/ « de Entreprise » | **Fait** (`de()` : « d'Entreprise Depasse », élision correcte). | WARN meta-description-elision disparu |
| « pour mieux les réaliser » | **Non fait.** Engagement repris mot à mot de `engagements[]` (consigne du cahier : sans reformulation). | — |
| Logotype | **Fait.** Marque en onglet sapin à liseré ocre, sur deux lignes à 390 (plus d'ellipse). | capture `tete390` |
| Héros des pages services | **Non fait** (budget) ; à reprendre en finition. | — |

## F3
- BCE répété : fait. Photos sombres : non fait. 768 : titre agrandi (`min(4rem, 9cqi)`) et puces métiers masquées entre 600 et 899 px : fait.
- `sizes` de la grange : fait (`min(<lmax>px, 58vw)` sur la photo de tête des fiches). Phrase données personnelles : déjà dans `a-demander-au-client.md`.

## Contrôle
Après la dernière construction : **0 FAIL, 30 WARN** (`qa/controle-revision.json` ; avant 39 WARN) : page-pauvre 17, phrases-copiees-accueil 8, cliche-metier 5.
