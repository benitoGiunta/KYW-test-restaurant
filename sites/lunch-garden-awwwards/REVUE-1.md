# Revue awwwards · Lunch Garden (Jambes) · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant DESIGN.md) : la journée d'ouverture 8 h 30 à 21 h 30 devient une « règle » horaire (jauge colorée Ontbijt / Pannenkoeken / soirs de deal, curseur à l'heure de Bruxelles) qui revient en tête et en pied de chaque page, sur un vert profond, une crème et un grand condensé ; une brasserie ouverte 7 j sur 7, lisible comme une journée.

Scores /10
- Design 8 : palette vert / crème / jaune / corail tenue, titrage condensé massif, jauge signature cohérente sur 5 pages (`home/d-01-hero.png`, `rev1-lg-aw-pl-desktop`). Retranchement : hero 1440 x 900 qui déborde, photo mascottes sur rectangle noir.
- Usabilité 7 : appel 0490 47 59 25 en un geste, menu mobile en `<dialog>` qui se ferme à Échap et rend le focus, lien d'évitement en premier arrêt. Retranchement : état « ouvert » faux les jours de fêtes (F1), tag d'heure qui mord le texte en mobile (F2).
- Créativité 9 : l'horaire comme objet graphique vivant (curseur, bandes, trotteuse, 404 « page fermée » avec règle en pointillés), pas un gabarit.
- Contenu 8 : 0 fait faux en statique (voir « Texte »), prix inconnus honnêtement affichés, aucune invention. Retranchement : « prix en restaurant » répété 19 fois, alts avec notes d'éditeur.
- Technique 7 : 0 erreur console, 0 requête en échec, 0 débordement, 0 contraste insuffisant mesuré, mais CLS mobile 0,10 et 0,09 (> 0,05) et un landmark dupliqué sur toutes les pages.

## Findings

### F1 (majeur)
**F1-1 · État « ouvert maintenant » faux les jours de fêtes** — `src/motion/journee.ts:66-71` (et `regle__maintenant`, lignes 78-84). `ouvert = now >= D && now < F` ne regarde que l'heure, jamais la date, alors que `data/site.ts:34-38` et `donnees.json` (`horaires_feestdagen`) donnent 24/12 et 31/12 8 h 30 à 15 h 30, 25/12 fermé, 1/1 11 h à 20 h. Preuve (horloge simulée Europe/Brussels, texte de `[data-etat]` sur l'accueil) :
- 25/12 12 h : « c'est ouvert jusqu'à 21 h 30 » (réalité : fermé) ;
- 24/12 17 h : « c'est ouvert jusqu'à 21 h 30 » (réalité : fermé depuis 15 h 30) ;
- 01/01 9 h : « c'est ouvert » (réalité : ouvre à 11 h).
Le curseur « maintenant » de la règle est faux de la même façon. Échéance : 24/12 est dans 6 jours. Correction : lire la date à Bruxelles, appliquer une table `feries` (date -> ouverture/fermeture ou fermé) partagée avec `site.ts`, et afficher « fermé aujourd'hui, réouverture le 26 décembre à 8 h 30 » ; masquer le curseur quand fermé.

### F2 (mineurs)
**F2-1 · CLS mobile au-dessus du seuil** — accueil 0,103 / 0,104 et carte 0,086 / 0,086 (CPU x4 + 4G lente, deux passes, `layout-shift` avec `sources`). Accueil : un seul décalage de 0,102 sur `div.hero__texte + div.hero__regle + figure.hero__media` ; carte : 0,084 sur `div.wrap`. Cause probable (non démontrée) : bascule de police, `tokens.css:4-6` en `font-display: swap` sans police de repli ajustée (préchargement présent, `Base.astro:46-48`). Correction : `size-adjust` / `ascent-override` sur un repli Big Shoulders et Figtree, ou `font-display: optional`, puis re-mesurer sous throttling (le commit a0f6af94 n'a pas suffi : mesures postérieures au build). Seuil du prompt : 0,05.
**F2-2 · Deux `contentinfo` sur chaque page** — axe `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages x 2 largeurs : `footer.pied` (`components/Footer.astro:6`) et `footer.kyw-footer` du paquet. Correction : transformer `footer.pied` en `div` (ou `section aria-label="Contact"`), conserver le pied KYW comme seul `contentinfo`.
**F2-3 · « 8 h 30 » avec espaces sécables dans le HTML statique** — `site.ts:32,35,37,58` etc. (le JS utilise bien U+00A0). Preuve : `/reservation/` desktop et mobile, titre « CHAQUE JOUR, 8 H 30 À 21 / H 30 » coupé avant « H 30 » (`rev1-lg-aw-pl-desktop` rangée 2, `pl-mobile`). Correction : U+00A0 dans chaque heure (`8 h 30`, `21 h 30`) des données statiques et des titres.
**F2-4 · Alts qui exposent des notes d'éditeur** — `src/lib/photos.ts:29,32,47` : « (légende à confirmer) » est lu par les lecteurs d'écran et publié dans le HTML (`carte/`, photo de la section « Classiques belges »). Correction : alt neutre sans note (« Assiette garnie sur une table en bois ») et garder l'incertitude en commentaire de code.
**F2-5 · Étiquette d'heure de la règle sur le texte, en mobile 390 px** — `/reservation/` : le tag « 13 h 45 » recouvre la dernière ligne du chapeau (« personnes réservent. ») ; `/histoire/` : il touche le bas du h1 « 1966 » (`rev1-lg-aw-pl-mobile`, colonnes 1 et 4, rangée 1). Correction : réserver une marge haute à `.regle` sous le chapeau (au moins la hauteur du tag, ~28 px) dans `site.css` pour `.hero .regle` mobile.

### F3 (finition)
- **F3-1** Hero accueil 1440 x 900 : « Appeler le restaurant » et « Voir la carte » à cheval sur le bord bas, photo coupée (`home/d-01-hero.png`). Réduire l'espace sous le wordmark ou la hauteur de la règle de ~60 px.
- **F3-2** « prix en restaurant » x 19 sur `/carte/`, en 12 px gris (`.plat__note`) : bruit monotone alors que l'intro de page le dit déjà. Ne garder le libellé que sur les plats à prix connu (vide sinon) ou une seule note par groupe.
- **F3-3** Images sous-résolues à 1440 : steak 316 px natifs pour 437 affichés, couple idem, amis 518 pour 788 (66 à 72 %) ; mobile carte 312 pour 358 (87 %). Régénérer des variantes plus larges depuis les originaux 1800 px.
- **F3-4** Motif répété sur `/carte/` : étiquette corail (« Dès 8 h 30 », « Midi et soir ») + titre + traduction en italique sous chaque h2, cinq fois de suite ; casser la série (une section sans étiquette). Visuel des mascottes Lunchies sur rectangle noir dans une section crème (`carte/m-05`) : lui donner un cadre sombre assumé ou le détourer.
- **F3-5** `/histoire/` annonce « un dépôt de bilan en janvier, une reprise partielle par CIM Capital (à confirmer) » sur le site de la marque : sourcé (Wikipédia via recherche), non inventé, mais sensible pour un client ; à faire valider par l'humain avant toute présentation au restaurant.
- **F3-6** Dates 1966 / 1993 / 2025 en 12-14 px sur `/histoire/` desktop : lisible mais frêle face aux 160 px du titre.

## Texte et exactitude (méthode : texte extrait des 5 `dist/*.html` confronté à `donnees.json` et `dossier.md`)
Adresse, téléphone `tel:+32490475925`, horaires, jours fériés, prix (18,99 / 6,99 / 9,99 / 3,50 / +3 / +6 / XXL +3), Kids Avonden « par tranche d'achat de 15 € », Pannenkoeken 14 h 30 à 17 h, moules « en saison », histoire (1966, 1993, 2025 à confirmer), valeurs, équipements, groupes dès 15 personnes et −10 % : tous conformes. Réservation : formulaire `mailto:info@lunchgarden.be` libellé comme adresse générale de la marque, lien groupes `lunchgarden.be/nl/groepen` conforme ; aucune donnée inventée, aucun avis. 0 tiret cadratin, vouvoiement, ponctuation française correcte, mention « Maquette KYW, certaines données sont illustratives. » + logo KYW + `noindex, nofollow` sur les 5 pages (conforme au prompt § 3.3), `lang="fr"`, un h1, JSON-LD `Restaurant` avec adresse et horaires généraux, title / description / OG uniques, liens internes tous en 200 (accueil, carte, histoire, reservation, 404.html, og.png, favicon, sitemap).

## Corrections apportées au QA (faux positifs, ne pas corriger)
- 404 « contraste 4,36:1 » et « cible 128 x 20 » : mesurés sur la réponse brute de `serve.mjs`, pas sur `404.html`. La vraie 404 (« Cette page est fermée », règle en pointillés) a h1, title, lang, noindex, 0 violation axe sérieuse, 0 contraste insuffisant (calcul sur chaque nœud de texte, accueil, carte, reservation, 404.html à 1440 et 390 px).
- « Lien d'évitement en premier : non » : le premier arrêt de Tab est « Aller au contenu » (`#main`).
- « Pas de sitemap » : `sitemap-index.xml` et `sitemap-0.xml` existent ; l'absence de `robots.txt` est neutre pour des pages `noindex`. « Phrase répétée 8 h 30 21 h 30 » : horaire d'en-tête et de pied, voulu.
- Couverture : `histoire/`, `reservation/` et `404.html` n'étaient pas capturées par le QA ; elles l'ont été ici (captures ciblées 1440 et 390, axe + débordement + console + cibles + contraste sur 5 pages x 2 largeurs).

## Mesures de contrôle (build `dist/lunch-garden/awwwards/` identique à `sites/.../dist`, postérieur à `src/`)
Console 0 et requêtes en échec 0 sur 10 pages-largeurs ; débordement horizontal 0 ; cibles < 24 px 0 ; axe : seule violation `landmark-no-duplicate-contentinfo` (moderate) ; contraste texte : 0 nœud sous 4,5 / 3 ; reduced-motion et opacité 0 : aucun texte caché (QA) ; menu mobile ouvert au toucher, fermé à Échap, focus rendu au bouton « Menu ».

## Ce qui est bien (à ne pas casser à la révision)
1. La règle horaire vivante comme signature : jauge, bandes, curseur, trotteuse, version « fermée » en pointillés sur la 404 ; elle est le site.
2. L'honnêteté du contenu : prix inconnus affichés comme tels, photos créditées « Lunch Garden » et jamais présentées comme celles de Jambes, formulaire `mailto` qui dit ce qu'il fait.
3. Mobile pensé : wordmark empilé, graduations allégées (11, 13, 15, 17), boutons pleine largeur, menu plein écran à gros titres.
