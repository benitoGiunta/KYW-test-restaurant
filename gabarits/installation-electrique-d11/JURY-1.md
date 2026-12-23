# Jury 1 : installation-electrique-d11 (« Caché, montré »), passe 1

Estimation, non affiliée à Awwwards. **Auto-notation sur preuves** : aucun outil de sous-agent n'était disponible dans
cette session, le critic brief de `references/quality-bar.md` a donc été appliqué par le jury lui-même, sans lire le code
source, `DESIGN.md`, `FICHE.md`, `RAPPORT.md` ni aucun jury antérieur (le jury n'a pas construit ce site). Le score
n'est pas celui d'un critique neuf : à recouper à la passe 2.
Preuves : 3 pages de `QA-jury1.md` (`.shots-installation-electrique-d11-jury1/` : home, domotique, 404) et 3 pages
capturées en complément, port 4521 (`.shots-installation-electrique-d11-jury1-j/` : realisations, realisations/tableau-domotique,
devis ; le shoot de devis s'est arrêté pendant les survols, captures desktop seules), mesure de débordement des
éléments de `main` à 360 et 390 sur 6 pages (`.logs/jury-d11-ov4.log` : 0 élément hors écran). 23/12/2026.

**L'idée, telle que lue :** un électricien qui montre côte à côte, avec un curseur, le tableau et les câbles qu'on
referme dans le mur et la lumière finie qu'on voit tous les jours, en légendant honnêtement que ce sont deux chantiers
différents.

**Note stricte du critique : 6,9** (0,4 × 6,8 + 0,3 × 7,0 + 0,2 × 7,0 + 0,1 × 6,3 = 6,85)
**Estimation jury : environ 8,0** (6,85 + 1,1 = 7,95, sous le seuil 8)
**Bande :** Site of the Day (7,2 et plus), par l'estimation.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,8 | + palette tenue (crème, encre, vert forêt, bronze) et serif + grotesque cohérents sur toutes les pages (home d-01..d-07, realisations d-01..d-05) ; diptyque repris en home, domotique, réalisations, fiche. − bandes mortes : home d-04 (~180 px vides au-dessus de « Les finitions »), m-03 idem, domotique d-03 (bloc vert à moitié vide) ; colonnes à moitié vides : home d-06 (colonne gauche vide sous « Certifications et garanties »), d-07 (FAQ à droite, gauche vide) ; champs fichier natifs « Choose File / No file chosen » et date « mm/dd/yyyy » non stylés (devis d-03/d-04) ; titre du hero coupé au pli à 1440×900 (d-01 : liens sous « ce qu'on montre. » tronqués) ; même photo de baie verte en hero de home, domotique et fiche tableau-domotique. |
| Usabilité (30 %) | 7,0 | + nav claire avec page active soulignée (realisations d-01), CTA « Parler de mon projet » permanent, « Aller au contenu » en premier arrêt clavier (`keyboard.stops[0]`), focus visible (k-01..k-04, `noVisibleFocus` 0), formulaire de devis qualifiant (type de travaux, type et année du bâtiment, commune, PV de contrôle et photos du tableau en pièce jointe, échéance : devis d-03). − mention « Formulaire de démonstration : rien n'est envoyé. » illisible sous le formulaire de la home (gris foncé sur vert, ~1,3:1, home d-05) ; pas d'appel direct sur mobile (en-tête m-01 : CTA + Menu, téléphone seulement en pied) ; réalisations non filtrables (realisations d-02/d-03) ; tuile « Éclairage » sans retour au survol (home h-04, `changed: []`). |
| Créativité (20 %) | 7,0 | + vraie idée propre au métier : paire caché / montré à curseur (home d-01, m-01 empilé verticalement avec poignée), légende honnête « Deux chantiers différents » ; rideau de transition de page (d-90-a/b/c). − l'idée se répète à l'identique en tête de chaque page sans variation, le reste est un gabarit d'agence classique (listes à filets, bloc vert, FAQ). |
| Contenu (10 %) | 6,3 | + photos réelles du client, adresse, TVA BE 0711.849.544, horaires, avis sourcé (« Elisabeth D. (Rhode-Saint-Genèse), site de l'entreprise », realisations d-04), RGIE et 18 mois expliqués (home d-06). − fiche réalisation vide : « Tableau domotique » / « Tableau domotique. » et rien d'autre (real-item d-01..d-03) ; bloc « Agrément et certifications : à confirmer. Organisme et numéro à fournir par l'entreprise » affiché en home (d-06) ; légendes de réalisations sans commune ni année sauf Annevoie (realisations d-02). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7 | audit : 0 FAIL, 3 WARN (phrase répétée « à partir de 55 € HTVA » sur /services/, pas de robots.txt ni sitemap, cohérent avec une maquette noindex). |
| Animations / transitions | 7 | rideau de transition (d-90), curseur du hero ; `idleMotion` true en home ; `movingReduced` false sur les 3 pages. |
| Accessibilité | 7 | axe sérieux 0 sur home, domotique, réalisations ; 1 sur la 404 (color-contrast ×2) ; contraste de la mention de démonstration non détecté par axe mais visible (home d-05). |
| WPO | 8 | LCP mobile throttlé 1 980 / 1 680 ms, CLS 0 / 0,001, FPS 60/54 et 60/51 ; page la plus lourde /realisations/ ~1,87 Mo. |
| Responsive | 7 | 0 débordement (summary et mesure `main` 360/390 sur 6 pages) ; hero empilé proprement (m-01) ; trou vide m-03. |
| Markup / méta | 7 | 0 erreur console, 0 requête en échec ; 404 servie = 404 commune du dépôt (« maquettes de sites de restaurants namurois »). |

## Lecture étalon (fontini, `reference_etalon`)

Planche : `.shots-installation-electrique-d11-jury1-j/etalon-d11.png` (haut : hero d11 / fontini desktop-haut ; bas :
finitions home d-04 et grille réalisations d-02).

Réponse : **`proche`**.
- Composition : le principe est tenu. Deux demi-écrans de matières opposées (câbles verts et métal / cuisine blanche),
  frontière nette, titre posé sous l'image, jamais à cheval sur la frontière, comme le demande `a_egaler`.
- Typographie : serif calme et juste, mais d'une échelle bien plus timide que fontini (titre ~56 px contre une
  grotesque plein écran) et poussé au pli : le hero ne s'impose pas.
- Soin du détail : en dessous de l'étalon. Photos de chantier au téléphone, lumière non maîtrisée (vert saturé à
  gauche), là où fontini a deux aplats de studio ; bandes vides sous le hero (d-04) et en tête de la grille
  réalisations (d-02, ~120 px morts sous le chapô).

## Lecture métier

- **Parcours principal V5 (réalisations)** : trouvable en 3 s (« Réalisations » dans la nav de chaque page desktop,
  page active soulignée ; liens « Voir le tableau domotique » sous chaque paire). À 1 clic sur desktop ; 2 sur mobile
  (Menu puis lien). Mais la destination ne porte pas les preuves V5 : la fiche tableau-domotique n'a ni commune, ni
  année, ni matériel, ni contrainte, ni texte, ni paire avant / après (real-item d-01..d-03). Le dossier client
  confirme que ces données manquent : il fallait des champs illustratifs marqués, pas une fiche vide.
- **Parcours secondaire V2 (devis)** : bon. CTA permanent, formulaire qualifiant avec PV de contrôle et photos du
  tableau, « Devis gratuit », appel et WhatsApp (devis d-01/d-02). Manquent le délai de réponse annoncé et la visite
  technique (gratuite ou facturée).
- **Contenus obligatoires** : services par besoin (/services/, non capturé ; audit voit des tarifs « à partir de
  55 € HTVA », sourcés dans le dossier client), parcours RGIE (home d-06, /conformite/), réalisations (grille de 12),
  zone d'intervention (/zone/ en pied), certifications (bloc « à confirmer » marqué illustratif), devis qualifiant :
  présents. **Urgence et contact direct** : pas d'appel persistant sur mobile, absent.
- **Marquage** : pastilles « illustratif » et « exemple » présentes là où la donnée s'affiche (home d-06, domotique
  m-03) ; la mention de démonstration du formulaire de la home est en revanche illisible (d-05).

## Corrections, les plus rentables d'abord

1. **F1 · contenu** · Fiches réalisation (real-item d-01..d-03) : remplir chaque fiche avec ce que la photo et le
   dossier prouvent (type, matériel visible, commune si connue) et des champs illustratifs marqués « exemple » pour
   commune, année, nombre de points ou puissance, contrainte, texte court ; ajouter la paire caché / montré propre au
   chantier. Supprimer le sous-titre qui répète le titre (« Tableau domotique. »).
2. **F1 · usabilite** · Home d-05 : la mention « Formulaire de démonstration : rien n'est envoyé. » est gris foncé sur
   vert (~1,3:1). La passer en crème à 4,5:1 au moins, comme les libellés du formulaire.
3. **F2 · design** · Bandes et colonnes mortes : home d-04 et m-03 (vide au-dessus de « Les finitions »), d-06 et d-07
   (colonne gauche vide), domotique d-03, réalisations d-02. Resserrer les marges verticales et occuper la colonne
   gauche (titre de section ou photo) ou passer ces blocs en une colonne.
4. **F2 · usabilite** · Mobile : ajouter un bouton d'appel persistant (« Appeler », tel:+32 468 23 09 94) à côté du CTA,
   contenu obligatoire de la fiche métier.
5. **F2 · design** · Devis d-03/d-04 : styler les champs fichier (« Choisir un fichier ») et la date dans le langage
   des autres champs ; annoncer le délai de réponse et la visite technique au-dessus du bouton.
6. **F2 · design** · Hero d-01 : faire tenir titre et liens dans 900 px de haut (image à ~62 vh ou titre remonté) et
   donner au titre une échelle qui tienne face à l'étalon (au moins 80 px desktop) ; varier la paire de tête par page
   (la baie verte sert en home, domotique et fiche).
7. **F2 · usabilite** · Réalisations d-02 : filtre par type (Rénovation, Domotique, Tertiaire, Photovoltaïque, Borne)
   et commune + année sous chaque titre quand elles sont connues.
8. **F2 · contenu** · Home d-06 : retirer de la home le bloc « Agrément et certifications : à confirmer », le garder
   sur /certifications/ seulement.
9. **F3 · design** · Tuile « Éclairage » (home h-04) sans retour au survol : appliquer le même traitement que les autres
   liens.
10. **F3 · technique** · 404 : celle du dépôt parle de « restaurants namurois » et a 2 contrastes axe (hors gabarit, à
    signaler à la session mère).

## Verdict

**A_REVISER.** Estimation jury environ 8,0 mais 7,95 au calcul, sous le seuil 8 ; étalon `proche` ; 0 F0 ; **2 F1**
(fiches réalisation vides sur le parcours principal, mention de démonstration illisible).
