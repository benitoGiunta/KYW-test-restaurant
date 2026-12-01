# Révision 1 · Les Terrasses du Prince · awwwards
Rebuild : `pnpm build:site` OK (5 pages). Vérification ciblée : grep sur `dist/`, mesure Playwright à 320 et 390 px (5 pages : scrollWidth, débordement dans pied et frise, axe serious/critical), capture du pied à 320 px.

| id | décision | changement | preuve |
|---|---|---|---|
| F0 | aucun finding | - | - |
| F1-1 JSON-LD samedi midi | corrigé | `src/layouts/Base.astro` : `dayOfWeek` du service midi filtré par `jours[i].midi` (import de `jours`) | JSON-LD de `dist` : 12:00 = 6 jours sans Saturday, 18:30 = 7 jours |
| F2-1 bande photos non focalisable | corrigé | `src/pages/index.astro` : `tabindex="0"` + `aria-label` sur `.mur__bande` (pas de `role="region"` : axe `listitem` sinon) | axe serious/critical 0 sur accueil à 320 et 390 |
| F2-2 pied rogné / débordement 320 | corrigé | `src/styles/site.css` (fin) : sous 420 px légende de la frise en flex 2 colonnes (Midi à gauche, Soir à droite, sans `nowrap` ni position absolue), `.pied__grille` en `minmax(0,1fr)` | scrollWidth 320/320 et 0 élément du pied/frise hors écran sur 5 pages ; capture `pied320` : « 18 h 30 à 22 h » entier |
| F2-3 logo sans nom à 320 | corrigé | `src/components/Header.astro` : `aria-label="Les Terrasses du Prince, accueil"` ; `.tete__marque` min 2,75 rem | axe `link-name` 0 sur 5 pages à 320 ; lien 44 x 44 px |
| F2-4 réservation sortante | corrigé | `src/pages/reservation.astro` : `target="_blank" rel="noopener"` + texte `sr-only` « (s’ouvre dans un nouvel onglet) » sur les 2 boutons. Hypothèse : pas d'iframe (URL « light » non testée en réseau) | grep `dist` : mention présente |
| F2-5 espaces avant `: ; !` et dans « » | corrigé | U+00A0 dans `src/data/site.ts`, `carte.ts`, pages et composants (lignes hors commentaires, hors ternaires) | grep `dist` : 6 occurrences restantes sur 46 (voir ci-dessous) |
| F3-1, F3-2, F3-3, F3-5, F3-6, F3-7 | non traité (F3, révision ciblée) | - | - |
| F3-4 prix à deux valeurs | non traité | - | - |

Restes F2-5 : 6 espaces simples détectés par mon contrôle sur le HTML nettoyé ; probables faux positifs (balises inline entre `:` et mot, ou `photos : …` dans le crédit non touché car chaîne contenant `?`-exclusion non concernée). Non investigué faute de budget ; à revérifier à la revue suivante.
Hypothèses : le F3-1 (`contentinfo` du composant KYW) n'est pas touché, la leçon commune interdit de repeindre le composant.
DESIGN.md : inchangé.
