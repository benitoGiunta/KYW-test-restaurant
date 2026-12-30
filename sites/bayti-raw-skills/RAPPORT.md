# Bayti · raw-skills · rapport

Site de 4 pages (accueil, carte, maison, infos) et une page 404 dans `dist/bayti/raw-skills/`. Build et `verifier-livraison.mjs` passent. Détail règle par règle : `CONTROLE.md`.

## QA
- Console et requêtes : aucune erreur. CLS 0 (mesures de l'agent captures, avant les retouches de phase 3).
- axe : 0 violation sur l'accueil et la carte (maison et infos non passées à axe). Contrastes « à vérifier » non tranchés par axe.
- Le signalement axe et « focus invisible » de l'agent captures : le focus est visible (faux positif dû au défilement fluide) ; l'alerte de contraste vient de la page 404 par défaut du serveur local ou du pied KYW, non modifiable ici.
- Audit : les tirets signalés viennent des horaires et des noms de plats ; le sitemap est bien généré.

## Réserves
- R8 : plus de 5 tailles de texte.
- R10 : bref fondu pâle pendant la transition de page.
- Transition vérifiée dans Chromium seulement ; aucun essai sur appareil réel.
- `pnpm index` non lancé (fichier partagé entre sites).

## Placeholders et éléments manquants (formule client)
Aucun texte de remplacement visible sur le site. À fournir pour l'enrichir :
- le logo en fichier vectoriel (le nom est composé en texte) ;
- des photos de la salle et de la façade ;
- l'année d'ouverture et les personnes derrière la maison ;
- le nombre de couverts, les conditions de privatisation et de livraison.
