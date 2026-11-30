# ETAT — brasserie-francois-portfolio (construction-1, phase 1/3)

## Fait
- Gabarit ardoise copié et adapté ; choix argumenté dans DESIGN.md (matrice, décision, adéquation 82 %).
- `src/data/site.ts` réécrit depuis le dossier : carte réelle de 11 rubriques (56 lignes, aucune ligne d'exemple), horaires, brunch, réceptions, réservation Zenchef, notes Petit Futé / Google marquées à confirmer.
- Sept pages : accueil, carte, brunch (ex-formules), salle, histoire (La maison), réservation, 404. Header, footer KYW, barre basse, onglets Carte / Boissons adaptés.
- Photos : 12 WebP (aperçus 4:5, pleines, salle, terrasse, logo), og.jpg, favicon SVG monogramme. Tokens noir / ivoire / or.
- Build : `pnpm build:site sites/brasserie-francois-portfolio` passe (7 pages). Mention Maquette KYW et footer KYW présents sur chaque page, noindex dans Base, aucun reste « Potes » (grep dist).

## Reste (phases 2 et 3)
- Phase 2 : motion (loader, révélations, parallaxe des mots, `data-prix-ecrit` sur les prix du type « 25 € · 38 € »), micro-ajustements CSS, affichage éventuel de `paiements` et `telephoneBrunch`.
- Phase 3 : QA navigateur (shoot, audit, clics réels de l'en-tête, capture du bas de page en 1440), « BRASSERIE » dans 390 px, recadrage des panoramiques 900 x 360 (accueil `.salle__media`, `/brunch/`), contraste or sur charbon et sur clair, RAPPORT.md.
- La mise en page n'a jamais été vue dans un navigateur.
- `gabarits/UTILISATION.md` : ajouter brasserie-francois à la ligne ardoise (non fait, consigne de ne pas toucher à gabarits/).

## Décisions et hypothèses
- Onglets Carte / Boissons : la carte est servie midi et soir, des onglets Midi / Soir seraient identiques.
- « Suggestion du jour » inventée remplacée par 7 lignes réelles de la carte (`placeholder: false`) ; libellé « À l'ardoise, n sur 7 » (setup.ts).
- Horaires : créneaux = heures de repas (12-15, 18-23, 23 h 30 ven. et sam.) ; ouverture dès 10 h et brunch du dimanche 11-15 h écrits en texte.
- geo = null (non relevé) : JSON-LD sans geo, lien carte par recherche d'adresse.
- Aperçus photo reliés à Marinières (moules), Bar entier (poisson), Crevettes royales (gambas), Gravlax (saumon), Pavé de bœuf : illustratifs, alt vides ; à revoir si jugé trop affirmatif.
- Aucun placeholder de contenu. E-mail info@ non affiché. Ni bon cadeau, ni équipe, ni avis cités (non prouvés).
