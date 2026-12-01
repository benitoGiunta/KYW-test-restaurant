# REVISION-1 · La Chine (Namur) · portfolio · révision ciblée (F1, F2)

Bilan : 9 corrigés (F1-1 à F1-3, F2-1 à F2-6), 0 refusé, 0 impossible. F0 : aucun. F3 non traités (hors liste).
Vérification : build OK (`scripts/q.sh revision-build`), mesure Playwright courte (serveur port 4823, arrêté), grep de `dist/`.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `servicesTexte()` dans `src/data/site.ts` : « Midi et soir, fermé le mercredi » (calculé depuis les horaires) | bandeau mesuré : « …MIDI ET SOIR, FERMÉ LE ME[RCREDI] » ; grep dist OK |
| F1-2 | corrige | `base.css` : la règle `clamp` (ligne 176) écrasait la règle mobile ; corps 12vw ≤ 767 px, retrait du 3e mot supprimé en mobile ; `setup.ts` `motsGeants` : amplitude bornée par la marge réelle (largeur boîte − texte) | texte des mots, 4 positions de scroll : 360 px → max right 326, 390 → 356, 412 → 378 (accueil et /salle/) ; 0 rognage |
| F1-3 | corrige | `Ardoise.astro` (prop `categories`, lien « Toute la carte ») ; `index.astro` : Potages, Canard, Scampis seulement | `.ligne` : accueil réduit, /carte/ garde les 104 plats |
| F2-1 | corrige | `site.ts` : « Le menu, dès 2 couverts » (rubrique et menus) | grep « pour deux » : 0 occurrence dans dist |
| F2-2 | corrige | `Footer.astro` : `<footer>` → `<div>` (seul `kyw-footer` reste contentinfo) ; `Header.astro` : `.etat` en `role="region"` | mesure : 1 élément contentinfo ; axe complet non relancé (passe suivante) |
| F2-3 | corrige | `Lignes.astro` : aria-label retiré des numéros ; 6 lignes à aperçu : `role="group"` | 0 `.ligne__num[aria-label]` |
| F2-4 | corrige (partiel assumé) | `Header.astro` : « Menus » visible en mobile ; « Salle et jardin » reste au pied (pas de burger, hauteur d'en-tête inchangée car sticky `top: 3.5rem`) | 4 entrées visibles à 390 px, scrollWidth 390 |
| F2-5 | corrige | `base.css` `.galerie` : 3 colonnes (desktop), 1 grande + 2 (mobile) | non capturé, mesure de grille seulement : à revoir en passe 2 |
| F2-6 | corrige | `reservation.astro` (« aux heures d'ouverture » retiré, répétition -10 % supprimée) ; `index.astro` idem ; `site.ts` virgule ; `histoire.astro` h2 « Qui vous accueille » (doublon « La famille Chen » supprimé) | grep dist : 0 « aux heures d » |

Hypothèses : accueil = 3 rubriques de démonstration au choix de l'agent ; DESIGN.md inchangé (concept intact).
Reste (passe 2) : capture de /salle/ et accueil, axe complet, reduced-motion, clavier.
