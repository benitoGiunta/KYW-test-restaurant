**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 5 routes (/, /la-carte/, /le-comptoir/, /galerie/, /contact/) + 404
- **Before** · Floor 124 FAIL, Reflex 51 · site de maison d’hôtes, hero vidéo, tout en `px` et en couleurs libres ; la photographie et le rouge de marque restent
- **Keeps** · tel, mailto, liens Facebook, Instagram, bons cadeaux (bonkdo), eau-vive.be pour Medissey et Le Cube · le rouge brique #B32017 · le logo · toutes les photos du client
- **Files** · create: tout le paquet · edit: aucun · delete: aucun · dropped: /dormir, /tarifs, /tourisme, /video, La Table du Tribeca (hébergement et site distinct : un lien sortant)
- **Shape** · Photographic (08), draw 0061f2 donnait Conversational FAQ : échangé, l’original est un site immersif d’images (la macrostructure se garde). Empreinte `Heading small|Body bands+Range|Divider image edge|Button typographic link|Image full-bleed|Reveal none`
- **Theme** · Spore, dealt 1/3, seed `restaurant-namur-fine-dining-220c·41586945·2026-12-18·r0` (cave la nuit, serif romain, grain). Écartés : Atelier (clair, cool : contredit le fond anthracite), Darkroom (condensé en capitales et noir et blanc : le site vit de couleur et de vert)
- **Chrome** · nav : pilule flottante (draw) avec Réserver ; pied : colophon block (draw donnait statement, échangé : Statement est à laisser de côté cette fois)
- **Hero** · Poster : la photographie aérienne du moulin plein écran, plaque sombre bas gauche, titre de six mots, une phrase, Réserver
- **Signature** · la vue aérienne du moulin, terrasse sous voile et rivière
- **Sections** · Hero · bande photo (salle) · Grid (3 menus, prix en grand) · Split (cuisine) · Rows (carte) · bande photo (cave) · Grid (autour de la table) · Horaires et réservation
- **Material** · real : adresse, téléphone, e-mail, horaires, menus, carte, Comptoir · pictures : 27 photos du client · absent : avis, notes, carte des vins, outil de réservation
- **Mirror test** · un voisin avec le même site aurait un hero Stage et un thème clair ; ici Poster + Spore sombre + rouge de marque : l’échange est le rouge de marque sur le thème (accent rose remplacé).
- **Sweep** · phase 3

## Thème
Spore `cellar`, tokens dans `src/styles/tokens.css` (jamais depuis le thème). Accent : rouge brique de la marque (`--color-accent` oklch(51% 0.18 29) ≈ #B32017, lu dans le CSS du client) ; `--color-accent-2` (oklch 76% 0.12 29) pour les prix, texte lisible sur fond sombre.

## Composants
- **Carte** : Rows (titre col. 1 à 5, prix à droite, `tabular-nums`, Young Serif) ; filets, pas de bordure + ombre ; nom et prix visibles à 375. Menus : trois cartes de prix, prix en grand (`waive 23`). Réf. `layout.md` § 5.5, 5.3.
- **Horaires** : Schedule en `<dl>`, `<time>`, jour fermé en `--color-muted`, jour courant en phase 2 (`data-jour`), dits une fois sur la page, à la fin.
- **Pied** : colophon block (adresse, téléphone, e-mail, réseaux, `data-credits`), puis `KywFooter`.
- **Photo** : `<div data-slot data-alt>` avec `width`/`height`, `srcset` 800/1600, hero `fetchpriority="high"`, autres `lazy`, légende hors du slot (un fait).
- Nav, boutons, formulaire (`data-endpoint=""`), reveal : états et motion en phase 2.

## Sur-utilisation
- [x] 1. Stamp et critique en tête de `page.css` · preuve : src/styles/page.css:1-8
- [x] 2. Jetons seulement, aucune couleur libre · preuve : sloplint src, 0 FAIL 48
- [x] 3. noindex dans Base · preuve : src/layouts/Base.astro (meta robots)
- [x] 4. Pied KYW sur chaque route · preuve : grep dist, 6 pages
- [x] 5. Aucun tiret cadratin, apostrophes typographiques · preuve : grep src
- [x] 6. Hallmark audit, deal, draw, scaffold, comp tracés · preuve : AUDIT.md, comp.md, `.hallmark/`
- [ ] 7. `overflow-x: clip` html et body : porté par base.css ; sloplint src FAIL 34 sur Base.astro (faux positif, `@import` non suivi) · à prouver par scrollWidth en phase 2
