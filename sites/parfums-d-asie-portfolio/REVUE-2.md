# Revue portfolio · Parfums d'Asie · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une ardoise de restaurant de quartier (fond brun-noir, capitales serrées, numéros de plats en corail) dont la carte de 116 plats se consulte et se réécrit par un champ « Un numéro, un plat », désormais aussi sur `/carte/`.

Preuves : fraîcheur vérifiée (src 19:08, REVISION-1 19:09, dist 20:16, QA-revue2 et planches 20:21 : captures postérieures au dist, réutilisées). Planches `.shots-parfums-d-asie-portfolio-revue2/{home,parfums-d-asie-item,404}/planche.png` ouvertes ; 4 scripts maison via `scripts/q.sh` (axe-core de node_modules, 7 pages x 1440/390/320 : console, requêtes, scrollWidth, badges, footers, h1, noindex, mention KYW ; mesure Range des mots géants pendant un défilement à la molette ; recherche sur `/carte/` à 1440 et 390 ; captures du plat 59B et de `/salle/` à 390) ; contrôle des 187 liens locaux du `dist/` ; grep Python des textes. Serveur local port 4931 (PID noté, tué).

Scores /10
- Design 7 : badge corrigé, mots géants tenus ; héros desktop toujours à moitié vide (F2-6 refusé) et le placeholder du champ est rogné (« TH- »).
- Usabilité 8 : recherche présente sur `/carte/` (« canard » : 14 plats sur 116 ; « 59 » : 3 ; « zzzz » : état vide ; effacement : liste complète), 0 débordement à 1440 et 390.
- Créativité 7 : la signature « la carte se réécrit » existe maintenant sur la page où l'on cherche un plat ; le reste reste très proche du gabarit.
- Contenu 7 : faits inchangés et conformes ; adresse, menu thaï (n° 59 à confirmer) corrigés ; la voix « site de la maison » subsiste (F3).
- Technique 8 : 7 pages x 3 largeurs, 0 erreur console, 0 requête en échec, 0 lien mort sur 187, un `h1` et `lang="fr"` partout, noindex, mention KYW sur les 7 pages ; axe : 0 critique, 0 grave, 1 modérée (région) ; LCP mobile 1,1 s, CLS 0 (QA-revue2).

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constat | état |
|---|---|---|---|
| F1-1 | badge « thaï » hors pastille | 18 badges, 0 `text-indent` non nul (accueil et carte, 1440/390/320) ; capture `pda-rev2-59b-390.png` : « THAÏ » dans sa pastille à droite du nom ; planches carte : lisible à 390 | confirmé |
| F2-1 | champ de recherche sur `/carte/` | `#cherche-champ` présent ; 14 plats sur 116, 3 pour « 59 », état vide, retour à la liste complète, 0 erreur console, à 1440 et 390 | confirmé |
| F2-2 | menu thaï cite le n° 59 | `/formules/` et accueil : « le n° 59 de la carte (libellé à confirmer) » | confirmé |
| F2-3 | adresse sur `/reservation/` | « Rue Patenier 11, 5000 Namur » puis « Quartier de Salzinnes. », plus de doublon collé | confirmé |
| F2-4 | « Banquettes » rogné à 390 | mesure Range pendant le défilement : bord droit max 374 px (accueil) et 351 px (`/salle/`) pour 390 ; 323 px à 360 (accueil et salle, `/salle/` 360 : 323 < 360). Les « 409 » des boîtes `li` sont des boîtes qui dérivent, pas du texte (commentaire base.css:142) | confirmé (tient à 390 et 360 ; à 320, 323-339 px : voir F3-8) |
| F2-5 | axe : landmarks, region, aria, headings | `landmark-no-duplicate-contentinfo` disparu ; `aria-label` des numéros : 0 ; ordre h1 > h2 > h3 correct sur l'accueil et la carte ; MAIS `region` reste (nœud différent) : voir F2-7 | partiel |
| F2-6 | héros desktop vide | non modifié, refus motivé (choix de DA du gabarit) | refus maintenu, reste ouvert |

## Findings (restants)

### F2 (mineur)
- **F2-7 · Nouvelle violation axe `region` (modérée) sur les 7 pages.** En passant `<footer>` en `<div>` (Footer.astro), le contenu du pied du site (`<div class="stack"><p class="footer__nom">…`, adresse, téléphone, e-mail, liens) n'est plus dans aucun landmark : axe `region:moderate:1` à 1440, 390 et 320 sur chaque page (mesure `pda-rev2-b`). Correction : envelopper ce bloc dans `<nav aria-label>`/`<section aria-label="Coordonnées">` ou `role="region" aria-label="Coordonnées"` (comme `.etat`), sans recréer de `contentinfo`. Le bandeau `.etat` n'est plus signalé.
- **F2-6 (maintenu) · Héros desktop à moitié vide.** `d-01-hero` de l'accueil : colonne droite sans image au-dessus de la ligne de flottaison alors que le dossier fournit 8 photos de salle. Refus du réviseur acceptable pour la publication (F2 de direction artistique), à reprendre si du budget reste.

### F3 (finition, non traités par la révision, inchangés)
- **F3-1** Méta-description de l'accueil à 173 caractères (`site.ts:100`, cible 160).
- **F3-2** Voix « site de la maison » : `/carte/` (chapeau du héros, visible dans `d-01-hero`), `/histoire/`, `/formules/` ; « message à la maison », « Écrire à la maison » sur `/reservation/`.
- **F3-3** `/formules/` : bloc Groupes qui répète « Anniversaire, dîner d'affaires » ; `/salle/` : « repas en famille, entre amis » absent du dossier (le dossier cite anniversaire et dîner d'affaires).
- **F3-4** Formats d'heure mélangés : « 11:30 à 14:30 » (tableaux), « 17h30 à 23h00 » (formulaire), « 23H00 » (bandeau).
- **F3-5** Apostrophes mixtes (« Hors d'œuvres » droite contre « hors-d’œuvres » courbe ; « D'ASIE » du `<title>`/héros).
- **F3-6** `max="20"` couverts arbitraire sur `/reservation/`.
- **F3-7 (nouveau)** Placeholder du champ de recherche rogné (« 40, CANARD, NOUILLES, TH- ») à 1440 (`pda-rev2-carte-1440.png`) et à 390 (planche carte `m-01`) : raccourcir à « 40, canard, nouilles » ou élargir le champ.
- **F3-8 (nouveau)** À 320 px (hors cibles 390/360/1440), `scrollWidth` = 348 sur accueil, `/formules/`, `/reservation/` (`.etat__piste`, `.petite-cap` et un `li` dépassent) et « Banquettes » atteint 323 px ; non bloquant, à traiter seulement si 320 px est une cible.
- Contraste : 2 à 15 nœuds « incomplets » `color-contrast` (fonds en fondu), non confirmés ; le 4,36:1 de `.kyw-footer__note` du QA sur la 404 brute n'est pas reproduit sur `404.html` réel (axe : aucune violation de contraste).

## Contrôles passés
Build OK (7 pages, QA) ; mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur 7 pages ; `robots` = `noindex, nofollow` (conforme au prompt de variante) ; robots.txt, sitemap et `404.html` présents dans `dist/` (WARN de l'audit = faux positif connu) ; titres et descriptions uniques ; 116 plats et prix inchangés depuis la passe 1 (aucun texte de données modifié hors F2-2/F2-3) ; 0 tiret cadratin.

## Ce qui est bien (à ne pas casser)
1. La carte à retrait suspendu avec badges dans leurs pastilles et le champ « Un numéro, un plat » désormais sur `/carte/` et l'accueil.
2. L'honnêteté du contenu : « à confirmer » là où la source est faible, formulaire mailto qui dit ce qu'il fait, rien d'inventé.
3. La tenue technique : 0 débordement à 1440 et 390 sur 7 pages, LCP mobile 1,1 s, CLS 0, JSON-LD et barre mobile Réserver / Appeler / Menus.
