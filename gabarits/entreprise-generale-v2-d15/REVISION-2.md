# REVISION-2 · entreprise-generale-v2-d15 (24/12/2026)

Entrée : JURY-2.md (A_REVISER, note stricte 6,15). Build OK ; `controle-gabarit` (`qa/controle-revision.json`) :
**0 FAIL**, 19 WARN (page-pauvre 16 = cibles du cahier ; contraste 2 = libellé de rail 13 px sur bande matière, fond
non uni ; cliche-metier 1 = « devis gratuit », fait du client). Preuve Playwright (scratchpad, 360/390/1024/1280/1440,
8 pages) : scrollWidth = largeur d'écran partout ; à ≥ 1280, 0 chevauchement entre libellés du rail et h1-h3, p,
img, légendes, boutons (sous 1280 la jauge est une barre collante opaque : le contenu passe dessous).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | « samedi et dimanche fermé », « Fermé, ouvre lundi » | fait | `Horaires.astro` ne garde que les lignes publiées ; statut retiré quand une ligne est déduite. grep dist : 0 « samedi/dimanche/ouvre lundi ». |
| 2, 10 | F0/F1 | Publipostage des services | fait | `services/[id].astro` : deux phrases propres à chaque service (inclus et équipe des données) ; plus de « Pendant la … », plus de « de « … » à « … » ». grep : 0. |
| 3, 8 | F0/F1 | Rail sur le contenu à 1024 | fait | Rail latéral seulement ≥ 1280 (gouttière 9,5rem, libellés 8,25rem coupés au mot) ; barre dessous. Mesure 1280/1440 : 0 chevauchement. |
| 4, 11 | F0/F2 | /realisations/ 360/390 débordement, « AMÉNAGEMENT » coupé | fait | Rail retiré de l'index ; barre contenue (`overflow: hidden`, `min-width: 0`, ellipse) et « n/N » devant le repère courant. scrollWidth 360 = 360. |
| 5, 9 | F0/F2 | « Avant, pendant, après » sans avant | fait | `titrePhases()` (phases présentes) : 6 « Pendant les travaux, puis fini », 2 « Pendant les travaux », 1 « Avant, puis pendant » ; chapeau de l'index calculé (`chapeauIndex`). grep « Avant, pendant, après » : 0. |
| 12 | F1 | Portraits minuscules à 1440 | fait | Fiches : deux portraits consécutifs d'une phase partagent une rangée (≥ 760 px) ; services : poste à photo portrait en titre/photo côte à côte (`bande--portrait`). Les portraits de 200 px de `largeur_max` restent petits (source). |
| 13 | F1 | Rail-sommaire hors accueil | fait | Rail retiré de l'index et des fiches (`coupe--sans-jauge`) ; fiches rangées par phase (avant / pendant / fini) avec intertitres. Rangement par strate (fouille, dalle…) non appliqué : aucune donnée ne classe les photos par ouvrage, ce serait inventé. |
| 14 | F1 | Coupe signature de l'accueil | fait | Coupe dessinée (SVG) dans le rail : maison, parement, niveau du sol, dalle, fouille ; la couche du repère courant s'allume en accent (`:has`, normal et réduit). Trait de sol de l'accueil plus franc (34 px, titre en t-xl). Capture 1440 (façade, puis dalle allumée). |
| 15, 7 | F1/F3 | Note de production ; « Inscriptions officielles (10) » | fait | « Compris aussi dans ce service » sans note ; /entreprise/ : « Une entreprise en règle », liste forme/BCE/TVA lisible, « Les 10 métiers du bâtiment pour lesquels l'entreprise est enregistrée, depuis le … ». |
| 16 | F2 | Carte de zone en rectangles | non fait | Aucun contour géographique au dossier : des contours « réels » seraient dessinés de mémoire (charte de véracité). |
| 17 | F2 | Devis | fait | ≥ 1024 : formulaire 7 col. + contacts/horaires 4 col. collants ; mobile : formulaire d'abord, contacts après. Captures 1440/390. |
| 18 | F2 | Fiches sans photo maîtresse, « PHOTO 01 SUR 05 » | fait | Photo la plus aboutie (`photoBande`) en grand sous la tête, puis la séquence par phase ; compteur faux (« sur 05 » pour 6 photos) supprimé. |
| 19 | F2 | Petits textes | fait en partie | Rail 13 px (≥ 12), légendes 16 px, repères 14 px déjà en place. |
| 20 | F2 | Premier écran assombri | fait | Voile resserré sur le coin du titre, photo éclaircie ; photo du cahier conservée (choix de la révision des héros). apercu.png recopié. |
| 21 | F3 | 25 ans / 2010 | fait | « 25 ans de métier, à son compte depuis 2010 » ; intertitre « À son compte depuis ». |
| 22 | F3 | Légendes soulignées | fait | `.bande__vue` (lien autour de la photo) sans soulignement. |
| 6 | F3 | Petites photos dans de grands aplats | en partie | Par les rangées de portraits et les postes côte à côte (#12). |
