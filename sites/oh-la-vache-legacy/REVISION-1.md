# Révision 1 · oh-la-vache · legacy

Révision ciblée (F1, F2 ; F3 hors liste, non traités). Build `pnpm build:site` OK. Mesures : axe-core sur accueil et 404.html à 360/390/1440 px, grep dans `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `src/data/site.ts` : `mailto` supprimé ; `Reservation.astro` : lien « Écrire au restaurant » retiré (dossier : téléphone uniquement) | `grep mailto\|hotmail` dans `dist/.../index.html` : 0 |
| F2-1 | corrige | `Nav.astro` : liens d'ancre préfixés par `base` (valable sur l'accueil et la 404) | `404.html` : `/oh-la-vache/legacy/#horaires`, `#carte`, `#photos`, `#reserver` |
| F2-2 | corrige | `Base.astro` : canonical, `og:url`, `og:image` (`public/photos/og.webp`, 1200x630, 90 Ko, recadrage de la façade), `twitter:image`, JSON-LD `Restaurant` (adresse, geo, téléphone, 7 jours `openingHoursSpecification`, sameAs) sur l'accueil (prop `schema`) | grep : canonical 1/1, og:image 1/1, ld+json 1 (accueil) / 0 (404) |
| F2-3 | corrige | `Horaires.astro` : « Horaires à confirmer avec le restaurant. » sous le tableau (valeurs inchangées) | grep dans `dist` |
| F2-4 | corrige | `Reservation.astro` : offre d'emploi retirée ; « Accès : voiture conseillée, pas de bus ni de train à proximité (d'après le site actuel du restaurant). » | grep « personne de salle » : 0 |
| F2-5 | corrige | `Footer.astro` : `<footer class="mast">` devient `<section class="mast" aria-label="Contact">` ; `kyw-footer` reste le seul `contentinfo` | axe : 0 violation (accueil et 404, 3 largeurs) ; 1 seul `<footer` dans `dist` |
| F2-6 | corrige | `page.css` `.nav` : fond `var(--color-card)` opaque (plus de `color-mix` à 94 %) ; pas de flou | `getComputedStyle` : fond sans alpha |
| F2-7 | corrige (non reproduit) | `page.css` : `.hang__a .photo { aspect-ratio: 1000 / 1333 }` (ratio natif de l'image) | à 390 et 360 px, image scrollée dans la vue : photo = image (358 x 477), écart image-légende 8 px (marge de la légende) ; pas de bande de 90 px |

Total : 8 corrigés, 0 refusé, 0 impossible. Hypothèse : l'e-mail de la société n'est pas repris (choix prudent, le dossier ne le retient pas). `DESIGN.md` inchangé.

## Reste (hors périmètre)
- sloplint (atmospheric, accueil, 1440 px) : 2 FAIL (« no overflow-x: clip on html and body » relevé sur Base.astro ; texte « Salle sous tente » sous une image) et 1 REFLEX (écart de 60 px entre sections). Aucun ne vient de F1/F2 ; à examiner à la revue suivante.
- F3-1 à F3-5 non traités (hors liste demandée).
- Axe : 0 violation, 0 débordement horizontal (360/390/1440).
