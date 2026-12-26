# Révision final2 · entreprise-generale-v3-d09 « Triptyque » (26/12/2026)

Verdict recopié dans `JURY-final2.md` (A_REVISER, note stricte 6,65). Mesures : script Playwright maison
(`launch` de browser.mjs), 7 routes (accueil, rénovation, toiture et façade, bâtiment en pierre, garage et piscine,
combles, annexe en brique) à 1440 normal, 1440 réduit, 768 réduit et 390 ; journaux `.logs/entreprise-generale-v3-d09-f2-*`.

## Arbitrages
- **Galerie des combles (F1 n° 12 contre F2 n° 1)** : le F1 demande une grille pleine largeur à grandes images ; les
  quatre vues du chantier sont `nettete: floue`, deux à `largeur_max` 200. Consigne du cahier (« floues jamais en
  grand », photo jamais au-delà de `largeur_max`) d'abord : on applique la forme du F2 (« vues à côté du texte »).
- **« Demander un devis » dans l'étape Échange (F2 n° 17)** : R5 exige le CTA « sur l'étape de premier échange »
  (`Deroule.astro`). Règle v3 d'abord : non déplacé.
- **Trois étapes identiques sur les pages service (F2 n° 18)** : R6 exige un déroulé sur chaque page service ; les
  données par service (durée, permis, compris) sont `null`. Déroulé gardé, rien inventé ; demande ajoutée à
  `client/a-demander-au-client.md`.
- **Légender ce que la photo montre (F2 n° 16) contre R11** : la légende dit l'avancement du travail (sujet
  d'actifs.json, deux premiers membres), jamais un état seul répété.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 26 | F1 | R8 site cru | **fait** (structure et relief) | deux sections claires qui se suivent : ton papier plus soutenu `#E8DFD0` + filet de 2 px (fiche : projet / travaux proches ; service) ; ombre portée franche sous les plaques de cartes (sur la liste, pas le titre) et sous les diptyques ; logotype ; `m3.jpg` |
| 12 | F1 | Galerie combles en 3 vignettes sur 40 % | **fait autrement** (arbitrage) | vues posées à côté de « Le projet / Les travaux » (grille 5fr/7fr), hauteur commune 215 px, largeur ≤ `largeur_max` et ≤ 480 : 1440 x = 651 / 1044 / 1175, l = 383 / 121 / 121 (une rangée) ; section safran aux deux tiers vide supprimée ; 390 : vue large puis deux portraits |
| 1 | F2 | Même défaut, version F2 | **fait** | idem |
| 2 | F2 | `largeur_max` dépassée (réduit, pages service) | **fait** | séquence en flux : `max-width: min(100%, var(--lmax))`, `max-height: min(72svh, var(--hmax))` ; cartes liées plafonnées à 62rem (fiches et services) ; 0 image peinte > 1,08 × largeur_max sur 7 routes × 4 formats (avant : transformation-01/03 1259 pour 500, renovation-03 757 pour 600) |
| 3 | F2 | Séquence recadrée et agrandie | **fait** | cadre collant en `object-fit: contain` (plus de recadrage, largeur peinte = min(cadre, h × ratio)) |
| 13 | F2 | Bande vide de 44 px sous les photos du triptyque | **fait** | `max-height: none` sur la photo ≥ 900 : écart photo/bande = 2 px (filet) sur les 3 volets, photos 454 px, bas de bande 900 à 1440×900 |
| 14 | F2 | Envoi réel du formulaire | **non fait** | site statique sans serveur ni adresse de réception confirmée ; repli déjà en place (e-mail préparé, « Copier ma demande », téléphone) ; demande au client |
| 15 | F2 | « Le projet » en une phrase | **non fait** | commune, départ, contrainte, résultat : `null` au dossier ; aucune invention ; déjà demandé au client (n° 1, 18) |
| 16 | F2 | Héros rénovation en chantier, photos sombres, légendes d'état | **fait** | rénovation ouvre sur la longère rénovée (transformation-08), toiture et façade sur la façade en cours d'isolation (son propre travail) ; exposition relevée (renovation-0*, transformation-01/03 : brightness 1,17, contrast 1,06) ; légendes des combles = ce que montre la vue |
| 17 | F2 | CTA dans l'étape 1 | **non fait** | arbitrage R5 |
| 18 | F2 | Étapes et « Bon à savoir » génériques | **non fait** | arbitrage R6 + données `null` ; les repères varient déjà par service (`REPERES`) |
| 19 | F2 | Toiture : quel travail sur chaque carte | **fait** | sous les cartes de chaque page service, liste « chantier → travaux de ce domaine » tirée de `TRAVAUX` (filtre par mots du service), ex. toiture : annexe bois « Volume à toit plat ; bardage… ; sous-face… », bâtiment en pierre « Isolation de la façade ; parement en pierre ; pignon vitré et oculus » ; le filtre Toiture de l'index montre le bâtiment en pierre (photos toiture-facade) |
| 20 | F2 | Survol répète les noms | **fait** | panneau sans noms, une description par service, `↓` vers son nom (capture `survol-1440.png`) |
| 21 | F2 | Identité et numéro | **fait** | logotype (signe en trois barres = trois gestes, « ENTREPRISE » 14 px capitales, « Depasse » slab 26 px) passé par le slot `logo` d'EnTete ; 390 : une ligne (nom 21 px de haut, 1 rect) ; numéro 17 px, gras, cadre 2 px |
| 4 | F3 | Portrait entre deux bandes sombres | non fait | effet assumé du cadre `contain` (pas d'agrandissement) |
| 5 | F3 | « Travail fini » répété | **fait** | l'état n'est écrit que si la galerie mêle plusieurs états |
| 6 | F3 | h1 hors consigne exacte | non fait | arbitrage jury p1 maintenu |
| 7 | F3 | Variantes de signature | non fait | coût > une ligne |
| 8, 23 | F3 | Rangées incomplètes (filtre, 768) | non fait | coût > une ligne |
| 9 | F3 | Héros sans vue finie pour construire | non fait | signature et diversité validées par la planche des héros |
| 10 | F3 | Nom sur deux lignes, téléphone petit | **fait** | voir n° 21 |
| 11 | F3 | Pages courtes | partiel | page-pauvre 15 → 10 (lignes de travaux par service) |
| 22 | F3 | Mouvement réduit : image plein écran | **fait** (en partie) | images bornées à largeur_max et 72svh |
| 24 | F3 | Triptyque repris à l'identique sur Services | non fait | coût > une ligne |
| 25 | F3 | Fil d'Ariane « / » en tête | **fait** | séparateur en `::after` du libellé précédent ; 390 : « Réalisations / » finit la ligne |
| 27 | F3 | Garage invisible ; « étayé le temps de la prise » | **fait** pour le portique (« posé sur étais », selon le sujet de annexe-06) ; vue du garage fini demandée au client |

## Fin
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs` → `qa/controle-revision.json` : **0 FAIL, 18 WARN** (page-pauvre 10, cliche-metier 8 ; avant : 23 WARN).
- `apercu.png` recopié (en-tête et triptyque changés).
