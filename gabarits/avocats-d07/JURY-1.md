# JURY-1 : gabarits/avocats-d07 (« Roue des situations »), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : la session n'a pas d'outil Agent, donc pas de critique
indépendant. La note vient uniquement des captures et des mesures, lues avant toute note d'intention, et aucun code
source n'a été ouvert. Base : 11 pages, le 23/12/2026 (3 pages capturées par l'agent captures, 8 pages capturées en
cible par le jury, plus 5 vues de la roue).

Preuves :
- `.shots-avocats-d07-jury1/{home,gabarits-item,404}/` (shoot.mjs, captures plus récentes que `dist/`) ;
- `.shots-avocats-d07-jury1/cible/` : `d-|m-<page>-haut.png` et `-full.png` pour avocats, contact, honoraires,
  rendez-vous, situations/separation, matieres/famille, mentions et 404.html ; `roue-suivante-1..3.png`,
  `roue-molette.png`, `roue-clavier.png` ;
- mesures : `.logs/jury-d07-pages.log` (scrollWidth, h1, title) et QA-jury1.md (audit : 0 FAIL, 11 WARN).

**L'idée, telle que je la lis :** une roue de 23 phrases à la première personne (« J'ai commis une infraction de
roulage… »). On la fait tourner, et une carte affiche pour chaque phrase la matière, une question de la FAQ du cabinet
avec sa réponse, l'avocat qui la traite et le bouton de rendez-vous. La couleur du fond change avec la matière (jaune,
bleu, vert). La lecture correspond au pitch de la direction.

**Note pondérée stricte : 6,6** (0,4 × 6,5 + 0,3 × 6,8 + 0,2 × 6,5 + 0,1 × 6,5)
**Estimation jury : environ 7,7** (note stricte + 1,1)
**Bande d'après l'estimation :** fourchette Site of the Day (7,2 et plus), sous le seuil de 8 du run.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | Le système est cohérent : serif à empattements épais pour les titres, grotesque pour le texte, cartes cerclées de noir, une couleur par matière (`d-91-after-nav`, `cible/d-matieres_famille-full`, `roue-suivante-3`). En revanche, le hero laisse des vides (`d-01-hero` : y 240 à 400 à gauche, tout le bas sous la carte à droite), les étiquettes voisines de la roue sont coupées au bord gauche, et la grille de Contact est décalée sans gouttière (`cible/d-contact-full`, `m-contact-full`). « Qui vous répond » est un mur de 6 colonnes étroites avec une carte orpheline (`d-04`, `d-05`). Honoraires, Contact et Famille ne sont que des listes à filets. |
| Usabilité (30 %) | 6,8 | Rendez-vous est dans l'en-tête de chaque page bureau, et le mobile a une barre collante Appeler / Rendez-vous (`m-01`). LCP mobile 1,4 s, CLS 0, aucun débordement sur les 8 pages en 1440 et 390 (scrollWidth). En contre : la molette est capturée par la roue (`roue-molette` : 4 crans font passer de 4/23 à 8/23 avec scrollY 0), la navigation mobile est coupée (« Honoraires et », Contact hors écran, `m-01`) et la grille de Contact est cassée. |
| Créativité (20 %) | 6,5 | L'idée est propre au sujet (le visiteur dit sa situation avec ses mots, et la réponse et l'avocat suivent). Mais la roue se réduit à un arc fin et deux étiquettes pâles inclinées (`d-01`, `roue-suivante-1`). La vue en mouvement réduit (`r-01`, liste de 7 phrases) est plus riche que la roue elle-même. La transition de page est un aplat jaune uni (`d-90-transition-b`). |
| Contenu (10 %) | 6,5 | Le contenu est réel et précis : 23 situations, FAQ citée avec « Extrait de la FAQ du cabinet », taux et frais chiffrés, biographies, marques « exemple » et « Information générale ». Mais des valeurs brutes s'affichent (« collaborateur » pour quatre avocates, « fauconval · circulation », « Méthode : mixte »), les biographies sont collées sans retour à la ligne, et le conseil « pro justitia » apparaît sur une page de divorce. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page et des titres uniques (journal jury-d07-pages). Audit : 0 FAIL. Robots et sitemap absents : WARN acceptés pour une maquette noindex. |
| Animations/Transitions | 6 | Le volet jaune entre les pages est un aplat sans contenu (`d-90-b`). Les boutons s'inversent au survol (`h-01`, `h-04`, `h-05`), mais le logo et le lien de navigation actif ne réagissent pas (`hover.noHoverChange` h-06, h-07), et le lien de matière ne fait qu'épaissir son soulignement (`h-03`). Pas de mouvement au repos sur les pages internes. |
| Accessibilité | 7,5 | Axe : 0 violation sur l'accueil et Matières. Le premier arrêt clavier est « Aller au contenu » (`keyboard.stops[0]`) : la remarque « pas de lien d'évitement » de QA-jury1 est un faux positif. Focus visible partout. La violation de contraste relevée sur la 404 vient de la 404 racine du dépôt, pas du gabarit. |
| WPO | 9 | LCP mobile 1404 ms (accueil) et 1328 ms (Matières), CLS 0, pas de préchargeur, page la plus lourde environ 168 Ko, 55 à 60 i/s. |
| Responsive | 7 | Aucun débordement (390 et 1440 sur 8 pages), barre d'action collante en mobile, roue transformée en carrousel horizontal (`m-01`). En contre : navigation mobile coupée et cartes de Contact collées au bord gauche en 390. |
| Balisage/Métadonnées | 7,5 | Audit : 0 FAIL. Les 9 phrases répétées (WARN) sont les blocs horaires et assistante, répétés par conception. |

## Lecture étalon

Comparaison entre `home/d-01-hero.png` et `cible/roue-suivante-3.png` d'un côté, `data/portfolio-avocats/captures/d/desktop-haut.png`
(d.law, 7,7) de l'autre.

Les deux points que l'étalon demande d'égaler sont tenus : l'outil est en ouverture et se manipule tout de suite
(Précédente / Suivante, compteur 1/23, fond qui change de couleur), et le bouton de rendez-vous est visible sans
défiler, à deux endroits. Le texte est plus lisible que chez d (la carte FAQ est noire sur blanc, d est rose pâle sur
rouge). La couleur est franche dans les deux cas.

Là où d reste au-dessus :
- la composition : d remplit son demi-écran d'une pile de cartes. Ici, la moitié gauche est faite de vides et d'un
  arc de 1 px, et les étiquettes voisines sont coupées au bord gauche (« ai été victime d'un », « Aon assureur RC »,
  « roits. ») ;
- le soin du détail : les flèches de d sont intégrées à la pile, alors que les boutons de la roue sont posés en bas
  de section.

**Verdict étalon : `proche`.**

## Lecture métier

- **Parcours principal (V1 rendez-vous, V2 exposer sa situation).** On le trouve en moins de 3 s et à 1 clic depuis
  chaque page : bouton noir « Prendre rendez-vous » dans l'en-tête en bureau sur les 11 pages capturées, barre
  collante Appeler / Rendez-vous en 390, et bouton dans la carte de chaque situation. Le formulaire « Exposer votre
  situation » couvre les preuves V2 : particulier ou entreprise, matière, urgence, date d'audience, partie adverse
  (conflit d'intérêts), protection juridique, situation, disponibilités. Il est annoncé comme démonstration qui
  prépare un e-mail. Le téléphone et les horaires sont sur chaque page (V3).
- **Contenus obligatoires.**
  - Matières : présentes, avec situations, FAQ et référent (`d-matieres_famille-full`).
  - Avocats : statut, année d'inscription, matières et publications (`d-avocats-full`).
  - Honoraires : taux, frais, débours, TVA 21 %, barème proportionnel, protection juridique et aide juridique.
  - Contact : téléphone, courriel, fax, adresse, lien vers une carte, horaires.
  - Mentions : barreau, BCE/TVA, AVOCATS.BE, vie privée.
  - Premier rendez-vous : partiel. Il y a les 3 étapes et la liste « À apporter », toutes deux marquées comme
    exemples. Durée, coût et visio ne sont pas affichés, ce qui est correct puisque `premier_rdv` est null, mais le
    site ne dit pas qu'il ne les indique pas.
- **Marquage des données d'exemple.** Il est en place là où elles s'affichent : « exemple de déroulé », « exemple »,
  « Information générale », « Extrait de la FAQ du cabinet ». Aucune donnée inventée non marquée n'a été relevée.
  Parking, PMR, indemnité de procédure et provision sont null dans `donnees.json` et ne sont pas affichés.

## Corrections, les plus rentables d'abord

1. **F1 · design/technique** : Contact (`cible/d-contact-full.png`, `cible/m-contact-full.png`). Les trois cartes
   « Nous joindre / Adresse / Heures » commencent à x = 0, sans gouttière à gauche, avec un vide d'environ 190 px à
   droite en 1440 ; en 390, les cartes sont collées au bord gauche. Il faut réaligner cette grille sur la colonne de
   contenu des autres sections (x = 96 en 1440, 16 px en 390).
2. **F2 · design/creativite** : hero de la roue (`home/d-01-hero.png`, `cible/roue-suivante-1.png`, `roue-molette.png`).
   Les étiquettes voisines inclinées sont rognées au bord gauche, et la roue se réduit à un arc et deux phrases
   pâles, avec de grands vides au-dessus, à gauche et sous la carte. Il faut :
   - montrer davantage de crans sur l'arc (3 ou 4 phrases de chaque côté, en dégradé), à la manière de la liste
     de `r-01-hero.png` qui est plus parlante ;
   - empêcher la coupe des étiquettes (marge ou masque progressif plutôt qu'un rognage net) ;
   - remplir la hauteur du hero avec la roue.
3. **F2 · contenu** : valeurs brutes de données (`cible/d-avocats-full.png`, `cible/d-honoraires-full.png`).
   - « collaborateur » s'affiche pour Mes Bayet, van Helleputte, Colot et Pierard (rôle brut, alors que les
     biographies disent « Collaboratrice »). Il faut accorder le statut.
   - Les publications affichent des slugs (« fauconval · circulation », « bayet · responsabilite-medicale »). Il
     faut afficher le nom de l'avocat et l'intitulé de la matière.
   - « Méthode : mixte » est une valeur brute. Il faut un libellé rédigé.
   - Les biographies sont collées en un seul paragraphe (« …ULB en 2011 Prestation de serment… 2013 Collaborateur… »).
     Il faut rendre les retours à la ligne de la source en liste.
4. **F2 · usabilite** : défilement capturé par la roue (`cible/roue-molette.png` : 4 crans au-dessus de la moitié
   gauche font passer la roue de 4/23 à 8/23 et la page reste à scrollY 0). Avec 23 situations, la page est bloquée
   jusqu'à 23 crans. Il faut laisser la molette faire défiler la page et réserver la rotation au glisser, aux flèches
   et aux boutons, ou au minimum rendre la main à la page dès le premier geste vertical rapide.
5. **F2 · contenu** : conseil hors sujet. « Notez la date de l'acte reçu (citation, pro justitia, courrier) et
   parlez-en au cabinet » s'affiche sur la situation « Je souhaiterais me séparer… »
   (`cible/d-situations_separation-full.png`), sur Rendez-vous et dans « Trois choses à faire » de l'accueil, quelle
   que soit la situation choisie (`home/d-02-scroll.png`). Il faut le rattacher aux situations pénales et de roulage,
   ou en faire un conseil neutre.
6. **F2 · contenu** : Honoraires (`cible/d-honoraires-full.png`). La ligne « Dossiers comportant peu d'aléas (excès
   de vitesse…) » est posée sans montant sous un filet épais (forfait dont le prix est null) et se lit comme une
   tranche orpheline du barème. Il faut l'intituler « Forfaits possibles (montant non publié) » ou la retirer.
7. **F2 · usabilite** : navigation mobile (`home/m-01-hero.png`). La bande d'onglets est coupée sur « Honoraires
   et », et Contact est hors écran, sans indice de défilement. Il faut des libellés courts, un fondu de bord avec
   flèche, ou un menu.
8. **F2 · design** : « Qui vous répond » sur l'accueil (`home/d-04-scroll.png`, `d-05-scroll.png`). Ce sont 6
   colonnes de 180 px avec des listes de 10 à 12 lignes de matières, et Cécile Vranckx est seule sur une seconde
   rangée. Il faut limiter chaque fiche à 2 ou 3 matières principales et passer à 4 colonnes, ou séparer avocats et
   assistantes.
9. **F3 · creativite** : transition de page (`home/d-90-transition-b.png`). Le volet jaune uni ne porte rien de la
   roue. Il pourrait porter la phrase cliquée ou la couleur de la matière de destination.
10. **F3 · design** : survols (`home/h-06`, `h-07`, `h-03`). Le logo et le lien de navigation actif ne réagissent
    pas, et le lien de matière ne fait qu'épaissir son soulignement. Il faut un traitement de survol commun avec
    les boutons, dont le remplissage s'inverse.
11. **F3 · contenu** : Premier rendez-vous. Il faut dire que le cabinet ne publie ni la durée ni le coût du premier
    rendez-vous (« à demander à l'appel »), comme c'est déjà fait pour l'aide juridique.

## Mesures

| Mesure | Valeur |
|---|---|
| LCP mobile, accueil | 1404 ms |
| LCP mobile, Matières | 1328 ms |
| LCP bureau | 180 ms |
| CLS | 0 partout |
| Préchargeur | aucun |
| i/s bureau / mobile | 60 / 55 (accueil) |
| Axe, pages du gabarit | 0 violation |
| Axe, 404 racine du dépôt | 1 violation de contraste (hors gabarit) |
| Débordement horizontal | 0 sur 8 pages, en 1440 et 390 |
| `noHoverChange` | logo, lien de navigation actif, lien de matière (Matières) |
| `colorOnly` | « Prendre rendez-vous », faux positif : le fond s'inverse |
| Mouvement au repos | oui sur l'accueil (roue), non ailleurs |
| Audit | 0 FAIL, 11 WARN (phrases répétées par conception, robots et sitemap) |

Non noté : le ressenti du mouvement de la roue, que des images fixes ne montrent pas.

## Verdict

L'estimation jury (7,7) est sous le seuil de 8, l'étalon est `proche`, il y a 0 F0 et 1 F1 (grille de Contact).

**Verdict : `A_REVISER`**
