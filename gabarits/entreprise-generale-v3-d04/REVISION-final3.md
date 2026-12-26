# REVISION final3 — entreprise-generale-v3-d04 (26/12/2026)

Entrées : verdict calculé recopié dans `JURY-final3.md`, `jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`.

## Arbitrages
- **F1 n° 9 (façade finie en vignette partout) contre `largeur_max` (cahier, 500 px pour transformation-03)** : la façade
  finie devient la couverture partout (`selection.ts`), mais la carte de la rangée ne dépasse jamais 500 px
  (`rangee__photo--b500`) : à l'accueil en 1366, carte de 500 × 375 centrée dans sa case de 587 (mesuré). L'isolation
  (transformation-02) descend dans la galerie, dont le titre « Avant et pendant les travaux » devient exact (n° 14 réglé
  sans renommer).
- **F2 n° 11 (paires en deux colonnes pleine largeur) contre les plafonds des photos** : annexe bois (annexe-01 et -08
  floues, 360 px au plus) et combles (renovation-05 et -02, 200 px) ne peuvent pas remplir une demi-largeur. Règle
  nouvelle : deux petites vues au plus (case < 420 px) se posent **à côté du projet**, en format d'origine (≤ 260 px),
  au lieu d'une galerie calée à gauche. Galerie de la grange (500 px) : deux colonnes de 500 centrées.
- **F2 n° 4 (consigne 1 et premier_ecran)** : retraits demandés par les jurys p1/p2 ; on ne remet ni le bandeau ivoire
  ni « Nos services » (R2 : un CTA primaire). Amendement de cahier rendu dans `amendements`.
- **F2 n° 19 (commune, année, durée, contrainte)** et durée des phases (n° 15) : `null` au dossier ; non inventés,
  ajoutés à `client/a-demander-au-client.md`.

## Corrections
| # | Niv. | Fait | Comment / preuve |
| --- | --- | --- | --- |
| 1 | F0 | fait | renovation-02 : « Murs enduits, parquet posé » / « Les murs de cette pièce sont enduits et le parquet stratifié est posé ; une gaine attend encore au mur. » (sujet d'actifs.json). `grep -c "n’existait pas" dist/…/combles-amenages/index.html` = 0. |
| 2 | F2 | fait | Contexte des combles : « Dans une pièce, les murs sont enduits et le parquet stratifié posé ; dans la sous-pente, les plaques de plâtre et la chape attendent encore leur finition. » |
| 3 | F2 | fait | Accueil : dirigeant nommé une fois (« Eric Depasse, fondateur, bachelier en construction, dirige l'entreprise. Deux ouvriers qualifiés et un apprenti travaillent à ses côtés. Il est présent chaque jour… »). |
| 4 | F2 | non fait | Arbitrage ci-dessus (retraits voulus par les jurys précédents) ; amendement du cahier proposé. |
| 5 | F3 | non fait | « L'entreprise » garde sa place (demande des jurys p1/p2). |
| 6 | F3 | fait | Liste pleine largeur en deux colonnes quand une page service n'a pas de photo propre (`projets--seul`) ; toiture a désormais une photo (transformation-02, 574 × 431 à 1440). Combles : vignettes à côté du projet. |
| 7 | F3 | fait | Photo de « Pour quels projets » bornée à son plafond (`max-width` = plafond). |
| 8 | F3 | non fait | Matière absente du dossier (voir n° 19). |
| 9 | F1 | fait | Bâtiment en pierre : tête vitrine sur transformation-03 (façade finie, 500 px au plus), cartes de la rangée et de l'index sur la même vue ; isolation dans la galerie « Avant et pendant les travaux ». Capture 1440 : vignette en tête, galerie transformation-01 / -02 à 500 × 375. |
| 10 | F1 | fait | Toiture, isolation et façade : la photo transformation-02 (libérée par le n° 9) remplit la moitié droite (574 × 431 à 1440) ; filet `projets--seul` sinon. |
| 11 | F2 | fait (adapté) | Voir arbitrage : combles et annexe bois en vues à côté du projet (200 × 356 et 260 × 163), grange en deux colonnes centrées. |
| 12 | F2 | fait | Contact : h1 unique « Demander un devis » (plus de nom au-dessus) ; bandeau raccourci d'une ligne. |
| 13 | F2 | fait | Tête vitrine refaite : plaque (titre + service) à gauche, vues à droite à leur plafond dès 900 px ; le lien Service sous le titre, plus de tiers vide (capture 1440 : vues à x = 560 et 940, 360 px). |
| 14 | F2 | fait | Galerie = avant (transformation-01) + pendant (transformation-02) : le titre « Avant et pendant les travaux » dit vrai. |
| 15 | F2 | fait | Étape « Chantier » propre à chaque métier (ordre des travaux, `chantier` dans `pages.ts`) + qui intervient (equipe : Eric Depasse, deux ouvriers qualifiés, un apprenti) ; elle ne recopie plus la liste. Durées : à demander. |
| 16 | F2 | non fait | Recadrage de la façade d'accueil en 1366/1280 : écart assumé de DESIGN.md (arche entière, sommet sous l'enseigne) ; plafond de réponses atteint. |
| 17 | F2 | non fait | Séquence du coffrage à l'accueil : non fait (plafond de réponses) ; à reprendre avec `Sequence.astro` (une seule séquence, R3). |
| 18 | F2 | non fait | Envoi réel : le socle n'a aucun point d'envoi ; demandé au client. |
| 19 | F2 | non fait | Données `null` ; demandées au client. |
| 20-23 | F3 | non fait | Menu mobile, en-tête accueil, exposition (originaux demandés), garage 768. |
| 24 | F3 | fait | 404 : « Page introuvable ». |
| 25 | F1 | partiel | R8 : têtes de fiche plus construites (plaque + vues), galeries sans vide ; le système bois/ivoire/gris est gardé (DESIGN.md). |
| 26 | F2 | partiel | R2 : redites du dirigeant et du nom au contact retirées. |

## Contrôle
`controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 22 WARN (page-pauvre 15, cliche-metier 6, phrases-copiees-accueil 1). Build : `node scripts/build-site.mjs` puis `elaguer-dist.sh`. Mesures (1440) : combles, vues de tête 360 px à x = 560 / 940, vues à côté du projet 200 × 356 ; grange, vignette façade finie, galerie 2 × 500 centrée ; toiture, photo des projets 574 × 431 ; accueil 1366, carte de la grange 500 × 375 ; scrollWidth = largeur partout. apercu.png inchangé (haut de l'accueil non modifié).
