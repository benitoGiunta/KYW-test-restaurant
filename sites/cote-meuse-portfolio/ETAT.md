# ETAT — cote-meuse-portfolio (phase 3 sur 3 : QA faite, TERMINE ; phases 2 et 1 en dessous)

## Phase 3 (QA) : fait
- CLS accueil 0,121 -> 0,002 (taille CSS du nom 18,9 vw ; intro hero en opacité seule). Histoire : source Paris Match non répétée. 404 : contraste footer non reproduit (0 violation).
- Pages accueil, histoire, terrasse, réservation, 404 : 0 erreur, 0 axe, pas de débordement. Build OK. Détails : RAPPORT.md.
- Reste (hors périmètre) : revue humaine des contrastes « à vérifier », confirmation horaires et mentions BelRive.


## Fait
- Gabarit Marée copié et adapté (DESIGN.md : matrice, décision, palette du logo).
- `src/data/site.ts` réécrit depuis donnees.json (nom, adresse Quai des Chasseurs Ardennais 3, tél. 081 61 57 95, info@cotemeuse.com, carte d'été, menu 48 €, réveillon 68 €, presse, mot du chef, trois ponts, bon à savoir, plan).
- 8 pages : `/`, `/carte/`, `/bateau/`, `/terrasse/`, `/groupes/`, `/histoire/` (La maison), `/reservation/`, 404. Mise en page statique, sans animation nouvelle.
- 17 photos client en WebP (public/photos), og.jpg, favicon, tokens recolorés.
- Build OK : `pnpm build:site sites/cote-meuse-portfolio` -> dist/cote-meuse/portfolio/ (8 pages). Contrôle statique : noindex, mention Maquette KYW, liens internes et assets, aucun tiret cadratin.

## Phase 2 (construction-2) : fait
- Signature : jauge de marée fixe (`.niveau`, Base.astro + `niveauMaree()` dans src/motion/setup.ts) : niveau 0,00 à 2,40 m lié au défilement (écho du loader), bureau seulement (>= 1100 px, hover), masquée sur le hero, aria-hidden, sans transition.
- Motion : parallaxe douce de la photo du hero (scrub, bureau, hors reduced motion) ; segments de la marée des services qui se tracent à l'entrée (clip-path, une fois) ; curseur « maintenant » et pastille « ouvert » qui respirent (CSS).
- Correctif important : la ligne de temps des services était coupée à 14h en bureau (min-width 44rem dans une colonne étroite : soirs jeu-sam invisibles) ; grille sans min-width, colonne jours 5,2 rem, 08h-23h visible sans défilement.
- Citation terrasse : voile dégradé sombre (contraste du texte crème sur photo claire), taille réduite en mobile.
- États : hover/focus/invalide du formulaire de réservation, ligne d'état `aria-live` après envoi, bouton désactivé 2,5 s ; `a.link` et liens du pied à 44 px en pointeur grossier.
- Reduced motion : pas de parallaxe, pas de tracé des segments, plus de pulsation ni de survol transformé ; contenu entièrement visible (vérifié en capture).
- Vérifié (scripts maison, build OK `pnpm build:site`) : 0 erreur console (accueil, réservation, mobile, reduced motion) ; clics réels des liens d'en-tête OK sur /, /carte/, /groupes/ (elementFromPoint = <a>) ; bas de page 1440 avec bande, mention Maquette KYW et logo KYW visibles ; pas de débordement horizontal à 390 et 1440 ; jauge absente en mobile.

## Reste pour la phase 3 / captures
- Shoot et audit complets (agent captures), axe, LCP/CLS mesurés (le parallaxe pose `scale(1.1)` sur l'image du hero : contrôler le CLS et le LCP).
- Piège de test : un `goto` sur la même URL après un défilement restaure le scroll et masque l'en-tête (elementFromPoint ne trouve plus les liens) : faux positif, utiliser un contexte neuf.
- Pages /bateau/, /groupes/, /carte/ regardées en capture 1440 : pas de défaut visible ; /histoire/, /terrasse/, /reservation/ (desktop) et 404 non revus en détail.
- Mentions « BelRive depuis 2023 » et logo client non utilisé : inchangés (phase 1).
- Leçon proposée : data/usage/test-3/lecons-proposees/cote-meuse.md.

## Phase 1 (rappel)
- Gabarit Marée copié et adapté (DESIGN.md : matrice, décision, palette du logo).
- `src/data/site.ts` réécrit depuis donnees.json (nom, adresse Quai des Chasseurs Ardennais 3, tél. 081 61 57 95, info@cotemeuse.com, carte d'été, menu 48 €, réveillon 68 €, presse, mot du chef, trois ponts, bon à savoir, plan).
- 8 pages : `/`, `/carte/`, `/bateau/`, `/terrasse/`, `/groupes/`, `/histoire/` (La maison), `/reservation/`, 404. Mise en page statique, sans animation nouvelle.
- 17 photos client en WebP (public/photos), og.jpg, favicon, tokens recolorés.
- Build OK : `pnpm build:site sites/cote-meuse-portfolio` -> dist/cote-meuse/portfolio/ (8 pages). Contrôle statique : noindex, mention Maquette KYW, liens internes et assets, aucun tiret cadratin.

## Reste de la phase 1 (traité ou reporté ci-dessus)
- QA navigateur (shoot, audit, clics réels de l'en-tête, bas de page en 1440) ; vérifier le fit du nom en 2 mots, l'en-tête à 6 entrées (4 masquées en mobile) et les listes `index__prix` vides.
- Animations : conservées telles quelles du gabarit (houle, loader, reveals) ; à vérifier sur les nouvelles pages `/bateau/` et `/groupes/`.
- Logo du client non utilisé (marque en texte Gambetta) ; option : logo en en-tête.
- Contraste de l'accent cuivre sur écume : 4,9:1 (texte courant seulement sur ground).
- `pnpm-lock.yaml` est modifié dans l'arbre (non lié à ce site, non commité ici).

## Décisions et hypothèses
- Marée choisi (27/30). `gabarits/UTILISATION.md` NON mis à jour (gabarits/ protégé) : à ajouter « maree | huile-sur-le-feu, cote-meuse ».
- Ancien menu 4 services 60 € (Paris Match 2024, à confirmer) et ancien nom La Cuisine du BelRive (2016, à confirmer) omis du texte.
- Notes TripAdvisor et Tablebooker non reprises (non vérifiées).
- Heures d'ouverture illustratives (jeudi-samedi 19h-22h, dimanche 12h-15h) ; jours conformes au site actuel (Paris Match ajoute le midi, à confirmer).
- Adresse du restaurant = Namur (Andenne = siège du traiteur seulement).
- Photos de public/photos du gabarit déplacées (mv) hors du projet, `rm` refusé par la sécurité ; rien de l'ancien restaurant n'est dans le site.

## Revue 1 (relecteur-site, 30/11/2026)
- Fait : REVUE-1.md écrit (verdict A_CORRIGER : 0 F0, 4 F1, 9 F2, 6 F3). Mesures axe/console/débordement sur 8 pages x 1440 et 390 ; captures desktop lues (home, bateau, terrasse, groupes, histoire, carte).
- Reste : captures mobiles, reservation et 404 non ouvertes (mesures seules) ; formulaire, clavier, reduced-motion non rejoués.
- Pièges : la « 404 » du QA est la page racine ; contraste « à vérifier » massif sur les héros photo.

# Publication (agent publication, 30/11/2026, phase test)
Fait : build des 3 variantes OK (portfolio, awwwards, legacy) ; `node scripts/index.mjs` OK (index : 3 liens cote-meuse présents) ; noindex et kyw-footer vérifiés ; serveur local 4620 (PID 2889) arrêté après vérification. Commit local 6add6e88 (dist/suivi/index.html régénéré).
Reste : PAS de push. Le push est refusé (non fast-forward) : la branche locale a 11 commits cote-meuse non poussés (revues 1 à 3, révisions, correctifs legacy et portfolio) et l'origine a 28 commits plus récents (dont 3512020b, QA legacy). Les deux côtés ont touché dist/ ; un rebase a conflicté sur dist/suivi/index.html et a été annulé (rien perdu, autostash réappliqué).
Pièges : ne pas forcer le push ; reconcilier d'abord (rebase sur origin, puis remesurer dist/cote-meuse), puis publier via scripts/publier.sh une seule fois. Les publications des variantes ne doivent pas partir d'un état local en retard sur origin.
Hypothèse : awwwards publiable selon la règle (REVUE-2 A_CORRIGER, 0 F0/F1 ; 3 F2 restants, dont F2-1b et F2-7 que le verdict demandait avant PUBLIABLE).
