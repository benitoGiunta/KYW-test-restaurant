# RÉVISION 2 : entreprise-generale-d03-nom-du-patron (corrections de JURY-2.md)

22/12/2026. Entrée : `JURY-2.md` (0 F0, 0 F1, 4 F2, 3 F3). Corrections faites dans le système de `DESIGN.md` (cases à
filets 1 px, libellés en petites capitales et valeurs en grand, radius 0, aucun effet ajouté). Build final :
`scripts/q.sh d03-rev2-build pnpm build:site gabarits/entreprise-generale-d03-nom-du-patron` (13 pages, OK).
Vérification : `/tmp/claude-0/s/467410499116/scratchpad/d03-rev2-verif.mjs` (serveur port 4525, arrêté), journal
`.logs/d03-rev2-verif.log`, planches `/tmp/claude-0/s/467410499116/scratchpad/d03-rev2-planche-d.png` (1440) et
`/tmp/claude-0/s/467410499116/scratchpad/d03-rev2-planche-m.png` (390). 0 erreur console, aucun débordement.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F2 design | Photo de détail du bardage agrandie à 1 400 px, floue | **fait** | Deux causes : la vue seule de « Autres vues » prenait toute la largeur, et `sizes="33vw"` faisait servir la variante 640 à une case de 1 408 px. Fiche : une vue seule (`reste.length === 1`) passe en demi-largeur (`.planche--seule`, grille 2 colonnes) et la suite (« Tous les chantiers », « Chantier suivant ») occupe l'autre moitié ; `sizes` suit la mise en page (50vw pour 1 ou 2 vues, 33vw au-delà). Mesure 1440 : annexe-08 704 px servie en `-960.webp` (avant : 1 408 px en `-640`), transformation-02 704 px en `-960`, garage-piscine 2 × 704 px. Mobile 374 px en `-640`. |
| 2 | F2 design | Feuille du patron sans image, équipe en lignes vides | **fait** | `a-propos.astro` : nouveau cartouche `.patron` en 4 colonnes : photo documentaire réelle du dossier (transformation-02, « deux ouvriers » en isolation de façade, légendée « Sur chantier » + sujet, aucun portrait inventé) sur 2 colonnes × 2 rangées, 2010 et 25 ans, puis « Parler au patron » avec le numéro à l'échelle du hero (`.numero`, 109 px, 627 px de large sur 704). Mobile : le numéro en tête (comme l'accueil), puis la photo en 4:3, puis les deux faits côte à côte. Équipe : 3 cases (`01 · rôle` en étiquette, nom en `grand`) au lieu du tableau. |
| 3 | F2 design | Services : case vide de 300 px sous les listes courtes, 6 lignes identiques | **fait** | `services.astro` : nom, accroche, « Comprend » et lien devis dans une seule case ; la photo suit la hauteur du texte (`position: absolute; object-fit: cover`) et change de côté une ligne sur deux (3fr/2fr puis 2fr/3fr). Hauteurs mesurées à 1440 : 450, 376, 307, 344, 454, 418 px (avant : 6 lignes égales) ; photos à gauche sur les lignes paires (x = 16) et à droite sur les impaires (x = 861). |
| 4 | F2 contenu | Fiche chantier sans case de données | **fait** | `realisations/[slug].astro` : mini-cartouche `dl.mini-cartouche` sous l'en-tête de feuille, 5 cases fixes Type · Commune · Année · Surface · Durée ; donnée absente du dossier = marque pointillée « à confirmer » (composant `Exemple`), rien n'est inventé. Mesure : « TYPE Extension \| COMMUNE à confirmer \| ANNÉE à confirmer \| SURFACE à confirmer \| DURÉE à confirmer » sur 3 fiches, 5 cases en ligne à 1440, 2 par rangée à 390. Budget, architecte et contrainte restent affichés seulement s'ils existent. |
| 5 | F3 contenu | Photo de l'annexe en bois utilisée 4 fois | **fait en partie** (1 ligne) | Services « Extensions et annexes » : `annexe-05` → `annexe-03` (brique foncée, `site.ts` l. 120). Restent l'accueil (vignette du hero) et la carte du premier chantier sur l'accueil et l'index (première photo « après » du chantier) : les changer modifierait la vignette choisie ou l'ordre du chantier, hors règle « une ligne ». |
| 6 | F3 créativité | Pli ou filet tracé au survol des cases du cartouche | **non fait** | Plus d'une ligne (nouvel état sur 8 cases et la voie basse) ; le jury suivant pourra le redemander s'il pèse. |
| 7 | F3 usabilité | Chantiers à 2 taps sur mobile | **non fait** (gardé) | Option « accepter et garder » du jury : la barre basse reste fixe (Feuilles · téléphone · Devis) sur toutes les feuilles, un repère stable vaut mieux qu'une case qui tourne. |

Fichiers touchés : `src/pages/realisations/[slug].astro`, `src/pages/a-propos.astro`, `src/pages/services.astro`,
`src/data/site.ts` (l. 120), `src/styles/base.css` (bloc « Révision 2 » en fin de fichier).

Non regardé (pour la passe suivante) : QA complète, LCP mobile de la feuille du patron (la photo y est chargée en
`eager` sous le numéro), apercu.png et og.jpg (premier écran de l'accueil inchangé).
