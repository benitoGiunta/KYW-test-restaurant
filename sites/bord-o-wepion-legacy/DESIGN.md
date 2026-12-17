**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 5 pages (/, /carte, /ecailler, /reservation, 404)
- **Before** · 1167 FAIL · 255 REFLEX sur le HTML Wix ; pop-up et cookies sur le hero ; la carte HTML avec prix et les photos restent
- **Keeps** · liens de réservation (aurorarestaurant.pro, seat-flex), `tel:`, `mailto:` (dont la commande de plateaux), deux PDF d'origine, la carte, le nom, la baseline
- **Files** · create: tout `sites/bord-o-wepion-legacy/` · edit: aucun autre dossier · delete: none
- **Shape** · Photographic (macrostructure 08, celle de l'original : photos en plein cadre, texte en annotation) ; le draw 97e479 donnait Conversational FAQ, écarté parce que la matière est photographique
- **Theme** · Solstice, dealt 2/3, seed restaurant-namur-brasserie-french-cc06·01e8588b·2026-12-17·r0. Écartés : Spore (sombre, bougies : la salle et la terrasse sont en lumière du jour), Vellum (gothique, trop de patrimoine pour une brasserie moderne). Brun et crème de Solstice proches du brun du bandeau d'origine (#6E5645 et crème #E3D1C0) ; le vermillon rappelle le liseré rouge des assiettes Bord'O
- **Chrome** · nav : pastille flottante (nom, deux liens, Réserver) · pied : colonnes d'index sur brun
- **Hero** · Poster : façade vitrée en plein cadre, plaque de papier au bas à gauche (titre, une phrase, réserver, téléphone)
- **Signature** · la façade vitrée du quai sous une plaque de papier qui porte le nom et la réservation
- **Sections** · Hero · Band (Écailler) · Split (à propos, salle) · Rows (six plats) · Showcase (terrasse) · Schedule (venir) · Close (réservation) · Footer
- **Material** · real: toute la carte, les prix, les horaires, les plateaux · pictures: 7 photos du client · absent: avis, chiffres, presse, Instagram
- **Comp** · 2 comps, c1 retenue (voir comp.md)
- **Hero review** · hero-review: self · fix · 4 findings · 3 resolved · 1 partial (sous-agent indisponible en session d'agent : auto-notation, voir ci-dessous)
- **Comp** · comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800), voir comp.md
- **Motion** · calm · un seul reveal (rangées de l'accueil), aucune boucle, aucun pattern de scroll
- **Sweep** · phase 3 faite le 17/12/2026 : sloplint --render sur 4 URL, 0 FAIL, 0 REFLEX ouvert (5 waivers : 8, 59, 69, 77, 78), 2 answered (F6, F20), WARN dismissed (voir RAPPORT.md § 3)
- **Finish review** · finish-review: self · 3 findings · 3 resolved 0 unresolved · gap: aucun écart stamp/page mesuré (sous-agent indisponible en session d'agent)

## Approche (conservée)
Macrostructure 08 Photographic (empreinte : Heading petit sur plaque | Body bandes photo et Range | Divider bord d'image | Button lien verbe | Image plein cadre | Reveal aucun). Posture : Poster, calme, aucun pattern de scroll. Routes gardées : accueil, menu devient `/carte/`, réservation ; ajout de `/ecailler/` pour les annonces PDF d'origine. Dérogations : pop-up et bandeau cookies d'origine retirés (gate 18 et clarté), annonce Écailler en bande (waive 8, séquence gardée, composition neuve) ; hero `vh` devient `dvh`.
Test miroir : un voisin avec le même site aurait une brasserie en plaque centrée ; ici la plaque est ancrée à gauche sur une façade et le pied est brun en colonnes d'index : décision changée, la bande ink de l'annonce juste sous le hero.

## Thème et tokens
Lus dans `src/styles/tokens.css` : paper oklch(94% .03 80), ink oklch(27% .05 50), accent vermillon oklch(54% .20 24), or `--color-gold` pour les filets seulement. Polices : Yeseva One (titres), Archivo (texte), Archivo Narrow 600 (petits textes, boutons), auto-hébergées dans `public/fonts/`. Rayons : 0 sauf le couple de boutons et la nav en pastille.

## Composants
- **Carte** : Rows, titre colonnes 1 à 5, prix à droite en `tabular-nums` (F6) ; boissons en listes `dl` à deux colonnes de texte ; filets, pas de bordure ni d'ombre (F24).
- **Horaires** : Schedule en `dl` avec `<time>`, dits une fois par page, en fin de page ; pas d'icône ; jour courant marqué en phase 2.
- **Pied** : colonnes d'index (nom, plan du site, adresse, contact), crédits photo `data-credits`, puis `KywFooter`.
- **Photo** : `<figure>` + `data-slot` + `data-alt`, `width`/`height`, `srcset` 800w et pleine largeur, hero `fetchpriority="high"`, légende hors du slot.
- **Nav, bouton, reveal** : nav et boutons posés en statique ; menu mobile et états complets en phase 2.

## Sur-utilisation
- [x] 1. Hallmark SKILL.md et redesign.md lus · preuve : AUDIT.md, DESIGN.md
- [x] 2. Audit sloplint --before · preuve : .hallmark/before.txt (1441 lignes)
- [x] 3. deal/draw/scaffold, journal partagé · preuve : .hallmark/log.json (entrée bord-o-wepion-legacy)
- [x] 4. Stamp, critique et waivers dans les 40 premières lignes · preuve : src/styles/page.css:1-12
- [x] 5. Deux comps, choix écrit · preuve : comp.md, .hallmark/comps/c1.png c2.png
- [x] 6. Photos du client en priorité, pas de stock · preuve : public/photos (p01, p02, p05, p09, p12, p14)
- [x] 7. Pied KYW sur chaque page, noindex · preuve : grep des 4 routes dans dist/bord-o-wepion/legacy
- [x] 8. sloplint --render sur le build · preuve : .logs/sloplint.log ligne finale « 0 FAIL, 5 WARN, 9 WAIVED, 2 ANSWERED », kept : 1167 FAIL / 255 REFLEX avant, 0 / 0 après, rendu tourné (20 captures)
- [x] 9. Motion, états complets, nav mobile · preuve : lignes ci-dessous
- [x] 2. Pas de `transition: all`, aucune animation de géométrie (10a) · preuve : grep page.css, transitions listées (color, background-color, border-color, opacity, transform)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:9 (accent sur papier), page.css `.band--ink :focus-visible, .sitefoot :focus-visible` (or clair sur brun) ; Tab sur 9 arrêts à 1280 et 375, outline solid 2px chaque fois (c2-bow-focus)
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : page.css `@media (prefers-reduced-motion: reduce), print` sur `[data-reveal]` et `.nav__menu` ; mesure : opacité 1 sur les 6 rangées sous reduced motion et JavaScript coupé
- [x] 17. Hero en `dvh` (6a) · preuve : page.css `.hero { min-height: 100dvh }`
- [x] 19. Sticky non superposés (56) · preuve : nav fixed `--z-sticky-nav` (300) ; seul sticky `top: 0` absent : h2 de carte `top: var(--space-3xl)` (96 px) sous la pastille (88 px), `scroll-padding-top` 96 px
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun switcher (la carte est une page longue avec rail de liens `.jump`)
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js [data-reveal]`, Base.astro script (IntersectionObserver, repli `is-in` immédiat sans IO)
- [x] 23. États d'input (39a) · sans objet : aucun champ, la réservation est le lien externe aurorarestaurant.pro conservé
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun tooltip, aucune boucle
- [x] 29. Aucun faux envoi (70) · sans objet : aucun formulaire ; `mailto:` et `tel:` conservés
- [x] 30. SVG décoratifs `aria-hidden` (33) · sans objet : aucun SVG dans les pages (favicon seul)
- [x] 48. Hover : un signal, sur le conteneur, pas sur un non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `@media (hover: hover)` sur `a:hover`, `.btn*:hover`, `.nav__links a:hover`, `.nav__toggle:hover` ; lignes de carte sans hover ; easings `--ease-out` / `--ease-in` sans dépassement
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn:active`, `.btn:disabled, .btn[aria-disabled]`, `.btn[aria-busy]`, `.nav__toggle:active` ; mesure à 375 et 320 : aucune cible sous 44 px hors lien « Réalisé par » du paquet KywFooter (24 px, paquet non modifiable)
- [x] 56. Un primaire rempli (F4) · une recette (accent), jamais deux côte à côte ; Réserver de la nav (même recette, `btn--sm`) et celui de la plaque ne sont pas voisins ; `btn--paper` sur la bande brune remplace le primaire dans cette bande (waive implicite : même action, autre fond)
- [x] 58. Une recette de conteneur (`.well`), pilule limitée aux boutons et à la nav ; aucun pattern de scroll (F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:4, 7, 8
- [x] 72. Responsive · breakpoints 60rem et 40rem (+ 26rem pour la pastille à 320), `(hover: hover)`, `(pointer: coarse)`, hero en `dvh`, aucun débordement à 1280, 375 et 320 sur les 4 routes

## Phase 2 : décisions
- **Nav** : pastille flottante conservée (forme déjà au journal). Sous 60rem : liens remplacés par un bouton « Menu » (outlined, 44 px, `popovertarget`, `aria-expanded` et libellé « Fermer » synchronisés sur l'événement `toggle`) ; le panneau est un `<nav popover>` placé dans la pastille (ordre de tabulation : Menu, liens, Réserver), ouvert en `--dur-short` ease-out, fermé en 140 ms ease-in, repli crossfade 150 ms. « Réserver » reste dans la barre à toutes les largeurs. Le téléphone est le dernier lien du menu.
- **Boutons** : huit états sur `.btn` (défaut, hover, focus-visible, active, disabled, busy, loading sans objet, visité sans objet) ; ghost et ghost-inv ont leur `:active`.
- **Jour courant** : script, fuseau Europe/Brussels ; la ligne du jour est teintée, marquée d'un filet accent et `aria-current="date"`, et une phrase « Aujourd'hui, jeudi : … » remplit un `<p data-now>` de hauteur réservée (pas de décalage).
- **Reveal** : un seul, sur les six rangées de la carte d'accueil, calme (504 ms, décalage 40 ms plafonné par l'index). Pages carte, écailler, réservation : statiques (lecture de prix).
- **Signature** : la plaque de papier sur la façade reste statique ; la posture restrained exclut une boucle ou un pattern de scroll. Écart assumé avec la consigne « signature » : le mouvement est porté par la nav (panneau) et le reveal, pas par le hero (LCP).
- **Formulaire** : aucun. L'original renvoyait vers aurorarestaurant.pro (primaire) et seat-flex (alternatif à confirmer) : ces liens sont la réservation.
- **Hero review (self)** : 44d (texte à 106 px du bord à 1920) résolu, plaque alignée sur le conteneur de 1440 px ; 24a résolu (`--space-lg`) ; 41 résolu (couleurs explicites) ; waivers 8 et 69 reformatés en trois champs ; 34 et 50 restent signalés par sloplint statique (il ne suit pas l'`@import` de base.css) mais sont tenus : `html, body { overflow-x: clip }` et `h1, h2, h3 { overflow-wrap: break-word; min-width: 0 }` sont aussi dans page.css, `scrollWidth` = `clientWidth` mesuré sur 4 routes x 3 largeurs : partial ; WARN 49 (libellé long) : `white-space: nowrap` sur `.btn`, mesuré sans débordement à 320.

## Phase 3 : checklist restante
- [x] 1. Couleurs et polices via tokens `:root` (48) · preuve : `grep -c "#[0-9a-f]{3,6}\|rgb("` = 0 dans page.css et base.css
- [x] 3. Pas d'italique dans un titre (38i) · preuve : grep `italic|<em|<i>` dans src = 0
- [x] 4. `overflow-x: clip` html et body (34) · preuve : Base.astro `<style is:global>` et base.css ; `scrollWidth` = `clientWidth` sur ecailler, reservation, 404 à 1440 et 375
- [x] 5. `minmax(0, 1fr)`, `overflow-wrap`, `min-width: 0` (50) · preuve : Base.astro (h1-h3) et carte.astro (h2 de catégorie), sloplint 50 : 0 FAIL
- [x] 8. Rien d'inventé (46a) · preuve : carte.json (placeholder: false partout), aucun avis, chiffre ni note ; lien seat-flex marqué « à confirmer »
- [x] 9. Aucun eyebrow ni capitales trackées (54, 67) · preuve : sloplint 54/67 propre ; labels en Archivo Narrow, casse de phrase
- [x] 10. Pas de « A · B · C », flèche collée, point de statut (63) · preuve : sloplint propre
- [x] 11. Pas de dégradé violet-bleu, carte dans carte, emoji, faux navigateur · preuve : sloplint propre, capture ecailler (plateaux : un `.well`, pas de carte imbriquée)
- [x] 12. Titre, phrase, action du hero à 1280x800 (44b) · preuve : .hallmark/shots hero-1280x800
- [x] 13. ~80 mots par écran (58) · preuve : NOTE sloplint (126 mots accueil à y=1750, 146 carte à y=12400, 90 écailler, 100 réservation) : écrans de lecture de carte et de plateaux, contenu réel conservé, non réduit
- [x] 14. Conteneur plafonné 1440 / gutter 64 (44d) · preuve : tokens.css --container, --gutter (WARN F15 : le 960 px des pages sans grille est un plafond de lecture, pas une seconde largeur de section)
- [x] 15. Stamp, critique, waivers en tête de CSS (20) · preuve : page.css lignes 1 à 14
- [x] 16. sloplint --render : 0 FAIL, 0 REFLEX ouvert · preuve : .logs/sloplint.log, « render tier: 20 screenshots »
- [x] 18. Pas de #000/#fff, neutres teintés (7a, 22) · preuve : grep `#fff|#000` dans src = 0
- [x] 25. Contraste 4,5:1 corps (40, 41) · preuve : sloplint contrast: pass ; axe accueil et carte 0 violation ; 404 réelle (`404.html`) : pied KYW `#55646a`, pas le `#6b787d` du faux 404 de serve.mjs
- [x] 26. Aucune image cassée, crédits (76, 73) · preuve : report.json 0 requête en échec ; `data-credits` dans SiteFooter.astro ; photos du client seulement
- [x] 27. Aucun bouton ni lien qui replie (49a) · preuve : nav popover, un seul replié (Menu) sous 60rem, libellé synchronisé
- [x] 28. Liste 19 (tells français, tiret cadratin) · preuve : grep tirets = 0 ; titres jugés (swap test) : « Le Comptoir de l’Écailler », « À la carte, six plats à ne pas manquer », « Réservez votre table » spécifiques ; pas de « Découvrir »
- [x] 31 à 54 (Reflex) · preuve : sloplint 0 REFLEX ouvert ; waivers 8, 59, 69, 77, 78 écrits en tête de page.css avec preuve et raison
- [x] 55 à 67 (Finish) · preuve : sloplint F1-F26 propres (balance ajouté dans Base.astro et page.css) ; F6, F20 answered
- [x] 68 à 71 (Craft) · preuve : tokens.css (OKLCH, deux familles et un outlier), ombre unique `--shadow-card`, hero `fetchpriority="high"`
