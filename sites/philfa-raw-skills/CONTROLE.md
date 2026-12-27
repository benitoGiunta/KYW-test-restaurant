# PhilFa · raw-skills · contrôle D5 (phase 3, 27/12/2026)

Mesures : scripts Playwright hors dépôt (1440×900 et 390×844, 5 pages), `verifier-livraison.mjs`, rapport `QA-build.md`.

| R | Verdict | Preuve |
|---|---|---|
| R1 objet en système | tenu | Plaque, Sceau, Coin de plaque visibles sur les 5 pages (captures). |
| R2 pas de charpente commune | tenu | Ouvertures différentes par page ; motifs conformes au plan ; les sections photo/texte de la maison sont séparées par l'équipe. |
| R3 premier écran plein | tenu après correction | Infos : horaires remontés sous la plaque ; 404 passée en deux colonnes. Maison : bords haut et bas proches de 200 px, photo dominante. |
| R4 h1 dominant | tenu | h1 accueil 120 px à 1440. |
| R5 photos | tenu | Aucune image affichée au-delà de sa résolution (10 pages mesurées) ni de source/1,5 à 1440 ; 09 (400 px) affichée à 220 px. |
| R6 héros = le lieu | tenu | Salle en longueur (photo 03) en couleur. |
| R7 sans photo de plat | tenu | Stratégie typographique (liste à sceaux). Impeccable non lancé. |
| R8 deux voix | tenu | Jost / Newsreader ; aucun texte de contenu sous 15 px à 390 ; axe sans violation sur les pages du site. |
| R9 palette et fonds | réserve | Crème, olive, anthracite, plus une valeur olive sombre pour la bande du menu (4 valeurs, 3 familles). Grain sur l'anthracite. |
| R10 mouvement | tenu, transition non revue image par image | 94 survols mesurés, 0 à moins de 2 propriétés (pied KYW exclu) ; une plaque partagée par page ; reduced-motion coupe tout. Images de transition vues en phase 2 seulement. |
| R11 forme de la carte | tenu | 24 plats, grille + index collant ; 5 664 px à 390 (< 6 000). |
| R12 tous les prix | tenu | 25 champs prix de donnees.json lus (premier montant de chaque champ), 0 absent. |
| R13 plats sur l'accueil | tenu | 6 plats nommés avec prix + menu du moment. |
| R14 rien d'incertain | tenu | Aucune mention de méthode visible ; pas de statut ouvert/fermé. |
| R15 un fait, un endroit | tenu | Horaires en phrase sur infos ; le pied les résume (imposé par R16), d'où la répétition « Fermé le dimanche et le lundi ». |
| R16 une action, numéro géant une fois | tenu | Numéro en très grand une seule fois (infos). |
| R17 mobile composé | tenu après correction | 390×844 : « Réserver » visible dans l'en-tête des 5 pages ; accueil : marque, photo, h1 et bouton dans le premier écran. |
| R18 h1 intérieur < 500 px | tenu | Carte 468, maison 498, infos 361, 404 398 à 1440. |
| R19 livraison | tenu | `verifier-livraison.mjs` ✓, polices 41,3 Ko. |
| R20 relecture visuelle | tenu | Voir ci-dessous. |

## Relecture R20 (pleine page 1440 et 390, 5 pages)
- Corrigé : titre d'accueil (« de » seul sur une ligne), menu du moment sur la carte (tirets « — ou — », colonnes étroites et plaque débordante à 390), libellé de rue illisible sur le plan, vide sous la plaque des infos, 404 à moitié vide, liens du pied sous 24 px, images servies trop petites.
- Relu sans défaut : listes et prix, frise, équipe, bandes d'appel, pieds.
- La 404 signalée par `QA-build.md` (contraste, survols) est la 404 racine du dépôt (titre « · KYW »), pas celle du site.
