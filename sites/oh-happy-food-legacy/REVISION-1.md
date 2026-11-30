# Révision 1 · legacy · Oh Happy Food (ciblée, F2 seulement)
Corrigés 5/5 F2, plus 5 F3 peu coûteux (F3-1 à F3-5). F3-6 (baseline à valider par Gwen) laissé tel quel.

| id | décision | changement | preuve |
|---|---|---|---|
| F2-1 | corrige | `Footer.astro` : phrase « Réseaux sociaux… » retirée ; `contactus.astro` : boîte « Horaires de réponse… » retirée | grep `dist/` : 0 « à renseigner » / « à préciser » sur 10 pages |
| F2-2 | corrige | `Base.astro` : JSON-LD `LocalBusiness` (nom, adresse, tél, e-mail, url), sans `openingHours` | grep : 1 `ld+json` par page, 10 pages sur 10 (404 incluse) |
| F2-3 | corrige | `Fig.astro` prop `widths` ; `public/photos/30-assiette-legumes-varies-640.webp` (99 Ko) et `-960.webp` (199 Ko) ; `index.astro` hero avec srcset ; `28-biscuits-coeur.webp` 322 → 223 Ko (`26-biscuits` non utilisé, laissé) | CDP CPU x4 + 4G lente, 2 passes : LCP 1180 et 1176 ms (avant 2504/2508), élément = variante 640 |
| F2-4 | corrige | `Base.astro` + `Contact.astro` : props `closeTitre/closeTexte/closePhoto` ; 7 pages avec titre, phrase et photo propres (galette, muffins, cake pops, tajine, salade de pennes, atelier enfants, toasts animaux) ; l'accueil garde le bloc par défaut | grep : 8 titres de clôture différents sur 8 pages |
| F2-5 | corrige | `page.css` : `min-height: 24px` + inline-block sur `.foot a`, `.contact__card a`, `address a`, `.form__note a` | mesure `getBoundingClientRect` 9 pages x 1440/390 : 0 lien < 24 px (1re passe : e-mail du contact à 19 px, corrigé), 0 débordement |
| F3-1 | corrige | titre « Tarifs » | grep source |
| F3-2 | corrige | « Suivre Les Epicurieux sur Facebook » | grep source |
| F3-3 | corrige | chiffres 1 à 4 retirés, grille sans colonne de numéro | build OK, 0 débordement |
| F3-4 | corrige | liens `p a/.foot a` en oklch(44% .17 250) au lieu de 50 % | contraste non remesuré (plus sombre d'un cran) |
| F3-5 | corrige | `<footer role="group">` devenu `<section aria-label="Pied de page">` | grep : plus de `<footer class="foot"` ; axe non relancé |

Build : `pnpm build:site` OK, 10 pages. Non fait : sloplint, axe complet, capture visuelle des 7 pages (hors périmètre ciblé). Serveur arrêté (PID noté, kill).
