# Révision · entreprise-generale-v3-d10 · correction de diversité (planche des heros, tour 1)

Source : `data/portfolio-entreprise-generale-v3/heros/tour-1/HEROS.md`, paire 4 (d10 / d13, **bouge d10**).
Demande : « Deux fonds sombres froids (ardoise #454849, nuit #1c1f26), un titre serif display centré et une composition
symétrique : ils se confondent en vignette. Passer d10 sur un fond pierre chaude ou vert mousse (P8 minérale promise) au
lieu de l'ardoise grise, en gardant l'accent vert-jaune. d13 garde son fond nuit. »

## Arbitrages

- **Pierre chaude plutôt que vert mousse.** Un fond vert mousse sombre aurait gardé d10 dans la famille des fonds sombres
  et l'aurait rapproché de d06 (vert sombre, titre serif, photo cadrée), qu'on aurait alors confondu au tour 2. Un fond
  pierre chaude clair éloigne d10 de d13 (clair chaud contre nuit) sans créer de paire nouvelle (mesures plus bas).
- **Teinte de la pierre choisie par la mesure.** Un premier essai #EFE2CC donnait un fond moyen à 17,7 de d02 avec le même
  accent mesuré (brique de la photo, teinte 22) : paire au critère de `planche-heros.mjs`. La pierre est donc plus chaude
  et un peu plus soutenue, #F0DFC2 (grès clair) : 24,4 de d02, 26,4 de d07, 13,1 de d11 en mobile mais avec un accent à
  240° d'écart.
- **Accent vert-jaune gardé, en valeur foncée.** La teinte 96° de la matrice est conservée ; sur fond clair, le #8DBA6E ne
  tient pas comme couleur de texte ni comme bouton à texte clair, il passe à la mousse foncée #3F5A2D (même teinte, 5,9:1
  sur la pierre chaude, texte chaux #F8F5EF dessus à 7,1:1). Le #8DBA6E reste l'accent du plan ardoise (méthode).
- **Dans le système (R8).** Les trois plans restent : pierre chaude (premier écran, en-tête, devis, pied), chaux
  (réalisations, sections `.clair`), ardoise (méthode, sections `.pierre`). L'ardoise passe du fond au texte et au plan
  sombre : la direction minérale reste, seul le fond perçu du premier écran change. Typo, composition du seuil, mouvement,
  photo d'ouverture (neuf-03) et type de héros (outil) inchangés.

## Corrections

| Correction | Fait | Preuve |
| --- | --- | --- |
| Fond perçu du premier écran : ardoise #2B3136 → pierre chaude #F0DFC2 | fait | fond moyen mesuré (algorithme de `planche-heros.mjs`, 1440×900) : #454849 → #dacbb2 ; 390×844 : #504f4a → #b0a38d ; 1366×768 : #d9cab0 |
| Paire d10 / d13 levée | fait | distance de fond moyen d10/d13 : 67,7 avant → 292 après au bureau, 70,4 → 214 en mobile ; planche à six vignettes (d10 avant, d10 après, d13, d05, d11, d06) lue : plus de confusion, aucune ressemblance nouvelle |
| Aucune paire nouvelle | fait | contre les 14 autres heros de `heros.json` : aucune paire (fond < 18 et accent ≤ 15°) ; plus proches au bureau d02 24,4 et d07 26,4, en mobile d11 13,1 (accent 22° contre 262°) |
| Accent 96° conservé | fait | `--c-accent` #3F5A2D (teinte 96°) ; deuxième teinte mesurée du premier écran : 97 (0,009 au bureau, 0,03 en mobile), la première reste la brique de la photo (22) |
| Contrastes | fait | ardoise sur pierre chaude 10,1:1 ; brun pierre #4F4840 (discret, côté non choisi) 6,9:1 ; mousse 5,9:1 ; chaux sur mousse 7,1:1 ; erreur #8f1d17 6,8:1 ; `controle-gabarit` : 0 FAIL contraste sur 20 pages |
| États extrêmes du seuil | fait | captures repos / Dehors / Dedans à 1440 et repos à 390 : plein mousse de la bascule, côté non choisi en brun pierre lisible, lignes inclus lisibles |
| Matrice et cahier | fait | `directions.json` d10 : `fond_percu` sombre → clair_chaud, `art_direction.palette` et `rythme`, `v3.signature.echos[2]`, `concept.screenshot`, consigne 18 ; entrée dans `historique_revisions` ; `matrice-diversite.py entreprise-generale-v3` : 0 FAIL, 0 WARN (clair_neutre inchangé ; sombres 5 → 4, clairs chauds 3 → 4) |

Fichiers modifiés : `src/styles/tokens.css` (fond, texte, discret, ligne, accent, sur-accent, erreur, succès, focus),
`src/styles/d10.css` (plans `.clair` chaux et `.pierre` ardoise autonome : texte, accent, focus), `src/layouts/Base.astro`
(fond par défaut `clair`, `theme-color`), `src/components/Seuil.astro` et `src/pages/realisations/index.astro` (survols en
mousse foncée translucide), `DESIGN.md` (palette, wireframe, R8), `apercu.png` (nouveau haut d'accueil).

## Fin

- Rebuild `scripts/build-site.mjs`, élagage (16 → 8 Mo), `controle-gabarit` 20 pages : **0 FAIL**, 13 WARN (page-pauvre 12,
  cliche-metier 1 : mêmes WARN qu'avant la révision, justifiés dans RAPPORT.md) → `qa/controle-revision.json`.
- Planches de preuve (locales, `qa/` ignoré par git) : `qa/revision-heros/planche-paire.png`, `qa/revision-heros/planche-etats.png`.
- Tour 2 de la planche : vérifier « d10 fond minéral distinct de d13 » sur la planche recalculée.
