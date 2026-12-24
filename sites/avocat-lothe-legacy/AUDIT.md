# Audit Hallmark · Pierre Lothe, avocat · 2026-12-23

**Source** : data/avocats/avocat-lothe/site-actuel (13 pages HTML, captures). Genre inféré : modern-minimal pour l'audit, editorial pour la refonte (site de texte, cabinet d'une personne).

## Lecture en quatre lignes
- Pour quoi : trouver un avocat à Namur et le contacter.
- Reste : routes, matières, textes à la première personne, bleu du logo, vue aérienne de Namur, portrait.
- Se lit généré : trois tuiles photo clichées (83), grille d'icônes (3), texte pâle, carrousel.
- Cassé : coordonnées en image, pas de lien d'appel, images absentes (76), script « $ is not defined », seuils de 2017.

## Structure d'origine
Menu à six entrées ; accueil : logo, question, photo aérienne sous six matières, présentation, trois tuiles ; pied « Pierre Lothe ». Mobile : liste déroulante « Aller vers ». Posture calme.

## Findings (sloplint --before : 92 FAIL, 89 REFLEX, 63 WARN ; détail .hallmark/before.txt)
- Floor : 58 (mots par écran), 76 (images absentes), scripts en erreur.
- Reflex : 25, 26b, 39b, 44c, 49b, 59, 77, 78.
- Finish : F1, F2, F21, F23.
- Jugées (gates § 5) : 8 gabarit héros/tuiles/CTA ; 83 photos de stock clichées ; 63 méta jointes absentes. Les autres non jugées en phase 1.

## Axes (coût croissant)
Coordonnées en texte, contraste, mesure de ligne ; puis index des matières ; seul le mode full règle la composition et la typographie.
