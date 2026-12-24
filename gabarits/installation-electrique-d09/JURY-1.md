# JURY 1 : installation-electrique-d09 (« Rénovation par lots »), passe 1

Estimation, sans lien avec Awwwards. **Auto-évaluation aveugle au code** : la session lancée par le workflow n'a pas
d'outil Agent, donc pas de critique neuf possible. Notation faite sur les seules preuves (captures de l'agent captures,
captures et mesures complémentaires de ce jury), sans lire `src/`, `DESIGN.md`, `FICHE.md`, `RAPPORT.md` ni un jury
précédent. Du cahier de direction, seuls le pitch et `reference_etalon` ont été lus, et seulement pour les lectures
étalon et métier. 12 pages vues le 23/12/2026 (accueil, lots tableau et énergie, réalisations, tarifs, devis, contact,
autoconstruction, certifications, FAQ, zone, 404 du gabarit), à 1440, 390 et 360.

Preuves : `.shots-installation-electrique-d09-jury1/` (home, gabarits-item, 404) et compléments dans
`/tmp/claude-0/s/467410499116/scratchpad/jury-d09/` (pleines pages `fp/d-*`, `fp/m-*`, `menu.png`, `etalon.png`,
`zoom.png`, `hover.png`, `trans.png`), journaux `.logs/jury-d09-fp.log`, `jury-d09-mob.log`, `jury-d09-ct.log`.

**L'idée, telle que lue :** la rénovation électrique d'une maison présentée comme un métré en quatre lots numérotés,
dont les quatre objets réels (tableau, applique, baie réseau, borne) sont posés sur une même ligne ocre, et toute la
navigation, le devis et même la 404 (« Lot 05 : il n'existe pas ») parlent ce langage.

**Note du critique (stricte) : 7,1** (0,4 × 7,0 + 0,3 × 7,0 + 0,2 × 7,5 + 0,1 × 7,0)
**Estimation jury : environ 8,2** (note stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : grotesque ultra-serrée en capitales et minuscules, quatre objets détourés sur une ligne ocre, palette ardoise, sable, ocre et sauge tenue sur toutes les pages (`fp/d-*`). La séquence épinglée des lots (`home/d-02`, `d-03`, `d-04` : lot actif agrandi, les trois autres en petit sur l'étagère) est une vraie composition. 404 dessinée (`fp/d-404.html`), pied de page soigné. Retenu sous 8 : la grille des réalisations en vignettes de ~210 px laisse les trois quarts de la largeur vides pour les lots 01, 03 et 04 (`fp/d-realisations_`) ; bas des pages lot maigre (lot 01 : « Posé par Dyvelec » = une seule petite photo, « Contrats de maintenance » = une ligne, `fp/d-lots_tableau_`) ; le tableau du hero est un détourage grossier (coin de mur blanc en haut à droite, image molle, `zoom.png`) à côté d'une applique nette. |
| Usabilité (30 %) | 7,0 | LCP mobile bridé 1 512 ms, CLS 0, 54 à 58 i/s, pas de loader (`home/report.json`) ; lien d'évitement en premier arrêt (« Aller au contenu »), focus visible partout, mouvement réduit calme (`r-01`, `r-02`, `reduced.moving` false). Mobile composé, accordéons lisibles (`fp/m-home`). Retenu à 7 : le bouton « Devis rénovation », appel principal du bureau, disparaît en 390 : ni dans l'en-tête (téléphone et « Menu » seulement) ni dans le menu ouvert (8 entrées, aucune vers le devis, `menu.png`). |
| Créativité (20 %) | 7,5 | Le concept mène la mise en page (établi en tête de chaque page, lot actif surligné sur les pages lot et certifications), le mouvement (l'établi se recompose d'une page à l'autre, `trans.png` d-90 a/b/c → d-91), le devis (« Devis rénovation : cochez vos lots », cases sur les quatre objets) et la 404. Retenu sous 8 : le même établi plein format se répète à l'identique sur les onze pages intérieures, y compris FAQ, zone et contact où aucun lot n'est en jeu. |
| Contenu (10 %) | 7,0 | Textes précis et réels : prix de départ HTVA (55, 75, 150 €), règles RGIE (18 mois après une vente, tous les 25 ans, documents à fournir), marques posées, garantie câblage 5 ans / 2 ans, 13 communes ; données d'exemple marquées (« une façon KYW de présenter les travaux », « à confirmer », « Formulaire de démonstration »). Retenu à 7 : réalisations sans date ni commune, légendes qui répètent le titre (« Tableau électrique / Tableau électrique. », « Rack informatique / Rack informatique. »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un seul h1 et un titre propre par page sur les 12 pages (`jury-d09-fp.log`), 404 du gabarit réelle ; audit 0 FAIL (WARN robots/sitemap mesurés à la racine du serveur, le gabarit en a). `noindex` voulu (maquette). |
| Animations/Transitions | 7,5 | Transition de page continue (établi recomposé, `trans.png`), séquence de lots épinglée, survols en remplissage inversé (« Envoyer la demande », « Préparer mon contrôle RGIE ») et objet qui se soulève (`hover.png` h-03). Logo sans retour (h-06, `noHoverChange`), téléphone et « Voir le lot en détail » en soulignement seul (h-07, h-04). |
| Accessibilité | 8 | axe 0 violation sur l'accueil et `/conformite/` ; la violation de la 404 vient de la 404 racine du dépôt, pas du gabarit. Lien d'évitement premier, 0 focus invisible, pas de piège, texte caché 0 en mouvement réduit. |
| WPO | 8 | LCP mobile 1,5 s (accueil), 1,3 s (conformité), CLS ≤ 0,001, aucune requête en échec ; page la plus lourde 2,77 Mo (réalisations), juste sous 3 Mo. |
| Responsive | 7,5 | Aucun débordement à 390 et 360 sur les 12 pages (`jury-d09-fp.log`), sauf la bande d'objets de l'accueil, défilante par conception (parent `overflow-x: auto`) ; pas de petite cible. Menu mobile sans le devis. |
| Markup/Méta | 7,5 | Titres et descriptions, `og.jpg`, favicon, viewport ; audit 0 FAIL. |

## Lecture étalon (acron.no/energyupgrades, `captures/acron/desktop-frame-1.png`)

Planche : `etalon.png` (gauche `home/d-01-hero`, droite acron frame 1) ; frame la plus forte du gabarit :
`home/d-03-scroll` (lot 03 actif).

- **Composition : tient.** Quatre objets sur une même ligne, une baseline ocre, beaucoup d'air au-dessus : la sobriété
  d'acron est retrouvée, et la séquence épinglée (d-02 à d-04) reproduit son découpage en chapitres.
- **Typographie : proche.** La grotesque serrée du titre vaut celle d'acron, mais le numéro de chapitre est un
  « Lot 03 » mono de ~11 px (d-03) quand acron pose un « 01 » géant qui porte toute la frame.
- **Soin du détail : en dessous sur un point.** Les rendus d'acron sont impeccables ; ici le tableau est un détourage
  photo grossier et mou (`zoom.png` : coin de mur blanc, bords irréguliers), la baie réseau garde un bord de fond
  sombre. L'applique et la borne tiennent la comparaison.

**Verdict étalon : `proche`.**

## Lecture métier (`fiche-metier.json`)

- **Parcours principal en 3 s et à 1 clic :** en bureau, oui sur toutes les pages (bouton ocre « Devis rénovation » et
  téléphone dans l'en-tête). En 390 : le téléphone cliquable est visible sans défiler partout (V3 tenu), mais **le devis
  (V2) n'est à 1 clic depuis aucune page sans lot** : absent de l'en-tête et du menu (`menu.png`), on ne l'atteint que
  par le pied de page ou un bouton en bas de l'accueil (relevé des liens visibles à 390 sur l'accueil, les réalisations
  et le contact : `jury-d09-mob.log`). **F1.**
- **Contenus obligatoires :** services par besoin (quatre lots, postes numérotés), parcours de conformité RGIE, réalisations,
  urgence et contact (dépannage à partir de 55 € HTVA, horaires, téléphone, WhatsApp), zone (13 communes),
  certifications et garanties, devis qualifiant, FAQ : tous présents. Le formulaire de devis porte type de bâtiment,
  année, commune, PV de contrôle, photo du tableau et échéance (V2). Manquent : délai de réponse annoncé et statut de
  la visite technique sur la page devis (absents des données du client : à écrire « à préciser par l'entreprise ») ;
  date et commune des réalisations (V5) ; conseil « en attendant » pour la panne (V3).
- **Données d'exemple marquées :** oui là où elles s'affichent (découpage en lots « façon KYW », certifications « à
  confirmer », formulaire de démonstration, source du témoignage citée, mention KYW et `noindex` sur les 12 pages).

## Corrections, les plus rentables d'abord

1. **F1 usabilite** `menu.png`, `fp/m-home` : en 390, « Devis rénovation » n'est ni dans l'en-tête ni dans le menu
   ouvert. Ajouter « Devis rénovation » en tête du menu mobile (en ocre, comme en bureau) et un bouton compact « Devis »
   à côté du numéro dans l'en-tête mobile.
2. **F2 design** `fp/d-realisations_` : vignettes de ~210 px dans une grille à 4 colonnes ; les lots 01, 03 et 04 (1 ou
   2 photos) laissent les trois quarts de la largeur vides. Passer à une photo de tête large par lot (moitié de largeur
   au moins) et les suivantes en 2 colonnes.
3. **F2 design** `zoom.png`, `home/d-01-hero` : refaire le détourage du tableau (coin de mur blanc en haut à droite,
   bords irréguliers, image molle) et nettoyer le bord sombre de la baie réseau, pour la netteté demandée par l'étalon.
4. **F2 design** `home/d-03-scroll` : le numéro du lot actif est un « Lot 03 » mono de ~11 px ; poser un grand numéro
   (01 à 04) en display au-dessus du titre du lot actif, pour que la frame de chapitre tienne face à acron.
5. **F2 contenu** `fp/d-lots_tableau_`, `fp/d-realisations_` : légendes qui répètent le titre (« Tableau électrique. »,
   « Rack informatique. », « Luminaires suspensions. ») ; « Posé par Dyvelec » avec une seule photo de ~210 px et
   « Contrats de maintenance » d'une ligne. Supprimer les légendes redondantes (ou écrire la commune ou la contrainte si
   la donnée existe), agrandir la photo posée, regrouper la ligne de maintenance avec les postes.
6. **F2 contenu** `fp/d-devis_` : ni délai de réponse ni statut de la visite technique (fiche V2). Écrire « Délai de
   réponse et visite technique : à préciser par l'entreprise » à côté de « Devis gratuit », marqué comme tel.
7. **F3 creativite** `fp/d-faq_`, `fp/d-zone_`, `fp/d-contact_` : l'établi plein format revient à l'identique sur les
   pages sans lot et repousse le contenu sous la ligne de flottaison ; y poser une version basse (bande de ~120 px)
   et garder le grand établi pour l'accueil et les pages lot.
8. **F3 design** `hover.png` h-06, h-07, h-04 : logo sans retour au survol, téléphone et « Voir le lot en détail » en
   soulignement seul ; donner le geste du site (soulèvement ou trait ocre qui se trace).
9. **F3 contenu** lot 01, poste « Dépannage électrique » : ajouter le geste d'attente (couper au disjoncteur général,
   ne pas réarmer un différentiel qui saute) prévu par la fiche (V3).
10. **F3 contenu** `fp/d-lots_tableau_`, `fp/d-lots_energie_` : le sous-titre « Lot 01 : Tableau. » répète le titre
    « Le tableau, d'abord. » ; le remplacer par la phrase de promesse du lot.

## Mesuré

LCP mobile 1 512 ms (accueil) et 1 256 ms (conformité), CLS 0 à 0,001, pas de loader, FPS défilement 54 à 60 ;
axe : 0 violation sur les pages du gabarit (la seule violation relevée vient de la 404 racine du dépôt) ; débordement :
aucun à 1440, 390, 360 sur 12 pages, hors bande défilante voulue ; `noHoverChange` 1 (logo), `colorOnly` 5 (dont 3
vrais remplissages ou soulèvements à l'ouverture des paires) ; mouvement au repos : non ; audit 0 FAIL, 4 WARN.
Non noté : la sensation du mouvement (fluidité de la montée du lot actif), invisible sur des images fixes.

## Verdict

Estimation jury 8,2 ≥ seuil 8, étalon `proche`, 0 F0, **1 F1** (devis absent du mobile) : **A_REVISER**.
La correction 1 seule lève le blocage ; les corrections 2 à 4 sont celles qui feraient monter la note Design.
