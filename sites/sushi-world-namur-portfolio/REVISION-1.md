# Révision 1 · Sushi World Namur · portfolio

Périmètre : F0, F1, F2 de REVUE-1.md (F3 non traités, hors liste). Hypothèse : la vérité sur les allergènes est donnees.json (aucun champ allergènes) ; on ne promet donc que le renvoi vers la carte de l'enseigne.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | rien à faire | - | revue : aucun F0 |
| F1-1 | corrigé | `src/data/site.ts` (histoire, valeurs, sticker « Carte en ligne de l'enseigne »), `src/pages/index.astro` (carte « À la carte »), `src/pages/carte.astro` (méta + ligne visible « Allergènes : à demander au restaurant ou sur la carte en ligne de l'enseigne » avec lien sushiworld.be), `src/pages/maison.astro` (méta) | grep dist : plus de « allergènes indiqués / pour chaque plat » ; méta `/carte/` reformulée ; ligne visible présente |
| F2-1 | corrigé | `src/styles/base.css` (pastille mobile : police 0,8rem, max-width 5,5rem) ; `src/pages/carte.astro` (libellés courts : Amazing, Bowls, Plateaux, Sides) | mesure 390 px, défilement de `/carte/` et `/` : scrollWidth = clientWidth pour toutes les pastilles échantillonnées (Livraison 70/70, Plateaux 64/64, Bowls 48/48, Sides 42/42, Sushi Rolls 76/76, Burgers 57/57) ; scrollWidth de la page 390 |
| F2-2 | corrigé | `src/data/site.ts` (`nettoyerPieces` au build : « 1 pièces » → « 1 pièce », « pce(s) » → « pièce(s) ») | grep dist : 0 « 1 pièces » (reste « 11 pièces », correct), 0 « pces » |
| F2-3 | corrigé | `src/data/site.ts` : alt de facade.webp « Terrasse et auvent rose Sushi World » | grep dist `/livraison/` : alt présent |

Build : OK (6 pages). Serveur arrêté. DESIGN.md inchangé (aucune décision de design modifiée).
Bilan : 4 corrigés, 0 refusés, 0 impossibles. Publiable : oui.
