# Jury 1 : gabarits/avocats-d12, « Table du premier rendez-vous »

Estimation, sans lien avec Awwwards. **Auto-notation (self), pas un critique indépendant** : l'outil Agent n'est pas
disponible dans cette session de jury, aucun sous-agent neuf n'a pu être lancé (leçon commun.md l. 30). Notation faite
sur preuves seulement (captures et mesures), sans lire le code source ni les jurys précédents, sans `calibration.md`.
Le 23/12/2026, 9 pages (accueil, matières, situations/accident, équipe, honoraires, rendez-vous, contact, mentions, 404).

Preuves :
- Shoot de l'agent captures : `.shots-avocats-d12-jury1/{home,gabarits-item,404}/` (+ `report.json`), audit
  `.logs/avocats-d12-jury1-audit.log` (résumé `QA-jury1.md`).
- Captures complémentaires (serveur `serve.mjs dist --port 4523`, arrêté) : pleines pages bureau 1440 et mobile 390 des
  8 pages non shootées, `.shots-avocats-d12-jury1/extra/{d,m}-*.png`, en colonnes dans `extra/cols/` ; interaction
  farde (3 pièces cochées) `extra/d-farde-3.png`, bascule d'onglet `extra/d-onglet-roulage.png`. Journal
  `.logs/d12-jury1-extra2.log` (scrollWidth, h1, robots, mention, liens CTA par page).

## Score card

**L'idée, telle que lue :** une table de travail où l'on coche les pièces de son dossier, qui glissent dans une farde
verte jointe à la demande de rendez-vous, le bouton restant actif sans elle.

**Note pondérée stricte : 6,8** (0,4 × 6,5 + 0,3 × 7,4 + 0,2 × 6,6 + 0,1 × 6,7 = 6,81)
**Estimation jury : environ 7,9** (stricte + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus), sous le seuil du run (8).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | `home/d-01-hero.png` : palette tenue (vert profond, blanc cassé chaud, gris de table), titre mono large bien calé, chips de situation alignés au titre. Mais le cœur de la farde est un grand panneau blanc vide à l'état initial (≈ 60 % de sa hauteur), les pièces sont des pictogrammes filaires gris génériques dont « Photos datées » reprend le glyphe universel d'image manquante (montagne + soleil), lu comme une image cassée. Pages intérieures en grilles de cartes standards : `extra/cols/d-honoraires.png` une seule carte sur 37 % de la largeur, 60 % de gris vide à droite ; `d-contact.png` 4 cartes égales ; `d-matieres.png` 8 630 px de 9 blocs identiques. |
| Usabilité (30 %) | 7,4 | CTA « Demander un rendez-vous » dans l'en-tête de chaque page (journal extra2 : 2 à 12 liens vers `/rendez-vous/` par page) et barre collante portrait + CTA au mobile (`home/m-*.png`) ; téléphone cliquable partout (2 à 4 `tel:`). Formulaire court et clair, pièces cochées reprises dans le formulaire et en pastille sur le CTA (`d-farde-3.png` : « 3 », en-tête et carte). 0 débordement à 390 sur les 8 pages, focus visible, lien d'évitement présent. Au mobile, la farde arrive après six cartes de documents (≈ 1 150 px) : l'objet principal est sous le pli. |
| Créativité (20 %) | 6,6 | L'idée de la farde est propre au métier et sert une vraie tâche (préparer son premier rendez-vous), avec onglets de situation qui recomposent la table (`d-onglet-roulage.png`). Mais la signature ne vit qu'au hero : les pages situations (`d-situations-accident.png`) reprennent le même hero à l'identique, le reste du site redevient une bande « pile de 3 pièces + Dans votre farde : 0 pièce » répétée en bas de chaque page ; au mobile la table vue du dessus devient une grille 2 × 3 de cases à cocher (`m-home`). |
| Contenu (10 %) | 6,7 | Données du client réelles et riches : 9 matières avec situations, avocats référents et 43 questions fréquentes toutes répondues, honoraires chiffrés (125 € HTVA, barème au pourcentage, frais, débours, TVA 21 %), années de barreau, publications, juridictions. Manquent indemnité de procédure, provision, aide juridique, contestation auprès de l'Ordre ; coût du premier rendez-vous « à préciser » (marqué) ; texte maison générique (« Excellence, Exigence, Expertise, Performance », « processus 3.0 ») sur `d-equipe`. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | un h1 propre par page (journal extra2), noindex voulu ; pas de robots.txt ni sitemap à la racine servie (audit WARN). |
| Animations/Transitions | 6 | sur images fixes seulement : chute des pièces dans la farde, frames de transition `d-90-*` sans défaut ; le ressenti n'est pas noté. |
| Accessibilité | 8 | 0 violation axe sur accueil et matières, focus visible, pas de piège clavier ; 404 : 2 nœuds de contraste 4,36:1 (pied de page KYW). |
| WPO | 8,5 | LCP mobile 1,1 s, CLS 0, page la plus lourde 253 Ko. |
| Responsive | 7,5 | 0 débordement à 390 sur 9 pages, barre CTA mobile ; la signature se dissout en grille au mobile. |
| Markup/Méta | 7 | robots noindex et mention de maquette sur chaque page, pied KYW présent ; audit 0 FAIL, 11 WARN (répétitions). |

## Lecture étalon

Planche : `home/d-01-hero.png` (et `extra/d-farde-3.png`) contre
`data/portfolio-avocats/captures/eliott-markus/desktop-frame-5.png`.

**Réponse : `proche`.** La composition reprend le principe à égaler : objets posés librement sur un fond calme, une seule
action évidente (le bouton vert), et le fait sur une vraie tâche, en clair. Elle reste en dessous sur deux points :
la grappe d'eliott-markus est serrée autour d'un centre (cinq formes qui se chevauchent, titre posé dessus), celle du
gabarit est éclatée sur les bords du plateau avec un grand panneau blanc vide au centre ; et les objets de l'étalon sont
des images riches et texturées, ceux du gabarit des pictogrammes filaires gris de même poids, dont un glyphe d'image
manquante. Typographie : la mono large du gabarit est nette mais plus raide que le sans géométrique de l'étalon. Après
3 pièces cochées (`d-farde-3.png`), la moitié gauche du plateau se vide et la grappe se défait.

## Lecture métier

- **Parcours principal V1 (premier rendez-vous)** : trouvable en moins de 3 s (bouton vert en haut à droite, titre
  « Préparez votre premier rendez-vous ») et à 1 clic depuis chaque page (lien d'en-tête vers `/rendez-vous/` sur les
  9 pages, barre collante au mobile). Formulaire : situation, nom, téléphone, e-mail, pièces de la farde,
  disponibilités, champ « Préciser » (partie adverse, urgence ou date d'audience présents dans la page), avertissement
  de confidentialité, conflit d'intérêts expliqué dans « La suite ». Manquent : choix au cabinet ou en visioconférence
  (0 occurrence de « visio »), mention du secret professionnel, durée et coût (marqués « À préciser par le cabinet »).
- **V2 (exposer sa situation, honoraires)** : honoraires détaillés et chiffrés ; manquent indemnité de procédure,
  provision, aide juridique acceptée ou non, contestation (Ordre).
- **Contenus obligatoires** : matières oui (9, situations, référents, FAQ), avocats oui (statut, année de barreau,
  matières, publications ; initiales quand pas de portrait), honoraires partiel, premier rendez-vous oui (étapes,
  documents à apporter), contact partiel (adresse, téléphone, e-mail, fax, heures, lien carte ; ni carte intégrée, ni
  parking, ni PMR, ni distance au Palais), mentions partiel (barreau, BCE/TVA, RC, lien AVOCATS.BE ; pas de médiation
  des litiges d'honoraires).
- **Données d'exemple marquées** : oui, partout où elles s'affichent (étiquettes roses « Liste illustrative, à confirmer
  par le cabinet », « Exemple, à confirmer », « Coût : à préciser », « Montant : à préciser »). Aucune donnée inventée
  non marquée relevée.

## Corrections, les plus rentables d'abord

1. **F2 design** : la farde vide au repos (accueil et situations) est un grand panneau blanc muet. Lui donner un état
   initial dessiné (emplacements en pointillés des pièces attendues, ou intercalaires) et resserrer la grappe des pièces
   autour d'elle comme l'étalon (chevauchements, centre de gravité), y compris après 3 pièces cochées.
2. **F2 design** : remplacer les pictogrammes filaires génériques par des pièces lisibles et différenciées (en-têtes,
   tampons, formats réels) ; supprimer le glyphe montagne + soleil de « Photos datées » (lu comme image cassée).
3. **F2 creativite** : porter la signature au-delà du hero : pages situations avec leur propre table (pas une copie du
   hero de l'accueil), bande « pile » de bas de page variée ou retirée là où elle n'apporte rien.
4. **F2 design/usabilite** (mobile) : la table devient une grille 2 × 3 et la farde passe sous le pli (≈ 1 150 px). Mettre
   la farde (repliée, compteur) dans le premier écran et les pièces en pile glissable ou en éventail au-dessus.
5. **F2 design** : honoraires : une carte sur 37 % de la largeur, 60 % de gris vide ; composer la page (barème en
   pièce posée sur la table, colonne explicative, exemple de calcul).
6. **F2 contenu** : honoraires : ajouter indemnité de procédure, provision, aide juridique (acceptée ou non),
   contestation auprès de l'Ordre (marquer « à confirmer » si absent des sources).
7. **F2 usabilite** : matières : 8 630 px de 9 blocs identiques (audit : « Pièces utiles… » ×9, « Dans votre farde : 0
   pièce » ×9) ; sommaire collant ou blocs repliables, pile de pièces une seule fois par matière ouverte.
8. **F3 contenu** : formulaire : option au cabinet / visioconférence, mention du secret professionnel.
9. **F3 contenu** : contact : carte intégrée, parking, accès PMR, distance au Palais de justice (marqués si inconnus) ;
   heures « 08h30 à / 17h30 » coupées dans la carte « Heures ».
10. **F3 contenu** : mentions : médiation des litiges d'honoraires ; équipe : texte « Excellence, Exigence, Expertise,
    Performance » générique, à resserrer en façon de travailler concrète.
11. **F3 usabilite** : après bascule d'onglet (Roulage), la farde garde les pièces d'Accident et la pile qui dépasse
    montre 2 feuilles pour « 3 pièces » (`d-onglet-roulage.png`) : dire que les pièces sont conservées, aligner la pile
    sur le compte.
12. **F3 technique** : robots.txt et sitemap à la racine servie ; contraste 4,36:1 de la note du pied de page sur la 404 ;
    3 cibles sans changement au survol (accueil).

## Mesuré

LCP mobile 1 112 ms (accueil), 1 136 ms (matières) ; CLS 0 ; 0 erreur console, 0 requête en échec ; axe : 0 (accueil,
matières), 2 nœuds serious sur la 404 (contraste pied de page) ; débordement horizontal : aucun (9 pages, 390 et 1440) ;
`noHoverChange` 3 / 1 / 2 ; mouvement réduit sans texte caché ; audit 0 FAIL, 11 WARN. Non noté : le ressenti du
mouvement (chute des pièces), les FPS bureau (rendu logiciel).

## Verdict

**A_REVISER.** Estimation jury 7,9 < seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1. Les corrections 1 à 5 (design et
signature) sont celles qui peuvent faire passer le seuil.
