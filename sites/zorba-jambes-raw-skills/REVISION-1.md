# Révision 1 (revue REVUE-1.md, F0 à F2)

12 findings traités (11 corrigés, R12 en partie), 0 refusé, 0 impossible. Vérification ciblée seulement, pas de QA complète.

| Finding | Décision | Correction et preuve |
|---|---|---|
| R1 filtre (F0) | corrigé | `li[hidden]` masqué dans le style scopé. À 390 et 1440 px : moussaka 2/2, végétarien 8/8 (annoncés/visibles) |
| R2 familles fermées | corrigé | « + » / « − » sur chaque `summary` |
| R3 appel mobile | corrigé | « Réserver » masqué seulement tant que le CTA du premier écran est visible (`neon.ts`) ; au moins un `tel:` à l'écran à 0, 35 et 60 % (390 et 360 px) |
| R4 agence voisine | corrigé | `src/assets/photos/01-facade-soir.jpg` recadré à 1400 px (original intact dans `data/`) |
| R5 histoire inventée | corrigé | frise réduite aux faits du dossier |
| R6 accord | corrigé | « la famille Sopa Ekrem & Fils vous accueille » (accueil, maison) |
| R7 recadrages | corrigé | `object-position` décalé à droite (accueil 90 %, scampis 95 %, poisson 100 %) ; photo conservée |
| R8 images OG | corrigé | quatre OG recapturées en 1200 × 630 |
| R9 « boeuf » | corrigé | œ normalisé en oe ; 7 plats, comme « bœuf » |
| R10 plan | corrigé | transversales et bâtiment retirés, repère sur l'avenue |
| R11 titre | corrigé | « À la carte » |
| R12 en-tête mobile | corrigé en partie | fond opaque, 100 px ramenés à 88 px ; toujours deux rangées |

Rebuild `scripts/q.sh revision-build pnpm build:site` : exit 0. Aucune erreur console pendant les captures, pas de débordement horizontal à 360, 390 et 1440 px sur les pages mesurées.

Hypothèses : le côté de l'avenue où se trouve le restaurant reste schématique sur le plan. F3 (R13 à R17) non traités (hors périmètre).
