---
version: alpha
name: Oh Happy Food — la fiche recette
description: Site vitrine d'Oh Happy Food (Wépion), composé comme la fiche recette dessinée au feutre que Gwen prépare pour ses ateliers.
colors:
  papier: "#fbf8f1"
  sulfurise: "#ece2cf"
  feutre: "#1f2a44"
  encre: "#1f2a44"
  encre-douce: "#4a5068"
  pomme: "#3b7a1e"
  surligneur-jaune: "#dcd42a"
  surligneur-bleu: "#c4e4ea"
  texte-clair: "#fbf8f1"
typography:
  affiche:
    fontFamily: Kalam
    fontSize: 112px
    fontWeight: 700
    lineHeight: 1
  titre:
    fontFamily: Kalam
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.1
  sous-titre:
    fontFamily: Kalam
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
  lecture:
    fontFamily: Zilla Slab
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  detail:
    fontFamily: Zilla Slab
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  fiche: 4px
  bouton: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 120px
components:
  bouton-principal:
    backgroundColor: "{colors.surligneur-jaune}"
    textColor: "{colors.encre}"
    rounded: "{rounded.bouton}"
  fiche:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.fiche}"
  bandeau-feutre:
    backgroundColor: "{colors.feutre}"
    textColor: "{colors.texte-clair}"
---

# Oh Happy Food — la fiche recette

## Overview
Concept : Oh Happy Food se lit comme la fiche recette que Gwen dessine pour ses ateliers (`photos/12-croissants-apero.jpg`) : un titre surligné, des étapes numérotées sur tache jaune et la liste de ce qu'il faut pour cuisiner ensemble. Le site est une pile de fiches posées de biais sur du papier sulfurisé, à côté de ce qu'elles ont produit (les photos de plats).

## Implementation principles
- Chaque page s'ouvre sur une fiche ; la photo est le « résultat » de la fiche, jamais encadrée d'un filet.
- La main (Kalam) ne sert qu'à l'affiche, aux numéros, aux prix et aux étiquettes ; tout texte courant est en Zilla Slab ≥ 16 px.
- Le surligneur est un geste rare : un mot par titre, pas plus.
- Un seul bouton plein jaune-vert par écran ; les autres liens sont soulignés au trait de feutre.
- Faits seulement depuis `donnees.json` ; ce qui manque (horaires, prix des autres prestations) devient une phrase client.

## Colors
Source : `00-logo.png` (jaune-vert #e0d020 → accent `surligneur-jaune` #dcd42a, vert #50b030 → `pomme` assombri #3b7a1e pour AA sur papier) ; `12-croissants-apero.jpg` (encre bleu nuit du feutre → `feutre`, surligneur bleu pâle du titre → `surligneur-bleu`, papier sulfurisé → `sulfurise`). Fonds de section : papier, sulfurisé, feutre (3). Accent : jaune-vert (1). Contrastes : encre sur papier 13,9:1 ; encre sur jaune 9,6:1 ; papier sur feutre 13,9:1 ; pomme sur papier 5,2:1.

## Typography
Deux voix (R8) : **Kalam 700** (feutre manuscrit, tiré de l'écriture de la fiche) et **Zilla Slab 400** (slab serif, parenté avec le mot-symbole « Oh Happy Food! » du logo). Échelle à 5 niveaux (affiche, titre, sous-titre, lecture, détail). Une seule taille > 100 px par page : h1 d'accueil (clamp jusqu'à 112 px), numéral « 5 » de la page Gwen (160 px), numéro de téléphone sur Infos (clamp jusqu'à 104 px) ; ateliers : aucune. Polices woff2 latin fontsource : 21,5 + 25,0 = 46,5 Ko, préchargées (R19).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Fiche** (`.fiche`) | carte papier de biais (± 1,5°), ombre portée courte, coin supérieur marqué d'un trait de ruban adhésif translucide ; contient titres et listes | accueil (scène, appel), ateliers (fiches chiffrées), Gwen (recette de la maison), infos (adresse), 404 |
| **Numéro surligné** (`.num`) | chiffre Kalam « 1. » posé sur une tache jaune irrégulière (border-radius asymétrique) | accueil (étapes), ateliers (étapes des fiches), Gwen (valeurs), infos (étapes de réservation) |
| **Surligneur** (`.surligne`) | bande bleu pâle inclinée sous un mot du titre, comme sur la fiche | h1 de chaque page |
| **Papier sulfurisé** (`.sulfurise`) | fond beige à grain (SVG turbulence en data-URI, opacité 0,18) : la matière du lieu | accueil, ateliers, Gwen, infos |
| **Trait de feutre** (`Trait.astro`) | soulignement SVG tracé à main levée sous les liens et entre sections | toutes les pages |

## Table photo → emplacement (R5, R6, R7)
Classement (qualité index.json + examen) : 30 (5) > 14, 15, 16, 03, 04, 05, 06, 09, 13, 25, 28 (4) > 02, 08, 10, 11, 12, 22, 23, 24, 27 (3). Affichage max = largeur / 1,5.
| Photo | Source | Emplacement | Affichage max |
|---|---|---|---|
| 30 assiette de légumes | 1280×1920 | héros accueil (plus grand emplacement) | 853 px |
| 09 mains d'enfants, cake pops | 1920² | héros ateliers | 1280 px |
| 03 tajine végétarien | 1920² | héros Gwen | 1280 px |
| 02, 14, 25, 06, 12 | 1920 | étapes accueil (carré 360 px) | 360 px |
| 13, 28, 24, 11, 04, 05 | 1920 | plaque du goûter (accueil) | 320 px |
| 15, 16 | 1920×1280 | fiches chiffrées (ateliers) | 560 px |
| 12 fiche recette | 1920×1501 | Gwen, entière, non recadrée | 900 px |
| 22, 23, 27 bocaux | 1920 / 1440 | Gwen, rangée de bocaux | 400 px |
Écartées : 01 et 29 (bandeaux avec logo incrusté), 07 (décor, qualité 2), 17-19 (logos de tiers), 20 (identité non confirmée), 21 (mineur identifiable), 26 (doublon de 28, qualité 3), 10 (qualité 3, galette sans contexte), 08 (doublon de 13). Traitement commun : légère chaleur (filtre CSS `saturate(1.05) contrast(1.02)`), recadrage serré, aucun filet. Un héros par page, jamais deux fois le même. Infos : pas de photo héros ni de plan (révision 1 : le plan stylisé situait mal l'adresse et `geo` est null ; adresse et lien « Itinéraire » suffisent).

## Do's and Don'ts (R1 à R22)
- R1 Do : fiche, numéro surligné, surligneur, papier sulfurisé et trait de feutre sur chaque page. Don't : un site vert et blanc « healthy » interchangeable.
- R2 Don't : la charpente héros géant / liste à filets / photo-texte / numéro géant / pied en colonnes. Do : scène de fiche en pleine page à l'accueil, une forme exclusive par page (plaque, fiches chiffrées, recette de la maison, fiche d'adresse).
- R3 Do : premier écran plein à 1440×900, fiche qui chevauche la photo. Don't : colonne vide de plus de 200 px.
- R4 Do : h1 « Des ateliers de cuisine saine à Wépion », ≥ 88 px à 1440, plus gros texte de l'écran.
- R5 Do : table ci-dessus ; srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : héros d'accueil = assiette de légumes (produit en couleur).
- R7 Don't : icônes SVG primitives agrandies ; au plus 6 pictos du même gabarit.
- R8 Do : Kalam + Zilla Slab, rien sous 15 px, prix jamais plus grand que le nom de la formule.
- R9 Do : 3 fonds (papier, sulfurisé, feutre), 1 accent, grain de papier ; changements de section dessinés (bord déchiré en SVG).
- R10 Phase 2 : entrée de la fiche, révélation des étapes, survol de fiche qui se redresse, transition de page sur le h1 (`view-transition-name`).
- R11 Do : ateliers = une composition, sans sous-navigation ; « Tarif sur demande » une fois.
- R12 Do : 65 €, 25 €, 75 € HTVA sur la ligne de leur formule.
- R13 Do : 5 formules nommées sur l'accueil, 2 prix.
- R14 Don't : horaires, statut ouvert/fermé, stage daté (décembre 2026 passé), avis, année de création.
- R15 Do : horaires en une phrase sur Infos, une ligne dans le pied ; format fr-BE (75 €, +32 498 57 73 21).
- R16 Do : bouton plein jaune « Demander une date » ; numéro géant une seule fois (Infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; lien d'itinéraire sur Infos (pas de plan) ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (photo en haut, fiche qui la chevauche, CTA dans 844 px).
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og 1200×630 composée, favicon, apple-touch-icon, canonical, JSON-LD (LocalBusiness sûr), 404 de marque ; `verifier-livraison.mjs`.
- R20 Phase 3 : relecture composant par composant.
- R21 Don't : glyphes ↗ → ✓ ☎ ; flèches en SVG (`Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` explicites ; pas de largeur en JS ni d'`overflow-x: hidden` sur html/body.

## Outils raw-skills
Retenus (4) :
- **O7 Plats signatures en affiche**, sous forme d'étapes : les 5 spécialités de donnees.json deviennent les étapes de la fiche d'accueil.
- **O6 Grille complète des tarifs** : les deux seuls prix réels (65 € / 25 €, 75 € HTVA) en fiches chiffrées sur Ateliers, prix en Kalam ≥ 48 px, nom plus grand.
- **O10 Pages intérieures en côte à côte** : Ateliers et Gwen ont une bonne photo carrée (09, 03).
- **O9 Contraste d'échelle des titres** : titres de section Kalam ≥ 3 × le corps, un seul numéral géant (Gwen).
Écartés :
- O1 nom en affiche : le h1 dit « quoi + où », le nom est déjà porté par le logo réel.
- O2 héros à fond perdu : aucune photo de lieu ; la photo 30 est en portrait, posée sous la fiche plutôt qu'en plein cadre.
- O3 photo pleine largeur : aucune photo de salle ou de vue ; les plats carrés n'en supportent pas l'échelle.
- O4 bandeau de chiffres : pas 3 chiffres réels (seulement 2 prix et « dès 8 personnes »).
- O5 note et distinctions : aucune note ni distinction connue.
- O8 horaires en image : horaires inconnus (R14).
- O11 une section par espace : aucun espace photographié.
- O12 index de carte : offre de 7 lignes, pas de carte longue.

## Outils du harnais
- DESIGN.md : lint `npx @google/design.md lint` (voir ETAT.md). Web-typography : appliquée (mesure 60-72 caractères, interlignage 1,6, échelle 5 niveaux). Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift @ 3ee2f06) : appliqué en phase 2 (courbes --ease-out 0.23,1,0.32,1 et --ease-in-out, jamais scale(0), une entrée par conteneur, survols ≤ 250 ms, transforms seulement). Modern Web Guidance et Refero : non utilisés (sobriété ; la View Transition inter-documents est du CSS standard).

## Mouvement (R10, phase 2, `src/styles/mouvement.css`)
- Entrée (accueil) : la fiche se pose (translate + rotation, 620 ms), le ruban la fixe (+420 ms), le surligneur trace le mot du h1 (+500 ms), la photo se dévoile de droite (clip-path). Pages intérieures : surligneur du h1 + dévoilement de la photo d'ouverture.
- Révélation au défilement (objet) : fiches posées de biais, numéros surlignés tamponnés (ressort, décalages 0/90/160/210/250 ms), trait de feutre tracé (pathLength). IntersectionObserver, une fois ; états cachés seulement sous `html.motion`.
- Signature : la liste de la fiche d'accueil se coche (cases natives, coche SVG tracée, mot surligné en jaune) ; tout coché : « Tout y est : il ne reste qu'à fixer la date. » (CSS :has, sans JS).
- Survol : la fiche se redresse et se soulève ; liens ≥ 2 propriétés (forme + couleur/ombre) ; appui du bouton.
- Transition de page : View Transition inter-documents, élément partagé h1 (`view-transition-name: titre`, groupe 560 ms, ancien texte éteint avant l'arrivée du nouveau).
- Tout est coupé sous `prefers-reduced-motion: reduce` ; aucune boucle.
