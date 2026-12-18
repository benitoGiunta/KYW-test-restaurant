# ETAT · diabolo-events-legacy · phase 3 QA (18/12/2026)

Phase 3 faite : corrections QA (h2 atouts, tirets, méta og/canonical), build OK, RAPPORT.md écrit. Reste : CLS mobile 0,33 (police), sweep sloplint complet, finish review, log theme.mjs, publication par la session mère.

## Fait (phases 1 et 2)
- Phase 1 : audit, deal/draw, DESIGN.md, comp.md, pages `/`, `/entreprises/`, 404, pied KYW, noindex, mention.
- Phase 2 :
  - Nav « masthead » : bandeau d'encre (état du jour, téléphone) qui part avec le défilement (`sticky; top: -32px`, CSS pur) au-dessus d'une barre papier collante ; menu Popover sous 60rem (Fermer, Échap, clic extérieur, fermeture au choix d'un lien) ; repère de section `aria-current="location"` ; skip link gardé.
  - Jour courant (`src/scripts/page.js`, Europe/Brussels, saison 19/11 au 07/02) : bandeau « Ouvert ce soir dès 18 h » / « Fermé aujourd'hui, on rouvre … » ; ligne du jour des horaires marquée. Sans script ou hors saison : texte statique.
  - Formulaire de devis : `novalidate`, validation blur puis input, aide `min-height: 1lh`, `aria-invalid`/`aria-describedby`, focus sur le premier champ invalide, message « Rien n'a été envoyé : ce formulaire n'est pas encore relié. » ; `fetch` prêt si `data-endpoint` est renseigné.
  - FAQ en accordéon exclusif ; boutons en huit états (survol dans `@media (hover: hover)`, `:active`, `:disabled`, focus) ; primaire sur champ cobalt remplacé par un contour papier (un seul primaire rempli) ; liens à 44 px en `pointer: coarse` ; gouttière 16 px sous 40rem.
  - Motion : thème « still » ; aucun reveal (`answered` 62/27 dans DESIGN.md), fondu 120 ms du menu neutralisé en reduced motion.
- Mesures navigateur (Playwright, dev) : débordement horizontal 0 à 320, 375, 768, 1024, 1440 sur les deux pages ; 0 erreur console ; contenu visible JS coupé ; 0 animation sous reduced motion ; menu ouvert/fermé, validation et message vérifiés.
- sloplint hero rendu : accueil et entreprises 0 FAIL ; WARN restants = faux positifs (28a logo du pied et photo plein cadre non LCP, 49 libellé `nowrap` posé dans `.btn`) ; NOTE 58 = écran de fermeture (horaires + pied + KywFooter).
- Hero review : `self` (pas d'outil Agent), ship, 0 finding bloquant. Comp : trois questions répondues dans comp.md.
- Build qui passe : `dist/diabolo-events/legacy/` (index, entreprises, 404 : noindex, pied KYW et mention présents).

## Reste (phase 3 et captures)
- Shoot complet 375/768/1440 et clavier par l'agent captures ; jury ; sweep (DESIGN § Sweep).
- Vérifier visuellement `c2-desk-horaires.png` (jour courant) et la page entreprises à 768.
- `pnpm index` et publication : par la session mère.

## Pièges et hypothèses
- Serveur de dev lancé en phase 2 (port 4321) arrêté en fin de phase.
- La page d'inscription d'origine renvoie vers `https://lapiste-bistro.be/#inscription` (gardé) ; le formulaire de devis ne poste nulle part.
- Le bouton d'inscription de la barre est masqué sous 23rem (320 px) faute de place ; il reste dans le hero.
- Le jour courant dépend de l'horloge du visiteur : les captures « horaires » montrent le jour du shoot.
- Aucun placeholder fictif ajouté ; placeholders de champs = formats d'exemple seulement.
