# Révision awwwards · STUBLA · passe 1

Build réussi, contrôle métier relancé : une seule ALERTE (« préférentiel » sur la fiche Stubla), jugée justifiée (terme de l'annuaire, confirmé par la revue). Mesures : accueil, Matières, Cabinet, Mentions et 404 à 390, 768, 1440 et 1920 px, sans débordement (`.logs/stubla-awwwards-rev-check.log`, captures `.shots-stubla-awwwards-rev/`).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | TVA : `avocats: []` (site.ts) | panneau TVA sans liste ; « impôts indirects » 0 en minuscule, 1 occurrence « Impôts indirects » (fiche Stubla) |
| F0-2 | corrigé | Planification : `avocats: []` (site.ts) | panneau sans liste ; « Droit patrimonial de la famille » seulement sur la fiche |
| F1-1 | corrigé | « Notre mission : offrir… » (site.ts) | Cabinet et Matières |
| F2-1 | corrigé | « Choisissez la matière… » (index.astro), « Page introuvable » (404.astro) | grep dist : anciennes phrases 0 |
| F2-2 | corrigé | chapô « Les avocats » retiré (index.astro) | capture accueil |
| F2-3 | corrigé | minuscule après la virgule dans les tuiles (index.astro) | capture accueil |
| F2-4 | corrigé | matières en `h3`, rubriques des fiches en `h4`, sélecteurs adaptés (matieres.astro, cabinet.astro, site.css) | ordre des titres relevé par script |
| F2-5 | corrigé | panneau « Responsabilité civile professionnelle en matière fiscale », Me Stubla seul, sans texte ajouté (site.ts) ; le nom sous une tuile sans situation vient de la donnée et non plus de « Me Urbain » en dur (index.astro) ; lambris en flex, 3 par rangée dès 70rem (site.css) | captures accueil et Matières |
| F2-6 | corrigé | liste complète des durées de conservation, § 4 de la politique (mentions.astro) | relecture contre `textes/vie-privee.txt` |

F3-1 à F3-7 : hors du périmètre de cette révision (F0 à F2), non traités. F3-2 (condition « s'il en fait l'avance ») et F3-4 (« Ce site ne transmet rien par lui-même ») sont courts et à reprendre à la correction.

Le texte du premier écran de l'accueil n'a pas changé : image OG conservée. La création d'entreprises reste portée par la seule ligne de Me Urbain (la revue ne demandait que le panneau RC).

Verdict du réviseur : publiable (F0, F1 et F2 levés), sous réserve de la revue suivante.
