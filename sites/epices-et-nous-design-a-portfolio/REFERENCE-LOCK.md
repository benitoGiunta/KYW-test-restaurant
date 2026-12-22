# Épices & Nous · approche A (skill Refero 1.0.4, sans MCP)

## Brief (format Refero)
Designing un site vitrine de restaurant pour des convives namurois (couples, familles, repas d'affaires du midi) sur le web (mobile d'abord pour l'accès et l'appel, desktop pour la carte).
Goal : réserver une table (lien en ligne ou téléphone) après avoir vu la carte et les prix.
Tone : maison de couple, généreuse, précise ; « relevée » sans être tape-à-l'œil.
Main objection/risk : « est-ce ouvert quand je veux venir ? » (horaires étroits : midi en semaine, soir 19:00-20:30, fermé lundi et dimanche) ; « combien ça coûte ? ».
Must remember : le logo épices & nous (minuscules géométriques, deux pastilles d'épices) et l'heure d'ouverture visible tout de suite.
Constraints : faits du dossier seulement, Astro, pied de page KYW, AA, reduced-motion.
Research needed : styles (pas de MCP → références embarquées + identité existante + photos), screens (carte de restaurant, horaires), pas de flow (réservation externe Wix).
Path : direct build sur direction verrouillée (pas d'utilisateur pour choisir entre 3 options).

## Recherche (sans MCP : sources disponibles)
- Identité existante : logo vectoriel lisible dans les PNG (taupe #5C5548, orange #F79C31, monoline géométrique tout en minuscules, deux pastilles : un anneau à point, un anneau étoilé de points).
- Captures du site actuel : fond taupe, bandeau crème, titres en serif italique orange (« Notre histoire / celle de la passion d'un couple »), badges Michelin/G&M en vignettes, polaroïds.
- Photos : plats en lumière basse, fonds ardoise/gris anthracite, assiettes blanches ; salle grise et verrière sombre ; façade grise.
- Références embarquées : anti-ai-slop (#2 cartes, #3 sombre par défaut, #4 serif éditoriale crème, #7 moyenne, #9 média), typography, color, craft-details, copywriting, motion.

## Reference lock
Primary reference/direction : le système du logo (monoline géométrique en minuscules, taupe + orange, pastilles), traité en site image-led sur toile claire « nappe » gris neutre.
Preserve : 1) titres en minuscules dans une géométrique proche du logo (Jost), jamais de serif italique ; 2) taupe #5C5548 = surface du logo et texte secondaire ; 3) orange = action (réserver) et pastilles, rien d'autre ; 4) photos plein cadre, grandes, sans cadre blanc ; 5) prix en chiffres tabulaires.
Borrow only : de la capture actuelle, le bandeau taupe comme surface où vit le logo clair (horaires/réservation) ; des photos, le gris ardoise comme neutre.
Role rules : orange #F79C31 uniquement en fond de bouton « réserver » (texte foncé dessus, contraste 8:1) et dans les pastilles d'état ; jamais en texte sur blanc (2,1:1) ni en fond de section. Taupe en aplat uniquement pour la bande « venir » où le logo clair est posé.
Media strategy : vraies photos (astro:assets, AVIF/WebP) ; hero en direction artistique (paysage desktop, portrait mobile) ; aucune illustration simulée.
Reject : crème + serif italique + mot en couleur (le site actuel le fait déjà et c'est le n°4 de la skill) ; badges Michelin/G&M en vignettes ; cartes à ombre ; héros texte à gauche / image à droite ; mode sombre global (photos sombres ≠ site sombre).
Token commitments : fond #FFFFFF, surface #EFEEEB, texte #26231F, secondaire #5C5548, filets #D9D6D0, action #F79C31 / texte #26231F, rayon 2px (boutons) et 0 (photos), pas d'ombre.

## Decision ledger
| Décision | Source | Rôle préservé | Pourquoi |
|---|---|---|---|
| Jost 400/500, minuscules pour les titres | logo + typography.md (une famille, poids) | titres = voix du logo | prolonge l'identité sans recopier le wordmark |
| Orange = CTA seul, texte foncé dessus | logo + color.md (contraste) + anti-slop #8 | CTA-only | orange sur blanc échoue AA |
| Bande taupe « venir » avec logo clair | logo fond brun (PNG 27) + capture actuelle | surface du logo | ancre la marque en bas de chaque page |
| Statut « ouvert ce soir / fermé, rouvre mardi » calculé en direct | brief (objection horaires) + copywriting (faits > adjectifs) | pastille orange = état | détail mémorable et utile |
| Carte en lignes nom/description/prix, filets fins, sans cartes | screens « menu » (structure) + anti-slop #2 | tabular-nums | lisible, prix réels |
| Menu 52 € mis en avant avec ses conditions | dossier (menu) + copywriting (conditions) | — | répond au « combien » |
| Distinctions en texte (Michelin recommandé, G&M 13,5/20) | dossier + anti-slop (pas de badges tiers) | — | preuve sans logos de marques tierces |
| Hero photo pleine largeur puis titre décalé sur grille 12 colonnes | anti-slop (layout) + image test | photo dominante | tension par l'échelle, pas de split 50/50 |
| Mouvement : fondu/translation 8px à l'entrée, 120-200 ms, coupé si reduced-motion | motion.md | feedback/hiérarchie | sobre |
