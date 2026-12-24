# Revue legacy · Julie André et Blaise Ghesquiere · passe 1

Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 7 F3)

Idée lue sur les captures, avant DESIGN.md : un mur de pierre et sa porte ouverte sur l'eau, le nom des deux avocats posé sur une plaque, puis un document calme (cabinet, matières, deux fiches, aide, rendez-vous).

## Scores /10
- Design : 7. Ouverture forte et lisible (`d-01-hero`, `m-01-hero`), puis sections très calmes et répétitives (`d-03-scroll`).
- Usabilité : 8. Appel et adresse au premier écran à 320, 360, 390, 1024x700, 1280x720 et 1366x768 ; aucun focus masqué (Tab, Maj+Tab à 390, 768, 1024). Gouttière perdue à 320.
- Créativité : 6. La porte et la plaque sont propres au cabinet ; le reste est une page unique classique.
- Contenu : 8. Faits tous rattachés au dossier et à l'annuaire ; peu de matière, la source n'en donne pas plus.
- Technique : 9. 0 erreur console, 0 requête en échec, axe 0, CLS au plus 0,022, LCP mobile 2,1 s, 0 lien interne mort.

## Déontologie et contrôles croisés
- Contrôle métier : aucune ligne ALERTE, rien à juger. Liens `avocats.be/deontologie` et `aide-juridique` en 200, 0 police tierce.
- Grep § 9 : seules des valeurs CSS en % et des `%20` d'URL, aucune occurrence dans le texte.
- Couples avocat / matière : 8 matières comparées par script à `donnees.json`, 0 écart. Annuaire relu en ligne : barreau de Namur-Dinant, aide juridique, matières préférentielles et « médiateur agréé en matière familiale » concordent.
- Tarifs : aucun montant sur le site, aucun publié par le cabinet.
- Mentions contre § 7 : dénomination, forme, deux avocats et barreau, deux BCE, adresse, trois `tel:`, `mailto:`, Ordres, lien du code, vie privée : présents. Aucun formulaire, aucun stockage navigateur.
- Mention maquette, logo KYW et `noindex` sur les 3 pages. Aucune note de travail visible (méta et `alt` relus, `og.jpg` à jour).

## Findings

| Id | Gravité | Où | Preuve | Correction attendue |
|---|---|---|---|---|
| R1 | F2 | `src/styles/page.css`, règle `max-width: 23rem` | À 320 px, le bouton « Appeler » finit à x = 319 sur 320 (marge gauche 12 px, marge droite 1 px) et « André et Ghesquiere » est à 4 px de « Menu » : le contenu de l'en-tête dépasse de 11 px sa marge intérieure, sans défilement horizontal. | Sous 21rem, réduire le corps de `.marque` ou les marges des deux boutons (cibles 44 px et corps 17 px gardés), pour 12 px de chaque côté. |
| R2 | F3 | `src/layouts/Base.astro`, script « aujourd'hui » | Le marqueur suit le seul jour de semaine : le 25/12 (vendredi), le site affichera « Du lundi au vendredi (aujourd'hui) 9 h à 12 h 30 ». La source ne dit rien des jours fériés. | Retirer le marqueur, ou ne pas le poser les jours fériés légaux belges. |
| R3 | F3 | `dist/.../404.html` | sloplint `--render` : REFLEX 79, 212 px de vide entre le dernier bouton et le pied à 1440 (ETAT.md annonce 0 REFLEX, mesuré sur `/` et les mentions). | Réduire le vide ou centrer le bloc dans la hauteur. |
| R4 | F3 | `src/styles/page.css`, `.affiche` | À 844x390, la section fait 576 px : « Appeler le 081 313 913 » (y 406) et l'adresse (y 470) sont sous le premier écran ; seul le numéro de l'en-tête est visible. | `min-height: min(36rem, 100svh)` ou plaque resserrée en écran bas. |
| R5 | F3 | `src/styles/page.css`, `.affiche__photo img` | À 1024x700, la plaque recouvre le montant gauche et une partie de la baie, alors que l'idée est « le nom posé sur le mur ». | Ajuster `object-position` ou la largeur de la plaque entre 60 et 75rem. |
| R6 | F3 | `src/styles/page.css`, `.contact h3` | À 390, « Heures d'ouverture » (titre étroit) paraît plus petit que sa ligne « Du lundi au vendredi ». | Monter le titre d'un cran. |
| R7 | F3 | `src/components/Pied.astro` | Le pied redit adresse, téléphone et courriel juste après la section rendez-vous, et aligne deux numéros d'entreprise sans dire à qui ils sont. | Alléger le pied, ou nommer chaque numéro. |
| R8 | F3 | `dist/.../photos/porte-1920.webp` | 408 Ko (seuil 300 Ko), servi à 1440 et au-delà avec `sizes="100vw"`. LCP local bon. | Recompresser à qualité un peu plus basse. |

Non compté : les textes du composant commun `packages/kyw-footer` sont à 12 px (hors du site, à traiter dans le paquet).

À confirmer avec le cabinet (déjà dans `donnees.json`, rien à afficher) : adresse 343 boîte 4 contre 317 sur le site actuel, agrément civil et commercial, GSM de Me Ghesquiere.

## Ce qui est bien (à ne pas casser)
1. Ouverture mobile : porte entière, nom, deux actions et adresse dans le premier écran, portrait juste après.
2. Rattachements exacts et prudents (médiation familiale seule, mandats non datés écartés, lieu de la photo non nommé).
3. Menu natif `popover` qui se ferme au clic, ancres qui s'arrêtent sous l'en-tête, aucun mouvement de repos.
