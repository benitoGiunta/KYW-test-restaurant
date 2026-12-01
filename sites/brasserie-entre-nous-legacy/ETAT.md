# ETAT · brasserie-entre-nous · legacy · phase 1 (2026-12-01)

## Fait
- AUDIT.md, DESIGN.md (Picks, Approche, Thème, Composants, Sur-utilisation 1 à 6), comp.md (c1 Ledge choisi), deal Darkroom (rouge), draw 4a4090, entrée dans `.hallmark/log.json`.
- Pages : `/` (hero Ledge, carte Switcher 46 lignes, coin du boucher, salle, horaires et accès, services et paiement, réservation et formulaire, pied) et `404`. Nav slab, KywFooter, noindex, mention portée par KywFooter.
- Build : `pnpm build:site sites/brasserie-entre-nous-legacy` passe, `dist/brasserie-entre-nous/legacy/` écrit. sloplint src --render : 0 FAIL réel (FAIL 34 sur Base.astro = faux positif, base.css porte `overflow-x: clip`), 1 WARN F15 sur base.css.

## Reste (phases 2 et 3)
- Nav mobile (liens masqués sous 60rem, seul Réserver reste), menu Popover.
- Jour courant du Schedule (`.is-today` stylé, non posé), reveal unique, états des contrôles (disabled posé, loading/erreur à faire), formulaire : `data-endpoint=""`, pas d'envoi ni message de retour (le submit recharge sur `#contact`).
- Reproduction (3 questions de comp.md), QA 375/1440/1920, axe, sweep complet, RAPPORT.md.

## Décisions et hypothèses
- Une page conservée (original one-page). Bandeau cookies, drapeaux de langue et carte Google chargée sur clic supprimés (dropped), remplacés par un lien d'itinéraire.
- Horaires du site d'origine retenus (Rankeat annonce autre chose : contradiction listée par la recherche, à confirmer). Adresse Rue des Carmes 83 (BCE et site).
- Photos : aucune photo du client hormis le hero de banque d'images (placeholder) ; salle (Wilfredor, CC0) et comptoir (Trougnouf, CC BY 4.0) sont des stand-ins marqués `data-placeholder`, alt = ce que la vraie photo devra montrer. Mises en noir et blanc par CSS.
- Slots `.fill` : « prix à confirmer » (tagliatelles pesto roquette, prix illisible), 1 seul. Prix à vérifier : entrecôte irlandaise 23,00 € (doublon 2300/23.00), penne Tartufatta (description à confirmer, retirée).
- Rien d'inventé : pas d'avis, note, histoire, équipe ni baseline. Phrase du hero tirée des spécialités du dossier. Mot de fin du pied « À très bientôt, entre nous. » : copie de maquette sans fait.
- Titre de page et description meta écrits (absents de l'original).
