**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 5 routes (/, /menu/, /presse/, /les-allergenes/, /plan/) plus 404
- **Before** · Floor 270 FAIL (dont 233 couleurs hors jetons du thème WordPress), Reflex 11 ; la photo de façade, la carte à jour et l'article de presse restent
- **Keeps** · les 30 liens (tel, Facebook, PDF de la carte, menus 40 et 55 €, carte anglaise) · les cinq routes · le texte de la presse mot pour mot · les 14 allergènes
- **Files** · création du paquet `sites/le-myconos-legacy/` · aucune modification ailleurs
- **Shape** · Photographic (08) · le tirage a5dee0 donnait Letter, écarté : le site d'origine est piloté par la photo et la carte, pas par une lettre personnelle ; deux autres propositions du tirage gardées (pied en colonnes d'index, horaires et adresse en section propre) ; « prochains créneaux en boutons » écarté : la réservation est téléphonique, aucun créneau réel
- **Theme** · Solstice, dealt 1/3, seed restaurant-namur-greek-seasonal-b334·ec28d917·2026-12-17·r0 (papier crème, encre brune, vermillon, or : « le généreux soleil de Grèce » de la page Presse ; les nappes bleues des photos font le contrepoint froid). Écartés : Vellum (lettre gothique et parchemin, lit l'Allemagne médiévale, déjà pris par Bossimé), Spore (noir café, trop sombre pour une terrasse au soleil)
- **Chrome** · nav : banner (le bandeau se rétracte au défilement descendant, transform seulement),  nom en Yeseva, cinq routes, un bouton d'appel ; pied : colonnes d'index sur bloc brun puis KywFooter
- **Hero** · Poster conservé : façade en plein cadre, plaque crème à gauche en bas avec titre, une phrase, appeler et carte
- **Signature** · la façade aux nappes bleues sous une plaque crème dont l'unique action est le numéro de téléphone
- **Sections** · Hero · Carte en bref (six plats en lignes avec prix) · Salle (déclaration puis photo en bande) · Menus de groupes (deux puits) · Avis (bande brune, trois extraits) · Horaires et adresse · Réservation avec photo
- **Material** · réel : carte 2026 et prix, horaires, adresse, téléphone, presse, avis attribués, menus 40 et 55 € · images : 5 photos du client sur 10 (les trois horodatées 2005 et celle aux visages écartées, la salle de service écartée) · absent : note Google, e-mail, photos de plats
- **Comp** · 2 comps HTML, c1 retenue (voir `comp.md`)
- **Sweep** · phase 3

## Approche

- Macrostructure : 08 Photographic, empreinte `petit titre sur plaque | prose courte | filets, bord d'image | lien verbe | photo plein cadre | aucun reveal`.
- Posture : mêmes routes qu'avant ; hero Poster (photo plein écran), calme, aucun pattern de scroll.
- Dérogations : galerie de 14 vignettes ramenée à cinq photos réparties (83) ; iframe de plan remplacée par deux liens (33, tiers) ; faux envoi : sans objet, pas de formulaire ; `waive 8` (séquence gardée, compositions neuves).
- Test miroir : un voisin avec le même site aurait aussi une plaque crème sur la façade ; ce qui change ici : plaque posée à gauche en bas et carte en lignes en premier après le hero, sans bande de chiffres ; décision changée par rapport au défaut : la carte précède la salle.

## Thème

Solstice : `src/styles/tokens.css` fait foi. Papier `oklch(94% 0.03 80)`, encre `oklch(27% 0.05 50)`, signal vermillon `oklch(54% 0.20 24)` (primaire, focus, un filet), or en filets seulement. Yeseva One (titres), Archivo (texte), Archivo Narrow 600 (petits textes, boutons). Carrés partout sauf les boutons en pilule ; puits : bordure 2 px, filet or en retrait, ombre dure `--shadow-card`.

## Composants

- **Carte** : lignes (Rows), titre en Yeseva à gauche, prix `tabular-nums` à droite, description sous le nom ; filets, ni bordure ni ombre ; nom et prix restent visibles à 375 px. Page `/menu/` : index d'ancres puis une section par rubrique, titre collant en colonne, fonds alternés papier et papier-2. Liens vers les PDF complets en pied de page (conservés).
- **Horaires** : Schedule en `<dl>`, mercredi en `--color-muted` sans barré, pas d'icône, dits sur l'accueil (section propre) et sur le plan ; le pied les résume en mots. Jour courant : phase 2.
- **Pied** : colonnes d'index (adresse et téléphone, résumé des heures, plan du site) sur bloc brun, `data-credits`, aucune mention « Tous droits réservés », aucune lettre d'information ; puis `KywFooter`.
- **Photo** : `<figure>` avec `data-slot`, `data-alt`, `width`, `height`, `object-position`, hero `fetchpriority="high"`, autres `loading="lazy"` ; légende = un fait. Un seul fichier WebP par photo (800 à 1200 px de large, pas de `srcset` utile).
- **Puits** (menus de groupes), **bande brune** (avis, une seule), **plaque** du hero : même fabrique (bordure 2 px, filet or, ombre dure).

## Sur-utilisation

- [x] 1. Floor lu et appliqué (jetons, `overflow-x: clip`, focus) · preuve : `src/styles/page.css:14`, `base.css`
- [x] 2. Audit avant (`--before`) et lecture des captures · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 3. Deal, draw, scaffold, stamp · preuve : `page.css:1-3`, `.hallmark/log.json` (journal partagé)
- [x] 4. Comp avant build, choix écrit · preuve : `comp.md`
- [x] 5. Noindex, mention KYW, pied sur chaque route · preuve : grep des six HTML de `dist/le-myconos/legacy/` (1 `kyw-signature`, 1 noindex, 1 mention chacun)
- [x] 6. Aucun tiret cadratin, apostrophes et insécables · preuve : contrôle Python des six HTML (0 tiret)
- [x] 7. Rien d'inventé : données de `donnees.json` et du HTML d'origine, avis mot pour mot avec source · preuve : `src/data/carte.json`
- [ ] 8. Sweep sloplint `--render` et revues : phase 3 (`sloplint src` : 0 FAIL réel, le FAIL 34 vient de `base.css` importé)

### Phase 2 : interactions, états, hero review (17/12/2026)

Stamp : `hero-review: ship (self) · 2 findings · 0 resolved` (pas d'outil Agent en session : auto-notation `self`, relue sur la planche des quatre `hero-*` ; findings : façade de 800 px floue à 1920, matière à demander au client, `unresolved` ; plaque qui occupe les deux tiers du premier écran à 375, contenu fixe, accepté) · `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.

Motion (Solstice : calm, `--ease-out`, aucun rebond) : une seule entrée, au chargement de l'accueil (la façade se pose de 1,04 à 1, la plaque monte de 14 px, 420 ms, CSS seul, sans script, aucun reveal au défilement : l'empreinte reste `aucun reveal`). Barre de nav qui se rétracte (draw) : `translateY(-100%)` au-delà de 240 px en descendant, revient en remontant, au focus clavier ou menu ouvert. Jour courant dans les horaires (étape de surface) : repère posé par script, fuseau Europe/Brussels, fermetures exceptionnelles lues dans `data-fermetures`.
Nav : primaire rempli unique par écran (F4) : le bouton d'appel de la barre devient `btn--outline` (le rempli reste dans le hero puis dans la clôture) ; sous 60rem, `<nav popover>` avec bouton Menu (`popovertarget`), Fermer, Échap, clic extérieur natifs ; sans script le popover reste natif.
Formulaire, switcher de carte, vidéo, auto-rotation, tooltip : sans objet (réservation par téléphone, carte en index d'ancres, une photo fixe).

- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `page.css:26`, grep `transition: all` = 0 ; seuls transform, opacity, couleurs
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css` (`:focus-visible`), `page.css:27` (`.btn:focus-visible`, `transition: none`), focus clair sur bande brune
- [x] 7. Fallback reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : `page.css:106`, `base.css:25` ; contrôle `javaScriptEnabled:false` + `reducedMotion:reduce` : plaque opacity 1, animation none, nav visible
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css:93` (`min(100dvh - var(--header-h), 820px)`), aucun `vh` nu
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky à `top: 0` (`page.css:49`, z 300) ; le titre collant de /menu/ est à `top: 96px`, sous la barre
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun onglet, carte en index d'ancres
- [x] 21. Vidéo de fond conforme (28a, 28b) · sans objet : photo fixe, `fetchpriority="high"` sur le LCP
- [x] 22. Reveal sous `.js` seulement (62) · sans objet : aucun reveal qui cache du contenu ; l'entrée du hero est une animation CSS `backwards` qui se termine d'elle-même
- [x] 23. États d'input (39a) · sans objet : aucun champ ; états des boutons (repos, hover, focus, active, disabled) `page.css:26-39`
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun
- [x] 29. Aucun faux envoi (70) · aucun formulaire ; réservation = `tel:` conservé
- [x] 30. SVG décoratifs `aria-hidden` (33) · aucun `<svg>` dans les pages ; favicon seulement
- [x] 48. Hover : un signal, sur le conteneur, pas sur un non-interactif, pas de rebond ni toast (11, 12, 16) · preuve : `page.css:40-45` (`@media (hover: hover)`), `.well:hover .link`, lignes de carte sans hover
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `page.css:28-29`, `.btn` 48 px, `.btn--sm` 44 px, lien en ligne 44 px, nav popover 52 px
- [x] 56. Un primaire rempli (F4) · preuve : barre en `btn--outline`, un seul rempli dans le premier écran
- [x] 58. Une recette de conteneur (bordure 2 px, filet or, ombre dure) ; pilule seulement sur les boutons ; aucun pattern de scroll (F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color`, `accent-color` (F16) · preuve : `base.css:7-9`
- [x] 72. Responsive : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, `dvh`, safe-area (`.container`, `viewport-fit=cover`), schedule restacké (6,5 rem) · preuve : `scrollWidth` = 375 sur les cinq pages, CTA du hero à y 532-580 (375x740) et 648-696 (1280x800)
