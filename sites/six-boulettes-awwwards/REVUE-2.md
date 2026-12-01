# Revue awwwards · 6Boulettes · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : un « ticket de composition » sombre et tomate, où quatre étapes (boulette, légume, féculent, sauce) se cochent au défilement pendant qu'un total monte jusqu'à 12,60 €.
Scores /10 :
- design 8 : titre « Les sept bols » dégagé de la photo (capture fenêtre carte 1440 px, grille propre), pin des quatre étapes lisible ; reste les lignes du ticket à 0,45 d'opacité.
- usabilité 8 : scroller mobile atteint au clavier (Tab 390 : `OL.steps__list « Les quatre étapes »`, contour 2 px), 0 cible < 24 px à 1440, 1024 et 390, skip link en premier arrêt.
- créativité 8 : signature propre à CE restaurant, repli reduced-motion complet (section `static`, total 12,60 €, 0 texte sous 0,3 d'opacité).
- contenu 7,5 : sauces corrigées (« Duo de tomates, liégeoise, vin blanc, AEKI. » vérifié dans le HTML servi et conforme au dossier) ; mais le total affiche des prix intermédiaires faux à l'arrêt (F2-1).
- technique 8 : 0 erreur console, 0 requête en échec, 0 image cassée après défilement, 0 débordement, 0 violation axe hors `landmark-no-duplicate-contentinfo` (moderate), LCP mobile 2,30 s (marge de 0,2 s).

Méthode : build antérieur aux captures du QA (dist 13:07, QA et planches 13:16) : planches `QA-revue2.md` (accueil, carte) lues ; leur « 404 » est la réponse brute du serveur, la vraie `404.html` est mesurée et capturée à part. Serveur propre (port 4931, arrêté). Scripts maison : 5 pages x 3 largeurs (1440, 1024, 390) avec axe-core complet de node_modules, console, requêtes, débordement, cibles, noindex, mention, JSON-LD ; défilement par pas, totaux du pin, contraste canvas avec opacité cumulée, Tab au clavier 390, reduced-motion, LCP/CLS CPU x4 + 4G lente en 2 passes, captures de fenêtre (pin, 404, « Les sept bols »).

## Vérification des corrections de REVISION-1
| id | verdict | preuve |
|---|---|---|
| F1-1 contraste étapes | corrigé | axe : 0 `color-contrast` en violation sur les 15 combinaisons page x largeur ; titres h3 grisés mais >= 3:1 (grands). Reste un résidu, voir F2-2 |
| F1-2 scroller clavier | corrigé | `ol.steps__list` : `tabindex=0`, `aria-label="Les quatre étapes"`, focus 2 px visible à 390 ; plus de `scrollable-region-focusable` |
| F2-1 cibles < 24 px | corrigé | 0 lien ou bouton < 24 px sur les 15 cas |
| F2-2 titre sur photo | corrigé | `.menu-step__side` en `position: static` ; capture carte 1440 : titre, sous-titre et grille sans chevauchement |
| F2-3 « dès 0,00 € » | PARTIEL | « — » avant la 1re étape (ok), mais le total roule ensuite de 1,84 € à 12,60 € (mesure au scroll, 1440) ; voir F2-1 ci-dessous |
| F2-4 sauces | corrigé | texte servi `histoire/` : « Les sauces / Duo de tomates, liégeoise, vin blanc, AEKI. » |
| F3-2 « Ouvert » | corrigé | libellé « Horaires » dans le pied de page |
| F3-1, F3-3 | non traités | toujours présents (F3-1, F3-2 ci-dessous) |
Les chiffres annoncés par REVISION (3,54 / 6,36 / 9,19 / 12,02 €) ne sont pas ceux du site : le total est continu (`PRIX * fill / 0,9`, `ticket.ts:37`), ex. 3,96 € capturé étape 1 cochée (scroll 1500).

## Findings
### F2 (mineurs)
- **F2-1 Prix intermédiaires faux lus à l'arrêt** (accueil bureau, pin, `src/motion/ticket.ts:37`, capture scroll 1500 : « PLAT COMPLET DÈS 3,96 € » avec seule « boulette » cochée). Le libellé « plat complet dès » annonce un prix, or le plat le moins cher est à 12,60 € ; mesuré : 1,84 / 3,25 / 4,67 / 6,08 / 7,49 / 8,91 / 10,32 / 11,74 € avant 12,60 €. Le F2-3 de la passe 1 est déplacé, pas résolu. Correction : changer le libellé pendant l'animation (« Le ticket se remplit » ou « Total du ticket ») et ne le passer à « Plat complet dès 12,60 € » qu'à la fin, ou garder « — » jusqu'à la dernière étape.
- **F2-2 Lignes du ticket sous 4,5:1** (accueil bureau, pendant le scrub : « boulette », « légume », « féculent », « sauce », 14 px, opacité 0,45, ratio 4,01 mesuré aux scrolls 10 % et 30 %). Disparaît dès que l'étape est cochée. Correction : opacité >= 0,55 sur ces lignes non cochées (ou texte 18 px et plus).

### F3 (finition)
- F3-1 Deux `<footer>` par page (pied de site + bandeau KYW) : axe `landmark-no-duplicate-contentinfo` moderate sur 15 cas sur 15. Bandeau KYW en `div` sans rôle contentinfo, ou un seul landmark.
- F3-2 `index.astro:38` « six recettes maison » alors que la liste de l'étape 1 compte sept entrées (« marcassin » est une suggestion, `carte.astro` la marque comme telle) : marquer « suggestion » sur l'accueil.
- F3-3 LCP mobile accueil 2,30 s (mes deux passes : 2296 et 2300 ms ; QA : 2352 ms), marge de 0,2 s sous 2,5 s, contre 1,7 s en passe 1 : surveiller toute image ou police ajoutée au hero.

### Vérifié, sans écart
Build OK ; 0 erreur console et 0 requête échouée sur 5 pages x 3 largeurs ; `scrollWidth` = fenêtre à 1440, 1024, 390 ; 1 h1 et `lang=fr` partout ; `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et logo `kyw-footer__logo` (`kyw-signature-720.webp`) sur chaque page ; JSON-LD présent partout ; 404.html réelle : 0 violation axe, h1 « Page introuvable », conception propre (« Votre bol est vide à cette adresse »), CLS 0 ; 0 alt manquant ; reduced-motion sans contenu caché ; mobile : total fixe 12,60 € (pas d'animation, pas de faux prix). Restent « à vérifier » chez axe (contrastes en cours de reveal, `aria-prohibited-attr` 1 nœud, SplitText) : le contrôle par canvas ne trouve que F2-2.

## Ce qui est bien (à ne pas casser)
1. La signature du ticket qui se coche, son repli statique et la version mobile sans faux prix.
2. La carte : colonne latérale non sticky, « Les sept bols » lisible, prix en mono, mentions « végé » et « suggestion » conservées.
3. Accessibilité désormais solide : scroller mobile au clavier, cibles >= 24 px, aucune violation axe sérieuse ou critique, 404 designée.
