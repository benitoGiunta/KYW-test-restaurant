# Anti-slop : diabolo-events awwwards (23/12/2026)

Impeccable 4.13.20 : avant 17 signalements (5 slop, 6 distincts) ; après 9 (5 slop, 3 distincts).

## Changements
- Texte : surtitre du hero retiré (jours et heure passés dans l'accroche) ; triade, question rhétorique et chutes à deux-points réécrites ; titres de sections et 404 rendus concrets.
- UI : boutons, navigation, manches et titres du pied en casse de phrase (titres display inchangés).
- Mouvement : bordure vibreur limitée à 2 cycles ; point du grand circuit : un seul tour (fini avant 5 s) puis arrêt sur la ligne ; `motion/idle.ts` supprimé.
- Contraste : `--c-accent-fond` #c8281a (fonds sous texte clair), `--c-accent-texte` #f0442f (texte sur bitume), même famille.

## Signalements gardés
- `repeating-stripes-gradient` (5) : vibreur et damier, signature du circuit.
- `low-contrast` :hover (3) : faux positif, le damier `::before` peint un fond clair (vérifié au navigateur).
- `tight-leading` (1) : titre display, DA.

## Faits
- Histoire : « la société derrière le nom » retiré, le lien Diabolo Events / La Piste n'est pas prouvé (donnees.json, `histoire` et `manques`). Le pied associe toujours les deux noms (et le BCE) : à vérifier avec le client.
- DESIGN.md décrit encore le repos en boucle (26 s, allure au pointeur, défilement continu) : caduc.
