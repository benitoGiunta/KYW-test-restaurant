# Direction photo — Le D'Arville (D3)

Skill `design-imagery-photography`, appliquée avant le système. Inventaire produit par un script hors dépôt (`/tmp/…/d3/inventaire.py`, PIL : dimensions, luminance moyenne ; point focal relevé à l'œil sur planche contact ; largeur d'affichage maximale = largeur native / 1,2).

## 1. Inventaire
| Fichier | Dim. | Ratio | Sujet | Point focal (x,y %) | Lum. moy. | Larg. affich. max (natif/1,2) |
|---|---|---|---|---|---|---|
| 01-salle-tables.jpg | 2000×1334 | 1.50 | salle, table ronde centrale | 55,55 | 107 | 1666 px |
| 02-plat-assiette-noire.jpg | 2000×1333 | 1.50 | assiette noire vue du dessus | 45,45 | 84 | 1666 px |
| 03-plat-dressage-sauce.jpg | 2000×3000 | 0.67 | sauce versée sur l'assiette | 50,55 | 94 | 1666 px |
| 04-dessert-assiette-blanche.jpg | 2000×1333 | 1.50 | assiette blanche sur rondin | 55,40 | 96 | 1666 px |
| 05-terrasse-voile-rouge.jpg | 2048×1363 | 1.50 | voile rouge et bouddha de pierre | 30,30 | 110 | 1706 px |
| 06-jardin-salon.jpg | 2000×2944 | 0.68 | salon de jardin | 45,80 | 135 | 1666 px |
| 07-terrasse-bassin.jpg | 2048×1363 | 1.50 | façade brique et pont sur le bassin | 55,45 | 118 | 1706 px |
| 08-terrasse-table.jpg | 2048×1364 | 1.50 | table de terrasse | 45,50 | 89 | 1706 px |
| 09-batiment-etang.jpg | 2048×1363 | 1.50 | bâtiment brique, étang | 40,40 | 125 | 1706 px |
| 10-salle-bleue.jpg | 2000×1333 | 1.50 | vague bleue, tables | 60,45 | 81 | 1666 px |
| 11-terrasse-toile-blanche.jpg | 2048×1364 | 1.50 | tente blanche, tables | 50,60 | 127 | 1706 px |
| 12-table-lampe.jpg | 2000×2999 | 0.67 | table, mur de briques, lampe | 45,55 | 108 | 1666 px |
| 13-table-verres-terrasse.jpg | 2048×1364 | 1.50 | verres orange | 50,50 | 122 | 1706 px |
| 14-cuisine-dressage.jpg | 2000×3000 | 0.67 | mains qui dressent | 55,45 | 89 | 1666 px |
| 15-plat-bois-mise-en-bouche.jpg | 2000×1333 | 1.50 | deux bouchées sur bois | 45,45 | 84 | 1666 px |
| 16-chef-facade.jpg | 1024×1534 | 0.67 | chef devant l'enseigne | 55,45 | 76 | 853 px |
| 17-barabas-suite-orientale.jpg | 2048×1364 | 1.50 | suite orientale | 40,55 | 121 | 1706 px |
| 18-barabas-suite-glamour.jpg | 2048×1364 | 1.50 | suite glamour | 35,60 | 86 | 1706 px |
| 19-barabas-salle-petit-dejeuner.jpg | 2048×1363 | 1.50 | table du petit-déjeuner | 50,55 | 140 | 1706 px |
| 20-barabas-facade.jpg | 2048×1152 | 1.78 | façade Barabas | 55,55 | 140 | 1706 px |
| 21-barabas-piscine.jpg | 2048×1364 | 1.50 | piscine | 40,60 | 130 | 1706 px |
| 22-barabas-chambre-rouge.jpg | 2048×1364 | 1.50 | chambre rouge | 60,60 | 120 | 1706 px |

Constats : 18 paysages 3:2 (≈ 2000 px), 4 portraits 2:3 (dont le chef à 1024 px seulement → jamais plus de 853 px affichés), une 16:9 (façade Barabas). Traitement d'origine HDR de 2018 : ciels cobalt, verts acides, oranges saturés. Aucune photo d'hiver, aucune photo de nuit extérieure.

## 2. Direction photo (fixée avant l'usage)
- **Sujet** : le lieu habité par la table (tables dressées, salle bleue, terrasse au bord de l'eau) et les assiettes en gros plan. Pas de vue Barabas en héros : la villa est un à-côté.
- **Température** : chaude (lumière de lampe et de soleil bas), alignée sur le bois éclairé de la salle.
- **Contraste** : moyen-fort, mais **saturation ramenée** : les verts et le cobalt HDR sont calmés pour que les photos de jardin et de salle appartiennent à la même famille.
- **Profondeur** : faible pour les assiettes (sujet isolé), profonde pour le lieu.
- **Composition** : sujet décentré, zone calme du côté du texte.
- **Présence humaine** : mains et chef seulement (photos 14, 03, 16).
- **Pas de banque d'images.** Seules les 22 photos du dossier sont permises ; 9 sont utilisées.

## 3. Ratios (3 au total)
| Ratio | Usage | Remarque |
|---|---|---|
| **21:9** | héros desktop (≥ 900 px) | recadré dans le 3:2 natif, en suivant le point focal (`object-position`) |
| **3:2** | photos de support paysage, bande pleine largeur intermédiaire | ratio natif, jamais étiré |
| **2:3** | photos de support portrait **et héros mobile (< 900 px)** | `<picture>` avec recadrage par viewport : le héros mobile est un recadrage 2:3 centré sur le point focal |

Aucun 4:3, aucun 1:1, aucun 16:9 affichés. Toute image passe par `aspect-ratio` + `object-fit: cover` (aucun étirement, aucun bandeau noir).

## 4. Traitement commun (noté dans DESIGN.md)
« Voile du lambris » :
- sur toutes les photos : `filter: saturate(.82) contrast(1.04)` (calme le HDR sans le dénaturer) ;
- **sous texte uniquement** : dégradé bleu nuit `#0f2a47` de 82 % à 0 % depuis le bord du texte (pas de texte sur photo nue) ;
- fond de chargement des cadres = bleu nuit `#0f2a47` (couleur de repli, aussi pour l'erreur) ;
- pas de grain, pas de duotone : les assiettes doivent rester appétissantes.

## 5. Héros et affectation (une photo au plus une fois par page, jamais sur deux héros)
| Page | Héros (1) | Supports | Substitut graphique |
|---|---|---|---|
| Accueil | **10-salle-bleue** (l'objet directeur lui-même ; la vague de la photo se prolonge dans la vague SVG de la page) — point focal 60/45, texte à gauche sur la zone sombre | 04-dessert-assiette-blanche (3:2), 14-cuisine-dressage (2:3), 09-batiment-etang (3:2, bande) | vague (séparateurs) |
| La carte | **02-plat-assiette-noire** — point focal 45/45 | 15-plat-bois-mise-en-bouche (3:2, à côté des menus), 03-plat-dressage-sauce (2:3) | vague comme frontière entre « carte » et « menus » ; desserts sans photo → aucune image inventée |
| La maison | **07-terrasse-bassin** — point focal 55/45 | 16-chef-facade (2:3, ≤ 853 px), 01-salle-tables (3:2), 19-barabas-salle-petit-dejeuner (3:2) | — |
| Infos pratiques | **12-table-lampe** en 2:3 en colonne sur desktop / recadrée 3:2 sous 900 px — point focal 45/55 | aucune (page utilitaire) | plan d'accès : pas de carte tiers → bloc adresse sur fond lambris avec la vague |

Contrôle « jamais sur deux héros » : 10, 02, 07, 12 sont quatre fichiers différents ; aucun n'est réutilisé ailleurs comme support. 09 (support accueil) n'est pas un héros.

Largeurs d'affichage maximales respectées : héros à 1440 px (≤ 1666/1706 px) ; 16-chef-facade limité à 420 px de large ; portraits 2:3 ≤ 560 px.

## 6. Placeholders
Cadres à ratio réservé (`width`/`height` + `aspect-ratio`), fond bleu nuit, `loading="lazy"` sauf héros (`eager`, `fetchpriority="high"`). Alt textuels courts et contextuels ; décor (vague) `aria-hidden`.
