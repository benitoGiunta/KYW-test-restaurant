# Révision 1 · Rive Avocats awwwards (REVUE-1, F0 à F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | alt neutre « Deux femmes debout devant un fond clair » (`pages/index.astro`) ; `og.jpg` conservé, la photo sans nom n'identifie personne | grep dist : 0 « Maîtres Juliette », 0 « côte à côte » |
| F1-1 | corrige | `.eau svg { max-width: none }` (`site.css`) | SVG = 200 % aux 5 largeurs (720 à 3840 px), bords couvrant la fenêtre, débordement 0 |
| F1-2 | corrige | scrub `top 95%` → `bottom 92%` (`motion/rive.ts`) | arches centrées à 1280×720, 1440×900, 1920×1080 : 3 × `inset(0%)` sur Accueil et Rendez-vous ; capture 1440 |
| F1-3 | corrige | crédit retiré d'Accueil et Rendez-vous, reste sur Cabinet (portraits) | grep dist : « Photos : Rive Avocats » dans `cabinet/` seul |
| F2-1 | corrige | portrait Gribomont remplacé par les initiales HG (`pages/cabinet.astro`) | grep dist : 0 « Portrait de Hélène » |
| F2-2 | corrige | liens vers `avocats.be/deontologie` (Mentions) et `avocats.be/aide-juridique` (Honoraires) | grep dist ; les deux adresses répondent 200 |
| F2-3 | corrige | `min-height: 44px` : matières de l'accueil, e-mails, lien légal du talon (`site.css`) | 6 pages × 5 largeurs : aucune de ces cibles sous 44 px |
| F2-4 | corrige | numéros et e-mails des boutons, libellés de fiche en `--t-body` (`site.css`) | 17 px minimum (360 px), aucun bouton débordant |
| F2-5 | corrige en partie | engagements retirés de l'accueil (restent sur Cabinet) | grep dist : `class="engagements"` dans `cabinet/` seul |

Reste de F2-5 : la phrase « né de la volonté de deux avocates » (suivie du lien, correction proposée par la revue) et la
liste « Votre situation » (aiguillage de l'accueil vers Matières) sont conservées. F3 hors périmètre.

Build : `pnpm build:site` réussi. Grep déontologique du § 9 : 0 occurrence. Pas de QA complète. `pnpm index`, commit et
publication non faits.
