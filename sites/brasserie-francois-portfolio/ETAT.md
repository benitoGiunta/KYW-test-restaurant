# ETAT — brasserie-francois-portfolio : phase 3 (QA) faite, voir RAPPORT.md ; build passe

## Phase 3 : meta descriptions raccourcies (accueil, brunch, salle), rebuild OK, 404 réelle sans violation.

## Anciennes phases

## Phase 2 (construction-2) : faite
- Motion du gabarit Ardoise conservé et contrôlé en navigateur (desktop 1440, mobile 390, reduced motion, 6 pages) : aucune révélation restée cachée (visibility / clip-path), aucune erreur console, onglets Carte / Boissons (lignes écrites, trait doré aligné).
- Mobile : en-tête qui débordait (scrollWidth 409 pour 390) corrigé (« Réserver » masqué dans l'en-tête mobile, il reste dans la barre basse) ; plus de débordement sur les 6 pages.
- Interactions : flèches du clavier et balayage sur « À l'ardoise », `aria-label` sur les prix écrits, trait des onglets reposé après chargement des polices, `role="group"` sur les lignes à aperçu.
- États : formulaire de réservation avec message d'état (`role="status"`), champs invalides, survol des champs ; correction du `window.open` (avec `'noopener'` le retour est toujours null : message « bloqué » à tort).
- Build : `pnpm build:site` passe (7 pages). Pas de shoot complet (agent captures ensuite).
- Non fait : `paiements` et `telephoneBrunch` toujours non affichés (non nécessaires).

## Fait (phase 1)
- Gabarit ardoise copié et adapté ; choix argumenté dans DESIGN.md (matrice, décision, adéquation 82 %).
- `src/data/site.ts` réécrit depuis le dossier : carte réelle de 11 rubriques (56 lignes, aucune ligne d'exemple), horaires, brunch, réceptions, réservation Zenchef, notes Petit Futé / Google marquées à confirmer.
- Sept pages : accueil, carte, brunch (ex-formules), salle, histoire (La maison), réservation, 404. Header, footer KYW, barre basse, onglets Carte / Boissons adaptés.
- Photos : 12 WebP (aperçus 4:5, pleines, salle, terrasse, logo), og.jpg, favicon SVG monogramme. Tokens noir / ivoire / or.
- Build : `pnpm build:site sites/brasserie-francois-portfolio` passe (7 pages). Mention Maquette KYW et footer KYW présents sur chaque page, noindex dans Base, aucun reste « Potes » (grep dist).

## Reste (phase 3)
- Phase 3 : QA navigateur (shoot, audit, clics réels de l'en-tête, capture du bas de page en 1440), « BRASSERIE » dans 390 px, recadrage des panoramiques 900 x 360 (accueil `.salle__media`, `/brunch/`), contraste or sur charbon et sur clair, RAPPORT.md.
- Vue en navigateur en phase 2 (accueil, carte, brunch, réservation, desktop et mobile) : mise en page cohérente. Les panoramiques 900 x 360 et « BRASSERIE » à 390 px tiennent (à confirmer par les captures).
- Pièges : le serveur de test et les scripts de contrôle sont dans le scratchpad (`bf2-*`), rien à reprendre ; `pgrep -f` à éviter.
- `gabarits/UTILISATION.md` : ajouter brasserie-francois à la ligne ardoise (non fait, consigne de ne pas toucher à gabarits/).

## Décisions et hypothèses
- Onglets Carte / Boissons : la carte est servie midi et soir, des onglets Midi / Soir seraient identiques.
- « Suggestion du jour » inventée remplacée par 7 lignes réelles de la carte (`placeholder: false`) ; libellé « À l'ardoise, n sur 7 » (setup.ts).
- Horaires : créneaux = heures de repas (12-15, 18-23, 23 h 30 ven. et sam.) ; ouverture dès 10 h et brunch du dimanche 11-15 h écrits en texte.
- geo = null (non relevé) : JSON-LD sans geo, lien carte par recherche d'adresse.
- Aperçus photo reliés à Marinières (moules), Bar entier (poisson), Crevettes royales (gambas), Gravlax (saumon), Pavé de bœuf : illustratifs, alt vides ; à revoir si jugé trop affirmatif.
- Aucun placeholder de contenu. E-mail info@ non affiché. Ni bon cadeau, ni équipe, ni avis cités (non prouvés).
