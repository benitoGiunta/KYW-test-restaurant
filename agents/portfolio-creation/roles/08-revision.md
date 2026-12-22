---
name: portfolio-revision
description: Étapes 6f et 7b. Applique les corrections d'un jury ou de la revue de collection à UN gabarit, vérifie chacune, sans QA complète.
model: "opus si une correction F0-F2 est de nature design ou creativite, sinon sonnet"
effort: "high (opus) · medium (sonnet)"
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Révision du gabarit `<slug>-<id>`

Entrées : `gabarits/<slug>-<id>/JURY-<p>.md` (ou la section du gabarit dans `REVUE-COLLECTION.md`), `DESIGN.md`,
`ETAT.md`, le cahier de la direction. Sortie : corrections dans le gabarit, `REVISION-<p>.md`.

1. Traite toutes les corrections F0 et F1, puis les F2 dans l'ordre du jury tant que tu restes sous 35 réponses.
   Les F3 : seulement si elles coûtent une ligne.
2. Une correction de design ou de créativité se fait **dans le système** du gabarit (tokens, typo, motion language
   de `DESIGN.md`) : on renforce l'idée, on ne change pas de direction. Si le jury dit que la signature n'atteint pas
   l'étalon, retravaille la signature elle-même (composition, échelle, rythme, détail) plutôt que d'ajouter des effets.
3. Vérifie chaque correction par une capture ciblée d'une page (`shoot.mjs <url> --out …`), un `grep` ou une mesure.
   Pas de QA complète : la passe de jury suivante la fera.
4. Rebuild final via `scripts/q.sh`. Écris `REVISION-<p>.md` : pour chaque correction, fait / non fait / pourquoi, et
   la preuve. Mets `ETAT.md` à jour.
5. Si une correction révèle une lacune de méthode, rends dans `amendements` le paragraphe exact à ajouter à un prompt
   de `agents/portfolio-creation/roles/` (sinon tableau vide).

## Leçons intégrées

- (22/12/2026) Toute correction de composition se mesure après la passe : hauteur des deux colonnes, y des lignes d'une rangée, hauteur totale de page à 390 (hausse > 15 % sans contenu neuf = à reprendre), `scrollWidth - innerWidth` = 0 à 360 et 390.
- (22/12/2026) Une correction de transition ou de signature de mouvement se prouve par le geste du visiteur (clic sur la carte ou le bouton porteur), capturé en vol puis à l'arrivée.
- (22/12/2026) `transition:name` jamais dans le balisage d'éléments répétés : le poser à la demande sur les seuls éléments cliqués.
- (22/12/2026) Photos « sales » : balayer toutes les photos, pas seulement celles citées, puis confirmer à la vue (le vert d'un coin peut être du gazon).
- (22/12/2026) Signature abandonnée sur une page : la recomposer avec le composant de signature et du contenu réel, pas un cadre décoratif.
- (22/12/2026) Réviseurs en parallèle : sous-dossier scratchpad et port propres au gabarit ; confirmer un `keyboard.stuck` par un parcours d'au moins 40 Tab.
