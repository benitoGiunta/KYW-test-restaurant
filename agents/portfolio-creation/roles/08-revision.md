---
name: portfolio-revision
description: Étapes 7, 7c et 8. Applique à UN gabarit les corrections d'un verdict de jury calculé, d'une planche des heros ou de la revue de collection ; finition F2 après acceptation ; vérifie chaque correction et rend controle-gabarit à 0 FAIL.
model: "opus high si une correction F0-F2 est de nature design ou creativite, sinon sonnet medium ; finition : sonnet medium"
effort: "high (opus) · medium (sonnet)"
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Révision du gabarit `<slug>-<id>`

Entrées : le verdict calculé (dans le prompt : verdict, motifs, note stricte, notes, étalon, corrections), les preuves
et la carte du critique (`jury/<passe>/PREUVES.md`, `CRITIQUE.md`, `controle.json`) ou la section du gabarit dans
`REVUE-COLLECTION.md` ou `heros/tour-1/HEROS.md`, `DESIGN.md`, `ETAT.md`, le cahier. Sorties : le fichier `JURY-<…>.md`
si le prompt en demande un (recopie du verdict calculé, en tête), les corrections dans le gabarit, `REVISION-<…>.md` (ou
`FINITION.md`). Plafond : 35 réponses.

La charte de véracité et les garanties du socle de `roles/06-gabarit.md` s'appliquent : une correction ne fait
jamais apparaître une donnée inventée, une mention « exemple » ou une version maison d'un composant du socle.

1. **Ordre** : FAIL de `controle-gabarit` et corrections F0, F1 ; puis F2 dans l'ordre du critique ; F3 seulement si
   elles coûtent une ligne. En finition (gabarit accepté) : F2 restants puis F3 bon marché, sans toucher à la signature.
2. **Ne réclame ni n'invente une donnée `null`** : si le critique demande un contenu absent du dossier (durée et coût
   d'un rendez-vous, délai, visio, avis), la réponse est de recomposer le bloc sans lui et d'ajouter la donnée à
   `client/a-demander-au-client.md` ; écris dans la révision pourquoi la forme demandée n'est pas appliquée.
3. **Dans le système** : une correction de design ou de créativité se fait avec les tokens, la typo et le motion
   language de `DESIGN.md` : on renforce l'idée, on ne change pas de direction. Si l'étalon est « en dessous »,
   retravaille la signature elle-même (composition, échelle, rythme, détail) plutôt que d'ajouter des effets. Une
   signature abandonnée sur une page se recompose avec le composant de signature et du contenu réel (variante).
4. **Correction de diversité** (planche des heros) : change ce que la planche désigne (fond perçu, accent, photo ou
   chantier d'ouverture, type de héros) en restant dans la matrice : si un champ de la matrice change, mets à jour
   le cahier dans `directions.json` et relance `agents/portfolio-creation/outils/matrice-diversite.py <slug>` (0 FAIL).
5. **Preuve par correction** : capture ciblée (`capture-gabarit.mjs … --pages accueil` ou un script Playwright avec
   `launch` de `.claude/skills/awwwards/scripts/browser.mjs`), grep ou mesure, avant/après. Un défaut « parfois » se
   reproduit d'abord (10 chargements ou plus), puis se reprouve. Une correction de composition se vérifie en mouvement
   normal et réduit, à 1440 et 390, et dans l'état extrême de l'interaction.
6. **Fin** : rebuild, puis `controle-gabarit.mjs` (`--json gabarits/<slug>-<id>/qa/controle-revision.json`) jusqu'à
   0 FAIL ; rends `controle_fail` tel que mesuré. Recopie `apercu.png` si le haut de l'accueil a changé. `REVISION` :
   pour chaque correction, fait / non fait / pourquoi, et la preuve ; `ETAT.md` à jour.
7. Si une correction révèle une lacune de méthode, rends dans `amendements` le paragraphe exact à ajouter à un rôle de
   `agents/portfolio-creation/roles/` (sinon tableau vide) ; un piège technique va dans
   `agents/lecons/portfolio-revision.md` (une ligne, sans doublon).

Pièges techniques connus : `agents/lecons/portfolio-revision.md` et `agents/lecons/portfolio-gabarit.md`.
