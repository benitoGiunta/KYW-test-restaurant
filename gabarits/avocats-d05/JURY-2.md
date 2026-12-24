# Jury 2 : gabarits/avocats-d05 (« Douze juridictions »)

Estimation, sans affiliation avec Awwwards. **Auto-notation** : la session du jury n'a pas d'outil Agent (ni dans les
outils différés), donc pas de critique neuf possible. Notation faite à l'aveugle autant que possible : captures et mesures
d'abord, ni code source, ni DESIGN.md, ni jurys précédents avant d'avoir fixé les notes. 8 types de page, 23/12/2026.

Preuves : `/home/user/KYW-test-restaurant/.shots-avocats-d05-jury2/` (home, gabarits-item = /matieres/, 404 par la QA ;
avocats, rendez-vous, honoraires, acces, matieres-famille recapturés par ce jury, page par page, serveur 4509) ;
audit `.shots-avocats-d05-jury2/audit.txt` ; panneau de juridiction capturé par clic (`scratchpad/panneau-d.png`,
`panneau-m.png` : tampon Huy cliqué, `dialog[open]` = 1, Échap le ferme, desktop et 390 px).

**L'idée, telle que lue :** un cabinet namurois qui montre où il plaide par une carte à plat de la Wallonie et de
Bruxelles couverte de tampons (distance depuis le cabinet, cour d'appel), le tampon devenant le sceau de chaque page.

**Note pondérée stricte : 7,21** (0,4 × 7,2 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 6,8)
**Estimation jury : environ 8,3** (stricte + 1,1, `calibration.md`)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,2 | `home/d-01-hero` : titre serif 3 lignes, carte sable, 12 tampons rouges nets (anneau, ville en arc, km, cour), index des 12 juridictions à droite ; palette crème/sable/vermillon tenue partout ; le tampon devient le sceau de chaque page (« Barreau Namur 5 avocats », « Inscrit 2013 », « Honoraires 125 € HTVA/h », « Matière 7 sur 9 », « Ici 5001 »). Retenu : `home/d-01` grand vide entre le titre et la colonne droite ; `home/d-04` moitié basse vide sous « Le cabinet » ; heros intérieurs tous identiques (titre à gauche, tampon à droite, deux colonnes de petit texte : `avocats/d-01`, `acces/d-01`, `honoraires/d-01`) ; libellés `acces/d-01` (PARKING, TRANSPORTS…) en capitales ~10 px ; `matieres-famille/d-02` « Au cabinet » en puce de liste par défaut ; `avocats/d-04` jalons sans année décalés. |
| Usabilité (30 %) | 7,5 | « Rendez-vous » rouge dans l'en-tête de chaque page desktop, barre fixe « Rendez-vous / Appeler » sur tous les `m-*` ; tampon cliqué → panneau sur la même page (`panneau-d.png` : distance, ressort, rang « 4e plus proche sur douze », juridictions de la même cour, CTA rendez-vous et téléphone), Échap ferme ; filtres Tous/Particuliers/Entreprises ; formulaire qualifiant (`rendez-vous/d-02` : juridiction, particulier/entreprise, matière, urgence, date d'audience, partie adverse, protection juridique) ; focus visible partout (`k-*`, 0 focus invisible), lien d'évitement. Retenu : `home/m-01` tampons de carte réduits à un numéro ; liste des 12 juridictions sur deux écrans mobiles (`m-01`→`m-02`) ; `panneau-m.png` CTA rendez-vous sous la ligne de flottaison ; bouton « Tous » sans retour au survol (`hover.noHoverChange`). |
| Créativité (20 %) | 7,0 | La carte tamponnée est une idée propre au métier et sert d'interface (`h-02` : le tampon s'encre en rouge plein au survol ; panneau à l'ouverture). Système de sceaux décliné sur toutes les pages. Au-delà du hero, structure de cabinet classique : listes de matières (`home/d-05`), fiches avocats en colonne, bandes honoraires. |
| Contenu (10 %) | 6,8 | Données réelles et riches : 9 matières avec situations à la première personne et FAQ (`matieres-famille/d-02`), fiches avocats avec statut, année, parcours, matières ; honoraires précis (125 € HTVA/h, barème proportionnel en 5 tranches, TVA 21 %, frais, débours, protection juridique) ; étapes du premier contact et pièces à apporter marquées « EXEMPLE » ; mentions BCE 0463.855.780. Retenu : chapeau `matieres-famille/m-02` tronqué (« …le Tribunal de la Famille qui est compétent pour. ») ; `acces/d-01` parking, transports et PMR tous « à confirmer par le cabinet » ; mentions « Assurance RC : à compléter » ; audit : « Ressort : Cour d'appel de Liège » 7 fois, phrases de bios dupliquées (`/avocats/` : « Bail, voisinage et dégâts de gibier » 4×, « Titulaire d'un master en droit de l'UCL » 2×) ; ni coût ni durée du premier rendez-vous. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7,0 | Titres de page propres (« Honoraires \| HEGER Association d'avocats »), `noindex` voulu sur 16/16 pages ; audit : ni `robots.txt` ni sitemap. |
| Animations/Transitions | 6,5 | Survols réels (tampon qui s'encre, boutons pleins qui foncent ou s'inversent : `h-02`, `h-05`, `h-06`), transitions de vue Astro (`d-90`), curseur suiveur ; 3 cibles en couleur seule (`hover.colorOnly`), aucun mouvement au repos. |
| Accessibilité | 8,0 | axe 0 violation sur les 7 pages du site ; focus visible, pas de piège ; mouvement réduit sans mouvement persistant. 404 : contraste 4,36:1 (`.kyw-footer__note`). |
| WPO | 8,5 | LCP mobile throttled 1,28 s (accueil), 1,06 s (matières) ; CLS 0 partout ; page la plus lourde ~240 Ko ; FPS mobile 53-60. |
| Responsive | 8,0 | 0 débordement, 0 cible tactile trop petite sur les pages du site ; carte et liste numérotée réagencées à 390 px. |
| Balisage/Métadonnées | 7,0 | 0 erreur console, 0 requête en échec ; pas de sitemap ni robots. |

## Lecture étalon (streathersdaynessmith, `desktop-frame-6`)

Planche à deux : `scratchpad/etalon.png` (`home/d-01-hero`, `home/d-02-scroll` / étalon frame-6) et zoom
`scratchpad/tampons.png`. À égaler : « des tampons ronds qui portent une information réelle et servent d'interface, nets
et sobres, sur une surface calme ».

- Tampons : tenus. Anneau double, ville en arc, km au centre, cour d'appel en bas ; lisibles au zoom 1:1, sans
  chevauchement entre villes voisines (Bruxelles/Wavre/Nivelles, Namur/Huy) ; ils portent une donnée réelle et ouvrent un
  panneau (preuve `panneau-d.png`), ce que les tampons de l'étalon (codes postaux NW3, N1, N6, N8) ne font pas.
- Surface : calme et cohérente (sable, crème), la carte reste un fond.
- Écart : l'étalon pose ses tampons dans une grille régulière et aérée, à fort contraste avec un fond uni ; ici la page
  autour du hero (heros intérieurs, listes) redescend à un niveau de gabarit de cabinet classique, et le vide de
  `home/d-01` entre titre et colonne droite paraît non composé.

Réponse : **`proche`**.

## Lecture métier

- **Parcours principal (V1 rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis chaque page. Grep du HTML
  construit : lien vers `/rendez-vous/` et `tel:` sur 16/16 pages ; bouton rouge d'en-tête (desktop), barre fixe
  « Rendez-vous / Appeler » (mobile), CTA dans chaque panneau de juridiction et chaque fiche matière.
- **V2 exposer sa situation** : formulaire qualifiant complet (particulier/entreprise, matière, urgence, date d'audience,
  partie adverse pour le conflit d'intérêts, protection juridique), avertissement de confidentialité.
- **Contenus obligatoires** : matières (9, situations et FAQ), avocats (fiches réelles, monogramme quand pas de
  portrait : « portrait réel ou rien » respecté), honoraires, premier rendez-vous (3 étapes, pièces à apporter), contact
  et accès, mentions (barreau, BCE, TVA, AVOCATS.BE) : présents. Manquent des sous-éléments demandés par la fiche :
  coût et durée du premier rendez-vous, cabinet ou visioconférence ; provision, indemnité de procédure, aide juridique,
  contestation devant l'Ordre (honoraires) ; parking/transports/PMR réels (accès).
- **Données d'exemple marquées** : oui là où elles s'affichent (« EXEMPLE » sur étapes et pièces à apporter, « distances
  indicatives (position du cabinet à vérifier) » sous la carte, « à confirmer » sur l'accès, « formulaire de
  démonstration sans serveur »), mention « Maquette KYW, certaines données sont illustratives » et `noindex` sur 16/16
  pages, pied KYW (`kyw-signature`) sur 16/16.

## Corrections, les plus rentables d'abord

1. **F2 · contenu** — `matieres-famille/m-02` et `d-01` : chapeau tronqué « …qui est compétent pour. ». Finir la phrase
   (ou couper à « …devant le Tribunal de la Famille. ») et relire les 9 chapeaux de matière pour la même coupure.
2. **F2 · contenu** — `honoraires` et `rendez-vous` : ajouter, marqués « à préciser par le cabinet » si non publiés,
   coût et durée du premier rendez-vous, au cabinet ou en visio, provision, indemnité de procédure, aide juridique
   acceptée ou non, contestation (Ordre des avocats).
3. **F2 · design** — heros intérieurs (`avocats/d-01`, `honoraires/d-01`, `acces/d-01`, `rendez-vous/d-01`) : tous le
   même schéma petit titre + tampon + deux colonnes de texte 13-14 px. Donner à chaque page une donnée d'affichage
   (ex. « 125 € » en grand sur Honoraires, la mini-carte en pleine largeur sur Accès, le nombre d'avocats sur Avocats) et
   monter le texte courant desktop à 16-17 px.
4. **F2 · design** — `home/d-01` : vide entre le titre et la colonne droite ; remonter le chapeau et l'index des
   juridictions au niveau du titre, ou étendre la carte sous le titre. `home/d-04` : moitié basse vide sous « Le cabinet ».
5. **F2 · contenu** — `acces/d-01` : parking, transports, PMR tous « à confirmer » ; les renseigner depuis la route de
   Louvain-la-Neuve (arrêt TEC, parking, accès de plain-pied) ou les marquer « exemple » avec une valeur plausible.
6. **F3 · usabilite** — `home/m-01` : les tampons de carte mobile n'ont qu'un numéro ; afficher le km dans le tampon
   ou fusionner carte et liste ; `panneau-m.png` : faire remonter le CTA rendez-vous au-dessus de la liste « Même cour
   d'appel ».
7. **F3 · contenu** — audit : « Ressort : Cour d'appel de Liège » 7× sur l'accueil (panneaux) ; bios dupliquées sur
   `/avocats/` (« Titulaire d'un master… », « Prestation de serment… » sans année, décalées : `avocats/d-04`).
8. **F3 · design** — `matieres-famille/d-02` « Au cabinet » : puce de liste par défaut ; `acces/d-01` libellés en
   capitales ~10 px.
9. **F3 · creativite** — bouton de filtre « Tous » sans retour au survol (`hover.noHoverChange`) ; trois liens en
   couleur seule (`hover.colorOnly`).
10. **F3 · technique** — `robots.txt` et sitemap absents ; 404 (servie par la racine du dépôt) : contraste 4,36:1 et
    texte « maquettes de sites de restaurants namurois » hors métier ; mentions « Assurance RC : à compléter ».

## Verdict : **ACCEPTE**

Estimation jury environ 8,3 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1 (le bloc « Portrait à fournir » est remplacé par
un monogramme, conforme à « portrait réel ou rien »). Les F2 1, 2 et 5 sont à reprendre en passe de finition si une
révision a lieu ; aucun ne bloque.
