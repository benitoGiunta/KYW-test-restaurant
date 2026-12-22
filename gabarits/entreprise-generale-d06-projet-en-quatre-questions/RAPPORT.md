# RAPPORT d06

Concept : le devis commence par un bon de demande que le visiteur remplit en quatre réponses et qui s'écrit sous ses yeux.

## QA (phase 3)
- Audit : 0 FAIL (WARN : robots et sitemap au niveau du dépôt ; poids de la page Réalisations, photos ensuite recompressées de 3,3 à 2,0 Mo).
- Corrigé : LCP mobile Services (3604 à 2216 ms), focus du point d'avancement actif, survol du téléphone d'en-tête, coupure « Constructi on » sur la fiche à l'envoi, « Modifier » depuis l'envoi qui laissait la question hors écran, espacement du numéro de question.
- Vérifié à 1440 et 390 : parcours clavier des quatre questions, envoi, Modifier, sans JS, 0 erreur console, pas de débordement.
- Le contraste signalé sur la 404 vient de la 404 de la racine de `dist/`, pas du gabarit (0 violation sur la sienne).
- Non refait après corrections : shoot et audit complets.

## Placeholders
Étapes 1, 3 et 5 de la suite, titres et textes des réalisations, texte d'aide TVA (marqués « exemple »).

## Ce qui manque
Droits et légendes des photos, paires avant/après à confirmer, validation des règles permis et TVA et de la liste des communes, image `og.jpg` propre au gabarit (celle du socle reste).

## Leçons structurelles
- Une grille de fiche en quatre colonnes avec `overflow-wrap: anywhere` coupe les mots : placer l'action sous la valeur.
- Le premier visuel d'une page interne ne doit être ni `lazy` ni révélé au défilement (LCP mobile).
- Refermer un panneau qui a fait défiler la page doit aussi ramener la vue.
