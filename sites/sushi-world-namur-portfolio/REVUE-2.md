# Revue portfolio · Sushi World Namur · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 5 F3). Les 4 corrections de REVISION-1 sont confirmées ; deux défauts mineurs restent ou apparaissent.

Lecture en une ligne : un flyer de snack pop sur fond fuchsia, sections en affiches de couleur, étiquettes noires serif/mono, carte de 286 plats avec recherche (inchangé depuis la passe 1).

Preuves : `QA-revue2.md` et ses 2 planches (accueil, carte), captures postérieures au `dist/` (21:02 contre 20:55), `src/` plus ancien que `dist/` ; script maison (axe-core complet, console, requêtes, débordement, balises) sur 6 pages x 1440/390 px ; mesure de la pastille de section au défilement à 390, 360 et 1440 px ; greps sur `dist/`. Serveur local (port 4763) arrêté.

## Vérification des corrections annoncées
| id | verdict | preuve |
|---|---|---|
| F1-1 allergènes | confirmé | plus de « pour chaque plat » ni « Allergènes indiqués » dans `dist/` ; méta `/carte/` « Allergènes : voir la carte de l'enseigne ou demander au restaurant » ; ligne visible sur la carte avec lien `https://www.sushiworld.be` (planche carte `m-01-hero`). Le dossier confirme que certaines descriptions portent des allergènes (3 plats sur 286 le montrent) : la formulation est honnête. |
| F2-1 pastille tronquée | confirmé à 390 et 1440 px, incomplet à 360 px | 390 px : 14 pastilles échantillonnées, 0 tronquée (Plateaux 64/64, Livraison 70/70, Sushi Rolls 76/76). 1440 px : 0. **360 px : 7 pastilles sur 10 tronquées** (voir F2-1 ci-dessous). |
| F2-2 « 1 pièces » | confirmé | 0 « 1 pièces » isolé, 0 « pce » dans `/carte/` ; planche carte mobile : « (1 pièce) ». |
| F2-3 alt façade | confirmé | `alt="Terrasse et auvent rose Sushi World"` sur `/livraison/` et `/maison/`. |

Mesures sans régression (6 pages x 2 largeurs, `404.html` réel compris) : 0 erreur console, 0 requête en échec, 0 débordement horizontal (scrollWidth = clientWidth partout), 1 h1 par page, `lang="fr"`, `noindex` présent, 1 logo KYW, mention « Maquette KYW, certaines données sont illustratives » présente, JSON-LD présent, 0 cible < 24 px, LCP mobile 1,0 à 1,1 s, CLS 0 (QA). Faux positifs de la QA, inchangés depuis la passe 1 : « pas de robots.txt/sitemap » (présents sous `dist/sushi-world-namur/portfolio/`), `skipLinkFirst: false` (le lien d'évitement est bien le premier arrêt), 404 brute du serveur.

Scores /10 : design 8 (identité tenue, pas de régression visuelle sur les planches) ; usabilité 8 (pastille encore coupée à 360 px) ; créativité 7 (procédés répétés, F3-5 non traité) ; contenu 8 (la promesse allergènes est levée, prix et faits conformes) ; technique 8 (0 console, 0 débordement, mais 1 violation axe serious sur `/carte/`).

## Findings

### F0 / F1
Aucun.

### F2 (mineur)
- **F2-1 · Pastille de section encore tronquée à 360 px.** Le correctif (police 0,8 rem, `max-width` 5,5 rem) tient à 390 px mais à 360 px la pastille mesure 48 px de large : « Nouveauté » 75/48, « Sushi Rolls » 76/48, « Amazing » 65/48, « Burgers » 57/48, « Plateaux » 64/48, « Desserts » 60/48, « Boissons » 63/48, texte coupé par `text-overflow: ellipsis` (capture 360 px : « Nou… » dans l'en-tête, `/carte/` défilée à 1400 px). 360 px est la largeur de nombreux Android. Correction : laisser la pastille s'élargir en réduisant le logo (le « Namur » ou « Sushi World » mobile peut passer en police plus petite sous 380 px) ou masquer la pastille sous 380 px ; le CSS de `.logo__section` est dans `src/styles/base.css` (l. 45 et media mobile).
- **F2-2 · Axe `label-content-name-mismatch` (serious) sur `/carte/`, 1 nœud.** Le lien-logo porte `aria-label="Sushi World Namur, accueil"` (`src/components/Logo.astro:10`) alors que le texte visible est « Sushi World Namur » + la pastille de rubrique (« Carte », « Sushi Rolls »…) ; un utilisateur de commande vocale qui dit le texte visible ne l'active pas (WCAG 2.5.3). Constaté par la QA (`report.json` carte) et reproduit ici à 1440 et 390 px ; absent sur les autres pages parce que la pastille est vide en haut de page. Correction : `aria-label="Sushi World Namur"` suivi du texte de la pastille, ou retirer l'`aria-label` et laisser le texte des cases (les cases sont `aria-hidden`, donc plutôt un `<span class="sr-only">Sushi World Namur</span>` dans le lien, puis mise à jour de ce nom avec la pastille).

### F3 (finition, non traités par la révision, rappel de la passe 1)
- **F3-1** slogan « Croquez la vie à plein sushi » encore sur l'accueil et sur `/maison/`.
- **F3-2** 4 menus avec la même description « Plateau de la carte (voir catégorie Les plateaux) » (4 occurrences sur `/carte/`).
- **F3-3** note d'agence « ne figurent pas dans le dossier : à valider avec le restaurant » sur `/livraison/` (mot « dossier »).
- **F3-5** méta description de `/carte/` passée à 184 caractères (cible 50 à 160) après la reformulation allergènes ; raccourcir (« Carte de Sushi World Namur : 286 articles, rolls, burgers, poké, plateaux. Allergènes : voir la carte de l'enseigne. »).
- **F3-6** noms hérités non normalisés : « Saumon/ Avocat » (6 occurrences), « PERLE DE COCO », « uijin yuzu ».

## Ce qui est bien (à ne pas casser)
1. Hero plein écran bureau et mobile, titre en trois blocs de couleur sur la photo fuchsia ; LCP mobile ~1,0 s, CLS 0.
2. La carte de 286 plats (prix conformes, recherche, rail collant) et la ligne allergènes honnête avec lien vers la carte de l'enseigne.
3. Données manquantes assumées (dimanche « fermé (à confirmer) », e-mail « adresse générale de l'enseigne », réservation en démonstration), aucun avis ni chiffre inventé.
