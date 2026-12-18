# ETAT diabolo-events-portfolio, phases 1 à 3 faites (construction-3, QA terminée)

## Fait
- Gabarit affiche copié, contenu entièrement remplacé (`src/data/site.ts`) depuis donnees.json / dossier.md.
- DESIGN.md (matrice, décisions). Pages : accueil, carte, la-piste, reservation, entreprises, 404. Build OK (`dist/diabolo-events/portfolio/`).
- Obligations : noindex, KywFooter + mention, lang fr, URLs via BASE_URL (gabarit conservé).
- Photos : 3 photos du dossier en WebP 1800 px + logo.png (non utilisé encore), OG depuis photo 03, favicon damier.
- Plat.astro redessiné (pile de raclette) ; driver `ouvert` adapté (fin de service inconnue, saison).

## Phase 2 (construction-2) : fait
- Motion du gabarit conservé et vérifié sans erreur console (5 pages x 5 largeurs, normal et reduced) : rideau, empile (pile de raclette + prix), galerie épinglée desktop (le focus clavier sur le disque ramène la piste : disque visible à x 1184-1392), scroll-snap natif en mobile (1225 px de piste dans 390), marquee, lévitation du plat, disque rotatif.
- Débordements corrigés (dernier contrôle 320 à 1440 : plus que des figures inclinées en attente de reveal, clippées) : toutes les grilles en `minmax(0, 1fr)` (hero, hero__grille, `.affiche--plein`, visite, étapes, formulaire, pied, bento, horaires, entreprises) ; `.trois` (3 formats) en 1 colonne sous 1024 px ; `.titre--long` (« Entreprises » en une ligne, 9,4 vw max) ; liste « Ça se raclette » plafonnée à 5,6 vw en mobile (320 px) ; pastille d'en-tête masquée de 768 à 1023 px (la nav débordait de 28 px à 768).
- Cohérence du copy : « Réserver » devient « S'inscrire » (en-tête, menu), « Inscrire mon écurie » (pied, disque de la galerie).
- Logo La Piste (`public/photos/logo.png`) intégré en carte crème inclinée sur la page La Piste (`.logo-carte`) ; mention visible « Plan schématique illustratif, sans échelle » sous le plan de l'accueil (`.plan__mention`).
- États du formulaire : `:user-invalid` (bordure et ombre rouges), focus visible, case à cocher alignée ; ligne `role="status"` : prix des Qualifs en direct (n x 15 €, dès 4 pilotes, chiffres du dossier), message à l'ouverture du formulaire de La Piste ; `w.opener = null`.
- Clics réels d'en-tête en 1440 sur 5 pages : tous naviguent (les « sans effet » sont les liens de la page courante). Bas de page 1440 : bande du site, mention KYW et logo KYW visibles ; `.footer, .kyw-footer` en `z-index: var(--z-content)`.
- Reduced motion (390) : pas de classe `motion`, aucun texte caché sur 5 pages. Menu mobile : ouverture, `aria-expanded`, Échap.

## Reste (phase 3 et captures)
- Shoot complet et audit par l'agent captures ; relire `QA-<étape>.md` (contrastes rouge/vert, tailles sur rouge à contrôler par axe).
- Photos libres complémentaires (3 seulement dans le dossier) : non faites (photos.mjs non lancé, sobriété) ; galerie de 3 cartes + disque.
- Marquee statique en reduced motion : ligne de 15 000 px clippée par `.affiche` (aucun débordement visible, mais pas de repli en liste) ; à juger.
- RAPPORT.md (placeholders, audit) ; `gabarits/UTILISATION.md` non touché (protégé).

## Décisions / hypothèses
- Nom public La Piste Mettet ; lieu Mettet (hors Namur), signalé par la recherche.
- Horaires : « dès 18 h » du jeudi au dimanche, sans heure de fin (inconnue) ; fermeture `''`.
- Formats entreprises (3) illustratifs (`formatsPlaceholder: true`) ; capacité 30 à 75 réelle.
- Aucun avis, équipe ni chef (2020, non confirmé), géo `null`. Fournisseurs : nom, lieu et produit du dossier.
- Formulaire d'inscription = démonstration sans backend, ouvre lapiste-bistro.be/#inscription.
- Route `/reservation/` conservée pour l'inscription (libellé « La grille de départ »).
- Placeholders : formats entreprises, plan schématique.

## Phase 3 (construction-3, QA) : faite
- axe 0 violation sur 6 pages ; corrections aria (SplitText), landmark footer, contraste la-piste. Voir RAPPORT.md.
- Reste (hors périmètre) : photos libres complémentaires, marquee statique en reduced motion (non bloquant).

## Relecture passe 2 (relecteur-site, 18/12/2026)
- Fait : REVUE-2.md écrite, 14 corrections de REVISION-1 vérifiées (toutes confirmées). Verdict A_CORRIGER : 1 F1 (méta réservation « par téléphone »), 2 F2 (CLS bureau 0,062 pastille, contraste lignes inactives de la scène), 3 F3.
- Reste : correction de F1-A, F2-A, F2-B, F3-1 (nbsp avant « : » dans site.ts:62) par la session de correction.
- Pièges : mesurer le LCP sans défiler ; la progression d'allumage de la scène épinglée n'a pas été rejouée pas à pas.

## Relecture passe 3 (relecteur-site, 18/12/2026)
- Fait : REVUE-3.md écrite ; REVISION-2 vérifiée (F1-A, F2-B, F3-1 corrigés ; pastille stable, CLS 0,025 à 0,029 hors 4G lente). Verdict A_CORRIGER : 0 F1, 1 F2 (F2-C bascule de police, CLS 0,21 accueil 1440 et 0,10 mobile sous CPU x4 + 4G), F3 restants.
- Reste : fallback à métriques alignées ou `font-display: optional` ; F3-2 et F3-3.
