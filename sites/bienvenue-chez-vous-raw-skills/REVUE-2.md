# Revue raw-skills · Bienvenue chez vous · passe 2

Verdict : A_CORRIGER (F0 : 0 · F1 : 1 · F2 : 3 · F3 : 9)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison est une enseigne en fer forgé ; logo, photos, formules et dates sont des plaques pendues à une potence.

Scores /10 :
- Design 7 : logo propre et palette tenue sur les 5 pages ; chaînettes détachées de la potence et pictogramme parasite sur Maison.
- Usabilité 7,5 : ancres de la carte dégagées (h2 à 256 px pour une sous-navigation finissant à 178 px à 390), bouton de réservation sous 868 px à 1440x900.
- Créativité 7 : l'enseigne structure toutes les pages, 404 comprise.
- Contenu 7 : prix, plats et dates conformes à `donnees.json` ; « voyage du jour » et « ce mois-ci » restent faux.
- Technique 8,5 : build OK, 0 erreur console, 0 requête en échec, 0 débordement de page (25 cas : 5 pages x 360, 390, 768, 1024, 1440), 0 violation axe (5 pages à 390 et 1440), liens internes et ancres en 200.

Mesures : QA-revue2.md et ses planches, plus scripts ciblés (les captures citées `*.png` hors planches viennent de ces scripts, dans le scratchpad `rev2bcv/`).

Écarts avec le QA : violation de contraste de sa « 404 » (réponse brute du serveur ; `404.html` : 0 violation), WARN robots et sitemap (fichiers présents dans dist), 10 tirets d'Infos (plages horaires).

## Vérification des corrections de REVISION-1.md

| Finding | État | Preuve |
|---|---|---|
| R1 « Six escales » | corrigé | « Quatre escales, midi et soir », numéros 1 à 4 sur accueil et carte (`repas390.png`) |
| R2 logo abîmé | corrigé | `logo-bienvenue.webp` sur fond rouge : ni coin, ni traînée, ni tache |
| R3 « Trois enseignes » | corrigé | « De Bruxelles à la rue Pépin » |
| R4 « Ouvrir la carte » cassé | corrigé | lien : scrollWidth = clientWidth = 131, hauteur 37 à 390, 768, 1440 |
| R5 ancres masquées | corrigé | clic sur les 5 ancres : h2 à 256-292 px sous la sous-navigation (178-192 px) à 360 et 390 ; 165-201 contre 138 à 768 |
| R6 héros intermédiaire | corrigé | bas du bouton : 539 (1280x650), 547 (1024x700), 704 (768x1024), 868 (1440x900) |
| R7 numéros illisibles | corrigé | chiffres lisibles dans la boucle ouverte à 390 |
| R8 plan inventé | corrigé | rues transversales retirées, « Plan illustratif », « Voir l'itinéraire » |
| R9 « menu pas dévoilé » | corrigé | « Réservez votre table » (la phrase conservée pose un autre problème, N2) |
| R10 og.png | corrigé | `og.jpg` 1200x630, 95 Ko, sans bande noire, balises à jour |

## Findings

### F0 bloquant
Aucun.

### F1 majeur

**N1. Un pictogramme de capture d'écran est visible sur la photo d'ouverture de Maison** (`src/assets/09-carte-visite-serviette.jpg`, `src/pages/maison.astro:21`, `src/styles/site.css:203-205`).
- Preuve : rond jaune « T » (bouton de reconnaissance de texte d'un téléphone) entier à 1024x700, à moitié à 1440x900 et 1280 (`maison-h-1024.png`, `maison-1440.png`). Il est dans le fichier source (`z-t.png`), et `photos/index.json` demandait de le recadrer.
- Correction : recadrer le fichier source (enlever environ 15 % en bas, ou retoucher le coin) ; ne pas compter sur `object-fit`, qui ne le masque qu'à certaines proportions. Vérifier à 900x800, 1024x700 et 1440x900.

### F2 mineur

**N2. « Le chef compose le voyage du jour » est une fréquence inventée** (`src/pages/index.astro:73`).
- Le dossier parle d'un menu « Les Saveurs du Mois », et la page l'affiche comme tel. Rien n'établit un menu quotidien.
- Correction : « Le chef compose le voyage au fil des saisons », ou « Toutes les formules se réservent ».

**N3. « Le voyage de ce mois-ci » présente le menu d'octobre comme celui du mois courant** (`src/pages/carte.astro:51`).
- L'intertitre juste au-dessus dit « Les Saveurs du Mois, octobre 2026 » ; la revue a lieu le 30/12/2026.
- Correction : « Le voyage d'octobre ».

**N4. Les chaînettes ne touchent pas la potence** (`src/styles/site.css:65-74`, composant `Potence`).
- Preuve : sur l'accueil, elles commencent environ 35 à 50 px sous la barre, et les plaques flottent (`hero-1280x650.png` : barre vers y = 98, chaînettes à partir de y = 148 ; même défaut à 390, 768, 1024, et sur la frise de Maison à 1440). L'idée centrale du site est justement la suspension.
- Correction : remonter les éléments pendus (marge négative égale à la hauteur de la potence sous sa barre) ou allonger les chaînettes jusqu'à la barre.

### F3 finition
- **R11** (non traité). Horaires « à confirmer » et Box à 109 € « à confirmer » affichés comme certains ; ajouter « à confirmer par téléphone ».
- **R12** (non traité). « Bœuf Angus séché ; ou saumon écossais… » ; apostrophes droites (« L'œuf », « L'Accord », « n'est ») mêlées aux typographiques.
- **R13** (non traité). « cuisine, salle et cave » sur l'accueil et deux fois sur Maison ; adresse deux fois de suite en tête d'Infos (`infos-1440.png`).
- **R14** (non traité). Pastilles sociales d'Infos entre des filets verticaux détachés (`infos-1440.png`, `infos-390.png`).
- **R15** (non traité). 404 à 1440 : la plaque dépasse très largement la potence, la chaînette droite pend dans le vide (`404html-1440.png`).
- **R16** (non traité). En-tête mobile sur deux rangées, translucide : le texte se lit dessous (planche accueil, `m-02`).
- **R17** (non traité). Accueil : « Formule midi 49 € » ne dit pas « 3 escales ».
- **N5.** En paysage mobile (844x390), le bouton « Réserver au téléphone » est sous le pli (y = 462-519).
- **N6.** Pied de page : « fine cuisine et créativité » écrit sous un logo qui le contient déjà.

## Ce qui est bien
1. Le logo retracé et la photo de façade (enseigne et numéro 33 visibles) ancrent le site dans le lieu réel.
2. La carte est complète et exacte (formules, accords, traiteur), avec des ancres qui tombent juste au téléphone.
3. La base est saine : noindex et mention KYW sur les 5 pages, JSON-LD avec adresse et horaires, focus visible de 3 px, lien d'évitement, aucune animation active en mouvement réduit.
