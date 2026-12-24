# État de d04 « Schéma unifilaire »

## Phase 1 (structure et contenu) : FAITE

- `DESIGN.md` écrit (concept, système, wireframes, test de généricité).
- Socle copié, polices IBM Plex Mono/Sans dans `public/fonts/` (préchargées), tokens et `base.css` remplacés.
- Contenu : données du client dans `src/data/site.ts` ; bloc d04 en fin de fichier (`departs`, `reperes`, textes de page).
- Composants : `Schema` (7 départs en liens, fiche à droite ≥ 1024 px, autres départs C8 à C14), `Symbole`, `Planche`, `Cartouche`.
- Pages : accueil, `circuits/[id]` (14), conformite, bornes, realisations (filtres), devis (`?circuit=` prérempli), contact, faq, certifications, zone, 404 (24 HTML).
- Build OK : `scripts/q.sh d04-build node scripts/build-site.mjs gabarits/installation-electrique-d04`. Aucune capture ni audit (phase 3).

## Phase 2 (signature, direction artistique, mouvement) : FAITE (23/12)

- **Tracé initial** (1,2 s, une fois par session) : bus (scaleY), points de jonction, protection, fil, récepteur, repère, puis fil brun du départ actif et ouverture de la fiche à 1,15 s. CSS seul sous `html.motion:not(.trace-vu)` (Schema.astro) ; `trace-vu` posé par Schema à 1,7 s + `sessionStorage d04-trace`, reposé par le script inline du `<head>` (Base.astro) et sur `astro:after-swap`. `pathLength="1"` sur tous les tracés de `Symbole`.
- **Dessin** : bus en pseudo-élément 2 px avec un point de jonction par départ (brun + halo sur l'actif), fil actif 2,5 px (au lieu de 4), symbole actif 2 px. Symbole `recepteur` ajouté (circuits sans symbole propre).
- **Fiche** : ouverture latérale 250 ms (clip-path depuis le bord face au schéma). Sticky sur `.fiche` dans `.schema__fiches` étiré (ne descend plus sur « Autres départs »). 1024 à 1279 px : colonnes 7/5, tableau 9,5rem, noms 11rem.
- **< 1024 px et tactile** : décision, la fiche reste la page du circuit ; le départ qui passe dans la bande centrale de l'écran (IntersectionObserver, -45 %/-45 %) trace son fil (geste au défilement). Mode d'emploi en une ligne au-dessus du schéma (`plan.modeSurvol` / `plan.modeToucher` dans site.ts).
- **Signature sur les pages intérieures** : composant `Ligne.astro` (bus, protection, fil brun tracé à l'entrée, récepteur, repère, situation) sur les 14 circuits, Conformité (C9) et Bornes (C4). Filet d'en-tête de chaque `Planche` tracé à l'entrée depuis un point de jonction ; étapes : la ligne se trace d'un repère à l'autre (`src/motion/trace.ts`, classe `est-vu`).
- **Cartouche** : bureau ≥ 1024 px, bande verticale dans la gouttière droite (`--gutter: max(3vw, 3.5rem)`), voie réservée ; mobile, barre basse inchangée. Doublon « Planche 1/5 » retiré de l'ouverture.
- **Avis sur portée** : points de jonction bruns aux deux bouts de chaque portée. En-tête non collant sous 768 px (deux lignes de nav).
- **Reduced motion** : aucune animation, tout tracé ; fil actif sans transition (vérifié par capture). Aucun mouvement au repos (décision : un plan ne bouge pas).
- `favicon.svg` (bus, jonction, disjoncteur brun) et `og.jpg` 1200×630 (accueil, C4 actif) refaits.
- Captures ciblées 1440 / 1024 / 390 : 0 débordement, 0 erreur console. Build OK.

## Phase 3 (QA) : FAITE (voir RAPPORT.md, FICHE.md, apercu.png)


## Pièges

- Les fiches masquées utilisent `hidden` ; leurs images sont en `lazy`.
- Le rideau et le curseur du socle restent dans `Base.astro` (le loader est retiré ; `runLoader` sort seul sans `#loader`).
- Certifications : aucune au dossier, page « à confirmer » hors navigation principale (pied de page seulement). Garantie 5 ans / 2 ans : câblage structuré uniquement.
- « Cuisine et rénovation » (C3) renvoie au service `renovation` ; « Prises et tableau » (C2) à `installation`, avec la photo de tableau.
- `dist/gabarits/installation-electrique-d04/` non commité.
- `apercu.png` : attendre ≥ 2 s après le chargement (tracé initial) ; dans un nouveau contexte navigateur, sinon `trace-vu` (sessionStorage) saute le tracé.
- Les animations d'entrée ne jouent qu'en `.motion:not(.trace-vu)` : pour revoir le tracé, `sessionStorage.removeItem('d04-trace')`.
