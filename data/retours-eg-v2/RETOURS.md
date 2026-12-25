# Retours de Benito sur entreprise-generale-v2 (25/12/2026) → règles de l'agent v3

Source : relecture des 15 gabarits `gabarits/entreprise-generale-v2-dXX` par Benito, retranscrite puis ramenée à des règles générales.
L'objectif n'est pas de corriger ces 15 sites un par un : il faut que l'agent ne reproduise plus ces défauts.

## 1. Constats par gabarit

| Gabarit | Verdict | Constats |
|---|---|---|
| d07 Maison en coupe | **le meilleur, référence positive** | L'idée de la coupe porte le site sans l'écraser. |
| d01 Numéro direct | correct | Beaucoup de texte qui ne sert à rien. Les éléments à faire défiler ou à survoler pour changer l'image sont placés sous l'image : quand on est dessus, on ne voit plus l'image. L'avant-après, les photos et « Sur nos chantiers » sont bons. Le numéro de téléphone s'étale sur 4 lignes en bas de page. Les services ne ressortent pas assez. |
| d02 Cadres emboîtés | entrée bonne | Tout le site repose sur un seul cas. Illustrer un cas, oui, mais les services doivent rester accessibles. |
| d03 Index des réalisations | **catastrophique** | Le premier écran est confus : un titre principal, 2 titres secondaires, 6 images, plusieurs appels à l'action secondaires, du texte mal aligné et trop petit. Au défilement, trop de cas pour pouvoir lire. La page d'un cas a des photos partout et très peu de texte. Rien ne pousse à l'appel à l'action ni ne met les services en avant. |
| d04 Le nom en façade | correct | Tout repose sur l'annexe et le garage, ce qui ne représente pas l'éventail réel du métier. Le titre « Pierre bleue, dalle et briques » arrive comme un cheveu dans la soupe : la lecture n'est pas fluide. |
| d05 Ton sur ton | correct | « Les chantiers, une matière à la fois » joue trop le credo : il est énoncé au lieu d'être suggéré. Personne ne cherche un service par matière. La matière peut éclairer, mais la page doit ensuite retomber sur une liste de services classique, structurée en catégories cohérentes avec le métier. |
| d06 Cinq engagements | moyen | Les sections ne se distinguent pas. Dans le dossier « 6 métiers », le nom des métiers doit être imposant et tout le reste secondaire. |
| d08 Calque annoté | UX/UI mauvaise | L'idée est bonne, l'exécution non. Mieux : la photo devient un schéma au défilement, et les zones de survol ou de clic sont posées sur le schéma lui-même. |
| d09 Triptyque | moyen | Les images de progression d'un chantier sont en grille 2×2 : elles devraient être superposées et évoluer au défilement, avec des annotations sur le côté. Le procédé de liste cliquable est surutilisé : cliquer sur « pignon vitré » ne fait que le surligner, sans rien apprendre. La page d'un chantier est confuse : pas de sections, texte à droite, photos à gauche, encore du texte à gauche qui défile pendant que la droite reste collante. On regarde les images, on ne lit rien. Le service devrait apparaître en grand, avec un lien vers sa page. « Domaines de travaux » : 6 cartes numérotées plus « 5 types de travaux », un bruit inutile, et le nom du service n'est même pas le texte principal. Les libellés des réalisations (« annexe en briques foncées », « maison en briques à comble vitré, garage et piscine ») ne servent à rien : le nom suffit, le détail va sur la page de la réalisation. La page service est confuse et peu fluide. |
| d12 La façade s'ouvre | **catastrophique** | Le dépliant fait amateur : l'animation est développée, mais tout le reste est cru. Un seul fond, aucun relief, des images mal cadrées, et on ne comprend pas l'intérêt de déplier. |
| d10 L'enveloppe | mauvais | Écrire « pignon bâché » ne sert à rien. Le petit croquis tracé par-dessus non plus. Les services ne sont pas assez mis en avant. Tout repose sur l'avant-après et les ouvrages terminés. Le site est cru. |
| d11 Fiche à filets | **catastrophique** | On s'y perd. Beaucoup de texte inutile et répété : « Entreprise … Malonne », puis le nom du dirigeant, puis « Entreprise générale à Malonne », puis « [dirigeant] sur le chantier chaque jour ». Ça manque d'aplomb. La galerie des réalisations devrait tenir sur une seule ligne défilante, avec le détail au clic. Le « registre complet » est illisible alors que l'information est importante. |
| d14 Vous avez | bon | L'interaction devrait avancer seule : après quelques secondes, « J'ai une annexe ou un garage à construire » passe à « J'ai une terrasse ou des abords à faire », puis à « J'ai un mur à ouvrir », etc. |
| d15 Ce qui ne se voit plus | idée bonne | Les schémas (en façade, sous le parement, sous la dalle, en fond de fouille) semblent dessinés par un enfant. Le panneau de services à gauche, qui s'allume au défilement pendant que la droite défile, est bon. Les pages service (« Construction neuve et gros œuvre ») ont trop de texte : moins de texte, mieux mis en valeur, plus fluide. La galerie n'est pas belle. « Du premier échange au chantier » est correct ; on peut en faire un flux, avec un appel à l'action sur l'étape d'échange. |
| d13 Une question à la fois | non commenté | |

## 2. Défauts transversaux (regroupement)

1. **Les services ne ressortent pas** : d01, d02, d03, d04, d05, d06, d09, d10, d15. Le concept (un cas, une matière, l'annexe, l'avant-après) prend la place de l'entrée par service.
2. **Trop de texte, hiérarchie plate** : d01, d03, d06, d09, d11, d15. On trouve des numéros de carte, des compteurs, des libellés descriptifs, des redites et des titres secondaires concurrents. Le nom de l'élément n'est pas le plus grand texte.
3. **Credo trop explicite ou surutilisé** : d05, d09, d10. Le procédé est énoncé dans les titres et répété sur chaque section.
4. **Interactions sans bénéfice ou mal placées** : d01, d08, d09, d12, d14. Le déclencheur n'est pas visible avec ce qu'il change, un clic ne fait que surligner, un dépliant n'apporte rien, l'avance n'est pas automatique.
5. **Pages intérieures sans structure** : d03, d09, d15. Il n'y a pas de sections, deux colonnes défilent l'une contre l'autre, le service n'est pas mis en avant.
6. **Galeries et listes de réalisations peu lisibles** : d03, d11, d15. Trop d'éléments à la fois, pas de ligne défilante, une galerie sans soin.
7. **Finition amateur** : d10, d12, d15, d06. Les sites sont crus : un seul fond, aucun relief, des sections indistinctes, des schémas et croquis naïfs.
8. **Récits de chantier et de déroulé en grille** au lieu d'une séquence au défilement : d09, d15.
9. **Surreprésentation d'un segment** (annexe, garage) : d04, d02.
10. **Coordonnées cassées** (téléphone sur 4 lignes) : d01.

## 3. Règles générales pour l'agent v3

**R1. Les services d'abord.** Dès les deux premiers écrans, l'accueil présente les services du métier.
- Ce sont les segments de `fiche-metier.json`, groupés en catégories cohérentes avec le métier.
- Le nom de chaque service est le plus grand texte de son bloc ; la description tient en une ligne au plus, en texte secondaire.
- Chaque service mène à sa page.
- Le concept de la direction (un cas, une matière, une coupe, un avant-après) peut ouvrir ou illustrer, mais il retombe ensuite sur cette liste classique.
- Aucune entrée principale par matière, par cas unique ou par sous-segment.
- La navigation contient « Services » ou son équivalent métier.

**R2. Une hiérarchie stricte et peu de texte.**
- Par écran : un titre principal, au plus un sous-titre, un appel à l'action primaire et au plus un secondaire.
- Au premier écran : au plus 3 images et au plus 2 niveaux de titre.
- Sont proscrits : les numéros de carte (01, 02…), les compteurs décoratifs (« 5 types de travaux », « 6 métiers »), les libellés descriptifs sur les vignettes et les redites du nom de l'entreprise ou du dirigeant (le nom apparaît une fois par écran).
- Chaque phrase doit apprendre quelque chose au visiteur, sinon on la retire.
- Le corps de texte fait au moins 16 px et les textes alignés sur une grille.

**R3. Un credo suggéré, pas énoncé.**
- La signature s'exprime en majeur une seule fois, au héros ou dans une section, puis en échos discrets : forme, cadrage, couleur, motif.
- Elle ne devient jamais un titre explicatif (« une matière à la fois ») ni une mécanique répétée sur chaque section.
- Un même procédé interactif sert au plus deux fois par page.

**R4. Toute interaction justifie sa place.**
- Une interaction révèle une information nouvelle : un détail, une comparaison, une étape, un prix, un délai.
- Un survol ou un clic qui ne fait que surligner est interdit.
- Pilotage au défilement : le déclencheur et le visuel qu'il change sont visibles ensemble, à 1440×900 et à 1366×768 (visuel collant à côté des déclencheurs, ou déclencheurs posés sur le visuel). Jamais de liste de déclencheurs sous une image qui sort de l'écran.
- Les sélecteurs de besoin (« Vous avez… ») avancent seuls toutes les 4 à 6 s, s'arrêtent au survol ou au focus et sont désactivés en mouvement réduit.
- Un schéma interactif naît de la photo (la photo se change en schéma au défilement), avec les zones actives posées sur le schéma.
- Une animation spectaculaire (dépliant, volet) doit servir la lecture ; sinon on la retire.

**R5. Les séquences au défilement.**
- La progression d'un chantier est faite d'images superposées dans un cadre collant, qui évoluent au défilement, avec une annotation par étape sur le côté. Jamais de grille 2×2 de phases.
- Le déroulé de travail est un flux lisible, avec un appel à l'action sur l'étape de premier échange.

**R6. Des pages intérieures structurées.** On les lit de haut en bas, en sections distinctes : fond ou espacement marqué, intertitre explicite.
- Page réalisation : en-tête avec le nom de la réalisation et le service en grand, plus un lien vers la page service ; le contexte en 2 à 3 phrases ; les travaux réalisés ; une galerie ordonnée ; des réalisations liées ; un appel à l'action.
- Page service : ce que c'est ; pour qui et pour quels projets ; le déroulé ; les réalisations liées ; les questions fréquentes si la matière existe ; un appel à l'action.
- Jamais deux colonnes de texte qui défilent l'une contre l'autre. Une colonne collante ne porte que l'essentiel : service, lieu, appel à l'action.
- Pas de page « photos partout, presque pas de texte ».

**R7. Des galeries et listes de réalisations lisibles.**
- À l'accueil : une ligne défilante (scroll-snap, boutons précédent et suivant) ou une grille régulière de 3 à 6 réalisations.
- Seul le nom du chantier est visible, avec le service et la commune en petit. Le détail va sur la page de la réalisation.
- La galerie a un rythme soigné (tailles alternées et cadrages cohérents, pas une mosaïque brute).
- Un registre ou une liste complète reste lisible : colonnes nommées, tri ou filtre par service.

**R8. Une finition professionnelle.** Un site n'est jamais « cru ».
- Du relief : plans de fond, alternance de sections claires et foncées, matière, ombres ou superpositions maîtrisées.
- Des sections visuellement distinctes et des images bien cadrées.
- Les schémas et illustrations sont de qualité professionnelle (traits réguliers, échelle cohérente, typographie soignée) ou absents. Jamais de croquis tracé à la main par-dessus une photo, ni de pictogrammes naïfs.
- L'effort ne se concentre pas sur l'animation signature au détriment du reste : chaque section est aussi finie que le héros.

**R9. Des coordonnées sur une ligne.** Téléphone, e-mail et adresse ne se coupent jamais au milieu (`white-space: nowrap` pour le téléphone, `overflow-wrap` maîtrisé pour l'e-mail).

**R10. Représenter tout le métier.**
- Le héros et les réalisations mises en avant couvrent plusieurs segments de la fiche.
- Un segment ne domine jamais la page (pas « tout sur l'annexe et le garage »).
- Un cas peut illustrer le site, il ne le remplace pas.

**R11. Aucun libellé mécanique.** Pas d'annotations techniques sans valeur pour le client (« pignon bâché ») ni d'étiquettes qui décrivent l'image. Une légende dit ce que le visiteur gagne à savoir, sinon on l'omet.

**R12. Vérifier par un test de lecture en 5 secondes.** À chaque gabarit, le jury répond à partir des captures :
1. Que fait l'entreprise ?
2. Quels sont ses services ?
3. Comment la contacter ?

Si l'une des réponses demande un effort, c'est un défaut F1 d'usabilité.

## 4. Référence positive

d07 « Maison en coupe » est le modèle : un concept fort qui sert la présentation des services au lieu de la remplacer. d15 et d14 ont de bonnes mécaniques : le panneau de services collant qui s'allume au défilement, et le sélecteur de besoin.
