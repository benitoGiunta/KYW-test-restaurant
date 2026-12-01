# Revue legacy · Pizzeria Roma · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 4 F3 restants non traités par consigne)

Lecture en une ligne : inchangée depuis la passe 1 (papier crème, bleu outremer, titres gothiques, carte en tableaux à filets, « Je réserve » et « Appeler » toujours visibles).

Méthode : REVISION-1.md vérifié ligne à ligne sur le `dist/` servi sur mon propre port (PID noté, arrêté par `kill`). Les captures de QA-revue2.md (03:02) PRÉCÈDENT le rebuild de `dist/` (03:12) : non utilisées comme preuve des corrections. Je n'ai pas relancé le build (dist/ cohérent avec src/ : textes et photos corrigés présents, `git diff` ne touche que les fichiers annoncés). Script maison : 8 pages x 1440/390, axe-core complet, console, requêtes, débordement, nombre de `<footer>`, h1, logo, mention, noindex, lang, dimensions des images ; 4 planches lues (accueil, sur-place, notre histoire, livraison à 1440 ; sur-place et accueil à 390).

## Vérification des corrections annoncées
- F1-1 bandes blanches : CORRIGÉ. PIL sur `dist/.../photos/` : 20 premières/dernières colonnes à 0 % de pixels > 240 (comptoir 0,0/0,6, ravioles 0,0/0,0, salle 0,0/1,2 arrondi du bord incliné, camionnettes 0,0/0,0) ; tailles du webp = `w`/`h` de `site.ts` (874x642, 862x642, 569x514, 1154x467). Captures : bande pleine largeur de l'accueil (1440 x 547) sans piliers blancs, `Notre histoire`, héros et ravioles de `Sur place`, camionnettes de `Livraison` sans cadre blanc, à 1440 et 390. Accueil (cadre 21/8) toujours bien cadré.
- F2-1 coquilles : CORRIGÉ. `dist/menu/` : « Méridional », « Salades de pâtes », « Pâtes, … mayonnaise », « ossobuco de veau, braisé » ; plus de « pates/moyonn/Meridional ». `git diff` de `carte.json` : uniquement ces 3 lignes (noms propres et prix intacts).
- F2-2 double contentinfo : CORRIGÉ. Pied du site en `<section aria-label="Coordonnées de la pizzeria">` ; 1 seul `<footer>` par page (16 cas) ; axe complet : 0 violation sur 8 pages x 2 largeurs, `404.html` réelle comprise, aucun `region`.

## Critères de publication (mesurés)
Console 0 erreur, 0 requête en échec ou statut >= 400 (16 chargements) ; 0 débordement (scrollWidth = fenêtre) ; un h1, `lang="fr"`, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW sur les 8 pages x 2 largeurs ; JSON-LD présent sur les 8 pages ; aucune nouvelle donnée ajoutée par la révision (diff de contenu limité aux coquilles). Le « brokenImgs » de mon script est l'image `loading="lazy"` non encore chargée (aucune requête en échec), pas un défaut.

Scores /10 : design 8 (bandes blanches disparues, photos pleine largeur nettes) ; usabilité 8 (inchangé, actions toujours en en-tête, mobile propre) ; créativité 6 (inchangé) ; contenu 9 (carte sans coquille, 0 invention) ; technique 9 (axe 0 sur 16 cas, 0 console, 0 débordement).

## Findings restants (F3, non traités en révision par consigne, non bloquants)
- F3-1 · pas d'`og:image` (inchangé depuis la passe 1).
- F3-2 · lien téléphone de `/contactez-nous/` signalé à 21 px de haut en passe 1 : non remesuré (mon filtre ignore les liens `inline`), à traiter avec `display: inline-block; min-height: 24px`.
- F3-3 · numéros décoratifs 1 à 4 devant les quatre slogans de l'accueil toujours présents (capture accueil 1440, 2e vue).
- F3-4 · nouvelle observation : la photo de salle (`salle.webp`) est une photo client prise de travers (inclinée d'environ 35 °) ; sans bande blanche désormais mais l'effet reste étrange en héros de `Sur place` (capture sur-place 1440 et 390). Option : la réduire ou la déplacer hors du héros ; non bloquant, c'est la source du client.

## Ce qui est bien (à ne pas casser)
1. Carte exacte (94 plats, 0 écart avec `donnees.json`) et maintenant sans coquille.
2. Honnêteté du contenu : mention, logo unique, noindex, formulaire qui n'envoie rien et le dit.
3. Mobile 390 pensé : en-tête compact avec « Je réserve », photos plein cadre sans bandes, 0 débordement.
