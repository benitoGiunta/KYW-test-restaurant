# Révision portfolio · SVS Avocats · passe 1 (revue REVUE-1.md)

Révision ciblée F0, F1, F2. Preuves : mesure Playwright (1440, 1280, 768, 390, 360, 320), captures ciblées, grep sur `dist/avocats-svs/portfolio/`. Build OK (14 pages). Pas de QA complète, pas d'axe relancé.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | `deontologie_url` = `https://avocats.be/deontologie` (`data/site.ts`) ; lien des honoraires intitulé « Site d’AVOCATS.BE » (`pages/honoraires.astro`) | curl 200 ; 15 liens vers `/deontologie` dans `dist/`, 1 vers la racine (honoraires) |
| F1-1 | corrigé | h1 visible sur la première affiche (`Affiche.astro`, `index.astro`, `signature.css`) ; surtitre réduit à l'adresse | h1 dès y=80 (1440), 114 (390), 105 (360) ; un seul h1 par page |
| F1-2 | corrigé | `--t-s` et `--t-xs` à 17 px, boutons 17 px, liens 44×44 (pied compris), barre mobile « Appeler 081 22 33 26 » + « Rendez-vous » (`Base.astro`, CSS) ; composant KYW intact | aucun texte < 17 px ni cible < 44 px mesurés de 360 à 1440 ; à 320×568 seuls les libellés du sommaire restent à 14,4 px (au-dessus du minimum de 14 px) ; débordement 0 |
| F2-1 | corrigé | plus de « Me », « 5000 », « € », « § », « RDV » : titre en grand ; « 32 » sur Contact ; « 01 » à « 07 » et « 404 » conservés | captures 1440 et 390 |
| F2-2 | corrigé | au téléphone, affiches intérieures à la hauteur du contenu ; affiches de l'accueil centrées ; adresse en surtitre ; chiffre masqué sur la première affiche sous 720 px de haut | captures 390 : suite de la page visible sans défiler |
| F2-3 | corrigé | une `description` par page (8 fichiers de `pages/`) | 14 descriptions distinctes sur 14 pages |
| F2-4 | corrigé | 2 à 3 phrases d'information générale par matière, sans chiffre (`data/site.ts`, champ `info`) ; « Autres matières » du même avocat (`matieres/[id].astro`) | rendu dans `dist/` |
| F2-5 | corrigé | matières de chaque avocat sous son nom (rien pour Me Willems) ; pastilles égales ; vitrine et `motion/vitrine.ts` supprimés (`Equipe.astro`) | captures 390 et 1440 |

F3 : hors périmètre de la passe.

## Grep déontologie
« spécialiste » (Me Versailles, sourcé annuaire) ; « 2032% » et « 205000% » (encodage d'URL). Rien d'autre.

## À vérifier à la passe suivante
- Les phrases d'information générale (F2-4) sont rédigées de connaissance générale du droit belge, sans source dans le dossier : à relire par le relecteur.
- « Namur-Dinant » (point non compté de la revue) : inchangé.
- Non commité (d'autres agents travaillent dans le même dépôt).
