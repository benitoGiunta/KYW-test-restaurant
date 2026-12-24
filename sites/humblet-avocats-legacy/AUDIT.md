# Audit Hallmark · Cabinet d’avocats Humblet · 2026-12-24

**Source** : `.hallmark/site-actuel/page.html` (accueil, gabarit Septeo/Azko 2020) et captures de `data/avocats/humblet-avocats/site-actuel/`. **Genre** : editorial (photographie noir et blanc, texte, registre sobre).

## Lecture en quatre lignes
- Pour quoi : présenter le cabinet et faire prendre rendez-vous (téléphone, e-mail, MeetLaw).
- Ce qui reste : les photos originales de l’équipe sur chaises blanches, le logo noir et or, les honoraires publiés, les routes.
- Ce qui se lit généré : gris sur gris en blocs, liste à puces de matières, actualités d’éditeur, diaporama.
- Ce qui est cassé : contraste des boutons (gate 41, 1,00:1), h1 sous le pli (44b, 44d), libellés sur 3 lignes (49a), texte justifié, modale cookies.

## Structure d’origine
Multipage (accueil, cabinet, équipe + 3 fiches, expertises, honoraires, actus, contact, rendez-vous, mentions). Nav : logo à gauche, liens, bouton RDV. Héros : diaporama photo plein large puis bienvenue + domaines. Pied gris à deux adresses. Animation : diaporama seulement. Mobile : empilement. Copie : promesses (« trouvons toujours la solution », « garantit le meilleur résultat »).

## Findings (before.txt : 19 FAIL, 16 REFLEX, 9 WARN)
- Floor : 41 (boutons illisibles), 44b, 44d (héros hors écran), 49a (bouton sur 3 lignes), 58 (234 mots sur un écran).
- Reflex : 26b (pas d’états), 44c, 49b, 59, 72, 78 (h2 plus petits que le héros).
- Finish : F1, F2, F19, F21.
- Jugées : texte justifié ; légendes absentes ; carrousel (18) ; faux captcha et aucune mise en garde de confidentialité (déontologie § 4) ; droit français cité (honoraires, RGPD).

## Axes (par coût)
1. Lisibilité et contraste. 2. Une seule photo d’équipe au lieu du diaporama. 3. Matières détaillées (sous-matières publiées). 4. Retrait des promesses et du droit français. 5. Seul le mode full règle : hiérarchie typographique et composition.
