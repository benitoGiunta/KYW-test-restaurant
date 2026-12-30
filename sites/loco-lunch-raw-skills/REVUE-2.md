# Revue raw-skills · Loco (Loco Lunch) · passe 2

Verdict : A_CORRIGER (F0 0 · F1 1 · F2 2 · F3 7)

Lecture en une ligne de l'idée du site : le mur de carreaux L-O-C-O du comptoir sert de système (héros, formules, 404) et la carte se lit par trois niveaux de prix.

Sources : `QA-revue2.md` et ses planches (accueil, carte), puis trois pages non couvertes (Loco, Infos, `404.html` réel) et des mesures ciblées sur un serveur local (port 4827, arrêté ensuite) : 10 formats de 320 à 1920 px sur 5 pages, balayage des largeurs de 320 à 1500 px par pas de 4, axe, ancres, mouvement réduit, sans JS, liens.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| 1 numéro visible | tenu, avec une régression (finding 2) | numéro dans l'en-tête dès 768 px et dans le `main` de l'accueil, de la carte et d'Infos |
| 2 titre en paysage | tenu | 844×390 : `h1` de 34 à 693 px, y 275 à 315 ; bouton visible à 667×375 et 844×390 |
| 3 frise Loco | tenu | première photo à x=0 de 1024 à 1340 px, 73 à 1440 |
| 4 index mobile | tenu | bords droits 129, 253, 378 à 390 px ; 105, 207, 308 à 320 |
| 5 ancres | tenu | titre à 8 px sous l'index aux ancres 1, 2 et 3 (320, 390, 768, 844, 1440) |
| 6 phrase non prouvée | tenu | absente de `dist/` |
| 7 photos de plats | tenu | wrap, sandwich, salade, « Photos illustratives », alt conformes |
| 8 faux plan | tenu | carreau, adresse, « Ouvrir le plan » |
| 9 réseaux en double | tenu | section absente |
| 10 valeurs | tenu | quatre valeurs, grille 2×2 à 390 px |
| 11 photo dans la liste | tenu | liste continue |
| 12 bande vide | tenu | 1440×900 : « Trois prix » à y=839 |
| 13 en-tête à 320 px | tenu | `nav` 209/209 |

## Scores /10
- Design : 7. Carreaux et palette tenus, plats désormais montrés ; bouton du héros mal composé entre 768 et 990 px (`cta-768`).
- Usabilité : 7. Numéro lisible, ancres justes ; la page Loco défile de côté entre 900 et 1000 px.
- Créativité : 7. Mur de carreaux, 404 « Ce carreau manque au mur », choix du format sur la carte.
- Contenu : 8. 15 recettes et descriptions conformes à `donnees.json` (script : 0 écart), aucune invention trouvée.
- Technique : 7. 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 violation axe sérieuse, rien de masqué en mouvement réduit ou sans JS ; deux débordements horizontaux.

## Findings

### F0
Aucun.

### F1
1. **Page Loco : débordement horizontal de 900 à 1000 px environ, photo coupée** (défaut antérieur, non vu en passe 1). `scrollWidth` dépasse la fenêtre de 54 px à 900×600, 37 px à 932×430 (téléphone en paysage, `scrollX` atteint 37), 22 px à 960×540 ; 0 à 1024. La photo d'équipe va de x=489 à 969 dans une fenêtre de 932. Fichier : `src/styles/site.css:214` (`grid-template-columns: 1fr 480px` : la colonne texte ne descend pas sous la largeur de « trajectoire »). Correction : laisser la colonne photo se réduire (`minmax(min-content, 1fr) minmax(0, 480px)`) ou ne passer à deux colonnes qu'à 1024 px ; vérifier à 900, 932, 960 et 1000.

### F2
2. **Bouton principal de l'accueil cassé sur deux lignes avec le numéro** (régression de la correction 1). « Appeler pour / réserver » à gauche, « · 081 24 10 21 » isolé à droite : bouton de 64 px de haut au lieu de 48 à 768×1024, 820×1180, 900×600 et 960×540 ; même chose sur les captures 1024×521 et 1180×520. Correct à 932×430 et dès 1024×768. Fichiers : `src/pages/index.astro:32`, `site.css:33,79`. Correction : libellé insécable et numéro autorisé à passer entier sur une seconde ligne sans le « · » (`flex-wrap: wrap`), ou numéro affiché sous le bouton dans le héros étroit.
3. **Pied KYW : débordement de 14 px au plus entre 484 et 520 px, sur les 5 pages.** `img.kyw-footer__logo` va de 398 à 508 px dans une fenêtre de 500. Cause dans le paquet partagé, pas dans la feuille du site : `packages/kyw-footer/kyw-footer.css:8` n'empile qu'à 480 px alors que la mention est passée à 17 px. Correction : `flex-wrap: wrap` ou seuil à 560 px dans le paquet ; ne pas surcharger dans le site (règle CLAUDE.md), à remonter à la session mère.

### F3
4. Téléphone en paysage (667×375, 844×390) : le mur L-O-C-O, signature du site, disparaît du héros (`hero-844x390`). Une rangée basse de carreaux le garderait.
5. Fenêtres basses au bureau (1180×520, 1366×560) : le mur se rétrécit et laisse de larges bandes noires de chaque côté (`hero-1366x560`).
6. Reste de la passe 1 (14) : après retour en haut de la carte, « Troisième formule » reste marquée en cours (mesuré : `haut->3` à toutes les largeurs).
7. Reste de la passe 1 (15) : « Rue de / Bruxelles 80, » coupé en trois lignes à 390 px sur Infos, l'adresse et les horaires mêlés dans le `h1`.
8. Reste de la passe 1 (16) : les puces « dès 5,50 € / 6,50 € / 7 € » et « Première, Deuxième, Troisième formule » n'apprennent rien de plus que le prix.
9. Reste de la passe 1 (17) : « Le pain de viande maison » reste tautologique sous une photo de trancheuse.
10. Reste de la passe 1 (18) : bouton collant hors de tout repère (axe `region`, modéré, mobile).

## Écartés (faux positifs)
- Contraste 4,36:1 du QA sur la 404 : c'est la 404 racine ; `404.html` du site n'a que l'alerte `region`.
- `<h3>` dupliqué « T'chin T'chin » (audit) : nom du plat.
- `span.masque` « rogné » : texte réservé aux lecteurs d'écran.
- « 6,50 € » encore marqué sur la capture `m-05` de la carte : saut de défilement de la capture ; le suivi est juste à 50 % et 95 % de chaque formule.

## Ce qui est bien (à ne pas casser)
- L'index mobile de la carte en trois colonnes et les ancres calées sous lui.
- La carte complète et exacte avec « Je le prends en » qui met le bon prix en avant.
- Le numéro en grand sur Infos, et le socle : un `h1` par page, JSON-LD avec horaires, `noindex`, mention et pied KYW partout, aucune cible tactile trop petite.
