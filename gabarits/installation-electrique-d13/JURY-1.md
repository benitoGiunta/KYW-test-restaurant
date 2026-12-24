# installation-electrique-d13 (« Câble à la borne ») : jury, passe 1

Estimation, sans lien avec Awwwards. **Auto-notation** : la session du jury n'a pas d'outil Agent, donc pas de critique
neuf possible. Notation faite à l'aveugle, sur les preuves seules (captures et mesures), sans lire `src/`, `DESIGN.md` ni
de jury précédent. Faite sur 12 pages le 23/12/2026.

Preuves :
- captures de l'agent captures : `.shots-installation-electrique-d13-jury1/{home,gabarits-item,404}/` (QA-jury1.md) ;
- pleines pages du jury, 1440 et 390, de toutes les pages, plus des mesures à 1440, 390 et 360 : dossier de travail
  `/tmp/claude-0/s/467410499116/scratchpad/jury-d13/shots/` (`mesures.json`, planches dans `../cols/`) ;
- test des onglets Domicile / Copropriété / Entreprise (`shots/tab-copro.png`, journal `.logs/jury-d13-tabs.log`) ;
- planche étalon `cols/etalon.jpg`.

**L'idée, telle que le critique la lit :** l'électricien raconte une pose de borne comme un câble qui part du tableau et
finit à la borne : photo de parking en ouverture, puis un câble dessiné qui porte les étapes jusqu'à une borne détourée.
Cette lecture correspond au pitch de la direction.

**Note pondérée stricte du critique : 7,10** (0,4 × 7,0 + 0,3 × 7,2 + 0,2 × 7,2 + 0,1 × 7,0)
**Estimation jury : environ 8,2** (note stricte + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : vraie affiche (condensée en capitales à ~150 px sur photo de parking réelle, voile papier, texte et CTA calés en bas à droite). `home/d-03-scroll` : scène du câble composée (médaillon du tableau, cartes en escalier, borne détourée). Système typographique tenu sur toutes les pages : condensée en capitales et grotesque, fond papier. Points perdus : puces de liste visibles à gauche de chaque carte (`home/d-04-scroll` « Pour qui », `cols/services-1440`, `cols/realisations-1440`, « La manière », `comboA` « Engagements ») ; la seconde moitié de l'accueil et toutes les pages intérieures retombent sur des cartes blanches et des accordéons de gabarit ; grands vides sans fonction (`d-04` bas, `d-05` haut) ; coupure « UNE APPROCHE 100 / % PERSONNALISÉE » (`services-1440`) ; médaillon du tableau illisible à cette taille. |
| Usabilité (30 %) | 7,2 | LCP mobile 1 372 ms (accueil) et 1 796 ms (page borne), CLS 0 à 0,022, pas de loader, 57-58 fps mobile (`report.json`). « Devis borne » en en-tête sur chaque page et barre Appeler / Devis collée en bas sur mobile (`m-0x`). Lien d'évitement en premier, aucun focus invisible, axe 0 sur les pages du gabarit. Les onglets de segment changent le texte et le CTA (« Être rappelé », lien `?lieu=copropriete`). Points perdus : le survol des boutons n'est qu'un remplissage vert, celui des liens de nav, des cartes d'étape et de « Devis pour cette étape » ne change rien (`hover.noHoverChange`) ; le CTA s'appelle « Devis borne » et ouvre un formulaire réglé sur « Borne de recharge » même depuis Conformité, Photovoltaïque ou Tous les travaux ; à 390 × 800, la dernière ligne du H1 de l'accueil passe sous la barre collée (`accueil-390`). |
| Créativité (20 %) | 7,2 | Le câble est propre au sujet et porte le site : scène signature (`d-02`, `d-03`), trait de câble à stations numérotées sous chaque hero intérieur, textes qui le reprennent (« Au bout du câble », « Jusqu'où va le câble », 404 « Pas de borne à cette adresse. »). Rideau noir entre pages (`d-90-a..c`). Points perdus : hors de la scène d'accueil, le câble n'est plus qu'un filet décoratif identique sous un hero lui aussi identique sur les 10 pages intérieures (titre à gauche, photo à droite, `comboA`) ; le câble ne relie pas le hero photo à la scène (deux plans séparés). |
| Contenu (10 %) | 7,0 | Photos de chantiers réelles du client, services rangés par situation (« Une panne électrique ? », « Vente, raccordement ou contrôle négatif »), tarifs de départ en HTVA, délai légal de 18 mois, pièces à fournir, mentions « illustratif » posées là où il faut. Points perdus : fiches de réalisations réduites à un titre et un type (ni commune, ni année, ni contrainte, ni texte) ; parcours RGIE en trois cartes de deux lignes ; « Transparence des tarifs » et « Transparence » côte à côte ; aucun délai de réponse au devis ni mot sur la visite technique. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | `mesures.json` : un H1 par page, titre et description propres à chaque page, `robots.txt` et `sitemap-index.xml` présents dans le gabarit (les WARN de l'audit visent la racine), vraie 404 du gabarit (« Pas de borne à cette adresse. »). |
| Animations/Transitions | 7 | Rideau noir continu entre pages (`d-90`), câble lié au défilement (`d-02` → `d-03`). Survol : boutons remplis, liens de nav, cartes et logo sans réponse (`hover.noHoverChange` ×3 sur chaque page). |
| Accessibilité | 8 | axe 0 sur les pages du gabarit (la violation 4,36:1 vient de la 404 racine du dépôt) ; « Aller au contenu » en premier arrêt ; 0 focus invisible ; `reduced.hiddenText` 0, `reduced.moving` false. |
| WPO | 7,5 | LCP mobile 1,4 à 1,8 s, CLS < 0,05, pas de loader. Réalisations : 2,2 Mo dont 2,1 Mo d'images (audit). |
| Responsive | 7 | Pas de débordement à 360 ni 390 (`scrollWidth` 0, aucun élément de `main` hors écran), barre d'action composée pour le pouce. Puces des cartes visibles en mobile aussi (`m-04`), H1 de l'accueil rogné par la barre à 390 × 800, scène du câble réduite à une liste verticale. |
| Markup/Méta | 7,5 | Audit 0 FAIL ; `og.jpg`, favicon, `noindex` et mention « Maquette KYW » sur chaque page. |

## Lecture étalon (caeli-energie, `wheel-3.png`)

Planche : `cols/etalon.jpg` (à gauche `d-01-hero` puis `d-03-scroll`, à droite la capture étalon).
Le hero de d13 tient la comparaison en affiche : photo réelle, titre condensé massif, hiérarchie nette. La scène du câble
a ce que l'étalon demande, un élément net (câble, borne détourée) qui accompagne le défilement. Elle reste en dessous
sur deux points : le câble ne passe pas sur la photo plein écran (ce sont deux plans séparés, papier puis photo), et le
soin du détail retombe dès la section suivante, alors que caeli tient la même finition d'un cadre à l'autre.
**Verdict : `proche`.**

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (bouton noir en en-tête,
  barre collée en mobile, CTA dans chaque hero). Formulaire qualifiant complet : lieu, raccordement, type de travaux et
  de bâtiment, année, commune, PV de contrôle et photos du tableau en pièce jointe, échéance, rappel. Il manque le
  délai de réponse annoncé et ce que coûte la visite technique (gratuite ou facturée). Le libellé « Devis borne » et la
  valeur par défaut « Borne de recharge » ne suivent pas la page d'où l'on vient.
- **V3 (appel)** : numéro dans l'en-tête bureau, bouton « Appeler » collé en mobile, horaires 7 h-18 h. Il manque
  la zone de dépannage, les frais de déplacement en clair et les consignes de sécurité en attendant l'électricien.
- **Contenus obligatoires** : services par situation (présent) ; parcours RGIE (présent mais mince : pas de lecture du
  PV, ni schémas, ni visite de l'organisme, ni partage des rôles électricien/organisme) ; réalisations (photos réelles,
  filtre par type, mais pas de fiche projet) ; zone (13 communes, sans rayon en km ni délai) ; certifications (« à
  confirmer », marquées « illustratif » : honnête).
- **Données d'exemple marquées** : oui, là où elles s'affichent (schéma du délestage, schéma du câble, certifications,
  mention de pied de page). Rien d'inventé sans marque n'a été vu.

## Corrections, les plus rentables d'abord

1. **F1 · design** : puces de liste (`•`) visibles à gauche de chaque carte, sur l'accueil (« Pour qui »), Tous les
   travaux (15 cartes, « La manière »), Réalisations (12 vignettes), Garanties (« Engagements »), bureau et mobile.
   Mettre `list-style: none` (et la marge de liste à 0) sur toutes les listes de cartes. Le pied de page peut garder
   ses puces s'il les veut, mais c'est le même défaut à trancher.
2. **F2 · usabilité** : CTA et formulaire selon la page. Depuis Conformité, Photovoltaïque, Tous les travaux, Zone ou
   FAQ, le bouton dit « Devis borne » et ouvre le formulaire sur « Borne de recharge ». Passer le type en paramètre
   (`/devis/?type=conformite`, comme `?lieu=` existe déjà) et adapter le libellé (« Demander un devis ») hors pages
   bornes.
3. **F2 · design / creativite** : la seconde moitié de l'accueil (accordéon du délestage, « Pour qui », questions,
   garanties, devis) et les pages intérieures sont des cartes blanches génériques. Faire passer le câble dans au moins
   une autre section (il peut relier « Pour qui » au devis, ou porter le parcours RGIE), et resserrer les vides de
   `d-04` bas et `d-05` haut (plus de 200 px de papier vide).
4. **F2 · creativite** : hero intérieur identique sur 10 pages (titre à gauche, photo à droite, filet à stations).
   Varier au moins Réalisations (mur de photos d'ouverture) et Zone (carte ou tracé de la E411 à la place d'une photo
   du château d'Annevoie).
5. **F2 · contenu** : parcours RGIE (`conformite/`) en vraies étapes, du PV négatif à la visite favorable : lecture du
   PV, devis, travaux, schémas unifilaires, visite de l'organisme agréé, avec ce que fait Dyvelec et ce que fait
   l'organisme. Les deux cartes « Diagnostics complets » et « Travaux de conformité » tiennent chacune en une ligne.
6. **F2 · contenu** : fiches de réalisations. Ajouter sous chaque vignette la commune, l'année, la puissance ou le
   nombre de points et une phrase de contrainte, marquées « illustratif » si non prouvées (le château d'Annevoie et le
   parking Easee le permettent déjà).
7. **F2 · contenu** : devis et urgence. Annoncer le délai de réponse, dire si la visite technique est gratuite, donner
   la zone de dépannage, les frais de déplacement et deux ou trois consignes de sécurité en attendant (« coupez le
   disjoncteur général… »).
8. **F2 · usabilite / design** : survols. Les liens de nav, les cartes d'étape, « Devis pour cette étape » et le logo
   ne changent pas au survol ; les boutons ne font qu'un aplat vert. Donner un geste propre au site (par exemple un
   trait de câble qui se tire sous le lien) et le reprendre partout.
9. **F3 · responsive** : à 390 × 800, la dernière ligne du H1 de l'accueil passe sous la barre collée. Réduire un peu
   la photo du hero mobile, ou le corps du titre.
10. **F3 · contenu** : « Transparence des tarifs » et « Transparence » côte à côte (« La manière », « Engagements »),
    les fusionner. Coupure « 100 / % » : mettre une espace insécable (`100&nbsp;%`).
11. **F3 · design** : champs fichier et date natifs (« Choose Files », « mm/dd/yyyy » dans le navigateur de capture
    en anglais). Habiller l'input fichier (bouton « Joindre une photo » en français) pour qu'il ne dépende pas de la
    langue du navigateur.
12. **F3 · contenu** : Zone. Liste numérotée de 1 à 13 sans logique (Bruxelles en 13e, Boninne absente), sans rayon :
    classer par distance, ajouter le rayon en km et le délai par zone si le client le donne.
13. **F3 · WPO** : Réalisations, 2,1 Mo d'images ; servir des `srcset` plus légers pour les vignettes.

## Mesures

- Mobile : LCP 1 372 ms (accueil), 1 796 ms (page borne) ; CLS 0 ; pas de loader ; 58 et 57 fps.
- axe : 0 violation sérieuse sur les pages du gabarit (la seule relevée vient de la 404 racine du dépôt, pas du gabarit).
- Débordement : 0 à 1440, 390 et 360 sur les 12 pages, aucun élément de `main` au-delà de l'écran, aucun titre rogné.
- `hover.noHoverChange` : 3 cibles par page (onglet « Domicile » déjà actif, carte d'étape, logo ; sur la page borne :
  logo, « Particuliers » actif, numéro) ; `colorOnly` : 3 boutons dont le remplissage change entièrement (vrai
  traitement, mais pas de mouvement).
- Clavier : « Aller au contenu » en premier, 12 arrêts, 0 focus invisible. Mouvement réduit : 0 texte caché, rien ne bouge.
- Audit : 0 FAIL, 4 WARN (phrase « Accès par badge RFID… » répétée sur 2 pages ; `robots.txt` et sitemap cherchés à la
  racine, présents dans le gabarit).

Non noté : ce que les images fixes ne montrent pas (la sensation du câble qui se déroule).

## Verdict

Estimation jury 8,2 ≥ seuil 8, étalon `proche`, 0 F0, mais **1 F1** (puces visibles sur toutes les grilles de cartes).

**Verdict : `A_REVISER`.** La correction 1 suffit à lever le blocage ; les corrections 2 à 4 sont celles qui feraient le plus
monter la note.
