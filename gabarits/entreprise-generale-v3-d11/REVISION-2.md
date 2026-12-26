# REVISION-2 · entreprise-generale-v3-d11 (Panneau de chantier)

Verdict d'entrée (JURY-2.md) : A_REVISER, note stricte 6,2 ; 5 F0/F1 ; 9 F2 design/usabilité. Mesures : script
Playwright maison (port 6380, 1440×900, 1366×768, 390, 360, mouvement normal et réduit), captures ciblées.

## Arbitrages
- **Envoi réel du formulaire (F1 usabilité)** : non fait. Garantie du socle (`Formulaire.astro` : « le succès ne simule
  jamais une réception ») et aucun point d'envoi au dossier. Le brouillon mailto, « Copier le texte » et le repli
  téléphone restent ; le point d'envoi est redemandé dans `client/a-demander-au-client.md`.
- **En-tête de l'accueil (F2 R2 contre jury p1)** : la consigne du cahier (« chaque information une fois ») et la demande
  du jury 1 tiennent ensemble. Téléphone et « Demander un devis » de l'en-tête sont masqués (`visibility: hidden`) tant
  que le pied du panneau est à l'écran (IntersectionObserver), puis visibles. À 390 le pied est sous le pli : l'en-tête
  garde Appeler et Devis au premier écran, sans doublon visible.
- **« Inscrite et déclarée » (F2 contenu)** : assurances et ancienneté chiffrée sont `null`. Les preuves retenues sont celles
  du dossier : TVA depuis le 1er août 2010 et ONSS depuis 2011, capacités enregistrées, devis sans frais chiffré poste par
  poste. Le n° d'entreprise quitte l'accueil (il est déjà au pied, ligne TVA). Assurances demandées au client.
- **Séquences (F2 contenu)** : « étape par étape » gardé seulement là où les photos suivent l'ordre du chantier (grange,
  garage et piscine, annexe en brique) ; maison en brique (vues sans chronologie) passe en galerie « En images ».
  garage-piscine-04 (panorama 2,7:1, largeur_max 600) sort de la séquence : en cadre fixe, il aurait été agrandi.
- **Registre en cartes, BCE, photo d'ouverture (F3)** : arbitrages du jury 1 gardés, sans retour en arrière.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Étape Devis « à relire avec vous avant de signer » | fait | `fiches.ts` : « Un chiffrage clair et détaillé, poste par poste. » ; lu sur /services/interieur/ et /extensions/ |
| 2 | F2 | Photos molles (accueil, têtes des fiches service, séquence) | fait | accueil : `sizes` 760px, vues peintes à 493 px servies en 800 (1440 et 1366) ; fiche service : `sizes` 800px (fichier 800 pour un cadre de 493) ; séquence : largeur peinte ≤ fichier le plus large partout (789/1600, 500/500) |
| 3 | F0+F2 | /services/ 390-360 : « transformation/s » coupé | fait | vignette au-dessus du nom sous 600 px (16:9 pleine largeur), `hyphens: manual; overflow-wrap: normal` ; mesure 390 et 360 : noms sur 1-2 lignes entières, 0 débordement, scrollWidth = largeur ; capture services-390 |
| 4 | F2 | R2 devis et téléphone en double (en-tête) | fait | 1440 et 1366 : appel et action de l'en-tête `hidden` au premier écran, `visible` après défilement ; 390 : visibles (pied sous le pli) |
| 5 | F1 | Accueil : une seule photo de ~395 px, molle | fait | panneau 7/5 au lieu de 8/4 ; deux vues : annexe-05 (493×251) et abords en pierre bleue exterieur-05 (493×168), autre type de travaux, nettes ; bas du panneau 729 à 1366×768 (six services entiers), h1 46 px reste le plus grand texte ; 3 images au plus au premier écran (2) |
| 6 | F1 | Envoi réel du formulaire | non fait | voir Arbitrages (garantie du socle, donnée absente) |
| 7 | F1 | R8 site cru | fait en partie | relief de structure : chaque titre de section hors case ouvre un rail à double filet (3 + 1 px), en plus des plans alternés et de l'ombre du panneau ; titres de repères, case active de la séquence |
| 8 | F2 | « Étape par étape » sans chronologie, tout « En cours » | fait | titres Avant / Pendant / Après ; états de galerie « Avant travaux / Pendant les travaux / Après travaux » ; maison-brique en « En images » (6 vues) |
| 9 | F2 | Galeries inégales ; « En images » = recadrage du héros | fait | cases égales 4:3 (392×294 partout, max-width par photo retiré) ; vues qui seraient agrandies au-delà de largeur_max exclues ; direct-2593 exclu : section supprimée sur annexe-bois-terrasse |
| 10 | F2 | Étapes des services identiques, Chantier = Comprend, cartons sans intertitre | fait | Échange et Chantier écrits par service (`ECHANGE`, `CHANTIER`, faits du dossier seulement) ; chaque repère titré (`TITRES_REPERES`, h3) |
| 11 | F2 | « Ce chantier relève… » + « comprend aussi » | fait | paragraphe du projet retiré ; une ligne « Autres travaux du même service : … », le seul lien reste celui de l'en-tête |
| 12 | F2 | Texte de coulisses | fait | « Certains de ces chantiers sont rangés… » retiré ; appel des services : « Quelques lignes sur ce qui doit changer chez vous suffisent… » ; 404 : « Nos chantiers en photos sont à voir dans les réalisations. » |
| 13 | F2 | Vignettes intérieur illisible, extensions en ossature | fait | intérieur : sanitaire-05 (baignoire sous pente, 1200) ; extensions : annexe-05 (annexe finie) |
| 14 | F2 | Séquence : taille variable, vide, étape active peu marquée | fait | cadre fixe 3:2 (560×373 garage, 500×333 grange à 1366 et 1440) ; étapes 42svh (323 px à 768, 55svh avant) ; titre actif en case crème allumée, filet violet (sans transition de couleur) ; réduit : lecture statique inchangée |
| 15 | F2 | Accueil : « Travaux » superflu, un primaire et un secondaire | fait | libellé retiré ; pied du panneau : « Demander un devis » (principal) + « Voir les réalisations » (capture 1366) |
| 16 | F2 | Registre 390 : neuf boutons avant toute photo | fait en partie | ligne « Par service » repliée sous 600 px (`details`), compteurs sur chaque filtre ; première photo à 569 px à 390×844 ; « une carte seule dans un grand vide » non compensée (filtre CSS sans script) |
| 17 | F2 | « Inscrite et déclarée » en extrait BCE | fait | « Une entreprise suivie de près » : Depuis 2010 · Tous les corps de métier · Un devis détaillé (voir Arbitrages) |
| 18 | F2 | R2 hiérarchie (trop par écran) | fait en partie | accueil allégé (libellé Travaux, doublons d'en-tête, liste des capacités retirés) |
| 19 | F3 | Registre en cartes ; BCE ; annexe-07 | non fait | arbitrages du jury 1 |
| 20 | F3 | Vignettes inégales, chambranle illisible | fait | voir 9 et 13 |
| 21 | F3 | Longueurs, R11, /contact/ copié | non fait | données null (14 WARN page-pauvre) ; « bétonnière et sable à pied d'œuvre » parti avec garage-piscine-04 ; /contact/ = notes du formulaire du socle |
| 22 | F3 | Héros portrait à 768 avec bandes | non fait | coût au-delà d'une ligne (photo bornée à largeur_max) |

## Contrôle
Build `scripts/build-site.mjs`, `elaguer-dist.sh`. `controle-gabarit` complet (20 pages, `qa/controle-revision.json`) :
**0 FAIL**, 15 WARN (page-pauvre 14 : 114 à 231 mots, données null ; phrases-copiees-accueil 1 : /contact/, socle). Après
la retouche CSS de la séquence, contrôle ciblé des 4 fiches à séquence ou galerie (`qa/controle-revision-cible.json`) :
0 FAIL. `apercu.png` refait (1440×900, haut de l'accueil changé).
