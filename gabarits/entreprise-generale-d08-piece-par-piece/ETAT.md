# ETAT · gabarit entreprise-generale-d08-piece-par-piece

## Phase 1 (structure et contenu) : faite le 22/12/2026
Build : `scripts/q.sh build node scripts/build-site.mjs gabarits/entreprise-generale-d08-piece-par-piece` passe
(6 pages, `dist/gabarits/entreprise-generale-d08-piece-par-piece/`). Rien n'a été vérifié au navigateur. Rien de commité.

### Fait
- `DESIGN.md` ; tokens, `base.css`, polices (Big Shoulders Display, Host Grotesk), favicon, og.jpg.
- Données : `src/data/site.ts` (socle + `parties`, `textes`, 2 réalisations ajoutées `illustratif`, neuf-08 rattachée
  à la maison à baie cintrée). Photos 1600 px + variantes `-960.webp` (< 80 Ko) pour les 5 parties.
- Pages : accueil (seuil, enfilade + panneau final à cases, interlocuteur, registre, devis court), services,
  réalisations, entreprise (remplace a-propos), devis (préremplissage `?partie=…&type=…`), 404.
- Composants : `Enfilade.astro`, `FormDevis.astro`, `Header.astro` (Devis fixe, menu `<details>` < 900 px).
- Loader du socle retiré (cahier sans loader, hero peint au premier rendu).

## Phase 2 (signature, art direction, mouvement) : faite le 22/12/2026
Build passe. Vérifié au navigateur (port 4514, captures ciblées hors dépôt) : pin sous l'en-tête (top 73 px), services
allumés par partie (1 → toiture-facade, interieur ; 3 → construction-neuve ; 5 → toiture-facade, exterieur), snap à la
molette (x = -1793 pile sur la façade), bouton Suivante (2 → 3), focus clavier dans une partie et ancre `/#terrasse`
calent la piste, transition de page OK, 0 erreur console, pas de débordement à 390 et 1440, colonne 1280x720 tient
(647/647 px, juste). Détail des choix : section « Mouvement » de DESIGN.md.
- Fichiers : `Enfilade.astro` (script réécrit : gsap.matchMedia, pin + x, containerAnimation, snap, position(i)),
  `index.astro` (script du seuil, `data-seuil`), `Header.astro` (menu fermé à Échap / clic lien / clic dehors / page),
  `motion/setup.ts` (transition horizontale), `services.astro` (cadre `vignettes__cadre` autour des photos),
  `base.css` (bloc travelling, survols par rôle, mise en page reduced desktop), `tokens.css` (`--e-out`, `--e-soft`).
- Planche étalon zzdp : composition à colonnes nettes et aplat tenue ; le titre des parties (clamp 1.75-2.75rem) reste
  plus petit que les titres de zzdp, à juger en QA.

### Reste (phase 3)
À vérifier en priorité : colonne à 1280x720 (marge nulle : réduire `.metier a` si un service passe sur 2 lignes),
aria-live du compteur (bavard pendant le travelling ? passer à `off` si l'audit le relève), panneau final « vos parties »
en fin de pin, survols (`hover.colorOnly`), focus visibles sur les boutons à aplat.
QA complète (captures 1440/1280/390, audit, axe, clavier, hauteur de la colonne à 1280x720, seuil à 390 px),
`apercu.png` (celui du socle n'existe pas), `FICHE.md`, `RAPPORT.md`.

### Pièges et points à confirmer par le client
- Services par partie : déduits des photos (marque « Exemple » sous la colonne et sur la page services).
- « Extensions et annexes » n'apparaît dans aucune des cinq parties : lien « Voir les chantiers » vers les annexes.
- « Finitions en cours » aussi sur neuf-08 (sol extérieur et linteau non finis), en plus des deux du cahier.
- Titres et descriptifs des réalisations : d'exemple (mention visible). Photos : accord du client à demander.
- Le hook refuse `cat` > 80 lignes ; `grep [—–]` en locale C donne des faux positifs sur « œ » (utiliser `-P` UTF-8).

## Phase 3 (QA) : faite le 22/12/2026
Corrections, `apercu.png`, `FICHE.md`, `RAPPORT.md` faits. Rien de commité. Détail dans RAPPORT.md.

## Révision 1 (JURY-1) : faite le 22/12/2026
Les 12 corrections sont faites, détail et preuves dans `REVISION-1.md`. Build passe. Rien de commité.
- Nouveau : `src/components/Piste.astro` (petite enfilade des pages intérieures), `variantes` +
  `servicesDuChantier` + `devisDuType` dans `site.ts`, classe `.vert` (tokens.css), bloc « Révision 1 » en fin de
  `base.css`. Réalisations sur aplat vert (bande colonne + piste, filtre `?service=`), services à aplats alternés.
- Photos : variantes `-480/-960/-1280.webp` pour toutes. Les 4 photos de salle de bain sont rognées (badge). La
  partie salle de bain ouvre sur `sanitaire-05`.
- Pièges : refaire les variantes après toute retouche d'une photo (`variantes` dans site.ts est généré). `apercu.png`
  n'a pas été refait.

## Révision 2 (JURY-2) : faite le 22/12/2026
Les 7 corrections sont faites (5 F2 et 2 F3), détail et preuves dans `REVISION-2.md`. Le build passe. Rien n'est commité.
- Nouveau : `src/components/Cochables.astro`, les vignettes cochables des cinq parties. Elles servent dans le panneau
  final de l'enfilade et sur la page devis (zone `data-zone-services` : les services s'allument). Un bloc
  « Révision 2 » est ajouté en fin de `base.css`.
- Ont changé : `.link` (trait qui traverse), `devis.astro` (bande verte), `entreprise.astro` (hero 7/5 et équipe
  chiffrée), `realisations.astro` (devis extérieur, `&partie=`), `Enfilade.astro` (panneau final).
- Photos recadrées depuis `client/photos/` (cadre blanc et logo) : transformation-01, 02, 03 et 07, garage-piscine-05,
  06 et 08. terrasse-03 est accentuée. Toutes les `dimensions` de `site.ts` correspondent désormais aux fichiers.
- Piège : le logo vert est dans la marge blanche. Il faut mesurer le cadre hors de la zone du logo, sinon la marge
  reste.
