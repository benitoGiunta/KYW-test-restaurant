# Julie André et Blaise Ghesquiere · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
| Point | Origine | Legacy |
|---|---|---|
| Type | une page | une page, plus Mentions légales et 404 |
| Hero | porte en pierre, nom centré, bouton Contact | même photo, plaque à gauche, appel et e-mail, adresse |
| Nav | barre illisible sur la photo | pilule à angles droits, menu natif sur téléphone |
| Matières | noyées dans les biographies | liste avec les avocats concernés |
| Avocats | deux fiches à icône | deux fiches, numéros cliquables |
| Contact | trois cartes, carte Leaflet | bande encre, heures, lien OpenStreetMap |
| Animation | apparition | abandonnée (thème sans reveal) |

## 2. Axes traités (AUDIT.md)
Matières lisibles, téléphone au premier écran, débordement mobile du nom, mentions légales, polices auto-hébergées. Non traités faute de source : textes par matière, honoraires, premier rendez-vous, accès.

## 3. Sloplint
- Avant : 45 FAIL, 15 REFLEX. Après : 0 FAIL, 0 REFLEX sur `/` et `/mentions-legales/` (journal `.logs/andre-ghesquiere-legacy-sloplint.log`).
- Waivers : 8, 44c, 44a, 77. NOTE 58 (densité de la bande contact et du pied) acceptée.
- Kept : liens 12/12, handlers 1/1, titres 7/7, figures 13/13. Les WARN restants disent que l'ancien site en ligne n'a pas été rendu à nouveau.
- Dropped : carte Leaflet, mandats non datés, animation d'apparition. Reworded : « Plus d'information » en « Avocats », « Contact » en « Prendre rendez-vous ».
- `.hallmark/compare.html` et `preflight.json` : non produits.
- Build : vert.

## 4. QA et revues
- Captures de l'agent « captures » : 0 erreur console, 0 requête en échec, axe 0 violation, CLS 0 à 0,001, LCP mobile 2,2 s (accueil), aucun débordement.
- Contrôle métier : aucune ALERTE ; code de déontologie https://avocats.be/deontologie (200), aucune police tierce.
- Corrigé en phase 3 : 404 (boutons collés au filet du pied) ; image de partage composée `og.jpg` (1200x630) ; `text-wrap: balance` des Mentions ; raisons des reformulations.
- Hero review et finish review : auto-notations `self`. Jury : non lancé.
- L'ancien site montrait une carte sur la page ; ici il faut suivre un lien.

## 5. Faits manquants et contrôle déontologique
- Placeholders : aucun. Seule mention illustrative : celle du pied KYW.
- Sections absentes faute de source : honoraires, textes par matière, premier rendez-vous, accès et PMR, logo.
- Grep § 9 sur `dist/` : seules des valeurs `%` de CSS et d'URL encodées ; aucune occurrence dans le texte visible.
- À vérifier avec le cabinet : adresse (343 boîte 4 retenue, le site dit 317) ; médiation civile et commerciale (annuaire : familiale) ; GSM de Me Ghesquiere (0475 sur le site, 0495 à la BCE) ; mandats non datés.

## 6. Demande de matériel
- Une photo récente du cabinet ou de sa façade, 1920 px de large au moins : c'est elle qui améliorerait le plus la page (la porte n'est pas identifiée).
- Logo en SVG ; portraits individuels, 1000 px.
- Quelques phrases par matière, la méthode d'honoraires, le déroulement du premier rendez-vous.

## 7. Leçons structurelles
Voir `data/usage/avocats-2/lecons-proposees/andre-ghesquiere.md`.
