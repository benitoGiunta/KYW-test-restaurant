# Revue portfolio · Côté Meuse · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : un restaurant sur un bateau traité comme une marée (jauge de niveau « marée montante », ondes entre sections, frise horaire « au fil de l'eau »), crème, brun et gris-bleu fluvial, photos du quai plein cadre. Idée inchangée depuis les passes 1 et 2, toujours tenue.

Base de preuves : `dist/` du 30/11 19:00:11, postérieur à `src/` (`find -newer` vide). Serveur propre, port 4893 (PID 450, arrêté par `kill`). Script maison (axe-core complet de `node_modules`, après défilement par pas de 400 px) sur 8 pages x 1440 et 390 px : console, requêtes en échec et 4xx, `scrollWidth`, h1, `<footer>`, robots, mention KYW, `lang`, titre, tirets cadratins ; contraste de l'en-tête par pixels (texte masqué, canvas) sur 6 pages x 2 largeurs ; contraste du h1 par pixels ; boîtes des galeries ; liens internes par `fetch`. Captures vues : home 1440 et 390, terrasse haut (2,5 s et 8 s, 1440 et 390), bateau haut 1440, histoire haut 1440, galeries terrasse 1440 et 390, galerie histoire 1440. Lu : QA-revue3.md (chiffres), REVISION-2.md. Non revus cette passe : carte, groupes et reservation en entier, clavier, reduced-motion (QA : hiddenText 0, moving false), LCP/CLS (QA : 0,002 / 0,011 ; LCP mobile 1,0 s, rien n'a bougé hors CSS).

## Scores /10
- Design 8 : en-tête de la home de nouveau lisible sur le dégradé, galeries sans trou ; reste un titre de terrasse crème sur plancher clair (F2-1) et un grand blanc sous le héros.
- Usabilité 8 : navigation lisible partout (contraste en-tête 4,8 à 15,6 mesuré), barre Réserver/Appeler en mobile, 13 liens internes sans lien mort, 0 débordement.
- Créativité 7 : jauge, ondes, frise inchangées ; gabarit eyebrow + titre et numéros 01/02/03 toujours présents (F2-2).
- Contenu 8 : faits conformes à `donnees.json` (tél. 081 61 57 95, info@cotemeuse.com, Quai des Chasseurs Ardennais 3, 5000 Namur, menu 48 €, réveillon 68 €, « plus de 44 couverts », Sclayn, 2023) ; horaires de la frise marqués « illustratives » ; reste un léger embellissement (F3-1).
- Technique 9 : 0 erreur console, 0 requête en échec, 0 violation axe (complet) sur 16 cas, 0 débordement, 1 h1, 1 `<footer>`, `lang="fr"`, `noindex, nofollow`, mention et logo KYW sur chaque page.

## Vérification de REVISION-2
| id | annoncé | constat |
|---|---|---|
| F1-1 en-tête home | corrigé | CONFIRMÉ. `base.css:46-47` : `[data-theme='photo']` reçoit l'en-tête crème. Contraste mesuré par pixels sur la home : 8,1 (logo et liens) et 6,9 à 7,3 (sous-étiquettes) à 1440, 9,7 à 9,9 à 390 (passe 2 : 1,2 à 2,0 et 1,6). Les sous-étiquettes sont à `rgb(250 248 242 / 0.78)` : ma mesure ignore l'alpha, valeur réelle estimée au-dessus de 5. Aucune autre page à héros photo dégradée : bateau 5,7 à 13,4 / 9,6 à 9,8 ; terrasse 4,8 à 12,9 / 5,3 à 5,5 ; groupes, histoire, réservation 6,2 à 15,6. Capture home 1440 et 390 : en-tête net, héros intact. |
| F2-1 galerie terrasse | corrigé | CONFIRMÉ. `base.css:153-156` (règles `:has`). Boîtes mesurées : 1440, 4 images 671 x 503 en 2 x 2 (x 35 et 734, y 0 et 531), 0 trou ; 390, 4 images 358 x 269 empilées. Capture galerie : grille pleine. |
| F2-2 photo à horaires sur /histoire/ | corrigé | CONFIRMÉ. Galerie : spritz, table dressée, `quai-meuse-bateaux` ; boîtes 671 / 671 / 1370 x 587 (1440), 358 x 269 / 269 / 153 (390) ; aucune image en double dans `main` ; « ponton » et « 11h30 » : 0 occurrence dans le dist. |
| F2-3, F2-4, F2-5 | refusé | Refus acceptés (forme et éditorial, hors liste ciblée) ; restent ouverts ci-dessous, sans gravité de publication. |

## Findings (triés par gravité)

### F0
Aucun.

### F1
Aucun.

### F2 (mineur, refusés ou nouveaux, n'empêchent pas la publication)
- **F2-1 · Titre du héros /terrasse/ peu contrasté à 1440.** `terrasse/` : h1 crème (`rgb(250 248 242)`) sur le plancher clair et les chaises blanches, sans voile sous le titre. Mesure par pixels sous le texte masqué (intro terminée, 8 s) : contraste médian 3,1, 5e centile 1,6, 45 % des pixels sous 3:1 à 1440 ; 3,5 / 2,5 / 17 % à 390. Lisible grâce à la taille (capture terrasse haut 8 s) mais « Face à la » traverse les chaises blanches. Bateau : médiane 11,8 (1440), 0 % sous 3:1 à 390, ok. Correction : voile bas du héros terrasse plus dense derrière le titre, ou `object-position` qui place le plancher plus bas.
- **F2-2 · Gabarit eyebrow + titre et numéros 01/02/03 décoratifs** (F2-4 de la passe 2, refusé) : « PONT SUPÉRIEUR », « LE BELRIVE », « LA MAISON » au-dessus de chaque h1 ; 03 / 02 / 01 devant les ponts sur la home. Correction : retirer l'eyebrow quand il répète le titre, numéros hors de la liste des ponts.
- **F2-3 · Grand blanc sous le héros terrasse et bateau** (F2-5, refusé) : environ 230 px vides entre l'onde et le premier paragraphe à 1440 (captures terrasse et bateau haut). Correction : réduire le `padding-top` de la première section.
- **F2-4 · Répétitions entre pages** : citation Paris Match et trois ponts sur home, terrasse, histoire (3 occurrences de « Paris Match »), non rejoué ligne à ligne.

### F3 (finitions)
- F3-1 Embellissement : « a fait ses classes dans de grandes maisons » (dossier : « expériences dans de grandes maisons ») sur La maison ; « Chef Alex » non guillemeté dans le chapeau.
- F3-2 Typographie : apostrophes droites et courbes mêlées sur La maison (`&#39;` et `’`), non recomptées ; espaces ordinaires avant la ponctuation haute ; 0 tiret cadratin (script, 16 cas).
- F3-3 Photos terrasse avec le logo client « Côte Meuse Brasserie » coupé en haut de cadre (galerie terrasse, images 2 et 3) ; faute d'enseigne du client, non corrigeable.
- F3-4 JSON-LD `Restaurant` sans horaires (données illustratives, choix honnête, à signaler).
- F3-5 Commentaire périmé `base.css:53` (« L'en-tête reste ink même sur photo ») contredit les lignes 46-47.
- F3-6 « sous les parasols » en titre de terrasse alors que le héros montre une toile tendue.

## Contrôles passés (0 constat)
Build OK (QA-revue3 : exit 0, 8 pages) ; 8 pages x 2 largeurs : 0 erreur console, 0 requête en échec ou 4xx, `scrollWidth` = fenêtre, 0 violation axe (complet), 1 h1, 1 footer, `lang="fr"`, robots `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives », titres uniques ; liens internes 13 / 0 mort ; externes conformes au dossier (cotemeuse.com/reservations, tél., e-mail, Facebook, Instagram, LinkedIn, Paris Match). Skip link hors écran (y = -64) en permanence ; la vignette « Aller au contenu » vue dans mes captures de galerie vient de la capture d'élément, pas de la page. `404.html` réelle : title, h1, `lang`, 0 violation axe ; la violation color-contrast de QA-revue3 (pied KYW 4,36) porte sur la « 404 » brute de `serve.mjs`, faux positif connu. LCP mobile 0,9 à 1,0 s, CLS 0,011 (QA). Intro de la home : nom à opacité 1 à 6 s (capture à 2,5 s encore en fondu).

## Ce qui est bien (à ne pas casser)
1. Héros home et bateau : photo plein cadre, nom en Gambetta et en-tête crème lisibles ; le dégradé haut doit rester limité aux héros photo.
2. Galeries `:has` : 2 x 2 et 2 + 1 sans trou à 1440 et 390 ; ne pas revenir aux 7/5 colonnes.
3. Rigueur du contenu et technique : faits du dossier, horaires marqués illustratifs, formulaire de démonstration honnête, 0 axe, 0 console, pied KYW unique.
