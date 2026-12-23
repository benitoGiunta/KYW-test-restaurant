# SVS Avocats : variante awwwards

**Concept** : « Le trait », qui mène de la question à la matière puis à l'avocat.
**Stack** : Astro 5 + GSAP + Lenis, sans OGL. Base `/avocats-svs/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/avocats-svs-awwwards`, puis servir une racine de QA avec `.claude/skills/awwwards/scripts/serve.mjs <racine> --port 4400`.

## Scores du critique jury
Aucun : pas d'outil Agent dans cette passe, aucun critique indépendant et aucune note inventée. Points 61 à 63 non faits.

## QA : corrigé en phase 3
- Page Cabinet : fiches des avocats collées aux bords de l'écran (gouttière perdue).
- Page Mentions : texte centré en colonne décalée du titre.
- axe : deux repères `contentinfo` (pied du site placé dans une section).
- Cibles de moins de 44 px sur les liens isolés (matières, coordonnées).
- Petit corps passé de 16 à 17 px.
- Matières : mention de spécialiste précisée par matière, avec majuscule ; phrase répétée reformulée.
- Survol visible ajouté sur les boutons pleins, le logo et les noms d'avocats.
- Accueil mobile : le grand trait touchait le titre.

## Mesures
- LCP mobile 840 à 892 ms (`p.lead`), CLS 0, 60 images/s, pas de loader, settledMs environ 2,3 s.
- axe : 0 violation sur 6 pages ; aucun débordement à 1440, 390 et 320 px ; 0 erreur console.
- Mouvement réduit : 0 texte caché, rien ne bouge.
- audit : 0 FAIL, 1 WARN « no sitemap » (le site publie `sitemap-index.xml`, lié dans le head).
- Page la plus lourde : 116 Ko (JS 61 Ko gz).
- Déontologie (grep du § 9) : seules occurrences « spécialiste » (titre de Me Versailles, annuaire AVOCATS.BE) et encodages d'URL (`%20...`). Formulaire `mailto:` avec mise en garde.

## Points non résolus
- [jury] Pas de score indépendant.
- [outil] `skipLinkFirst` = false : shoot.mjs cherche « skip|#main|#content » dans le libellé ; le lien « Aller au contenu » est bien le premier arrêt de Tab.
- [mouvement] `idleMotion` = false : le reflet du trait est sous le seuil de mesure.
- [cibles] Liens en ligne dans un paragraphe (25 à 27 px) et lien « Réalisé par » du pied KYW (24 px) : au-dessus du minimum WCAG 2.2 AA (24 px).
- [404] La 404 racine de Vercel est celle du dépôt, pas celle du cabinet.

## Placeholders et hypothèses
- Aucun placeholder, aucun contenu inventé. Aucune photo (composition typographique).
- Forme affichée : « société civile d'avocats » (BCE : société en nom collectif). Le second numéro publié par le site du cabinet (préfixe erroné) n'est pas repris.
- Me Willems : aucune matière déclarée à l'annuaire, à confirmer avec le cabinet.

## Décisions de théâtre
Pas de loader, pas de curseur suiveur, pas de WebGL : public souvent sous stress, le trait suffit.
