# Révision 1 · portfolio · Christine Paermentier & Aline Comps

Révision ciblée (F0, F1, F2). Build `pnpm build:site` : 12 pages, sans erreur. Mesures Playwright sur `dist/`, 0 erreur JS.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| P1 (F0) | corrigé | Lien vers `https://avocats.be/deontologie`, libellé « Code de déontologie de l'avocat (avocats.be) » ; ligne « Ordre de rattachement : … (AVOCATS.BE) » (`site.ts`, `mentions.astro`). Pas de « barreau de Namur » (non prouvé). | URL : HTTP 200, page « Déontologie » avec le PDF du code ; texte et lien présents sur la page mentions. |
| P2 (F1) | corrigé | Sous 500 px de haut : affiches empilées, sans hauteur imposée, sommaire en flux, pastille réduite à « Appeler » (`signature.css`) ; moteur inactif sous la même condition (`panneau.ts`). | 844×390, 720×450, 667×375 : 0 bouton, titre ou nom masqué une fois amené au centre de l'écran ; 0 débordement. |
| P3 (F1) | corrigé | `.replace` supprimé (`matieres/[id].astro`). | `<title>` « Règlement collectif de dettes … » dans `dist/`. |
| P4 (F2) | corrigé | Couvert par P2, marque géante plafonnée en écran bas. | Capture 720×450 : nom de l'en-tête lisible, esperluette dessous. |
| P5 (F2) | corrigé | Pied de page à la taille du corps, liens de 44 px (`base.css`). | 390 px : 17,1 px, plus petite cible 44 px. |
| P6 (F2) | corrigé | En-tête fixe pendant le panneau, sur l'aplat de l'affiche montrée (`panneau.ts`, `signature.css`). | 1440×900 et 390×844, crans 1, 4, 6 : lien ou Menu cliquable (`elementFromPoint`) ; retiré après le panneau. Titre sous l'en-tête aussi à 390×667, 360×640, 1024×600. |
| P7 (F2) | corrigé | « … pour une personne physique, hors entreprise, qui n'est durablement plus en état de payer ses dettes. » (`site.ts`, art. 1675/2 C. jud. ; texte non revérifié sur une source officielle pendant cette passe). | Phrase présente dans `dist/` ; affiche 04 tient à 360×640. |

F3 (P8 à P13) : hors périmètre, non traités.
