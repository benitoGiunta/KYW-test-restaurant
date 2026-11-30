# Revue legacy · The Royal Snail / La Table du Royal Snail · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : annuaire d'hôtel en sept pages, papier crème et encre brune, serif Sentient, photo plein cadre avec carte de réservation posée dessus et barre fixe « Réserver une table / une chambre » ; sobre, propre, mais proche d'un gabarit d'hôtel.
Scores /10 :
- design 7 : hero terrasse + carte (`home/d-01-hero.png`), hiérarchie nette, rythme de rangées ; palette beige sans prise de risque, texte courant à 14 px (`.rows__desc` mesuré 14 px, 5,84:1).
- usabilité 7 : CTA clair et un seul plein par zone, burger fonctionnel, `scrollWidth` = fenêtre à 390 et 1440 sur 7 pages ; cibles de liens à 21 px de haut (voir F2-3).
- créativité 5 : aucune signature propre à la maison (escargot, couronne, piscine, rivière) ; mise en page de gabarit d'hôtel.
- contenu 8 : 19 plats et 8 chambres confrontés à `donnees.json` et à la page d'origine, 0 écart, 0 invention non marquée ; vouvoiement, typographie française correcte.
- technique 8 : 0 erreur console, 0 requête en échec, 0 lien mort, LCP mobile ≈ 1 s, CLS 0,001 ; manquent JSON-LD et un landmark propre.

Preuves : QA-revue1.md (captures accueil, nos-chambres, 404 brute) ; capture ciblée par mes soins des 4 pages absentes du crawl (wellness, séminaire, la-table, contact, 1440 et 390 px, plus 404.html réelle) et mesure axe-core complet 7 pages × 2 largeurs (scratchpad `rs1-*`). Fraîcheur : `dist` (21:38) postérieur à `src` (aucun fichier plus récent), captures du QA (21:38 à 21:43) postérieures au `dist` : réutilisées.

## Findings (triés par gravité)

**F1-1 · JSON-LD absent sur les 7 pages.** `grep -c ld+json` = 0 sur chaque page de `dist/royal-snail/legacy/` ; le prompt § C exige un JSON-LD `Restaurant` avec adresse et horaires (oubli récurrent de la variante legacy). Correction : ajouter dans `src/layouts/` (ou la page La Table) un `<script type="application/ld+json">` `Restaurant` : nom « La Table du Royal Snail », adresse Avenue de la Plante 23, 5000 Namur, `telephone` +32 81 57 00 23, `openingHoursSpecification` tirée de `horaires` (lundi, mardi, samedi 19:00-21:00 ; mercredi à vendredi 12:00-14:00 et 19:00-21:00 ; pas de dimanche), geo 50.4557666 / 4.8620807, `sameAs` Facebook et Instagram, `hotel`/`containedInPlace` optionnel. Rien d'autre que les données du dossier.

**F2-1 · `landmark-no-duplicate-contentinfo` (moderate) sur 7 pages × 2 largeurs.** Deux `<footer>` de premier niveau : `.colophon` (pied du site) et `.kyw-footer` (paquet). Absent du QA (axe lancé à part). Correction : passer `.colophon` en `<div>` ou `<section aria-label="Coordonnées">` (ne pas toucher à `packages/kyw-footer`).

**F2-2 · Cibles de clic < 24 px (WCAG 2.5.8).** Mesure : 10 à 16 liens de 21 px de haut à 1440 px (nav `Nos chambres`, `Wellness`, `Séminaire`, `La Table`, `Contact`, `Emploi`, « Voir la carte », `info@…`, liens du colophon) ; 2 à 7 à 390 px (téléphone, courriel, liens du pied, contact). Correction : `padding-block` de 0,4 rem ou `min-height: 24px` + `display: inline-flex` sur `.masthead nav a` et `.colophon a`, `.fine a`.

**F2-3 · Bloc « Réserver une table + Horaires de la table » répété sur 6 pages** (accueil, nos-chambres, wellness, seminaire, la-table, contact) en plus de la barre fixe et de l'adresse/téléphone du pied : `home/planche.png`, `rs1-shots/planche-1440.png`. Sur wellness, séminaire et chambres il vend le restaurant sous une page qui parle d'autre chose, et la page contact porte deux fois les horaires. Correction : garder le bloc complet sur l'accueil et La Table, remplacer ailleurs par une ligne « La Table : ouverte du lundi au samedi, [horaires] » ; sur contact, supprimer le second bloc.

**F2-4 · Chiffres décoratifs 01 à 04 / 01 à 06** (AI slop) : « Quatre portes, une maison » (accueil, 4 rangées égales numérotées) et sommaire de La Table (6 rangées) via `.index a::before { counter(ix, decimal-leading-zero) }` (`src/styles/page.css:88`). Ils ne portent aucune information. Correction : supprimer le compteur ; garder le libellé et la flèche.

**F2-5 · Wellness : page quasi vide et phrase d'attente visible.** 69 lignes de texte, un seul bloc ; « Horaires et conditions d'accès au wellness : à renseigner par l'hôtel » (`wellness/` capture 1440 et 390). Le marquage placeholder est correct, mais la formule s'adresse au client de l'agence et non au visiteur. Correction : « Horaires et conditions d'accès : renseignements auprès de l'hôtel, +32 81 57 00 23 » (téléphone du dossier) sans promesse de procédure ; ou retirer la ligne.

**F3-1 · « Le Royal Snail » dans le h1 de l'accueil** (`src/pages/index.astro`, 1 occurrence) alors que le nom partout ailleurs, title et dossier est « The Royal Snail ». Correction : « The Royal Snail, hôtel et table à Namur ».

**F3-2 · Carte du hero collée à la barre fixe.** `home/d-01-hero.png` : bas de la carte à y = 832, haut de la barre à y = 836 (4 px) ; l'ensemble donne l'impression d'un bloc coupé. En-tête sur deux rangées = 182 px sur 900 (20 % de la fenêtre). Correction : `margin-bottom` de 1,5 rem sous la carte ou masthead sur une ligne.

**F3-3 · Créativité : aucun élément propre à la maison** (escargot du logo, couronne, rivière/piscine). Le logo fourni fait 222 px (`photos/index.json`) : l'usage en taille d'icône ou en filigrane typographique est possible, sinon assumer le sobre.

**F3-4 · Carte : 3 mises en bouche** alors que le dossier en annonce 4 ; `donnees.json` et la page d'origine en listent 3. Hypothèse : le site suit `donnees.json` (vérité client) ; rien à corriger, mais mentionner dans RAPPORT.md.

Écarts du QA que je ne retiens pas :
- « 404 : color-contrast serious » est la réponse brute de `serve.mjs` ; `/404.html` réel : axe = 1 seule violation (landmark, F2-1), contraste OK ; `lang`, `h1`, `title`, noindex présents.
- « no sitemap » : `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/` ; `robots.txt` absent, sans effet sur une maquette noindex.
- `skipLinkFirst: false` : premier arrêt Tab = « Aller au contenu » (faux positif connu).
- 11 « à revoir » de contraste sur l'accueil : texte muted mesuré à 5,84:1 (14 px) et pied KYW à 5,49:1 (12 px), tous au-dessus de 4,5:1.

## Conformité (critères PUBLIABLE)
Build OK (exit 0, 7 pages) · 0 erreur console · 0 requête en échec · 0 lien mort (7 liens internes vérifiés dans `dist/`, externes listés : Cubilis, theroyalsnail.com, Cavo, Wine&More, Facebook, Instagram, OSM, PDF wellness, tous issus du dossier) · 0 fait faux (nom, adresse n° 23, téléphone, e-mails `info@` et `meet@`, horaires, prix des menus et de la carte, 8 chambres avec m² et prix) · 0 invention non marquée (aucun avis, aucune histoire, dimanche « à confirmer » marqué) · 0 débordement (390 et 1440) · 0 violation axe critique ou sérieuse · mention « Maquette KYW, certaines données sont illustratives », logo KYW (un seul) et `noindex` présents sur les 7 pages · un seul `h1` par page, `lang="fr"`, alt renseignés et fidèles aux `sujet` de `photos/index.json`.
Non fait : sloplint `--render` et clavier/hover au-delà du QA (ETAT.md de construction : faux positif connu sur Base.astro) ; reduced-motion non remesuré (QA : contenu visible, `r-01-hero`, `r-02-mid` identiques aux captures de repos).

## Ce qui est bien (à ne pas casser)
1. Hero terrasse pleine largeur avec carte de réservation lisible et un seul bouton plein par zone (`home/d-01-hero.png`).
2. Données irréprochables : 19 plats, 2 menus, 8 chambres avec leurs prix, fidèles à la source ; horaires avec jour courant marqué et dimanche « à confirmer » assumé.
3. Mobile pensé : menu Popover, barre collante de réservation, rangées de carte à prix aligné, aucun débordement (`rs1-shots/planche-390.png`).
