# Cabinet d’avocats STUBLA · variante legacy · 2026-12-25

## 1. Approche conservée et site d’origine
| Poste | Origine | Legacy |
|---|---|---|
| Type | multipage | multipage, routes gardées (11 pages) |
| Hero | vidéo plein écran et logo | posture Poster gardée, photo du bureau, titre et actions visibles |
| Nav | haute | bandeau pétrole, menu Popover sous 72 rem |
| Matières | cartes à icônes | rangées cliquables avec ancres |
| Avocats | portraits | portraits, fiches sourcées |
| Animations | révélations au défilement (contenu masqué) | une moulure tracée une fois, rien de caché (62) |

## 2. Axes de l’audit
Vocabulaire « expert / spécialistes / garantie » et images de banque retirés ; contenu visible sans script ; index des expertises ancré ; honoraires lisibles depuis Contact ; système de tokens, typographie et contraste.

## 3. sloplint
- Avant : 1225 FAIL, 505 REFLEX, 101 WARN (`.hallmark/before.txt`). Après : 0 FAIL, 0 REFLEX, 0 WARN sur 10 routes rendues (la 404 répond 404 en dev : non lintée).
- Waivers : 49b, 71, 77 (raisons en tête de `page.css`).
- Kept : « nothing recorded » (le relevé « avant » porte sur les copies du site d’origine, non comparables) ; câblage vérifié à la main. Pas de `compare.html`.
- Dropped : vidéo, cartes à icônes, « Pourquoi nous choisir », « satisfaction clients », versions EN et NL, secretariat@, photo 05.
- Build : passe (11 pages).

## 4. Revues et QA phase 3
- Revue du hero et passe finale : auto-notation (`self`), aucun sous-agent disponible. Jury non lancé.
- QA : 8 pages non prises par le crawl capturées à 390 et 1440 : ni débordement, ni image cassée, ni erreur console, ni texte sous 17 px.
- Corrigé : « 5000 Namur » insécable dans l’en-tête de page ; « traite-t-il » n’est plus coupé (vie privée). Vérifiés par capture ciblée.
- Formulaire sans JavaScript : bouton désactivé, repli `noscript` présent.
- Liens : avocats.be, rtl.be, cheques-entreprises.be en 200 ; larcier.com (405) et LinkedIn (999) refusent le robot, à ouvrir à la main.

## 5. Faits manquants, placeholders et déontologie
- Placeholders : aucun.
- Absents, donc sections retirées ou réduites : horaires, taux horaire et montants, premier rendez-vous, documents à apporter, accès et PMR, date d’inscription au barreau, assureur RC, histoire, FAQ.
- Contrôle métier : « préférentielles » = annuaire (Me Stubla) ; « titre en question » = intertitres de la politique de vie privée du cabinet ; pied KYW surchargé à 17 px ; code de déontologie lié en 200 ; polices tierces 0.
- Grep § 9 : « expert agréé » (mots du cabinet, Me Stubla) ; « spécialisés », « experts », « expert-conseil » (tiers, conditions générales) ; « experts-comptables » (public d’un séminaire) ; « succès » (honoraire de résultat en complément) ; « garanties » (RGPD) ; « meilleurs délais » (contrat). Aucun à retirer.
- À vérifier par le cabinet : `data/avocats/stubla/donnees.json` > `a_verifier` ; statuette visible sur la photo du bureau.

## 6. Demande de matériel
Photo la plus utile : un portrait des deux avocats au bureau, horizontal, au moins 2400 px de large, pour le hero.

## 7. Restant
`pnpm index` non lancé (fichier partagé) : à faire par la session mère. Aucune leçon structurelle.
