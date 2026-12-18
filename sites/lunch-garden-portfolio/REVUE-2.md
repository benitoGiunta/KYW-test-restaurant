# Revue portfolio · Lunch Garden (Jambes) · passe 2
Verdict : PUBLIABLE
(0 F0, 0 F1, 0 F2, 6 F3. Les 8 corrections annoncées par REVISION-1 sont vérifiées, aucune régression trouvée. Build : `dist/lunch-garden/portfolio/` (12:36) postérieur à `src/` (`find -newer` vide) et QA-revue2 (12:43) postérieur au dist : réutilisés.)

Lecture en une ligne de l'idée du site (avant relecture de DESIGN.md, non lu) : une brasserie familiale en « table dressée » : crème, vert sapin et corail, pictos au trait, photos en tirages à cadre blanc posés de travers, pilule de navigation fixe en bas sur mobile.

Scores /10
- Design 8 : palette et typographie tenues sur 7 pages ; hero lisible à 1440 et 390 (planches QA et planches maison des 4 pages non couvertes par le QA).
- Usabilité 8 : horaires, adresse, téléphone, itinéraire à un clic ; la pilule mobile tient maintenant ses 5 liens (Accueil 37-97 … Groupes 285-353 sur 390 px, scrollWidth = clientWidth = 324).
- Créativité 8 : tirages, pictos, transition corail ; idée inchangée et cohérente avec le sujet.
- Contenu 8 : 0 fait faux ; prix et conditions conformes à `donnees.json` ; statut d'ouverture désormais exact les jours de fête ; reste de l'à-peu-près en finition (F3).
- Technique 9 : axe complet 0 violation sur 7 pages x 1440/390 (la `region` de la passe 1 a disparu), 0 console, 0 requête en échec, 0 débordement, LCP mobile 1 480 / 1 436 ms.

## Vérification des corrections de REVISION-1

| id | verdict | preuve (mesurée ici) |
|---|---|---|
| F1-1 jours de fête | confirmé corrigé | `page.clock` (fuseau New York pour prouver l'usage de Bruxelles) : 25/12 12:00 « Fermé en ce moment, prochain service samedi à 08:30 » ; 24/12 11:00 « Ouvert, arrivée jusqu'à 15:30 » ; 24/12 16:00 « Fermé… samedi à 08:30 » (25 fermé, juste) ; 31/12 15:00 « Ouvert jusqu'à 15:30 » ; 31/12 16:00 « Fermé… vendredi à 11:00 » ; 01/01 10:00 « Fermé, ouverture à 11:00 » ; 01/01 12:00 « Ouvert jusqu'à 20:00 » ; 23/12 12:00 « Ouvert jusqu'à 21:30 » ; 23/12 22:00 « prochain service jeudi à 08:30 » ; 27/12 17:00 « Ouvert jusqu'à 21:30 ». 11 cas, 0 écart avec `horaires_feestdagen`. |
| F2-1 « jours fériés compris » | confirmé | extraction du texte des 7 pages du `dist` : 0 occurrence ; bandeau « Ouvert tous les jours, de 8h30 à 21h30 ». |
| F2-2 phrase d'histoire et dates | confirmé | 0 « Depuis, le principe » ; « (source : Wikipédia, à confirmer) » présent sur /histoire/. « Une quarantaine de restaurants » est couvert par dossier.md l. 60 (« environ 42 », site). |
| F2-3 étoiles des avis d'exemple | confirmé | 0 `carte-avis__etoiles` sur toutes les pages ; étiquette « Exemple d'avis » conservée (planche d-05). |
| F2-4 gloses néerlandais | confirmé | « Dinsdag Deal (le deal du mardi) », « Voordeelmenu (formule menu) », « Kids Avonden (soirées kids) » présents (carte, kids). |
| F2-5 nav mobile | confirmé (partiel annoncé) | 390, 360, 412 px : 5 liens dans la pilule, aucun hors fenêtre, hauteur de lien 31 px ; « Venir » absente de la pilule mais bouton « VENIR » toujours dans l'en-tête (m-01 à m-06) : accepté. |
| F2-6 `region` axe | confirmé | `role="status"` mesuré sur les 14 cas ; axe complet 0 violation partout. |
| F2-7 LCP mobile | confirmé | CDP CPU x4 + 4G, 2 passes en série : LCP 1 480 / 1 436 ms (IMG), CLS 0,0049 / 0,0049 ; `srcset` 800w (41 928 o) et 1600w (101 030 o) présents dans `dist`. |

## Mesures de la passe (script maison, `scripts/q.sh lg-p2-mesure`, 7 pages x 1440 et 390, défilement par 300 px)
- Console 0, requêtes en échec ou statut >= 400 : 0 ; `scrollWidth` = fenêtre partout ; 1 `h1`, `lang="fr"`, `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives », un seul `.kyw-footer__logo`, un seul `<footer>`, 1 JSON-LD `Restaurant` (adresse, géo, horaires), title et description sur chaque page, 0 `img` sans `alt`.
- Liens : 6 chemins internes distincts, tous en 200 ; externes = URL du dossier (Facebook, Instagram, LinkedIn, YouTube, `lunchgarden.be/nl/groepen`, `tel:+32490475925`, `mailto:info@lunchgarden.be`, OpenStreetMap, kyngroup.be).
- Pages non couvertes par le QA (histoire, kids, groupes, venir) vues sur planches maison (3 positions de défilement x 1440 et 390) : composition propre, pas de chevauchement, pas de zone vide anormale, pied KYW visible. Textes de ces 4 pages confrontés au dossier : remise 10 % et facturation (dossier l. 58), 6,99 / 3,50 € (conditions mercredi et dimanche dès 17h), équipements, jours de fête : 0 écart.
- Faux positifs du QA-revue2 à ne pas corriger : « 404 : color-contrast, cible 128x20 » (réponse brute de `serve.mjs` ; la vraie `404.html` a 0 violation, h1, lang, noindex), « pas de robots.txt / sitemap » (présents dans `dist`), « sentence repeated 2x » (bandeau dupliqué pour la boucle), `skipLinkFirst: false`, survol « couleur seule » sur liens de texte.

## Findings (tous F3, non bloquants)
- F3-1 Légendes de tirages affirmées sans réserve : « Scampi diabolique », « Vol-au-vent », « Moules frites » (`photos/index.json` : légende « à confirmer » ou sujet « plat, moules » seulement) · `src/data/site.ts` ~l. 219-225. Légende neutre ou « illustratif ».
- F3-2 Apostrophes encore mélangées dans le texte rendu (accueil 9 droites / 8 courbes, histoire 5 / 3, carte 1 / 8, 404 : 3 droites) : unifier en U+2019.
- F3-3 « accès pmr » en minuscules sur /venir/ (`dist/.../venir/index.html`, bloc « Sur place ») : « accès PMR ».
- F3-4 `info@lunchgarden.be` présenté comme « E-mail » du restaurant de Jambes alors que dossier.md l. 30 le donne comme contact général de la chaîne : ajouter « (contact général de la chaîne) ».
- F3-5 « Kids Menu » (6,99 €) encore présent 3 fois sur /carte/ et 2 fois sur l'accueil, plus /kids/ : renvoyer vers /kids/ ou fusionner.
- F3-6 Premier écran desktop sans photo (pictos seuls) ; icônes de la grille de valeurs de /histoire/ (parasol pour « Évolution », bouteille pour « Qualité ») sans rapport avec le mot.

## Ce qui est bien (à ne pas casser)
1. Données dures exactes et jours de fête désormais cohérents entre bandeau, accueil et /venir/ (11 horloges testées, 0 écart).
2. Technique propre : axe 0 sur 14 cas, LCP mobile 1,4 s sous CPU x4 + 4G, CLS < 0,005, mobile sans débordement ni nav coupée à 360, 390 et 412 px.
3. Direction artistique cohérente (tirages inclinés, pictos au trait, transition corail), vouvoiement, aucun tiret cadratin, pied de page KYW unique avec la mention.

## Limites de cette passe
Planches lues : home, carte, 404 (QA-revue2) + 4 planches maison (histoire/kids, groupes/venir, desktop et mobile). Les 3 pages secondaires hors QA ont été revues en fenêtre, pas en pleine page. DESIGN.md non lu. Scripts : `.logs/lg-p2-mesure.log`, `lg-p2-cible.log`, `lg-p2-shots.log` (serveur propre sur le port 4791, arrêté par `kill` du PID noté).
