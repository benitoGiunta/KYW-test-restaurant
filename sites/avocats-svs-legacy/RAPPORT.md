# Rapport · SVS Avocats · variante legacy (23/12/2026)

Sortie : `dist/avocats-svs/legacy/` (accueil, mentions, 404). Build : OK.

## Corrigé en phase 3
- `og.jpg`, canonical, Open Graph et carte Twitter ajoutés.
- Titre du hero : 3 lignes au lieu de 4 à 375 px.
- Mentions : titre et texte en deux sections (hero dépassant à 1920x1080) ; lien e-mail à 44 px.
- « Acceptent l'aide juridique » dit une seule fois ; survol du logo visible.

## QA
- sloplint (statique et rendu, accueil et mentions) : 0 FAIL, 0 REFLEX, 0 WARN, 5 waivers, 2 NOTE (58).
- 320, 375, 1440 (accueil, mentions, 404) : aucun débordement, aucune erreur de page, aucune image cassée, noindex et pied KYW présents, liens et boutons à 44 px (pied KYW partagé exclu).
- Contraste minimal mesuré : 5,49:1.
- Captures de construction (avant corrections) : axe 0 violation sur accueil et mentions. Le défaut de contraste et la cible de 20 px de la « 404 » venaient de la 404 racine de `dist/`, pas de celle du site.
- Audit : WARN sitemap/robots ignorés (faux positifs sous `base`).
- Finish review : auto-notation (`self`, pas de sous-agent). `jury` non lancé.
- `--kept` : lien et champ d'origine inexistants ; deux textes d'attente reformulés (consignés en tête de `page.css`, WARN « raison courte » du script) ; second numéro « 0841 / 22 26 42 » retiré.

## Placeholders
Aucun contenu inventé ni illustratif (seule la mention du pied KYW).

## Hypothèses
- « Avocate » pour Aurélie Caruso et Manon Willems : d'après le prénom, à confirmer par le cabinet.
- Matières et titre de spécialiste (Me Versailles) : annuaire AVOCATS.BE.

## Demande de matériel
Aucun emplacement vide. La photo la plus utile : les trois avocats dans le cabinet (paysage, 1600 px au moins). Ensuite : façade rue Saint-Jacques, portraits (4:5, 800 px). Informations : horaires, honoraires, accès PMR, présentation des avocats.

## Reste
`pnpm index`, push et publication : à la charge de l'agent publication.
