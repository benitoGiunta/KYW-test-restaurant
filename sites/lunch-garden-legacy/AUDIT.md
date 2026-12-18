# Audit Hallmark · Lunch Garden · 18/12/2026

Source : site Nuxt/Vue néerlandais (lunchgarden.be/nl), HTML et captures sauvegardés dans data/restaurants/lunch-garden/site-actuel/. Genre inféré : editorial, puis playful via le deal (famille, enfants).

**Lecture** : (1) le site sert à trouver un restaurant et sa carte, l'action unique est « Ontdek ons menu » ; (2) restent le vert profond, la photographie pro, les deals et la carte par moments ; (3) se lit généré : tout est photo (94 % sous le hero, gate 83), hero plus haut que l'écran (44c), 153 emplacements vides (68), fin sur inscription newsletter (85) ; (4) cassé : bandeau cookies plein écran qui masque le hero, aucune page locale riche pour Jambes, prix absents.

**Structure d'origine** : multipage (restaurants, menu, klantenkaart, kids, deals, groepen, over-ons, contact, jobs externe), nav à gauche et à droite autour d'un logo centré, hero photo avec carte titre, pied à inscription newsletter.

**Findings** (sloplint --before, voir .hallmark/before.txt) : 138 FAIL (surtout 48 couleurs oklch hors tokens), 58 REFLEX (24b, 44c, 59, 68, 83, 85), 10 WARN. La partie 48 vient du CSS généré du composant cookies.

**Axes** : peu coûteux, hiérarchie, une photo par écran ; seul full règle la composition (hero, carte en Switcher, pied).
