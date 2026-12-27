# Revue raw-skills · Don Dino · passe 2

Verdict : A_CORRIGER (F0 : 0, F1 : 1, F2 : 1, F3 : 5)

Lecture en une ligne de l'idée du site : la carte lue comme sur papier, avec les traits vert et rouge de l'enseigne qui relient nom et prix.

Base : `QA-revue2.md` et ses trois planches (dist postérieur à `src/`), puis des sondes ciblées : 5 pages (vrai `404.html` compris) à 1440, 768, 390 et 360 px avec axe complet, débordement à 320 px, ancres à 8 largeurs, recherche, en-tête, netteté des images, CLS sous CPU ×4 et réseau ralenti.

Constats propres : build OK, 0 erreur console, 0 requête en échec, 0 lien ou ancre morts (242 liens internes), 0 violation axe (20 cas), 0 débordement, CLS 0, LCP à 390 px de 916 à 1016 ms, 115 plats et prix identiques à `donnees.json`, mention, logo KYW, noindex et JSON-LD présents. La violation axe « 404 » du QA vient de la réponse brute du serveur, pas du site.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 ancres | tenu | 15 liens × 8 largeurs (360 à 1440) et `#veau` en lien direct : titre visible, touchable, rubrique ouverte ; à 390, titre à 148 px, barre à 61-120 |
| F1-2 recherche | tenu | à 1440 et 390 : boeuf, bœuf, BŒUF 3 ; oeuf, œuf 15 ; « anti pasti a l'ital » avec les deux apostrophes 1 ; végétarienne 1 ; champ vidé = 115 |
| F1-3 titre accueil | tenu | « Quatre plats de la carte » |
| F1-4 pratique | tenu | bloc « Bon à savoir » conforme au dossier (terrasse, bar, parkings, PMR, paiements, groupes sur devis) |
| F2-1 pizzaïolo | tenu | visage et buste visibles à 360 et 390 (netteté : voir F2-1 ci-dessous) |
| F2-2 coquilles | tenu | 0 occurrence des cinq anciennes formes dans `dist/` |
| F2-3 fiche | tenu | « Dino et sa maison », deux phrases |
| F2-4 vins | tenu | « Vins français et italiens » |
| F2-5 légende | **non tenu au bureau** | voir F1-1 |
| F2-6 en-tête | tenu | 61 px visibles après défilement sous 700 px, 62 px de 700 à 899 ; rangée rendue au focus, Tab dans l'ordre |
| F2-7 contentinfo | tenu | axe : 0 violation |

## Scores /10

- Design : 7. Palette et traits tirés du logo ; une légende imprimée sur la photo et des images molles sur l'accueil (`legende-1440`).
- Usabilité : 8. Ancres, recherche et en-tête compact fonctionnent ; le menu ne revient qu'en haut de page sur téléphone.
- Créativité : 6. La ligne nom, filet, prix reste la seule signature.
- Contenu : 8. Carte exacte, informations pratiques ajoutées, aucune invention trouvée.
- Technique : 8. axe, CLS et liens propres ; `srcset` et `sizes` trop courts pour deux photos recadrées.

## Findings

### F1

**F1-1. La légende « En salle » est écrite en encre sombre sur la photo, illisible dès 900 px (défaut créé par la révision).**
- Où : `src/styles/site.css:151` (`.esprit__service { margin-bottom: -2rem }`), `src/pages/maison.astro:47-50`.
- Preuve : `/maison/` à 900, 1024, 1280, 1440 et 1920 px : haut de la légende 24 px au-dessus du bas de l'image (478 contre 502), couleur `rgb(26,23,20)` sur un fond sombre. La capture à 1440 ne laisse deviner que des traces de « En salle » dans le coin de la photo. Sous 900 px, la légende est correcte. axe ne le signale pas.
- Conséquence : texte illisible, et la correction F2-5 (neutraliser la photo d'un inconnu sous « le patron en salle ») n'agit pas au bureau.
- Attendu : porter le décalage sur la figure (`.esprit__legende { margin-bottom: -2rem }`) et remettre `.esprit__service { margin-bottom: 0 }` ; vérifier haut de légende ≥ bas d'image à 900 et 1440.

### F2

**F2-1. Deux photos sont agrandies et molles (antérieur à la révision, non vu en passe 1).**
- Où : `src/pages/index.astro:38` (spaghetti), `src/pages/maison.astro:18` (pizzaïolo).
- Preuve : spaghetti, fichier servi 640 × 384 pour un cadre de 544 × 680 à 1440 px (agrandi 1,8 fois), 2,3 fois à 390 px en écran 2x. Pizzaïolo à 390 px en 2x : 960 px servis pour 1 633 utiles (1,7 fois). Les sources font 2 000 px.
- Cause : `object-fit: cover` dans un cadre plus haut que la photo, alors que `sizes` ne compte que la largeur du cadre ; `max={1200}` limite en plus le spaghetti à 960.
- Attendu : spaghetti `max={2000}` et `sizes="(min-width: 900px) 80vw, 170vw"` ; pizzaïolo `sizes="(max-width: 699px) 210vw, 100vw"`.

### F3

- **F3-1. Menu du téléphone absent en remontant.** À 390 px sur la carte, après 2 500 px puis retour à 2 000 px, la rangée des pages reste masquée (`Base.astro`, seuil `scrollY>120`). Attendu : la rendre au défilement vers le haut.
- **F3-2. Plan des infos peu lisible sur téléphone.** « Chaussée de Marche » rendu à 8,5 px à 360 et 9,3 px à 390, repères à 9,6 et 10,5 px ; le trait vert reste sans légende. Attendu : 12 px au moins sous 700 px.
- **F3-3. Moignon de trait vert au bord bas de l'en-tête compact.** Le trait du cartouche, centré sur l'en-tête de 112 px, se retrouve collé à la découpe (`entete-390`). Attendu : le masquer ou le remonter sous `html.defile`.
- **F3-4. Filet réduit à un tiret** sur « Mayonnaise - Ketchup - Moutarde » quand le nom passe à deux lignes (360 et 390 px).
- **F3-5. Restes de la passe 1, hors consigne de révision** : liens du pied à 18 px de haut ; apostrophes droites (« n'est », « d'homme ») ; « Les pizzas sont dépliées, ouvrez les autres rubriques » ; redites sur `/maison/`, où « En cuisine : les spécialités italiennes... » double désormais la liste « Spécialités italiennes et cuisine française ».

## Ce qui est bien

1. Ancres et recherche de la carte : justes à toutes les largeurs testées, à ne pas toucher.
2. L'en-tête compact par découpe : aucun saut de mise en page (CLS 0) et rangée rendue au clavier.
3. Carte complète et exacte, faits pratiques tous appuyés sur le dossier.

## Hypothèses

- Les pages maison et infos, non capturées par le QA, ont été jugées sur les captures de la sonde.
- La légende illisible est classée F1 : texte invisible sur tout écran de bureau et correction annoncée sans effet.
