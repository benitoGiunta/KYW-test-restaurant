# Revue portfolio · Bayti · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la journée de la rue du Pont comme fil unique : un soleil à l'heure réelle sur un arc, une frise 11h / 18h / 21h et un fond qui passe du crème (Comptoir de jour) à la nuit verte (restaurant du soir), avec un statut d'ouverture.

Preuves : le `QA-revue2.md` annoncé n'existe pas pour Bayti (`.shots-bayti-portfolio-revue2` : `summary.json` avec `shootFailed` sur la carte et la 404, accueil seul). Mesures refaites sur le `dist/` actuel (17:06, postérieur à `src/` 17:03 et à REVISION-1 17:04 ; `find -newer` vide, pas de rebuild), serveur propre port 4602 (PID 10212, arrêté par `kill`) : 6 pages (dont `404.html` réelle) x 1440 et 390 px, console/requêtes/axe-core complet/CLS/débordement/insécables/alt/noindex/mention, 12 planches de 6 tranches ouvertes (`.shots-bayti-portfolio-revue2/m/pl-*.png`), fuseau forcé (`timezoneId` New York), reduced-motion sur la 404, statut HTTP de 10 URL internes. Journaux : `.logs/bayti-mesure.log`, `bayti-d.log`, `bayti-e.log`.

## Vérification des corrections annoncées (REVISION-1)
| Point | Annonce | Constat passe 2 |
|---|---|---|
| F1-1 insécables | 0 -> 82 U+00A0 | CONFIRMÉ : 82 U+00A0 au total (12 + 44 + 11 + 8 + 4 + 3), `: » €` liés dans le texte rendu ; reste hors couverture les méta-descriptions (F3-1 ci-dessous) |
| F1-2 aria-prohibited-attr | 0 `aria-label` sur p/h/div | CONFIRMÉ : axe complet sur 12 vues, plus aucune violation `aria-prohibited-attr` (restent `div[aria-label="Chargement"]` et `p[aria-label="Heure locale"]`, non signalés par axe) |
| F2-1 CLS mobile | 0 à 0,031 | CONFIRMÉ : accueil 390 px 0 (1440 px : 0,01), 0 sur les 5 autres pages |
| F2-2 cartes 01/02/03 | liste sans chiffres | CONFIRMÉ : trois lignes à filets sur le fond de la page, plus de dégradé (`pl-histoire-1440`, `pl-histoire-390`) |
| F2-3 textes creux | Chez vous en 3 lignes, 404 reformulée | CONFIRMÉ : « Des menus sur mesure / Mise en place et matériel / Le service » ; « foyer » une seule fois hors page Histoire (absent de l'accueil) ; 404 « Elle a peut-être changé de nom, ou contient une coquille ». « Service quelques heures avant l'événement » figure bien dans `donnees.json:423` (pas une invention) |
| F2-4 photos | 0 fichier > 300 Ko, dist 9 -> 7 Mo | CONFIRMÉ : `find -size +300k` vide, `du` 6,9 Mo, 33 photos, 0 image cassée |
| F2-5 pied KYW | non traité | CONFIRMÉ non traité : `color-contrast` serious (1,66 : #314044 sur #0a1a14) sur 6 pages x 2 largeurs ; en revanche `landmark-no-duplicate-contentinfo` a disparu (un seul pied) |
| F2-6 « à confirmer » | 0 occurrence | CONFIRMÉ : 0 sur 12 vues, « Lundi fermé » / « Dimanche fermé » |
| F2-7 chips mobiles | grille 3 colonnes, non revérifié | PARTIEL : chips désormais 3 colonnes égales visibles (x 17 à 373, `pl-home-390`) ; en-tête fixe mobile toujours 113 px (13 % de 844) et badge tronqué, voir F2-2 ci-dessous |
| Bonus débordement carte | scrollWidth 390 | CONFIRMÉ : scrollWidth = clientWidth sur les 12 vues |

Contrôles de publication : build `dist/` présent et à jour ; 0 erreur console, 0 requête en échec ou 4xx/5xx sur 12 vues ; 10 URL internes (5 pages, 404, `og.jpg`, `favicon.svg`, `robots.txt`, `sitemap-index.xml`) en 200, ancres `#m-11h/18h/21h` présentes ; liens externes conformes au dossier (Barestho, Instagram, Facebook, `tel:+32492072576`, `mailto:info@bayti.be`) ; `noindex, nofollow` sur les 6 pages ; mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW sur 12 vues ; un h1, `lang="fr"`, title et description uniques, 1 JSON-LD par page ; 0 `img` sans alt ; 0 texte à opacité nulle (sauf « Erreur 404 » à 1,5 s, à 1 à 3 s et en reduced-motion).

## Scores /10
- Design 8 : la signature (soleil, frise, fond qui suit l'heure) tient en 1440 et 390 ; Histoire ne retombe plus dans le bloc saturé ; en-tête mobile toujours lourd.
- Usabilité 7,5 : chips mobiles corrigées, 0 débordement, réservation Barestho et téléphone partout ; en-tête mobile 113 px avec badge tronqué (« ouvre demain à 11:… »).
- Créativité 8 : médaillons à couronne de texte et soleil à l'heure réelle, rien de gabarit.
- Contenu 8 : faits conformes (adresses, horaires, prix, outils), redites supprimées, plus de mention « à confirmer » ; reste deux extrapolations de légendes et des formats d'heure mélangés.
- Technique 8 : 0 erreur, CLS 0 à 0,03, 0 photo > 300 Ko, 0 violation critique ; 1 contraste serious hérité du pied KYW.

## Findings (triés par gravité)
Aucun F0, aucun F1.

### F2 mineurs
- **F2-1 · Pied KYW : contraste du libellé « Réalisé par »** (`.kyw-footer__link > span`, 1,66 : 1 mesuré par axe, `pl-home-1440` dernière tranche, `pl-carte-1440`). `packages/kyw-footer` non modifiable ici : à corriger dans le gabarit (fond ou couleur du libellé), pas dans le site. Violation unique restante de la liste axe (plus `region` moderate sur `.footer__cols`).
- **F2-2 · En-tête mobile encore sur trois rangées (113 px sur 844, 13 %)** : logo + badge, navigation, frise. Le badge de l'en-tête est tronqué (« fermé, ouvre demain à 11:… », `home-390-vp`) et recopie le badge du hero juste dessous (deux fois « fermé, ouvre demain à 11:00 » dans le premier écran) ; le disque actif de la frise couvre son libellé (« 11h » sur `pl-carte-390`, « 18h » sur `pl-histoire-390`). Correction : retirer le badge de l'en-tête mobile (le hero l'affiche) ou le réduire à la pastille, et décaler les libellés de la frise sous le disque.

### F3 finitions
- **F3-1 · Insécables non couverts** : méta-descriptions (« Namur : menu unique », « à 45 € ») et JSON-LD gardent l'espace ordinaire ; invisible pour le visiteur, utile pour les extraits de partage.
- **F3-2 · Apostrophes mélangées** : 25 apostrophes droites sur la carte (données client), 5 à 8 courbes ailleurs ; unifier en U+2019.
- **F3-3 · Formats d'heure mélangés** : « 11h / 18h / 21h » (frise, titres), « 11:00 à 21:00 » (horaires, badge), « 17h17 » (phrase du bandeau), « 18h à 21h » (textes). Choisir « 18 h » ou « 18:00 ».
- **F3-4 · Extrapolations de légendes sur l'accueil** : « Pistache, en vitrine » et « Saucisses sauce tomate et citron » (la carte dit « épices libanaises, citron, mélasse de grenade ») dans les médaillons.
- **F3-5 · Horloge du navigateur** : `motion/journee.ts:35,94,114` (`getHours()`). Mesuré avec `timezoneId` New York : l'heure affichée est 12:17 pour 18:17 à Namur. Correct pour un visiteur belge, faux ailleurs ; `Intl.DateTimeFormat` en `Europe/Brussels`.
- **F3-6 · Vides verticaux** : carte 1440 px, grand blanc sous « Le soir, le jour » et avant « À table ou à emporter » ; Histoire, grand blanc sous « Ce qui compte ici » à 1440 px (`pl-histoire-1440`) et ~120 px à 390 px. Réduire les `min-height` de section.
- **F3-7 · Légendes à 12 px** (`figcaption`, `--t-xs: 0.75rem`) et `.frise__h` à 10,4 px à 390 px : porter à 13 px.
- **F3-8 · Casse héritée du client** (« Purée de Houmous, grenade, Crème de betterave ») : non normalisée.

Non reproduit : `color-contrast` x 10 sur `a[data-magnetic]` de la réservation 1440 px, vu une fois dans le passage après défilement, absent à froid (1 seul nœud, le pied KYW). Probablement transitoire (aimant en cours d'animation) ; à garder en tête, pas un finding.

## Ce qui est bien (à ne pas casser)
1. Signature unique conservée en mobile et en reduced-motion : soleil, frise, fond qui suit l'heure ; CLS ramené à 0.
2. Honnêteté des données : formulaire « de démonstration sans envoi », tarifs traiteur non publiés, avis unique signé, aucune valeur inventée ; « à confirmer » retiré sans perdre l'information.
3. Photos allégées (6,9 Mo, 0 > 300 Ko) sans perte visible, cartes mobiles lisibles sans débordement.
