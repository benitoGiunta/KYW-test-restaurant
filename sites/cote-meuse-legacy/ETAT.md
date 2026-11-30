# ETAT · cote-meuse legacy · phase 1/3

Fait : deal (Solstice), draw 63be0b, scaffold, stamp, DESIGN.md, AUDIT.md (self, sans sloplint), comp.md (c1 seule), `site.ts`, 8 pages (accueil, carte, reveillon, terrasse-et-interieur, groupe-event-traiteur, contact, reservations, 404), composants Nav/Footer/Horaires/Photo, photos WebP, build OK, grep noindex/KywFooter/mention sur 8 pages.
Reste : phase 2 (nav qui se rétracte, reveal, états, formulaires), lecture des références Hallmark, sloplint --render --before, comps HTML, correction du stamp comp, og.jpg absent, favicon repris d'un autre site, captures navigateur.
Décisions : routes d'origine gardées (Actualités et Traiteur des fêtes fondues dans accueil et groupes : `dropped` à porter au rapport) ; carte d'été sans prix à l'unité ; horaires en jours seuls + un `.fill` ; adresse du restaurant (quai, Namur), pas celle du siège d'Andenne ; avis, GPS, notes tiers non repris ; photos clientes à logo incrusté (05, 02, 01) gardées car les siennes.
Pièges : `figure[data-slot]` du base.css met l'image en absolu, surchargé dans page.css ; heures d'ouverture inconnues.
