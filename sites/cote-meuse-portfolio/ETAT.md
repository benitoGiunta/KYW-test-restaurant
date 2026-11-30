# ETAT — cote-meuse-portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit Marée copié et adapté (DESIGN.md : matrice, décision, palette du logo).
- `src/data/site.ts` réécrit depuis donnees.json (nom, adresse Quai des Chasseurs Ardennais 3, tél. 081 61 57 95, info@cotemeuse.com, carte d'été, menu 48 €, réveillon 68 €, presse, mot du chef, trois ponts, bon à savoir, plan).
- 8 pages : `/`, `/carte/`, `/bateau/`, `/terrasse/`, `/groupes/`, `/histoire/` (La maison), `/reservation/`, 404. Mise en page statique, sans animation nouvelle.
- 17 photos client en WebP (public/photos), og.jpg, favicon, tokens recolorés.
- Build OK : `pnpm build:site sites/cote-meuse-portfolio` -> dist/cote-meuse/portfolio/ (8 pages). Contrôle statique : noindex, mention Maquette KYW, liens internes et assets, aucun tiret cadratin.

## Reste (phases 2 et 3)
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
