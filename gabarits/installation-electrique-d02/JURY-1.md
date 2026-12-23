# Jury 1 : installation-electrique-d02 (« Tas de chantiers »), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de
critique neuf ; le juge n'a ni construit le site ni lu son code source (captures et mesures seulement). 13 pages vues
le 23/12/2026 : accueil, réalisations, 404 brute (agent captures, `.shots-installation-electrique-d02-jury1/home|gabarits-item|404/`)
et 10 pages capturées ici en bureau 1440 et mobile 390 (`.shots-installation-electrique-d02-jury1/extra/`) :
situations/conformite, situations/depannage, conformite-rgie, devis, contact, tarifs, zone, garanties, faq, 404.html.
Serveur du jury : port 4503 (arrêté).

**L'idée, telle que lue à l'écran :** un électricien de Boninne qui pose sur un aplat cuivre une phrase géante
« une panne, un tableau, une borne, un réseau : un seul électricien » et le tas de ses photos de chantier, puis range
ce tas en une liste de situations où chacun trouve la sienne.
La lecture correspond au pitch de la direction.

**Note pondérée stricte : 6,95** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : ~8,05** (stricte + 1,1)
**Tranche, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : aplat cuivre, capitales larges très grasses sur toute la largeur, tas de 16 tirages en bas à droite, deux boutons pilule : identité nette. `home/d-04`, `d-05` : verbes ÉCLAIRER / CÂBLER posés à cheval sur les photos, la meilleure frame. Freins : les photos du client (téléphone, lumière inégale) ; sur bureau le tas est presque une grille en rangées (`d-01`), peu « jeté » ; légende recouverte par la photo inclinée dans le héros des pages intérieures (`extra/situations_conformite-d0`, `situations_depannage-d0`, `conformite-rgie-d0`) ; toutes les pages intérieures ont le même héros (texte à gauche, 1 à 3 tirages à droite, bande vide de ~200 px sous les boutons : `extra/devis-d0`, `tarifs-d0`, `zone-d0`, `garanties-d0`, `contact-d0`) ; 4 lignes sur 14 de la liste sans vignette (`home/d-02`). |
| Usabilité (30 %) | 7,0 | « Devis » et « Appeler » dans l'en-tête de chaque page, `telAbove: true` en 390 sur les 10 pages mesurées, liste des 14 situations en clair (`home/d-02`, `m-02`), page active soulignée (`extra/tarifs-d0`). Freins : la navigation mobile est une bande défilante coupée sur « Co » (Contact) sur toutes les pages (`home/m-01`, `extra/situations_conformite-m0` ; lien à x 360-409 en 360 et 390) ; en-tête mobile collant de 224 px sur 844 (26 %) ; formulaire de devis en une seule longue colonne avec le contrôle natif anglais « Choose File / No file chosen » (`home/m-05`). |
| Créativité (20 %) | 7,0 | Tas qui se range en liste, verbes d'action en surimpression, 404 « Cette vignette s'est perdue en chemin » (`extra/404_html-d0`), transition par rideau cuivre foncé (`home/d-90-transition-b`, `d-90-transition-c`). Le rangement tirage par tirage ne se juge pas sur des images fixes : non noté. |
| Contenu (10 %) | 6,5 | Vraies données : adresse, téléphone, TVA, horaires, zone, tarifs « à partir de » par service (`home/d-07`, `extra/situations_conformite-m1` « à partir de 150 € HTVA »), 3 étapes RGIE et le délai de 18 mois (`extra/situations_conformite-d1`), FAQ. Freins : fiches de réalisation tautologiques (« Tableau électrique / Tableau électrique. », « Tableau domotique / Tableau domotique. », planche `gabarits-item`), sans année ni commune pour la plupart ; page Dépannage sans consignes (couper, ne pas réarmer), sans plages ni frais de déplacement en dehors du tarif ; « Certifications et agréments — À confirmer avec l'entreprise » (marqué illustratif, mais vide). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | title propre à chaque page (« Dépannage électrique \| Dyvelec »…), un h1 par page, `lang="fr"`. |
| Animations/Transitions | 6,5 | rideau de transition, survols pleins sur les boutons (`home/h-04-hover`), tirage qui se soulève (`h-05-hover`) ; logo sans survol (`hover.noHoverChange` h-06), onglet « Particulier » souligné seulement (`colorOnly` h-01). |
| Accessibilité | 7,5 | axe 0 violation (accueil, réalisations), `keyboard.stops[0]` = « Aller au contenu », focus invisible 0. (La violation de contraste de la 404 vient de la réponse brute de serve.mjs, pas du site.) |
| WPO | 7,5 | LCP mobile 1 656 ms, CLS 0,022 ; accueil ~1,2 Mo dont 1,09 Mo d'images ; FPS mobile 49. |
| Responsive | 6,5 | `scrollWidth` = 0 en 360 et 390 sur les 10 pages ; mais navigation coupée, en-tête lourd, bande vide sous le tas en `home/m-01`. |
| Balisage/Méta | 7,0 | `noindex, nofollow` partout, mention « Maquette KYW… » et pied KYW sur les 10 pages mesurées ; WARN robots/sitemap = faux positifs connus sous `base`. |

## Lecture étalon (breakthroughenergy, 7,9)

Planche : `home/d-01-hero.png` et `home/d-04-scroll.png` face à
`data/portfolio-installation-electrique/captures/breakthroughenergy/desktop-frame-1.png`.

- **Composition :** la consigne est tenue (aplat saturé d'une seule couleur, phrase en haut à gauche sur toute la
  largeur, tas en bas à droite, pas de grille visible). Mais là où l'étalon disperse ses photos avec de grands vides
  autour d'un texte central, le tas de d02 est serré en rangées presque alignées et laisse le quart bas gauche vide.
- **Typographie :** à la hauteur, voire plus affirmée (capitales larges contre grotesque fine centrée) ; les verbes
  ÉCLAIRER / CÂBLER sur photo sont la frame qui tient le mieux la comparaison.
- **Soin du détail :** en dessous : photos de téléphone face à des images de direction artistique, légende recouverte
  par la photo dans le héros des pages intérieures, vignettes manquantes dans la liste.

**Verdict étalon : `proche`.**

## Lecture métier

- **Parcours principal en 3 s, à 1 clic de chaque page :** oui. V2 (devis) : bouton « Devis » dans l'en-tête de toutes
  les pages, plus « Demander un devis pour ça » dans chaque héros. V3 (appel) : « Appeler » dans l'en-tête et numéro
  cliquable visible sans défiler en 390 (`telAbove: true` partout). V5 (réalisations) : lien de navigation sur chaque page.
- **Contenus obligatoires :** services par besoin (14 situations) présents ; parcours RGIE (3 étapes, 18 mois,
  documents utiles) présent ; réalisations présentes mais sans année, sans filtre et avec des textes vides ; urgence
  partielle (appel persistant et horaires, mais ni consignes de sécurité, ni plages ou délai, ni zone de dépannage sur
  la page Dépannage) ; zone d'intervention présente ; certifications présentes, marquées « illustratif » mais sans
  aucun élément vérifiable ; devis qualifiant : les bons champs (type de travaux, bâtiment, année, commune, PV, photos
  du tableau, échéance) mais en une seule étape, sans délai de réponse ni option de visite technique.
- **Marquage des données d'exemple :** pastille « illustratif » sur les certifications, « Formulaire de démonstration :
  rien n'est envoyé », mention « Maquette KYW… » en pied. Rien d'inventé sans marquage n'a été vu.

## Corrections, les plus rentables d'abord

1. **F1 design** : légende sous la photo inclinée recouverte par la photo dans le héros des pages intérieures
   (`extra/situations_conformite-d0`, `situations_depannage-d0`, `conformite-rgie-d0` : « Autre chantie[r] Dyvelec :
   tableau électrique. » à moitié caché). Écarter la légende sous l'emprise de la photo tournée, ou la poser à gauche
   de la photo, sur toutes les pages de situation et sur Conformité RGIE.
2. **F2 usabilité** : navigation mobile coupée sur « Co » et en-tête collant de 224 px (`home/m-01`,
   `extra/*-m0`). Une seule ligne en 390 (logo + Devis + Appeler + menu) ou une navigation qui tient sans couper ;
   en-tête collant de 64 à 80 px.
3. **F2 design** : héros des pages intérieures tous identiques, avec une bande vide de ~200 px sous les boutons
   (`extra/devis-d0`, `tarifs-d0`, `zone-d0`, `garanties-d0`, `contact-d0`). Rapprocher la section suivante ou
   donner à chaque page son verbe en surimpression (comme ÉCLAIRER sur l'accueil), et varier les tirages : la même
   photo de tableau sert pour Conformité, Dépannage et Conformité RGIE.
4. **F2 contenu** : fiches de réalisation tautologiques (« Tableau électrique / Tableau électrique. »,
   « Tableau domotique / Tableau domotique. ») et sans année ni commune. Une phrase de contrainte ou de matériel par
   fiche, la commune quand elle est connue, sinon rien plutôt qu'une redite ; filtre par type.
5. **F2 contenu** : page Dépannage sans ce qu'il faut faire en attendant (couper le général, ne pas réarmer en boucle),
   sans plages de disponibilité ni zone de dépannage. Ajouter un bloc « En attendant » et les plages réelles
   (lundi-vendredi 7 h-18 h d'après le pied), marqué si non prouvé.
6. **F2 usabilité / contenu** : devis en une colonne de 10 champs avec le contrôle natif anglais « Choose File /
   No file chosen » (`home/m-05`). Découper en 2 ou 3 étapes, habiller le champ fichier en français, ajouter le délai
   de réponse et l'option visite technique (marqués illustratifs si non prouvés).
7. **F2 design** : sur bureau, le tas du héros forme des rangées presque alignées (`home/d-01`) ; plus de rotation et
   de chevauchement, quelques tirages qui débordent vers la phrase, pour tenir l'étalon. Donner une vignette aux
   4 lignes de liste qui n'en ont pas (Conformité, Batteries, Vidéosurveillance, Parlophonie : `home/d-02`).
8. **F3 design** : bande vide de ~170 px sous le tas en `home/m-01` ; la réduire.
9. **F3 animations** : logo « Dyvelec » sans survol (`hover.noHoverChange` h-06) ; onglet « Particulier » qui ne change
   que d'un soulignement (`colorOnly` h-01).
10. **F3 contenu** : phrases répétées relevées par l'audit (« à partir de 55 € HTVA », « Éclairage de la cour du château
    d'Annevoie ») ; acceptable, à varier si simple.

## Mesures

LCP mobile 1 656 ms (accueil), 1 076 ms (réalisations) ; CLS 0,022 / 0,001 ; pas de loader ; FPS 60 / 49 (accueil),
60 / 58 (réalisations) ; axe sérieux 0 sur les pages du site ; débordement 0 en 360 et 390 (10 pages) ;
`noHoverChange` 1 (logo), `colorOnly` 1 ; mouvement au repos : non ; audit 0 FAIL, 6 WARN (2 phrases répétées,
robots/sitemap faux positifs). Non noté : le ressenti du rangement du tas au défilement.

## Verdict

Estimation jury ~8,05 ≥ 8, étalon `proche`, 0 F0, mais **1 F1** (légende recouverte dans le héros de 15 pages).

**A_REVISER**
