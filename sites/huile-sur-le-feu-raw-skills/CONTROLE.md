# CONTROLE — huile-sur-le-feu / raw-skills (phase 3, 01/01/2027)

Mesures : scripts Playwright hors dépôt (1440×900, 390×844 ; 768, 1100, 1280, 1360, 390→800→390), `QA-build.md`, `verifier-livraison.mjs`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Arche, étiquette nouée, niveau d'huile, étagère sur les pages (planches 1440). |
| R2 | tenu (corrigé) | Accueil : menu Gourmet et salle étaient 2 sections photo/texte de suite ; salle passée en texte centré + panorama. Bureau seulement, empilée en mobile comme les autres. |
| R3 | tenu (corrigé) | Colonne de texte du héros, vide haut/bas : accueil 192/199, carte et maison 163/179, infos 109/173 px (avant : jusqu'à environ 500 px sur maison). |
| R4 | tenu | h1 accueil au moins 124 px à 1440 avant correction, agrandi ensuite (9,4vw) ; intérieures 92 px. |
| R5 | tenu avec réserve | Boîtes affichées sous largeur native / 1,5. En recadrage `cover`, flambage (1,36) et lustre (1,44) sont sous 1,5 en pixels réellement rendus. |
| R6 | tenu | Héros accueil : poêle flambée. |
| R7 | sans objet | Photos disponibles. |
| R8 | partiel | Deux voix, aucun contenu sous 15 px, surtitre d'accueil passé de 1,82:1 à l'olive. Tailles ramenées aux jetons, mais 6 jetons (plus citation et numéro géant) pour 5 niveaux demandés. |
| R9 | tenu | Bordeaux, papier, ocre ; huile en accent ; changements par ménisque. |
| R10 | tenu (mesures de phase 2) | Entrée, niveau, balancement, view-transition ; survols à 2 propriétés sauf le lien courant « Infos & accès ». Reduced motion revérifié : `html` sans classe. |
| R11 | tenu | 51 lignes : grille + index collant ; carte mobile environ 10 760 px ; une seule mention « sur place » (note en double retirée) ; index 1440 non tronqué. |
| R12 | tenu | 25 prix distincts de donnees.json présents sur la carte (les deux « par personne » sans le suffixe dans l'étiquette). |
| R13 | tenu | 7 prix nommés sur l'accueil. |
| R14 | tenu | Aucun statut ouvert/fermé, aucune note d'avis. |
| R15 | tenu avec réserve | Horaires en phrase deux fois sur l'accueil (appel de fin et pied), signalé par l'audit. |
| R16 | tenu | Numéro en très grand sur infos seulement ; en-tête sticky avec logo réel. |
| R17 | tenu | 390×844 : image, h1 et bouton dans le premier écran de l'accueil ; chaîne avec amorce de la 3e étiquette (corrigé). Pages intérieures : titre et image, le bouton Réserver reste dans l'en-tête. |
| R18 | tenu | Bas du h1 à 1440 : carte 455, maison 455, infos 493 px. |
| R19 | tenu | `verifier-livraison.mjs` OK, polices 44,6 Ko. |
| R20 | tenu | Liste ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist/. |
| R22 | tenu (corrigé) | Débordement de 20 px sur maison à 1280 (rangée de flacons) corrigé ; 0 écart ensuite sur 5 pages. |

## Relecture R20 (planches 1440 et 390, 5 pages)
- Tableau horaires : padding correct, lisible aux deux largeurs.
- Colonnes de la carte et étagères : rubriques entières.
- Étiquettes : libellé long (linguine) réduit pour rester dans le disque.
- Boutons : lisibles, un principal par écran.
- Aucune image sous 200 px hors logo et icônes.
- Titre d'accueil sur l'arche : halo clair à la place de l'ombre sombre.
- Après les dernières corrections, seules des captures ciblées ont été refaites (pas de nouvelle planche complète).

## Hors site
- axe sur la 404 : `.kyw-footer__note` à 4,36:1 (paquet `@kyw/footer`, non surchargeable depuis le site).
- Audit : WARN robots.txt / sitemap sous `base` (faux positifs connus) ; tirets des plages horaires ; `twitter:card` ajouté.
