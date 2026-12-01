# Revue awwwards · Yummy Ramen · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un distributeur de tickets de ramen noir et jaune d'or (touches A à E, tickets à bord denté, chiffres de la carte en très grand) ; inchangée depuis la passe 1, la révision n'a touché ni le design ni le mouvement.

Fraîcheur des preuves : `dist/yummy-ramen/awwwards/index.html` (04:28) postérieur à tout `src/` et `public/` (`find -newer` vide) ; QA-revue2 faite sur ce build (3 pages, sa « 404 » est la réponse brute de `serve.mjs`, faux `color-contrast`). Mesures propres sur mon serveur (port 4793, PID 2761, arrêté) : 5 pages dont le vrai `404.html` x 1440 et 390 px, axe-core complet de `node_modules` après défilement par 450 px, console, requêtes, débordement, cibles < 24 px, captures ciblées (404, maison, réservation), LCP/CLS accueil mobile sous CPU x4 + 4G lente en 2 passes.

Scores /10
- Design 8 : inchangé ; les liens passés en `inline-block` ne modifient pas la composition (captures `yr2c-1440-a-propos_`, `yr2c-390-reservation_`, `yr2c-1440-404_html` : boutons 116 x 48, ticket 404 intact, pas d'étirement).
- Usabilité 8 : 0 cible < 24 px sur les 10 cas (min 27 px de haut), tel: et menu inchangés.
- Créativité 8 : signature et 404 « ticket non imprimé » intactes.
- Contenu 8 : l'invention F1-1 est retirée (a-propos : « Il occupe le 26 de la Rue de Bruxelles. », « Tout tourne autour du bol »), « heures de pointe » retiré (réservation : « conseillée (à confirmer par le restaurant) »).
- Technique 9 : 0 violation axe sur 10 cas (5 pages x 2 largeurs, axe complet), 0 erreur console, 0 requête en échec, 0 débordement, 1 `h1`, `lang="fr"`, LCP 2064 / 2036 ms, CLS 0 / 0.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constat | verdict |
|---|---|---|---|
| F1-1 | « à deux pas du centre » et « Au comptoir comme à table » retirés | grep `dist/*.html` : 0 occurrence ; texte rendu de `a-propos/` conforme | confirmé |
| F2-1 | `<footer class="pied">` devient `<section aria-label="Contact">` | 1 seul `<footer>` par page (5/5), `aria-label="Contact"` présent, axe : plus de `landmark-no-duplicate-contentinfo` (0 violation, 10 cas) | confirmé |
| F2-2 | 0 lien < 24 px | mesuré sur 4 pages + 404 à 1440 et 390 : plus petit 27 x 67 (pied), « Ouvrir le plan » 143 x 32, « Page Facebook » 133 x 32 ; aucun effet de bord visuel | confirmé |
| F2-3 | « heures de pointe » remplacé | dist : « La réservation est conseillée (à confirmer par le restaurant). » | confirmé |
La réserve de la révision (« 404 non mesurée ») est levée : 404 réelle 1440 et 390, 0 axe, boutons non étirés, 0 débordement.

## Findings restants (aucun bloquant)
### F0 : 0 · F1 : 0
### F3 (finition, non traités par la révision, non bloquants)
- **F3-1 · `src/pages/carte.astro:22`** : le numéro « 081 43 50 06 » du texte courant garde des espaces simples (dist : `0 8 1 ' ' 4 3 ...`), il se coupe en fin de ligne à 390 px. Correction : espaces insécables.
- **F3-2 · `src/layouts/Base.astro:29`** : JSON-LD `acceptsReservations:false` sur les 5 pages alors que « Réserver » annonce la réservation par téléphone ; passer à `true` ou retirer.
- **F3-3 · `a-propos/`** : trois statistiques égales qui répètent l'afficheur défilant (motif « trois cartes égales »).
- **F3-4 · `a-propos/`** : encart « À renseigner. » adressé au client, visible dans une page de visiteur (balisé `data-placeholder`, honnête).
- **F3-5** : vides d'environ 250 px entre sections de l'accueil au bureau (`d-03-scroll`, QA-revue2).
- **F3-6** : LCP mobile 2,04 à 2,14 s (`p.hero__chapeau`), marge faible sous 2,5 s ; ne pas ajouter de délai d'intro.

## Ce qui est bien (à ne pas casser)
1. Signature « kenbaiki » : lampes, touche enfoncée, ticket qui sort, transition papier puis rouge, 404 en ticket.
2. Exactitude : 89 plats conformes (passe 1), adresse de Namur, avis sourcé, désaccord d'horaires exposé ; 0 invention non marquée restante.
3. Mobile et technique : menu plein écran, 0 débordement, 0 axe, 0 erreur, CLS 0.

## Bilan chiffré
Build OK (dist frais) · console 0 · requêtes en échec 0 · axe 0 (10 cas) · débordement 0 · cibles < 24 px 0 · mention + logo KYW unique + noindex 5/5 · faits faux 0 · inventions non marquées 0 · F0 0, F1 0, F2 0, F3 6.
