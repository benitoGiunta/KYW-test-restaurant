# Contrôle D5 · yummy-ramen · raw-skills (phase 3, 30/12/2026)

Mesures : script Playwright hors dépôt (390, 768, 1280, 1440 ; 5 pages), `verifier-livraison.mjs`, `audit.mjs` (0 FAIL, 6 WARN), captures ciblées.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | carte numérotée : pastille-numéro, cadre-prix, bande verticale, disque-bol, fond à vagues ; visibles sur les captures des 5 pages |
| R2 | tenu | accueil scene/bouillons/signature/menus/avis/fin ; carte ouverture/selection/planche/fin ; esprit ouverture/anneau/vegi/boire/fin ; infos ouverture/plan/horaires/canaux/fin |
| R3 | tenu | premier écran 1440 de l'accueil composé (titre sur le disque) ; jugé sur capture, pas de mesure DOM des vides en phase 3 |
| R4 | tenu | h1 accueil 194 px à 1440 |
| R5 | tenu | sources 1000 px, affichage maximal 620 px ; aucune photo héros sur deux pages ; table dans DESIGN.md |
| R6 | tenu | bol de ramen en premier écran |
| R7 | sans objet | photos de plats disponibles |
| R8 | tenu | Yuji Syuku / Shippori Mincho ; aucun texte sous 15 px hors pied KYW ; axe 0 violation de contraste sur accueil et carte |
| R9 | tenu | 3 fonds (brun, noir, crème) qui alternent ; 1 accent or ; matière vagues |
| R10 | tenu | entrée, révélations au défilement, pastille cerclée, view-transition sur h1 (phase 2) ; reduced-motion : 0 animation |
| R11 | tenu | 89 lignes, familles repliables, filtre, index collant ; 4 451 px à 390 |
| R12 | tenu | 90 prix de donnees.json retrouvés dans carte/index.html, 0 manquant |
| R13 | tenu | Tonkotsu, Shoyu, Miso et le n° 18 avec prix |
| R14 | tenu | aucune mention « à confirmer » ou « source » dans dist/ ; aucun statut ouvert/fermé |
| R15 | tenu | horaires en phrase sur infos, résumé au pied |
| R16 | tenu (corrigé) | un seul bouton plein par écran : CTA d'en-tête et de pied passés en contour ; numéro en grand une seule fois (infos) |
| R17 | tenu avec réserve | accueil 390 : marque, image, CTA dans le premier écran ; infos et 404 n'ont pas d'image en premier écran |
| R18 | tenu | h1 des pages intérieures entre 144 et 240 px du haut à 1440 |
| R19 | tenu | verifier-livraison.mjs : OK, polices 34,2 Ko |
| R20 | tenu | relecture ci-dessous |
| R21 | tenu | flèches en SVG (Fleche.astro) ; contrôle des glyphes inclus dans verifier-livraison.mjs : OK |
| R22 | tenu | 0 débordement à 390, 768, 1280, et après 800 puis retour |

## Relecture R20 (1440 et 390)
- Corrigé : légende « Photo d'illustration » barrée par l'anneau (anneau redevenu un cercle limité à l'image) ; repère « 26 » du plan sur le nom de la rue à 390 ; titres de famille coupés à 390 (« Accompagne-ments ») ; en-tête translucide au téléphone ; deux boutons pleins à l'écran.
- Relu sans défaut bloquant : cadres-prix, menus A à E, anneau du bol, horaires, plan, pied de page.
- Réserves : l'anneau « bol » d'esprit est très sobre ; en-tête mobile sur deux rangs (environ 115 px).

## Non mesuré
Détecteur Impeccable non lancé ; transition de page et survols non remesurés image par image en phase 3 (mesures de la phase 2).
