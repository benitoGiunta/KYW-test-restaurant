# ETAT · les-grignoux · variante legacy · construction-1 (phase 1 sur 3)

## Fait
- Audit (`AUDIT.md`, depuis les captures), approche conservée, deal (Solstice 1/3, seed `...cce1·a3cd9f2b·2026-12-18·r0`), draw `fbc83f`, scaffold, stamp dans `src/styles/page.css`.
- `comp.md` + deux comps (`.hallmark/comps/c1.html`, `c2.html`, choix c1). `DESIGN.md` (Picks, Approche, Thème, Composants, Sur-utilisation points 1 à 8).
- Contenu réel : `src/data/site.ts`, `src/data/carte.json` (PDF du 13/05/2026, typographie française appliquée).
- 5 pages : accueil (hero Index, salle plein cadre, carte, bande bière, formules, horaires et adresse), `carte/`, `pratique/`, `autres-brasseries/`, `404`.
- Build OK (`pnpm build:site sites/les-grignoux-legacy` → `dist/les-grignoux/legacy/`), 1 `kyw-signature`, noindex, mention KYW et 0 tiret long sur chaque page ; `pnpm index` relancé.

## Reste (phases 2 et 3)
- Nav : popover mobile, état courant ; un reveal au plus ; jour courant dans le tableau d'horaires ; états hover/focus (zones tactiles 44 px des `a.link`).
- Capture c1 séparée et les trois questions de reproduction de `comp.md`.
- `sloplint` (rendu) sur le build, `RAPPORT.md`, point 9 de la checklist, relecture de `design-md.md` pour le format exact du bloc Picks, OG image absente (pas d'`og.jpg`), QA mobile 375 et contraste du texte sur bande brune.
- Aucune QA navigateur faite : mise en page non vue au rendu (grilles écrites à l'aveugle, à vérifier : hero 7/5, puits d'index, tableau sur 375).

## Décisions et hypothèses
- Entité : l'ASBL est un cinéma ; site basé sur la Brasserie Sauvenière (Liège), selon le dossier. Ville Liège, pas Namur.
- Aucune réservation (le site n'en a pas) : CTA primaire « Voir la carte », secondaire « Horaires et adresse », lien « Itinéraire » vers une recherche Google Maps par adresse (pas de GPS connu).
- Horaires du site « 1er avril au 31 décembre » : repris en légende, à confirmer pour janvier à mars.
- Photos : salle Sauvenière du client (hero de bande) ; tireuses (Tournai, CC BY 4.0) et gâteau aux pommes (CC0) libres, `data-placeholder`, créditées ; salle Caféo (client, autre établissement, illustratif). Aucune photo de plat du client.
- Fictif : aucun texte inventé ; pas d'avis (aucun affiché par le site), pas d'histoire ni d'équipe. Pas de `.fill` nécessaire.
- Palette de marque du client (cercles de couleur du portail) non reprise : Solstice porté par la matière (papier, encre brune), un seul vermillon.
- Tableau d'horaires en français « 11 h 00 à 23 h 00 », « à minuit » pour 00h.
