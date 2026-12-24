# Cabinet d'avocat Yves Printz · variante legacy · 24/12/2026

## 1. Approche conservée contre site d'origine
| Élément | Origine | Legacy |
| --- | --- | --- |
| Type | multipage | multipage, routes conservées |
| Marque | bleu nuit, bronze, Lato, serif, logo | conservée (les trois thèmes tirés écartés) |
| Hero | photo en bandeau | scène : texte à gauche, photo du bureau à droite (comp.md) |
| Nav | en-tête du site d'origine | en-tête collant, menu Popover sous 60rem |
| Matières | pages de texte | index à l'accueil, sections avec listes |
| Animations | thème du site d'origine | lampe (accueil), filet de matière, mouvement réduit respecté |

## 2. Axes d'AUDIT.md
Traités : hiérarchie, lisibilité mobile, contraste, contenu non prouvé, formulaire sans envoi. Détail dans AUDIT.md et DESIGN.md.

## 3. Sloplint
Avant : 15 FAIL, 7 REFLEX. Après : 0 FAIL, 0 REFLEX ouvert, 24 WAIVED (44c, 77, 78), 2 WARN écartés (`kept` : l'avant porte sur le site d'origine, non comparable aux URL rendues), 5 NOTE 58. Render : .hallmark/shots. Build : passé (9 pages). Dropped : page « Nos publications » (gabarits anglais), formulaire de consultation en ligne, « Un prix abordable et juste ».
Ce sweep précède les deux retouches de libellé ci-dessous, vérifiées par capture seulement.

## 4. Revue et QA
Auto-revue (pas d'outil Agent). Corrigé : « Découvrir les valeurs » devenu « Lire les valeurs » ; titre « Poser une question » (laissait attendre un formulaire) devenu « Consulter le cabinet ». Captures 390 px des pages intérieures et 1440 px : rien de cassé. Jury facultatif non lancé.
QA-build : la violation de contraste vient de la 404 capturée sur une adresse inexistante (gabarit générique), pas de 404.html du site. Polices .ttf signalées : servies par Google Fonts selon le navigateur ; non auto-hébergées (point à traiter avant mise en production, aussi pour le RGPD).

## 5. Faits manquants, contrôle déontologique
Aucun placeholder. Absents et non affichés : horaires, langues, aide juridique, téléphone mobile (non publié par le cabinet).
Grep § 9 sur dist/yves-printz/legacy : « 3% », « 10% » (valeurs techniques du HTML et CSS) ; « expert » au sens d'expertise dans les débours (frais d'expert), permis.
À confirmer par le cabinet : montants des honoraires (publiés vers 2021, indexables) ; titre « associé » repris du site alors qu'un seul avocat est présenté.

## 6. Demande de matériel
Photo qui manque le plus : façade ou entrée du 57 rue Patenier (paysage, 1600 px au moins). Ensuite : portrait récent en haute définition.

## 7. Leçons
data/usage/avocats-1/lecons-proposees/yves-printz.md
