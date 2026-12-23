# Pierre Lothe, avocat : variante awwwards

**Concept** : « Le rôle », la liste des lieux où l'on peut être appelé, qui tourne dans le titre et se lit en registre. **Stack** : Astro 5, GSAP, Lenis ; pas d'OGL (aucune image à traiter en shader), pas de loader. Base `/avocat-lothe/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/avocat-lothe-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Score jury (Self-score, non indépendant)
Aucun outil Agent : pas de critique neuf, pas de deux passes. Notes indicatives, à ne pas lire comme une mesure.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7 | Hiérarchie typographique nette ; grands aplats calmes sur les pages intérieures |
| Usability (30 %) | 8 | axe 0, contact et rendez-vous sur chaque page, menu mobile |
| Creativity (20 %) | 7 | Idée du rôle portée par le hero et le registre, peu par les autres pages |
| Content (10 %) | 8 | Textes du cabinet, sans chiffre ajouté |

Pondéré 7,4 ; estimation jury « environ 8,5 » (pondéré + 1,1), non fiable sans critique indépendant.

## QA : corrigé en phase 3
- Accent du « À » du titre coupé par le masque de rotation (`index.astro`).
- Pied du site en second `contentinfo` : remplacé par une section nommée « Contact ».
- Listes des lieux, puces et navigation à 15 px : passées à 17 px.
- Survol ajouté sur la marque et sur l'entrée de navigation active.
- Image OG régénérée avec l'accent entier.

## Mesures (passe finale)
- axe-core : 0 violation sur 7 pages x 2 largeurs ; aucun débordement horizontal.
- Accueil : LCP mobile 1856 ms, CLS 0, loader aucun, `settledMs` 2250, 60 fps desktop et mobile, `idleMotion` true, 0 erreur ni requête en échec.
- Audit : 0 FAIL, 2 WARN (« Droit civil et droit des biens » en titre et en pied, justifié ; « no sitemap » car cherché à la racine de QA, `sitemap-index.xml` existe).
- Déontologie (grep § 9) : « expertises » (activité facturable citée par le cabinet), « 21 % » (TVA), les autres occurrences sont du CSS. Formulaire avec mise en garde, ouvre la messagerie.

## Points non résolus
- [jury] Pas de critique indépendant : lancer `/jury` sur le site servi.
- [QA] Captures complètes (`shoot.mjs`) refaites pour l'accueil seulement ; les autres pages sont vérifiées par script (axe, débordement, captures pleine page).
- [Creativity] Les pages intérieures reprennent peu le motif du rôle.

## Placeholders et hypothèses (à confirmer par le client)
- Aucun placeholder affiché ; seule la mention maquette du pied est illustrative.
- Téléphone non affiché : le site dit 0472/43.63.43, la BCE 0472 43 16 06. Le cabinet doit trancher, puis ajouter « Appeler ».
- Coquilles corrigées ; « 6 avocats » et « décharge entièrement » non repris ; « obtenir réparation » reformulé.
- Portraits sources en 255 px, affichés petits. Vue aérienne légendée « Namur », non attribuée au cabinet.

## Décisions de théâtre
Pas de loader ni de GL (public en situation de stress, rapidité). Pas de curseur ni de magnétisme. Au repos, le filet avance jusqu'au lieu suivant. Accessoire retiré : aucun en phase 3.

## Leçons structurelles
Voir `data/usage/avocats-1/lecons-proposees/avocat-lothe.md`.
