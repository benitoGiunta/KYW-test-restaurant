# ETAT · phase 3 sur 3 terminée (23/12/2026)

## Fait
- Phase 1 : base gabarits/avocats-d13 adaptée ; données dans src/data/site.ts ; 14 pages ; images.
- Phase 2 : signature (lamelles, sommaire, rideau, retour arrière) vérifiée au navigateur en 1440 et 390 avec 6 affiches, sans erreur console.
  - Guillemets retirés des situations ; « Matières » mène à la liste des six matières (#matieres).
  - Téléphone : case active du sommaire ramenée dans la bande ; écran partagé (03, 06) en aplat plein ; menu avec état, Échap et clic à côté.
  - Motion réduite : affiches empilées, sommaire qui suit la lecture.
  - Pastille retirée de la page Rendez-vous ; repli annoncé après « Ouvrir dans ma messagerie ».
  - Texte 17 px (libellés 15 px), liens du pied à 44 px, pastille hors du pied, titres intermédiaires, états appui / champs.
  - Build OK (dist/avocat-lothe/portfolio/) ; grep déontologie : « expertises », « 21 % » et encodages d'URL seulement.

- Phase 3 : QA des 14 pages (bureau et téléphone), clics réels, axe 0 violation, build OK, RAPPORT.md.

## Reste
- Page suivi, pnpm index, commit et push : non faits (à la charge de la suite du lot).

## Décisions et hypothèses
- Téléphone absent partout (site et BCE se contredisent) : à trancher par le cabinet.
- « Situations » sans guillemets : ce ne sont pas des paroles de clients. Phrases d'affiche condensées des textes du site.
- SAJ / SPJ développés sous leurs noms officiels (aide / protection de la jeunesse) au lieu des développements erronés du site.
- « 6 avocats » non repris ; « obtenir réparation » et « vous décharge » reformulés sans promesse ; article 459 non cité.
- Tarif de 110 euros repris tel que publié, avec la liste des prestations couvertes.
- TVA : « BE 0770.266.706 » (assujetti selon la BCE). Lien déontologie : racine avocats.be.
- pnpm install a touché pnpm-lock.yaml à la racine (ajout des paquets du lot). Aucun commit fait dans cette phase.
