# Anti-slop · englebert-law · portfolio (24/12/2026)

## Mesure Impeccable 4.13.20 (`--no-config`, `dist/englebert-law/portfolio/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 13 | 13 | 0 | 2 |
| après | 13 | 13 | 0 | 2 |

## DA protégée
Orange #fb4f14, rose, blanc, encre ; Instrument Serif et Public Sans ; phrase empilée en mots géants (capitales), verbe « espacer », rideau en trois bandes.

## Changements
- UI : mise en garde du formulaire, barre orange à gauche remplacée par un filet horizontal (tell « colored left stripe »).
- Qualité : libellés, messages d'erreur et note du formulaire passés de 14-15 px à 17 px (R11 de REVUE-2, contact seulement).
- Texte : « 1 mai 2025 » devient « 1er mai 2025 » (typographie, date inchangée).
- Faux contenu : aucun.

## Gardé
- `overused-font` Instrument Serif (13, une par page et une dans le CSS) : police du gabarit, DA.
- Textes du cabinet (« Un avocat engagé », « virtuel, réel et rationnel », « horizon indépassable », « en pleine mutation ») : voix du client, vérifiée dans `data/avocats/englebert-law/`.
- Capitales des seuls mots géants ; pas de surtitre, de flèche, de numérotation ni de boucle relevé.
- `#cursor` et styles `[data-gl]` du socle : aucun élément ne les active.

## Laissé aux autres étapes (hors anti-slop)
- R10 (TVA répétée sur Honoraires), R12 (deux modes de message d'erreur), légendes photo à 14 px.

## Contrôle
Build 12 pages ; accueil et contact à 1440 et 390 (mouvement réduit) : `scrollWidth` égal à la fenêtre, 0 erreur console, pied KYW présent.
