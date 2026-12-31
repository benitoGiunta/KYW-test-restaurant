# Revue raw-skills · Yummy Ramen · passe 1

Verdict : A_CORRIGER (0 F0, 6 F1, 8 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la carte papier numérotée du comptoir (numéros, lettres des menus, bandes verticales, anneau rouge du logo) devient la structure du site.

## Scores /10
- Design : 6. Identité tenue (encre, or, anneau rouge), mais le h1 se perd sur la photo et le disque vide « bol » fait brouillon.
- Usabilité : 5. Le filtre de la carte, interaction signature, ne change rien à l'écran.
- Créativité : 6. Le numéro comme fil conducteur est propre au restaurant ; l'accueil n'a qu'une photo et beaucoup d'aplats de texte.
- Contenu : 6. 89 lignes de carte reprises de `donnees.json`, mais citation sans source, « ramen + vegan » et textes de remplissage.
- Technique : 7. Build OK, 0 erreur console, 0 lien interne mort, commande en ligne en 200, CLS 0, LCP mobile 1,0 s ; 1 violation axe « serious » et débordement à 320 px.

Mesures : 5 pages (dont `404.html` réel) aux largeurs 320, 390, 768, 1440 et 1920 ; journaux `.logs/yr-raw-p1-{mesure,cible,contraste}.log`. Les numéros absents d'une capture pleine page sont un artefact de `animation-timeline: view()`, non compté. Mouvement réduit : aucun élément à l'opacité 0.

## Findings

### F1 (majeurs)
1. **Filtre Végétarien / Épicé sans effet visible.** `src/pages/carte.astro:24-31` et script (lignes 93-118). Au clic en haut de page : 0 ligne filtrée à l'écran à 1440 comme à 390 (première ligne à y = 1440 et 1356 px), la section « à la une » ne bouge pas. Attendu : après un filtre, amener la liste à l'écran (ou placer le filtre en tête de `.planche`, collant) et annoncer le nombre de résultats (`aria-live`).
2. **h1 illisible sur la photo.** `src/styles/global.css:108` (`margin-right: -18vw`). « Ramen » or sur bouillon orange : 31 % du fond sous 3:1 à 1440, 39 % à 1280, 24 % à 390 (zone de recouvrement). À 1280 le « n » disparaît presque. Attendu : réduire le chevauchement pour que le mot reste sur fond brun, ou assombrir le bord gauche du disque.
3. **Citation attribuable à tort à Google.** `src/pages/index.astro`, section `.avis` ; `src/data/site.js` (`extraits` perd le champ `source`). « Un régal, de nouveau ! Livraison rapide. » est un avis Takeaway (yummyramennamur.be, 04/05/2026) affiché sans auteur ni source, juste au-dessus de « 4,4 sur 5 sur Google ». Attendu : « Avis Takeaway, mai 2026 » sous la citation, note Google visuellement séparée.
4. **« ramen + vegan » ne veut rien dire.** Accueil, menu D (`src/pages/index.astro`, `menus__ramen`). Attendu : « ramen + accompagnement vegan ». Les quatre autres sous-titres répètent le titre (« Gyoza / ramen + gyoza ») : les supprimer ou n'écrire la formule qu'une fois.
5. **Disque vide marqué « bol » : ressemble à un emplacement d'image oublié.** Le bol, `.anneau__bol` (`src/pages/esprit.astro`, `global.css:189`), visible à 1440 et 390. Attendu : y mettre la photo de ramen du restaurant (`01-ramen-signature.jpg`) ou retirer le disque et garder les trois étapes.
6. **Menus en défilement horizontal au téléphone : inaccessible au clavier et coupé.** axe `scrollable-region-focusable` (serious) sur `ol.menus__grille` à 390 ; « Kara-age » tronqué en « Kara-a » (`global.css:276`). Attendu : liste verticale sous 760 px (cinq lignes A à E).

### F2 (mineurs)
7. **Débordement horizontal à 320 px.** Accueil (scrollWidth 329 : h2 des menus, `.menus__prix`) ; Infos (336 : h1, `.infos-ouverture__appel`, `.telephone`). Attendu : corps fluides et `min-width: 0`.
8. **Deux landmarks `contentinfo` sur les 5 pages** (axe `landmark-no-duplicate-contentinfo`). `src/layouts/Base.astro`, `<footer class="pied">` + `kyw-footer`. Attendu : passer le pied du site en `<div>` ; ne pas toucher au paquet KYW.
9. **Accueil à 1024 × 768 : le bol passe sous la ligne de flottaison.** Scène de 1192 px, photo à partir de y = 631, moitié droite vide au-dessus (`global.css:241-244`). Attendu : deux colonnes jusqu'à environ 900 px, ou disque plus petit à côté du titre.
10. **Points de conduite à moitié tracés au repos.** `src/styles/mouvement.css` (`animation-range: entry 20% cover 30%`) : sur la carte à 1440, 6 des 18 traits visibles sont partiels, réduits à « — » ou « · » avant le prix. Attendu : tracé terminé à l'entrée de la ligne (`entry 100%`).
11. **Remplissage et phrases de coulisses.** Le bol : « c'est ce que la maison met en avant. Le reste se lit dans le bol. » Accueil : « Ce sont les trois premiers numéros de la carte. Les suivants y ajoutent porc, poulet frit, crevettes ou tempura de légumes » (tautologique, et la suite contient aussi udon, vegi, takoyaki, curry, enfant) ; « tout tient sur une page ». Infos : « Le numéro 26 de la rue », « Le bol vient à vous ». Accueil, signature : le nom est dit trois fois (surtitre, h2, ligne). Attendu : couper ou remplacer par un fait du dossier.
12. **Infos pratiques incomplètes ou incohérentes.** Paiement (Visa, espèces, sans contact, donné par le site client) absent. Le pied dit « lundi fermé » sans « sauf jours fériés » (`site.js`, `horairesLigne`), contrairement à la page Infos. Le « plan stylisé » (un trait pointillé et les coordonnées « 50,46557° N ») n'aide pas à venir : le retirer ou le remplacer par un repère utile établi.
13. **Bol en pierre absent.** Le site client l'annonce (« RAMEN • MENU • BOL EN PIERRE ») et `donnees.json` le liste en spécialité ; 0 occurrence dans le `dist/`. Attendu : une mention sur Le bol, sans prix ni plat inventé (la carte n'en donne pas) ; pas la photo 05.
14. **Fautes reprises de la carte.** `/carte/` : « Mochi glace » (glacé), « Salade d'algue » (d'algues), « Porc 2 pc » et « Tofu 2 pc » à côté de « (2 pcs) ». Accueil : « Chaque set » (« Chaque menu »). Attendu : normaliser dans `propre()` de `site.js`.

### F3 (finitions)
15. Le bol s'ouvre sur une photo de tempura d'aspect banque d'images (bien marquée « illustration ») : la photo de ramen du restaurant convient mieux au titre.
16. Carte à 1440, « à la une » déséquilibrée : deux petits blocs de texte (18 puis 17, ordre inversé) de part et d'autre de deux disques.
17. Téléphone : en-tête sur deux rangées (105 px) plus CTA collant, environ 1/4 de l'écran à 360 × 640.
18. JSON-LD : `aggregateRating` reprend une note Google (à retirer), `url` change à chaque page, ni `image` ni `menu` (`Base.astro`).
19. À vérifier sur la carte imprimée : « Saké Junmai Ginko » (Ginjo ?), « Bière Fugushima ».

## Ce qui est bien (à ne pas casser)
- La carte complète en HTML : numéros, lettres, prix de `donnees.json`, index par famille, dépliants qui remplacent l'image JPEG du site actuel.
- L'identité tirée du restaurant (bandes verticales, numéros tamponnés, anneau rouge, papier et encre) et le téléphone en très grand sur Infos.
- La base technique : 0 erreur console, 0 lien mort, CLS 0, contenu visible en mouvement réduit, mention, pied KYW et `noindex` sur les 5 pages, photos d'illustration signalées.
