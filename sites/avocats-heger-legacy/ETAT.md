# ETAT · avocats-heger legacy (phase 1/3, 2026-12-24)

## Fait
AUDIT.md, DESIGN.md, comp.md, stamp, 14 pages statiques, build (`dist/avocats-heger/legacy/`), sloplint source, grep déontologie, deux comps capturés.

## Reste
- Phase 2 : nav (menu au téléphone si la barre pèse trop), états des boutons et du formulaire, au plus un reveal, revue des six pages matière (pages courtes).
- Phase 3 : sloplint `--render` sur les URL servies, QA navigateur (375/390, contrastes, cibles 44 px), RAPPORT.md, preflight, entrée du journal `.hallmark/log.json` (theme.mjs log), `pnpm index`, publication.
- Lectures Hallmark non faites en phase 1 (budget) : redesign.md, gates.md, flow.md, anatomy.md, macrostructures, layout.md, comp.md, design-md.md, imagery.md, craft.md. Seuls SKILL.md § Floor et le thème ont été lus.

## Décisions et hypothèses
- Nom public : Heger Association ; adresse : Route de Louvain-la-Neuve 4 (BCE), ancienne adresse écartée.
- Tarifs repris en entier ; la phrase « rien à débourser » et les chiffres d'expérience retirés.
- Rattachement avocat/matière déduit des matières listées par chaque avocat ; aucun pour le pénal.
- Situations : majuscules abusives normalisées, mots inchangés.
- Me van Helleputte : barreau actuel non précisé (seul le serment est affiché).
- Mémos : renvoi au site du cabinet, non recopiés.
- Accent repris du logo (bleu) plutôt que le bleu-vert du site actuel.
- `sites/_test-legacy/` absent : config Astro copiée de `avocat-boudry-legacy`.
- Matches grep restants, tous légitimes : « expertise » (matière citée, frais), « 5 ans » (conservation des données), « 4%2C » (URL).

## Pièges
`.hallmark/` est ignoré par git : `git add -f` pour les comps.
