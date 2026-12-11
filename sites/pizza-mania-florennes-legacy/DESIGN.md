**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 pages (/, /review, /contact, /colofon) + 404
- **Before** · Floor 177 FAIL (couleurs en dur, #fff pur), Reflex 29 ; un gabarit Takeaway au bandeau de stock ; la carte complète et ses prix sont bons et restent
- **Keeps** · les 4 routes (menu, review, contact, colofon), la carte (75 lignes, prix, compositions), les horaires, la note Takeaway et ses 6 extraits mot pour mot, le lien de commande Takeaway, l'adresse, le téléphone (désormais `tel:`), la TVA et la BCE
- **Files** · create : tout `sites/pizza-mania-florennes-legacy/` · edit : `.hallmark/log.json` · delete : none
- **Shape** · Index-First (macrostructure d'origine gardée) · tirage 653457 : Letter + Poster + search-led refusés (pas de voix à la première personne, pas de photo, une carte de 75 lignes sans recherche réelle) · hero Index (la carte ouvrait) · empreinte `Slab head | Rows | Ink rule 3px | Spot button | One stand-in photo | No reveal`
- **Theme** · Halftone, dealt 1/3, seed `restaurant-namur-pizzeria-family-301e·3292c796·2026-12-11·r0` (papier crème, encre brun-noir, un vermilion, Ultra sur Chivo) · écartés : Squeeze (vert forêt et pêche : un traiteur de fruits, pas une pizzeria), Hum (papier déchiré et trois accents : trop enfantin pour une carte de 75 lignes). Pourquoi Halftone : un seul ton chaud, les prix lisibles comme une étiquette, aucune photo exigée.
- **Chrome** · nav : dalle d'encre, logo en tuile, quatre liens du site d'origine et une action (Commander) · footer : statement (une phrase en Ultra, les liens, KywFooter)
- **Hero** · Index : titre « 40 pizzas, de 10 à 15 € » à gauche, panneau des 10 rubriques avec prix à droite (colonnes 5fr / 6fr), trame de points entre les deux, jamais sous du texte
- **Signature** · la carte lue comme le dos d'une canette : dix rubriques, leur prix de départ en Ultra, au premier écran
- **Sections** · Hero (Index) · Les pizzas (Rows, 5 rubriques) · Photo (Showcase, remplaçante) · Mini Mania (Band, prix en affiche) · Pâtes, desserts, boissons (Grid 2 x 2 de listes) · Horaires et adresse (Schedule + faits) · Footer (statement)
- **Material** · real : la carte, les prix, les horaires, la note Takeaway, l'adresse, le téléphone, la TVA · pictures : le logo du client, deux photos de remplacement Wikimedia (une sous le hero, une sur /contact) · absent : e-mail, zone de livraison, histoire, équipe, note Google
- **Comp** · 2 built, no key · c1 chosen (voir comp.md)
- **Sweep** · phase 3

# Design system (écrit depuis `src/styles/tokens.css`)

## Approche
Macrostructure Index-First, empreinte `Slab head | Rows | Ink rule 3px | Spot button | One stand-in photo | No reveal`. Posture : hero Index, calme, aucun pattern de scroll (le thème tient immobile). Routes gardées : `/`, `/review/`, `/contact/`, `/colofon/`. Dérogations : bandeau de stock supprimé (83 : un tiers de photos au plus, ici deux remplaçantes), panier et bandeau de cookies Takeaway supprimés (`dropped`), gabarit « liste, panier » : séquence gardée, composition neuve (`waive 8`). Test miroir : une autre pizzeria obtiendrait « hero photo, trois cartes, CTA » ; ici la carte est le visuel et le prix l'affiche (Mini Mania à 8,90 € en Ultra de 240 px sur une bande spot). Décision changée par rapport au tirage : hero Index au lieu de Poster.

## Thème
Halftone (stock crème et vermilion). Papier `--color-paper` crème, encre `--color-ink` brun-noir, un seul spot `--color-accent` (boutons, trame, filets d'accent), `--color-accent-deep` pour l'appui et le texte spot de moins de 24 px. Polices : Ultra (titres, prix, chiffres) sur Chivo 400 / 500 / 700. Rayons : 3 px sur les boutons, 0 ailleurs. Filets : 3 px d'encre sur les listes, 1 px `--color-rule` entre lignes. Aucune ombre.

## Composants
- **Carte** : Rows. Rubrique à gauche (colonnes 1 à 4, nom en Ultra, collant au défilement), lignes à droite (colonnes 5 à 12) : nom en Chivo 700, description, prix en Ultra `tabular-nums` aligné à droite ; filets, pas de bordure ni d'ombre ; nom et prix visibles à 375. Les trois dernières rubriques en grille 2 x 2 (`.quatre`).
- **Horaires** : Schedule, `<dl>` + `<time>`, sept jours identiques (source : 17:30 à 22:00 tous les jours), pas d'icône, dits une fois par page ; le jour courant (`data-jour`) sera marqué en phase 2.
- **Pied** : statement, une phrase en Ultra sur l'encre, liens, crédits des photos, puis KywFooter.
- **Photo** : `<figure>` avec `data-slot`, `data-alt`, `data-placeholder`, `data-credits`, `width` / `height`, `srcset` 800 / 1600, `loading="lazy"`, légende = un fait sous le cadre (photo d'illustration à remplacer).
- **Offre (bande spot)** : fond `--color-accent-deep`, texte crème, le prix en Ultra de 240 px, la trame sur une piste à part.
- Nav, bouton animé, formulaire, reveal : phase 2.

## Sur-utilisation
- [x] 1. Hallmark skill suivie de bout en bout : audit, deal, draw, scaffold, comp · preuve : `.hallmark/before.txt`, `.hallmark/log.json` (entrée du 11/12/2026), `src/styles/page.css:1`
- [x] 2. Références Hallmark lues (SKILL.md, redesign.md, layout.md § 3 à 7, anatomy.md § book, macrostructures.md + 13, thème halftone.md et .jpg, texture.md § 2) · preuve : choix cités ci-dessus
- [x] 3. Stamp en ligne 1 de `page.css`, critique, waive, reworded, dropped dans les 40 premières lignes · preuve : `src/styles/page.css:1-12`
- [x] 4. Tirage tracé, échanges nommés (Letter, Poster, search-led refusés) · preuve : Picks, Shape
- [x] 5. Pas d'eyebrow, pas de capitales espacées, pas de tiret cadratin · preuve : contrôle Python sur `src/` et `dist/` (0)
- [x] 6. Mention KYW, noindex et KywFooter sur les 5 pages · preuve : grep des 5 `index.html` (1, 1, 1)
- [x] 7. Aucun chiffre inventé : note, nombre d'avis, prix, horaires viennent de `donnees.json` · preuve : `src/data/site.ts`
- [ ] 8. Sloplint `--render` propre, Floor 16 · reste à faire en phase 3 (aucun QA navigateur en phase 1)
- [ ] 9. Menu mobile, jour courant, états des contrôles, reveal : phase 2
