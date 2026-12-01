# QA revue 1 : pizzeria-roma, variante portfolio

Rôle : captures · Phase : test · Build : `sites/pizzeria-roma-portfolio` → `dist/pizzeria-roma/portfolio/` (exit 0, 6 pages Astro)
Serveur de test : `dist/` sur http://127.0.0.1:4501/pizzeria-roma/portfolio/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | /home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue1/home/ (40 fichiers) | /home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue1/home/planche.png |
| Carte (`carte/`, nommée `pizzeria-roma-item`) | /home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue1/pizzeria-roma-item/ (38 fichiers) | /home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue1/pizzeria-roma-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue1/404/ (28 fichiers) | /home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue1/404/planche.png |

Notes sur la capture :
- `shoot.mjs --crawl --nav` n'a produit que 3 dossiers (accueil, carte, 404). Histoire, livraison et réservation ne sont pas capturées, alors que l'audit les crawle.
- `planche.py` n'accepte pas `--colonnes` ni `--largeur` : les 3 planches sont sorties en option par défaut (1920 px de large, 19 images, 5280 px de haut). Les deux options ont été lues comme des fichiers source (« ignoré 4 », « ignoré 480 »).
- Le premier passage de capture a échoué (serveur pas encore démarré, ERR_CONNECTION_REFUSED) ; le dossier a été refait après démarrage du serveur.

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious) : color-contrast, `.display` #f0cebd sur #fffdf8 = 1,44:1 (exigé 3:1) ; 21 contrastNeedsReview | 0 ; 12 contrastNeedsReview | 1 (serious) : color-contrast x2, `.kyw-footer__note` et `span` #6b787d sur #fbfaf8 = 4,36:1 (exigé 4,5:1) |
| CLS mobile | 0,006 | 0 | 0 |
| LCP mobile | 2112 ms | 1080 ms (élément `p.lead`) | 208 ms |
| CLS desktop | 0,019 | 0,007 | 0 |
| LCP desktop | 112 ms (`p.hero__slogan`) | 76 ms (`p.lead`) | 32 ms |
| Débordement horizontal (mobile / desktop) | non / non | non / non | non / non |
| Éléments cachés (mobile) | 0 | 0 | 0 |
| Cibles tactiles trop petites (mobile / desktop) | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier arrêt | non (flag `skipLinkFirst` = false ; le premier arrêt est « Aller au contenu ») | non (même remarque) | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol « couleur seule » | 0 | 1 | 0 |
| Mouvement réduit / texte caché réduit | `movingReduced` false, `hiddenTextReduced` 0 | idem | idem |

Les lignes `desktop` et `mobile` de chaque rapport couvrent aussi `offenders` (0 pour les trois pages, mobile et desktop).

## Audit (`audit.mjs`, 5 pages crawlées)

- Résultat : **0 FAIL, 12 WARN**.
- Pages crawlées : accueil, carte, histoire, livraison, réservation.
- Poids de la page la plus lourde (accueil) : ~627 Ko ; HTML 7, JS 74 (gz), CSS 7 (gz), polices 69, images 469.
- WARN répétés sur les 5 pages (2 par page, sauf réservation et carte à 10 et 5 occurrences) :
  - « Horaires du jour Ouvert du lundi au samedi Rue Général Michel 23, 5000 » répété 2 fois par page ;
  - « 11:30 à 14:00, 18:00 à 22:00 » répété de 5 à 10 fois par page.
- WARN au niveau du site : pas de `robots.txt`, pas de `sitemap` (le build a pourtant écrit `sitemap-index.xml`).

## Fichiers et état

- Aucun fichier source modifié, aucun commit, aucune publication.
- Serveur 4501 arrêté.
- Journaux : /home/user/KYW-test-restaurant/.logs/pizzeria-roma-portfolio-revue1-*.log.
