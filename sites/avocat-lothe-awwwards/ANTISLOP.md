# Anti-slop : Pierre Lothe, awwwards (24/12/2026, avocat v1)

## Mesures (Impeccable 4.13.20, `--no-config`, dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 10 | 0 | 10 | 3 |
| Après | 8 | 0 | 8 | 2 |

## Texte
- « Matière éminemment sensible, enjeux particulièrement importants » : adverbes d'inflation retirés.
- « Je pratique avec passion » : « avec passion » retiré. « Bien souvent essentielle » et « Il m'apparaît essentiel » reformulés.
- « à vos côtés lors des vues des lieux » : « à vos côtés » retiré (le titre signature le porte déjà).
- Accueil, « Ce rôle-ci se lit à l'envers : … » (chute à deux-points) réécrit en phrase directe.
- Rendez-vous : « Le rendez-vous se prend auprès du cabinet » (phrase creuse) fondue dans la suivante.
- Cabinet : « J'agis donc comme un partenaire et aucunement comme un employé » retiré (« pas X mais Y » et cliché « partenaire » ; phrase du site du cabinet, l'indépendance reste dite juste au-dessus).

## UI et qualité
- Menu mobile : au survol et au focus, « Écrire au cabinet » était blanc sur blanc ; texte passé à l'encre (vérifié au navigateur).
- Interlignage de `.m` (citations) : 1,15 à 1,3.
- Aucun eyebrow, capitales espacées, flèche, dégradé de texte ni halo trouvé. Rotation du titre : bouton pause et mouvement réduit déjà présents.

## Signalements gardés
- `low-contrast` au survol 2,1:1 (7) : faux positif, le fond clair monte en `background-image` sous le texte encre (mesuré au navigateur sur les boutons des sections sombres).
- `tight-leading` 0,92 (1) : nom du lieu dans le h1 display (signature).
- « De quoi s'agit-il ? », « Devant qui devez-vous vous présenter ? », « Affaire non inscrite au rôle », « À vos côtés devant le … » : concept « Le rôle » déclaré dans DESIGN.md.

## Faits et contrôles
- Aucun fait ajouté, modifié ni corrigé. Palette, polices, mise en page et concept inchangés.
- Grep déontologie sur dist/ : seule occurrence « expertises » (honoraires publiés par le cabinet).
- Rebuild, captures 1440 et 390 (accueil, cabinet, menu) : rien de cassé, pas de débordement. Non commité.
