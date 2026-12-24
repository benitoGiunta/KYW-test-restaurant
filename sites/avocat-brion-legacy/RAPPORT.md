# Yvon Brion, avocat · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
| Point | Origine (WordPress) | Legacy |
|---|---|---|
| Type | multi-pages | multi-pages, 9 routes et 404 |
| Hero | carrousel, posture Poster | photo de la Meuse fixe, Poster gardé |
| Nav | marque à gauche, liens à droite | gardée, menu Popover sous 72rem, téléphone et adresse en tête mobile |
| Matières | 4 cartes à icône marteau | registre des 10 matières (signature) |
| Avocat | bloc | fiche sourcée, sans portrait |
| Animations | carrousel | aucune, états seuls |

Dérogations : carrousel en photo fixe (gate 18) ; pages « en construction » fusionnées dans le registre ; carte à l'ancienne adresse remplacée par un lien d'itinéraire.

## 2. Axes traités (AUDIT.md)
- Faux contenu retiré (widget Paris, horaires, lorem, « Spécialités ») : grep du § 5.
- Matières en registre ; formulaire avec mise en garde, sans envoi (`data-endpoint=""`) ; page Mentions.
- Tokens et rythme refaits (`src/styles/`).

## 3. sloplint
- Avant : 93 FAIL, 10 REFLEX, 8 WARN.
- Après (src et 9 routes rendues) : 0 FAIL, 0 REFLEX, 6 WARN, 10 WAIVED (gate 77), 6 NOTE (58).
- WARN écartés : 49 (×4), `.btn` et les liens de nav portent `nowrap` ; kept (×2), l'ancien site n'est pas rendu au même emplacement.
- 404 : exclue du rendu (le serveur de dev répond 404, sloplint la compte en échec) ; son build porte pied KYW, noindex et mention.
- Kept : « nothing recorded », contrôle fait à la main : l'ancien site n'avait ni `tel:` ni `mailto:` ; liens internes WordPress remplacés par les nouvelles routes. `compare.html` non produit.
- Dropped et Reworded : en-tête de `src/styles/page.css`.
- Build : OK, 10 pages ; noindex, mention et `kyw-footer` sur 10/10.

## 4. QA et revues
- Corrigé en phase 3 : h2 de Déontologie de 31px à la taille de section (gate 78) ; fiches `<dl>` empilées sous 40rem (le libellé « Règles professionnelles » chevauchait sa valeur) ; espace entre le paragraphe et la fiche (Votre avocat).
- Captures de l'agent « captures » (accueil, Votre avocat) : 0 erreur console, 0 violation axe, pas de débordement ; LCP mobile 1448 ms ; CLS ≤ 0,007.
- Finish review : auto-notation (`self`), pas d'outil Agent. L'ancien site montrait quatre matières d'un coup d'oeil avec des images ; le registre les montre toutes mais sans visuel.
- Jury : non lancé. `preflight.json` : non produit.

## 5. Faits manquants et contrôle déontologique
Aucun placeholder. Absents et donc non affichés : horaires, honoraires et tarifs, aide juridique, portrait, assureur RC.
Grep du § 9 sur `dist/avocat-brion/legacy/` : deux occurrences, « 3% » et « 63% », issues de l'encodage de l'URL d'itinéraire. Aucun manquement.

À confirmer auprès du cabinet (hors site) : adresse BCE (Chaussée de Charleroi 63/002) ; licence de la photo de la Meuse ; « Juges aux affaires familiales » (terme français, repris de son texte).
À noter avant mise en ligne réelle : polices chargées depuis Google Fonts (à auto-héberger).

## 6. Demande de matériel
- Portrait de Me Brion, vertical, au moins 1200 x 1500 px : la photo qui améliorerait le plus le site.
- Façade ou bureau du cabinet, horizontal, au moins 2200 px, pour le plan d'accès.
- Horaires de contact et mode de calcul des honoraires.

## 7. Leçons structurelles
Voir `data/usage/avocats-1/lecons-proposees/avocat-brion.md`.
