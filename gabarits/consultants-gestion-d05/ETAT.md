# ETAT d05 « Trois associés » (consultants-gestion)

## Phase 1 (structure, contenu, voix) : FAITE le 2026-12-24
- Build OK (23 pages) : `scripts/q.sh consultants-gestion-d05-build node scripts/build-site.mjs gabarits/consultants-gestion-d05`.
- `controle-gabarit` : 0 FAIL, 25 WARN (page-pauvre 15, meta-description-longueur 5, phrases-copiees-accueil 5).
- 1440x900 et 390x844 : h1, trois noms et trois visages sans défiler ; pas de débordement à 390 ; polices locales chargées.
- DESIGN.md (concept, système, wireframes, 20 consignes).
- Voix et textes réécrits d'exemples.json : `src/data/voix.ts`. Apparence : `styles/tokens.css`, `styles/gabarit.css`.
- Composants ajoutés : `TroisAssocies.astro` (heros, fiches, bande, vignettes), `Invitation.astro`, `LeCabinet.astro`.
- En-tête : « Demander un entretien » (V1, `data/navigation.ts`).

## Reste
Phase 2 (signature, mouvement) :
- Élargissement : aujourd'hui simple transition CSS de flex-grow (1 à 1,6, soit 640 px à 1440 ; la recette dit 2).
- Transition de vue vers /cabinet/[id] : `view-transition-name: portrait-<id>` déjà posé sur le portrait de la page ;
  nommer la colonne cliquée (`a[data-associe]`) au `pageswap` et activer `@view-transition`.
- 390 : premier toucher élargit à 60 %, second ouvre la fiche (aujourd'hui lien direct).
- /etudes-de-cas : élargissement de la colonne ouverte à soigner (details `name="cas"`, flex-grow 2,4).
- Image fixe à 50 % et 100 % à capturer (capture-gabarit).
Phase 2b : pages intérieures (les bandes sous les fiches sont sobres et répétées ; /cabinet/[id] peut être enrichi).
Phase 3 : QA, FICHE.md, RAPPORT.md, apercu.png ; lire les WARN (les pages courtes viennent du dossier).

## Pièges
- Cadrage des portraits en bande basse : `object-position: 50% 33%` (à 24 %, le menton est coupé).
- `page-pauvre` compare /cabinet/[id] au minimum de /cabinet (350) et les fiches à celui de /expertises (300).
