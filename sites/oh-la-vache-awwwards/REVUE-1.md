# Revue awwwards · Oh la Vache ! · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un « cadran » de la journée : une horloge d'en-tête qui avance de 11:00 à 23:45 au défilement et une carte découpée en quatre « heures » (11 h, 19 h, 21 h, 23 h 45), en noir, crème et rouge, avec des photos détourées en polygone.

Scores /10
- Design 7 : typographie très grasse et fond alterné crème/noir, hero net (`d-01-hero`), mais l'en-tête transparent se superpose au contenu et aux photos (`d-03-scroll`, `m-04-scroll`).
- Usabilité 6 : appel et carte accessibles en un geste, mais à 390 px le texte défile sous le logo et les boutons sans fond (voir F1-1).
- Créativité 7 : le fil horaire (horloge, aiguille de transition, heures de carte) est cohérent et propre à une maison ouverte jusqu'à minuit moins le quart ; la bande « en chiffres » reste générique.
- Contenu 7 : 226 plats sur 226 identiques à `donnees.json` (script, 0 écart), aucune invention marquée comme vraie, texte « Illustratif » sur la page La maison ; page La maison très mince (3 phrases) faute de données.
- Technique 8 : 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1 180 ms (QA), 0 débordement à 1440 et 390 px sur 5 pages, 0 lien mort, JSON-LD `Restaurant` avec adresse et 7 jours d'horaires.

Preuves : QA-revue1.md (accueil, carte, 404) + mesure ciblée par moi sur 5 pages × 1440/390 px (axe-core complet, débordement, console, `h1`, noindex, mention, logo KYW, alt) et captures des pages La maison et Réservation (non couvertes par le QA).

## Findings

### F0 (bloquant) : aucun

### F1 (majeur)
- **F1-1 · En-tête fixe sans fond, texte illisible dessous (mobile et bureau).** `src/styles/site.css:34` : `.tete { position: fixed; background: transparent; mix-blend-mode: difference }`. À 390 px le contenu passe sous le logo et « Appeler / Menu » et se superpose : « Le soir La salle sous tente… » sur le logo (`home/m-03-scroll.png`), « Chaussée de Marche 581 » sur le logo (`home/m-06-scroll.png`), liste de plats sous l'en-tête (`carte/m-03-scroll.png`), « Le site actuel du restaurant » (`histoire-390-s2`), lignes d'horaires (`reservation-390-s2`). Sur bureau, le logo et la nav deviennent cyan/gris sur la photo (`home/d-03-scroll.png`) et le titre collant « Au grill » chevauche le logo et l'horloge (`carte/d-04-scroll.png`). Axe le confirme : `color-contrast` serious, 5 nœuds (1440) et 2 (390) sur chaque page, ratio 1,08:1 mesuré sur le blanc d'origine. Correction attendue : fond plein (crème ou noir selon le thème, ou fond translucide + `backdrop-filter`) sur `.tete`, ou masquage de l'en-tête au défilement vers le bas ; abandonner `mix-blend-mode: difference` pour les liens ; décaler le `top` des titres collants de la carte de la hauteur de l'en-tête ; relancer axe à 4 positions de défilement.

### F2 (mineur)
- **F2-1 · Identifiant dupliqué sur la carte.** `src/pages/carte.astro:23-24` : l'id `r-${h.id}-${titre.length}-${titre.charCodeAt(2)}` est identique pour « Entrées froides » et « Entrées chaudes » (`r-onze-15-116`). Preuve : script sur `dist/…/carte/index.html` (1 id dupliqué) ; axe `landmark-unique` (moderate) sur la carte à 1440 et 390 px, deux régions au même nom. Correction : id fondé sur l'index de la rubrique.
- **F2-2 · Navigation de la carte à 390 px : « 11 hPour commencer », « 23 h 45Le dernier verre ».** Capture `carte-390-top.png` : plus d'espace entre l'heure et le libellé (`.nl` en `inline-flex` sans `gap`, `site.css:29`). Correction : `gap: 0.4em` sur `.nl`.
- **F2-3 · Descriptions d'images et légendes plus précises que les données.** `src/lib/photos.ts:21` : l'alt de la pergola ajoute « tables dressées sur le gazon, ardoise des suggestions » (le `sujet` de la photo 11 dit « Terrasse avec pergola et tables » ; l'ardoise est la photo 10) ; `photos.ts:23` et `histoire.astro:24` : « salle sous tente en journée » (le `sujet` de la photo 17 : « Salle sous tente avec lustre », rien sur le moment de la journée) ; `index.astro:45` : légende « Le soir » pour la salle rouge (le `sujet` ne dit pas « le soir »). Règle commune : le champ `sujet` de `photos/index.json` fait foi. Correction : alts et légendes alignés sur `sujet`.
- **F2-4 · Vendredi présenté comme certain dans le pied de page de toutes les pages.** « jusqu'à 23 h 45 du vendredi au dimanche » (pied, 5 pages, et JSON-LD) alors que la page Réservation précise que le vendredi reste à confirmer (dossier : « vendredi inclus ou non : à confirmer »). `donnees.json` donne 23:45 le vendredi : l'écart n'est pas un faux, mais le site se contredit. Correction : « selon le site du restaurant » dans le pied, ou aligner la page Réservation.

### F3 (finition)
- **F3-1** Pied de page : « Photos : Oh la Vache !. Police : … » (double ponctuation, `Footer.astro:29` avec `site.credit` terminé par « ! »). Reformuler : « Photos : Oh la Vache ! · Police : … ».
- **F3-2** Espace insécable : « de 11 h à minuit » se coupe en « 11 / h » à 390 px (`carte.astro:8`, `carte-390-top.png`). Utiliser U+00A0 entre nombre et « h » dans les textes courants.
- **F3-3** « Appelez, on vous répond. » (Réservation) : promesse non issue du dossier ; préférer « appelez ».
- **F3-4** Bande « À table, en chiffres » : quatre gros chiffres égaux (13, 88, 2, 7/7) dont « 2 couverts » et « 7/7 jours » sont des conditions, pas des chiffres de la maison ; composition générique face au reste du site.
- **F3-5** Page La maison : hero avec ~250 px de vide entre le titre et le texte (`histoire-1440-top.png`) et 3 phrases ; acceptable faute de données (marqué Illustratif), à signaler au client.
- **F3-6** `og:url` de la 404 pointe vers `/404/` (inexistant) ; poids de l'accueil ~1,2 Mo dont 1,1 Mo d'images (audit) : acceptable, à réduire si possible.

## Vérifications faites sans écart
- Faits : adresse, téléphone (0494 29 44 72), horaires, prix des 3 menus, Tomahawk 88 €, 13 gin'to, Facebook et Instagram = `donnees.json` / `dossier.md`. 226/226 plats, noms et prix identiques. Aucun avis, récompense ni date inventés ; aucun tiret cadratin ; apostrophes typographiques.
- Pages : `noindex, nofollow` (conforme au prompt), mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW sur les 5 pages, `lang="fr"`, un `h1` par page, titres et descriptions uniques, alts présents.
- Clavier : lien « Aller au contenu » en premier arrêt, 0 focus invisible (QA) ; mouvement réduit : 0 texte caché (QA).
- Réserves : le dist n'a pas été reconstruit par moi (dates de fichiers non fiables après clonage ; le build du QA est annoncé sans erreur et les pages lues correspondent au `src`) ; pages La maison et Réservation mesurées par moi, pas par shoot complet (hover, transitions non revus).

## Ce qui est bien (à ne pas casser à la révision)
1. Hero et titre « Oh la vache ! » : échelle, contraste et photo de façade détourée, très lisibles (`home/d-01-hero.png`).
2. Carte complète et fidèle (226 plats), structurée par heures, lisible à 390 px avec prix alignés (`carte/m-03-scroll.png`).
3. Page 404 et transition en balayage d'aiguille : idée tenue jusqu'au bout, 0 CLS, 60 FPS mobile, sans erreur console.
