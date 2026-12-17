# ETAT, la-cittadella-portfolio, phase 2 sur 3 (construction-2) terminée

## Fait (phase 1 + phase 2)
- Phase 1 : gabarit guinguette, contenu réel (carte 87 lignes, zones, ECO-10), 6 pages, photos WebP, objets SVG (voir DESIGN.md).
- Phase 2, mesuré en Playwright (pas de shoot complet) :
  - Table (signature) : `.table .table__rail` (le rail s'affichait en desktop et allongeait la section à 1552 px), `padding-block: 0` sur `.table`, tirages réduits (`--w` 12,5 vw), deux rangées (y 6-9 % et 63-64 %) autour du titre : aucun chevauchement à 1920, 1440, 1280, 1024, 768. Objets verre, basilic, roulette replacés sous le titre.
  - Mobile : rail à `margin-inline: 0` (la première photo sortait de l'écran), sous-titre « Faites glisser… » (pas « Attrapez »), badge masqué ; manifeste : le dessin passe sous les boutons ; barre basse de 5 liens entière de 320 à 430 px (« Accueil » masqué sous 380 px) ; horaires : créneaux insécables, retour à la ligne après la virgule.
  - Marquee d'état : heure de Namur par `Intl` (testé avec horloge simulée, fuseaux New York et Tokyo), « 17h00 », « Fermé pour ce soir / aujourd'hui, prochain service … » ; texte fixe « Midi et soir, samedi le soir seulement, fermé le mercredi » (avant : « Service du soir du lundi au dimanche », faux).
  - Signature : la roulette à pizza tourne quand on la déplace (souris et flèches), pose en rebond des tirages relâchés ; hero et table saisissables vérifiés (souris, flèches, inertie, retour hors zone texte).
  - Réservation : champs au survol et `:user-invalid`, message `role="status"` après envoi (honnête : champs non transmis), date minimale = aujourd'hui (Namur).
  - Finitions : favicon pizza (remplace celui du gabarit), lien d'évitement qui dépassait de 5 px, titre « Dix ans d'Italie, un rêve » (remplace « de four », non prouvé).
  - Reduced motion : 5 pages x 2 largeurs, aucun texte caché, aucun loader, aucune animation infinie, pas de débordement. Clic réel sur les liens d'en-tête (5 pages) : OK. Bas de page en 1440 (accueil, carte, réservation) : pied, logo KYW et mention visibles. Débordement : aucun de 320 à 1440 sur les 6 pages ; aucune erreur console.
- Build OK : `scripts/q.sh cit2-build node scripts/build-site.mjs sites/la-cittadella-portfolio` ; `pnpm index` fait.

## Reste (phase 3)
- Captures et QA complète par l'agent « captures » ; vérifier le loader (boîte déjà dessinée à 1,4 s : durée à confirmer) et la section Livraison au scrub.
- RAPPORT.md (placeholders : photos « mise en scène », horaires à confirmer ; audit) ; DESIGN.md : adéquation à réévaluer.
- Mettre « guinguette : la-cittadella » dans `gabarits/UTILISATION.md` (protégé, non fait). Photos libres non tentées.

## Pièges
- Ne pas reconstruire pendant un shoot de fond (dist/ vidé).
- Défauts de gabarit à reporter dans `gabarits/guinguette/` (protégé) : voir `data/usage/test-4/lecons-proposees/la-cittadella.md`.
- Faux positif : mon contrôle « hits » du hero compare le bloc titre (pleine largeur) aux objets ; l'inspection visuelle à 1440, 1280, 1024, 768 est propre.
