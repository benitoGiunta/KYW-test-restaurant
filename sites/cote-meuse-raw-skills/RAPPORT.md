# RAPPORT · cote-meuse-raw-skills (30/12/2026)

4 pages (accueil, carte, le bateau, infos) et une 404, direction « la coque du BelRive ». Sortie : `dist/cote-meuse/raw-skills/`.

## QA (socle_d5)
Tableau R1 à R22 et relecture R20 dans `CONTROLE.md`. Build final et `verifier-livraison.mjs` : OK. axe : 0 violation. Détecteur Impeccable non lancé.

Corrigé en phase 3 : prix du réveillon doublé, liste des services mal découpée, retrait de la grille des jours, plan illisible en mobile, ouverture de la page infos déséquilibrée, panorama agrandi au-delà de sa source, JSON-LD Event manquant, ponctuation du titre du menu.

Également corrigé : h1 de la carte qui descendait à 630 px à 1440 (435 px désormais). Réserve : survol à une propriété sur le lien du pied KYW (paquet commun).

## Éléments manquants (formule client, rien n'a été inventé)
- Heures de service précises : seuls les jours et les services sont affichés.
- Prix à l'unité des plats : servis dans le menu 3 services à 48 €.
- Horaire du midi du jeudi au samedi : sources divergentes, seul le soir est affiché.
- Carte : dernier menu publié (été 2026).
- Capacité de la terrasse : non indiquée.

## Placeholders
Aucun. Le plan d'accès est schématique et le dit.

## À prévoir
Après le 31/12/2026, un nouveau build remplace le réveillon daté par un exemple de menu de fête.
