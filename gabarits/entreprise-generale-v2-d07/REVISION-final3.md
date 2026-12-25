# REVISION-final3 · entreprise-generale-v2-d07 « Maison en coupe »

Verdict : `JURY-final3.md` (A_REVISER, note stricte 6.9). Disque du conteneur à ~78 Mo libres : temporaires dans
/dev/shm/egv2-final3-d07/. Build OK (21 pages). Contrôle final : voir la ligne en fin de fichier (`qa/controle-revision.json`).

Mesure maison (`mesure.mjs`, 14 pages × 1440/1024/390) : largeur effective de chaque `img` (cover : max(l, h × ratio
naturel)) contre la plus grande largeur de son srcset (= min(source, largeur_max)). **Avant : 11 dépassements (dont
renovation-01 803/600, garage-piscine-04 799/600, transformation-08 1581/1200, exterieur-07 2136/1600) ; après : 0.**

| # | Niv. | État | Ce qui est fait / pourquoi, preuve |
|---|---|---|---|
| 1, 2 | F1/F2 | fait | `metier.ts` `plafondCadre()` : cadre plafonné à largeur_max (≤ 640) ÷ (ratio source ÷ ratio du cadre), ratio lu dans actifs.json brut (le chargeur ne garde pas `hauteur_source`). Appliqué à CarteRealisation, Cliche, cartes toiture ; étapes au ratio de la source (plus de recadrage) ; photo seule d'une galerie bornée à 40rem. Mesure : 0 dépassement (voir plus haut). |
| 3, 15 | F1/F2 | fait | /realisations/ « Toiture, isolation et façade » : cartes photo comme les autres sections (photos du service hors couvertures déjà montrées : grange en cours d'isolation → fiche, longère en brique → service). Plus de lien du nom de la section. Capture 1440 relue. |
| 4 | F2 | fait | Services : une seule galerie « Sur nos chantiers » = cartes des réalisations liées, puis seulement les photos de chantiers sans fiche liée (cause du doublon : exclusion par `vignette` alors que la carte montre `couverture`). Capture construction-neuve relue : 3 cartes + 1 photo, aucun doublon. |
| 5, 24 | F2 | fait | /entreprise/ : « L'équipe sur les chantiers » en trois colonnes égales (mesure : 3 sur une rangée à 1440 et 1024), chaque photo sous sa largeur_max. |
| 6 | F2 | fait | Accueil, bloc devis : dessin neutre (`actives={[]}`), cohérent avec « Choisir… ». |
| 7, 23 | F2 | fait | /entreprise/ : intro en clair (« La même équipe prend en charge chaque partie… »), chaque partie donne « Par exemple : » deux postes du service (au lieu de « Capacité enregistrée »), registres repliés renommés « Inscriptions à la Banque-Carrefour » et « Coordonnées officielles ». |
| 8, 19, 20 | F3/F2 | partiel | Fiches : étapes en deux colonnes (plus de zigzag), photo entière au ratio de la source ; ouverture : légende dans une colonne à droite de la photo bornée (la grille entière est occupée). Non fait : « même largeur pour toutes les étapes » : renovation-02/-05 ont largeur_max 200 (consigne), les agrandir violerait le cahier ; à remplacer par le client. |
| 9 | F3 | fait | « Les autres parties » : 5 en une rangée ≥ 1100 px, 6 en 3 + 3 (mesure 1440 : 5 ; entreprise/zone 3+3). À 1024 reste 2+2+1. |
| 10, 30 | F3 | fait | Étapes : l'état n'est affiché que lorsqu'il change (par rapport à l'ouverture puis à l'étape précédente). |
| 11 | F3 | fait | Carte de /zone/ : Wavre, Gembloux, Charleroi, Andenne, Dinant et leurs points retirés (absents des données) ; restent Namur, Malonne, provinces, rivières. |
| 14 | F1 | fait | Garage et piscine : couverture `garage-piscine-08` (piscine, `phase: fini`) sur l'index, les cartes services et l'accueil (« partie par partie ») ; groupe Gros œuvre : garage (fini) en tête. Capture /realisations/ relue. |
| 16 | F1 | fait | Accueil : encadré `.rappel` retiré (balisage ; le script n'agit plus sur rien), la fiche suit directement les boutons. |
| 17 | F1 | fait | Libellés des boutons : « Murs » → « Rénovation », « Dalle » → « Gros œuvre » (accueil, /realisations/, /devis/, fiches « Dans la maison : … »). |
| 18 | F2 | fait | Panneau Rénovation : neuf-03 (maison neuve) → transformation-02 (grange en cours d'isolation) avec transformation-04 (mur porteur). La même grange est aussi la grande photo « Rénovation » plus bas sur l'accueil : seule photo de rénovation nette ≥ 800 px disponible. |
| 21 | F2 | partiel | La partie choisie se détache de la maison (16 % de son axe de dépliage, 0,35 s, trait 2,5) sur tous les dessins ; fixe en mouvement réduit. Non fait : refonte de la géométrie de la dalle (volume entier) : hors plafond. |
| 22 | F2 | fait | /realisations/ : la carte seule d'une section reprend la carte commune (une colonne de la grille, même légende) ; le gabarit à part et la légende agrandie sont retirés. |
| 25 | F2 | non fait (cahier) | Commune, demande du client, durée : `null` au dossier et interdites par le cahier (DESIGN.md, consignes) ; déjà dans `client/a-demander-au-client.md`. Les vignettes de « Services liés »/« Autres chantiers » : non fait (plafond). |
| 26 | F2 | fait | Grilles : 4 cartes → 2 + 2, 3 cartes → 3 colonnes ≥ 900 px (mesure : exterieur 2+2, construction-neuve 3 à 1024 et 1440). |
| 27 | F2 | fait | Accueil 1440×900 mouvement réduit : dessin borné à 100vh − en-tête − 23rem ; bas des six boutons 917 → 866 px (< 900). |
| 28 | F2 | partiel | Carte de zone : libellés hors données retirés (moins de noms sur les traits) ; agrandissement et teinte non faits (plafond). |
| 12, 13, 29 | F3 | non fait | Plafond de réponses. |

Contrôle : premier passage 1 FAIL (debordement-horizontal /realisations/ @360 : carte seule passée en flex ligne, corrigée en grille une colonne, mesure scrollWidth 360) et 5 WARN image-surdimensionnee (sizes des étapes, corrigé en `min(l, 44vw)`).

**Contrôle final : 0 FAIL, 21 WARN** (page-pauvre 15, cliche-metier 3, phrases-copiees-accueil 3) → `qa/controle-revision.json`. Haut de l'accueil inchangé à 1440 (apercu.png non recopié).
