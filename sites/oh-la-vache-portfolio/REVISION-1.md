# Révision 1 · oh-la-vache portfolio (30/11/2026)
Hypothèse : la revue a été faite sur un `dist/` périmé ; la source contenait déjà plusieurs corrections. Rebuild effectué, puis vérification dans le dist neuf.

| id | décision | changé | preuve |
|---|---|---|---|
| F0 | sans objet | 0 finding | revue |
| F1-1 bandeau faux | corrigé (source déjà bonne, dist périmé) | `Marquee.astro` : « Ouvert 7j/7 de 11:00 à 22:30 », « Réservation par téléphone » | grep dist : 0 « Service du soir », 0 « via Téléphone » ; mesure : bandeau lu à 1440/390/360 |
| F1-2 « arrivée jusqu'à » | corrigé (idem) | `motion/setup.ts` : « Ouvert jusqu'à HH:MM » | grep dist html+js : 0 « arrivée jusqu » ; marquee mesuré « Ouvert jusqu'à 22:30 » |
| F2-1 titre histoire | corrigé (idem) | `histoire.astro` title « La maison » | `<title>La maison \| Oh la Vache !` |
| F2-2 terrasse groupes | corrigé (idem) | `terrasse.astro` | texte « Pour réserver une table ou poser une question, appelez le » |
| F2-3 slop | déjà traité en source : `em` des titres rendus en romain (`.section__titre em` normal), italique seulement sur `.ital` (2 titres), un seul eyebrow, repères en liste avec h2 sr-only | aucun | CSS base.css:15-16 ; grep `class="meta"` : 1 |
| F2-4 identité | partiel | logo réel (`photos/logo.webp`) ajouté dans l'en-tête (`Header.astro`, `base.css`). Photo dans le hero : refusée (F2) : le hero est la table à attraper du concept, la façade est le premier bloc juste dessous | logo 38 px de haut, scrollWidth = fenêtre à 1440/390/360 |
| F2-5 axe | déjà traité en source : `.footer` en `<section aria-label>`, bandeau en `<aside aria-label>`, SplitText `aria: 'none'` | aucun | lecture source (Footer.astro:7, Marquee.astro, reveal.ts) ; axe non relancé (hors périmètre ciblé) |

Bilan : corrigés 7 (dont 5 par rebuild), refusés 1 (hero photo, partie de F2-4), impossibles 0. Build OK. Site publiable : oui (F3 non traités, hors liste).
