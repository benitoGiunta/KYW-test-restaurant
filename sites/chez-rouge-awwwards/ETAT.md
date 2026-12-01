# ETAT : Chez Rouge awwwards, fin de phase 1
## Fait
Brief, 3 concepts, Concept Card, système (DESIGN.md) ; scaffold, engine verbatim (copié du socle d'un site frère), Base.astro, Header, Footer + KywFooter ; site.ts ; 5 pages statiques (accueil, carte, histoire, réservation, 404) ; images (facade.png recadrée, logo.png) ; polices ; favicon, og.png ; build OK (scripts/q.sh) ; mesures hero 4 tailles, aucun débordement à 390 px.
## Reste (phases 2 et 3)
Signature : tracé du dessin et allumage du panneau rouge, soulignés qui se tracent, rideau rouge de transition (`motion/setup.ts` est vide), état de repos (panneau qui respire, jour courant du tableau), hover des plats, reveals. QA navigateur, audit, jury, points 42 à 63.
## Décisions et pièges
- Pas de loader, pas de GL. Fond blanc pur (le multiply est inopérant car #main crée un contexte d'empilement).
- À 1280x720 le bas du CTA du hero est à 758 px (> 720) ; le bouton Réserver de l'en-tête reste visible.
- og.png rogné sur la façade (capture de l'accueil) : à recomposer en phase 3.
- Contraste 12 à 15 zones « needs review » de axe : à trancher en phase 3.
