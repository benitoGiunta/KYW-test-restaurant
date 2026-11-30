# RAPPORT : cote-meuse · portfolio (QA, phase 3 sur 3)

Gabarit Marée. Build final : `pnpm build:site sites/cote-meuse-portfolio` OK, 8 pages, dist/cote-meuse/portfolio/.

## Corrections de la QA
1. **CLS accueil desktop 0,121 -> 0,002** : la taille CSS initiale du nom (13,6 vw) était très inférieure au résultat du fit (~18,96 vw pour « Côté Meuse » sur une ligne) ; le nom devenait visible avec un décalage de ~12 px. `.nom > span` passé à 18,9 vw (base.css). Au passage, l'intro du hero n'anime plus que l'opacité (plus de translation y) pour le nom et les mots-univers. Vérifié par PerformanceObserver (une seule entrée de 0,002) et par shoot ciblé de l'accueil : CLS 0,002 desktop, 0,011 mobile, LCP desktop 88 ms.
2. **/histoire/ : mention « Paris Match Belgique, 31 juillet 2024 » répétée** (WARN audit) : la citation de source n'apparaît plus qu'après la dernière citation.
3. **404, contraste du pied KYW (axe, 4,36:1)** : non reproduit au re-test (0 violation) ; la mesure initiale venait d'un état de fondu en cours. Aucune modification.

## Vérifications ciblées (captures et axe)
- Accueil, /histoire/, /terrasse/, /reservation/, 404 : 0 erreur console, 0 requête en échec, 0 violation axe, pas de débordement horizontal (desktop, mobile), CLS <= 0,011.
- Captures lues : hero accueil 1440 (nom sur une ligne, bord à bord, nav lisible), /histoire/ (section chef, jauge de marée visible à droite).
- Non refaits (déjà traités en phase 2) : clics d'en-tête, bas de page 1440, reduced motion.

## Points ouverts (non bloquants)
- `robots.txt` (Disallow: /) présent dans public/ mais non servi sous /cote-meuse/portfolio/ ; sitemap généré dans le paquet. Voulu pour une maquette noindex (balise meta noindex sur chaque page).
- 30 éléments axe « à vérifier » en contraste sur l'accueil (texte sur photo / dégradé) : revue humaine.
- Poids /terrasse/ ~1030 Ko (photos) : acceptable.
- Mots-univers mono du hero sur la photo : lisibles, contraste à confirmer visuellement.

## Placeholders
- Adresse e-mail info@cotemeuse.com : issue de donnees.json (affichée avec la mention « adresse illustrative » si marquée placeholder).
- Horaires illustratifs : jeudi-samedi 19h-22h, dimanche 12h-15h (Paris Match ajoute le midi, à confirmer).
- Bouton/mentions « illustrative » : étiquette `btn__illu` sur les actions de données non confirmées.
- Non repris faute de vérification : notes TripAdvisor / Tablebooker, ancien menu 60 €, ancien nom La Cuisine du BelRive.
- Logo client non utilisé (marque en texte Gambetta) ; mention « BelRive depuis 2023 » à confirmer.

## Leçons structurelles
- Taille CSS initiale d'un nom fitté : la calibrer sur le fit réel (voir data/usage/test-3/lecons-proposees/cote-meuse.md). Le gabarit Marée garde 13,6 vw, adapté à un nom long.
