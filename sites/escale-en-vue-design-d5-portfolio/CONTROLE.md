# Contrôle D5 (d5.md, section C) · Escale en Vue !

Captures 1440×900 et 390×844 (premier écran et pleine page) des 5 pages + accueil en reduced-motion ; mesures Playwright (script jetable hors dépôt). Deux tours de correction.

## Tableau R1–R20
| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | 4 composants (fenêtre tremblée, toit penché, ligne d'horizon, regardeurs) ; fenêtre ou horizon + toit dans le premier écran de chaque page ; affiche du mur visible entière sur `05` (l'esprit). |
| R2 | tenu | Ouvertures distinctes (affiche composée / titre sous le toit + ardoise / côte à côte / plan stylisé) ; formes exclusives : scène de la vue, ardoise, frise de fenêtres, plan ; ≤ 2 sections photo/texte par page, jamais consécutives. |
| R3 | tenu (accueil, carte), limite (esprit, infos) | Vide max par colonne de 330 px au premier écran : accueil 314 → corrigé (regardeurs déplacés, fenêtre abaissée) ; carte 164 ; esprit 289 → h1 agrandi ; infos 404 → h1 agrandi. Reste ≈ 150–230 px dans la colonne sous le texte d'infos. |
| R4 | tenu | h1 accueil 176 px à 1440, « Escale en Vue ! », le plus gros du premier écran. |
| R5 | tenu | Table photo → emplacement dans DESIGN.md ; chaque affichage ≤ natif / 1,5 (01 : 648 ≤ 683, 04 : 720 ≤ 720, 02 : 536 ≤ 768, 06 : 683 ≤ 683, 05 : 600 ≤ 720, 07 : 460 ≤ 853, 08 : 300 ≤ 480, 03 : 220 ≤ 254) ; srcset jusqu'à la largeur native ; aucun filet ; aucune photo en héros sur deux pages. |
| R6 | tenu | Héros d'accueil : la terrasse au parasol rouge devant la vallée (`01`). |
| R7 | sans objet | Photos présentes ; aucun picto agrandi ; Impeccable : aucun `shape-assembled-illustration`. |
| R8 | tenu | Amatic SC / Figtree ; aucun texte de contenu sous 15 px ; un seul effet > 100 px par page (176 / 112 / 124 / 120), jamais identique ; pas de prix. |
| R9 | tenu | Fonds : bâche #F3F5F4, ciel #A8D7F9 (photo `01`), olive-nuit ; accent parasol ; accueil : ciel → bâche → ciel → olive (3 changements) ; matière : grain + trait ; changements dessinés par l'horizon. |
| R10 | tenu | Entrée (toit, mots du h1, fenêtre qui s'ouvre), horizon tracé au défilement (`view()`), interaction signature (fenêtre qui s'ouvre au survol), `view-transition-name` titre + fenêtre (520 ms) ; tous les liens du site changent ≥ 2 propriétés au survol (seul le lien du pied KYW, intouchable, n'en change aucune) ; reduced-motion coupe tout. |
| R11 | tenu | 6 lignes : une seule composition (ardoise), sans sous-navigation ; 3 niveaux (planchette vedette, plat du jour et bières avec photo, softs) ; « Prix affichés sur place » une fois. |
| R12 | tenu | Aucun prix dans donnees.json, aucun prix affiché. |
| R13 | tenu | Accueil : apéro planchette, plat du jour maison (parmigiana, tagliatelles fraîches, filet de poulet mariné), bières régionales et trappistes, softs. |
| R14 | tenu | Build du 27/12/2026 : état « Saison 2026 terminée le 6 septembre » ; aucun horaire actif ni pastille « aujourd'hui » ; appels vers Facebook/Instagram hors saison, appel téléphonique seulement dans l'état « en saison » (code). |
| R15 | tenu | Grille horaire seulement sur infos, résumé d'une ligne au pied ; heures « 17 h 30 » ; adresse et téléphone ≤ 2 fois par page. |
| R16 | tenu | Bouton plein parasol, un par écran ; téléphone en très grand une seule fois (infos, 100 px) ; logo réel dans l'en-tête sticky ; liens externes signalés (↗ + texte masqué) ; plan stylisé sur infos ; pied complet au-dessus du pied KYW inchangé. |
| R17 | tenu (accueil), partiel (intérieures) | Accueil 390×844 : marque, h1, photo, CTA (bas à 651 px). Pages intérieures : h1 et début de la photo visibles, CTA principal en fin de page. |
| R18 | tenu | h1 intérieurs : haut à 196–258 px. |
| R19 | tenu (vérifié par script, pas bloquant au build) | og:* + og.jpg 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque ; polices auto-hébergées 46 Ko préchargées ; AVIF/WebP. La config Astro devant rester identique aux autres sites, le contrôle tourne après le build. |
| R20 | tenu | Relecture ci-dessous. |

## Relecture R20 (composant par composant, 1440 et 390)
- Fenêtres : masque tremblé net, second trait visible sur deux côtés, aucune image sous 200 px.
- Toits : texte clair sur olive #4A5A2B lisible, aucun toit tronqué à 390.
- Grille de saison : padding 14 × 16 px, heures sur une ligne (nowrap), jours fermés en texte doux AA.
- Boutons : pilule parasol, texte blanc 5,9:1, hauteur 52 px.
- Pied : 5 colonnes à 1440, une à 390, liens soulignés.
- Corrigé au tour 1 : vides du premier écran (accueil, esprit, infos), effet > 100 px doublé sur infos, survol du lien d'évitement, flèche externe à 14 px, fond « crème » signalé par Impeccable (bâche passée à #F3F5F4).
- Corrigé au tour 2 : adresse répétée 4 fois sur infos (libellés du plan), ratio 16:10 hors système sur le héros mobile, escalier dans la frise, moitié vide à côté de la bâche.

## Règles D1 (mesure seulement)
Voir le compte rendu : échecs sur 3 (héros photo < 60 % de la largeur, choix R5), 6 (capitales Amatic SC), 12 (carte sans 2 colonnes nom-prix ni sommaire, choix R11).
