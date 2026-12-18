**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full. **Before** : portail grignoux.be (sombre, 12 entrées, modale de région, affiche de film en hero).
- **Keeps** : routes brasserie (Brasserie Sauvenière, autres brasseries), carte et prix du PDF, horaires, téléphone, courriel, Facebook, engagements, ton factuel.
- **Files** : `src/styles/{tokens,base,page}.css`, `src/components/`, `src/pages/` (index, carte, pratique, autres-brasseries, 404), `src/data/{site.ts,carte.json}`.
- **Shape** : Marquee Hero, hero Index (l'offre ouvre, prix visibles dès le premier écran).
- **Theme** : Solstice (dealt 1/3, seed `restaurant-liege-cinema-brasserie-cce1·a3cd9f2b·2026-12-18·r0`). Écartés : Vellum (blackletter et ultramarine, trop archaïque pour une brasserie de cinéma), Atelier (slate froid, hospitalité générique). Solstice : encre brune chaude et un vermillon, la lumière basse des salles de cinéma, bière et pâtisserie.
- **Chrome** : nav masthead (nom à gauche, liens à droite), pied en colonnes d'index.
- **Hero** : Index ; h1 « Brasserie Sauvenière », puits « Pour se repérer » de quatre lignes à prix réels.
- **Signature** : l'index de prix ruled (filets, Yeseva One pour les prix) et le puits à filet d'or intérieur.
- **Sections** : hero, salle plein cadre, carte (deux colonnes Rows), bande brune bière, formules (deux puits à grands prix), horaires et adresse.
- **Material** : photo (une du client ; deux libres illustratives marquées). Draw `fbc83f`, pris tel quel : Marquee/Index, masthead, index columns ; échange nommé : « les prochaines heures libres en boutons » n'existe pas (pas de réservation), remplacé par le tableau d'horaires.
- **Comp** : 2 built, c1 chosen (voir `comp.md`). **Sweep** : phase 3.

# DESIGN.md · Brasserie Sauvenière (Les Grignoux)

## Approche
- **Macrostructure** : portail à fiche brasserie, ramenée à un site de 4 routes (accueil, carte, mode d'emploi, autres brasseries). Empreinte `Heading|Body|Divider|Button|Image|Reveal` : titres Yeseva, filets, deux boutons, une grande image, aucun reveal (phase 2 : calme).
- **Posture** : calme ; hero Index (l'offre ouvrait la page d'origine) ; pas de scroll orchestré.
- **Dérogations** : modale de région et cookies bloquants supprimés (nul besoin sur une maquette) ; carrousel d'affiches : supprimé (c'est du cinéma, pas la brasserie) ; réservation : le site n'en a pas, aucun faux envoi ; `dropped` : agenda des films, abonnements, accès PMR (autres sujets du portail).
- **Test miroir** : un voisin avec le même portail obtiendrait un site sombre à pastilles ; ici papier crème, encre brune et un index de prix. Décision changée pour le test : ne pas ouvrir sur la photo de salle (sombre, 1 200 px).

## Thème
Solstice, dealt 1/3, seed `restaurant-liege-cinema-brasserie-cce1·a3cd9f2b·2026-12-18·r0`, lumière `long-light`. Tokens : `src/styles/tokens.css` (crème `oklch(94% 0.03 80)`, encre `oklch(27% 0.05 50)`, vermillon `oklch(54% 0.20 24)`, or en filets). Polices : Yeseva One, Archivo, Archivo Narrow (auto-hébergées, `public/fonts/`).

## Composants
- **Carte** : Rows (nom col. 1, prix à droite en chiffres tabulaires, description en petit). Pas d'icône, pas de carte dans une carte, filets seuls (F6, F24, F25). Référence `layout.md` § 5.
- **Horaires** : tableau Schedule (jour, bar, cuisine), `<th scope>`, saison citée en légende, une seule fois (accueil, section de fin). Jour courant : phase 2.
- **Pied** : index columns (le site, contact, images), crédits des photos, puis `KywFooter`. Décision : adresse et horaires dits une fois, dans la section « Horaires et adresse » ; le pied ne les répète pas (gate 69).
- **Photo** : `<figure>` + `data-slot`, `width`/`height`, `srcset`, hero lazy sauf la salle (`eager`), légende = un fait ; illustratives marquées `data-placeholder` et créditées.
- **Nav** (phase 2) : masthead 78 px, nom à gauche et liens à droite ; sous 60rem, `<nav popover>` ouvert par un bouton « Menu » (`popovertarget`, Échap et clic hors du panneau pour fermer, bouton « Fermer », panneau en fondu sur `transform`/`opacity` avec `@starting-style`). Non sticky (pas de sticky superposé à gérer). Pas de « Réserver » : le site n'a pas de réservation. Lien courant par `aria-current`. Skip link conservé.
- **Boutons** : un primaire rempli par page (« Voir la carte », hero) ; « Itinéraire » rétrogradé en secondaire. Secondaire typographique : filet encre, filet vermillon qui se déploie en `scaleX` au survol. Huit états : repos, hover (sous `(hover: hover)`), focus-visible, `:active` (1 px), `:disabled` / `aria-disabled` (trois canaux : couleur, barré, curseur). Labels = verbes ou lieux (« Voir toute la carte », « Horaires et adresse »).
- **Formulaire / switcher** : sans objet (aucune réservation, la carte est une page à ancres).
- **Reveal et motion** : caractère calme (Solstice : « no reveal, no counter, no loop »). Aucun reveal, aucune boucle. Mouvement : fondu entre pages (`@view-transition`, 220 ms, désactivé sous reduced motion) et le filet des secondaires. Aucun contenu caché au repos.
- **Jour courant** : script additif de 10 lignes (Europe/Brussels) ; la ligne du jour reçoit `aria-current="date"`, un fond or léger, un filet vermillon et « aujourd’hui ». Sans script, le tableau est complet.
- **Horaires au téléphone** : tableau restacké sous 40rem (jour, puis Bar et Cuisine en deux colonnes avec `data-label`).

## Sur-utilisation
- [x] 1. Audit écrit depuis les captures · preuve : AUDIT.md
- [x] 2. Approche conservée nommée · preuve : DESIGN.md § Approche
- [x] 3. Deal 1/3 et draw tamponnés · preuve : src/styles/page.css:1-3
- [x] 4. Comp avant build, choix écrit · preuve : comp.md
- [x] 5. Données réelles seulement, illustratifs marqués · preuve : src/data/site.ts, `data-placeholder` dans Photo.astro
- [x] 6. Noindex, mention KYW, KywFooter sur chaque page · preuve : grep dist (5 pages, 1 kyw-signature chacune)
- [x] 7. Aucun tiret cadratin ni demi-cadratin · preuve : contrôle Python sur dist et src
- [x] 8. Espaces insécables avant € et % · preuve : contrôle Python sur dist (0 espace simple)
- [ ] 9. Sloplint `--before` et rendu : non lancé en phase 1 (portail dynamique) ; sloplint sur le build : phase 3
- [x] 2. Pas de `transition: all` ni d'animation de géométrie · preuve : grep src (0), page.css bloc `/* boutons */` (transform, couleur)
- [x] 6. `:focus-visible` partout, instantané, 3:1 · preuve : base.css `:focus-visible` (outline 2 px vermillon), page.css `.btn:focus-visible`
- [x] 7. Reduced motion sur chaque animation, contenu visible sans script · preuve : base.css (règle globale), page.css `@media (prefers-reduced-motion: no-preference)` pour la vue de transition ; aucun contenu masqué par `.js`
- [x] 17. Hero sans `vh` · preuve : `dvh` dans `.photo--wide`, hero sans hauteur fixe
- [x] 19. Aucun sticky · preuve : page.css `.mast` (non sticky)
- [x] 20, 21, 22, 24. Sans objet : pas de radios-onglets, de vidéo, de reveal, de tooltip ni d'auto-rotation
- [x] 23, 29. Sans objet : aucun formulaire, aucun faux envoi
- [x] 30. SVG décoratifs `aria-hidden` · preuve : aucun SVG dans src (favicon seulement)
- [x] 48. Hover : un signal, `(hover: hover)`, pas d'effet sur non-interactif, pas de rebond, pas de toast · preuve : page.css `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px · preuve : `.btn` min-height 48, `.mast__toggle` 44, liens 44 sous `(pointer: coarse)`
- [x] 56. Un primaire rempli · preuve : sloplint F4 sans alerte (hero stage)
- [x] 58. Une recette de conteneur (puits), pilule limitée aux boutons · preuve : page.css `.well`, `.btn`, `.mast__toggle`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color`, `accent-color` · preuve : base.css
- [x] 72. Responsive : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, tableau restacké, gouttière 16 px · preuve : captures 375 (`.shots/lg-legacy2/m-*.png`), scrollWidth = 375 sur les 4 pages
- [x] 9 (partiel). Sloplint rendu, stage hero : 0 FAIL, 0 WARN, 0 REFLEX, 6 NOTE (mots du hero, texte du client) · preuve : `.logs/lg2-sloplint.log`
