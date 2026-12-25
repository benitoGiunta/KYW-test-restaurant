# Revue awwwards · Cabinet d’avocats Bouvier · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 5 F3)

Lecture en une ligne de l’idée du site : la plaque de rue, le cabinet raconté par ses trois adresses et le numéro 40, posé en plaque d’émail du hero au pied de page.

Scores /10 :
- design 7,5 : typographie condensée et plaques cohérentes ; Matières resserrée, encore en listes (captures 1440 et 390).
- usabilité 8 : téléphone et adresse au premier écran sur 7 pages et 8 tailles (320x640 à 1366x768, 844x390), ancres à 0 px sous l’en-tête, 0 focus masqué.
- créativité 6,5 : la signature vit surtout sur l’accueil et au pied.
- contenu 8,5 : texte rattaché aux sources, Lise Roiseux revenue au droit familial, aucun montant ni chiffre ajouté.
- technique 8,5 : 0 violation axe (7 pages, 390 et 1440), 0 erreur console, 44 liens internes sans lien mort, CLS ≤ 0,008.

## Corrections de REVISION-1 vérifiées

| id | état | preuve (dist du 24/12, 23:46) |
|---|---|---|
| F1-1 | confirmé | `/matieres/#droit-familial` : Geoffroy, Justine, Lise, Claire ; accueil identique ; rubrique « Droit de la famille » disparue ; gardée sur la fiche de Lise. |
| F2-1 | confirmé | Fiche de Thibault : « Mandats : curateur, administrateur de biens » ; aucune rubrique ni puce. |
| F2-2 | confirmé | Une seule mise en garde, au-dessus du bouton. Sans JS : bouton désactivé, 0 requête. Avec JS : `mailto:` encodé (« Zoé & fils » correct). |
| F2-3 | résolu dans les conditions de Vercel | `/cabinet/` LCP mobile (CPU x4, 1,6 Mbit/s, DPR 2) : 2 704 et 2 708 ms avec `serve.mjs`, qui ne compresse pas ; 2 216, 2 224 et 2 280 ms avec les mêmes fichiers servis en brotli (JS 154 Ko, environ 58 Ko compressé). Aucune action. |
| F2-4 | confirmé | Rubriques sans situations sur une ligne (matière à gauche, noms à droite à 1440) ; aucun texte hors écran. |

## Contrôle métier

Relancé : aucune ALERTE. Liens avocats.be en 200, 0 police tierce, protection des données présente, pied KYW surchargé. Les trois lignes « §9 » sont des intitulés de diplômes (« Licence de spécialisation… »), conformes aux fiches.

L’alerte axe de `QA-revue2.md` sur la « 404 site » (`color-contrast`, 4,36:1) ne concerne pas la 404 du cabinet : le titre mesuré, « Page introuvable · KYW », est celui de la 404 racine `dist/404.html`. Sur `/bouvier-avocats/awwwards/404.html`, axe rend 0 violation et la note du pied est en rgb(85,100,106) sur rgb(243,242,239).

Couples avocat ↔ matière relus sur les 25 rubriques et l’accueil : conformes aux fiches, plus Lise Roiseux sous « Droit familial » (page des domaines). Mentions : SRL, BCE, adresse, téléphone, e-mail, six avocats, Ordre, code de déontologie et protection des données présents.

## Autres contrôles

Pages non couvertes par le QA (cabinet, honoraires, rendez-vous, mentions, 404 du site) capturées et lues à 390 et 1440 : rien de cassé. Mouvement réduit : rien de masqué. Menu mobile : ouverture et Échap. Tab et Maj+Tab à 390 et 1440 sur Matières, Cabinet et Rendez-vous : 0 focus masqué (900 px non remesuré, en-tête inchangé depuis la passe 1). Mention, logo KYW et noindex sur les 7 pages.

## Findings (aucun ne bloque la publication)

- **F3-1** (reste de la passe 1) `src/styles/site.css:8` : « Le règlement » (`/honoraires/`) touche son paragraphe à 390 et 1440. Ajouter `margin-bottom: var(--s-1)` à `.titre-l`.
- **F3-2** (reste) `src/styles/site.css:34`, `src/layouts/Base.astro:63` : sans JS à 390, le bouton « Menu » s’affiche et la navigation d’en-tête est cachée. Sous `html:not(.js)`, montrer `.tete__nav` et masquer `.menu-btn`.
- **F3-3** (reste) `src/pages/cabinet.astro:48`, `src/pages/mentions.astro:13` : « Collaboratrice · Avocate », « collaboratrice, avocate », et barreau répété pour Henri Lesne. Écrire « avocate, collaboratrice » et ne garder qu’une mention du barreau.
- **F3-4** `src/data/site.ts:85-86` : deux rubriques voisines, « Droit de la circulation routière » (Justine, Lise, Claire) et « Droit de la circulation » (Henri). Possible : une rubrique au libellé commun « Droit de la circulation » avec les quatre noms, les fiches gardant leurs mots.
- **F3-5** `src/pages/matieres.astro:11` : à 390, le sommaire de 25 puces occupe plus d’un écran avant la première rubrique (planche Matières, `m-01-hero`). Deux colonnes de liens ou un sommaire repliable.

## Ce qui est bien (à ne pas casser)

1. Les plaques d’adresses (1967, 1986, 2008) et le 40 du pied : signature propre au cabinet, sourcée.
2. La navigation : ancres exactes depuis une autre page, téléphone et adresse toujours au premier écran.
3. La sobriété du contenu : mots du cabinet, aide juridique limitée aux trois avocats que l’annuaire désigne, aucun montant.

## Non vérifié

Fiches de l’annuaire AVOCATS.BE non rouvertes (reprises de `donnees.json`) ; LCP en brotli mesuré avec un serveur de test, pas sur Vercel.
