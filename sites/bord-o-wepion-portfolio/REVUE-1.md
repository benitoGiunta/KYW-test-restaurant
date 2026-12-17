# Revue portfolio · Bord'O (Wépion) · passe 1
Verdict : BLOQUANT
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une brasserie « au fil de l'eau » : jauge de niveau de la Meuse qui monte avec la lecture, vagues entre sections, « marée des services » en frise horaire, plan schématique de la rive ; bleu Meuse, serif Gambetta et mono.

Scores /10 :
- Design 7 : palette bleu/blanc cohérente et signature fluviale tenue sur les 7 pages (d-01-hero, planche cible desktop), mais bloc « équipe » quasi vide (initiale « S » sur ~700 px de haut, `cible/d-histoire.png`) et eyebrows partout.
- Usabilité 8 : 0 débordement (390 et 1440, 7 pages), barre Réserver/Appeler en bas sur mobile, 0 cible < 24 px, clavier sans piège (QA), liens internes 0 mort (script sur les 7 HTML).
- Créativité 8 : marée des services avec curseur « maintenant », jauge de niveau, plan schématique ; idée propre à la Meuse, pas un gabarit.
- Contenu 5 : prix et 60 plats exacts (60/60 noms et prix identiques à `donnees.json`), mais 2 énoncés faux ou inventés (F0-1, F0-2) et un compte de « composantes » trompeur.
- Technique 8 : 0 erreur console, 0 requête en échec, LCP mobile 1044 / 884 ms, CLS ≤ 0,031, 0 violation axe serious/critical sur les 7 pages et `404.html`, `lang=fr`, un seul h1, JSON-LD Restaurant, `noindex, nofollow`, canonical, OG.

Périmètre de la preuve : QA-revue1.md ne contient des captures que pour accueil, carte et une sonde 404. J'ai ajouté des captures et mesures ciblées (Playwright, 1440 et 390, scroll complet, axe, console, requêtes, débordement) pour écailler, terrasse, histoire, réservation et le vrai `404.html` : `.shots-bord-o-wepion-portfolio-revue1/cible/` (planche-d.png, planche-m.png, d-404.png, m-404.png). La « page 404 » de QA-revue1 est le repli de `serve.mjs` (« Page introuvable · KYW »), pas la 404 du site : son échec de contraste (4,36:1) et sa cible de 20 px n'appartiennent pas au site. La vraie `404.html` est correcte (h1, 2 liens, noindex, 0 violation sérieuse).

## Findings

### F0 (bloquants)
- **F0-1 · T-faux · horaires.** `src/components/Maree.astro:34` : « Le samedi, le restaurant se privatise ; le dimanche, la cuisine se repose. » Affiché sur l'accueil et sur /reservation/ (`home/d-02-scroll.png`, `cible/d-reservation.png`). `donnees.json` : samedi 12:00-14:30 et 18:30-22:30 (ouvert), dimanche 12:00-22:30 « cuisine en continu, dimanche et jours fériés ». La phrase contredit la frise juste au-dessus (barres du samedi et dimanche pleines) et la fiche (« Cuisine ouverte 7 jours sur 7 »). Correction : supprimer la phrase ou la remplacer par « Le dimanche et les jours fériés, la cuisine reste ouverte en continu de 12h00 à 22h30 ».
- **F0-2 · T-invente · écailler.** `src/pages/ecailler.astro:26` : « servis avec pain, beurre demi-sel et mayonnaise maison ». Absent de `donnees.json` et du dossier (grep « beurre » : 0 occurrence), non marqué `placeholder`. Visible aussi dans la méta de la page d'accueil via le même texte (`cible/d-ecailler.png`). Correction : « Trois plateaux pour deux personnes, à déguster sur place ou à emporter. » (fait étayé : plateaux 35/62/85 €, à emporter les 24, 25, 31 décembre et 1er janvier).

### F1 (majeurs)
Aucun.

### F2 (mineurs)
- **F2-1 · Contenu trompeur · « composantes ».** `src/pages/index.astro:68` compte `contenu.length` : Le Prestige affiche « 4 composantes » (car `site.ts:585` contient « Composition de l'Écailler et du Royal » comme une ligne) alors que Le Royal en affiche 7 : le plateau à 85 € semble plus pauvre que celui à 62 €. Correction : supprimer le décompte (garder « pour 2 personnes ») ou ne compter que les composants réels.
- **F2-2 · Bloc vide · /histoire/, « Celui qui porte la maison ».** `cible/d-histoire.png` : un panneau bleu d'environ 700 px de haut (desktop) et 300 px (mobile) ne contient qu'une initiale « S » et « Semih, porteur du projet ». Lecture : image manquante. Correction : réduire le bloc à une ligne de signature (hauteur auto, pas de cadre photo) ou y mettre la citation du site actuel.
- **F2-3 · Étiquette de service fausse le dimanche.** La frise et son infobulle écrivent « midi 12h00 à 22h30 » (accueil, réservation, `services` dans `site.ts`) : le dimanche est un service continu, pas « midi ». Correction : nom de service « continu » pour le dimanche.
- **F2-4 · Motifs génériques.** Une eyebrow mono au-dessus de presque chaque titre (« LA CARTE », « BON À SAVOIR », « LE PLAN », « EN QUATRE POINTS », « L'ÉQUIPE », « CE QUI COMPTE ICI ») et des numéros 01..11 purement décoratifs (accueil : plats 01-06 ; écailler : 11 lignes de carte ; plan). Ils n'informent pas. Correction : retirer les eyebrows qui répètent le titre et les numéros des listes de plats/prix ; garder les numéros du plan (repères de la carte).

### F3 (finitions)
- **F3-1 · Landmark `contentinfo` en double** sur les 7 pages et la 404 (axe `landmark-no-duplicate-contentinfo`, moderate) ; en mobile `region` (barre Réserver/Appeler hors landmark). Correction : un seul `footer` racine, barre mobile dans un `nav`/`aside`.
- **F3-2 · Titre du hero collé aux bords** à 1440 : « Bord'O Wépion » commence à ~5 px et finit à ~12 px des bords (`home/d-01-hero.png`). Correction : marge latérale de 2 vw.
- **F3-3 · Photo `terrasse-parasols.webp` 1125 px de large affichée en hero 1440** (agrandie ~1,3x, légèrement molle). Correction : image de 1920 px ou hero limité à 1125.
- **F3-4 · Boutons du hero** (« Réserver / Comptoir de l'Écailler / La carte ») : trois panneaux bleu clair empilés en haut à droite, sur la façade, détachés de la composition (`home/d-01-hero.png`).
- **F3-5 · JSON-LD** contient `GeoCoordinates` (50.4247 ; 4.8658) que `site.ts:51` reconnaît illustratifs. Correction : retirer `geo` du JSON-LD.
- Audit : 0 FAIL ; 10 WARN dont 6 « horaires répétés » (normal en pied de page) ; `robots.txt` et `sitemap` signalés absents à la racine testée : fichiers présents sous `/bord-o-wepion/portfolio/` (non bloquant, `Disallow: /` voulu).

## Vérifié sans écart
- Faits : nom, adresse « Rue Adrien de Prémorel 29, 5100 Wépion » (le 27 du fichier restaurants.json n'est pas repris), téléphone +32 81 81 22 29, e-mail, lien de réservation aurorarestaurant.pro, 60 plats (noms et prix), plateaux 35/62/85 €, huîtres et crustacés à la pièce, dates du Comptoir (5 déc. au 1er janv.), emporter 24/25/31/1er.
- Placeholders marqués (parking, ponton, château de Dave « point illustratif », « à confirmer »), aucun avis ni équipe inventés, citation de Semih reprise du site actuel.
- Mention « Maquette KYW, certaines données sont illustratives », logo KYW, `noindex` : présents sur 7 pages + 404. Vouvoiement, 0 tiret cadratin, ponctuation française correcte.
- Reduced motion : 0 texte caché (QA) ; scroll complet : 0 élément à opacité 0 sur les 4 pages ajoutées.

## Ce qui est bien (à ne pas casser à la révision)
1. La signature fluviale : jauge de niveau de la Meuse, vagues, frise « marée des services » avec curseur « maintenant ».
2. Carte et plateaux : 60 plats exacts, lisibles en liste, prix alignés, mobile propre à 390 px.
3. Honnêteté des données : points illustratifs étiquetés, formulaire annoncé « de démonstration sans envoi », crédits photos signalés.

## À corriger en priorité (révision)
F0-1 et F0-2 (deux phrases), puis F2-1 (décompte des composantes) et F2-2 (bloc équipe) ; `pnpm build:site` puis `pnpm index` après correction.
