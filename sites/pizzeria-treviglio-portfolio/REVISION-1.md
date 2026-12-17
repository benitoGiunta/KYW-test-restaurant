# Révision 1 · Pizzeria Treviglio portfolio
Hypothèse : photos client de 300 px (fichiers upscalés à 900), donc on borne la taille d'affichage plutôt que de remplacer par des photos libres (hors périmètre ciblé).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `index.astro` : manifeste en `data-reveal="up"` (plus de SplitText, liens entiers, plus d'`aria-hidden` ni d'`aria-label` sur le `<p>`) | axe aria-hidden-focus + aria-prohibited-attr : 0 à 1440 et 390 |
| F1-2 | corrigé | `base.css` : `.levee__media` borné à `min(100%, 38rem)` (608 px à 1440, pas de plein écran), `.hero__photo` `min(100%, 44rem)` ; `pizzas.astro` figure max 40rem | mesure : levée 608x608 (p=1), hero 704 px ; capture de la levée relue, nette |
| F2-1 | corrigé | `Footer.astro` : `<footer class="fin">` devenu `<section aria-label="Coordonnées et horaires">` ; seul le footer KYW reste | axe landmark-no-duplicate-contentinfo et region : 0 (accueil, carte) |
| F2-2 | corrigé | `404.astro` : « les pizzas » | grep dist : 0 « pizze, » |
| F2-3 | corrigé | `site.ts` : « Un four à bois cuit les pizzas. » | grep dist histoire : 0 « Au cœur de la salle » |
| F2-4 | corrigé | eyebrow supprimé sur carte, pizzas, réservation, à emporter (conservé sur la maison) | grep dist : 1 page sur 7 |
| F2-5 | corrigé | `base.css` : sous 26 rem, gap 0.45 rem, corps 0.68 rem | nav scrollWidth = clientWidth à 320 (288) et 360 (328), page sans débordement |

F3 non traités (hors liste). Pas de changement de DESIGN.md. Build via q.sh OK, dist reconstruit ; serveur arrêté.
