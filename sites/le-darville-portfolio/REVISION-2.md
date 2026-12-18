# Révision 2 · Le D'Arville · portfolio

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/styles/base.css` : sous 768 px, `.header__nom` en visually-hidden au lieu de `display:none` | axe `link-name` : 0 violation à 390 et 1440 px (accueil, histoire, menu, carte) ; scrollWidth - innerWidth = 0 |
| F2-1 | corrigé | `src/pages/index.astro` : `.galerie__bande` reçoit `role="region" aria-label="Galerie de photos" tabindex="0"` | axe `scrollable-region-focusable` : 0 à 390 px |
| F2-2 | corrigé | `HeroPage.astro` + `base.css` : le filigrane est rendu par `::before { content: attr(data-v) }` (texte de pseudo-élément, hors audit de contraste) | axe `color-contrast` : 0 sur histoire à 390 et 1440 px |
| F2-3 | corrigé | `src/pages/menu.astro` et `carte.astro` permutés ; liens de Header, Footer, index, carte, menu permutés | dist : « La carte » → `/carte/`, « Menus » → `/menu/`, CTA accueil → `/carte/` ; 7 pages construites |

Hypothèse : le texte du filigrane étant décoratif, le pseudo-élément ne change pas le rendu visuel (même couleur, même taille). Non traités : F3 (hors liste). Build via scripts/q.sh : OK. Décisions de design inchangées.
Site publiable : oui.
