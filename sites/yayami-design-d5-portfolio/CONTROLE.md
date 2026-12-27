# Contrôle D5 — Yayami Sushi (d5.md, section C)

Captures 1440×900 et 390×844 (premier écran + pleine page) de chaque page, accueil en reduced-motion, transition de page image par image, survols mesurés par `getComputedStyle`. Script Playwright jetable hors dépôt. Deux tours de correction.

## Tableau R1–R20 (après le 2e tour)
| Règle | État | Preuve |
|---|---|---|
| R1 objet → système | tenu | Case, barquette, coupelle plissée, baran, couvercle présents sur les 4 pages et la 404 (captures pleine page). |
| R2 pas de charpente commune | tenu | Formes exclusives : barquette des menus (accueil), index collant (carte), photo annotée + boîte éclatée (esprit), plan + codes postaux (infos). Scène pleine page à l'accueil. 1 à 2 sections photo/texte par page, jamais de suite. |
| R3 premier écran plein | tenu | Plus grand vide vertical par colonne à 1440×900 : accueil 22 px, carte 183 px, esprit 188 px, infos 86 px. Titre en surimpression sur le nigiri. |
| R4 h1 dominant | tenu | « Yayami Sushi », 138 px, plus gros texte du premier écran (suivant : 33 px). |
| R5 photos classées | tenu | Table photo → emplacement dans DESIGN.md ; candidat srcset max / largeur affichée ≥ 1,5 pour toutes les images ; traitement commun `.amateur` ; aucun filet ; héros différents par page (23, 02, 03, plan). |
| R6 produit en héros | tenu | Nigiri saumon en couleur, meilleure photo du dossier. |
| R7 stratégie sans photo | tenu (sans objet) | Photos de plats disponibles ; aucun picto agrandi en héros ; Impeccable : 0 `shape-assembled-illustration`. |
| R8 deux voix | tenu | Unbounded / Zen Old Mincho ; texte min 15 px ; 0 contraste AA en défaut (mesure DOM) ; effet > 100 px une fois par page (h1 accueil, devise esprit, numéro infos), jamais identique ; prix ≤ nom partout. |
| R9 palette, matière | tenu | Fonds : laque, riz, saumon ; accent rouge du logo ; accueil laque → riz → laque → saumon → laque ; grain et moulage ; baran à chaque changement de fond. |
| R10 mouvement signé | tenu | Entrée « on remplit la barquette », révélation des cases au défilement, légende ↔ zones du Menu Matsu, transition `titre-page` 500 ms (images 120/260/420 ms lisibles), survols : 79/79 liens changent ≥ 2 propriétés ; tout coupé en reduced-motion. |
| R11 forme de la carte | tenu | 56 lignes : grille de rubriques insécables 2 colonnes + index collant qui suit la lecture (IntersectionObserver) ; vedette Chirashi bowl, signatures en coupelle, reste. |
| R12 tous les prix | tenu | 56/56 prix de donnees.json retrouvés sur la ligne de leur plat. |
| R13 plats sur l'accueil | tenu | 9 boîtes avec prix, 5 plats chauds avec prix, 3 coupelles. |
| R14 rien d'incertain | tenu | Ni formule à volonté, ni réservation de table, ni statut ouvert/fermé ; aucune note de méthode (grep). |
| R15 un fait, un endroit | **échec mineur** | Horaires : phrase sur infos, une ligne au pied. Mais la composition du Menu Matsu et de la Sakana Box figure sur la carte et est développée sur la page esprit. |
| R16 action principale | tenu | « Commander en ligne » rouge plein, un par écran (le bouton d'en-tête passe en contour quand un appel plein est visible) ; numéro géant une seule fois (infos) ; appel propre en fin de chaque page ; logo réel ; barre collante mobile avec condition ; liens externes ↗ + texte masqué ; plan stylisé ; pied complet. |
| R17 héros mobile | tenu | 390×844 : logo, photo, h1 et CTA dans le premier écran ; aucun débordement horizontal (scrollWidth = 390 sur toutes les pages) ; index et carrousels avec indice. |
| R18 pages intérieures | tenu | h1 à 241 px (carte), 120 px (esprit), 169 px (infos). |
| R19 livraison | tenu | og:* + og:image 1200×630 composée par page, favicon (svg + ico) + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices woff2 sous-ensemble préchargées 43,8 Ko, images AVIF/WebP ; contrôlés par le layout (le build échoue s'il en manque un). |
| R20 relecture visuelle | tenu | Liste ci-dessous, 2 tours. |

**Socle D5 : 19/20 tenus.**

## Relecture R20 (composant par composant)
Tour 1 : texte des cases invisible sur fond riz (couleur héritée) → couleur fixée sur `.case` ; bouton du héros mobile qui sortait de sa case → pleine largeur ; appel de fin à moitié vide → 2 colonnes ; grille de rubriques avec trous (Temaki, Boissons seuls) → ordre des rubriques et rubrique Plats chauds pleine largeur ; numéro géant qui débordait à 390 → taille et retour à la ligne ; révélation au défilement qui décalait les cases en capture pleine page → classe posée en JS à l'intersection ; plan des infos avec îlots vides → titre dans l'îlot principal, photo dans un îlot ; coupelles de la carte à 185 px → 240 px (image 201 px) ; deux bandes sombres consécutives (esprit, infos) → fonds riz/saumon ; titres de rubrique h2 à 26 px → h3 sous un h2 masqué.
Tour 2 : photo du plan à 181 px en mobile → pleine largeur ; rayures en dégradé répété (Impeccable) supprimées ; survols colorés à faible contraste → épaisseur et décalage du soulignement.
Contrôlés au repos : tableaux (ledger paiement : padding 18 px), grilles (barquettes : arêtes 12 px régulières), boutons (48–58 px, texte blanc 5,05:1), ornements (baran, plis), images (aucune < 200 px hors logo).

## Règles D1 (mesure seulement, le socle D5 prime)
| n° | État | Preuve |
|---|---|---|
| 1 | échec | Accueil : pas de section photo à fond perdu (aucune photo assez large). |
| 2 | tenu | Ni crème, ni serif d'affichage, ni italique coloré. |
| 3 | échec | Photo héros à 57 % de la largeur (< 60 %), plafonnée par R5 (1280 / 1,5 = 853 px). |
| 4–9 | tenues | grep sans « à confirmer » ; ornements rattachés à la barquette ; aucune capitale espacée ; horaires détaillés sur infos seulement ; un bouton plein par écran ; scrollWidth = largeur. |
| 10 | échec | Chiffres d'affiche hors prix et heures : codes postaux (infos), nombres de pièces (esprit). |
| 11 | tenue | Plus grand vide < 200 px ; appel en 2 colonnes. |
| 12 | échec | Rubrique Plats chauds : 4 photos (signatures R11). |
| 13–15 | tenues | src uniques par page, 2 fois au plus sur le site ; photos du dossier ; ratios 4:3, 1:1, plein cadre. |
| 16 | échec | Numéro de téléphone à 150 px, au-dessus du h2 (imposé par R16). |
| 17–22 | tenues | Pas deux sections sombres consécutives ; logo réel ; contenu visible sans JS ni animation ; coupelles alignées ; ratio ≥ 1,5 ; corps ≥ 15 px. |
| 23 | échec | Accueil : barquette des menus = 9 lignes nom-prix (O6 et R13). |
| 24–25 | tenues | Chiffres tabulaires, nowrap ; aucune mention temporelle hors donnees.json. |

**Règles D1 : 19/25.**
