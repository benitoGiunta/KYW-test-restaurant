# ETAT · d11 « Fiche à filets »

## Fait (phase 1, structure et contenu)
- `DESIGN.md` (concept, système, wireframes, tenue des consignes).
- Socle copié, polices `public/fonts/` (Courier Prime 400/700, Public Sans variable en un seul fichier), motion M1.
- Accueil et toutes les pages intérieures (21) en bordereau : `Feuille`, `Rubrique`, `Coche`, `Tampon`, `Agrafee`, `Registre`, `Source`, `Cloture` ; valeurs lues dans `src/data/bordereau.ts`.
- En-tête : `appeler={true}`, horaires sous le nom (dès 1200 px), action « Décrire mon projet » (« Projet » sous 480 px).
- Build OK ; `controle-gabarit` : 0 FAIL, 37 WARN.

## Fait (phase 2, signature et mouvement, 24/12)
- Voir `DESIGN.md` § Phase 2. `components/mouvement/Pose.astro` (observateur propre, inclus par `Feuille.astro`), filtre `#encre`, `Coche.astro` (tracé `pathLength`), `Tampon.astro` (`data-pose`), CSS en fin de `styles/base.css` (pose, états par rôle, cases à filets).
- Vérifié par capture ciblée (port 6340) : 1440 et 390, chargement, rubrique 04 à 90 % et 50 %, bas de page (22/22 coches, 2/2 tampons), 0 erreur console. Mouvement réduit : tout posé, aucun pointillé. `controle-gabarit` après phase 2 : 0 FAIL, 37 WARN (inchangés).

## Fait (phase 2b, pages intérieures, 24/12)
- Fiche réalisation : photos agrafées **en colonne**, une « Pièce 01… » par ligne (libellé 3 / photo 9), photo jusqu'à 560 px (≤ largeur_max), **280 px si `nettete: floue`** (lu dans `actifs.json` brut, le chargeur ne le passe pas) ; services liés avec leur résumé ; rubrique « Même type de travaux » (liens vers les autres fiches du type).
- Entreprise : sources en « Vérifiable sur … » (prop `prefixe` de `Source.astro`), capacités en regard du service qui y fait appel (`servicesDeCapacite` dans `bordereau.ts`), rôle du fondateur découpé en items (`.roles`) : plus aucune phrase copiée de l'accueil.
- Zone : rubriques « Joindre » (téléphone, e-mail) et « Travaux assurés » (services + résumé).
- 404 : chapeau dans le ton, cases voisines décrites (compteurs lus en données), bouton Appeler.
- Index, service, devis : inchangés (conformes au cahier : registre coché à vignettes, inclus cochés + capacité en note, formulaire en cases avec coche au succès).
- Hauteur du premier bloc (1440 / 390) : accueil 641 / 1068 ; index 197 / 169 ; fiche 197-246 / 142-174 ; service 168 / 148 ; devis 197 / 142 ; entreprise 197 / 169 ; zone 197 / 169 ; 404 250 / 210.
- Mots visibles (main, mesure maison) : accueil 380, index 236, fiche 164-177 (annexe-bois-terrasse, combles), service interieur 162, devis 180, entreprise 329, zone 198, 404 73.

- Contrôle après phase 2b (port 6340) : 0 FAIL, 36 WARN (cliche-metier 20, page-pauvre 16) ; `phrases-copiees-accueil` : 0. `controle.json` mis à jour.

## Fait (phase 3, QA, essai 1, 24/12)
- En-tête 1024-1279 (« Appeler », nom entier), espace de `Source.astro`, deux mentions « du site » retirées.
- Captures (`qa/captures`, accueil), contrôle (`qa/controle-build.json`, copié dans `controle.json`) : 0 FAIL, 36 WARN.
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.

## Fait (révision 1, 24/12)
- Voir `REVISION-1.md` : photo agrafée en grand au premier écran, tampon BCE sur la photo, réalisations avant les rubriques 03-06, registre à 320/400 px, fiches ouvertes sur la photo principale avec mentions d'état, services photo en grand et cartes, coches réservées, rubrique courante sur les pages filles, « Devis » en mobile. Contrôle : 0 FAIL, 36 WARN.
- Non fait : champ fichier (socle G13), carte de zone (aucune coordonnée).

## Fait (révision 2, 24/12)
- Voir `REVISION-2.md` : moment signature `components/Etats.astro` (même chantier état par état, tampons d'état, sur l'accueil et en ouverture des fiches), états lus par `cleEtat` (avant / en cours / finitions / fini, 3 teintes), photo la plus aboutie en tête (`parAboutissement`, `photoService`), marques ancrées dans `.agrafee__image`, devis sans débordement, nom jamais tronqué à 360, registre à photo moitié et une ligne pleine sur trois, entreprise sans répétition, accueil sans liste des capacités, statut d'horaires prudent les jours fériés. Contrôle : 0 FAIL, 36 WARN.
- Non fait : champ fichier (socle G13), page zone (F3).

## Fait (révision finale de collection, 24/12)
- Voir `REVISION-collection.md` : comparaisons réservées aux vraies séries vérifiées (`SERIES` de metier.ts : grange, maison à baie cintrée), ordre chronologique à toutes les largeurs, ouverture sur `exterieur-05` (chantier fini) avec le tampon BCE hors de l'image, comptes de photos retirés, « devis gratuit » sur l'accueil seul (et le chapeau de /devis/), fiches et services enrichis de données réelles (postes compris, FAQ), « Eric Depasse, Fondateur » sans blanc. Contrôle : 0 FAIL, 12 WARN.

## Fait (révision finale 2, 24/12)
- Voir `REVISION-final2.md` : statut d'horaires retiré, h1 du cahier en taille d'affiche, ouverture sur annexe-02 (directions.json et matrice à jour), tampons officiels retirés (tampon = moment de la photo, « Demande reçue »), une seule source en pied de /entreprise/ avec lien BCE, registre en grille à une largeur (320 px sur l'accueil), rubriques 03-06 remontées, états à cadre égal, listes numérotées au lieu de cases cochées, devis en bordereau (cases réelles, lignes numérotées, champ fichier, contact groupé). Contrôle : 0 FAIL, 18 WARN.
- Non fait : carte de zone (aucune coordonnée), questions des services (seule matière réelle).

## Fait (révision finale 3, 25/12)
- Voir `REVISION-final3.md` : h1 « Eric Depasse, sur le chantier chaque jour » + surtitre, ouverture sur `garage-piscine-08` (fini, 6 colonnes, tampon d'état sur la photo ; directions.json et matrice à jour : 0 FAIL), comparaison en volet (`components/Volet.astro`, curseur) juste sous le héros, rubriques administratives retirées de l'accueil (01-04 cochées, après le registre), tampon à une seule place (coin bas droit de la photo), agrafe métallique, registre photo en tête, fiches en planche-contact proportionnelle, « Questions » et « Qui suit nos chantiers » retirés, voisines par service, photo d'équipe sur /entreprise/, index /services/, devis réordonné (fichier en fin, bouton français, récapitulatif), fil d'Ariane sans « / » en tête. Contrôle : 0 FAIL, 25 WARN.
- Non fait : récit des fiches et plan de zone (données absentes, demandées au client), petits textes (déjà 15 px).

## Reste
- Rien pour le build. Services sous la longueur cible : données courtes (consigne 7, pas de gonflage).

## WARN connus
- `cliche-metier` « devis gratuit » (2) : accueil et /devis/ seulement, fait présent dans les données.
- `page-pauvre` (17) : fiches et services de 232 à 249 mots, zone à 150 ; pages peu documentées, non gonflées (consigne du cahier).

## Choix à connaître
- Fiche réalisation : le type est un cadre violet rectangulaire (`.mention`), pas un `Tampon` (les tampons sont réservés à `garanties[0].detail`).
- Tampons : plus aucun tampon officiel (révision finale 2) ; tampon = moment de la photo (registre, comparaison) et « Demande reçue » au devis.
- Capacités liées à un service : table par identifiant dans `bordereau.ts` (aucune note pour extérieurs).

## Pièges
- Port de `serve-gabarit.sh` partagé entre agents : un serveur coupé donne de faux FAIL (pages à 24 mots, « Checking the proxy and the firewall »).
