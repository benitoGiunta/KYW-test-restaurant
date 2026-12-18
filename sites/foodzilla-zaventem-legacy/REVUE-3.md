# Revue legacy · Foodzilla (foodzilla-zaventem) · passe 3
Verdict : BLOQUANT

Lecture en une ligne de l'idée du site : sans objet, il n'y a toujours aucun site à lire (pas de paquet Astro, pas de `dist/`, pas de capture).

## Vérification de REVISION-2.md (18/12/2026)
| id | annoncé | constat passe 3 | statut |
|---|---|---|---|
| F0-1 Livrable absent | « impossible » : rien changé, aucun fichier de site créé | `ls -a sites/foodzilla-zaventem-legacy` = ETAT.md, RAPPORT.md, REVISION-1.md, REVISION-2.md, REVUE-1.md, REVUE-2.md ; ni `package.json`, ni `src/`, ni `DESIGN.md`, ni `comp.md` ; `dist/foodzilla-zaventem/` absent (`ls dist` ne renvoie que `oh-happy-food`) ; `git ls-files dist` : 0 fichier du slug | non corrigé, annonce exacte |
| Citation `dossier.md` l. 3 | « aucune activité de restauration identifiable. Site non développable » | exacte (l. 3, titre « Conclusion ») | confirmé |
| Citation `dossier.md` l. 21-22 | « Matière à site : Aucune » | exacte (l. 21 titre, l. 22 « Aucune (rien de vrai et spécifique sur un restaurant) ») | confirmé |
| F1, F2 | « sans objet » | REVUE-2 : F0 = 1, F1 = 0, F2 = 0, F3 = 0 ; formulée « REVUE-2 : 0 finding » dans REVISION-2, ce qui omet le F0 (F3, formulation) | confirmé, imprécis |
| Absence de build, serveur, capture | « rien à vérifier » | aucun `.shots*` pour ce slug, aucun `QA-revue3.md` ni planche, aucun serveur à arrêter | confirmé |

Motif recontrôlé à la source : `data/restaurants.json`, champ `preuve` : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé » ; `donnees.json` : téléphone, e-mail, horaires, `reservation.outil` nuls, `carte` et `menus` vides, `photos` = « aucune » ; `photos/` ne contient que `index.json` ; `dossier.md` : foodzilla.be est un annuaire de plats à emporter (Waaks), société BCE 0769648973 en faillite depuis le 20/05/2025, sans lien prouvé avec le nom.

## Captures, QA, mesures
- `QA-revue3.md` et ses planches : absents (rien à capturer, la consigne les annonçait). Build, serveur, shoot, axe, sloplint, liens, console, responsive, performance, SEO, mention KYW, logo, noindex : non évaluables (0 page). Aucun PID lancé, donc rien à arrêter.
- Scores /10 : non notés (design, usabilité, créativité, contenu, technique : sans objet ; une note serait inventée).

## Findings
- **F0-1 · Livrable absent** (inchangé depuis la passe 1) · `sites/foodzilla-zaventem-legacy/` · preuve : `ls`, absence de `dist/foodzilla-zaventem/` · correction attendue : aucune correction de site possible ; la publication reste interdite tant qu'une recherche client n'a pas établi une activité de restauration réelle (nom, carte, contact, photos), puis reprise de la phase 1.
- **F3-1 · Formulation de REVISION-2** · `REVISION-2.md`, ligne « F1, F2 » · « REVUE-2 : 0 finding » alors que REVUE-2 compte un F0 · correction : écrire « 0 F1, 0 F2 ». Sans incidence sur le verdict.
- Rectificatif sur ma passe 2 : `donnees.json` donne `matiere_a_site: null` et `photos: "aucune"` (et non « aucune » / `photos: []`) ; la mention « Matière à site : Aucune » est celle de `dossier.md`. Conclusion inchangée.

Décompte : F0 = 1, F1 = 0, F2 = 0, F3 = 1.

## Remarque de procédure
REVISION-2.md existe désormais (la passe 2 s'appuyait sur REVISION-1 seule). Hypothèse retenue : l'orchestrateur signale « non développé » et exclut la variante de la publication et de `dist/index.html` ; ne pas construire un site fictif pour lever le F0. Trois passes sans évolution possible : relancer une révision ne changera rien tant que la recherche client n'a pas établi un restaurant réel.

## Ce qui est bien (à ne pas casser)
1. Décision de non-construction identique et documentée sur les trois variantes, cohérente avec la `preuve` de `data/restaurants.json` et avec le dossier.
2. Aucun fichier orphelin ni donnée inventée dans `sites/` ou `dist/` : rien ne peut être publié par erreur.
3. REVISION-1 et REVISION-2 sont honnêtes : aucune correction prétendue, preuves citées et exactes (lignes de `dossier.md` vérifiées).
