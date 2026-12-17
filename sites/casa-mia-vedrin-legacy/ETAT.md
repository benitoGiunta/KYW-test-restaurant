# ETAT · Casa Mia legacy · construction-1 (phase 1 sur 3)

## Fait
- Audit (`AUDIT.md`), deal/draw/scaffold/stamp (Darkroom, draw 85e8ca), comps c1/c2 (c1 choisie), `DESIGN.md`, `comp.md`.
- Site statique : une page (hero Poster, carte en Switcher de 150 lignes, salle, maison, assiettes en Rail, horaires et adresse, pied statement) + 404. Build OK (`dist/casa-mia-vedrin/legacy/`).
- Pied KYW et noindex sur les deux pages.

## Reste (phase 2 et 3)
- Nav : retrait au défilement ; états des contrôles ; jour courant du Schedule ; un reveal de photo ; un seul mouvement.
- QA navigateur : 375 (nav, onglets défilables, lignes de carte), contraste du titre sur la photo, hero 800 px étiré (flou possible), images du Rail en lazy.
- Les trois questions de reproduction (`comp.md`), Picks `Sweep`, entrée de `$LOG` finale.
- FAIL 34 de sloplint src = faux positif (base.css). Reflex 26b waivé (aucun formulaire).

## Décisions et hypothèses
- Une seule page gardée ; la carte complète y est ajoutée (150 lignes du dossier, relevé 10/10/2023, « prix à confirmer » affiché).
- Réservation = lien `tel:` 081 21 50 22 (dossier : téléphone supposé, à confirmer) ; aucun formulaire.
- E-mail du dossier non affiché (adresse de société, à confirmer). Aucun avis, aucune note.
- Photos clientes uniquement, en couleur (waive 47b) ; aucune photo de bibliothèque, aucun fait fictif, aucun `.fill`.
- Citation « simplicité, convivialité, générosité » et « plus de douze ans » : reprises de la fiche la-carte.be, à vérifier.
- Le type de chauffe du four n'est pas affirmé dans le texte.
