# Revue awwwards · Foodzilla (Zaventem) · passe 2
Verdict : BLOQUANT
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : sans objet, aucun site n'existe (ni `src/`, ni `DESIGN.md`, ni `dist/foodzilla-zaventem/awwwards/`).

## Vérification de REVISION-1.md (18/12/2026)
| id | correction annoncée | vérifié | résultat |
|---|---|---|---|
| F0-1 Site absent / build impossible | « impossible », aucun changement | `ls sites/foodzilla-zaventem-awwwards/` = ETAT.md, RAPPORT.md, REVISION-1.md, REVUE-1.md ; `ls dist/foodzilla-zaventem` : introuvable ; aucune capture ni `.shots*` | non corrigé, l'impossibilité est confirmée |
| F0-2 Aucune donnée client exploitable | « impossible », aucun changement | `donnees.json` l.61 `activite_restauration: false`, l.62 `statut_bce` faillite depuis le 20/05/2025, `manques` : « Aucun restaurant Foodzilla identifiable : site non développable » ; `data/restaurants.json` (champ preuve) : « si aucune n'est identifiable, ne pas inventer … le site n'est pas développé » | non corrigé, l'impossibilité est confirmée |

La justification de la révision est exacte : la seule « correction » possible serait de construire un site, ce qui obligerait à inventer carte, contact, photos et histoire (T-invente). Le réviseur a eu raison de ne rien produire. Aucune régression : rien n'a été modifié dans `agents/`, `gabarits/` ni `dist/`.

## Constat de départ
- `QA-revue2.md` annoncé par la consigne est absent (aucune planche, aucun `summary.json`) : rien à lire ni à photographier, l'agent « captures » n'ayant rien eu à capturer.
- Build (§ A du prompt) non lancé : pas de source, il échouerait sans rien apprendre. Aucun serveur lancé, donc pas de PID à arrêter.
- Contrôles B (texte) et C (fonctionnel) non exécutables.

## Scores /10
Non attribués : rien à noter (design, usabilité, créativité, contenu, technique). Inventer un score serait une fausse mesure.

## Findings
- **F0-1 · Site absent / build impossible** (reste ouvert) · preuve : listing du dossier et `dist/foodzilla-zaventem` introuvable · correction attendue : aucune au niveau du site ; une recherche client doit d'abord établir un vrai restaurant (nom, carte, contact, photos), sinon clore la variante.
- **F0-2 · Aucune donnée client exploitable** (reste ouvert) · preuve : `donnees.json` l.61-66 · correction attendue : ne pas développer.
- **Orchestration (hors site, déjà signalé en passe 1)** : une deuxième passe de revue et une révision ont encore été lancées sur une variante marquée « site NON construit » dans ETAT.md. Le workflow devrait stopper construction, captures, revue, révision et publication dès ce marqueur.

Totaux : F0 = 2, F1 = 0, F2 = 0, F3 = 0.

## Ce qui est bien
- La décision de ne pas construire respecte le champ preuve de `data/restaurants.json` et la règle de non-invention : aucune donnée fictive n'existe nulle part.
- REVISION-1.md est honnête et sourcée (lignes de `donnees.json`), sans correction cosmétique de façade.
- Aucun commit sur `agents/`, aucune publication, `dist/` inchangé.

## Hypothèses
- Le porteur n'a pas fourni de nouvelles données depuis la passe 1 (aucun fichier de `data/restaurants/foodzilla-zaventem/` plus récent que la revue 1 n'a été cherché au-delà de `donnees.json`).
- Aucune publication à faire (dist inchangé).
