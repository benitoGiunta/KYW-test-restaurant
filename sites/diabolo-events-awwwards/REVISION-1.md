# Révision 1 · Diabolo Events (awwwards)
Hypothèse : --t-xs relevé globalement à 0,875 rem (F2-5) ; 2 nœuds < 14 px restent sur l'accueil (mention du composant KYW, non touché).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | aucun | - | - |
| F1-1 | corrigé | `site.css` : titre `span 5`, plats `6 / span 7`, h2 `clamp(1.5rem,2.6vw,2.75rem)` (inchangé sous 52 rem) | Range.width <= box+2 px sur tous les h2 de la carte à 390/768/1024/1280/1440/1536/1920 : 0 écart |
| F1-2 | corrigé | `site.css` : `.statement` fond `#c8281a` (~5:1 avec `#f1ece2`) | axe color-contrast : 0 violation sur 5 pages à 390/768/1440 |
| F2-1 | corrigé | `Pied.astro` : `<footer>` devient `<section aria-label="Coordonnées et horaires">` | 1 seul `<footer>` ; axe landmark-no-duplicate-contentinfo et region : 0 |
| F2-2 | corrigé | `Pied.astro` / `site.css` : `.pied__logo` en pastille crème, logo 7 rem | règle dans le build (capture non refaite, révision ciblée) |
| F2-3 | corrigé | `histoire.astro` : phrase interne retirée | grep dist : 0 occurrence |
| F2-4 | corrigé | `index.astro` : « au 2e étage de la tour du circuit » | grep dist : 0 occurrence de « fenêtres » |
| F2-5 | corrigé | `tokens.css` : `--t-xs` 0,875 rem | 2 nœuds < 14 px restants (composant KYW) |

Build OK, débordement de page 0 aux 7 largeurs. F3 non traités.
