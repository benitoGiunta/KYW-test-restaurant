# Le Brunchist · D4 · contrôle

Mesures : script Playwright hors dépôt (captures 1440 × 900, 390 × 844, pleine page, reduced-motion ; mesures DOM), build local servi par `serve.mjs`. Deux tours de correction.

## QA section-layout-systems (motifs rendus = plan)
- Accueil : A (héros) · L (plats, bandeau jaune) · P (café) · E (maison, vert) · C (appel). Aucun motif répété.
- Carte : A sans image · M (grille 2 colonnes) · C. Maison : E · T · R · C. Infos : R · G · L · C.
- Écarts au plan : section « valeurs » de la carte fondue dans le chapeau ; eggs benedict retiré de la liste de l'accueil (déjà en héros).

## QA design-imagery-photography
- Aucune photo dans le dossier : plats dessinés (SVG), ratios 1:1 (assiettes) et 3:2 (scène maison) seulement.
- Un dessin au plus une fois par page (mesure DOM : `dup` vide sur les 4 pages). Aucun texte sur image, aucune image agrandie (vectoriel).

## Socle D4 : S1–S17
| n° | Verdict | Preuve |
|---|---|---|
| S1 | tenu | h1 « Le Brunchist » 230 px à 1440 (boîte 1328 × 535), 55 px à 390 (342 px = 88 % de la largeur, 2 lignes) ; chapeau sur 1 ligne (1440) et 2 lignes (390) ; assiette 327 px < h1 535 px. |
| S2 | tenu, adapté | Jaune d'œuf et vert avocat en bandeaux pleins. Aucune photo dans le dossier : couleurs tirées des aliments signatures de `donnees.json`, noté dans DESIGN.md. |
| S3 | tenu | Accueil : porcelaine → jaune → porcelaine → vert → jaune → vert (pied) ; bande jaune pleine sur chaque page. |
| S4 | tenu | Assiette d'eggs benedict dessinée, pleine, en couleur dans le premier écran à 1440 et 390. |
| S5 | tenu | « Appeler le café » plein jaune avec icône téléphone ; seul bouton plein du premier écran (bouton d'en-tête en contour sur l'accueil). |
| S6 | tenu | En-tête sticky ; « LE BRUNCHIST » en texte HTML, capitales 15-17 px ; hauteur 60 px à 390, « Appeler » hors du menu replié. |
| S7 | tenu | 390 × 844 : h1, assiette et bouton visibles sans défiler ; rien avant le h1. |
| S8 | tenu | Aucun prix dans `donnees.json` : « Prix affichés sur place » (carte, accueil). |
| S9 | tenu | Une grille, 2 colonnes à ≥ 1024 px, noms en Archivo proportionnelle, même format par rubrique ; aucune description dans les données. |
| S10 | tenu (sans objet) | 3 rubriques, page carte de 2,8 écrans : navigation de rubriques non exigée. |
| S11 | tenu | Accueil : eggs benedict (héros) + toast à l'avocat, pancakes, granola maison, granola bowls. |
| S12 | tenu | Grille de 7 jours (infos) et tableau (pied) ; jour courant marqué en JS ; lundi et mardi fermés visibles. |
| S13 | tenu | Les 4 pages finissent par la bande jaune et le `tel:` (dernier enfant de `main` = `.appel`). |
| S14 | tenu | Pied vert : adresse + itinéraire, horaires, téléphone, bouton Appeler, Facebook, Instagram, pages ; pied KYW dessous. |
| S15 | tenu | h1 des pages intérieures à y = 142 px (bas à 235-393 px à 1440). |
| S16 | tenu | 67 liens et boutons survolés : aucun « NO CHANGE » ; `@view-transition` présent ; tout neutralisé en reduced-motion. |
| S17 | tenu | h2 : « On vient ici pour ces assiettes-là », « Le café se commande en spécialité », « Ouvert en 2022 par un couple namurois… », « Ce que la cuisine sert de 9:30 à 15:30 », « Deux adresses en centre-ville », « La presse locale en parle », « Cinq jours de brunch, le lundi et le mardi au repos », « Retrouvez Le Brunchist sur Instagram et Facebook », + 4 phrases d'appel. |

Outils retenus rendus : O1 (nom bord à bord), O5 (titre Namur.top dans le premier écran), O7 (liste d'affiche), O8 (grille de pastilles), O13 (phrase par page, numéro ≥ 64 px en desktop). Aucun outil écarté apparu.

## Règles D1 (procédure de regles-d1.md) : 21/25
Échecs :
- 3 : accueil, héros dessiné de 327 px (< 60 % de la largeur) ; aucune photo du lieu n'existe.
- 7 : horaires complets sur la page infos et dans le pied de chaque page (imposé par S12/S14).
- 10 : numéro de téléphone en corps d'affichage (bande d'appel, imposé par O13).
- 12 : carte sans sommaire collant (3 rubriques seulement, S10 sans objet).

## Mesures finales
- Impeccable 4.13.20 (`--no-config`, 4 pages) : 19 signalements, tous indicatifs (slop 12 : shape-assembled-illustration ; quality 7 : hard-offset-shadow). Premier passage : 33 (cream-palette 4, low-contrast 2, cramped-padding 7) corrigés au 2e tour.
- jury (critique aveugle, sous-agent frais, 3 pages : accueil, carte, 404) : global 6,85 ; Design 7, Usability 7, Creativity 6,5, Content 6,5. Accueil mobile : LCP 792 ms, CLS 0, axe 0. Estimation, sans lien avec Awwwards.
- Pistes du critique non appliquées (mesure seule) : transition de page lue comme coupe franche, survols des liens jugés faibles, carte sans descriptions ni prix (absents des données), 404 générique KYW, og:image absente.
