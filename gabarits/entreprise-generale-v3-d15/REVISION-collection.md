# Révision finale · entreprise-generale-v3-d15 (revue de collection, 26/12/2026)

Entrée : section « d15 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` et défaut commun 3
(fiches réalisation, bloc à une carte disloqué, photo de tête absente). Défauts communs 2, 4, 5 : hors d15 ou décision
de la session mère, non traités ici.

## Arbitrages

- **Photo de tête tirée de la séquence.** Le cahier veut la séquence « Avant les finitions » sur l'annexe bois et la
  maison brique ; la revue demande la photo finie en tête. F1 d'abord : la vue finie sort de la séquence et monte en
  tête, avec le titre et le texte de son étape en légende (aucun mot perdu). Il reste deux étapes, assez pour la
  séquence (≥ 2 photos, `Sequence.astro`).
- **Annexe en brique foncée.** Aucune vue `fini` au dossier. La tête est `annexe-02` (annexe en U au gros œuvre terminé,
  pelouse), vérifiée à l'œil sur une planche avec 03 et 04. La séquence garde ses trois étapes.
- **Bloc « Dans le même service ».** Une fois filtré par `serviceDe()`, chaque service ne compte que deux fiches au
  plus. Le bloc a donc une carte sur 8 fiches et disparaît sur Rénovation (batiment-en-pierre, seule fiche du service).
  On masque le bloc plutôt que de le remplir avec un autre service, comme le demande la revue.

## Corrections

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Le bloc « Dans le même service » est filtré par `serviceDe(x)?.id === service.id` (au lieu de « une photo cite le service ») et masqué à zéro fiche | fait | dist : batiment-en-pierre n'a plus de bloc (avant : Combles aménagés) ; combles → salle de bain, abords ↔ terrasses, annexes entre elles, garage ↔ maison |
| 2 | F1 design | Carte seule (`theme.css`) : on retire la carte horizontale (photo sur 2 rangées, `align-items: end`, d'où le titre qui flottait et la catégorie en bas). Elle redevient verticale, photo puis nom puis service et texte, en 36rem au plus. ≥ 900 px : intertitre à gauche (4fr) et carte à droite (8fr), comme la galerie à une photo. Les fiches passent `textes` à la carte seule | fait | mesure Playwright, 5 fiches + services/toiture-facade, 1440 / 1366 / 1024 / 390, normal et réduit : nom 8 px sous la photo, service 8 px sous le nom, haut de l'intertitre = haut de la photo (≥ 900 px), scrollWidth = largeur |
| 3 | F1 design | Photo de tête sur maison-brique (neuf-01), annexe-bois-terrasse (annexe-05) et annexe-brique-foncee (annexe-02) : table `TETES` dans `chantiers.ts`. Repli général : première vue hors séquence | fait | dist : `fiche__couverture` présente sur les 9 fiches. Tête 724 × 395/543/492 px à 1440, 357 px à 390, sous la largeur naturelle servie |
| 4 | F1 contenu | « Ouverte sur la terrasse » (annexe-05, finie) sort de « Avant les finitions » et passe en tête de fiche, avec sa légende. Séquence : annexe-01 puis annexe-08 | fait | capture 1440 / 390 (tête + légende) ; ordre dist : tête annexe-05, séquence annexe-01, annexe-08 |

## Compensation des mots (retrait des cartes)

Sans les cartes d'un autre service, trois fiches passaient sous 250 mots : abords 247, batiment 244, terrasses 239.
Compensation avec des données déjà au dossier :
- la carte seule affiche le texte de la réalisation sœur (`textes`) ;
- une fiche sans bloc légende sa galerie avec le `sujet` d'actifs.json, déjà dans l'alt (batiment-en-pierre).

Résultat : abords et batiment repassent au-dessus du seuil. Terrasses reste à 243 mots (WARN). C'est au-dessus du
minimum du cahier (220), mais le texte de la fiche sœur (abords) est court.

## Contrôle

- Rebuild : `scripts/build-site.mjs gabarits/entreprise-generale-v3-d15`, puis élagage (`elaguer-dist.sh`).
- `controle-gabarit` (20 pages) : **0 FAIL, 4 WARN page-pauvre** (`qa/controle-revision.json`), détail :
  - /realisations/ : 122 mots, déjà là avant ;
  - /services/renovation/ : 245 mots, déjà là avant ;
  - /services/toiture-facade/ : 248 mots, déjà là avant ;
  - /realisations/terrasses-et-allees/ : 243 mots, nouveau.
- Le haut de l'accueil n'a pas changé, donc `apercu.png` n'est pas recopié.
