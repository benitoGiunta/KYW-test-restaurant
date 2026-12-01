# Révision 1 · Brasserie François (legacy) · revue REVUE-1

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 CLS accueil 0,12 | corrigé | polices auto-hébergées `public/fonts/*.woff2` (4 fichiers latin, repris du site grill-des-amis, mêmes familles), préchargées, `@font-face` + replis `size-adjust` (`src/layouts/Base.astro`), tokens `--font-display/--font-body` avec repli (`tokens.css`), Google Fonts retiré | Playwright CPU x4 + 4G lente, 2 passes : CLS 0,000 à 1440 px (accueil, brunchs, réserver), 0,000 / 0,004 à 390 px ; 0 occurrence `fonts.googleapis` dans `dist/` |
| F2-1 axe contentinfo | corrigé | `Footer.astro` : `<footer>` remplacé par `<section aria-label="Coordonnées">` (leçon : `<div>` ferait apparaître `region`) | axe sur accueil, brunchs, réserver, 2 largeurs : 0 violation ; `grep -c "<footer"` = 1 (kyw-footer) |
| F2-2 formulaire / brunch | corrigé | `reserver/index.astro` : phrase d'intro dit que la maquette n'envoie rien, renvoie vers « Choisir un créneau » et le téléphone ; `brunchs/index.astro` : consigne « option Brunch » retirée, bouton vers Zenchef (`site.zenchef`), téléphone brunch conservé | lecture du code et capture mobile brunchs |
| F2-3 bannière brunch | corrigé | `brunchs/index.astro` : bannière `brunch` remplacée par `desserts` (alt de `site.ts` conforme au sujet), paire du bas : `passe` + `dressage` (pas de doublon) | `brunch-390.png` : image nette, plus de texte intégré flou |
| F2-4 og:image + horaires JSON-LD | corrigé | `Base.astro` : `og:image` (absolue, `photos/table.webp`) et `openingHoursSpecification` (lun-jeu et dim 10:00-23:00, ven-sam 10:00-23:30) | grep `dist/` : og:image présent, openingHoursSpecification présent |

Hypothèses : `photos/brunch.webp` reste dans `public/` (inutilisé) ; F3 non traités (hors liste demandée). DESIGN.md inchangé (aucune décision de design modifiée).
Corrigés 5 · refusés 0 · impossibles 0 · publiable : oui.
