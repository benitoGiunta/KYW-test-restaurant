# ETAT sabai-sabai-portfolio (phase 3 sur 3, QA terminée)

## Fait (phase 1)
- Gabarit Ardoise, contenu réel (site.ts, carte.json ~100 lignes), 18 photos WebP, 7 pages, pied KYW, noindex, mention maquette. DESIGN.md (matrice, décisions).

## Fait (phase 2)
- QA navigateur ciblée (Playwright maison, serveur port 4471 arrêté) : 6 pages en 1440, 320 et 375 ; aucune erreur console, aucun débordement horizontal ; clics réels des liens d'en-tête OK (elementFromPoint = `<a>`) ; bas de page 1440 : bande du site, mention maquette et logo KYW visibles ; barre fixe ne masque pas le pied.
- Signature : photo du Pad Thai (aperçu 4:5) dans l'espace libre à droite du nom, ≥ 1200 px, révélée par clip + dérive au scroll (`data-parallax`), cadre fin intérieur ; rond de craie orange tracé autour du prix du lunch (1,2 s après l'arrivée, statique en reduced motion, CSS seul).
- Interactions : rubriques (puces) dans chaque onglet pour sauter à une des 10 catégories de Plats (5 300 px de haut), défilement Lenis avec décalage de 168 px sous l'en-tête et les onglets collants, `scroll-margin-top` ; focus clavier visible ; onglets flèches gauche/droite vérifiés ; aperçu photo au survol vérifié (suit le pointeur, ligne en accent).
- Mobile : zones de toucher 44 px (`pointer: coarse`) pour liens de pied, nav, puces ; liens soulignés par trait agrandis par `::before` ; puces en défilement horizontal sans débordement de page.
- Reduced motion : pas de classe `motion`, lignes visibles, aucune opacité cachée, barre d'état statique, puces sans animation, ronds statiques.
- Finitions : « Panang , Kio Wan » corrigé (carte.json, 2 lignes) ; apostrophes droites de la barre d'état et du widget jour passées en ’ ; réservation : libellé « le site Thaï Café » (au lieu de « Réserver sur Réservation en ligne Thaï Café »).
- Build OK (`scripts/q.sh`), dist/sabai-sabai/portfolio/ à jour.

## Reste (phase 3 / captures)
- Shoot et audit complets par l'agent captures ; contrastes de l'accent orange sur fond clair (réservation) à confirmer par axe.
- RAPPORT.md, `gabarits/UTILISATION.md` (ajouter sabai-sabai à la ligne ardoise, gabarits/ protégé), `pnpm index` à relancer après phase 3.
- Aperçu au survol : l'image recouvre la description de la ligne survolée (comportement du gabarit, non modifié).
- Le statut « Fermé, ouvre aujourd'hui à 12h00 » dépend de l'heure du visiteur (horloge du conteneur de test).

## Pièges
- Les puces interceptent le clic (stopPropagation) pour ne pas laisser Lenis `anchors: true` sauter sans décalage.
- Photo d'accueil sans `data-intro` : le loader attend les `[data-intro] img` et l'image est masquée sous 1200 px.

## Placeholders / données non prouvées
Inchangés (voir phase 1) : aucune photo de salle, pas d'avis, téléphone = numéro central, geo null.

## Phase 3 (QA)
- Tiret « pomme–mangue » corrigé, rebuild OK, vérifié. Reste = faux positifs documentés dans RAPPORT.md. RAPPORT.md écrit. Site terminé ; `pnpm index` lancé.
- 2026-12-18 · publication : variante portfolio construite (build:site OK, noindex et kyw-footer vérifiés en local, index régénéré). Mise en ligne non faite : publication.md pousse seulement sur la branche de travail ; la publication Vercel passe par scripts/publier.sh (session de correction).
