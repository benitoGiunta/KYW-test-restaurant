# Révision final 2 — entreprise-generale-v3-d12

Verdict calculé : A_REVISER, note stricte 6.3 (voir `JURY-final2.md`). Contrôle final : `qa/controle-revision.json`,
**0 FAIL**, 31 WARN (cliche-metier 14, page-pauvre 14, image-surdimensionnee 2, phrases-copiees-accueil 1).

## Arbitrages
- **Photo d'ouverture** (F1 n° 12 et 13 contre la revue de collection, qui avait imposé transformation-03) : les F1 passent
  en premier. La grange sort du héros (elle reste dans le récit en séquence) au profit de terrasse-06 (allée en pierre bleue
  le long d'une façade en brique : nette, phase fini, lumineuse ; chantier allee-brique-orange, qui n'ouvre aucun autre
  gabarit). Cahier mis à jour dans `directions.json` (`photo_ouverture`, `chantier_ouverture`), matrice-diversite : 0 FAIL,
  0 WARN. Une seule photo (R2 : ≤ 3 images), cadre au ratio du recadrage 900×1022, ≤ 700 px (largeur_max).
- **Hauteur de la bande agrandie 40 → 56 vh** (F2 n° 1) : non appliqué. Le cahier exige « pas de CLS, la boîte de bande ne
  change pas » (DESIGN.md, consignes) : une bande qui grandit au défilement pousserait les suivantes. Je garde l'autre moitié
  de la correction : l'agrandissement **révèle maintenant un contenu neuf** (le résumé du service apparaît sur la bande
  active, au-dessus de 900 px, en mouvement normal) ; le lien reste visible et cliquable. Sans JS et en mouvement réduit, le
  résumé reste visible.
- **Services listés deux fois** (F1 n° 14, R1) : l'index du héros reste (R1 : six services au premier écran) ; les bandes
  deviennent une section titrée (« Nos six métiers en images » + phrase), aux noms plus petits (3,25 rem max contre 3,875),
  et passent sous 900 px en **grille compacte de deux cartes par catégorie** au lieu de six grands bandeaux.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 11, 5 | F0/F3 | « Une question fréquente » sur deux questions | fait : « Questions fréquentes » si plus d'une | `pages/services/[id].astro` l. 78, grep dans dist |
| 12, 2 | F1/F2 | héros gris, terre, gravats | fait : terrasse-06 (voir arbitrage) | capture 1440×900 et 1366×768 : img `terrasse-06`, 518 et 492 px (≤ 700) ; `apercu.png` recopié |
| 13 | F1 | grange héros + récit + carte | fait : grange hors du héros ; sa carte d'accueil cède la place aux combles (l'annexe bois aurait repris la photo de la bande Extensions) | dist/index.html : couvertures terrasse-02, garage-piscine-08, neuf-01, combles, sanitaire-08, exterieur-01 |
| 14 | F1 | six liens puis six grands bandeaux sans titre | fait (voir arbitrage) | capture 390 : cartes 2 × 3 sous intertitres ; 1440 : titre de section, nom de bande 47,5 px < h1 62 px |
| 15 | F1 | 768 : photo centrée entre deux aplats | fait : deux colonnes dès 700 px (texte à gauche, cadre à droite) | capture 768×1024 : cadre 276 px à droite, dernier service à 700 px (dans l'écran) |
| 17 | F2 | 390/360 : photo à moitié d'écran, services sous la flottaison | fait : photo min(80vw, 33svh), index avant le sous-titre et les boutons (Devis reste dans la barre d'en-tête), index en deux colonnes | bas du dernier service : 390×844 → 769 (avant 947) ; 360×740 → 761 (il reste 21 px sous la flottaison à 360) |
| 1 | F2 | signature partielle | fait en partie (voir arbitrage) : résumé révélé par la bande active | capture 1440 : bande Extensions active avec « Annexes et garages. », bande voisine sans résumé |
| 25 | F3 | voile de l'état actif trop large | fait : le dégradé finit 3 rem après la colonne de texte (au lieu de 8) | `BandesServices.astro` |
| 16 | F2 | voile bleu sur toute la photo de tête des services | fait : dégradé limité à 40 % puis nul à 54 % ; sous 900 px, il monte du bas sous le titre | `styles/gabarit.css` (.tete__voile) |
| 20 | F2 | catégorie en grand lien sous le h1 de la fiche | fait : petite étiquette (1 rem, capitales) | `styles/gabarit.css` (.tete__service) |
| 19 | F2 | « Pendant les travaux » à une vignette, blocs uniques | fait : une vue seule se pose à côté des « travaux réalisés » (plus de section isolée) ; « Bon à savoir » à un seul bloc passe en duo titre / bloc | fiche garage-et-piscine, page Aménagements extérieurs |
| 3 | F2 | R11 : légendes qui décrivent l'image | fait : plus de légende visible dans les galeries (sujet gardé dans l'alt), conforme à DESIGN.md R11 | page-pauvre reste en WARN (fiches ≥ 100 mots : garage-et-piscine 195, batiment-en-pierre 178) |
| 4 | F2 | cartes des pages service servies en 480 px, séquence garage en 800 px | fait : prop `tailles` de RangeeRealisations (pages service : min(54vw, 800px)) ; séquence garage `92vw` | contrôle : plus d'image-surdimensionnee ni d'agrandissement signalé sur ces pages ; restent 2 WARN transformation-01 (n° 26) |
| 21 | F2 | « Préparer l'e-mail » sans envoi | fait à défaut : bouton « Copier ma demande » après le formulaire (écoute `formulaire:succes`, socle intact). Envoi direct non fait : le socle n'a pas d'envoi serveur | `layouts/Base.astro` |
| 22 | F2 | « Sur vos travaux » sans relief | fait : les deux faits (Devis, Chantier) rejoignent le bloc contact sur bleu nuit ; section supprimée | `pages/index.astro` |
| 28 | F2 | R2 hiérarchie | fait par 14 et 17 (titre de section, noms réduits, grille compacte) | voir ci-dessus |
| 27 | F1 | R8 site cru | en partie : section titrée sur bleu nuit avant les bandes, cartes sur nuit en mobile, ombre du cadre de tête ; pas de nouveau fond ni d'effet (règle 3 du rôle) | captures 390 et 1440 |
| 18 | F2 | déroulé identique sur toutes les pages, liste courte d'Extensions | non fait : le dossier n'a qu'une méthode commune et deux postes pour Extensions ; écrire des étapes propres à chaque métier inventerait des faits | à demander au client : déroulé par métier |
| 29 | F2 | R10 un segment domine | en partie : la grange n'ouvre plus le site et perd sa carte ; elle garde le récit (seule série vérifiée) | dist/index.html |
| 6 | F3 | « gros œuvre terminé », « en U » déduits | non fait : ces mots viennent du sujet d'annexe-02 dans actifs.json (« Annexe en U en brique foncée, gros œuvre terminé ») | grep actifs.json |
| 7, 8, 9, 10, 23, 24, 26 | F3 | combles sur Rénovation, vide filet/index, bande /realisations/, engagements, filtres, libellés, srcset transformation-01 | non faits (F3 hors budget) ; n° 8 en partie (grange hors héros et hors cartes) | — |

## Mesures
- Débordement : scrollWidth = largeur à 1440, 1366, 768, 390, 360 (accueil, service extensions, fiches garage et grange).
- Plus grand texte hors h1 : 47,5 px (nom de bande) pour un h1 de 62 px à 1440 ; 45,8 / 59,7 à 1366 ; 28,6 / 36 à 390.
- Captures : scratchpad `entreprise-generale-v3-d12/` (acc-*, bandes-*, ext-*, gp-*, bp-*).
