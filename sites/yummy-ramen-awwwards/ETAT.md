# ETAT : yummy-ramen, variante awwwards, phase 1 (construction-1)

## Fait
- Concept « kenbaiki » (distributeur de tickets, verbe « appuyer », ancre menus A à E), DESIGN.md complet (brief, 3 concepts notés, Concept Card, palette, typo, grille, composition, checklist 1 à 18).
- Scaffold Astro (engine copié de sanga-awwwards, Base.astro, Header, Footer, Horaires, Photo), polices Dela Gothic One + IBM Plex Mono.
- Contenu : `src/data/site.ts` + `src/data/carte.json` (89 lignes de la carte imprimée 2024, prix en nombres).
- Pages : `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404 dessinée ; mise en page statique complète, sans JS de mouvement (transition de page seulement).
- Build OK (`pnpm build:site sites/yummy-ramen-awwwards`), 0 débordement horizontal à 1440, 1280, 1024, 390 sur les 5 pages ; favicon, apple-touch, OG (capture de l'accueil).

## Reste (phases 2 et 3)
- Phase 2 : signature (touche enfoncée + ticket qui sort en clip-path), hover rôles, lampe d'en-tête au repos, reveals, transition affinée, curseur facultatif.
- Phase 3 : QA navigateur, jury, OG composée, performance, a11y (axe), RAPPORT.md, points 42 à 63 de la checklist.
- Menu du téléphone : la nav tient sur une 2e ligne (3 liens) ; pas de menu plein écran.

## Décisions et hypothèses
- Adresse Namur (Rue de Bruxelles 26) retenue contre le siège BCE de Dinant ; horaires du site (12:00-15:30 / 18:00-22:30, lundi fermé).
- Pas de mailto (e-mail inconnu), pas de formulaire ; CTA `tel:` + lien de commande en ligne du client + Facebook.
- Photos : 01 réelle ; 02 à 04 d'aspect banque d'images, origine à confirmer, créditées en conséquence ; 05 (bibimbap absent de la carte), 06 (logo 70 px), 07 à 10 (planches) non utilisées.
- Histoire : 3 paragraphes limités à ce que le site client affirme ; année, fondateurs et équipe en bloc `placeholder` (`.manque`).
- Avis : note Google 4,4 (266, Rankeat) et Takeaway 4,5 (62) et un extrait Takeaway réel (Jean-Jacques, 19/04/2026), sourcés. Aucune distinction inventée.
- Loader non, GL non (justifiés dans DESIGN.md).
- Valeur à surveiller : la carte imprimée date de 2024, mention affichée sur le site.
