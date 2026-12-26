# Révision 2 · entreprise-generale-v3-d01 (jury p2, A_REVISER, note stricte 6.8)

## Arbitrages
- **#12 envoi direct du formulaire** : non fait. La maquette est statique et le dossier ne contient ni adresse de
  réception ni service d'envoi ; simuler une réception confirmée serait une donnée inventée (PREUVES p2 note « aucune
  réception simulée » comme un acquis). Le Formulaire du socle reste en e-mail préparé ; le service d'envoi est à
  demander au client.
- **#9 « De l'appel au chantier » identique sur six pages** : le déroulé reste (R5 : CTA sur l'étape d'échange ; R6 :
  déroulé sur la page service), mais il n'est plus identique : l'étape « Échange » porte le premier conseil de
  préparation propre au service (retiré de la section « Pour préparer… » pour ne pas le redire). La matière propre au
  métier vient des données réelles : bloc « Vu sur nos chantiers » (travaux des chantiers liés, avec lien). Aucune coupe
  ni schéma ajouté (R8 : schéma professionnel ou absent ; aucun relevé dans le dossier).
- **#2 / #6 (combles)** : les quatre photos des combles sont floues (`nettete: floue`) : la consigne « jamais en grand
  format » prime sur « tête en grand » pour cette seule fiche (tête bornée à 300 px) ; la fiche combles ne sert plus de
  carte dans les rangées des autres pages, et sa carte de l'index garde le format de la photo, 300 px au plus.
- **#11 photo d'équipe** : transformation-02 (deux ouvriers au travail sur la façade, visages non reconnaissables) est la
  seule photo de geste lisible ; elle quitte donc le cadre d'accueil (toiture) au profit de transformation-08 (longère à
  toiture neuve), légende « Toiture neuve, fenêtres de toit » (ce que la photo montre ; aucune ligne « inclus » du
  service ne la décrit).
- **#7 redites** : sur les fiches à séquence, la liste « Ce qui a été travaillé » est retirée (les étapes la disent) ;
  partout, l'accroche (`texte`) n'est plus affichée quand un récit existe : un paragraphe + liste ou étapes.

## Corrections
| # | Niv. | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F1 | fait | `sizes` réécrits d'après la largeur peinte (cover compris) : fiche tête 760 px, vues 380 px / 31vw, index 760 px, cadre d'accueil 800 px, héros service 880 px, rangée 40vw/60vw (prop du socle). Vues de fiche au format de leur fichier (plus de recadrage 3:4 qui agrandit). Cadre de séquence en 4:3 (hauteur auto). | mesure.mjs (scratchpad rev2) : 1440 et 768 : 0 photo agrandie > 1,25 ; 390 : 2 cas x1,27 en densité corrigée (fichier 480 réellement servi) ; annexe-03 : plus d'affichage 1280 px |
| 2 | F1 | fait | `floue()` lit actifs.json brut (le chargeur ne garde pas `nettete`) ; `largeurPermise()` = min(largeur_max, 300 si floue) posé en `--lmax` sur chaque vue et sur la tête ; floues triées en fin de galerie ; neuf-05 sort de la séquence (remplacé par neuf-03, l'entrée en pierre bleue). | 0 « floue grande » (peinte > 330 px) à 1440, 768, 390 |
| 3 | F2 | fait | Même `--lmax` : renovation-02/05 ≤ 200 px ; séquence du bâtiment en pierre en `sequence--etroite` (cadre 30rem, `contain`) ; flux mobile ≤ 480 px. | 0 « >lmax » aux trois largeurs |
| 4 | F2 | fait | Chapeau de /services/ : « Six métiers en trois familles. Choisissez celui qui ressemble à votre projet. » | grep dist : 0 « première dalle » |
| 5 | F3 | fait | Rangée de fin de fiche toujours à 3 chantiers (même type d'abord, puis les autres) ; titre « Dans la même famille » seulement à 3 du même type, sinon « Chantiers proches ». | fiches annexes et combles |
| 6 | F1 | fait | Fiche : en-tête en deux colonnes 1fr / 1,65fr, photo de tête au format du fichier, jusqu'à 760 px (≤ largeur_max, 72svh au plus), pleine largeur sous 900 px. | captures rev2 |
| 7 | F1 | fait | Voir arbitrages : un paragraphe (récit) + étapes ou liste. | maison brique : accroche et liste absentes |
| 8 | F1 | fait | /services/ : cartes métier (photo 4:3 nette du service, nom, ligne courte `resume`), deux par rangée ; plus de points-virgules. | captures rev2 |
| 9 | F2 | fait (adapté) | Voir arbitrages. | grep : étape « Échange » différente sur les six pages |
| 10 | F2 | fait | Seconde photo au format du fichier dans une 3e colonne 1,3fr (~470 px à 1440, pleine largeur ≤ largeur_max en 768) ; rénovation = longère (transformation-08), toiture = façade en isolation (transformation-02). | mesure : 0 agrandie |
| 11 | F2 | fait | Équipe : texte à gauche, photo 16:9 de 680 px à droite (centrée verticalement), plus de vide. | captures rev2 |
| 12 | F2 | non fait | Voir arbitrages ; ajouté à `client/a-demander-au-client.md`. | — |
| 13 | F3 | fait | Une seule mention d'état par galerie (sous « D'autres vues » quand toutes les vues la partagent), légende par vue seulement pour les vues finies d'une galerie mixte. Ordre parquet non changé (renovation-02, 200 px, floue). | combles |
| 14 | F3 | fait | Vignettes de services retirées de la liste d'accueil (toutes largeurs). | — |
| 15 | F3 | fait | Filtres par services multiples (`data-types`) : type + tout service couvrant ≥ 1/3 des photos ; filtre « Toiture, isolation et façade » ajouté (bâtiment en pierre). | /realisations/ |
| 16 | F3 | fait | `heuresCourtes` au format du pied (« 8 h – 19 h ») ; horaires du pied collés au libellé (`justify-content: flex-start`). | — |
| 17 | F3 | fait | Étapes de séquence à 34svh, cadre 4:3 (hauteur ~408 au lieu de 630). | fiche pierre 4407 → 3989 px à 1440 |
| 18 | F1 R8 | partiel | Relief : dégradé du plan gris, filet entre deux plans noirs, ombre portée des grandes photos, filet rouge d'intertitre (écho du filet de survol) ; grandes photos sur fiches, services et équipe. | captures rev2 |
| 19 | F2 R2 | fait | Moins de texte par écran : accroche des fiches, liste redondante, vignettes et points-virgules retirés. | mots : fiches 216-254, /services/ 117 |

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs` (port 6360) : **20 pages, 0 FAIL, 26 WARN**
(qa/controle-revision.json) : page-pauvre 13 (accroches, listes redondantes et chapeau retirés à la demande du jury ;
/services/ 117 mots, /contact/ 120), cliche-metier 7 (« devis gratuit », donnée), image-surdimensionnee 3 (`sizes`
élargis pour le recadrage cover, préférés au flou), phrases-copiees-accueil 3. Aucun débordement (scrollWidth = largeur
à 1440, 768, 390). Mesure maison des images (scratchpad entreprise-generale-v3-d01-rev2/mesure.mjs) : 0 floue en grand,
0 au-delà de largeur_max, 0 agrandie > 1,25 à 1440 et 768.

## Reste
- Captures de contrôle visuel non refaites dans cette révision (plafond de réponses) : à la revue suivante.
- page-pauvre : compenser par des données réelles, jamais en remettant les redites.
- apercu.png : le haut de l'accueil n'a changé que par le retrait des vignettes (masquées ≥ 900 px déjà) : inchangé.
