# DIRECTION · La Dolce Vita (Wépion) · raw-skills

Skill : `website-art-direction` (harnais figé). Faits : `donnees.json` seulement ; photos, site actuel et dossier = matière visuelle.

## Cadre
Site vitrine 4 pages + 404 (accueil, carte, la maison, infos). Public : familles et couples de Namur et de la vallée de la Meuse, clients de passage sur la chaussée de Dinant. Décision : quel objet du lieu devient le système graphique. Réservation réelle : téléphone uniquement.

## Audit
Observations (photos) :
- 02 : façade blanche, **enseigne en drapeau** bleu nuit à fond plat, filet blanc intérieur, disque crème aux couverts (logo), lettrage minuscule arrondi « la dolce vita », ligne capitale « RESTAURANT 081 85 54 20 », suspendue à une potence métallique ; jardinières de géraniums rouges.
- 01 : même façade le soir, terrasse couverte, parasols noirs. 07 : terrasse de jour sur pavés.
- 03 : néon blanc manuscrit « la dolce vita » sur mur végétal. 04/05/06 : salle au mur vert olive, bois blond, banquettes noires, branches de cerisier roses, chariot à vins et ardoise.
- 08 à 13 : plats photographiés en lumière naturelle sur bois ; 09 et 10 dans des **assiettes en faïence bleue peinte**. 12 : margherita napolitaine en couleur (meilleur produit). 14 : geste de la pâte, portrait 607 px (petit).
- 99 : logo = disque crème, cuillère et fourchette en négatif.
- Site actuel : Next.js, héros vidéo, palette sombre ; bandeau cookies sur le héros (point faible noté dans donnees.json).
Hypothèses : le bleu nuit de l'enseigne et le crème du logo sont la vraie identité ; le néon est le décor « photo » de la salle ; le public cherche d'abord la carte et le numéro.

## Trois directions
1. **L'enseigne en drapeau** (02, 99). Le site est une enseigne suspendue : potence, plaque bleu nuit à filet crème, disque-assiette, ligne capitale au numéro. Singulier : l'enseigne porte littéralement le numéro de réservation, qui est le seul canal réel. Système : 4 composants directs. Carte : rubriques en plaques suspendues, lisibles sur crème.
2. **Le néon sur mur végétal** (03). Titres en trait lumineux blanc sur vert profond. Risque : néon manuscrit + mur végétal est un décor répandu (vaut pour beaucoup de bars) ; lisibilité de la carte sur fond sombre ; peu de composants hors titre. Éliminée (pourrait servir à un autre lieu).
3. **La faïence bleue peinte** (09, 10). Marli peint comme cadre et frise. Risque : seules 2 photos la montrent, motif à redessiner (illustration inventée), proche de tout restaurant italien. Éliminée.

## Choix
| Critère | Enseigne | Néon | Faïence |
|---|---|---|---|
| Singularité (ce lieu seulement) | forte : potence + numéro peint | faible | moyenne |
| Faisabilité photos | 02 la montre entière, 99 fournit le disque | 03 seule | 09, 10 partielles |
| Lisibilité carte | plaques sur fond crème | fond sombre | bonne |
| Système de composants (R1) | potence, plaque, assiette, ligne d'enseigne | trait lumineux | frise |
Retenue : **l'enseigne en drapeau**. Concept en une phrase : « À Wépion, la Dolce Vita s'annonce par une plaque bleu nuit suspendue au-dessus de la chaussée ; le site s'accroche à la même potence. »
Objet directeur : enseigne en drapeau, fichier `photos/02-facade-enseigne.jpg` (visible en entier sur la page infos) ; disque aux couverts : `photos/99-logo-cream.png`.

## Exécution (Refero, références embarquées, sans MCP)
Verrous retenus : en-tête qui porte le logo réel ; carte longue à index collant ; une seule scène par écran ; contraste fort bleu nuit / crème ; pas de cartes à ombre. Écarté : héros vidéo (pas de vidéo dans le dossier), mosaïque de photos.
