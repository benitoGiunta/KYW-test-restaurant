# ETAT : avocats-heger awwwards

## Fait (phase 1)
Concept « Le constat », DESIGN.md, `src/data/site.ts`, pages `/`, `matieres/`, `cabinet/`, `honoraires/`, `rendez-vous/`, `mentions/`, 404 ; engine copié d'avocats-svs (sans GL) ; favicon, og.png ; build vert ; contrôle statique sans débordement (1440 à 320).

## Reste
- Phase 2 : `src/motion/setup.ts` (vide) : croix tracée au cochage, transitions de page, reveals (`data-reveal` / `data-split`, aucun posé), hovers, état de repos.
- Phase 3 : QA navigateur, jury, sloplint, axe, clavier (cases), RAPPORT.md.

## Décisions et hypothèses
- Nom public « Heger Association » ; adresse BCE (Route de Louvain-la-Neuve), ancienne adresse ignorée ; e-mail du cabinet seulement.
- Classement A / B des situations : éditorial. Matières par avocat : d'après leurs fiches ; aucun avocat affiché en pénal.
- Honoraires repris avec leurs conditions ; « matière spécialisée » reformulé « particulière », « nombre garanti » en « convenu » ; promesse « rien à débourser » retirée.
- Photo de groupe et mur au logo non utilisés. Portraits recadrés 4:5.
- Occurrences restantes du grep déontologie : « expertise » (acte d'expertise médicale ou technique) et pourcentages du tarif publié.
