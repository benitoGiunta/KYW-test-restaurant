# REVISION-heros · entreprise-generale-v2-d05 « Ton sur ton »

Source : `data/portfolio-entreprise-generale-v2/heros/tour-1/HEROS.md`, paire 1 (d05 / d08, bouge d05). Correction de
diversité : d05 revient à sa propre matrice (`directions.json` : `photo_ouverture` exterieur-04, `chantier_ouverture`
abords-pierre-bleue, `fond_percu` évolutif). Aucun champ de la matrice ne change ; `matrice-diversite.py
entreprise-generale-v2` relancé quand même : 15 directions, 0 FAIL, 1 WARN (celui de d03, sans lien avec d05).

| Correction demandée | État | Comment | Preuve (avant → après, 1440 × 900) |
|---|---|---|---|
| Ouvrir sur la tuile « Pierre bleue » (exterieur-04), qui devient la plus grande | fait | `index.astro` : Pierre bleue en premier ; grille `1.75fr 1fr 1fr` à partir de 800 px ; bande de 50 svh (au lieu de 40) en 390 | tuiles : brique 418×428, pierre 418×428, bois 418×428 → pierre x=80 585×428, brique 334×428, bois 334×428 ; 390 : pierre 357×338 en 2e → 357×416 en 1re |
| Tuile « Brique » : exterieur-08 au lieu d'annexe-03 | fait | volume neuf en brique claire, « en cours » (phase des actifs). Ce chantier (maison-brique-claire) n'a pas de fiche de réalisation : la tuile mène au service « Construction neuve et gros œuvre » (service de la photo, teinte brique), sans rien inventer. Image de partage de l'accueil : exterieur-04. annexe-03 ne reste qu'à sa place dans le carrousel des réalisations, loin du premier écran | `currentSrc` 1re tuile : annexe-03 → exterieur-04 ; tuile brique : exterieur-08 ; liens /services/construction-neuve/, /realisations/abords-pierre-bleue/, /realisations/annexe-bois-terrasse/ : 200 |
| Fond du premier écran = teinte de la matière d'ouverture (gris-bleu pierre bleue) au lieu du papier | fait | au repos, la page de l'accueil (en-tête compris) prend les jetons pierre (#4F5A62, texte crème 6,0:1) via `body:where(:has(.ouverture[data-ouverture='pierre']))` ; spécificité nulle, donc survol / focus d'une tuile et bande tactile continuent de retinter toute la page. Services et devis portent `data-teinte="creme"` (filet entre les deux conservé) | fond `body` et `.entete` : rgb(241,235,226) → rgb(79,90,98), h1 crème ; survol Brique → rgb(142,75,58), survol Bois → rgb(184,138,94) ; 390 après défilement : bande active → teinte de la bande |

Vérifications : 1440 et 390, mouvement normal et réduit (captures identiques au repos), état extrême (survol de chaque
tuile, bande tactile active) ; aucun débordement horizontal ; hauteur de page 1440 : 5860 → 5859, 390 : 6806 → 6884
(+1 %). Titres de tuiles réservés sur deux lignes (le titre du service passe à la ligne) pour garder trois photos de même
hauteur. Captures : `<scratchpad>/entreprise-generale-v2-heros-d05/` (planche-1440.png, planche-390.png).

Fin : build OK (21 pages) ; `controle-gabarit` 0 FAIL, 12 WARN (`qa/controle-revision.json` : cliche-metier 9,
image-surdimensionnee 1, phrases-copiees-accueil 1, page-pauvre 1, mêmes WARN qu'à l'étape build) ; `apercu.png`
recopié ; `DESIGN.md` (wireframe, § Révision héros), `FICHE.md` et `ETAT.md` à jour.
