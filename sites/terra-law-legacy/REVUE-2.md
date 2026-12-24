# Revue legacy · Terra Law · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 5 F3)

Lecture en une ligne de l'idée du site : le site actuel remis au net, bleu nuit, photos du cabinet dans un cadre à grands angles opposés, annuaire direct des avocats et liste complète des matières.

Scores /10 :
- Design 7,5 : identité tenue sur l'accueil, les fiches et la 404 (planches QA-revue2 et `.shots-terra-law-legacy-revue2/cible/`) ; les pages intérieures restent très sobres.
- Usabilité 8 : mobiles des associés sur l'accueil, parcours de L. Conroux honnête, 42 liens internes et ancres sans échec.
- Créativité 6 : un seul geste propre (le cadre), le reste est une composition classique.
- Contenu 8,5 : libellé de S. Baudoin ramené à la source ; aucun chiffre, avis ni montant.
- Technique 9 : axe 0 sur 15 pages à 1440 et 390, 0 erreur console, 0 débordement à 320, 390, 1024 et 1440.

## Corrections de REVISION-1
- R1 (F0) vérifié : fiche Baudoin « Droit administratif » ; page Matières « Sophie Baudoin (droit administratif) ». Sa source ne contient pas « communal » ; celles de Bouillard, Beaujean, Conroux et Gattucci le contiennent.
- R2 (F1) vérifié : `/contact/` « À l'adresse du cabinet. » ; bouton de la fiche « Adresse du cabinet » ; plus de renvoi au formulaire.
- R3 (F2) vérifié : trois liens `tel:` sous les associés, cible de 44 px au moins, sans débordement (320 à 1440).

## Contrôles de déontologie
- Contrôle métier (`QA-revue2.md`) : aucune ALERTE. La ligne § 9 « Expertise » est une situation listée par le cabinet : conforme.
- Grep § 9 et notes de travail sur les 15 pages : seules occurrences, « Expertise » et la mention du pied KYW.
- Couples avocat ↔ matière (fiches contre `data/avocats/terra-law/donnees.json`) : 43 couples, un seul écart, voulu (R1).
- Aucun montant. Mentions : SRL, adresse, BCE, TVA, 8 avocats avec barreau, `tel:`/`mailto:`, les deux Ordres, code de déontologie.
- Formulaire non modifié par la révision (contrôle JS coupé et `mailto:` de la passe 1) ; mise en garde présente au-dessus du bouton.

## Findings (F3, hors de la liste de la révision ; aucun ne bloque)
- R4 · F3 · `src/pages/index.astro` l. 23-28 : la présentation du cabinet sert de chapeau à « Les associés » (`cible/home_390.png`). La placer avant le titre.
- R5 · F3 · `src/pages/contact.astro` l. 48-49 : espace sécable dans « de Namur ; » et « ce cadre : » (texte du HTML). Mettre `&nbsp;`.
- R6 · F3 · fiches Beaujean et Baudoin : « « stop béton » , » et « la Justice ? » , » ; dans `src/data/publications.json`, guillemet fermant inversé (« Le « stop béton« »). Graphie venue du site du cabinet : corriger et noter en `a_verifier`.
- R7 · F3 · pied KYW : mention et « Réalisé par » à 12 px, lien du logo haut de 24 px (15 pages). Composant partagé.
- R8 · F3 · accueil au téléphone : l'adresse est au premier écran, aucun numéro (§ 8). Le cabinet n'a pas de numéro général ; « Joindre un avocat » mène aux mobiles. Laissé tel quel sauf règle de lot contraire.

## Hors site
`data/avocats/terra-law/donnees.json` porte encore « Droit administratif et communal » pour S. Baudoin : à corriger avant les autres variantes.

## Ce qui est bien
1. Aucune note de travail, aucun contenu illustratif, aucun montant.
2. Contact : un mobile et un e-mail par avocat qui en publie, formulaire honnête.
3. Socle technique propre : axe 0, aucun lien interne mort, liens externes terra.law et avocats.be en 200.

## Non vérifié
`https://kyngroup.be` (paquet KYW) ne répond pas depuis cet environnement (000). Les URL canoniques `vercel.app` répondent 404 tant que le site n'est pas publié. CLS et LCP repris de `QA-revue2.md` (accueil, `/avocats/`, 404).

Mesures : journaux `.logs/terra-law-legacy-{r2mesure,r2mesure2,externes}.log`. Serveur arrêté par son PID.
