# ETAT yummy-ramen-portfolio, construction phase 2/3
Fait en phase 1 : gabarit encre, contenu (site.ts, carte.json), 5 pages + 404, composants Plan/Venir, photos WebP, favicon, og.jpg.
Fait en phase 2 (motion, signature, interactions, états, mobile, reduced-motion, finitions) :
- Signature Rouleau vérifiée : 12 plats épinglés en 1440 (pin + scrub, traits de pinceau, sceau en fin de course), snap natif en 390, défilement natif en reduced motion (traits et sceau déjà dessinés). 0 erreur console, aucun débordement (1440 et 390, 6 pages).
- En-tête : blend `difference` retiré (nav illisible sur photos claires) ; ivoire + dégradé sombre sur les pages à hero photo, encre sur la 404. Vérifié 5 pages x 2 largeurs.
- État « ouvert » calculé depuis les horaires (heure de Bruxelles, `etat()` dans `src/motion/setup.ts`) : en-tête (desktop) et bloc Venir ; testé par `page.clock` à 6 instants (ouvert 12-15 h 30 et 18-22 h 30, « ouvre à 18 h », « ouvre demain à 12 h », lundi fermé). Horaires du site actuel, « à confirmer » déjà affiché.
- Interactions : survol des lignes de carte (nom décalé, prix et puce vermillon, `@media (hover: hover)`), `:active` des boutons ; focus-visible vermillon déjà global (Tab vérifié).
- Accueil : les cinq menus passent en lignes (même style que la carte, prix à droite) au lieu d'une pile centrée ; légendes de la galerie ne sont plus coupées en mobile.
- Clics réels sur les 4 liens de l'en-tête (1440 et 390) : URL change, elementFromPoint = lien. Bas de page en fenêtre : bande KYW et mention « Maquette KYW… » visibles. Audit (accueil) : 0 FAIL, 4 WARN connus (sitemap/robots sous base, horaires répétés Venir + pied).
Reste (phase 3 / captures) : shoot complet par l'agent captures, LCP mobile mesuré (hero 1000 px agrandi, léger flou connu), contraste hero après voile, pages carte/maison/emporter au clavier, pnpm index et commit déjà faits côté dist.
Pièges : la photo hero (1000 px) est la seule de qualité ; pas de repère local dans le plan (aucun connu) ; Uber Eats et TGTG sans lien ; UTILISATION.md non touché (gabarits/ interdit) ; e-mail `null`.
Hypothèses : l'état ouvert/fermé s'appuie sur les horaires du site actuel (non confirmés par le restaurant).

# Phase 3/3 (QA) terminée
Fait : planches lues, 404 réelle vérifiée (0 axe), survol `.link` renforcé (épaisseur 2 px), rebuild OK, RAPPORT.md écrit. Reste : rien de bloquant ; publication par la session de correction.
