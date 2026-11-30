# Révision 1 · Loco awwwards (ciblée F0, F1, F2)

| id | décision | changement | preuve |
|---|---|---|---|
| F0 | aucun finding | rien | revue : F0 aucun |
| F1-1 | corrige | `src/pages/reservation.astro` : bouton « Ouvrir mon e-mail » supprimé de l'en-tête ; « Appeler » conservé ; lien e-mail gardé dans le bloc Business lunch | grep `dist/loco-lunch/awwwards/reservation/index.html` : 0 « Ouvrir mon e-mail », 1 `mailto` (bloc Business lunch) |
| F2-1 | corrige | `src/pages/histoire.astro` : `.bande` reçoit `tabindex="0" role="region" aria-label="Photos de la cuisine"` (aria-label retiré de la section) ; `src/styles/site.css` : `:focus-visible` visible | axe 390 px sur `/histoire/` : 0 violation (scrollable-region-focusable disparu), scrollWidth 390 |
| F2-2 | corrige (partiel) | alt de `equipe` (`src/lib/photos.ts`) « Une équipe au travail dans la cuisine » ; légende « Une équipe en cuisine. Photos : Loco » ; h1 « Trois amis » conservé (texte du dossier) | grep `dist` histoire : 0 « Trois personnes » / « La cuisine au travail » |

Bilan : 3 corrigés (F1-1, F2-1, F2-2), 0 refusé, 0 impossible. F3 non traités (hors périmètre demandé).
Hypothèse : le titre h1 reste, la photo n'étant plus désignée comme les fondateurs. DESIGN.md inchangé.
Serveur de test (port 4893) arrêté par kill du PID.
