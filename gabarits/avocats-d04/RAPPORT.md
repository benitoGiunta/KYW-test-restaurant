# Rapport avocats-d04

Concept : « Prenons le temps d'en parler » joué à la lettre : trois mots empilés dont l'interligne s'ouvre pour laisser passer les phrases du cabinet.

## QA (phase 3)
- Build OK, 19 pages.
- Contrôle de toutes les routes à 390, 768, 1440 et 1920 : pas de débordement, un h1 par page, 0 erreur console, axe (390 et 1440, mouvement réduit) sans violation.
- Corrigé : contraste rose sur garance (4,45:1) en passant la garance de #B8322A à #B02E27 ; meta description des mentions ; `og.jpg` remplacé par l'ouverture.
- Mesures avant correction (`QA-build.md`, 3 pages) : LCP mobile au plus 1,05 s, CLS 0 ; audit 0 FAIL.
- Menu mobile ouvert au clavier, vérifié.

## Placeholders
- Langues des avocats, étapes du dossier et documents à apporter : marqués « exemple ».
- Perrine Colot et Inès Pierard sans portrait : initiales.

## Ce qui manque
- Conditions de l'abonnement (non publiées).
- Portrait net de Me van Helleputte (source de 172 px, non agrandie) et photo de groupe actuelle.

## Leçons structurelles
- Un fond monochrome saturé avec texte clair : calculer le contraste dès les tokens (4,45:1 passe à l'oeil, pas à axe).
- En capture pleine page, les images `lazy` sortent vides : faire défiler avant de conclure à une image cassée.
