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

## Reste
- Rien pour le build. Services sous la longueur cible : données courtes (consigne 7, pas de gonflage).

## WARN connus
- `cliche-metier` « devis gratuit » (20) : phrase de `methode` reprise une fois par page, fait présent dans les données (autorisé par le cahier).
- `page-pauvre` (16) : pages peu documentées, non gonflées (consigne du cahier).

## Choix à connaître
- Fiche réalisation : le type est un cadre violet rectangulaire (`.mention`), pas un `Tampon` (les tampons sont réservés à `garanties[0].detail`).
- Tampons : BCE statique dans la marge de l'ouverture ; TVA sur la rubrique 04, ONSS sur la rubrique 05.
- Capacités liées à un service : table par identifiant dans `bordereau.ts` (aucune note pour extérieurs).

## Pièges
- Port de `serve-gabarit.sh` partagé entre agents : un serveur coupé donne de faux FAIL (pages à 24 mots, « Checking the proxy and the firewall »).
