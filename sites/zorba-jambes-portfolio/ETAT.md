# ETAT : zorba-jambes portfolio (phase 1 sur 3, 17/12/2026)
Gabarit : guinguette (voir DESIGN.md pour la matrice).

## Fait
- Copie du gabarit, contenu réel (site.ts, carte.json), 12 tirages (9 photos + 3 détails), 7 pages (accueil, carte, maison, terrasse, emporter, réservation, 404), palette rouge nappe et bleu grec, objet `brochette`.
- Build OK : `scripts/q.sh build node scripts/build-site.mjs sites/zorba-jambes-portfolio` (dist/zorba-jambes/portfolio/, 2,6 Mo). Aucun tiret cadratin ; noindex et mention KYW présents.

## Reste (phases 2 et 3)
- Aucune QA navigateur faite : shoot/audit, contrastes (texte sur rouge #e8483a et bleu #1d4e89 à mesurer ; `--c-corail-ink` #bf3022 sur lin), débordements 320 à 390 px, clic des liens d'en-tête, bas de page.
- Motion : `setup.ts` du gabarit non touché ; vérifier la table (12 tirages, positions en %), le hero (6 objets dont `brochette`), le marquee d'état (calcul ouvert/fermé : jours et créneaux réels, mardi fermé).
- Contrôler le `formule` de la page carte (une seule carte « Menu événement ») et la grille de la page emporter.
- Fond : la scène de table a 12 tirages sur 9 sources ; envisager de réduire à 9 si les détails se voient comme des doublons.
- RAPPORT.md à écrire en fin de phase 3.

## Décisions et hypothèses
- Horaires du site officiel (lundi et mercredi à dimanche 11h30-14h, 18h-22h, mardi fermé) ; flyer 2023 et TTR divergent, noté « à confirmer » sur la page réservation.
- E-mail `info@zorbajambes.be` (site officiel) affiché ; l'adresse hotmail de TTR n'est pas reprise.
- Règles de table (6 personnes max le soir, 1 table = 1 addition, Bancontact) issues du flyer 2023, marquées à confirmer.
- Notes Restaurant Guru 4,2/5 (1085) et La Carte 4,0/5 (402) : tierces, marquées ; 3 avis d'exemple (`placeholder: true`, étiquette « Exemple d'avis »), paraphrasant seulement les thèmes du dossier.
- Terrasse : seulement « parasols visibles sur la façade », capacité et jours inconnus, marqués à confirmer.
- Page à emporter : seul fait affiché « tous les plats sont à emporter » + doggy bag 1 € ; aucune procédure ni heure de retrait inventée.
- `gabarits/UTILISATION.md` non modifié (gabarits/ protégé) : à ajouter par la session mère, ligne `guinguette | zorba-jambes`.

## Placeholders
Avis d'exemple (3 cartes), terrasse (à confirmer), horaires et règles de table (à confirmer). Aucun plat, prix, récompense ou citation inventé.
