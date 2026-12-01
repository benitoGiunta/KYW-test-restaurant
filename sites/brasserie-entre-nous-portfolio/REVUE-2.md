# Revue portfolio · Brasserie Entre Nous · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 5 F3 ; une ligne de texte à retirer suffit à passer PUBLIABLE)
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une brasserie belge « sans chichi » rendue par des pictogrammes tombants et des tirages photo que l'on attrape, sur crème, vert bouteille et rouge-orangé, avec une carte lisible et un statut ouvert/fermé calculé.

Périmètre : 7 pages (accueil, carte, la maison, terrasse, à emporter, réservation, `404.html` réelle) lues dans `dist/brasserie-entre-nous/portfolio/`. Fraîcheur : `dist` (23:07) postérieur à `src/` (aucun fichier de `src/` ou `public/` plus récent), captures du QA-revue2 (23:10 à 23:13) postérieures au `dist` : réutilisées (accueil, carte). Les 4 autres pages et la 404 réelle ne sont pas dans le QA : captures et mesures par scripts maison (7 pages x 1440/1024/768/390/320, planches 1440 et 390 relues).

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constat passe 2 | preuve |
|---|---|---|---|
| F1-1 notes de suivi | corrigé | **confirmé** : plus de « à confirmer », « inconnu », « transcrite », « retenu », « pas connus », « documentées » sur les 7 pages ; ligne « Tagliatelles au pesto et roquette » sans pastille de prix (rien de rendu) ; page `/histoire/` sans phrase de travail | extraction de texte du `dist` + regex, 0 occurrence ; planches `carte` mobile |
| F2-1 statut « arrivée jusqu'à » | corrigé | **confirmé** : « Ouvert, jusqu'à 15 h 30 / 16 h 30 / 21 h » ; états justes sous 11 horloges (mar 11 h ouvert, mar 16 h fermé, jeu 16 h ouvert, ven 20 h ouvert, ven 21 h 30 fermé « demain à 9 h », sam 21 h 30 « lundi à 9 h », dim « demain », lun 8 h « ouverture à 9 h ») | `page.clock` fuseau Europe/Brussels |
| F2-2 axe moderate | corrigé | **confirmé** : 0 violation axe (complet, après défilement) sur 7 pages x 5 largeurs = 35 cas ; un seul `<footer>` (celui de `kyw-footer`) et un seul `<main>` par page | script maison, journal `.logs/ben-r2-mesure.log` |
| F2-3 photos terrasse-cafe / biscuits | corrigé | **confirmé** : aucune référence dans les 7 pages ; la table de l'accueil montre 10 tirages cohérents (grillé, marché, ruelle, grande table, café, dessert, salade, framboises…), aucun ne recouvre le titre (0 chevauchement mesuré). Restes : fichiers inutilisés encore dans `dist/` (voir F3-7) | capture `table` accueil 1440 ; liste des `photos/*.webp` référencés |
| F2-4 Itinéraire / geo | corrigé | **confirmé** : lien `openstreetmap.org/search?query=Rue des Carmes 83, 5000 Namur`, 0 `mlat`, 0 `GeoCoordinates` | grep dist |
| F2-5 baseline « centre de Namur » | corrigé | **confirmé** pour la méta et `/histoire/` (« Brasserie belge à Namur, Rue des Carmes : … »). « la brasserie du centre de Namur, sans chichi » subsiste dans le héros, étiqueté « EXEMPLE » (conforme, déjà accepté en passe 1) | capture accueil mobile `m-01-hero` |

Aucune régression trouvée : 0 erreur console, 0 requête en échec, 0 HTTP >= 400, 0 lien mort (227 liens/sources internes vérifiés contre les fichiers de `dist/`), `lang="fr"`, un `h1`, un `main`, noindex, logo KYW (1) et mention « Maquette KYW, certaines données sont illustratives » sur 35/35 cas, 0 cible < 24 px, 0 débordement de page (scrollWidth = fenêtre partout), reduced-motion : 0 texte caché à l'opacité 0 (390 px), focus visible (outline 2 à 3 px), premier arrêt de Tab = « Aller au contenu ». LCP mobile 2,26 et 2,26 s (CPU x4, 1,6 Mbit/s, 150 ms, 2 passes), CLS 0,010. Dist : aucun fichier > 300 Ko dans les pages utilisées (`terrasse-cafe.webp` inutilisé : 142 Ko).

## Scores /10
- Design 8 : identité tenue sur les 7 pages (pictogrammes au trait, tirages inclinés, pastilles de prix), table de tirages propre (`ben-r2-table.png`), mobile composé (pile de boutons, rail de tirages). Retenue : histoire et terrasse restent des pages minces.
- Usabilité 8 : 6 liens de navigation, CTA Réserver et appel partout, 0 cible < 24 px, focus et lien d'évitement corrects, statut d'ouverture juste sur 11 horloges.
- Créativité 8 : objets saisissables, chope, 404 dessinée ; gabarit guinguette encore reconnaissable.
- Contenu 7 (passe 1 : 6) : plus aucune note de travail, 46 plats et prix conformes (vérifiés en passe 1, carte non modifiée sauf retraits), horaires, tel, e-mail, réseaux et adresse conformes à `donnees.json` ; restent une procédure déduite (F2-6) et du remplissage (F3-4).
- Technique 9 (passe 1 : 8) : axe 0 sur 35 cas, 0 erreur, LCP 2,26 s, CLS 0,010 ; seul le JSON-LD `acceptsReservations` est mal typé (F3-3).

## Findings (triés par gravité)

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
- **F2-6 · procédure déduite sur `/terrasse/`.** Bloc « Événements privés » : « Pour en parler, appelez le +32 81 22 16 31. » Le dossier dit seulement « événements privés » (services annoncés) ; rien ne dit que ces événements se traitent par téléphone (leçon commun.md : procédure déduite = invention). Déjà signalé en F3-4 de la passe 1 et non traité. Correction : retirer la phrase (le numéro est dans le pied de page et le bouton Réserver) ou la marquer `placeholder`.

### F3 finition
- **F3-3 (repris)** JSON-LD : `acceptsReservations: "tel:+3281221631"` sur les 7 pages ; attendu `true` (ou une URL http). Fichier : `src/layouts/Base.astro`.
- **F3-4 (repris, partiel)** Remplissage restant : « Une carte de brasserie belge, lisible et généreuse » (`/histoire/`), « On vient pour le plat, on reste pour la terrasse » (accueil, rouge), « Généreux, belge et entre nous ». `/histoire/` n'a toujours aucun contenu d'histoire ni d'équipe (le dossier n'en a pas : à assumer, ne pas gonfler).
- **F3-1 (repris)** Eyebrows « Le menu », « Avis », « Horaires », « Horaires et adresse », « Erreur 404 » encore présents : en retirer au moins la moitié (motif de gabarit).
- **F3-2 (repris)** Titre « Ils en parlent » au-dessus de la note Google et de trois « Exemple d'avis » : préférer « Exemples d'avis » ou « Note Google ». La mention « Google, d'après Rankeat · 4,4 / 5 · 301 avis » est conforme à `donnees.json`.
- **F3-7 (nouveau)** Fichiers de photos retirés de la page mais restés dans `dist/` : `photos/terrasse-cafe.webp` (142 Ko), `photos/s/terrasse-cafe.webp`, `photos/biscuits.webp` (77 Ko), `photos/s/biscuits.webp` et leurs entrées de `photos/credits.json` (publiquement accessibles, ~300 Ko de plus à chaque déploiement). Supprimer de `public/photos/` et de `credits.json` (REVISION-1 le signale comme « non fait »).
- **F3-8 (nouveau, orthographe de la source)** « Boulettes liégeoise » (carte, à emporter, accueil) : l'accord attendu est « liégeoises » ; le texte est fidèle à `donnees.json` (« Boulettes liégeoise »), correction typographique à décider (marquer comme tel dans RAPPORT).
- **F3-5 (non reproduit)** Barre de navigation mobile flottante : elle apparaît au milieu des captures `fullPage` (artefact de capture, leçon 2026-11-07) ; non confirmé comme défaut, à tester sur appareil tactile.
- **Faux positifs du QA-revue2, à ne pas corriger** : « 404 : color-contrast serious » (c'est la réponse brute de `serve.mjs` ; la vraie `404.html` a 0 violation axe) ; « pas de robots.txt / sitemap » (présents dans `dist/`) ; `skipLinkFirst: false` (premier arrêt = « Aller au contenu ») ; « focus left the page » sur la 404 brute ; 4 pages jamais capturées par le QA (couvertes ici).
- Éléments « hors fenêtre » listés par la mesure (`P.hero__slogan` à 768 et 1024 px : boîte à 782 px pour une fenêtre de 768, texte contenu entre 190 et 662 px ; objets flottants décoratifs `obj--mobile` à 320/390) : sans effet visible, `overflow-x: clip`, scrollWidth intact.

## Ce qui est bien (à ne pas casser)
1. Texte client nettoyé : plus aucune note de travail, ligne sans prix rendue sans pastille, état d'ouverture exact et sobre.
2. Technique : axe 0 sur 35 cas (pied de page en `section aria-label`, un seul `contentinfo`), 0 erreur, LCP 2,26 s, CLS 0,010.
3. Table de tirages de l'accueil : dix photos libres cohérentes avec une brasserie (grillé, marché, ruelle éclairée, grande table, café), titre jamais recouvert, mobile en rail.

## Méthode et réserves
- Serveur propre sur le port 4887 (PID 4429), arrêté par `kill`. Scripts maison (scratchpad `ben-r2-*.mjs`) : axe-core de `node_modules` après défilement par 300 px (7 pages x 1440/1024/768/390/320), débordement par `getBoundingClientRect`, cibles tactiles, console/requêtes/HTTP, balises, 11 horloges `page.clock` (Europe/Brussels), LCP/CLS CDP x4 + 4G en 2 passes, Tab, reduced-motion, 227 liens contre `dist/`.
- Non vérifié : appareil tactile réel, `sloplint` (non demandé pour portfolio), coordonnées réelles de la Rue des Carmes 83, carte revérifiée en passe 1 (46 plats) et seulement contrôlée ici pour les retraits de la révision.
