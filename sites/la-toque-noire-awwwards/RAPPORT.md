# RAPPORT : la-toque-noire / awwwards (phase 3, QA, 01/12/2026)

## Corrections (chacune vérifiée par capture ciblée ou audit)
- og.png 1200x630 composée depuis le hero réel (nom, toque, adresse lisibles ; 57 Ko) : FAIL audit og:image levé.
- Pied KYW : cible du logo 128x20 portée à 44 px de haut, texte de la note assombri (#3f4d52) : axe color-contrast de la 404 levé, 0 petite cible.
- /carte/ : phrase « Vins au verre et en pichet » répétée (rail + titre) ; le rail dit « Vins au verre ». WARN levé.

## Mesures finales
- audit.mjs : 0 FAIL, 1 WARN (« no sitemap » : la racine de QA n'a pas de sitemap ; `sitemap-index.xml` est dans dist et lié par Base).
- 404 et carte : 0 erreur console, 0 requête échouée, 0 axe sérieux, pas de débordement, 0 noHoverChange, LCP mobile ~1000 ms, CLS 0,003, JS 60 Ko gz, page la plus lourde 157 Ko, réduit : 0 caché et immobile.
- Meta robots présent sur toutes les pages (grep vide).

## Justifié, non corrigé
- `keyboard.skipLinkFirst` = false : faux négatif de l'outil (regex sur le libellé, « Aller au contenu » n'y figure pas) ; le lien est bien le premier arrêt.
- `colorOnly` accueil (tél. +32 81 30 87 05) : le survol épaissit aussi le soulignement.
- Score jury : non réalisé (critique neuf non lancé, budget de réponses ; pas d'outil Agent). Écart à combler par la revue suivante.
- « Retirer un accessoire » : non fait cette passe.

## Placeholders / données illustratives
- Aucune photo (pas d'images) ; horaires du midi « à confirmer » ; réservation par tel: et commande eatbu ; équipe : seul le titulaire BCE ; mention « Maquette KYW, certaines données sont illustratives » dans le pied.
