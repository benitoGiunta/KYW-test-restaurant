# Anti-slop : Le Ponti 2, portfolio (23/12/2026)

Impeccable 4.13.20 (total / slop / défauts distincts) : avant 68 / 45 / 24 ; après 46 / 26 / 22. DA inchangée.

## Changements
- Texte : « grands classiques » retiré, redondance du manifeste coupée, « À ne pas manquer » devient « Quatre choix à la carte », terrasse et 404 réécrites.
- Faux contenu : le formulaire de réservation ne transmet rien, il est étiqueté ainsi (champs non obligatoires, bouton « Ouvrir Barestho »).
- Faux contenu : les 4 cartes de plats ne sont plus balisées en avis (`blockquote`/`cite`).
- UI : casse de phrase (boutons, bandeau, « fermé », titres du pied) ; eyebrow « Erreur 404 » passé dans le texte.
- Mouvement : bouton Pause du bandeau (vérifié 1440 et 390), badge fixe, objets flottants limités à un cycle, rebond retiré hors héros et boutons.
- Qualité : interlignage 1,3 (cartes, prix mobile, légendes).

## Gardés
- `bounce-easing` (boutons) : signature déclarée « rebondit (hero et boutons) » ; `bounce.out` des objets gardé aussi.
- `italic-serif-display` : italique d'accent des titres, identité (Zodiak).
- `marquee` : section conservée, désormais avec Pause.
- `cream-palette` : lin de la palette protégée.
- `cramped-padding` : bandeau, pied et sections pleine largeur, padding porté par les enfants (vu en capture).
- `low-contrast` 1,7:1 : fond bordeaux `::before` masqué au repos ; 1,6:1 : mot géant « Ponti » décoratif (`aria-hidden`).
- Capitales des noms de plats et du badge « attrapez-moi » : typographie de carte et sceau.

## Faits
Aucun corrigé (nombre de pizzas et de sauces conforme à `carte.json`).
