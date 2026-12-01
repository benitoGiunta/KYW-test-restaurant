# Révision 1 · Yummy Ramen legacy

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | aucun finding | - | - |
| R1-F1-1 SEO | corrigé | `Base.astro` (canonical, og:*, twitter:card, favicon SVG lettre Y), `index.astro` (JSON-LD Restaurant : adresse, téléphone, horaires mar-dim 12:00-15:30 et 18:00-22:30, geo, cuisine) ; `og:image` = photo 01 | grep dist : 1 `ld+json`, og:image et canonical présents, `noindex` conservé sur index et 404 |
| R1-F2-1 axe contentinfo | corrigé | `Pied.astro` : `<footer>` remplacé par `<section aria-label="Contact" id="contact">` (leçon : un `<div>` ferait apparaître `region`) | 1 seul `<footer>` à 1440, 390, 360 ; axe complet à 1440 : 0 violation |
| R1-F2-2 photos N&B | corrigé en partie | `base.css` : le hero (seule photo réelle du client) garde ses couleurs (contraste 1,08) ; les 3 photos de banque d'images restent en niveaux de gris (parti pris Darkroom de DESIGN.md, non imposé par le prompt de variante mais cohérent comme matière) | filtre calculé : hero `contrast(1.08) brightness(.97)`, plat-1 `grayscale(1)…` |
| R1-F2-3 404 pied | corrigé | `page.css` : `body` colonne `min-height:100dvh`, `main` `flex:1` | pied KYW de y 836,6 à 900 sur 900 px |
| R1-F3-1 trois blocs | non traité (finition) | - | - |
| R1-F3-2 trou avis | corrigé | `page.css` : `align-content:start`, `min-height` retiré | carte d'avis 169 px (vs 240) |
| R1-F3-3 typo | corrigé | `Avis.astro` : U+00A0 dans les guillemets et avant `! ? : ;` ; `site.ts` : `oeuf` → `œuf` à l'affichage (« boeuf » intact, « vegi » laissé, graphie de la carte) | grep dist : 0 `oeuf` |
| R1-F3-4 poids/polices | non traité | - | - |
| R1-F3-5 cible logo | corrigé | `page.css` : `.nav__brand` inline-flex `min-height:44px` | hauteur 44 px à 1440, 390, 360 ; scrollWidth = largeur (0 débordement) |
| R1-F3-6 horaires | corrigé | `Horaires.astro` : note « Horaires relevés sur le site du restaurant, à confirmer par téléphone. » | grep dist : 1 |

Contraste `.kyw-footer__note` sur la 404 (paquet `kyw-footer`) : non repeint, à signaler à la session mère.
Build : `pnpm build:site` OK. Sloplint non relancé (pas de changement de gabarit). Serveur arrêté (kill).
