# Révision 1 · Arcis Avocats · awwwards

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 | corrigé | `index.astro` : « Douze matières, trois groupes. » | texte lu dans la page construite, plus de « trois assises » dans `dist/` |
| F2-1 | corrigé | `engine/astro.ts` : navigation `traverse` → `enter({ scrollTop: false })` ; `engine/index.ts` : pas de saut à l'ancre dans ce cas | accueil, clic sur « Droit de la jeunesse », retour : 1009 → 1025 (1440) et 1910 → 1868 (390) au lieu de 0 ; navigation neuve : 0 |
| F2-2 | corrigé | chapeaux de `matieres.astro` et `index.astro` vrais pour les douze matières | grep sur `dist/` : 0 occurrence des anciennes phrases |
| F2-3 | corrigé | `site.css` : `h1` du hero réduit de 56 à 68 rem, hero resserré sous 22,5 rem ; nouveau `components/Coords.astro` (deux numéros et adresse) sur Cabinet, 404 et Mentions | adresse entière au premier écran sur accueil, Cabinet, Mentions et 404 à 320x640, 360x740, 390x844, 900x700, 1024x700, 1100x700, 1440x900 ; aucun débordement ; titre d'accueil sur 2 lignes à 900 |
| F2-4 | corrigé | classe `.lien--seul` (44 px) sur les trois liens | 44 px mesurés à 390 |

F3 : hors du périmètre de cette révision (F0 à F2), non traités.

Le filtre du mur revient à « Tout le cabinet » au retour arrière : seule la position est restituée (ce qu'attendait F2-1).

Image OG inchangée : le titre et les textes du premier écran qu'elle reprend n'ont pas changé. Contrôle métier après build : aucune ALERTE.
