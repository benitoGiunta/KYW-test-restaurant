# Revue legacy · L'Eau Vive (Profondeville) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : un site sombre et sobre de table deux étoiles, héros photo aérienne du moulin, carte et menus en liste typographique à prix, horaires et appel en bas ; sérieux, lisible, peu de parti pris visuel.

Méthode : dist (09:04) postérieur à src/public (`find -newer` vide) et antérieur à QA-revue2 (09:12) : dist et planches de l'agent captures réutilisés. Vérification de chaque correction de REVISION-1.md par grep sur dist et mesure Playwright (6 pages x 1440 et 390 px pour axe-core complet, console, requêtes, débordement, cibles ; 5 pages x 320/360/390/768 px pour `.sched__today` et débordement) ; envoi du formulaire rempli ; 30 liens et sources internes testés (0 en échec) ; JSON-LD parsé sur 6 pages. Serveur local port 4812, arrêté par `kill`.

Scores /10 (passe 1 entre parenthèses)
- Design 6,5 (6,5) : inchangé, cohérent mais calme ; le panneau du héros recouvre toujours la façade.
- Usabilité 7,5 (6) : ligne « aujourd'hui » lisible à 320-390 px (capture `row390.png`), plus de bouton Réserver trompeur, formulaire relié par `mailto:` ; reste l'en-tête du Comptoir (Réserver/Appeler de L'Eau Vive).
- Créativité 5 (5) : aucune signature propre au lieu (eau, moulin, logo à deux fleurs).
- Contenu 8,5 (8) : faits toujours conformes, plus de note interne dans le corps de page, plus de promesse inventée ; reste une mention « à confirmer » dans le pied.
- Technique 8,5 (8) : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe serious/critical, JSON-LD présent ; manquent OG et favicon, galerie lourde.

## Vérification des corrections de REVISION-1
| Id | Annonce | Résultat de la vérification |
|---|---|---|
| F1-1 | `.sched__today` en bloc | CONFIRMÉ. `page.css:119` `display:block` ; 320, 360, 390 et 768 px, accueil et contact : fin du libellé x=140 (180 à 768) < début du `dd` x=156 (196), `overlap:false`, `scrollWidth` = largeur de fenêtre. Capture de la ligne du jour à 390 px propre (le `dd` passe sur 2 lignes « 19 h 00 à / 21 h 00 », lisible). |
| F2-1 | bouton Réserver du Comptoir retiré | CONFIRMÉ. `le-comptoir/index.html` : « Réservation : nous contacter. », plus de bouton dans le corps ; seul reste le bouton global d'en-tête (voir F3-B). |
| F2-2 | pastille « à confirmer » retirée | CONFIRMÉ pour la pastille (absente de la page). Une autre mention « à confirmer » existe dans le pied (voir F3-C), absente de la passe 1. |
| F2-3 | formulaire relié | CONFIRMÉ. `data-mailto="resto@eau-vive.be"`, champs nom/e-mail/message requis ; envoi testé : statut « Votre messagerie s'ouvre avec le message prérempli… » (pas de faux « merci » : la navigation `mailto:` n'est pas suivie par Chromium headless, attendu). |
| F2-4 | JSON-LD Restaurant | CONFIRMÉ. 1 bloc par page (6/6), JSON valide, `@type` Restaurant, adresse, GPS, téléphone, e-mail, `sameAs` Facebook et Instagram, 9 plages d'horaires identiques à donnees.json (lundi, jeudi, vendredi, dimanche midi et soir ; samedi soir ; mardi et mercredi absents). `servesCuisine: "Gastronomique"` : hypothèse acceptée (dossier : deux étoiles, `cuisine` null). |
| F2-5 | un seul `<footer>` | CONFIRMÉ : `footers=1` sur 6 pages x 2 largeurs, plus de `landmark-no-duplicate-contentinfo`. Contrepartie : voir F3-A. |
| F2-6 | « la maison vous répond » | CONFIRMÉ : 0 occurrence dans dist ; « Par téléphone ou par e-mail. » en place. |

Contrôles inchangés : mention « Maquette KYW, certaines données sont illustratives », `noindex`, un `h1`, un `<main>` sur les 6 pages ; liens internes 30/30 en 200, aucun lien sans base ; liens externes (bonkdo, eau-vive.be, Facebook, Instagram, Maps) conformes au dossier.

## Findings (0 F0 · 0 F1 · 0 F2 · 13 F3)

### F3 finition
Nouveaux (passe 2)
- **F3-A · axe `region` (moderate) sur les 6 pages x 2 largeurs** : le pied du site, devenu `<div class="foot">` (correction F2-5), est hors de tout repère. Preuve : axe-core, cible `.foot`. Correction : `<section class="foot" aria-label="Coordonnées">` (le `kyw-footer` reste l'unique `contentinfo`).
- **F3-B · aria-labelledby cassé sur la carte** (`la-carte.astro:21,23`) : `id="c-Fromages et desserts"` contient des espaces, donc `aria-labelledby` pointe vers trois ids inexistants (axe `aria-valid-attr-value`, incomplete) ; la section perd son nom accessible. Correction : id sans espace (`c-${slug}`).
- **F3-C · mention visible « Crédit des photographes de plats à confirmer. »** (`src/data/site.ts:90`, pied de toutes les pages) : consigne de production affichée, même nature que l'ancien F2-2. Correction : « Photographies : site eau-vive.be (client). » et garder la réserve en commentaire.
- **F3-D · Le Comptoir : en-tête** : bouton « Réserver » (renvoie vers contact de L'Eau Vive) et lien « Appeler le +32 81 41 11 51 » restent affichés sur la page d'un autre établissement (`390-le-comptoir`). Acceptable tant que la page l'annonce ; à masquer sur cette page si le client fournit un numéro distinct.

Reportés de la passe 1 (non traités, inchangés) : F3-1 panneau du héros sur la façade ; F3-2 Black Angus (lecture de PDF « à confirmer ») ; F3-3 `heading-order` carte (h1 puis h3 « Lunch ») ; F3-4 alt = légende sur 18 vignettes ; F3-5 « au fond de la salle » (1 occurrence dans l'accueil, non prouvé) et photo floue ; F3-6 OG absent, favicon `data:,` ; F3-7 poids (`batisse-riviere-1600`, `terrasse-voile-1600`, `cascade-1600` > 300 Ko ; galerie ~2,5 Mo ; polices ttf/otf) ; F3-8 filler (« Nous sommes à votre écoute » : 1 occurrence ; « brasserie moderne et dynamique », texte du client) ; F3-9 créativité (aucune signature propre au lieu).

### Écartés (faux positifs, ne pas corriger)
- QA-revue2 « 404 : color-contrast serious, cible 128x20 » : réponse brute de `serve.mjs` pour une URL absente ; la vraie `404.html` mesurée : 0 violation sérieuse, seulement `region` (F3-A).
- `skipLinkFirst: false` du shoot : Tab 1 = « Aller au contenu » (QA-revue2 et passe 1).
- Contrastes « à vérifier » d'axe (5 en bureau, 4 en mobile sur l'accueil) : textes sur photo, déjà écartés en passe 1.
- Note de l'agent captures sur `planche.py` (`--colonnes`) : sans effet sur le site.

## Ce qui est bien (à ne pas casser)
1. Les sept corrections de la passe 1 tiennent, sans régression de fait, de débordement ni de console.
2. Exactitude totale conservée (carte, menus, prix, horaires, coordonnées, réseaux, JSON-LD alignés sur donnees.json) ; aucun avis ni note inventés.
3. Technique : LCP mobile 652 ms, CLS 0,015, 0 débordement de 320 à 768 px, lien d'évitement premier arrêt Tab, 404 designée.

Décompte : F0 0 · F1 0 · F2 0 · F3 13. `PUBLIABLE` : build OK (QA-revue2, dist à jour), 0 erreur console, 0 lien mort, 0 fait faux, 0 invention, 0 débordement, 0 axe critique/serious, mention + logo + noindex présents. Les F3-A à F3-C sont des corrections de trois lignes, à faire si une dernière passe est ouverte.
