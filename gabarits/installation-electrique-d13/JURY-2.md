# Jury 2 : installation-electrique-d13 « Câble à la borne »

Estimation, sans lien avec Awwwards. **Auto-évaluation aveugle au code** : la session n'a pas d'outil Agent, donc pas
de critique neuf possible. Notation faite sous le critic brief de la skill `jury`, à partir des captures et des mesures
seules (ni `src/`, ni `DESIGN.md`, ni JURY-1 / REVISION-1 lus). 12 pages, 23/12/2026.

Preuves : `.shots-installation-electrique-d13-jury2/` (agent captures : accueil, bornes-particuliers, 404 racine) et
captures du jury dans `/tmp/claude-0/s/467410499116/scratchpad/jury-ie-d13-p2/` (`shots/<page>-1440.jpg` et
`-390.jpg` pleine page pour les 12 pages en mouvement réduit, `shots/cable-0000…3000.jpg` = scène du câble à la
molette, `mesures.json` = débordement 360/390, titres rognés, puces, échappements, petites cibles, `etalon.jpg`,
`hovers.jpg`, `zoom1.jpg`). Serveur : `serve.mjs dist --port 4525` (dist racine), arrêté.

**L'idée, telle que lue :** un électricien de Boninne qui montre son métier comme un câble qui part du tableau
électrique et finit dans la borne du client, chaque étape de pose posée sur le câble.

**Note stricte du critique : 7,27** (0,4 × 7,2 + 0,3 × 7,4 + 0,2 × 7,2 + 0,1 × 7,3)
**Estimation jury : environ 8,4** (strict + 1,1)
**Bande (sur l'estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,2 | `d-01-hero` : affiche forte, capitales condensées sur ~3 lignes calées à gauche sur la photo de parking réelle (bornes au mur), fondu beige vers le texte, CTA groupés à droite ; palette beige / noir / vert « borne allumée » tenue sur les 12 pages. `cable-3000` : scène composée (médaillon du tableau, trois cartes en escalier, borne détourée à droite). Retenu : les 10 héros intérieurs sont la même composition (titre à gauche, photo à droite, ligne de câble à 5 nœuds : `p-d1`, `p-d2`, `p-d3`) ; texte des cartes du câble petit et dense ; accent du É de CONFORMITÉ qui touche le N de « EN » (`zoom1.jpg`, 1440 et 390) ; carte « Certifications » à moitié vide sur garanties ; même photo deux fois sur photovoltaique. |
| Usabilité (30 %) | 7,4 | Orientation immédiate (nav claire, « Devis borne » noir en en-tête de chaque page). Mobile : barre fixe « Appeler / Devis borne » sur toutes les pages (`m-01-hero`, planches m). LCP mobile freiné 1 324 ms, CLS 0, FPS 60, 0 violation axe sérieuse sur le gabarit, « Aller au contenu » en premier arrêt (`keyboard.stops[0]`, `skipLinkFirst: false` = faux négatif connu), focus visibles, rien ne bouge en mouvement réduit (`reduced.moving: false`, `hiddenText` 0). Retenu : nav mobile en bande défilante coupée à « Solaire » (Réalisations, Questions hors écran, une lettre rognée pour seul indice, `zoom1.jpg`) ; numéro d'en-tête sans retour au survol (`gabarits-item h-05`). |
| Créativité (20 %) | 7,2 | Signature propre au métier : scène épinglée où le câble se dessine du tableau à la borne, nœuds verts allumés étape par étape et LED de la borne qui s'allume à l'arrivée (`cable-0900` → `cable-3000`) ; motif repris en fil de sommaire sous chaque héros intérieur, carte des communes en câble (zone), 404 « Pas de borne à cette adresse. Le câble s'arrête ici. » Retenu : le motif intérieur est un gabarit répété, pas une variation ; le câble ne traverse pas la photo plein écran (scène séparée). |
| Contenu (10 %) | 7,3 | Données réelles du client (adresse Boninne, TVA BE 0711.849.544, horaires, marques), tarifs « à partir de » présents dans `client/donnees.json` (55, 75, 150 € HTVA, visite 99 €), 12 réalisations avec commune, année, ampleur, contrainte, chacune marquée « illustratif » ; délai de réponse et frais de dépannage marqués. Retenu : phrases répétées (« Accès par badge RFID et facturation des recharges. » ×2 sur accueil et bornes-entreprises, « Câblage structuré : garantie » en double sur garanties) ; certifications « à confirmer ». |

| Développeur | Note | Preuve |
|---|---|---|
| Semantics/SEO | 7,5 | Un h1 par page, titres uniques (`mesures.json`), vraie 404 du gabarit (`404.html`) ; WARN robots/sitemap = racine du serveur, le gabarit a robots.txt et sitemap-index.xml. |
| Animations/Transitions | 7,5 | Câble qui se déroule au défilement, rideau entre pages (`d-90-a/b/c`), survols cohérents : CTA qui se remplit en vert avec barre (`hovers.jpg`), soulignement doublé sur la nav, carte qui se soulève. Numéro d'en-tête inerte. |
| Accessibility | 8 | 0 serious sur les pages du gabarit (la violation 4,36:1 vient de la 404 racine), lien d'évitement, focus visibles, mouvement réduit complet. |
| WPO | 8,5 | LCP mobile 1,3 s, CLS 0 à 0,021, JS ~60 Ko gzip, page la plus lourde 2,2 Mo (réalisations). |
| Responsive | 7,5 | 0 élément hors écran dans `main` à 360 et 390, 0 petite cible, 0 titre rogné ; nav mobile coupée. |
| Markup/Meta-data | 7,5 | Audit 0 FAIL ; descriptions présentes ; noindex et mention illustrative présents. |

## Lecture étalon (caeli-energie, `wheel-3.png`) : `proche`

Planche `etalon.jpg` (hero et scène du câble de d13 / hero et roue de caeli). Composition : d13 tient avec une photo
réelle et une affiche typographique aussi affirmée que « La révolution fraîche », et une scène épinglée où un objet
net (le câble) accompagne le défilement, ce que demande `a_egaler`. Typographie : système condensé cohérent, mais les
cartes du câble portent un corps courant petit et beaucoup de texte là où caeli laisse l'objet seul dans le blanc.
Soin du détail : caeli a un objet produit photographié et intégré au titre ; la borne détourée de d13 est plus plate
et les cartes plus « interface ». Proche, pas égal.

## Lecture métier

- **Parcours principal (devis, V2) en 3 s et à 1 clic :** oui. Bouton noir « Devis borne » / « Demander un devis »
  dans l'en-tête de toutes les pages bureau, barre fixe « Appeler / Devis » sur mobile ; liens « Devis pour cette
  étape » dans la scène du câble. Appel d'urgence (V3) : numéro cliquable sans défiler sur mobile (barre fixe).
- **Contenus obligatoires :** services par situation (services « Selon votre situation », 14 cartes avec inclus et
  lien devis) ; parcours RGIE (conformité : 6 étapes, qui fait quoi, 18 mois, pièces) ; réalisations filtrables et
  marquées ; urgence (consignes « En attendant », frais de dépannage, zone sur devis) ; zone (carte + 13 communes
  avec km) ; certifications et garanties (garantie 5 ans / 2 ans sourcée, agréments « à confirmer » marqués) ; devis
  qualifiant (type de lieu, raccordement, bâtiment, année, commune, PV et photo du tableau joints, échéance, rappel).
  Manquent : devis en une seule page au lieu de 2 à 4 étapes, TVA 6 % et aides (facultatif).
- **Données d'exemple marquées là où elles s'affichent :** oui (pastilles « illustratif » sur réalisations, délais,
  dépannage, certifications ; « Schéma illustratif, photos de chantiers différents » sur la scène du câble ;
  « Formulaire de démonstration »). Aucun montant inventé : tous sont dans `donnees.json`.

## Corrections, les plus rentables d'abord

1. **F2 usabilite** — Nav mobile (390) : bande défilante coupée après « Solaire », Réalisations et Questions hors
   écran sans indice clair. Passer à deux lignes, ou raccourcir les libellés (« Copropriétés » seul), ou ajouter un
   menu ; au minimum un fondu de bord et une flèche.
2. **F2 contenu** — Photovoltaique : la même photo (`panneaux-toit-plat.webp`) en héros et en pleine largeur sous les
   cartes. Remplacer la seconde par une autre photo de chantier (batterie, onduleur, tableau) ou la retirer ; page
   courte, deux cartes seulement.
3. **F3 design** — Héros intérieurs tous identiques (10 pages) : varier au moins la position du câble ou la place de
   la photo sur 2 ou 3 pages fortes (réalisations, conformité) pour que la signature ne se lise pas comme un gabarit.
4. **F3 design** — Conformité (1440 et 390) : l'accent du É de « CONFORMITÉ » touche le N de « EN » ; relâcher
   l'interlignage du h1 de ~0,05 ou ajouter un peu d'espace au-dessus des lignes accentuées.
5. **F3 contenu** — Doublons : « Accès par badge RFID et facturation des recharges. » ×2 (accueil,
   bornes-entreprises) ; « Câblage structuré : garantie » dans deux blocs de garanties. Fusionner ou reformuler.
6. **F3 design** — Garanties : carte « Certifications » à moitié vide face à la carte RGIE ; équilibrer (carte
   pleine largeur courte ou aligner les hauteurs sur le contenu).
7. **F3 usabilite** — Numéro de l'en-tête sans retour au survol (`h-05`) : lui donner le soulignement de la nav.
8. **F3 contenu** — Devis en une page (fiche : 2 à 4 étapes) et pas de mention TVA 6 % / aides (facultatif).

## Mesuré

LCP mobile 1 324 ms (accueil) et 1 236 ms (bornes-particuliers), CLS 0 / 0,021, FPS 59-60, pas de chargeur,
0 violation axe sérieuse sur le gabarit, 0 débordement (`main` à 360 et 390), 0 titre rogné, 0 puce parasite,
0 échappement `A0`, `noHoverChange` : Domicile (onglet actif, normal), Appeler (léger fond au survol en réalité),
Audit technique (la carte se soulève en réalité), numéro d'en-tête (vrai) ; audit 0 FAIL, 4 WARN (2 doublons de
phrase, robots/sitemap de la racine). Non noté : le ressenti du mouvement.

## Verdict : **ACCEPTE**

Estimation jury 8,4 ≥ 8, étalon `proche`, 0 F0, 0 F1.
