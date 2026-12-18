# Revue legacy · Foodzilla (foodzilla-zaventem) · passe 2
Verdict : BLOQUANT

Lecture en une ligne de l'idée du site : sans objet, il n'y a toujours aucun site à lire (pas de paquet Astro, pas de `dist/`, pas de capture).

## Vérification de REVISION-1.md (18/12/2026)
| id | annoncé | constat passe 2 | statut |
|---|---|---|---|
| F0-1 Livrable absent | « impossible » : aucun changement, aucune construction | `ls sites/foodzilla-zaventem-legacy` = ETAT.md, RAPPORT.md, REVISION-1.md, REVUE-1.md (+ REVUE-2.md) ; ni `package.json`, ni `src/`, ni `DESIGN.md` ; `dist/foodzilla-zaventem/` absent ; `git ls-files dist` ne contient aucun fichier de ce slug ; aucun `.shots*` pour ce slug | non corrigé, annonce exacte |
| F1, F2 | sans objet | REVUE-1 : F0 = 1, F1 = 0, F2 = 0, F3 = 0 : exact | confirmé |

Motif de l'impossibilité recontrôlé à la source (pas seulement dans ETAT.md) :
- `data/restaurants/foodzilla-zaventem/dossier.md` § Conclusion : « aucune activité de restauration identifiable. Site non développable » ; § Matière à site : « Aucune ».
- `donnees.json` : nom « Foodzilla », téléphone, e-mail, horaires nuls, carte et photos vides (`photos: []`, `photos/index.json` seul), `matiere_a_site` = « aucune ».
- `data/restaurants.json`, champ `preuve` : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ».
- foodzilla.be est un annuaire de plats à emporter (Waaks) ; la société BCE 0769648973 est en faillite (20/05/2025) sans lien prouvé avec lui.

## Captures, QA, mesures
- `QA-revue2.md` et ses planches : absents (rien à capturer). Aucun serveur lancé, aucun PID à arrêter, aucun build, aucun shoot, aucun axe. Contenu, console, liens, responsive, performance, SEO, mention KYW, logo, noindex : non évaluables (0 page).
- Scores /10 : non notés (design, usabilité, créativité, contenu, technique : sans objet ; une note serait inventée).

## Findings
- **F0-1 · Livrable absent** (inchangé depuis la passe 1) · `sites/foodzilla-zaventem-legacy/` · preuve : `ls`, absence de `dist/foodzilla-zaventem/` · correction attendue : aucune correction de site possible ; la publication reste interdite tant qu'une recherche client n'a pas établi une activité de restauration réelle (nom, carte, contact, photos), puis reprise de la phase 1.
- Aucun nouveau finding.

Décompte : F0 = 1, F1 = 0, F2 = 0, F3 = 0.

## Remarque de procédure
La variante legacy n'a pas de `REVISION-2.md` (les variantes portfolio et awwwards en ont un ou une REVUE-2). La passe 2 s'appuie donc sur REVISION-1 seule. Hypothèse retenue : l'orchestrateur signale « non développé » et exclut la variante de la publication et de `dist/index.html` ; ne pas construire un site fictif pour lever le F0.

## Ce qui est bien (à ne pas casser)
1. Décision de non-construction identique et documentée sur les trois variantes (ETAT.md, RAPPORT.md, REVISION-1.md cohérents avec le dossier).
2. Aucun fichier orphelin ni donnée inventée dans `sites/` ou `dist/` : rien ne peut être publié par erreur.
3. REVISION-1 est honnête : elle ne prétend aucune correction et cite ses preuves.
