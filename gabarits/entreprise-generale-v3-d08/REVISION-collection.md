# Révision finale d08 : revue de collection (26/12/2026)

Source : section « d08 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (3 F1), plus le défaut
commun 5 (bloc « Échange / Devis / Chantier » identique sur toutes les pages service) et le défaut commun 3 (cartes
et galeries mal finies), qui touchent d08.

## Arbitrages

- **F1 héros contre consignes antérieures** : la révision 2 (R2) avait retiré le bouton « Demander un devis » du héros
  parce que l'en-tête le portait déjà. La revue de collection (F1) demande l'ordre titre, sous-titre, primaire,
  secondaire. Le F1 l'emporte. R2 reste respecté : un bouton plein et un secondaire, une image, h1 plus grand texte.
- **Légende sur la photo contre la consigne du cahier « aucune étiquette sur le trait »** : la consigne vise le dessin
  (aucun nom de partie écrit sur le trait). La légende-déclencheur est posée sur la photo, en haut à gauche, dans le
  ciel, loin des trois repères (mesure ci-dessous). Elle ne nomme aucune partie : la consigne reste tenue.
- **R6 (déroulé sur la page service) contre F1 (« les mêmes trois étapes reviennent partout »)** : supprimer le
  déroulé enfreindrait R6. Il est donc gardé, mais propre à chaque service. L'étape d'échange dit ce que le visiteur
  décrit pour ce service et porte le CTA (R5). Les étapes suivantes ordonnent les lignes `inclus` du service. Les trois
  étapes générales de `site.methode` ne restent qu'une fois, sur /services/.
- **Véracité** : les paragraphes et les étapes ne reprennent que les lignes `services.inclus`, les textes des
  réalisations et les sujets d'`actifs.json`. Aucun délai, prix ou matériau ajouté ; aucune donnée `null` réclamée.

## Corrections

| # | Correction | Fait | Preuve |
| --- | --- | --- | --- |
| 1 | F1 design : héros dans l'ordre titre, sous-titre, primaire, secondaire ; déclencheur du trait = légende sur la photo | fait | Ordre DOM mesuré à 1440×900, 1366×768 et 390×844 : `H1 → sous-titre → bouton--principal (« Demander un devis », #devis) → bouton (« Voir les réalisations »)`. La légende-déclencheur occupe le coin haut gauche de la photo : 532,334 → 829,378 pour une photo 532,334 → 1360,785 à 1440. Aucun recouvrement avec les repères, y compris à 390 (légende en bas à y 421, repère du bardage en haut à y 425). Photo entière dans le premier écran (bas à 785/900 ; 719/768 à 1366). Clic sur la légende → `data-vue="trait"`, `aria-pressed="true"`, texte « Revoir la photo entière », en mouvement normal (1440, 390) comme réduit. `apercu.png` recopié. |
| 2 | F1 contenu : « Pour quels travaux » = un paragraphe propre par service, tiré de `services.inclus` ; fin des trois étapes partout | fait | `presentationDu()` dans `src/data/pages.ts` : 6 paragraphes de 2 à 3 phrases à la place de la liste (extensions : 2 mots avant, 4 phrases après). `etapesDu()` : déroulé de 4 étapes propre à chaque service, titré « <service> : le déroulé », CTA sur l'échange. Le déroulé général ne reste que sur /services/. Mots visibles de la page (body) avant → après : extensions 225 → 292, construction neuve 260 → 305, rénovation 228 → 261, toiture 230 → 272, intérieur 241 → 271, extérieur 253 → 282. |
| 3 | F1 design R8 : rangées à moitié vides et rendu fil de fer (fiche bâtiment en pierre, service extensions) | fait | Remplissage horizontal mesuré à 1440 (union des boîtes visibles / largeur de la rangée). **Tête de la fiche bâtiment en pierre** : 78 % → 98 %. Le duo de portraits, borné à `largeur_max`, prend à droite le projet, les travaux et « Bon à savoir » dans un plan gris à barre noire. La règle se calcule au build (photos < 75 % de la rangée), elle vaut aussi pour la maison brique. **Rangées de 1 ou 2 réalisations** : 64 % → 98 % (extensions, intérieur, rénovation, toiture, bâtiment en pierre, maison brique), 32 % → 100 % (salle de bain) : `data-n` sur `RangeeRealisations`, 2 colonnes en 16:9 ou carte large. **Galeries** : autant de colonnes que de photos (65 % → 98 % chez annexe bois et salle de bain). Une seule vue : intertitre à gauche, photo à droite (bâtiment en pierre). Petites vues ≤ 300 px : vue et légende côte à côte dans un plan (combles). **Fil de fer** : plus de trait de 1,25 px autour des photos (le plan décalé reste) ; déroulé en plans pleins avec barre noire sur l'échange ; travaux et questions en cartes pleines au lieu de listes à filets. Le trait ne reste qu'au dessin de la signature et au cadre du formulaire. Captures avant/après à 1440 (pleine page) et à 390. |

## Non fait

- Aucun des trois F1 n'est resté de côté.
- WARN `page-pauvre` : il reste sur les fiches (matière du dossier : textes de 26 à 90 caractères par réalisation) et
  sur les services. Sur les pages service, mes corrections ajoutent des mots. La baisse par rapport à
  `controle-heros.json` vient de la révision 2, qui a retiré le déroulé des fiches et raccourci les légendes.
  Construction neuve passe sous 250 mots comptés dans `main` (230) et devient WARN : aucune donnée réelle de plus
  n'est disponible pour la compenser.

## Contrôle

Rebuild `scripts/build-site.mjs`, `elaguer-dist.sh`, `controle-gabarit.mjs --pages toutes` →
`qa/controle-revision.json` : **20 pages, 0 FAIL, 18 WARN** (page-pauvre 16, cliche-metier 1 assumé, phrases-copiees-accueil 1 sur contact, notes du formulaire du socle). Défilement horizontal : aucun débordement à 1440 ni à 390 sur les pages mesurées (largeur de défilement = largeur de l’écran).
