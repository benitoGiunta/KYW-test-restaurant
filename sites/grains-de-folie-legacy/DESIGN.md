**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et routes gardés, système et composition neufs
- **Before** · `.hallmark/before.txt` : 208 FAIL, 90 REFLEX, 21 WARN (voir AUDIT.md)
- **Keeps** · routes (accueil, à propos, formules, salles, concepts, contact, devis), signature « Créateur d'émotions culinaires », bouton Devis dans la nav, palette noir et orange (vermillon), photos du client, liens `tel:` et `mailto:`, lien vers le devis du site actuel
- **Files** · `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/{Nav,Photo,Rows,Closing}.astro`, `src/pages/*.astro`, `src/data/site.ts`
- **Shape** · Catalogue des formules (le tirage `ded605` donnait Conversational FAQ : écarté, une FAQ n'a pas de matière ici ; le job est le devis, la forme est un index de cinq formules). Miroir : un voisin traiteur obtiendrait un tirage différent ; ici la forme vient de l'offre en cinq lignes.
- **Theme** · Broadside, dealt 3/3, seed `restaurant-namur-event-caterer-4012·0b9c05d0·2026-12-18·r0`, colourway `bill`. Écartés : Squeeze (vert forêt, tuiles arrondies, étranger au noir et orange d'origine), Ink (teal, étranger à l'orange). Broadside garde le vermillon et le noir d'encre de la marque, sans reprendre de couleur de mémoire.
- **Chrome** · nav : bandeau (nom en Bevan, cinq liens, bouton Devis), filet de 5 pt au-dessus ; la barre qui se rétracte (draw) arrive en phase 2 · pied : énoncé (une phrase ajustée, faits en rangées, bouton), puis KywFooter
- **Hero** · affiche imprimée : GRAINS / DE FOLIE ajustés à la colonne 1 à 7, plaque photo cadrée en colonnes 8 à 12. Dérogation au Poster plein cadre : le thème interdit le texte sur photo.
- **Signature** · GRAINS / DE FOLIE en Six Caps ajusté à la mesure, « DE FOLIE » en vermillon (une ligne, pas un mot dans une phrase)
- **Sections** · Hero · Index des cinq formules · Atouts (rangées sur bande) · Compte « 11 » salles · Concepts d'hiver (2 plaques) · Références (texte) · Clôture énoncé
- **Material** · real : nom, baseline, cinq formules, onze salles, deux concepts, deux contacts nommés, références du site, photos du client · pictures : 7 photos du client, imprimées en duotone encre · absent : prix, horaires, avis, réseaux, GPS
- **Comp** · c1 retenu (voir comp.md)
- **Sweep** · phase 3

# DESIGN.md · Grains de Folie (legacy)

## Approche
Macrostructure : multi-pages à index ; empreinte `Heading|Body|Divider|Button|Image|Reveal` = Six Caps ajusté | Archivo Narrow | filet 5 pt | bloc plein encre | plaque cadrée double filet | aucun reveal. Posture : calme, imprimée, aucune chorégraphie (l'original n'avait que des apparitions Divi : un seul reveal au plus, prévu phase 2 ou aucun, le thème étant fixe).
Dérogations : hero Poster → affiche (texte jamais sur photo) ; reveals Divi supprimés ; `data-endpoint=""` sur le formulaire de devis (70) ; menu burger remplacé par une seconde ligne de liens sous 60rem.
Test miroir : un autre traiteur obtiendrait Conversational FAQ ou un hero plein cadre ; ici la combinaison affiche + index + compte de salles vient du contenu (cinq formules, onze salles). Décision changée : la forme du tirage.

## Thème
Broadside, `bill` (3/3, seed ci-dessus). Papier crème grainé, encre quasi noire, un vermillon. Six Caps (titres ajustés), Bevan (têtes de section, noms), Archivo Narrow (lecture). Photos : duotone encre sur papier (`base.css`), carrées, cadre double filet. Texture : grain seul (`.grained`).

## Tokens (extraits de `tokens.css`)
paper `oklch(92% 0.028 88)` · paper-2 `88.5%` · ink `oklch(18% 0.01 50)` · muted `43%` · accent `oklch(53% 0.19 33)` · rules 1 / 3 / 5 pt · rayons 0 · conteneur 1440 px, gouttière 64 px, 12 colonnes, espacement en pas de 4 px.

## Composants
- **Nav** : bandeau de 72 px, filet de 5 pt, lien courant souligné, bouton plein « Devis » (un plein par page).
- **Index des formules** (remplace la Carte, sans prix) : rangées nom Bevan colonnes 1 à 5, description 6 à 10, « Le détail » à droite ; filet de 5 pt en tête, filets fins entre lignes. Prix : « sur devis » marqué `data-placeholder`.
- **Rangées** (`Rows`) : étiquette Bevan à gauche, fait à droite ; pas de carte dans une carte.
- **Horaires** : sans objet pour un traiteur (dossier.md) ; remplacé par la clôture : adresse, téléphone, e-mail, zone. Aucun horaire inventé.
- **Pied (clôture)** : énoncé ajusté « Parlez-nous de votre événement », faits en rangées, un bouton ; mention de crédits ; puis `KywFooter` (bandeau clair du paquet, non repeint).
- **Photo** : `<figure>` + `data-slot` + `data-alt`, `width`/`height`, `srcset` 640/960/plein, hero `fetchpriority=high` et lazy ailleurs ; légende = un fait.
- **Formulaire** (devis) : bande vermillon, champs crème à filet d'encre, bouton d'encre ; états complets en phase 2.

## Sur-utilisation
- [x] 1. Un fichier Hallmark par étape lu ou lancé · preuve : `theme.mjs deal/draw/scaffold`, `sloplint --before`, `capture.mjs` (journal `.logs/legacy-*.log`)
- [x] 2. Tout colour et toute police par token · preuve : `page.css` ne contient que `var(--…)` (grep)
- [x] 3. noindex et mention KYW sur chaque page · preuve : grep des 8 pages de `dist/` (`noindex=1 kyw=1`)
- [x] 4. Aucun tiret cadratin, apostrophes typographiques · preuve : grep `—` et `–` sur `src/` (voir ETAT.md)
- [x] 5. Rien d'inventé (prix, avis, horaires, réseaux absents) · preuve : `site.ts` ne contient que des faits de `dossier.md`/`donnees.json`
- [x] 6. sloplint rendu sur l'accueil (`--render --stage hero --url`) · preuve : 0 FAIL, 0 REFLEX, 1 WAIVED (23) ; `:focus-visible` global dans base.css, 3 px accent sur boutons, anneau intérieur 3 px sur champs ; le FAIL 34 statique sur Base.astro est levé par un `<style is:global>` en tête

### Phase 2
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `transition: all` = 0 ; transitions listées (couleur, opacity, transform, outline instantané) ; le tirage anime `clip-path`
- [x] 7. Reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : `page.css` bloc « Phase 2 » : tirage et reveal sous `prefers-reduced-motion: no-preference` ; reveal sous `.js [data-reveal]` ; nav ne se rétracte pas sous mouvement réduit (Base.astro)
- [x] 17. Hero sans `vh` (6a) · preuve : grep `100vh` = 0 ; hauteur du hero naturelle, `--fit-cap` en vh seulement pour plafonner la taille de police ; popover mobile en `100dvh`
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky (`.nav`, `--z-sticky-nav`), `scroll-padding-top` 96 px dans base.css
- [ ] 20. Radios-onglets (53) · sans objet : aucun onglet sur ce site
- [ ] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `.js [data-reveal]:not(.is-in)` ; sans IntersectionObserver tout est montré ; un reveal par page (index, formules, salles, concepts)
- [x] 23. États d'input (39a) · preuve : défaut, hover natif, focus (anneau 3 px inset instantané), rempli, invalide (`aria-invalid` + outline error + aide en pastille papier), disabled (opacité, pointillé, curseur), succès « non envoyé »
- [ ] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucune
- [x] 29. Aucun faux envoi (70) · preuve : devis.astro, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié » vérifié en navigateur ; `data-endpoint=""`, `novalidate`
- [x] 30. SVG décoratifs (33) · preuve : seul SVG = grain en data-URI CSS, aucun `<svg>` dans le DOM
- [x] 48. Hover : un signal, conteneur, pas de rebond, pas de toast (11, 12, 16) · preuve : hover dans `@media (hover: hover)` (7 règles), rangée d'index = un changement de couleur
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48 px, nav 44 px, toggle et fermer 44 px, liens de nav 44 px de haut
- [x] 56. Un primaire rempli (F4) · preuve : recette `.btn` ink unique ; lien courant de la nav en contour ; clôture sans bouton sur /devis/ (prop `hideCta`) ; sloplint F4 = 0 après correction
- [x] 58. Une recette de conteneur ; un pattern de scroll (F8) · preuve : filets et bandes, aucune carte ; aucune chorégraphie scroll
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css lignes 7 à 9
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, `scrollWidth` = 375 sur les 7 pages à 375 (Playwright), menu popover sous 60rem, gouttière 16 px, formulaire sur une colonne

Composants ajoutés : **Nav** : bandeau sticky qui se rétracte (translateY 100 %, descente > 160 px, retour à la remontée, toujours visible au focus), menu `<nav popover>` sous 60rem (feuille encre plein écran, Échap et bouton Fermer), « Demander un devis » dans la nav (verbe). **Lignes ajustées** : `--fit-cap` (vh) plafonne l'affiche ; `data-fit-row` met GRAINS / DE FOLIE et la clôture sur une rangée au-dessus de 60rem. **Compte « 11 »** : fixe (24 rem) à gauche, texte à droite au-dessus de 60rem.
