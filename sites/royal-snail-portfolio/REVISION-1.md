# Révision 1 · royal-snail portfolio (ciblée : F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | centrage de la galerie seulement à partir de 1240 px (`base.css`) | scrollWidth = largeur de fenêtre à 1024, 1100, 1200, 1280, 768, 390 ; scrollX = 0 après scrollTo ; cadres dans la fenêtre |
| F1-2 | corrige | `gal-vegetal-nb` retiré de la galerie (`index.astro`) et de la liste de photos (`site.ts`) : 4 cadres distincts | 4 `.galerie__item` mesurés |
| F1-3 | corrige | titre par défaut : « La Table du Royal Snail, restaurant de l’hôtel à Namur \| The Royal Snail » (`Base.astro`) | `page.title()` mesuré sur le dist |
| F2-1 | corrige | `tabindex="0"`, `role="region"`, `aria-label` et outline focus sur `.galerie__bande` | axe complet : 0 violation à 1024 et 390 px |
| F2-2 | corrige | pied du site en `<section aria-label>` (un seul `contentinfo`, celui de KYW) (`Footer.astro`) | axe : plus de `landmark-no-duplicate-contentinfo` ni de `region` (accueil, hôtel, maison) |
| F2-3 | corrige | MIN 1,1 à 0,7 s, lissage 0,12 à 0,2, sortie plus courte (texte 0,5 s, rideau 0,7 s) (`loader.ts`, `setup.ts`) | `is-loaded` à 2,0 s navigation comprise (3 passes, 1440 px, sans bridage) contre 3,1 s ; mobile : loader déjà masqué < 768 px, gain mobile non mesuré sous bridage |
| F2-4 | corrige | « … : une cuisine française contemporaine. » (`site.ts`) | grep `partagée` : 0 |
| F2-5 | corrige | « un hôtel de Namur » (`site.ts`) | grep `étoile` dans src : 0 |

Hors périmètre, constaté : axe `color-contrast` (2 nœuds) sur carte et réserver à 1440 px, non traité (non listé dans la revue ; à vérifier à la revue 2). F3 non traités.
Build : OK (7 pages). Serveur de mesure : port 4893, PID 2579, arrêté. DESIGN.md inchangé.
