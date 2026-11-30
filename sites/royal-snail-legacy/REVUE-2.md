# Revue legacy · The Royal Snail / La Table du Royal Snail · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : annuaire d'hôtel en sept pages, papier crème et encre brune, serif de titre, photo plein cadre et barre fixe « Réserver une table / une chambre » ; sobre, net, sans signature propre à la maison.
Scores /10 :
- design 7 : hiérarchie et rythme inchangés (`home/planche.png`), chiffres décoratifs retirés de « Quatre portes, une maison » ; palette toujours prudente.
- usabilité 8 : 0 débordement (`scrollWidth` = fenêtre sur 7 pages × 390 et 1440), cibles hors lien en ligne toutes ≥ 24 px, burger et barre fixe fonctionnels (`m-01-hero.png`).
- créativité 5 : toujours aucun élément propre à la maison (F3-3 non traité, hors périmètre de la révision).
- contenu 8 : 0 fait faux, 0 invention non marquée ; JSON-LD conforme à `donnees.json` (adresse, tél., geo, horaires, réseaux) ; wellness sans phrase d'attente interne.
- technique 9 : build 7 pages, 0 erreur console, 0 requête en échec, 0 violation axe sur 7 pages × 2 largeurs, JSON-LD sur 7/7, LCP mobile 0,98 à 1,03 s, CLS ≤ 0,001.

Preuves : `QA-revue2.md` (planches accueil, nos-chambres, 404 brute) ; mesure Playwright + axe-core complète par mes soins sur les 7 pages (dont `404.html` réelle) à 1440 et 390 px, journal `.logs/rs2-mesure.log`, captures pleine page wellness, séminaire, contact, 404 (scratchpad `rs2-shots/`). Fraîcheur : `dist` (21:51:44) postérieur au dernier fichier de `src` (21:51:42) ; captures du QA (21:57) postérieures au `dist` : réutilisées.

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| F1-1 JSON-LD | confirmé | `ld+json` = 1 sur chacune des 7 pages ; JSON valide, `@type` Restaurant, Avenue de la Plante 23 5000 Namur, +32 81 57 00 23, geo 50.4557666 / 4.8620807, 9 plages : lundi et mardi 19-21, mercredi à vendredi 12-14 et 19-21, samedi 19-21, pas de dimanche (identique à `horaires`) ; `sameAs` Facebook et Instagram présents dans `donnees.json` ; `servesCuisine` issu de `type_cuisine` |
| F2-1 double contentinfo | confirmé | `<footer` = 1 par page ; axe 0 violation sur 14 mesures |
| F2-2 cibles < 24 px | confirmé | 0 lien < 24 px à 390 px ; à 1440 px 3 liens de 21 px (« Voir la carte » accueil, « Ouvrir la réservation » chambres, carte wellness), tous en ligne dans un paragraphe, donc exemptés par WCAG 2.5.8 |
| F2-3 bloc table répété | confirmé | `schedule ruled` = 1 sur accueil, La Table, contact, 0 ailleurs ; TableNote rendu sur chambres, wellness, séminaire (`1440-wellness_.png`, `1440-seminaire_.png`, `390-seminaire_.png`) : une phrase, lien vers `#reserver` (ancre présente, 1 occurrence) ; contact : un seul bloc d'horaires (`1440-contact_.png`) |
| F2-4 compteur 01-04 | confirmé | `counter(ix` = 0 dans `page.css` ; plus de chiffres sur les rangées (`home/d-04-scroll.png`) ; restent deux déclarations `counter-reset` / `counter-increment` inertes (F3-6) |
| F2-5 wellness | confirmé | « Horaires et conditions d'accès : renseignements auprès de l'hôtel, +32 81 57 00 23 », champ `data-placeholder` conservé, téléphone du dossier, aucune procédure inventée (`1440-wellness_.png`) |

Pages : 200 sur les 7 URL, 0 lien interne mort. Mention « Maquette KYW, certaines données sont illustratives », logo KYW unique et `noindex` présents sur 7/7 ; un seul `h1`, `lang="fr"`, 0 image sans alt. 404 réelle : designée, h1, boutons accueil et carte, axe 0 violation (`1440-404_html.png`).

## Findings restants (aucun F0, F1 ni F2)
**F3-1 · h1 de l'accueil « Le Royal Snail, hôtel et table à Namur »** (`src/pages/index.astro`) alors que le nom partout ailleurs est « The Royal Snail ». Non traité, hors périmètre. Correction : « The Royal Snail, hôtel et table à Namur ».
**F3-2 · Carte du hero collée à la barre fixe** (4 px à 1440 × 900 en passe 1) et en-tête sur deux rangées de 182 px : non traité, non remesuré. Correction : `margin-bottom` 1,5 rem sous la carte.
**F3-3 · Aucun élément propre à la maison** (escargot, couronne, rivière). Non traité ; assumer le sobre ou filigrane typographique.
**F3-4 · 3 mises en bouche** contre 4 annoncées par le dossier : suit `donnees.json` ; à mentionner dans RAPPORT.md.
**F3-5 · Libellés de prix incohérents sur le séminaire** : « Prix à la demande » (forfait journée) et « Prix sur demande » (deux autres), `seminaire/` capture 1440. Correction : une seule formule.
**F3-6 · CSS mort** : `counter-reset: ix` et `counter-increment: ix` subsistent (`src/styles/page.css:85-86`). Correction : les supprimer.

Écarts du QA non retenus : « 404 : color-contrast serious » (4,36:1) vient de la réponse brute de `serve.mjs` ; `404.html` réelle = 0 violation. `skipLinkFirst: false` = faux positif connu (premier arrêt « Aller au contenu »). WARN sitemap/robots et phrases d'horaires « répétées 3 fois » (accueil, La Table, contact) : attendus (maquette noindex, horaires légitimes sur ces trois pages). 11 « à revoir » de contraste sur l'accueil : texte muted à 5,84:1, pied KYW à 5,49:1.

## Conformité (critères PUBLIABLE)
Build OK · 0 erreur console · 0 requête en échec · 0 lien mort · 0 fait faux · 0 invention non marquée · 0 débordement · 0 violation axe (critique ou autre) · mention, logo, noindex présents. Non refait : sloplint `--render` (faux positif connu sur Base.astro), reduced-motion (QA : 0 élément caché), capture de TableNote sur chambres à 390 px vue seulement par la planche du QA.

## Ce qui est bien (à ne pas casser)
1. Hero terrasse pleine largeur avec un seul bouton plein par zone ; TableNote sobre qui renvoie vers La Table sans la vendre sous chaque page.
2. Données irréprochables (19 plats, 2 menus, 8 chambres, horaires) et JSON-LD généré depuis `horaires`, donc cohérent avec la page.
3. Mobile pensé : menu Popover, barre collante, rangées à prix aligné, 0 débordement à 390 px.
