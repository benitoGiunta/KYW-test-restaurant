# Revue portfolio · Oh la Vache ! · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un grill convivial crème et noir, où l'on attrape des tirages photo sur une table, avec des taches de vache sur les bords des héros et le vrai logo (tête de vache) dans l'en-tête.

Preuves : dist (17:28) postérieur à REVISION-2 (17:27) et à tout `src/`/`public/` (`find -newer` vide) ; QA-revue3 (17:33) postérieur au dist, réutilisé (planche accueil, `d-01-hero.png`, `m-06-scroll.png` ouvertes). Serveur propre port 4851 (PID 16940, arrêté). Mesures propres sur 6 pages (accueil, carte, histoire, terrasse, reservation, 404.html réel) x 1440 et 390 px : console, requêtes, débordement, axe-core complet après défilement, cibles < 24 px, h1, lang, noindex, mention, logo, JSON-LD. Bandeau lu sous 6 horloges (`page.clock.install`, fuseau Europe/Brussels). Texte du dist (entités décodées) confronté à `donnees.json` : 226 plats, noms et prix. 170 liens internes testés sur fichiers du dist.

## Vérification des corrections annoncées (REVISION-2)
| id | résultat | preuve |
|---|---|---|
| F1-1b bandeau faux le week-end | **confirmé** | statique « Ouvert 7j/7 dès 11:00 » sans heure de fin ; état calculé sous horloge : vendredi 20:00 « Ouvert jusqu’à 23:45 », mardi 12:00 « Ouvert jusqu’à 22:30 », dimanche 10:00 « Fermé, rouvre à 11:00 » : cohérent avec `donnees.json` (lun-jeu 22:30, ven-dim 23:45) |
| F2-1 axe contraste « Grill » | **confirmé** | `.avis__mot` rgb(196,96,74) opacité 1 sur #fffdf8 = 4,04:1 ; axe : 0 violation sur les 12 cas (6 pages x 2 largeurs), y compris la 404 (violation QA non reproduite) |
| F2-2 typographie FR | **confirmé en partie** | 0 apostrophe droite et 0 espace simple avant `! ? : ;` dans le texte et les attributs des 6 pages (U+00A0 : 6 à 21 par page) ; restes en F3-4 (guillemets de la carte, apostrophe du bandeau « fermé ») |

## Findings
Bilan : F0 = 0, F1 = 0, F2 = 0, F3 = 5. Build OK (6 pages). 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth = fenêtre sur 12 mesures), 0 cible < 24 px, 0 violation axe (31 « à vérifier » de contraste sur l'accueil, fonds en photo ou en aplat, non bloquants), 1 `h1` par page, `lang="fr"`, noindex, mention « Maquette KYW, certaines données sont illustratives » et pied KYW (1 logo, 1 `<footer>`) sur les 6 pages, JSON-LD `Restaurant` (adresse 581, 7 horaires) sur chaque page, 0 lien mort ni hors base, 0 fait faux (226 noms de plats trouvés, prix identiques ; les 4 plats « par personne » s'affichent « 25,90 € / pers. » etc.), 0 invention. Réservation par téléphone seulement, cohérente avec le dossier.

### F3
- **F3-1 · poids** : `entrecote-frites.webp` 472 Ko, `dessert-fondant.webp` 397 Ko, `terrasse-canapes.webp` 352 Ko (> 300 Ko), non traités (LCP mobile 1,1 à 1,2 s en QA : sans effet visible).
- **F3-2 · finitions** : logo d'en-tête de 48 x 38 px rogné à droite (« Oh la vache ! » tronqué dans le disque, `d-01-hero.png`) ; taches du hero coupées par le haut, celle de droite touche le verre ; « À table ! » du pied de page coupé par la bande de la mention à 390 px (`m-06-scroll.png`).
- **F3-3 · pictos génériques du gabarit** : parasol, frites, bouteille, fourchette, citron au hero ; seuls le verre et la vache parlent du lieu.
- **F3-4 · typographie résiduelle** : `src/motion/setup.ts:55` garde `aujourd'hui` (apostrophe droite, visible seulement après la fermeture) alors que REVISION-2 annonce 0 ; 6 guillemets de la carte (« Royal », « Brewrocks », « Jambes en l’air ») et 1 de l'histoire ont une espace simple après « et avant » : espaces insécables à poser. Le libellé « Fermé aujourd'hui, prochain service mardi à 11:00 » à 23:00 est approximatif (journée en cours).
- **F3-5 · QA** : WARN « sentence repeated 2x » (copie `aria-hidden` du bandeau) et « pas de robots.txt/sitemap » (présents dans `dist/oh-la-vache/portfolio/`) sont des faux positifs ; 404 : « la page d'accueil » 128 x 20 px vue par la QA sur la réponse brute du serveur, 0 cible < 24 px sur `404.html` réel.

## Ce qui est bien (à ne pas casser)
1. Contenu exact : carte complète (226 plats), téléphone, adresse 581, horaires lun-jeu / ven-dim, réservation par téléphone, aucune donnée inventée ; bandeau désormais juste tous les jours.
2. Robustesse : 0 console, 0 débordement, 0 violation axe, LCP/CLS excellents (CLS 0,003), navigation clavier sans piège, JSON-LD complet.
3. Identité : table à attraper, taches de vache, logo réel, titre « Oh la vache, à table ! » lisible à 1440 et 390 px.
