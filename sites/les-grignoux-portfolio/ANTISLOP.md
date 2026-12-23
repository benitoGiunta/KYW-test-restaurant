# ANTISLOP, les-grignoux portfolio (23/12/2026)

Impeccable 4.13.20 : avant 75 (41 slop, 30 distincts) ; après 37 (16 slop, 20 distincts).

## Changements
- Texte : 7 passages réécrits (« au cœur de », « fait la part belle », chutes à deux-points).
- UI : surtitres retirés (La maison, Le menu, Les formules → h2 visible, Horaires, Erreur 404) ; capitales espacées passées en casse de phrase ; rebonds remplacés par power3.out et une courbe sans dépassement.
- Boucles : bandeau d'état fixe (adresse et réservation masquées à 390 px) ; flottement des objets et rotation de la pastille limités à un cycle ; texte circulaire ajusté (textLength).
- Faux contenu : les formules ne sont plus balisées en `blockquote` (ce ne sont pas des avis) ; ligne « Bar : horaires du bar » retirée.
- Qualité : `--t-xs` 13 px, pastille 13 px, interlignage des légendes et cartes ≥ 1,3.

## Signalements gardés
- italic-serif-display (16) : italique d'accent du gabarit, signature.
- cramped-padding marquee et sections : fond plein largeur, contenu en `.wrap` (vu en capture).
- low-contrast « :hover » et 1,8:1 : remplissage `::before` masqué au repos ; survols des boutons vérifiés au navigateur (encre sur vert ou lin, lin sur encre).
- low-contrast 1,5:1 : non reproduit dans le DOM rendu (accueil 1440 et 390).
- Pied KYW en 12 px : composant partagé `packages/kyw-footer`, non modifié.

## Faits
- Méta-description de Venir : « bar de 11h à minuit » était faux (donnees.json : 11h-23h du lundi au mercredi, dès 12h le week-end) ; remplacé par « bar ouvert tous les jours, cuisine dès 12h ».

## À signaler
- Horaires valables du 1er avril au 31 décembre seulement (donnees.json) : janvier à mars inconnus, à vérifier avant le 01/01/2027.
- DESIGN.md parle encore des formules « à la place des avis » (inchangé).
