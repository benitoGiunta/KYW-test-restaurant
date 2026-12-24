# Jury 2 : gabarits/avocats-d02 (direction d02), passe 2

Estimation, sans lien avec Awwwards. **Auto-notation sur preuves** : l'outil Agent n'est pas disponible dans cette
session, donc pas de sous-agent critique neuf. Le juge n'a pas construit le site, n'a lu ni son code ni les jurys et
révisions précédents, et a regardé toutes les captures avant de lire le pitch et l'étalon de la direction. 6 types de
page (accueil, matières, matière circulation, avocat Bayet, rendez-vous, contact ; la 404 captée est celle de la
racine `dist/404.html`, pas celle du gabarit — `dist/gabarits/avocats-d02/404.html` existe, titrée au nom du cabinet,
avec liens Rendez-vous — et n'est pas notée), le 23/12/2026.

Preuves : `.shots-avocats-d02-jury2/` (home, gabarits-item = /matieres/, 404 : agent captures ; ajoutés par le jury,
une page à la fois, sur le port 4503 : `rendez-vous/`, `avocats-bayet/`, `matieres-circulation/`, `contact/`), audit
`.logs/avocats-d02-jury2-audit.log`, planche étalon `gabarits/avocats-d02/jury2-etalon.png`.

**L'idée, telle que le critique la lit :** la phrase du visiteur, écrite à la première personne en capitales
condensées vertes sur fond ocre, s'écarte au défilement pour laisser passer le portrait sépia de l'avocat qui lui
répond ; chaque page a sa phrase et son répondant.
(Pitch d02 : « la situation du visiteur écrite à la première personne, en capitales condensées plein écran, s'écarte
pour laisser passer le portrait de l'avocate qui répond. » La lecture correspond.)

**Note pondérée stricte : 7,0** (0,4 × 6,8 + 0,3 × 7,0 + 0,2 × 7,0 + 0,1 × 7,5 = 6,97)
**Estimation jury : environ 8,1** (stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 6,8 | + Système tenu sur toutes les pages : condensée capitales vert sapin sur ocre, mot-clé cerclé en pilule (home d-01 « ACCIDENT », rendez-vous d-01, contact d-01), portraits en arche sépia, corps serif ; survols francs par remplissage (home h-01, h-04, h-05). − Photos de portrait basse définition et sépia uniforme (contact m-02 : secrétariat flou ; home d-01) ; la titraille n'occupe que la moitié centrale du cadre (étalon) ; grille équipe déséquilibrée, une colonne de 13 lignes à côté de 3 (home d-06, m-04) et vide sous la rangée (d-06) ; liste des situations en murs de capitales identiques (home d-03 à d-05) ; liens de matière en corps ~10 px sur trois colonnes (matieres-circulation d-04). |
| Usabilité (30 %) | 7,0 | + Navigation 4 entrées + bouton Rendez-vous fixe sur chaque page, lien d'évitement (home k-01), focus visible, 0 piège, 0 violation axe sérieuse sur 6 pages ; formulaire en 3 étapes avec matière, avocat, partie adverse, urgence, date d'audience (rendez-vous m-03). − Le bouton fixe mobile masque du contenu (home m-02, m-05 ; contact m-02 : l'adresse est coupée sous le bouton) ; champ date au format mm/dd/yyyy (rendez-vous m-03) ; en-tête qui disparaît sur contact d-02 alors qu'il reste sur home d-02. |
| Créativité (20 %) | 7,0 | + Idée propre au métier : le visiteur parle, l'avocat répond (« Me Bayet vous répond », home r-01, avocats-bayet d-02) ; la phrase est personnalisée par page et par avocat. − Le même tour, au même cadrage, ouvre toutes les pages (7/7) ; l'écartement laisse des orphelins (« JE » seul à gauche : rendez-vous d-02, contact d-02/d-03) ; l'accueil reprend mot pour mot la phrase de la matière circulation (home d-01 / matieres-circulation d-01). |
| Contenu (10 %) | 7,5 | + Matières avec situations concrètes, FAQ en accordéon, publications, honoraires chiffrés (125 € HTVA, majoration 50 %, TVA 21 %, protection juridique : home d-07), avertissement de confidentialité avant conflit d'intérêts, étapes marquées « exemple ». − 7 phrases répétées deux fois (audit WARN 1 à 7) ; fiche Bayet « Collaborateur » au masculin alors que le hero dit « collaboratrice » (avocats-bayet m-02 / d-01) ; aucun délai de réponse annoncé sur la page rendez-vous. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7 | audit 0 FAIL ; WARN : pas de robots.txt ni de sitemap (voulu : noindex) |
| Animations/Transitions | 7 | scroll scrubbé du hero (d-01 → d-02 → r-01), survols par remplissage, transition de page (d-90) ; repos animé sur l'accueil (idle motion oui) ; FPS 58 à 61 mobile |
| Accessibilité | 7,5 | 0 violation sérieuse sur les pages du site (seule la 404 commune : contraste 4,36:1 du pied KYW) ; lien d'évitement ; focus visible ; mouvement réduit sans texte caché (r-01) |
| WPO | 8 | LCP mobile 1,0 à 1,3 s (throttlé), CLS 0 partout, page la plus lourde ~274 Ko |
| Responsive | 7 | pas de débordement ; hero mobile propre (m-01) ; bouton fixe qui recouvre le contenu (m-02, m-05, contact m-02) |
| Markup/Méta-données | 7 | noindex, mention maquette et signature KYW sur les 21 pages (vérifié dans dist) |

## Lecture étalon (leandra-isler.ch, planche `jury2-etalon.png`)

Verdict : **proche**. La composition reprend le principe : mots géants espacés, un seul sujet photographique qui passe
entre les colonnes de texte, fond uni chaud, sans cadre d'interface (r-01 face à desktop-frame-2). L'écart : chez
l'étalon, la titraille va de bord à bord et le sujet (la plante détourée) chevauche les lettres en pleine définition ;
ici la titraille tient dans la moitié centrale du cadre, et le portrait est une photo de bureau basse définition dans
une arche, posé sous le texte puis entre les colonnes, sans jamais le chevaucher. Le soin typographique (approche des
capitales, pilule du mot-clé) tient la comparaison ; l'échelle et la photo non.

## Lecture métier

- **Parcours principal V1 (rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis chacune des 21 pages (bouton
  « Rendez-vous » fixe en haut à droite, barre fixe en bas sur mobile ; lien vers /rendez-vous/ présent dans les 21
  HTML de dist). Boutons « Prendre rendez-vous avec Me … » dans chaque matière et fiche avocat. OK.
- **Contenus obligatoires** : matières avec situations, avocats référents et FAQ (OK) ; fiches avocats (statut,
  barreau, formations, matières, publications ; monogrammes pour les 2 avocates sans photo, conforme à « portrait réel
  ou rien ») ; honoraires (taux, TVA, provision, indemnité de procédure, protection juridique, aide juridique) ; premier
  rendez-vous (déroulé 3 étapes, durée, coût, documents à apporter, cabinet ou visioconférence) ; contact (téléphone,
  courriel, fax, adresse, itinéraire, horaires). Manque : le délai de réponse annoncé.
- **Données d'exemple** : étapes, durée, coût, liste « à apporter » marquées d'une pastille « exemple » là où elles
  s'affichent (rendez-vous m-02, home d-02). Taux 125 €, majoration 50 % et fax vérifiés dans les données client.

## Corrections, les plus rentables d'abord

1. **F2 · usabilite** — Mobile : la barre fixe « Rendez-vous » recouvre le contenu (contact m-02 : adresse coupée ;
   home m-02, m-05). Réserver sa hauteur en bas de page (padding-bottom du main) ou la masquer quand le pied de page
   ou un autre bouton Rendez-vous est visible.
2. **F2 · design** — Grille équipe (home d-06, m-04 ; avocats-bayet m-04) : la description longue de G. de Fauconval
   fait 13 lignes contre 3 pour les autres. Limiter à 2 matières par carte (le détail est sur la fiche), aligner les
   cartes et supprimer le vide sous la rangée.
3. **F2 · creativite** — Écartement du hero : sur les phrases courtes il laisse un mot orphelin (« JE » seul :
   rendez-vous d-02, contact d-02/d-03). Équilibrer les deux colonnes (au moins deux mots de chaque côté) ou ne pas
   écarter les phrases de moins de 4 mots ; donner à l'accueil une phrase propre plutôt que celle de la matière
   circulation.
4. **F2 · design** — Échelle de la titraille : la phrase n'occupe que la moitié centrale à 1440 (home d-01). La
   porter de bord à bord (environ 9 à 10 vw) pour tenir la comparaison avec l'étalon.
5. **F2 · contenu** — Supprimer les 7 phrases répétées (audit WARN 1 à 7 : titres repris dans le corps, question
   d'accordéon répétée dans sa réponse).
6. **F3 · design** — Photos : le secrétariat (contact m-02) et les portraits sont flous à la taille affichée. Afficher
   plus petit ou utiliser la meilleure source disponible ; le virage sépia uniforme peut rester.
7. **F3 · design** — Liste « à lire sur le site du cabinet » (matieres-circulation d-04) : corps ~10 px sur trois
   colonnes. Passer au corps courant sur une ou deux colonnes.
8. **F3 · contenu** — Fiche Bayet : « Collaborateur au sein du cabinet » (texte client) contredit « collaboratrice »
   du hero ; accorder au féminin. Ajouter un délai de réponse indicatif (marqué « exemple ») sur la page rendez-vous.
9. **F3 · usabilite** — Contact d-02 : l'en-tête (logo, navigation) disparaît pendant le hero alors qu'il reste sur
   l'accueil ; harmoniser.
Aucun F0, aucun F1.

## Mesures

LCP mobile 1084 ms (accueil), 1008 (matières), 1180 (avocat), 1324 (matière), 1080 (rendez-vous), 1096 (contact) ;
CLS 0 partout ; FPS défilement mobile 58 à 61 ; violations axe sérieuses 0 sur les 6 pages du site (404 commune : 1,
contraste du pied KYW) ; débordement horizontal 0 ; `noHoverChange` 1 (portrait de G. de Fauconval sur la matière
circulation, cible secondaire) ; `colorOnly` signalés mais vérifiés : remplissages complets (h-01, h-04, h-05) ; idle
motion oui sur l'accueil ; audit 0 FAIL, 9 WARN. Non noté : le ressenti du mouvement.

## Verdict

**ACCEPTE** : estimation jury environ 8,1 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les F2 ci-dessus sont à reprendre si
une passe de finition est prévue ; ils ne bloquent pas. Réserve : auto-notation (pas de sous-agent disponible), donc
note non indépendante au sens de la skill.
