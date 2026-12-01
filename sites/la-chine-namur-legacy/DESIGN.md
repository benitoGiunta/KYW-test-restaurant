**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 2 routes (/ et /carte/) plus 404 ; l'original était une page unique provisoire, la carte n'existant qu'en PDF (dérogation : /carte/ ajoutée, le PDF reste lié)
- **Before** · 259 FAIL, 68 REFLEX, 19 WARN (`.hallmark/before.txt`, WordPress Divi : 10 familles de polices, pas de :active, titre de 9 mots, 0 section)
- **Keeps** · liens `tel:+3281414788`, `mailto:info@lachinenamur.be`, itinéraire Google Maps, Facebook, carte 2026 en PDF, horaires, adresse, encart −10 % à emporter, le sceau 中國飯店, la photo de salle en fond, palette brun-noir, brique et or, Bodoni Moda et Outfit
- **Files** · create : tout `sites/la-chine-namur-legacy/` · edit : aucun autre dossier · delete : none
- **Shape** · Photographic (08) gardée : photo plein écran d'abord, une page, la carte en prolongement. Tirage `Letter` écarté : la photo de salle est le sujet.
- **Theme** · `brand` (spec `.hallmark/brand-spec.md`, couleurs lues dans le CSS du site client). Deal r0 : Vellum (gothique, parchemin clair), Squeeze (vert forêt, fruits), Bloom (thème de studio musical, « jamais un poster terracotta ») ; r1 : Ribbon, Squeeze, Terminal ; r2 : Refract, Vantage, Ribbon. Les neuf écartés : aucun ne porte un restaurant chinois sombre, brique et or ; le thème sombre qui convenait (Spore) était exclu par le journal. Re-deal fait deux fois, dit ici.
- **Chrome** · nav : barre simple, logo à gauche, quatre liens, une pilule « Réserver au 081 41 47 88 » (tirage « banner over a retracting bar » écarté : la rétractation est du mouvement, phase 2) · footer : mast (logo, trois colonnes, crédits)
- **Hero** · Poster : salle de nuit plein cadre, dégradé de gauche pour la lisibilité, titre de sept mots, une phrase, deux actions ; sceau vertical rouge en haut à droite
- **Signature** · le numéro du plat, en or, comme on commande à La Chine (index des catégories avec « n° 71 à 76 », lignes de carte numérotées)
- **Sections** · Hero (Poster) · Maison (split photo/texte) · Menus (Rows + plaque −10 %) · Carte (Index) · Jardin (bande photo) · Horaires, adresse, réservation (Schedule + 2 colonnes) · Footer (mast)
- **Material** · real : 104 plats, 2 menus, horaires, adresse, téléphone, 5 photos du client, logo · pictures : le client uniquement · absent : avis, notes, presse, boissons, desserts (rien d'inventé) · à confirmer : « ouvert en 2000 », « La Chine Jemappes, années 80 » (auto-déclaré, `data-verify`)
- **Comp** · c1 (texte à gauche, dégradé de gauche) choisie contre c2 (texte à droite) : le dégradé de lisibilité va de gauche à droite, c2 le contredit
- **Sweep** · phase 3

# Design : La Chine (Namur), variante legacy

Système verrouillé. Les pages le partagent et ne diffèrent que par la composition.

## Approche

- **Macrostructure** : Photographic (08). Empreinte `Heading Bodoni Moda 500 | Body Outfit | Divider filet 1px | Button pilule brique | Image salle de nuit plein cadre | Reveal aucun`.
- **Posture** : une page d'accueil calme plus une page carte ; hero Poster ; aucun pattern de scroll (phase 2 : un reveal au plus).
- **Dérogations** : `vh` remplacé par `dvh` (6a) ; titre de 9 mots ramené à 7, italique corail supprimé (38i, 58) ; /carte/ ajoutée (la carte PDF seule était le point faible du site) ; logo « Atomes » et bandeau de cookies d'origine non repris (aucun traceur sur la maquette) ; waive 8 (séquence hero, menus, carte, close demandée par le job book).
- **Test miroir** : un voisin avec un chinois sombre ferait lanternes, rouge, police chinoise pseudo-calligraphique. Décision changée : titres en didone (Bodoni Moda, déjà la police du client), le chinois réduit au sceau, et le numéro de plat en or comme signature plutôt qu'un décor.
- **Reformulations** : « Notre site fait peau neuve, le restaurant reste ouvert » devient « À Namur, la table de la famille Chen » ; « Menu (minimum 2 couverts, prix par personne) » devient « Menu dès deux couverts » avec la note « Prix par personne, minimum 2 couverts » ; horaires « 12h00–14h30 » devient « 12:00 à 14:30 ».

## Thème

Brun-noir chaud (le fond du site d'origine), crème pour l'encre, rouge brique pour l'action, or pour les numéros et les filets. Source : `.hallmark/brand-spec.md`, valeurs lues dans le CSS en ligne de lachinenamur.be (#121110, #B3362C, #E9B25F, #EFE8DC), converties en OKLCH.

## System

Une largeur de conteneur (1240 px), une gouttière (64, 24, 16 px selon l'écran), un rayon (6 px) et un seul bouton plein (pilule brique) plus un bouton fantôme. Sections sur grille de 12 colonnes, aucune carte dans une carte, filets plutôt que bordures et ombres.

## Tokens

Voir `src/styles/tokens.css` : `--color-paper/-2/-3` (brun-noir, trois paliers), `--color-ink/-2/-muted` (crème), `--color-accent` (brique), `--color-gold`, `--color-rule`, `--color-scrim/-strong`, `--font-display` Bodoni Moda 500, `--font-body` Outfit 400 à 600, `--font-outlier` Noto Serif SC 700 (sceau seulement).

## Controls

Bouton plein, bouton fantôme, lien or, liens de navigation : états repos, survol, actif, focus-visible (anneau or), désactivé (fond, encre, curseur). Aucun champ de formulaire (réservation par téléphone).

## Motion

Aucune en phase 1 ; transitions de couleur courtes (220 ms) sur boutons et liens, `prefers-reduced-motion` géré par `base.css`.

## Composants

- **Carte** : Rows (numéro or colonne 1, nom, prix `tabular-nums` à droite), titre de catégorie collant colonne 1 à 3 ; sur l'accueil, Index des 12 catégories (plage de numéros, « dès X € ») renvoyant aux ancres de /carte/. Pas de tuiles, pas d'icône.
- **Horaires** : `<dl>` Schedule, une ligne par jour, `<time>`, mercredi en `--color-muted` sans barré ; dits une fois, en fin de page (le pied n'y revient pas). Jour courant : phase 2.
- **Pied** : mast (logo, adresse et itinéraire, réservation, la maison), `data-credits`, puis `<KywFooter />`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, autres `loading="lazy"`, WebP converti avec `sharp` (5 photos du client, aucune photo de bibliothèque).

## Sur-utilisation (Hallmark)

- [x] 1. Audit `hallmark audit` · preuve : `AUDIT.md`, `.hallmark/before.txt`
- [x] 2. Approche conservée et test miroir · preuve : § Approche
- [x] 3. deal, draw, brand-spec, scaffold, stamp · preuve : `src/styles/page.css:1-6`, `.hallmark/brand-spec.md`, entrée de `.hallmark/log.json`
- [x] 4. Comp avant build (2 comps, un choix) · preuve : `comp.md`, `.hallmark/comps/`
- [x] 5. Build statique, pied KYW, noindex, mention · preuve : `dist/la-chine-namur/legacy/{index,carte/index,404}.html` (grep kyw-signature, robots, Maquette KYW = 1 chacun)
- [ ] 6. sloplint `--render` sans FAIL · preuve : phase 2 (lint de `src` : FAIL 34 et 26a faux positifs sur `page.css` seul, présents dans `base.css`)
- [ ] 7. Motion, nav active, jour courant, revue du hero · phase 2
