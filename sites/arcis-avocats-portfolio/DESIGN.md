# Arcis Avocats, variante portfolio

## Choix du gabarit
Données : deux associées, 12 matières sans texte, 30 publications, photos fortes, ni honoraires, ni FAQ, ni situations, ni horaires, nom court (5 lettres).

| Gabarit | Note /5 | Raison |
|---|---|---|
| d01, d04, d08, d14 | 1 | exigent des questions et réponses publiées |
| d02, d07, d11, d12 | 1 | exigent des situations formulées, non publiées |
| d03, d06 | 1 | exigent un barème |
| d05 | 1 | exige des juridictions |
| d09 | 2 | deux publics et situations non publiés |
| d10, d13 | 2 | exigent un texte ou une situation par matière (d13 déjà très employé) |
| d15 « Nom en mémos » | 4 | nom court, les publications et les matières sont des titres réels, jamais encore utilisé |

Retenu : **avocats-d15**. Adéquation estimée 75 % : nom de 5 lettres, corpus réel (42 titres), équipe et portraits publiés.
Limite : 42 titres au lieu d'une centaine (des modules restent pleins), matières sans texte.

## Structure
Conservé : nom en pavés, détachement vers la mosaïque, initiale en pavés sur les pages intérieures, clés sous le nom en mobile, 404 à lettre vide.
Retiré : questions, fiches matière, honoraires (paragraphe général sur Rendez-vous), équipe administrative, horaires, juridictions.
Ajouté : publications, bandeau adresse et deux téléphones, photo du duo, barre d'appel mobile à deux avocates.
Pages : accueil, matières, avocates, publications, rendez-vous, contact, mentions, 404.

## Direction artistique
Encre sur papier clair (gabarit) ; citron remplacé par un bleu clair tiré du logo (#A9DCE8, logo #3092B0), calque #CFE9F0.
Variable `--c-citron` conservée (nom du gabarit). Favicon « A » au bleu du logo ; OG : logo et duo.
Texte à 17 px au minimum, pavés compris. Clash Grotesk et Plus Jakarta Sans auto-hébergées.

## Motion et interactions (phase 2)
Verbe : détacher. Pose lettre par lettre, puis au défilement les pavés quittent ARCIS par paquets de matière et se posent
dans la mosaïque (retour en haut : le nom se recompose) ; sous 1200 px le nom plein, sur une rangée, tombe en pavés (sous les textes). Tuiles en stagger,
rideau encre entre les pages, ligne d'ancre allumée en vert calque clair. Aucun mouvement au repos ; reduced motion : statique.

## Révision 1
Accueil : 12 matières et 4 publications (liste complète sur sa page). Pavés en vol sous les tuiles posées, photos et légendes.
De 900 à 1199 px, pavés sans titre. Au téléphone : liste de matières sans lettres (matières avec avocate nommée), pas d'initiale en pavés sur les pages intérieures sous 600 px.

## Révision 2
Nom plein sous 1200 px (cinq lettres sur une rangée). Retour arrière : position conservée. Sous 900 px, l'en-tête est réservé par scroll-padding-top. Sans matière dans la mosaïque, la tuile Publications prend sa rangée. Pied KYW à 17 px.
