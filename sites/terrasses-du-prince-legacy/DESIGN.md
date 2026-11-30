# DESIGN · Les Terrasses du Prince (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 6 pages (/, /la-carte/, /menu-fete-a-emporter/, /job/, /contact/, /404)
- **Before** · 186 FAIL, 81 REFLEX (CSS WordPress/Divi) · un hero photo fort qui reste, un blob gris qui part
- **Keeps** · les 23 liens (Tablebooker, tel:, mailto:, réseaux, pages du site d'origine), les routes, la baseline, la copie de l'accueil, la photo du hero
- **Files** · create: tout `sites/terrasses-du-prince-legacy/` · delete: none
- **Shape** · Photographic (kept, empreinte `Heading: statement bas gauche|Body: carte en lignes|Divider: filet encre 2px et bande brune|Button: pilule vermilion + lien souligné|Image: photo plein cadre|Reveal: aucun`). Le tirage proposait Catalogue ; échangé : le site d'origine est une one-page à hero photographique, on garde la posture (Poster) et l'on reprend du tirage la nav slab, le pied mast et la carte en Switcher juste après le hero.
- **Theme** · Solstice, dealt 1/3, seed `restaurant-namur-brasserie-seasonal-48c9·d1b62838·2026-11-30·r0` (papier crème, encre brune, or en filets, un vermilion). Écartés : Vellum (gothique, trop froid pour un décor floral de brasserie), Squeeze (vert forêt, déjà pris par Bayti dans le journal).
- **Chrome** · nav : dalle brune pleine largeur, nom en Yeseva, six liens d'origine, bouton Réserver à droite · pied : mast (le nom très grand, adresse, liens, réseaux, crédits) puis KywFooter
- **Hero** · Poster : la salle plein cadre, titre en bas à gauche sur voile brun, une phrase, deux actions
- **Signature** · la salle fleurie au soir, plein cadre, avec la réservation dans la nav et le hero
- **Sections** · Hero · Carte (Switcher midi, brasserie, desserts) · Showcase photo des plats · À propos (Split) · Bande brune des fêtes (Rows) · Bar (well, Rows en deux colonnes) · Horaires (Schedule) et adresse · Réservation (Band papier + photo) · Pied
- **Material** · real : carte, prix, horaires, adresse, téléphone, e-mail, liens · pictures : 3 photos du client sous le hero (plats, salle, table) + le hero · absent : avis Google, abonnés, couverts, histoire d'origine
- **Comp** · c1 choisie (titre à gauche) · voir comp.md
- **Sweep** · phase 3

## Approche
Macrostructure Photographic (08) gardée : one-page, hero Poster, calme. Dérogations : popup retiré (dropped), blob gris retiré (80), carte PDF doublée d'une carte HTML (le PDF reste en lien), `vh` en `dvh`, formulaire de contact `data-endpoint=""` (70), `waive 8`. Test miroir : un voisin avec un site de brasserie obtiendrait Poster + Switcher + pied mast ; la différence tient à la salle fleurie, à la bande brune des fêtes (spécifique à l'offre) et au Schedule avec samedi midi fermé ; décision changée par rapport au tirage : hero Poster au lieu d'Index.

## Thème
Solstice (light/high-contrast-serif/warm), dealt 1/3. Le crème et le brun portent le décor sombre sans l'imiter ; l'or ne sert qu'aux filets, le vermilion au bouton principal et à l'anneau de focus.

## Tokens
Lus dans `src/styles/tokens.css` : papier `oklch(94% 0.03 80)`, encre `oklch(27% 0.05 50)`, vermilion `oklch(54% 0.20 24)`, or `oklch(74% 0.14 75)`, Yeseva One (titres), Archivo (texte), Archivo Narrow 600 (petits textes, boutons). Une seule autre valeur de couleur : `--color-scrim` (voile du hero) déclaré dans `page.css`.

## Composants
- **Carte** : Rows (nom Yeseva à gauche, description dessous, prix tabulaire à droite, filet 1px), Switcher `role="tablist"` midi/brasserie/desserts, premier panneau visible sans script. Page `/la-carte/` : toutes les catégories du PDF en deux colonnes.
- **Horaires** : Schedule en `<dl>`, un jour par ligne, samedi midi « Fermé » en `--color-muted`, jour courant par fond `--color-paper-2` (script de trois lignes), dits une seule fois.
- **Pied** : mast, 200 à 400 px, adresse, liens, réseaux, `data-credits`, puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, les autres `loading="lazy"`, légende = un fait.

## Sur-utilisation
- [x] 1. Hallmark SKILL.md, redesign.md, layout.md, anatomy.md (book), thème Solstice lus · preuve : ce fichier, Picks
- [x] 2. Audit `sloplint --before` · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 3. deal / draw / scaffold / stamp · preuve : `src/styles/page.css:1-3`, journal `.hallmark/log.json`
- [x] 4. Comp avant build · preuve : comp.md (capture de c1 non conservée, voir ETAT)
- [x] 5. Build statique · preuve : `scripts/q.sh build` OK, 6 pages
- [ ] 6. `sloplint --render` sur le site construit : phase 2 (rendu navigateur hors périmètre de la phase 1) ; passe sans rendu sur `src/` : 1 FAIL 34 faux positif (règle dans `base.css:2`), 0 FAIL autre.
