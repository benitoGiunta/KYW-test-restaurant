# Revue legacy · Christine Paermentier & Aline Comps · passe 2

Verdict : **PUBLIABLE** (F0 0 · F1 0 · F2 0 · F3 6)

Idée du site : deux avocates, deux aplats (turquoise, prune) cousus par une esperluette, puis qui traite quoi et comment les joindre.

## Scores /10
- Design 8 : duo et esperluette intacts, la bande bureau ne mange plus l'écran (473 px à 1440×900, « Matières » visible à y 813).
- Usabilité 8 : adresse et téléphone au premier écran à 390×844 (adresse à y 449, cible 44 px) ; l'absence d'envoi est annoncée avant la saisie.
- Créativité 6 : un geste fort dans le héros, la suite reste conventionnelle.
- Contenu 8 : faits conformes au dossier, BCE attribués à leur société, renvoi aux règles complet.
- Technique 9 : 0 erreur console, 0 réponse ≥ 400, axe 0 (390, 768, 1440), aucun débordement de 320 à 1920, sloplint `src --url` 0 FAIL.

## Vérification des corrections de REVISION-1.md

| id | verdict | preuve (build du 24/12 à 03:29) |
|---|---|---|
| R1 adresse au premier écran | corrigé | lien vers la carte, 271×44 px ; y 449 (390×844), 434 (360×740), 449 (320×568), 609 (1440×900) |
| R2 règles professionnelles | corrigé | Ordre nommé, lien ouvert : HTTP 200, `application/pdf`, 122 pages, titre « Code de déontologie de l'avocat » |
| R3 titulaire des BCE | corrigé | pied à 390 et 1440 : nom de la société devant chaque numéro |
| R4 avis avant la saisie | corrigé | à 390, avis à y 2379, champ Nom à 2504 ; visible sans JS ; mise en garde inchangée ; envoi valide : « Rien n'a été envoyé », aucune requête de formulaire |
| R5 description | corrigé | « Identification des deux sociétés, coordonnées et protection des données. » dans `dist/` |
| R6 héros bureau | corrigé | « Matières » à y 813 (1440×900), 723 (1280×800), 889 (1920×1080) ; à 1440×700 il commence à 704, pied du héros entier visible |

Aucune régression trouvée : noms non coupés et non chevauchés par l'esperluette de 320 à 1920, menu mobile qui s'ouvre, se ferme et mène à Contact, lien d'évitement premier arrêt clavier.

## Contrôles passés
- Grep déontologie § 9 sur `dist/` : 0 occurrence. Aucun fait nouveau hors dossier.
- Accueil, mentions, 404 du site : `noindex`, mention KYW, un logo KYW, un `h1`, `lang="fr"`, titres et descriptions distincts.
- QA-revue2 : le contraste 4,36:1 et la cible de 20 px viennent de la 404 racine servie par `serve.mjs`, pas de `404.html` du site (axe 0). Aucune action. Les deux WARN (robots, sitemap) ne bloquent pas.

## Findings (F3 seulement, aucun ne bloque)

- **R7** `src/pages/index.astro`, rendez-vous : « l'avocate vous informe » (singulier, deux avocates). Attendu : « l'avocat informe le client » (§ 5).
- **R8** Matières à 1440 : « Christine Paermentier » répété 5 fois, loin de l'intitulé.
- **R9** Mentions, protection des données : « le responsable… est le cabinet » alors qu'il y a deux SRL. À faire préciser par le cabinet.
- **R10** `404.html` à 1440×900 : reste environ 9 px de blanc sous le pied KYW (capture maison `404-1440`).
- **R11** Champ e-mail : « a@b » reste accepté (validation native inchangée).
- **R12** `404.html` : `canonical` et `og:url` pointent vers `…/legacy/404/`, adresse qui n'existe pas dans `dist/`. Sans effet visible (`noindex`).

## À confirmer avec le cabinet (pas à afficher)
Présence d'Aline Comps à Malonne (siège à La Bruyère), barreau d'inscription, e-mail.

## Pour la suite de la chaîne
Au moment de la revue, les changements de la révision (`src/`, `dist/paermentier-avocate/legacy/`, ancien CSS supprimé et nouveau non suivi) ne sont pas commités : les commiter avant toute publication.

## Ce qui est bien (à ne pas casser)
1. Le héros duo : noms, années, couleurs du cabinet, esperluette bicolore, empilé au téléphone.
2. La sobriété des faits : rien d'ajouté, matières attribuées à la bonne avocate, « spécialisée » retiré.
3. La tenue technique : légère, lisible, formulaire accessible et honnête.
