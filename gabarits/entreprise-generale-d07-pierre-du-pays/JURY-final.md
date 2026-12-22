# Jury final : entreprise-generale-d07-pierre-du-pays (Pierre du pays)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de critique
aveugle. Les notes suivent le brief du critique et ne s'appuient que sur les captures et les mesures, sans le code source.
Le jury a lu l'en-tête du JURY-3 et le tableau de REVISION-collection pour vérifier les corrections : la note n'est donc
pas indépendante des passes précédentes. 13 pages construites, 9 regardées (accueil, Réalisations, 2 fiches,
Savoir-faire, Entreprise, Rendez-vous, Rendez-vous `?detail=pierre-bleue`, 404.html), le 22/12/2026.

Preuves :
- `.shots-entreprise-generale-d07-pierre-du-pays-final/` : agent captures, après le dernier build (`dist` 23:26, captures
  23:27). Pages couvertes : accueil, Réalisations, 404.
- Captures du jury dans `/tmp/claude-0/s/467410499116/scratchpad/d07jf-*.png`, prises sur le serveur `serve.mjs dist --port 4513`
  (PID 6429, arrêté ensuite) :
  - pleines pages bureau 1440 et mobile 390 des 9 pages (`d07jf-d-*.png`, `d07jf-m-*.png`) ;
  - mesures en 360 ;
  - états de la signature (`d07jf-d-hero-Brique.png`, `-Bois.png`) ;
  - recadrage du titre (`d07jf-d-h1crop.png`, `d07jf-m-h1crop.png`) ;
  - survol réel d'une carte (`d07jf-hov-rest.png` / `-on.png`) ;
  - planches `d07jf-pl-*.png`.
- Journal : `.logs/d07jf-shots.log`.

**L'idée, telle que lue :** une entreprise de Malonne montre ses maisons par leurs trois matières (pierre bleue, brique,
bois). Choisir une matière dans la bande calcaire en pied change la façade plein écran et mène au détail posé, puis au
rendez-vous sur place.

**Note pondérée du critique : 7,2** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,3** (critique + 1,1, calibration)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | **Pour.** `d07jf-d-hero.png` : perron en pierre bleue plein cadre, serif display clair sur 2 lignes, bande calcaire à trois cases avec filet rouille sur la case active. La palette ardoise, calcaire et rouille tient sur toutes les pages (`d07jf-pl-d1/d2.png`). Le h1 ne touche plus le chapeau (`d07jf-d-h1crop.png`). `d07jf-d-savoir.png` : les mots-matières géants servent d'image. La 404 est dessinée (« Rien à voir ici, sauf la brique. »). **Retient la note.** Le quart haut droit de la photo d'ouverture montre un bidon bleu, un nettoyeur, des câbles et une tasse posée sur le muret : c'est une photo de chantier, pas une affiche. Entreprise et Rendez-vous suivent la page intérieure du socle, titre à gauche et filets à droite (`d07jf-d-entreprise.png`, `d07jf-d-rdv.png`). Réalisations répète la même alternance photo / texte sur 7 blocs et 6 950 px (`d07jf-pl-real.png`). L'accueil reste court : façade, bande, un seul projet, appel. Sur Savoir-faire, « Pierre bleue » passe sur 2 lignes face à 1 ligne pour les deux autres, et chaque matière est titrée deux fois. |
| Usabilité (30 %) | 7,5 | **Pour.** « Rendez-vous » est un bouton plein dans l'en-tête de chaque page, en bureau comme en mobile (`d07jf-pl-m1.png`). LCP mobile ralenti : 1 712 ms (accueil) et 1 724 ms (Réalisations). CLS 0, 60 fps. `scrollWidth` égal à la largeur sur les 9 pages en 1440, 390 et 360. 0 erreur console, 0 requête en échec, 0 image cassée. Le lien d'évitement est le premier arrêt et aucun focus n'est invisible. En mobile, la bande devient des onglets à portée de pouce (`d07jf-pl-mheros.png`). Le champ « Type de travaux » s'ouvre sur « Choisir ». **Retient la note.** Les transitions de page sont un simple fondu sombre (`d-90-transition-b.png`). Le bouton « Rendez-vous » et l'onglet « Pierre bleue » ne changent que de couleur au survol (`hover.colorOnly`). |
| Créativité (20 %) | 7,0 | **Pour.** L'idée est propre au sujet et menée jusqu'au bout. La matière choisie remplace la façade (`d07jf-d-hero-Brique.png`, `-Bois.png`). Au survol, une réalisation passe de la vue d'ensemble au gros plan de sa matière (`d07jf-hov-rest.png` → `-on.png`). « Voir ce détail chez vous » ouvre le formulaire avec le détail présélectionné. **Retient la note.** Les formes restent connues : onglets à fondu, liste alternée. |
| Contenu (10 %) | 7,5 | Photos réelles des chantiers. Les alt et légendes suivent le `sujet` des photos. Les données viennent du dossier client : équipe, engagements (titre et phrase de preuve), zone, BCE, accès à la profession. Les fiches ont désormais lieu, année et contrainte résolue, avec la pastille « données d'exemple ». « Exemple » et « à confirmer » marquent chaque chiffre illustratif. La méthode ne compte que 5 étapes : pas de permis ni d'aides, une seule réception. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | Audit : 0 FAIL. Un h1 par page, titres uniques (relevé du jury). Pas de robots.txt ni de sitemap : faux positif sous `base`, voulu en maquette `noindex`. |
| Animations/Transitions | 6,5 | Fondu entre façades réussi. Transition de page en simple fondu sombre. Retour au survol réel sur les cartes, couleur seule sur les boutons. Défilement à 60 fps. |
| Accessibilité | 7,5 | 0 violation axe sur l'accueil et Réalisations. La note grise du pied KYW est à 4,36:1 sur la 404 (`.kyw-footer__note`, paquet commun). Lien d'évitement en premier, focus visibles, mouvement réduit propre. |
| WPO | 8 | LCP mobile ralenti de 1,7 s, CLS 0, pas de préchargeur, JS 5 Ko gz. Page la plus lourde : 1,19 Mo. |
| Responsive | 8 | Aucun débordement en 390 et 360. Onglets en mobile, cibles d'au moins 24 px. |
| Balisage/Métadonnées | 7,5 | Audit : 0 FAIL. `noindex, nofollow`, mention « Maquette KYW… » et pied KYW sur les 9 pages. Les vignettes du registre Réalisations ont un alt vide (le titre du lien les nomme). |

## Lecture étalon : **proche**

Planche : `d07jf-pl-etalon.png` (premier écran d07 / `belgradearbor/desktop-frame-5.png`).
- **Ce qui est tenu.** La photo occupe l'écran et change par fondu au choix d'une entrée, sans interface criarde. La bande
  de matières a la même retenue que la liste de belgradearbor : serif fin, petit texte gris, filet fin, pas de panneau
  latéral.
- **Ce qui sépare encore les deux.** L'étalon cadre une image de rendu parfaitement propre, avec une composition à deux
  plans et beaucoup d'air. d07 ouvre sur une photo de chantier un peu molle (prise d'une vidéo), dont le quart haut droit
  est encombré.
- **Verdict.** La composition et la typographie tiennent la comparaison. L'écart vient de la qualité de l'image
  d'ouverture.

## Lecture métier

- **Parcours principal V1 (rendez-vous sur place).** Bouton plein « Rendez-vous » dans l'en-tête de chaque page, en
  bureau et en mobile : trouvable en moins de 3 s, à 1 clic. Le numéro 0479 25 26 16 est en grand sur /rendez-vous/.
  `?detail=pierre-bleue` présélectionne le détail. Le bouton prépare un e-mail, et la page le dit.
- **Contenus obligatoires de la fiche métier :**

  | Contenu | Où on le trouve | État |
  |---|---|---|
  | Services | Entreprise « Les travaux », 6 familles dépliables ; Savoir-faire par matière | présent |
  | Réalisations | 7 fiches : lieu, année, type, matières, surface, durée, contrainte, autres vues et « Pendant le chantier » | présent. Manquent l'architecte, le budget, l'avant/après et le filtre par commune |
  | Méthode | 5 étapes avec durées | présent, marqué « à confirmer » |
  | Demande de devis | Formulaire : détail, type, commune, surface, budget, échéance, projet, nom, téléphone ; délai « deux jours ouvrables » | présent, délai marqué « exemple » |
  | Zone | Zone et repères | présent |
  | Garanties | Décennale et RC | présent, marqué « à confirmer » |

- **Données d'exemple.** Elles sont marquées là où elles s'affichent :
  - pastilles « titres de réalisation d'exemple » et « titre, commune et année d'exemple » ;
  - pastille « titre, descriptif, commune, année, contrainte et chiffres : données d'exemple » ;
  - « TVA à 6 % » marqué exemple ;
  - étapes et durées « à confirmer ».

  Aucune donnée inventée sans marque n'a été vue. Les engagements reprennent mot pour mot le site du client, et
  `grep "Transparence du devis"` sur le `dist/` du gabarit donne 0.

## Vérification des corrections de REVUE-COLLECTION.md (d07)

| # | Correction demandée | État | Preuve |
|---|---|---|---|
| 1 | F1 design : ne plus ouvrir sur `neuf-01` ; ouvrir sur « Pierre bleue » avec `exterieur-05` ou `exterieur-03` (1920×1200), alt d'après le `sujet` | **fait** | Première image de l'accueil : `exterieur-03-1920.webp` en 1440 et `exterieur-03-960.webp` en 390 (`.logs/d07jf-shots.log`, `firstImg`). Alt « Perron et marches en pierre bleue devant une porte en bois » : `sujet` « Perron et marches en pierre bleue », et la porte en bois est visible sur la photo. `neuf-01` ne paraît plus qu'au choix « Brique » (`d07jf-d-hero-Brique.png`, `currentSrc` `neuf-01-1600.webp`). Réserve : le cadre est encombré (correction 2 ci-dessous). |
| 2a | F2 design : façades molles en 1440, servir la variante la plus large | **fait** | `currentSrc` en 1440 : `exterieur-03-1920.webp` ; choix Bois : `annexe-05-1920.webp`. `neuf-01` reste en 1600, qui est la taille de la source. La légère mollesse qui reste vient de la photo elle-même. |
| 2b | F2 design : jambages de « juge au détail. » sur le chapeau | **fait** | `d07jf-d-h1crop.png`, `d07jf-m-h1crop.png` : le « j » et le « g » ne touchent plus « Construction, rénovation… ». |
| 3 | F2 contenu : fiches sans commune, année ni contrainte | **fait** | `d07jf-d-fiche.png` : « Où, quand : Jambes, 2021 », « Contrainte résolue : terrain en pente, marches à reprendre », pastille données d'exemple. `d07jf-d-fiche2.png` : « Malonne, 2022 », « Linteau cintré de la grande baie ». |
| C2 | Défaut commun 2 : contresens « Transparence du devis à la fin de chantier » | **fait dans le gabarit** | /entreprise/ affiche « La transparence – Des échanges clairs, du devis à la fin de chantier. ». Reste à faire hors gabarit : `client/donnees.json` contient encore la phrase fausse (`grep -c` = 1). |
| C3 | Défaut commun 3 : la signature descend dans les pages intérieures | **non traité** | Entreprise et Rendez-vous restent au gabarit du socle (`d07jf-d-entreprise.png`, `d07jf-d-rdv.png`). Voir la correction 1 ci-dessous. |

## Corrections, les plus rentables d'abord

1. **F2 · design** : pages intérieures au niveau du socle (Entreprise, Rendez-vous ; défaut commun 3). Ouvrir chaque page
   intérieure sur un élément de la signature : une bande calcaire réduite, avec la matière liée à la page et son détail
   en photo. Par exemple, Rendez-vous ouvre sur la matière présélectionnée (`?detail=`), Entreprise sur la pierre du
   bâtiment rénové. Cela relève Design et Créativité.
2. **F2 · design** : le quart haut droit de la photo d'ouverture est encombré par un bidon bleu, un nettoyeur haute
   pression, des câbles et une tasse sur le muret (`d07jf-d-hero.png`). Deux solutions :
   - recadrer `exterieur-03` à l'import (sharp `extract`) pour sortir ce quart du cadre en 1440, en gardant la porte et
     les marches ;
   - ou essayer `exterieur-05`.

   Contrôler le résultat sur la planche à 320 px.
3. **F2 · design** : Réalisations répète 7 blocs identiques sur 6 950 px (`d07jf-pl-real.png`). Varier le rythme : un
   projet en pleine largeur toutes les trois fiches, ou des groupes par matière dans l'ordre de la bande.
4. **F3 · usabilite** : la transition de page est un simple fondu sombre (`d-90-transition-b.png`). Lui donner le même
   fondu de matière que la façade.
5. **F3 · usabilite** : au survol, le bouton « Rendez-vous » et l'onglet de matière ne changent que de couleur
   (`hover.colorOnly`, `home/h-01`, `h-04`). Les faire répondre comme le lien de bande : filet ou soulignement qui se
   trace.
6. **F3 · design** : sur Savoir-faire, « Pierre bleue » passe sur 2 lignes face à 1 ligne pour les deux autres, et
   chaque matière est titrée deux fois (mot géant, puis h2 identique). Réduire le corps pour tenir sur une ligne et
   retirer le second titre.
7. **F3 · contenu** : la méthode n'a que 5 étapes. Ajouter « permis et aides », puis séparer la réception provisoire et
   la réception définitive, marquées « à confirmer ». Le filtre des réalisations n'a pas de filtre par commune.
8. **F3 · design** : l'accueil s'arrête après un seul projet. Il pourrait montrer un projet par matière, sous la bande.
9. **F3 · technique** :
   - note grise du pied KYW à 4,36:1 (paquet commun) ;
   - horaires répétés sur /rendez-vous/ (WARN de l'audit) ;
   - `client/donnees.json` porte encore la phrase « Transparence du devis » : à corriger par la session mère ou la clôture.

Faux positifs écartés :
- `hover.noHoverChange` sur « Toutes » et sur le lien « Réalisations », actifs dès le chargement.
- `hover.noHoverChange` sur la première carte : le survol réel change l'image (`d07jf-hov-on.png`).
- « Aller au contenu » visible au milieu des pleines pages : c'est un artefact de `fullPage`. Dans la fenêtre réelle, le
  lien est à `top` −66 px (1440) et −72 px (390), hors écran (`.logs/d07jf-skip.log`).
- La 404 de l'agent captures est la réponse brute du serveur ; la vraie page est `404.html`, capturée par le jury.

## Verdict : **A_REVISER**

- Note pondérée du critique : 7,2, sous le seuil de 8 (auto-notation self).
- Étalon : proche.
- 0 F0, 0 F1.
- Les trois corrections de la revue de collection et le défaut commun 2 sont faits dans le gabarit.
- Le seuil n'est pas atteint, pour deux raisons : les pages intérieures sont restées au niveau du socle, et la photo
  d'ouverture est encombrée.
