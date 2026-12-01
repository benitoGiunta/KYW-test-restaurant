# Revue portfolio · Toque & Chez Vous · passe 3
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 8 F3)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un mur de flyers collés (aplats fuchsia, lilas, jaune, étiquettes de titre noires en serif italique, texte mono « photocopie ») ; l'identité tient, la révision n'a rien cassé.

Base de la revue : `dist/` (13:34:16) postérieur à `src/` (`find -newer` vide) et à REVISION-2 (13:34:04). `QA-revue3.md` n'existe pas pour cette variante : le dossier `.shots-toque-chez-vous-portfolio-revue3` ne contient que l'accueil (axe 0, 0 erreur, LCP mobile 1004 ms, CLS 0, 0 débordement, 0 cible < 24 px, 0 texte caché en reduced-motion) ; `shoot` a échoué sur /menus/ et la 404 (« browser has been closed »). J'ai donc ouvert la planche des captures d'accueil (hero, défilements, hover, focus, pied) et complété sur mon propre serveur (port 4794, PID 20646, arrêté par `kill`) :
- un script maison unique : 8 pages × 1440, 1024, 390 et 360 px (32 cas, après défilement par 300 px et repos de 2,5 s) : axe-core complet, console, requêtes en échec, `scrollWidth`, h1, `lang`, noindex, mention maquette, nombre de `<footer>`, bas des descendants de `main` contre le bas de `main` ;
- `404.html` réel du site à 1440 et 390 ; liens et ressources de toutes les pages de `dist/` (38 chemins internes, tous testés sur le serveur) ;
- LCP/CLS mobile sous CPU x4 et 4G (3 passes) sur /devis/ et /menus/ ;
- capture de /devis/ à 1440 et 390 (planche) ; texte des 7 pages extrait de `dist/` et confronté à `dossier.md` / `donnees.json`.

## Vérification de la correction annoncée en REVISION-2

| id | verdict | preuve |
|---|---|---|
| DEVIS-1 bloc « Où » de /devis/ sous le pied | confirmé | mesure : 0 descendant de `main` sous son bas sur /devis/ à 1440, 1024, 390 et 360 (avant : 7 éléments, jusqu'à +105 px) ; planche `p3-planche-devis.png` : à 1440 l'étiquette « Où », « Le chef vient chez vous. », « La Salle sur Demande », l'adresse et la mention d'horaires sont entiers dans le cadre, au-dessus du pied noir ; à 390 le texte suit l'image sans rognage ; 0 violation axe sur /devis/ (les 4 nœuds « incomplete » à 1:1 de la passe 2 ont disparu de la liste des violations, contraste réel lisible sur la capture) ; `scrollWidth` = largeur de fenêtre ; LCP mobile /devis/ 1012, 1044, 1032 ms, CLS 0 (le changement CSS n'a pas déplacé de mise en page). Aucune régression sur les 7 autres pages : `damier__photo` inchangé ailleurs (la règle ne s'applique qu'à `--texte`) |

Le seul changement de `dist/` hors /devis/ (`menus`, `salle`, `toque-box`, accueil...) est le nom haché du fichier CSS dans le `<head>` : sans effet fonctionnel (les 32 cas se chargent sans requête en échec).

## Résultats de mesure (critères de PUBLIABLE)
- Build : `dist/` cohérent avec `src/`, 8 pages (REVISION-2 : build OK). Non reconstruit par moi (dist postérieur à src).
- Console : 0 erreur et 0 requête en échec sur 32 cas. Liens : 38 chemins internes, 0 mort, aucun lien hors base `/toque-chez-vous/portfolio/`.
- Axe : 0 violation sur 32 cas (8 pages × 4 largeurs, dont la 404 réelle du site à 1440 et 390).
- Débordement : `scrollWidth` = largeur de fenêtre sur les 32 cas ; 0 élément sous le bas de `main`.
- Structure : 1 h1, `lang="fr"`, `noindex`, 1 seul `<footer>`, mention « Maquette KYW, certaines données sont illustratives. » et bloc KYW (« Réalisé par ») présents sur les 8 pages. `<title>` uniques.
- Faits : nom, adresse (Chaussée de Dinant 13, 5530 Spontin, présentée comme celle de La Salle sur Demande), téléphone +32 471 79 10 14, e-mail, formulaire Fillout, Facebook `toquechezvous`, Instagram `toque.chezvous` : tous conformes à `donnees.json` / `dossier.md` ; prix 58 € (menu des fêtes, « à partir de »), 25 € (paniers), 75 € (atelier) conformes ; aucune métrique, récompense ou avis inventé ; chef = « Quentin Dupont, chef », diplôme 2011 et établissements conformes au dossier.

## Findings

### F3 finitions (aucun n'est bloquant ; les 6 premiers sont reportés des passes 1 et 2, hors liste de révision)
1. Agenda « 24, 25, 31 déc » affiche « à confirmer » en heure alors que les dates sont certaines (`Agenda.astro:17`).
2. Ponctuation : « Le chef cuisine à la demande : Tarif sur devis : … » (deux deux-points, majuscule), `src/pages/agenda.astro:19`.
3. Répétition « Fusion : 3 services, Prestige : 4 services » ×5 sur /menus/ : l'indiquer une fois en chapeau de rubrique.
4. Texte mono 13 px sur la carte et les méta (viser 14 px) ; dates en dur (« mardi 8 décembre à 18 h », « 7 au 17 déc ») fausses après le 8 décembre, déjà dans ETAT.md.
5. Photos d'événements illustratives (asperges pour le menu des fêtes) à marquer ou remplacer.
6. Ligne BBQ « 3 choix de protéine : …, menu complet sur devis » lue comme une troisième protéine ; « avant de cuisiner chez vous » (chef) est une transition non prouvée mais anodine.
7. LCP mobile de /menus/ : 2444, 2456, 2448 ms sous CPU x4 + 4G (seuil 2,5 s, marge de 50 ms ; 2356 ms en passe 2, la variation vient de la machine). Élément LCP `assiette-sauce.webp` : réduire la variante servie ou la précharger (`fetchpriority="high"`) pour reprendre de la marge.
8. `404.html` : `canonical` et `og:url` valent `https://kyw-test-restaurant.vercel.app/toque-chez-vous/portfolio/404/` (page noindex, sans effet SEO, mais une 404 n'a pas d'URL canonique). Retirer ces deux balises sur la 404.

## Vérifications sans écart
- 404 du site (`404.html`) : h1 « Décollé », noindex, footer KYW, mention, 0 violation axe, 0 débordement à 1440 et 390.
- Focus clavier visible (planche : logo cerclé de noir), hover du CTA lisible (`h-02-hover`), pas de texte caché en reduced-motion (QA accueil).
- Hors périmètre : le serveur de test sert sur une URL inconnue le `404.html` racine de `dist/` (« Page introuvable · KYW ») qui a 2 nœuds `color-contrast` serious à 1440, 1024, 390 et 360 ; ce n'est pas une page du site et je n'y ai pas touché (à signaler à la session mère).
- Non remesurés (inchangés depuis la passe 1) : tab order complet, loader 2,4 s, `menus` mobile hors LCP.

## Ce qui est bien (ne pas casser)
1. Le concept collage : étiquettes noires en serif italique, aplats fuchsia, lilas et jaune, hero plein écran lisible (planche d'accueil).
2. La correction ciblée de /devis/ : une règle CSS limitée à `damier__photo--texte`, sans toucher aux autres damiers.
3. L'honnêteté du contenu : « Tarif sur devis », « Pas d'horaires », « à confirmer » à bon escient, rien d'inventé ; base technique saine (1 footer, 0 axe, CLS 0, 0 lien mort).
