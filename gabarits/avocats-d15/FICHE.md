# avocats-d15 « Nom en mémos »

## Pour qui
- Cabinet qui publie beaucoup de questions et de mémos et dont le nom est court. Gamme G1/G2.
- Segments : droit des particuliers et des entreprises, cabinet généraliste en association.
- Ambiance : nette, éditoriale, encre, citron et vert d'eau.
- Parcours : lire le nom, ouvrir une question, puis prendre rendez-vous ou appeler. Conversion en un clic depuis chaque page (en-tête, barre basse mobile).

## Pages (18)
Accueil, questions, matières et 9 fiches, avocats, honoraires, rendez-vous, contact, mentions, 404.

## Sections
Nom en pavés-titres (accueil), détachement vers la mosaïque au défilement (≥ 900 px), filtre par matière, initiale en pavés sur les pages intérieures, situations et questions par matière, équipe, honoraires, 404 (lettre sans titres).

## Composants
`Lettre`, `Memo`, `Entete`, `Visage`, `Photo`, `Header`, `Footer` ; `lib/paves.ts` (pavage), `lib/glyphes.ts` (modules 3 x 5), `scripts/noms.ts` (mesure, pose, détachement). Contenu dans `src/data/site.ts` et `src/data/memos.ts`.

## Limites
- Nom court (5 à 7 lettres) : un nom long rend les modules trop petits. Les lettres du nom sont à dessiner dans `glyphes.ts`, et le mot est aussi écrit en dur dans l'accueil et la 404.
- Demande une centaine de titres réels ; avec peu de titres les lettres restent surtout pleines.
- Sous 900 px, le nom est en pavés sans texte ; les titres sont dans la mosaïque.

## Données exigées
Titres de mémos ou de questions (avec réponses pour une partie), matières avec résumé et situations, équipe (nom, rôle, portrait), adresse, téléphone, e-mail, horaires (« 08h30 à 17h30 »), TVA, barreau.
