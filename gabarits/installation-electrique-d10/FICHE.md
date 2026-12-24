# d10 « Trajet du kilowatt »

## Pour qui
- Segment : énergie (photovoltaïque, batteries, bornes), avec conformité et services électriques en appui.
- Gamme : G2. Ambiance claire, ludique, pédagogique.
- Parcours principal : comprendre le trajet du courant sur la maquette, ouvrir un appareil, aller au devis avec les appareils cochés (V2). Secondaire : appel direct (V1).

## Sections
Accueil (maquette manipulable, réalisations, méthode borne, garanties et zone, autres services, questions, devis), Photovoltaïque, Batteries, Bornes, Conformité, Réalisations, Services, Zone, Garanties, Questions, Contact, Devis, 404.

## Composants
`Maquette` (SVG calculé au build, `lib/axo.ts`, `motion/maquette.ts` : soleil glissable, états aube à nuit, flux en particules, pastilles), `Tete` (bandeau avec maquette sur les pages), `Preuve`, `Realisations`, `Etapes`, `Questions`, `FormDevis`, `Photo`, `Header`, `Footer` (dont `KywFooter`). Tout le contenu est dans `src/data/site.ts`.

## Limites
- La maison dessinée est générique : elle ne représente aucun chantier et les flux ne mesurent rien.
- La signature suppose une offre photovoltaïque, batterie et borne ; sans énergie, choisir une autre direction.
- Formulaire de devis de démonstration (aucun envoi).

## Données exigées pour adapter
Entreprise (nom, adresse, téléphone, e-mail, TVA, horaires), communes, services (avec appareils liés), photos réelles (toit, borne, tableau) et droits, FAQ, garanties prouvées, avis réels avec source, certifications.
