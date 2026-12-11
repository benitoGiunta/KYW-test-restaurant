# Revue portfolio · L'Atelier Terroirs · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cahier de cuisine quadrillé, dont chaque page est une feuille numérotée (« p. 1 », « Fin du cahier n° 1 ») avec polaroids qui se redressent, annotations à la bille et mascotte moulin à poivre.

Méthode et limites : le QA-revue1.md annoncé n'existait pas (ni planche de passe 1). Mesures faites par un script maison unique sur `dist/` (8 pages x 1440 et 390 px, serveur local arrêté), 6 captures de fenêtre par page et par largeur lues en planches (`.shots-atelier-terroirs-portfolio-revue1/pd-*.png`, `pm-*.png`), extraction du texte du `dist/` comparée à `donnees.json`, `dossier.md`, `site-actuel/pages/*.html` et `menus.txt`. Build : `dist/` plus récent que `src/` (QA-build : exit 0, 8 pages), pas reconstruit. Non revérifiés : survols et transitions (voir QA-build), 404 (mesures seulement, capture non regardée).

## Scores /10
- Design 8 : concept tenu de bout en bout (kraft / papier quadrillé, slab + mono + bille), mobile pensé (menu plein écran, signets défilants, polaroids empilés), pas de motif AI-slop dominant ; réserve : texte courant en mono 15 px gris clair (`pd-origines`, `pd-carte`), fond de page très plat entre les polaroids.
- Usabilité 7 : 0 débordement, 0 cible < 24 px, menu mobile OK (aria-expanded true puis false après Escape), Tab visible (outline 2 px) ; réserve : menu du moment sans la structure « ou » (F1), formulaire de réservation de démonstration à « service » = jour de semaine.
- Créativité 8 : tampon de menu, tracé de plan, carte postale, polaroids ; signature conservée en mobile.
- Contenu 6 : faits fidèles au dossier dans l'ensemble (adresse, tél., horaires, prix, vignerons, salles vérifiés) mais une règle de formule inventée, une paraphrase fausse et des notes de travail visibles.
- Technique 9 : 0 erreur console, 0 requête en échec, 0 lien mort (8 pages x 2 largeurs, tous les liens internes testés par fetch), 0 violation axe critique/sérieuse, CLS 0,000, LCP mobile 2,1 s sous CPU x4 + 4G lente (2 passes : 2120 et 2128 ms), un seul h1 par page, `lang=fr`, skip link, JSON-LD Restaurant (adresse, 6 horaires, téléphone, geo, sameAs), noindex et mention « Maquette KYW » sur les 8 pages, reduced-motion : 0 texte caché sur /, /carte/, /reservation/.

## Findings (par gravité)

### F0 : aucun

### F1 majeur
1. **T-invente : condition de la formule à 24 € inventée.** `src/data/site.ts:85` : « Entrée et plat, ou plat et dessert, du 7 au 20 décembre 2026 ». Le site actuel ne dit que « 2 Service : 24 € / 3 Service : 29 € » (`site-actuel/menus.txt`, lignes 14 à 17). Rendu sur /carte/ (formules, `pd-carte` s4) et reprise à l'accueil. Correction : « 2 services : 24 € » sans préciser lesquels (ou mention « composition à confirmer »).
2. **Menu du moment : le choix « ou » est perdu.** Le menu source oppose 2 plats par service (soupe ou calamars ; hachis ou colin ; soufflé ou bûche). /carte/ liste six lignes numérotées 01 à 06 toutes « inclus » (`pd-carte` s0/s1, `pm-carte` s0), ce qui laisse croire à six plats compris. À l'accueil seul le premier choix de chaque service est écrit au tableau, l'autre n'apparaît que dans « Au choix aussi » (`pd-home` s1). Correction : regrouper par service, « Entrée : soupe à l'oignon ou calamars à la Romana », etc., et retirer la numérotation 01 à 06 de ces lignes.

### F2 mineur
3. **T-faux (paraphrase) : commandes à distance.** `src/pages/emporter.astro:37` : « le restaurant les annonce sur son site internet et par téléphone ». Source : les commandes « seront prochainement disponibles sur notre site internet ou par téléphone ». Correction : « Les commandes à distance ne sont pas encore possibles ; le restaurant indique qu'elles seront bientôt disponibles sur son site et par téléphone. »
4. **Date non sourcée.** `src/data/site.ts:236` et `carte.json:151` : « Au comptoir, la semaine du 11 décembre 2026 » (titre h2 de /emporter/, `pd-emporter` s1). Le site actuel dit « Cette semaine » ; le 11/12 est la date de la recherche (un vendredi). Correction : « Cette semaine au comptoir » ou « (relevé le 11 décembre 2026) » en annotation.
5. **T-invente léger : « moutarde locale ».** `src/data/site.ts:223` (carte Moutarde Bister sur /origines/, `pd-origines` s0). Le dossier ne qualifie pas la provenance de la moutarde Bister. Correction : « moutarde Bister » sans qualificatif, ou « d'après la carte ».
6. **Note de travail visible sur la page client.** `src/pages/origines.astro:53` : « Photos de bouteilles à confirmer auprès des domaines ; l'illustration est la mascotte… » en rouge sous les vignerons (`pd-origines` s3, `pm-autres`). Elle est de plus ambiguë (seule la première vignette est la mascotte). Correction : la retirer de la page (la mention « illustratives » du pied couvre l'ensemble) et garder l'information dans RAPPORT.md.
7. **Contraste des annotations manuscrites.** `.annot` / `.ligne__annot` (Caveat 500, 20,8 px, vert bille sur papier) mesuré à 4,26:1 (seuil 4,5:1 hors texte large) : 4 nœuds à l'accueil, 10 sur /carte/ (« la spécialité de la maison », « avec la moutarde Bister », « truite du jardin d'Annevoie »). Axe les classe « à vérifier » (fond quadrillé). Correction : assombrir `--c-bille` pour ces annotations ou passer à 24 px.
8. **Adresse à confirmer présentée comme certaine.** « Rue des Hayettes 3, 5150 Floreffe » (BCE) contre « Namur (Suarlée) » du site actuel et du menu des Fêtes (retrait à Suarlée) : le dossier dit « à confirmer » mais le site affiche l'adresse, `<title>`, JSON-LD et un plan « ici, au n° 3 » sans réserve. Correction : garder, mais signaler la réserve au client dans RAPPORT.md et marquer le plan « schématique ».

### F3 finition
9. Espaces ordinaires avant « : », « ; », « ? » et dans « 24 €», « 29 € » (carte, accueil, origines, salles, maison, réservation) : remplacer par U+00A0 (insécables) pour éviter les retours à la ligne avant le signe.
10. « hiver 2026 » et « Cahier n° 1, hiver 2026 » sur toutes les pages : au 11/12 l'hiver n'a pas commencé (21/12). Préférer « décembre 2026 ».
11. `/origines/` : meta description de 163 caractères (> 160).
12. axe `landmark-no-duplicate-contentinfo` (modéré, 1 par page) : deux `footer` (pied du site + composant KYW). Passer le pied du site en `div` ou retirer le rôle d'un des deux.
13. /salles/ desktop : colonne gauche vide à côté des deux polaroids empilés (`pd-salles` s3 et s4) ; les trois cartes de salles Sel / Poivre aux textes identiques sont fidèles au dossier (pas de correction).
14. Tailles de texte : 1 nœud à 10 px et 2 à 12 px (folios et notes) à l'accueil ; porter à 12 px minimum.
15. Formulaire /reservation/ : le champ « Service » propose des jours de semaine (« lundi, de 10 h à 16 h ») au lieu d'une date ; sans envoi ni date, il sert peu. À l'étape de correction, soit ajouter un champ date, soit le réduire à nom, couverts, message.
16. Chargement : `is-loaded` à 5,7 s sous CPU x4 + 4G lente (loader plafonné à 2,6 s + 1,7 s de sortie, `engine/loader.ts`) ; QA-build : load mobile 2 967 ms, premier écran stable à 7,7 s. Réduire la sortie du loader (0,7 s + 1 s) ou la chevaucher avec l'entrée du hero.

## Ce qui est bien (à ne pas casser à la révision)
1. Le concept « cahier » appliqué avec constance : tampon de menu, polaroids, filet de progression, signets de la carte qui se marquent au défilement, version mobile réellement recomposée (`pm-home`, `pm-carte`).
2. Honnêteté des données : avis, histoire, équipe et presse absents plutôt qu'inventés ; prix, horaires, salles, vignerons et noms de produits conformes au dossier ; formulaire déclaré « de démonstration sans envoi ».
3. Technique propre : 0 console, 0 lien mort, 0 débordement, CLS nul, JSON-LD complet, pied KYW + mention + noindex partout, menu mobile et clavier fonctionnels, reduced-motion sans contenu caché.
