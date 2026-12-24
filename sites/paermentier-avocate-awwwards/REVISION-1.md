# Révision 1 · paermentier-avocate awwwards (REVUE-1, avocat v1, 24/12/2026)

9 findings F0 à F2 (R1 à R9) : 9 corrigés, 0 refusé, 0 impossible. F3 (R10 à R14) hors périmètre.

| Id | Décision | Changement | Preuve |
|----|----------|------------|--------|
| R1 | corrigé | `data/site.ts` : lien `https://avocats.be/deontologie` | curl 200 ; 1 occurrence dans `dist/.../mentions/` |
| R2 | corrigé | registre retiré de l'accueil (`index.astro`), gardé sur la 404 ; `DESIGN.md` noté | 0 `.registre` sur l'accueil à 1440, 390, 360 |
| R3 | corrigé | U+00A0 avant `: ; ? ! »` et après `«` (pages, layout, `site.ts`) | HTML de `dist/` hors scripts : 36 insécables, 0 sécable |
| R4 | corrigé | `Appel.astro` vers `rendez-vous/#venir`, `id="venir"` et `scroll-margin-top` ; `engine/astro.ts` : plus de remise à zéro du défilement quand l'URL a une ancre | clic depuis accueil, avocates, matières aux 3 largeurs : bloc « Venir » à 16 px du haut, la molette reprend |
| R5 | corrigé | `rendez-vous.astro` : « Au téléphone, décrivez brièvement l'objet de votre demande : le reste se dit en rendez-vous. » | texte dans les sources, build OK |
| R6 | corrigé | `cabinet.astro` : « Chaque matière est suivie par l'une des deux avocates. Repérez la vôtre, puis appelez le cabinet. » | capture 1440 |
| R7 | corrigé | `index.astro` : « au 21, place du Malpas, 5020 Malonne (Namur) » | texte dans les sources, build OK |
| R8 | corrigé | `base.css` : nom à 18 px au moins, colonne 2/2 du registre, aligné à gauche | 404 : 18,88 px à x = 728 (1440), 18 px à 390 et 360 |
| R9 | corrigé | `base.css` : fiche inversée, nom puis matière dans la même colonne (ordre du DOM) ; `cabinet.astro` : société et numéro d'entreprise (BCE, déjà sourcés) | capture 1440 ; mesures 390 et 360 |

Contrôles : build exit 0 (6 pages), `scrollWidth` = largeur à 1440, 390, 360 sur les pages touchées, aucune erreur de page. Pas de QA complète (révision ciblée).

Publiable : oui (le seul bloquant est levé ; les « À confirmer avec le cabinet » de la revue restent ouverts).
