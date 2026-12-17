# Audit Hallmark · Pizzeria Treviglio · 17/12/2026

Source : `https://pizzeriatreviglio.be/` (copie HTML et captures du dossier de recherche, 4 pages : accueil, `/menu`, `/about`, `/contact`). Linter : `sloplint --render --before` (journal `.logs/sloplint-before.log`, détail `.hallmark/before.txt`, `before.json`). Le CSS du site d'origine (SPA Astro/Vue, rendu en JavaScript) n'est pas sauvegardé : les captures `site-actuel/*.png` ont servi à lire les tells ; les chiffres du linter portent donc surtout sur le HTML brut et le bandeau cookies.

**Genre inféré** : editorial (restaurant familial, consommation grand public, ton chaleureux), avec l'action « réserver ».

## Lecture en quatre lignes
1. **Pour quoi** : décider de venir manger italien à Flawinne et réserver ou commander par téléphone (action unique : appeler / écrire).
2. **Ce qui reste** : la carte complète avec prix (68 plats), les horaires clairs, la devise « Pizza vera, sapore d'Italia ! », le logo tricolore, le four à bois, les quatre routes.
3. **Ce qui se lit généré** : cartes de verre blanc sur photo de pizza floutée (4, 47), rouge vif unique et icônes dans la nav (30a), étiquettes en capitales espacées partout (54, 67), photo d'ambiance floutée en fond, bandeau cookies au premier écran, héros dont le texte déborde 58.
4. **Ce qui est cassé** : message d'avertissement sans JavaScript (contenu rendu côté client), photos de 300 px étirées en fond, débordements à 320 px, texte collé au bord à 375 px (72), carte Leaflet sans repli, `via.placeholder.com` (47c).

## Structure d'origine
- Pages : accueil, `/menu`, `/about`, `/contact` (+ confidentialité, mentions légales). Nav : Accueil, Notre carte, À propos, Contact et bouton « Commander » (tel). Pied : coordonnées, pages, réseaux, mentions, « Conçu par CyberGlow ».
- Accueil : hero carte de verre (titre, texte, boutons Réserver / Appeler, fiche adresse et statut « actuellement fermé »), spécialités, vidéo « Signature Treviglio », galerie de 8 images, avis, appel final. Carte : 6 onglets, plats en deux colonnes avec pastilles d'ingrédients. À propos : 4 blocs de texte. Contact : formulaire (7 champs), coordonnées, carte.
- Animations : transitions et défilement doux (SPA) ; pas d'animation au scroll à conserver. Mobile 375 : mise en colonne correcte mais textes au bord. Copie : correcte, un peu longue en hero (43 mots).

## Findings par tier (avant)
- **Floor** : 226 FAIL au total, dont 136 gate 48 (couleurs et polices hors tokens), 28 gate 7a, 13 gate 54 (capitales espacées), 9 gate 34 (débordement horizontal), 7 gate 58 (hero trop bavard), 6 gate 44d, 4 gate 67, 4 gate 30a, 4 gate 76.
- **Reflex** : 46, dont 24 gate 24b (espacements hors échelle), 4 chacune pour 72 (texte au bord), 44c (hero court), 39b (contrôles hors 44 à 52 px), 26b.
- **Finish / jugées** (gates.md § 5) : 6b non ; 8 oui (hero, 3 blocs, appel, composition de gabarit) ; 9 oui ; 23 non ; 29 non ; 44 non ; 54 oui ; 58 oui ; 63 oui (« · » dans le hero et le pied) ; 66 non ; 69 oui (adresse et téléphone répétés dans hero, appel final et pied) ; 77-79 oui (pages courtes) ; 80 non ; 81 non (fond photo floué, proche) ; 82 non ; 83 non ; 84 non ; 85 non (pas de newsletter).

## Axes d'amélioration, par coût
1. **Peu cher** : tokens de couleur et de police, étiquettes en casse de phrase, gouttières mobiles, `dvh`, libellés qui ne passent pas à la ligne.
2. **Moyen** : retirer le bandeau cookies du premier écran, hiérarchie des titres, horaires dits une fois et à la fin.
3. **Seulement full** : une composition neuve du premier écran (la carte comme index), une seule matière (parchemin ou lie-de-vin) au lieu de verre sur photo, les photos de 300 px en tirages encadrés plutôt qu'en fond floué.
