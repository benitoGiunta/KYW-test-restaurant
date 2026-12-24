# Anti-slop : pizzeria-de-boninne legacy (23/12/2026)

## Mesure Impeccable 4.13.20
- Avant : 1 signalement (0 slop, 1 quality), 1 distinct.
- Après : 1 signalement (0 slop, 1 quality), 1 distinct (gardé, voir plus bas).

## Changements (8 textes)
- Histoire : accroche et trois paragraphes redondants ramenés à une accroche et deux paragraphes courts (retrait de « Notre passion : », « à cœur de », « que ce soit », des triades et redites).
- Formulaire : annonce avant la saisie qu'il n'envoie rien, avec le numéro cliquable ; message d'envoi donne le numéro.
- Jours fériés et 404 (texte, méta-description) : formules à deux-points et chute retirées.
- UI, palette, polices, mise en page, concept : inchangés.

## Signalements gardés
- `cramped-padding` sur `<ol>` (index de la carte du hero) : faux positif, le retrait est porté par les liens (44 px) ; signature déclarée.
- Titres et rubriques en capitales condensées : DA (Darkroom).
- Trois valeurs en colonnes : valeurs du client (donnees.json), traitement typographique sans cartes.
- Pied KYW à 12 px et lien « Réalisé par » de 24 px : composant `packages/`, hors périmètre.

## Faits
- Aucun fait corrigé. « Depuis plus de dix ans » conservé (la source dit « 12 ans », non daté).
