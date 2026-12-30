# Chez Rouge · raw-skills · direction (phase 1, 30/12/2026)

Méthode : `website-art-direction` (SKILL.md lu dans `agents/variante-raw-skills/skills/`, l'installation dans `~/.claude/skills` a été refusée par le mode auto ; skill appliquée à la lettre depuis le dépôt). Les étapes « demander / attendre l'approbation » sont remplacées par une décision écrite (consigne : ne poser aucune question).

## 1. Cadre
- Site : Chez Rouge, bistrot de quartier, rue Saint-Jean 7, Namur. 4 pages + 404 : accueil, carte, maison, infos.
- Public : Namurois du quartier, lecteurs du Vif Weekend / Gault&Millau qui cherchent la carte, les horaires et une table.
- Décision : quel objet réel du lieu devient le système graphique (R1).
- Contraintes : faits uniquement depuis `donnees.json` ; photos du dossier seulement ; sans JS ; 390 et 1440 px.

## 2. Preuves (inventaire)
- `photos/` : 20 fichiers (dessin de façade, logo, scan presse, 17 photos professionnelles reprises de Gault&Millau et du Fooding). Autorisation d'usage à obtenir (hors site).
- `site-actuel/` : one-page Squarespace, logo manuscrit rouge, typo mono, dessin au trait de la façade, carte en onglets.
- `dossier.md` : décor (banquette en bois, bardage rétroéclairé, chaises d'écolier, cuisine ouverte) ; matière visuelle seulement.
- Manque : aucune photo de la salle vide, aucun avis client, note publique inconnue.

## 3. Audit (observations / hypothèses)
Observations
- O-a : le rouge est partout et c'est le nom : store rouge (07), chaises et tables de terrasse rouges (07), table laquée rouge des photos de produit (16, 21, 23), filet rouge des assiettes (11, 12, 13), logo rouge (05).
- O-b : le restaurant a sa propre **feuille de menu imprimée** : papier blanc, logo rouge, dessin au trait de la façade, « Bistrot de quartier » (visible en entier sur 16, en partie sur 11, 13, 23).
- O-c : la vaisselle est une assiette blanche à **double filet rouge** (12, 13), ovale sur 16 et 23.
- O-d : le site actuel est presque vide (pas de photo de plat ni de salle), typo mono, carte lisible.
- O-e : photos homogènes (même photographe, lumière douce, vues plongeantes, bois chaud ou rouge laqué).
Hypothèses
- H-1 : un visiteur doit sentir « bistrot de quartier contemporain » avant « gastronomie » : le papier, le trait et le rouge le disent mieux qu'un noir luxueux.
- H-2 : la carte (14 lignes) tient sur une seule feuille : c'est la forme naturelle de ce restaurant.

## 4. Trois directions (chacune sur un objet réel nommé)
1. **La feuille de menu** (photo `16-plat-asperges-menu-fond-rouge.jpg`, aussi 11, 13, 23). Le papier blanc posé de biais sur la table rouge. Système : feuille de papier inclinée (cadre), trait noir de la façade (illustration et plan), double filet rouge (séparateur et masque d'assiette), table rouge laquée (fond de scène). Risque : effet « collage » si la feuille est répétée sans variation.
2. **Le store rouge** (photo `07-facade-terrasse.jpg`). Le lambrequin rouge à lettrage blanc devient en-tête, bandeaux et titres. Risque : un store rouge appartient à mille bistrots ; le système se réduit à un bandeau.
3. **L'assiette à double filet** (photos `12-plat-frites-allumettes.jpg`, `13-table-plat-salade.jpg`). Cercles concentriques rouges comme masques, compteurs, puces. Risque : vaisselle de bistrot générique ; lisibilité de la carte en cercles faible.

Élimination : la direction 2 pourrait servir à un autre restaurant (store rouge banal) ; la direction 3 seule aussi (assiette de brasserie standard).

## 5. Choix motivé : 1. La feuille de menu
| Critère | Feuille | Store | Assiette |
|---|---|---|---|
| Singularité (propre à Chez Rouge) | forte : leur papier, leur dessin, leur logo | faible | faible |
| Faisabilité avec les photos | 16 la montre en entier, 04 fournit le trait | 07 seule | 12, 13 |
| Lisibilité de la carte | maximale : la carte EST la feuille | moyenne | faible |
| Système de composants (R1) | feuille, trait, double filet, table rouge | bandeau | cercles |

Concept en une phrase : **« Chez Rouge pose sa feuille de menu sur la table rouge : le site est cette feuille, avec la façade dessinée au trait et le double filet des assiettes. »**

Objet directeur : la feuille de menu imprimée de Chez Rouge, fichier `data/restaurants/chez-rouge/photos/16-plat-asperges-menu-fond-rouge.jpg` (visible en entier, en héros de la page carte). L'assiette à double filet (12, 13) est intégrée comme composant secondaire.

## 6. Exécution (Refero)
Refero non téléchargé (téléchargements du socle D refusés par le mode auto dans cette session). Références d'exécution retenues de mémoire de métier : menus imprimés de bistrots (papier, mono, filets), affiches au trait. À reprendre en phase 2 si les téléchargements sont autorisés.
