# Anti-slop : incorrect, portfolio

Impeccable 4.13.20 (`detect --json --no-config dist/incorrect/portfolio/`) : avant 180 (slop 8, 22 distincts), après 152 (slop 8, 9 distincts).
DA inchangée : palette, Archivo, gabarit « affiche », titres en capitales, ombres dures, galerie inclinée, Dwight Schrute.

## Changements
- Texte (15) : chapôs et titres formulés (triade, chute, question), 404, étape à emporter, phrase « Ici, pas de gastro ».
- Libellés et descriptions de plats : casse de phrase (bento, légendes de galerie, formulaire, pied, badges, `.ui`, sources).
- Mouvement : bandeau des pizzas seulement au défilement, disque seulement au survol, lévitation du plat supprimée, rebonds remplacés.
- Décor : numéros 01-08 de la galerie retirés, flèche des horaires remplacée par un tiret.
- Faux contenu : le formulaire de réservation dit que ses champs ne sont pas transmis à Barestho.
- Qualité : texte du disque en encre (2,8:1 avant), survol du logo en rouge texte, interlignage 1,3 (définition, baseline).

## Signalements gardés
- `hard-offset-shadow` (130) : collage d'affiches, signature du gabarit.
- `cream-palette` (6) : palette protégée.
- `low-contrast` au survol : remplissages `::before` (vérifié au navigateur sur « Réserver » de la navigation).
- `shape-assembled-illustration` (2) : le Dwight Schrute dessiné, signature.
- `cramped-padding` (2) : bandeau pleine largeur et plan.
- Gardés aussi : capitales des boutons, de la navigation et de la pastille (affiche) ; 01-05 (ordre réel des couches) ; flèche au cœur du disque.
- « Le goût, la qualité et l'audace » : formule reprise d'ELLE Belgique (dossier.md).

## À confirmer
- Horaires : `donnees.json` les note « à confirmer » et les sources se contredisent ; le site ne l'affiche pas (`horairesNote` vide). Non modifié.
