# ETAT, La Chine awwwards, fin de phase 1
## Fait
Brief, 3 concepts, DESIGN.md (Concept Card, système, checklist 1 à 18), tokens, polices, engine copié de bayti, Base (head, JSON-LD, noindex, KywFooter), en-tête, pied, 5 pages (accueil, carte, histoire, réservation, 404), images astro:assets, favicon, OG, carte PDF, build passe (`dist/la-chine-namur/awwwards/`), mesures géométriques sur 4 viewports sans débordement.
## Reste (phases 2 et 3)
- Compteur « Composer » (colonnes de chiffres masquées, motion.md) : hero 75, téléphone du pied et de la réservation, numéro des familles de la carte ; aperçu au survol de la carte ; sceau qui tourne au repos ; transition de page à enrichir (rideau actuel basique).
- Vérifier que la photo `salle` (lazy) s'affiche dans la section plein cadre (capture pleine page : fond noir, sans doute chargement différé) ; vérifier le crop du « 75 » du hero.
- QA navigateur complète, jury, mouvement réduit, axe, LCP ; contraste du `muted` sur papier.
## Décisions
Pas de loader ni de GL ; en-tête sticky toujours visible sans menu (3 liens + téléphone en desktop) ; numéros de plats comme seule structure ; ton papier et cinabre en sections ; pas de CJK (aucune police chargée).
