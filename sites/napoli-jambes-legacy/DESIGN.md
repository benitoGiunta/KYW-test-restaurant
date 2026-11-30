**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 routes (/, /review, /contact, /colofon) + 404
- **Before** · page de commande Takeaway.com : 192 FAIL, 35 REFLEX au linter (hex purs, CSS de plateforme), bannière de cookies sur le bas de page, panier, héro générique ; la carte complète et ses prix, les horaires, les avis restent (AUDIT.md)
- **Keeps** · les 4 routes, le lien de commande en ligne (pizzeria-napoli-jambes.be), les 144 articles de la carte et leurs prix, les horaires du site client, les 7 avis mot pour mot avec prénom et date, la note 4,5 sur 952 avis Takeaway.com, TVA BE0627844772
- **Files** · create : tout le paquet `sites/napoli-jambes-legacy/` ; edit : rien hors de ce dossier ; delete : aucun
- **Shape** · Index (la carte ouvre, index collant des catégories à gauche, lignes en Rows à droite), macrostructure du site d'origine conservée : catalogue de commande. Tirage draw 88717d : Conversational FAQ, hero Counter, nav slab, footer colophon block. Échange nommé : Conversational FAQ remplacé par Index (aucune question-réponse dans la matière, 144 articles à parcourir) ; Counter, slab et colophon repris tels quels
- **Theme** · Solstice, dealt 3/3, seed restaurant-namur-neapolitan-pizza-ca1f·e11a27d9·2026-11-30·r0 (crème, encre brun chaud, un vermillon qui est la tomate ; la photo générique d'origine est déjà rouge, orange et crème). Écartés : Squeeze (vert forêt, trop frais pour la pizza et déjà utilisé par Bayti), Vellum (gothique, contraire à un comptoir de quartier)
- **Chrome** · nav : dalle encre, nom en Yeseva, liens, bouton Commander ; sous 60rem Popover plus barre d'action collée en bas (Commander, Appeler) · footer : colophon block (nom en très grand, adresse, téléphone, liens, crédits), puis KywFooter
- **Hero** · Counter : titre et deux actions (commander, appeler) à gauche, image générique en 4/5 à droite ; bande « comptoir » de trois colonnes dessous
- **Signature** · toute la carte en lignes réglées, prix en chiffres tabulaires collés au bord droit, comme un ticket de comptoir
- **Sections** · Hero · Comptoir (bande) · Carte (Index + Rows) · Avis (bande encre, photo du four, une citation) · Horaires (Schedule) plus lieu · Colophon
- **Material** · réel : carte, prix, horaires, adresse, avis, TVA · images : 1 image générique de la plateforme (placeholder) et 1 photographie de bibliothèque (placeholder, créditée) · absent : photos du restaurant, histoire, équipe, réseaux, e-mail, presse
- **Comp** · 2 construits, sans clé : c1 (texte à gauche, image 4/5 à droite) retenu contre c2 (image à gauche 60 %), axe poids gauche/droite ; c1 garde le titre et les actions dans la première lecture et laisse à l'image un cadre de 5 colonnes sans en faire le décor
- **Sweep** · phase 3

## Système (depuis tokens.css)
Papier crème `--color-paper` oklch(94% .03 80), puits `--color-paper-2`, bande de rappel `--color-paper-3`, encre brun chaud `--color-ink` (aussi la bande sombre, une par page), accent vermillon `--color-accent` oklch(54% .20 24) sur le bouton principal, l'anneau de focus et rien d'autre, or `--color-gold` seulement en filet. Titres Yeseva One 400 (`--font-display`), lecture Archivo 400 et 500 (`--font-body`), petits textes Archivo Narrow 600 (`--font-outlier`). Carré partout sauf boutons en pilule ; ombre dure `--shadow-card` sur le puits d'adresse.

## Tokens
- Éléments : `--color-*`, `--font-*`, `--space-*`, `--text-*`, `--radius-*`, `--rule-*` de `src/styles/tokens.css` (jamais de littéral dans `page.css`).
- Lumière : `long-light` (par défaut), pas de mode sombre (l'original n'en avait pas).

## Controls
- Primary : pilule vermillon, Archivo Narrow 600, 48 px de haut · Secondary : texte encre sur filet encre de 2 px, sans boîte.

## Motion
- Caractère : still. Aucune animation en phase 1 ; la phase 2 ajoute au plus un reveal et l'état courant du jour.

## Composants
- **Carte** : Index collant (9 catégories et leur nombre) puis Rows en deux colonnes : nom col. 1, prix à droite en `tabular-nums`, description en dessous en muted ; tout est dans le HTML, aucun script ; sous 60rem l'index devient une rangée défilante. Pas de tuile, pas de carte dans carte, filets et pas de bordure plus ombre.
- **Horaires** : Schedule en `<dl>`, `<time>`, ouvert 7 jours sur 7 donc aucun jour fermé, jour courant sur `--color-paper-3` (petit script inline, rien sans script), dits une fois sur l'accueil puis sur /contact, absents du pied.
- **Pied** : colophon block (nom Yeseva en très grand, adresse, téléphone, liens, `data-credits`), puis KywFooter.
- **Photo** : `<figure>` + `data-slot` + `data-alt`, `width`/`height`, hero eager + `fetchpriority="high"`, l'autre lazy ; légende = un fait ; les deux portent `data-placeholder="true"`.
- **Avis** : une citation en bande encre sur l'accueil ; page /review en liste réglée, prénom et date à gauche, texte à droite, les sept avis intégraux dont le négatif.

## Sur-utilisation
- [x] 1. Audit lu avec captures · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. deal / draw / scaffold par theme.mjs avec journal partagé · preuve : stamp de src/styles/page.css:1, entrée de `.hallmark/log.json`
- [x] 3. SKILL.md et redesign.md lus, Floor appliqué · preuve : page.css (tokens seulement, overflow-x clip dans base.css), sloplint page.css 0 FAIL
- [x] 4. Photos : celles du client d'abord, sinon bibliothèque créditée · preuve : site.ts `photos`, Footer.astro `data-credits` ; la bibliothèque n'a qu'une pizza au four
- [x] 5. Comp avant build : deux comps, un choisi · preuve : comp.md, .hallmark/comps/c1.html, c2.html
- [x] 6. Wiring conservé : routes, lien de commande, tel: · preuve : pages/*.astro, site.ts `resto.commander`, `telHref`
- [x] 7. Pied KYW, noindex et mention sur les 5 pages · preuve : grep de dist/napoli-jambes/legacy/*.html (1 / 1 / 1 par page)
- [x] 8. Typographie française : pas de tiret cadratin, apostrophes ’, insécables avant « € » et dans les mesures · preuve : grep src/ sans — ni –, Prix.astro, carte.json
- [ ] 9. Sloplint --render sur les routes, jugées gates.md § 5, hero review · phase 3 (waive 8 et 77 déjà déclarés au stamp)
