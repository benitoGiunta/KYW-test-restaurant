# ETAT d06 « Tarif affiché »

## Phase 1 (structure et contenu) : faite, non commitée
- `DESIGN.md`, 25 pages, build OK (`scripts/q.sh d06-build node scripts/build-site.mjs gabarits/installation-electrique-d06`).
- Contrôles statiques sur `dist/` : 1 h1, noindex, mention KYW et au moins une feuille sur chaque page ; aucun tiret long ; aucun lien sans base.
- Signature : `src/components/Feuille.astro` + `src/lib/lignes.ts` ; correspondance lignes / photos / légendes dans `site.ts` (`feuille`, `forfaitAssocie`, `visiteConseil`). Échange de colonne en CSS `:has` (`base.css`, 14 index au plus).
- Retirés du socle : `engine/` (sauf `styles/engine.css`), `motion/`, Loader, ClientRouter, page à-propos (M0 ; contenu réparti : contact, engagements, certifications, fiche bornes).
- Photos : variantes `-640` / `-960` générées (PIL) dans `public/photos/`.

## Phase 2 (signature, art direction, mouvement) : faite, non commitée
- Vérifié au navigateur (captures ciblées, port 4510) : accueil 1440 x 900 (4 lignes au premier écran, bas à 832 px), 1280 (tarifs), 1024, 820, 390, 360 ; services 1440/1024/390 ; fiche bornes 1440/390 ; 404 390. `scrollWidth - innerWidth` = 0 et 0 élément de `main` hors écran partout ; 0 erreur console.
- Ajouts (`src/styles/base.css`) : points de conduite forfait → prix ; bloc dépannage recomposé (filet rouge, numéro borné par `cqi`, `nowrap`) ; contour de focus sur la ligne ; recomposition mobile par `grid-template-areas` (`.ligne__texte` en `display: contents`) ; révélation douce des garanties (`.revele` dans `index.astro`) et dépliage des questions, en CSS, coupés en reduced motion (vérifié : `animation: none`, opacité 1).
- `public/og.jpg` recomposé : premier écran réel 1200 x 630 (titre + feuille).
- Contrôles statiques `dist/` : 25 pages, noindex, mention KYW, `kyw-signature` sur toutes ; aucun tiret long.
- Comparaison étalon ren-el (desktop-frame-2, mobile-haut) : la feuille tient la comparaison (prix lisible au premier écran, quatre forfaits, composition colonne + feuille sans escalier).

## Phase 3 (QA) : faite, non commitée
- Audit 0 FAIL, 2 WARN ; `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits ; build à jour dans `dist/`.
- Reste (hors gabarit) : contraste du pied KYW sur `dist/404.html` (4,36:1).

## Pièges
- `certifications` vide : bloc « à confirmer » marqué illustratif ; la méthode publiée ne concerne que les bornes.
- Photos du client : droits à confirmer (`data/portfolio-installation-electrique/client/photos/index.json`).
- Grille de ligne : ne jamais écrire `minmax(max-content, 1fr)` quand des enfants en `display: contents` couvrent plusieurs colonnes (débordement de 120 à 150 px à 390) ; en mobile, colonnes `auto minmax(0, 1fr)`.
