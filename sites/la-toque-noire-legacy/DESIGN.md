**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 3 routes (/, /avis, /contact) + 404
- **Before** · Floor 4 FAIL (58 mur de texte, 62, 73, 76 logos et images cassés) + 33 Reflex + ~170 FAIL 7a (blanc pur) ; vitrine de commande Takeaway sans identité, hero de banque d’images, bandeau cookies plein écran ; la carte et ses prix sont clairs et restent
- **Keeps** · les 66 plats et leurs prix · adresse, téléphone, horaires · les liens externes (commande, Facebook, mentions légales, cookies, confidentialité, conditions) · le logo du client · les 6 extraits d’avis mot pour mot · les routes menu, avis, contact
- **Files** · create: tout le paquet sites/la-toque-noire-legacy/ · edit: aucun fichier d’un autre restaurant · delete: aucun
- **Shape** · Catalogue (11), ordre de la page Takeaway gardé (carte, vins, desserts, contact) ; le tirage donnait Bento Grid, écarté : 66 lignes de carte demandent des Rows, pas des tuiles
- **Theme** · Solstice, dealt 3/3, seed restaurant-namur-italian-trattoria-5e60·e956ee6e·2026-12-01·r0 (papier crème, encre brune, Yeseva One sur Archivo, un seul vermillon, filets d’or, ombres dures) · écartés : Squeeze (vert forêt, fruits photographiés de près : pas de photo client pour le porter), Atelier (calme et froid, une table généreuse demande de la chaleur)
- **Chrome** · nav : edge-aligned (logo à gauche, quatre destinations, un bouton Réserver) ; le tirage donnait barre de recherche, écartée : 4 destinations, la carte tient en une page · pied : mast (le nom en grand sur les colonnes), puis KywFooter
- **Hero** · Counter (tirage gardé) : le numéro de réservation, en Yeseva, dans un puits ruled à ombre dure, à droite du titre. La réservation se fait par téléphone, c’est donc l’action qui devient le visuel
- **Signature** · le numéro 081 30 87 05 en grand, objet de l’écran d’ouverture
- **Sections** · Hero · Carte (Rows) · Salle (photo pleine largeur, sans titre) · Vins (trois colonnes) · Pour finir (bande paper-2, deux listes) · Citation (bande d’encre) · Horaires et réservation (Schedule + photo de remplacement) · Pied
- **Material** · real : carte, prix, adresse, téléphone, horaires d’annuaires, extraits d’avis · pictures : 2 photos de remplacement de la bibliothèque (bar à la bougie, carafe de vin), créditées · absent : photos du lieu et des plats, histoire, équipe, e-mail, GPS
- **Comp** · 2 comps du premier écran (c1 texte à gauche 7fr/5fr, c2 inversé), c1 choisi (voir comp.md)
- **Sweep** · phase 3

Mirror test : un voisin italien avec le même site obtiendrait-il cette combinaison ? Non : Solstice + Counter téléphone + Catalogue en Rows. Décision changée par rapport au tirage : Bento Grid devient Catalogue, la nav recherche devient edge-aligned.

# Design: La Toque Noire Ristorante (variante legacy)

Le système verrouillé. Chaque page le lit d’abord. Écrit depuis `src/styles/tokens.css`.

## Approche

- Macrostructure d’origine : vitrine de commande Takeaway (Catalogue : un hero bandeau, des onglets de catégories, des lignes plat et prix, un panier). Empreinte : `Heading|Rows|rules|pill|none|none`.
- Posture : calme, pas d’animation au scroll ; une page de carte longue, plus avis et contact.
- Dérogations : bandeau cookies et panier de la plateforme retirés (`dropped`, ce sont des widgets Takeaway) ; swiper de catégories remplacé par des titres en Rows ; `vh` en `dvh` ; pas de faux formulaire.

## System
- Genre: editorial
- Shape of the first page: Catalogue
- Theme: Solstice (long-light)
- Axes: light/high-contrast-serif/warm · posture: restrained

## Tokens
`tokens.css` est la source de vérité. Les rôles :
```css
:root {
  --color-paper: oklch(94% 0.03 80);  --color-paper-2: oklch(97% 0.02 85);  --color-paper-3: oklch(89% 0.05 80);
  --color-ink: oklch(27% 0.05 50);  --color-ink-2: oklch(36% 0.05 50);  --color-muted: oklch(48% 0.06 55);  --color-rule: oklch(84% 0.06 78);
  --color-accent: oklch(54% 0.20 24);  --color-accent-ink: oklch(97% 0.02 85);  --color-focus: oklch(54% 0.20 24);
  --color-gold: oklch(74% 0.14 75);
  --font-display: "Yeseva One", ui-serif, Georgia, serif;  --font-body: "Archivo", ui-sans-serif, sans-serif;  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0;  --radius-pill: 999px;  --rule-hair: 1px;  --rule-bar: 2px;  --shadow-card: 10px 10px 0 var(--color-paper-3);
}
```

## Thème
Solstice, dealt 3/3 (voir Picks). Le vermillon est le rouge de la toque tricolore du logo, l’or ne sert qu’aux filets. Le logo du client (fond blanc) est posé en `mix-blend-mode: multiply` sur le papier crème.

## Composants
- **Carte** : Rows (`.cat` sur 12 colonnes : titre col. 1 à 4, lignes col. 5 à 12, prix à droite en Yeseva `tabular-nums`) ; filets, ni bordure ni ombre ; nom et prix toujours visibles à 375. Les vins passent en trois colonnes (autre composition, `layout.md` § 5), les desserts en deux listes sur une bande paper-2. Pas de tuiles icône, pas de carte dans une carte.
- **Horaires** : Schedule en `<dl>`, jour fermé en `--color-muted` non barré, dits une fois (section Horaires et adresse, page Contact), midi marqué `data-placeholder` (annuaires, à confirmer).
- **Pied** : mast (nom en `--text-display-s`, quatre colonnes : adresse et téléphone, réserver, le site, informations légales), `data-credits` des photos de remplacement, jamais « Tous droits réservés », puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, lazy, `object-position`, légende = un fait ; deux seulement, sur six sections sous le hero, jamais voisines (Salle, puis Vins, Pour finir et Citation, puis le close).
- **Boutons** : une paire, remplie vermillon en pilule et lien souligné d’encre ; huit états en phase 2 pour la nav et le reveal.

## Controls
- Primary: vermillon plein · pilule · 48px
- Secondary: texte d’encre sous un filet de 2px · 44px

## Motion
- Character: still ; aucun reveal, rien de caché au repos ; phase 2 : états seulement.

## Sur-utilisation
- [x] 1. Couleurs et polices par tokens · preuve : sloplint src, 0 FAIL
- [x] 2. Stamp en première ligne, critique, waive 8 · preuve : src/styles/page.css:1-8
- [x] 3. noindex et mention KYW (KywFooter) · preuve : Base.astro, grep kyw-signature dans index, avis, contact, 404
- [x] 4. Pas de tiret cadratin, apostrophes typographiques, insécables avant « € » · preuve : grep src, carte.json
- [x] 5. Aucune donnée inventée ; midi marqué à confirmer ; avis mot pour mot · preuve : site.ts
- [ ] 6. Rendu navigateur et sloplint --render · phase 3 (non fait ici, consigne de la phase 1)

## Exports
`tokens.css` dans ce projet.
