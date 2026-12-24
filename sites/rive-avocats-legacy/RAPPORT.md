# Rive Avocats · variante legacy · 24/12/2026

## 1. Approche conservée
| | Origine (Wix) | Legacy |
|---|---|---|
| Type | accueil long + pages personnelles | gardé |
| Hero | affiche avec photo | texte sur marine et vue de Namur, diagonale du logo |
| Nav | barre | barre collante, menu popover sous 60rem |
| Animations | reveals | une seule diagonale tracée |

Détail des axes : AUDIT.md et DESIGN.md.

## 2. QA (phase 3)
- Accueil, fiche, clavier, survol : voir QA-build.md (axe 0, LCP mobile 1,2 s, CLS 0, aucun débordement).
- Corrigé : page Liens utiles (quatrième groupe orphelin, titres trop grands) : 4 colonnes, 2 puis 1, titres réduits ; raisons des mentions « dropped/reworded » complétées.
- La « 404 » de QA-build.md (contraste 4,36:1, lien 128x20) n'est pas celle du site : adresse inconnue servie avec la 404 générique de dist/. La 404 du cabinet (404.html) est propre.
- WARN d'audit (polices ttf/otf, 1,5 Mo) : Google Fonts, déclaré dans la page de protection des données ; non modifié.

## 3. Sloplint
Avant : 157 FAIL, 53 REFLEX. Après : 0 FAIL, 0 REFLEX. Levées : 44c, 77, 78, 49b (tête de page.css).
WARN écartés : 49 (« Écrire à » : `.btn` est en nowrap) ; kept (before.json porte sur l'ancien HTML, non comparé).
Dropped et reworded : en tête de page.css. Build : passe.

## 4. Review
Finish review faite par l'agent lui-même (`self`, aucun outil de sous-agent) : grille de liens, mentions dropped, lecture de la 404. Jury non lancé.

## 5. Faits manquants et contrôle déontologique
Aucun placeholder. Absents : numéro de TVA, barreau d'inscription, portrait et page de Rosalie Dognies, portrait de Lisa Signore, téléphone d'Hélène Gribomont.
Grep § 9 sur dist/rive-avocats/legacy/ : une occurrence, « 3% » dans une URL encodée, conservée.

## 6. Matériel à demander au cabinet
Composition de l'équipe (Lisa Signore), portraits manquants, auteur de la vue de Namur, BCE des associées, barreau. La photo qui améliorerait le plus la page : l'équipe au complet au cabinet.

## 7. Leçons
La « 404 » de l'agent captures peut être la 404 racine de dist/, pas celle du site.
