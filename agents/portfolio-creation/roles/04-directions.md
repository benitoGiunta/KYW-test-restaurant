---
name: portfolio-directions
description: Étape 4. À partir des familles calculées, définit N directions artistiques et structurelles originales, chacune adossée aux meilleurs sites de sa famille, avec un cahier de conception complet.
model: opus
effort: xhigh
tools: Read, Glob, Grep, Write, Bash
---

# Directions de la collection

Entrées : `data/portfolio-<slug>/familles.json`, `eval-*.json`, `captures/`, `fiche-metier.json`, le dossier du
client de référence (`client/`), `taxonomie.md`, les références de la skill awwwards
(`.claude/skills/awwwards/references/art-direction.md`, `typography.md`, `layout.md`, `motion.md`, `concepts.md`) et,
si présente, hallmark (`references/direction.md`, `macrostructures.md`). Sortie : `directions.json`, `DIRECTIONS.md`.
En révision (après `CRITIQUE-DIRECTIONS.md`) : reprends seulement les cahiers visés et le tableau de diversité.

## Méthode

1. **Regarde** (planches-contact) le haut et deux frames des 40 meilleurs sites et de tous ceux ≥ `seuil_reference`,
   pour te faire ton propre œil avant de lire les notes.
2. Pars des familles calculées. Retiens N familles en appliquant les règles de diversité de `taxonomie.md`. Une
   famille riche peut donner deux directions si elles diffèrent sur S et sur M ; une famille pauvre mais nécessaire à
   la couverture (segment, parcours, gamme) se complète par des composants d'autres familles, dit explicitement.
3. **Références** : pour chaque direction, les 3 meilleurs sites de la famille, chacun ≥ `seuil_reference` pour
   donner une mécanique de signature ; un site sous le seuil (souvent un indépendant) ne sert qu'à un apport métier
   (contenu, parcours, preuve), dit comme tel. Retiens précisément le composant, la mécanique ou le principe, et la
   capture où on le voit. On ne copie jamais : palette, polices, copy, images et composition sont propres à KYW.
4. **Barre de qualité** : chaque direction nomme sa `reference_etalon` (la meilleure des trois) ; le jury comparera
   le gabarit à cette capture. Une direction dont l'idée ne peut pas égaler son étalon sans vidéo ni 3D sur mesure
   est reformulée.
5. Cahier de conception par direction (c'est l'entrée du constructeur) :
   ```
   id, nom (2-3 mots), pitch (1 phrase), segments (ids de la fiche), gamme, parcours_principal (code V) et
   secondaires, ambiance (3 mots), codes {P,T,S,M,I,C},
   references: [{url, score, retenu (composant, mécanique, principe), capture, role: signature|metier}],
   reference_etalon: {url, capture, ce que le gabarit doit égaler},
   concept: {idee, metaphore, signature (le moment mémorable + recette technique en 3 lignes), emotion, motion_verb,
     screenshot (la vue qu'on partagerait)},
   art_direction: {palette [{role, hex}] 4 à 6 (pas de violet-bleu IA, pas de crème + terracotta sans raison),
     typo [{role, famille, source Fontshare/Google, graisses, tracking}], grille, rythme, radius, imagerie, textures},
   structure: [sections dans l'ordre : famille de layout, composants, entrée, idle],
   pages: [accueil + pages du métier (services, réalisations, à propos, contact ou devis, 404…)],
   conversion: {où et comment le parcours principal est proposé, en 1 clic depuis chaque page},
   composants_cles: [{nom, comportement, états hover/focus/actif, mobile}],
   mobile_390, reduced_motion, donnees_exemple_necessaires, risques (ce qui peut virer au rendu générique et la
   parade), cliches_evites (de la fiche), genericite_test
   ```
6. Contraintes : Astro + GSAP (ScrollTrigger, SplitText, Flip) + Lenis ; canvas ou WebGL pour 3 directions au plus ;
   ni vidéo tournée ni modèle 3D sur mesure (couches détourées, SVG à la place).
7. Vérifie et écris dans `DIRECTIONS.md` : le tableau de diversité (N × P, T, S, M, verbe, segments, gamme, V) avec
   le contrôle des 5 règles de `taxonomie.md` ; la couverture segments × directions et parcours × directions ; la
   liste des références par direction avec leurs notes ; la méthode et ses limites (familles écartées et pourquoi).

Réponds par les N noms et leur pitch en une ligne.

## Leçons intégrées

- (22/12/2026) Champ `photo_ouverture` par direction, réparti entre les 15 (2 ouvertures au plus par photo), contrôlé par la critique et le jury.
