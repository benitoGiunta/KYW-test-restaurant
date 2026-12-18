# DESIGN : La Piste Mettet (Diabolo Events), variante awwwards

## Brief
Sujet : La Piste Mettet, restaurant éphémère de raclette à volonté (19/11/2026 au 07/02/2027, jeudi au dimanche dès 18 h), 2e étage de la tour du circuit Jules Tacheny, Rue Saint-Donat 6, 5640 Mettet. Société : Diabolo Events (BCE 0741705847, siège Namur). Hypothèse : le lieu est à Mettet, pas à Namur ; le lien juridique Diabolo Events / La Piste reste à confirmer (RAPPORT).
Publics : groupes et entreprises (2 à 20 pilotes, privatisation 30 à 75), familles (carte enfants), habitués du circuit. Métier : réserver une écurie, venir, lire la carte. Ressources : 3 photos de table + logo, carte complète, 3 formules. Contraintes : statique, `base` /diabolo-events/awwwards/, pas de backend.

## Trois concepts
1. **Tableau des temps** (territoire : la tour, chronométrage). Phrase : le site est le panneau de chronométrage de la tour de contrôle. Règle : dates et prix sont des temps affichés en grand. Verbe : boucler. Palette : bitume, ligne blanche, vibreur. Signature : tracé de circuit dont un point rouge avance au scroll. Ancre : 2e étage de la tour du circuit. Originalité 4, adéquation 5, faisabilité 4, portabilité 1.
2. **L'écurie** (territoire : culture de la table, pilotes). Phrase : chaque table est une écurie, le soir un podium. Verbe : classer. Signature : classement des tables. Ancre : formules par pilote. Originalité 2 (c'est le concept du site actuel), adéquation 5, faisabilité 5, portabilité 2. Écarté : fournit seulement le ton des intitulés de carte.
3. **Saison** (territoire : l'éphémère, 19/11 au 07/02). Phrase : un restaurant qui n'existe que 80 jours. Verbe : compter. Signature : compte à rebours. Ancre : dates de saison. Originalité 3, adéquation 4, faisabilité 5, portabilité 2. Écarté : fournit les dates géantes du hero.
Choix : concept 1, raison : le plus spécifique au lieu (la tour). Test de l'échange : avec un autre restaurant, « le panneau de chronométrage d'une tour de circuit » ne tient pas.

## Concept Card
- Idée : les 80 jours de la saison sont un Grand Prix ; le site est le tableau des temps vu depuis la tour.
- Métaphore : tableau de chronométrage (départ, tours, arrivée).
- Signature (et recette) : le tour, point rouge qui parcourt un tracé SVG de circuit au scroll (motion.md, scrub ScrollTrigger + stroke-dashoffset) ; phase 2.
- Émotion (3 premières secondes) : adrénaline cadrée, on lit 19.11 / 07.02 et « Réserver une écurie ».
- Verbe : boucler (un tour se ferme : les éléments reviennent à leur point de départ).
- Capture : hero dates géantes sur bitume, rideau rouge à damier.
- Ancre : restaurant au 2e étage de la tour du circuit Jules Tacheny, Mettet.
- Théâtre : loader non (restaurant : l'action en 3 s prime) ; GL non (la matière est typo, vibreur CSS, photos réelles).

## Système
- Palette : ground `#16171a` bitume, ink `#f1ece2` ligne de départ, muted `#a9a59b` gravier, line ink à 20 %, accent `#e5301f` vibreur rouge, cheese `#f4b93a` fromage fondu (prix, temps), curtain `#e5301f`. Références : vibreurs rouge et blanc des circuits, signalisation de stand.
- Typo : Panchang 800 (display, capitales larges, interlettrage -0.03em, interligne 0.95) ; Schibsted Grotesk 400 à 600 (corps 16 à 18 px, UI 12 à 14 px). Prix tabulaires, insécables « 25 € ». Échelle `--t-mega`…`--t-xs` fluide.
- Grille : 12 colonnes (gutter fluide), lignes fortes à col. 1, 5 et 9. Rayon 0. Espacements : serré (listes), moyen (sections), grand (statement, pied).
- Mouvement (plan phase 2) : easing `ease.out/inOut` de l'engine ; verbe boucler ; hover CTA : balayage damier (clip-path), nav : soulignement vibreur, plats : décalage horizontal ; repos : le point rouge parcourt le tracé du hero lentement.
- Plan de composition : hero poster, statement sur rouge, index des formules, média plein cadre, paire asymétrique (carte + photo), données, pied final. Mobile 390 : hero empilé, photo en bandeau 4/3, formules en colonne, carte à navigation `overflow-x` + `scroll-snap`.
- Test de généricité : un modèle atterrirait sur « crème + serif + terracotta » : écarté (bitume + grotesque large + rouge). Un hero « photo plein écran + titre » : remplacé par le poster typographique.

## Sur-utilisation de la skill
1. Trois concepts notés, ancre, test de l'échange : ci-dessus. 2. Aucun exemple travaillé de concepts.md. 3. Concept Card complète. 4. Concept au pied (« Raclez. » ligne d'arrivée, kerb), carte (manches), réservation (écurie), 404 (« Hors piste », kerb) : src/pages, Pied.astro. 5. Moment signature : le tour (phase 2). 6. Palette : tokens.css:5 à 12. 7. Pas de crème+serif+terracotta, pas d'acide sur noir, pas de dégradé violet, pas d'eyebrow systématique. 8. Test de généricité ci-dessus. 9. Sélection, focus accent (engine.css), favicon (point rouge sur ligne), OG composée (public/og.png), pied en composition finale, 404 dans le concept. 10. Polices : 3 fichiers woff2, 2 préchargés (Base.astro). 11 à 14 : tokens.css, site.css. 15 à 18 : site.css (grille 12 col., kerb, hero 1440/1280/1024/390 mesuré : CTA dans le pli, aucun débordement hors pied corrigé).
