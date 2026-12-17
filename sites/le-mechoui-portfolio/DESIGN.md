# DESIGN — Le Méchoui, variante portfolio (gabarit « Guinguette » adapté)

## Choix du gabarit
Dossier : cuisine marocaine halal de quartier, carte longue (59 plats, prix), commande Takeaway.com sans réservation de table, 2 fichiers photo (un bandeau de banque d'images et un logo), aucune histoire, équipe ni horaire. Contrainte dominante : zéro photo exploitable, donc un gabarit qui tient sans photographie.

Notes sur 5 (positionnement / ambiance / contenu disponible / carte longue / réservation / signature) pour les gabarits plausibles :

| Gabarit | Pos. | Amb. | Contenu | Carte | Résa | Signature | Total | Remarque |
|---|---|---|---|---|---|---|---|---|
| guinguette | 4 | 4 | 4 | 5 | 4 | 4 | 25 | objets au trait et cartes saisissables, carte blanche en lignes pointillées ; déjà non utilisé |
| ardoise | 4 | 3 | 4 | 5 | 3 | 3 | 22 | carte longue, mais déjà trois restaurants |
| encre | 3 | 3 | 4 | 5 | 4 | 3 | 22 | typographique, déjà deux restaurants |
| braise | 4 | 4 | 2 | 3 | 3 | 5 | 21 | le feu convient aux grillades, mais la signature « cuisson » exige un plat photographié ; déjà utilisé |
| cahier | 2 | 3 | 2 | 3 | 3 | 3 | 16 | exige origine des produits et menu du jour |
| collage, journee, velours | 1 à 2 | | | | | | < 18 | scène, plusieurs services ou fine dining : hors sujet |

Décision : **Guinguette**. Ses images sont des dessins au trait redessinables (pas des photos), sa carte blanche porte 59 lignes avec prix, sa familiarité (« les coudes sur la table ») convient à un restaurant de quartier, et il n'a encore servi à aucun restaurant. Limite connue de la fiche : 12 photos attendues pour la table ; remplacées ici par 12 cartes-plats (voir ci-dessous).

## Concept Card
- Idée : la nappe d'une table marocaine : thé, tajine, lanterne, brochette, citron confit dessinés au trait ; cartes de plats posées en désordre et déplaçables ; zellige en filigrane.
- Verbe de motion : rebondit (hero et boutons seulement), hérité du gabarit. Les animations avancées sont pour les phases 2 et 3.
- Signature : « La table du Méchoui », 12 cartes-plats (nom et prix réels de la carte) que l'on attrape et déplace, avec 3 objets au trait.

## Système (écarts au gabarit)
- Palette : lin chaud `#F3E9D6`, terre cuite `#E8683A` (surfaces, trait ; texte encre dessus), terre cuite encre `#B8481E` (texte ≥ 1,75 rem), bleu majorelle sourd `#1F4E8C` (bandes ; texte lin dessus), safran `#F0B93A`, encre `#1F1A17`. Les noms de tokens (`--c-corail`, `--c-canard`, `--c-paille`) sont conservés pour ne pas toucher au CSS du gabarit. Contrastes à mesurer en phase 3.
- Typo : Zodiak (titres) et Satoshi (texte), inchangées.
- Objets au trait redessinés dans `Objet.astro` : tajine, brochette, verre à thé, théière, lanterne, citron (même viewBox et trait 2,4 px).
- Composant ajouté : `.motif` (carte-plat) : tuile colorée à motif zellige en SVG data URI, objet au trait centré, prix en pastille. Remplace `img` dans `.tirage`. Aucune photo n'est inventée.

## Sections
- Accueil : marquee (cuisine, adresse, commande), hero (« Couscous, tajines et grillades », slogan réel « cuisine marocaine, 100 % halal », Commander / La carte, 6 objets), La maison (3 faits), La table (12 cartes-plats), Le menu (Entrées, Couscous, Tajines, Grillades avec prix), Avis (4 extraits Takeaway réels, notes Takeaway 5/5 sur 752 avis et Tripadvisor 3,8/5 sur 46 avis), manifeste, Pratique (adresse, téléphones, horaires à confirmer, itinéraire).
- La carte : 7 catégories, 59 plats, notes réelles (garniture des grillades).
- La maison : faits prouvés, valeurs (100 % halal…), mention « à fournir par le restaurant » pour l'histoire et l'équipe.
- Commander : bouton vers le site de commande, téléphone, adresse, itinéraire. Pas de formulaire, pas de e-mail.
- 404.
- Retirées : Terrasse, À emporter (pages d'exemple du gabarit, sans matière), Réservation (pas d'outil), Équipe, carte d'exemple, avis d'exemple.

## Adéquation estimée : 68 %
1. Carte complète et prix réels, rendus lisiblement (+).
2. Ton, couleurs et objets du Maghreb, sans photo (+, mais ambiance plus illustrée que photographique).
3. Honnêteté des données : horaires, histoire, équipe, e-mail inconnus et signalés.
Limites : aucune photo de plat ni de salle (à fournir par le client ou photos libres en phase suivante), horaires inconnus (le bandeau « ouvert / fermé » du gabarit est neutralisé), pas de descriptions de plats.
