# Révision legacy · Arcis Avocats · passe 1

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | `preferences` de Me Preumont = liste de l'annuaire ; `resume` sans le terme « préférentielles » (`src/data/site.ts`) ; écart noté `a_verifier` (`RAPPORT.md` § 5) | grep `dist/` : « préférentielles : droit des biens, droit social, droit de la construction. » ; aucune autre liste « préférentielles » pour elle |
| F2-1 | corrigé | pictogramme téléphone devant chaque nom du registre (`index.astro`, `page.css`) ; les liens restent des appels | 14 pictogrammes ; capture 390 et 1440 ; liens de 44 px de haut, aucun débordement à 320, 390, 1440 |
| F2-2 | corrigé | « Par téléphone ou par e-mail, directement auprès de l'avocate. Me Devies a aussi un lien WhatsApp. » (`index.astro`) ; liens WhatsApp du site actuel notés `a_verifier` | grep `dist/` : « ou par WhatsApp » absent |
| F2-3 | corrigé | fond blanc commun aux deux portraits, jeton `--color-photo` (`tokens.css`, `page.css`) | capture 390 et 1440 ; `background-color` identique sur les deux images |
| F3-1 à F3-4 | non traités | hors périmètre de la révision ciblée (F0 à F2) | |

Contrôle métier après build : aucune ligne ALERTE (les trois lignes § 9 sont les légitimes déjà jugées par la revue). Image OG inchangée : aucun texte du premier écran modifié.

Hors périmètre, pour la session mère : les autres variantes et `donnees.json > matieres_preferentielles` de Me Preumont sont probablement touchés par le même écart que F0-1 (non vérifié).

sloplint après correction : 0 FAIL, 3 REFLEX (gates 7b et 22 sur `--color-photo`, blanc pur voulu : il doit égaler le fond opaque du portrait de Me Preumont), 1 NOTE préexistante.
