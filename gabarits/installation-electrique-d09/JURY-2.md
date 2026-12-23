# installation-electrique-d09 : jury passe 2

Estimation, sans lien avec Awwwards. **Auto-notation** : la session n'a pas l'outil Agent, donc pas de critique neuf.
Notée sous le critic brief de la skill `jury`, à partir des captures et des mesures seulement : ni code source, ni
DESIGN.md, ni jury précédent lus. 15 pages vues le 23/12/2026 : home, conformité et 404 du shoot QA
(`.shots-installation-electrique-d09-jury2/`), plus 12 pages capturées ici en desktop 1440 et mobile 390, écran
d'accueil et page complète (`.shots-installation-electrique-d09-jury2/extra/`). Serveur `dist` sur le port 4517,
arrêté à la fin.

**L'idée, telle que le critique la lit :** une rénovation électrique vendue comme un métré en quatre lots numérotés
(tableau, lumière, réseau, borne), chacun incarné par un objet réel posé sur une même ligne ocre ; on coche ses lots,
ils deviennent le devis.

**Note stricte du critique : 7,4** (0,4 × 7,4 + 0,3 × 7,6 + 0,2 × 7,0 + 0,1 × 7,2 = 7,36)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Bande d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero` : grotesque très grasse, anthracite, sable et ocre, quatre objets sur filet ocre numérotés en cartouches mono ; `home/d-03-scroll` : objet du lot actif en grand, postes 3.1 à 3.4 en liste propre. Points perdus : la borne (lot 04) est un poteau noir sur fond anthracite, presque invisible (`d-01-hero`, `extra/*-d-hero`) ; le tableau est une photo rectangulaire non détourée à côté de trois objets détourés ; texte d'appui de 11 px gris sur gris sous le hero (`d-01-hero`) et corps très petit sur les pages sable (`gabarits-item/d-02`, `d-04`). |
| Usabilité (30 %) | 7,6 | « Devis rénovation » et le téléphone dans l'en-tête de chaque page, aussi en mobile (`home/m-01`, `extra/*-m-hero`) ; onglets de lots collants en mobile (`home/m-02`, `m-03`) ; devis à cases par lot (`home/m-05`, `extra/devis-m-full`) ; `keyboard.stops[0]` = « Aller au contenu », focus visible (`k-01` à `k-04`). Points perdus : l'action de la signature « Ajouter le lot 01 à mon devis » ne change que la couleur de bordure au survol (`h-01-rest`/`h-01-hover`). |
| Créativité (20 %) | 7,0 | Signature lisible et propre au métier (lots, postes numérotés, cases qui alimentent le devis), 404 « Lot 05 : il n'existe pas. » (`404.html` du gabarit). Points perdus : les 12 pages secondaires répètent le même hero (titre + rangée des quatre objets, `extra-d` planche) ; la mécanique devient un gabarit de page plus qu'une mise en scène. |
| Contenu (10 %) | 7,2 | Prix réels « à partir de 55 € HTVA » (vérifiés dans `client/donnees.json`), témoignage sourcé (« Source : site de l'entreprise »), 13 communes, FAQ, documents à fournir, certifications marquées « à confirmer ». Points perdus : notes de production visibles (« donnée absente du dossier » sur `/devis/`, « une façon KYW de présenter les travaux » sous le hero) ; lot 01 « Posé par Dyvelec » avec une seule photo, la même que l'objet (`extra/lots-tableau-d-full`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | h1 unique par page (12 pages mesurées), robots.txt et sitemap présents dans `dist` (l'avertissement d'audit vient du service en sous-chemin), noindex voulu. |
| Animations/Transitions | 6,5 | `d-90` transition a/b/c, survols en remplissage inversé sur « Envoyer la demande » et « Préparer mon contrôle RGIE » (`h-02`, `h-05`) ; montée du lot actif non jugeable sur images fixes. |
| Accessibilité | 8 | axe 0 violation sur home et conformité, focus visible, lien d'évitement en premier, 0 cible tactile trop petite. |
| WPO | 7,5 | LCP mobile throttlé 1520 ms (home), 1108 ms (conformité), CLS 0,001, 53 à 60 fps ; `/realisations/` pèse ~2,8 Mo d'images. |
| Responsive | 8 | 0 élément de `main` hors écran à 360 et 390 sur home, conformité, devis, réalisations, lumière, tarifs (mesure hors conteneurs défilants) ; 0 erreur console sur 24 chargements. |
| Markup/Métadonnées | 7 | noindex et mention « Maquette KYW, certaines données sont illustratives » sur les 12 pages mesurées. |

## Lecture étalon

Planche à deux : `home/d-01-hero` et `home/d-03-scroll` contre `captures/acron/desktop-frame-1` et `desktop-haut`.
**Verdict : `proche`.** La composition tient la comparaison : une ligne d'objets sur une base commune, chapitres
numérotés en gros chiffres ocre (« 03 ») comme les « 01 » d'acron, deux lignes de texte par lot, typographie plus
affirmée que celle d'acron. L'écart est dans la netteté des objets : acron pose des rendus 3D nets, détourés, éclairés
pareil ; ici le tableau garde son cadre de photo, la borne se perd dans le fond, et la lanterne et le rack n'ont pas la
même lumière. Soin du détail égal (cartouches, filets, alignements), objets en dessous.

## Lecture métier

- **Parcours principal (devis, V2)** : « Devis rénovation » en ocre en haut à droite de chaque page desktop, « Devis »
  en mobile à côté du numéro ; trouvable en 3 s et à 1 clic depuis les 15 pages. Le formulaire est qualifiant (lots,
  type et année du bâtiment, commune).
- **Dépannage (V3)** : numéro cliquable visible sans défiler en mobile (`m-01`), tarif d'urgence « à partir de 55 €
  HTVA » sur `/tarifs/`, encart « En attendant l'électricien » sur le lot 01.
- **Contenus obligatoires** : prix, zone en communes, conformité RGIE (contrôles, 18 mois, documents, périodicité 25
  ans), réalisations par lot, FAQ, certifications et garanties, contact et horaires : présents.
- **Marquage des données** : mention illustrative en pied de chaque page, certifications « à confirmer », délai de
  réponse marqué ; mais le marquage sur `/devis/` est rédigé en langue de production (voir correction 3).

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Borne (lot 04) quasi invisible sur l'anthracite dans toutes les rangées d'objets (`d-01-hero`, `extra/*-d-hero`, `devis-m-full`) : éclaircir l'objet ou lui poser un halo/socle clair, à densité visuelle égale aux trois autres. |
| 2 | F2 | design | Tableau (lot 01) en photo rectangulaire non détourée à côté de trois objets détourés (`d-01-hero`) : le détourer ou recadrer les quatre de la même façon, même lumière. |
| 3 | F2 | contenu | Notes de production visibles : « à préciser par l'entreprise (donnée absente du dossier) » sur `/devis/`, « une façon KYW de présenter les travaux » sous le hero : écrire « Délai de réponse : exemple, à confirmer » et supprimer la phrase méta. |
| 4 | F2 | usabilite | « Ajouter le lot NN à mon devis », action de la signature, ne change que sa bordure au survol (`h-01`) : remplissage ou case qui se coche au survol, comme « Envoyer la demande ». |
| 5 | F2 | creativite | Les 12 pages secondaires répètent le même hero (titre + rangée des quatre objets) : réserver la rangée complète à l'accueil et aux lots, et donner aux pages tarifs, FAQ, zone, contact, certifications un hero propre (un seul objet, ou une liste). |
| 6 | F3 | design | Texte d'appui de 11 px gris sur gris sous le hero et corps très petit sur les pages sable desktop (`gabarits-item/d-02`, `d-04`) : passer à 15-16 px. |
| 7 | F3 | contenu | Lot 01 « Posé par Dyvelec » avec une seule photo, identique à l'objet (`lots-tableau-d-full`) : ajouter une deuxième réalisation ou fusionner. |
| 8 | F3 | technique | `/realisations/` ~2,8 Mo d'images : srcset ou largeur 1200 px en mobile. |
| 9 | F3 | contenu | « À partir de 55 € HTVA » répété deux fois sur l'accueil et le lot tableau (WARN audit) : garder une occurrence. |

## Mesures

LCP mobile 1520 ms (home), 1108 ms (conformité) ; CLS 0,001 ; fps 53 à 60 ; axe sérieux 0 (home, conformité ; les 2
`color-contrast` viennent de la 404 racine du dépôt, pas de celle du gabarit) ; débordement 0 à 360, 390 et 1440 ;
`noHoverChange` vide ; `colorOnly` 3 dont 2 remplissages inversés réels (`h-02`, `h-05`) et 1 bordure seule (`h-01`) ;
audit 0 FAIL, 4 WARN. Non noté : le ressenti des mouvements (montée du lot actif).

## Verdict

**ACCEPTE** : estimation jury environ 8,5 ≥ 8, étalon `proche`, 0 F0, 0 F1. Les F2 1 à 4 sont à traiter en finition.
