# Jury 2 : entreprise-generale-d04-registre-des-chantiers

Direction `d04-registre-des-chantiers`, passe 2, seuil 8. Le 22/12/2026.
Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : cette session n'a pas d'outil Agent, aucun critique
neuf n'a pu être lancé. La notation a été faite sur les captures et les mesures seules, avant toute lecture de
JURY-1, de REVISION-1 ou du code (seule la ligne de verdict de JURY-1 a été lue ensuite, pour la convention du seuil).

Preuves : captures de l'agent captures (`.shots-entreprise-generale-d04-registre-des-chantiers-jury2/`, home,
services, 404 brute ; mtimes postérieurs au dernier `dist/`) et captures complémentaires de ce jury (dossier `extra/`
du même répertoire, serveur sur le port 4507) : entreprise, devis, deux fiches (01 et 03), vraie 404, bureau et mobile
390, survol des lignes 03 et 06, tri par type, clic sur une ligne (150 / 450 / 1500 ms). 8 pages sur 12 vues.

## Score card

**L'idée, telle que lue sur les captures :** la page d'accueil est un registre typographique des chantiers de
l'entreprise, une ligne par réalisation avec métiers, phases et nombre de photos, la photo de la ligne active à droite.

**Note pondérée du critique : 6,9** (0,4 × 6,8 + 0,3 × 7,4 + 0,2 × 6,3 + 0,1 × 6,8 = 6,88, barème strict)
**Estimation jury : environ 8,0** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus), avec prudence : auto-notation.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,8 | `home/d-01-hero.png` : grille nette, grotesque display ~80 px, filets pleine largeur, photo franche ; `extra/d-home-hover-5.png` : une seule ligne active, les autres grisées. Mais monochrome sans accent, le grand mot répète le type (« Extension / Extension », « Garage et piscine / Garage et piscine* ») ; `extra/d-entreprise-full.png`, `d-devis-full.png` : pages intérieures en fiche technique à deux colonnes, sans une photo ; champ fichier natif en anglais. |
| Usabilité (30 %) | 7,4 | Bouton « Devis » noir en en-tête sur toutes les pages (`extra/*-haut.png`) ; tri Numéro / Type / Phase (`extra/d-home-tri-type.png`) ; CTA « Demander un devis pour un projet comparable » sur chaque fiche (`extra/d-clic-450.png`) ; appel direct `extra/m-devis-full.png` ; vraie 404 utile (`extra/d-p404-haut.png`, « Retour au registre » + devis). Moins : moitié droite vide en fin de registre (`home/d-03-scroll.png`), pas de filtre par commune. |
| Créativité (20 %) | 6,3 | Le registre comme accueil colle au métier et l'astérisque de provenance est une idée juste, mais l'exécution est la liste à image au survol courante ; aucune signature de mouvement (`desktop.idleMotion` false) ; le clic sur une ligne est un changement de page ordinaire (`extra/d-clic-150.png` → `d-clic-450.png`), la « ligne qui devient fiche » ne se voit pas. |
| Contenu (10 %) | 6,8 | Photos réelles du client, légendes « Vue 01 · En chantier » (`extra/d-fiche2-full.png`), BCE et accès à la profession sourcés KBO, équipe chiffrée (`extra/d-entreprise-full.png`), méthode et TVA 6 % marqués « exemple ». Mince : fiches sans commune, année ni surface ; FAQ de 3 questions ; logo vert sur la photo de salle de bain (`extra/d-home-hover-5.png`, coin bas droit). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,0 | un h1 par page, titres distincts (`.logs/d04-jury2-extra.log`) ; audit 0 FAIL, 3 WARN (robots, sitemap : faux positifs connus ; phrase répétée sur services = renvois au registre) |
| Animations / transitions | 5,5 | `home/d-90-transition-*` : fondu simple ; survol des lignes : grisé + photo ; rien d'autre |
| Accessibilité | 7,5 | axe 0 serious sur home et services ; 12 arrêts clavier visibles ; aucune petite cible ; seul `color-contrast` sur la 404 brute de serve.mjs (pied KYW, hors gabarit) |
| WPO | 8,0 | LCP mobile throttlé 1104 ms (home), 1176 ms (services) ; CLS 0 ; pas de loader ; page la plus lourde 939 Ko |
| Responsive | 7,5 | aucun débordement (8 pages, bureau et 390) ; registre mobile avec photo par ligne (`home/m-01-hero.png`) ; fiche mobile lisible (`extra/m-fiche2-haut.png`) |
| Markup / méta | 7,0 | `noindex, nofollow` et mention « Maquette KYW… » sur toutes les pages vues ; titres « Page | Entreprise Depasse » |

## Lecture étalon

Planche : `etalon-jury2.png` (home/d-01, extra/d-home-hover-5, builtenvirons/desktop-frame-4). **Verdict : `proche`.**
- Composition : même principe (liste qui pilote une photo, une seule entrée active, image franche, alignement net). Le
  registre tient l'alignement en cinq colonnes ; il manque le chevauchement liste / photo qui fait l'étalon : ici la
  photo reste dans sa colonne et la liste s'arrête à 820 px.
- Typographie : grand corps au niveau, mais interligné par les métadonnées entre chaque mot ; l'étalon serre ses lignes
  en un bloc et leur donne une couleur pleine. La répétition « Extension / Extension » affaiblit la liste.
- Soin du détail : filets, numéros, astérisques et tri sont soignés ; en fin de liste la photo sort du cadre et laisse
  la moitié droite vide (`home/d-03-scroll.png`), et la photo 06 garde un logo vert.

## Lecture métier

- **Parcours V2 (devis, essentiel)** : bouton « Devis » noir en haut à droite de chaque page, trouvable en moins de 3 s,
  à 1 clic ; formulaire qualifiant (type, commune, surface, budget, échéance, pièces jointes, téléphone) + « Appeler le
  0479 25 26 16 ». Pas de délai de réponse annoncé (acceptable s'il n'est pas prouvé).
- **Parcours V5 (réalisations, essentiel)** : l'accueil est le registre, chaque fiche a son CTA devis. Tri par type,
  pas de filtre par commune (fiche métier : « filtrables par type et par commune »).
- **Contenus obligatoires** : services (6 prestations) ✓ ; réalisations ✓ mais sans commune, année, surface ; méthode
  (5 étapes, marquées « exemple ») ✓ ; demande de devis ✓ ; zone d'intervention ✓ ; garanties et conformité : BCE et
  accès à la profession sourcés ✓, rien d'inventé.
- **Données d'exemple** : astérisque sur chaque titre de réalisation avec note « lus sur les photos : exemple à
  confirmer », étiquettes « exemple » sur la méthode et la TVA ; mention KYW en pied de chaque page. Rien de non marqué
  repéré.

## Corrections, les plus rentables d'abord

1. **F1 · design** — `home/d-01-hero.png`, `home/d-04-scroll.png` : le grand mot de chaque ligne est le type
   (« Extension » deux fois de suite, « Garage et piscine » au-dessus de « Garage et piscine* »), la liste se lit comme
   un tableau générique. Mettre en grand le titre propre du chantier (« Annexe bardée de bois », « Maison à baie
   cintrée »…), type en petite colonne ; serrer l'interlignage (métadonnées sur une ligne) et faire chevaucher la photo
   active sur la fin des lignes, comme l'étalon.
2. **F2 · creativite** — `extra/d-clic-150.png` → `d-clic-450.png` : la ligne ne « devient » pas fiche, la page change
   et la photo passe de droite à gauche. Transition partagée (View Transitions) : la photo de la ligne glisse vers le
   héros de la fiche, le numéro reste en place.
3. **F2 · design** — `extra/d-entreprise-full.png`, `d-devis-full.png`, `gabarits-item/d-01-hero.png` : pages intérieures
   toutes en titre + tableau à deux colonnes, sans aucune photo ; donner à chaque section de services la photo de sa
   première ligne au registre, et une photo de chantier à l'entreprise.
4. **F2 · usabilite** — `home/d-03-scroll.png` : en fin de registre la photo collante sort et la moitié droite reste
   vide ; prolonger la zone collante jusqu'à la note de bas de liste ou caler la photo en bas.
5. **F2 · contenu** — `extra/d-home-hover-5.png` (coin bas droit), `home/m-03-scroll.png` : logo vert sur la photo de la
   salle de bain sous toiture ; recadrer au-dessus à l'import (leçon d12).
6. **F2 · usabilite** — `extra/d-devis-full.png`, `m-devis-full.png` : champ fichier natif « Choose Files / No file
   chosen » en anglais, seul élément non stylé ; bouton « Joindre des photos ou plans » en français au style des
   boutons secondaires.
7. **F3 · contenu** — `extra/d-devis-full.png` : FAQ de 3 questions ; en ajouter 3 à 5 sans chiffre inventé (TVA 6 %
   avec lien SPF, permis, chantier en site occupé), marquées « exemple » si non prouvées.
8. **F3 · usabilite** — fiche métier : filtre par commune absent ; ne l'ajouter que si les communes des chantiers sont
   prouvées, sinon rien.
9. **F3 · design** — `home` h-04 (« 0479 25 26 16 ») et liens « Au registre » de services : survol en couleur seule ;
   un soulignement qui se trace suffirait. (h-03 « sans changement » = ligne 01 déjà active au chargement, faux positif.)

## Mesures

LCP mobile 1104 ms (home), 1176 ms (services), 220 ms (404 brute) ; CLS 0 partout ; pas de loader ; FPS de défilement
51 (home bureau, pire trame 50 ms) à 60 ; axe 0 serious sur le gabarit (1 sur la 404 brute de serve.mjs, pied KYW) ;
débordement horizontal : aucun sur 8 pages × 2 vues ; `noHoverChange` 1 (faux positif, ligne active), `colorOnly` 2
home / 2 services ; mouvement d'inactivité : non ; audit 0 FAIL, 3 WARN.

Non noté : le ressenti du mouvement et du survol en continu (captures fixes seulement).

## Verdict

**A_REVISER.** Note pondérée du critique 6,9 sous le seuil 8 ; étalon `proche` ; 1 F1 (design), 0 F0.
