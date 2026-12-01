# Revue awwwards · Toque & Chez Vous · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site sombre et éditorial de chef privé, où un fil rose pointillé (le liseré de la veste) court au bord gauche de la page et s'allume étape par étape, avec titres en serif fin dont un mot passe en italique rose.

Scores /10
- Design 7,5 : palette noir et rose tenue, photos pro bien cadrées (planche home, `.wall` 1440), typographie soignée ; l'histoire laisse de grands vides et un corps de texte petit (14 px environ).
- Usabilité 7 : navigation claire, devis en un clic (Fillout, tel, mailto), menu mobile fonctionnel ; rail horizontal mobile non focalisable au clavier, adresse contradictoire.
- Créativité 7,5 : le fil de lecture est une vraie idée tenue sur les 5 pages (aussi plafonné à 40 % sur la 404) ; le mot italique rose dans chaque h1 est une formule répétée.
- Contenu 7 : fidèle au dossier (menus, tarifs des fêtes, atelier, parcours), aucune invention ; un libellé d'adresse non prouvé, quelques tournures bancales.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement de page, LCP mobile 2,2 à 2,35 s (QA), CLS 0, noindex et mention KYW partout ; 1 violation axe sérieuse à 390/768.

## Méthode et couverture
QA-revue1 ne couvrait que accueil, carte et une « 404 » qui est la réponse brute de `serve.mjs` : les constats 1 et 2 du QA (contraste du pied, cible 128x20) viennent de cette fausse 404 et sont **écartés** (vraie `/404.html` mesurée : 0 violation de contraste, 0 petite cible). Le constat 3 (`keyboard.stuck` sur carte) est un faux positif connu (lecons/commun.md). Le constat 4 (robots, sitemap) est un faux positif sous `base` (sitemap-index.xml présent dans le dist).
Mesures propres (serveur sur le port 4781, arrêté) : axe-core de node_modules sur 5 pages (accueil, carte, histoire, reservation, 404.html) x 1440, 768 et 390 px après défilement par pas de 300 px ; console, requêtes, débordement, balises, JSON-LD, alt, extraction du texte du `dist/` comparée à `donnees.json` et `dossier.md` ; 5 captures d'élément relues (rail `.wall` 390 et 1440, reservation 1440 et 390, histoire 1440) en plus des 3 planches du QA ; liens internes et externes listés (pages, og.png, favicon : 200).
Limites : contraste des liens à soulignement en `background-image` non mesuré nœud par nœud (axe : « à vérifier » 7 à 23 nœuds par page, aucun échec détecté par mon calcul sur fond uni) ; LCP non remesuré (valeurs du QA reprises) ; transitions et hovers lus sur les planches du QA seulement.

## Findings (triés par gravité)
Aucun F0 : build OK (QA), 0 erreur console, 0 lien interne mort, 0 donnée inventée, 0 débordement, 0 violation axe critique, mention + logo KYW + noindex présents sur les 5 pages.

**F1-1 · Adresse rattachée à La Salle sur Demande sans preuve (T-faux possible)** · `src/pages/reservation.astro:35` (`{r.salle.name}<br />{r.street}…`), `src/data/site.ts:29`. Preuve : la page `/reservation/` affiche « Adresse : La Salle sur Demande, 13, Chaussée de Dinant, 5530 Spontin » alors que le pied de page de toutes les pages attribue la même adresse à « Toque & Chez Vous ». Le dossier ne donne que « Adresse du site : 13, Chaussée de Dinant, 5530 Spontin » (donnees.json lignes 8-13, aucune adresse propre à la salle) et signale une adresse BCE différente (Chaussée de Liège 966, Namur). Correction : retirer `salle.name` de la ligne Adresse (ou la libeller « Adresse indiquée sur le site du chef ») ; garder une seule attribution, cohérente avec le pied de page.

**F1-2 · Rail horizontal mobile non atteignable au clavier** · `src/styles/base.css:213` (`.wall__strip` en flex `overflow-x: auto` sous 900 px), `src/pages/index.astro:48`. Preuve : axe `scrollable-region-focusable` serious à 390 et 768 px sur l'accueil (script maison, 0 à 1440 px), capture `.wall` 390 : seule la première carte et un bout de la deuxième sont visibles. Correction : ajouter `tabindex="0"`, `role="region"` et `aria-label="Les trois formules"` sur la liste défilante (ou empiler les trois cartes sous 600 px).

**F2-1 · Légende du pied de page fautive** · composant de pied (`Sur devis : pas d'horaires d'ouverture. Spontin accueille jusqu'à 40 personnes.` sur les 5 pages). Preuve : texte extrait du `dist/` ; une commune n'accueille pas 40 personnes, c'est la salle. Correction : « La salle de Spontin accueille jusqu'à 40 personnes. »

**F2-2 · Renvoi à un PDF inexistant sur le site** · `src/data/donnees.json:88` et `:111` : « (suite dans le PDF) » (Découverte B walking dinner, BBQ Découverte) sur `/carte/`. Aucun PDF n'est lié. Correction : retirer la parenthèse et finir sur « … » ou « et d'autres plats selon le devis ».

**F2-3 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages** : deux `footer` (pied du site `.foot` et pied KYW). Correction : donner `role="presentation"`/changer en `div` le conteneur du pied du site si le composant KYW doit rester `contentinfo`, sans repeindre le bandeau KYW.

**F2-4 · Formule du mot italique rose répétée dans chaque titre de page** (« Le chef vient *chez vous.* », « Les *menus* », « Le *chef* », « Votre *devis* », « À *votre table.* ») : motif « un mot coloré dans un titre » du catalogue slop. Preuve : planches home, carte, captures reservation et histoire. Correction : le réserver au h1 de l'accueil et à la citation ; titres des pages intérieures en romain.

**F2-5 · Histoire : page maigre et petite** · captures histoire 1440 : corps de texte 14 px environ sous un lede plus gros, « Le parcours » en liste de cinq noms sans contenu, « Ce qui compte » en 4 lignes dans un grand aplat clair, colonne gauche vide. Correction : texte courant à 17-18 px, resserrer les sections vides ; ne rien inventer (le dossier ne donne pas plus).

**F3-1** · « Tarif sur devis » répété 15 fois sur `/carte/` : une phrase d'introduction suffit, ne l'afficher qu'au premier bloc de chaque formule.
**F3-2** · « Mises en bouche (1) », « (2) » : chiffre entre parenthèses opaque ; écrire « 1 mise en bouche » / « 2 mises en bouche ».
**F3-3** · Apostrophes droites dans le contenu de la carte (« l'huile », « l'ail », « d'olive ») contre des apostrophes courbes ailleurs : uniformiser en ’.
**F3-4** · Dates en dur : « Prochaine session mardi 8 décembre à 18h » (carte) et « juillet 2025 » (ok, du dossier) ; la session sera périmée après le 8/12 ; prévoir la formulation « session de décembre » ou la marquer datée de la maquette.
**F3-5** · Rail de formules mobile sans indication de défilement (aucun bord d'aperçu au-delà de 15 % de la deuxième carte, pas de pagination) ; à traiter avec F1-2.
**F3-6** · `sitemap-index.xml` publié alors que toutes les pages sont `noindex, nofollow` : sans effet (conforme au prompt de variante), à ne pas corriger si le gabarit l'impose.

## Ce qui est bien (à ne pas casser)
1. Le fil rose du bord gauche : cohérent avec la veste du chef, il porte la hiérarchie sur 5 pages sans masquer le texte (accueil, carte, 404 plafonnée).
2. Fidélité au dossier : menus, prix des fêtes (58/72/82 €), atelier 75 €, paniers 25 €, parcours du chef, citation, Fillout, tel, e-mail, réseaux conformes ; « sur devis » honnête, aucun avis, horaire ni chiffre inventé ; alt descriptifs et JSON-LD avec adresse et sans horaires fictifs.
3. Technique propre : 0 erreur console, 0 requête en échec, aucun débordement à 390, 768 et 1440, un seul h1 par page, `lang="fr"`, lien d'évitement, meta et OG uniques, vraie 404 designée, noindex et mention KYW partout, LCP mobile sous 2,5 s.
