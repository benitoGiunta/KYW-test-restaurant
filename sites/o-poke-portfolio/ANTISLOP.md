# Anti-slop, O'Poké portfolio (23/12/2026)
Impeccable 4.13.20 : avant 53 (31 slop, 24 distincts) → après 35 (22 slop, 15 distincts).

## Changements
- Texte : slogan, titre du manifeste, titres du poké bowl, de la carte et des avis, paragraphe prix, 404, pied de page, état d'ouverture.
- UI : surtitres retirés ; capitales espacées passées en casse de phrase (libellés, boutons, bandeau) ; bandeau fixe ;
  flottement limité à un cycle ; pastille tournant avec le défilement seulement.
- Qualité : rouge #e8392e éclairci en #ee453a (encre 4,5:1) ; `--t-xs` 13 px ; interlignage des légendes 1,3 ; chiffres des étapes en encre.

## Gardés
- `bounce-easing` : signature « rebondit » (DESIGN.md) ; `italic-serif-display` : italique d'accent ; `cream-palette` : palette protégée.
- `cramped-padding` : mot « À table ! » rogné et sections pleine largeur (faux positifs).
- `low-contrast` survol 1:1 : fond `::before` masqué au repos (survols vérifiés au navigateur) ; 3,1:1 carte : bouton `.btn--lin` sur canard, même `::before`.
- Étapes 1, 2, 3 de la page Commander : vraie séquence.

## À signaler
- Le bandeau d'état ignore les jours fériés (25/12, 01/01).
- Slogan d'exemple (`placeholder: true`) sans marque visible ; l'avis négatif du site actuel n'est pas repris.
- DESIGN.md parle encore de boucles (bandeau, flottement) devenues fixes ou limitées.

## Faits corrigés
Aucun (horaires et prix conformes à donnees.json / carte.json).
