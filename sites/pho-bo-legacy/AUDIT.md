# Audit Hallmark · Phở Bo · 2026-12-01

**Source** : https://www.phobo.be (WordPress, WooCommerce, thème Flatsome, plateforme Order & Eat), HTML sauvegardé dans `.hallmark/site-actuel/index.html`, captures `data/restaurants/pho-bo/site-actuel/`. Genre inféré : playful (street food, snack, famille ; le thème dealt est Halftone). Rendu du HTML d'origine : `.hallmark/before.txt` (183 FAIL, 106 REFLEX, 8 WARN ; le CSS externe ne charge pas hors ligne, le rendu est un repli).

## Lecture en quatre lignes
1. **Pour quoi, l'action unique** : commander à emporter (bouton « Commandez maintenat » vers /shop/).
2. **Ce qui reste** : logo script rouge, rouge cerise sur crème, grille de huit rayons, détourés de plats cohérents, adresse et téléphone en évidence, horaires en pied.
3. **Ce qui se lit généré** : titre générique centré, grille de vignettes sans texte (gate 8), pure #fff partout (7a), aucun :active (26b), contrôles de 39 px (39b), hero qui finit à 107 px (44c), photos à 49 % de la page (83).
4. **Ce qui est cassé** : faute « maintenat », « spécialistés », « pâte de riz » ; flocons animés par-dessus le contenu ; bandeau « fermés maintenant » qui masque la grille ; défilement horizontal à toutes les largeurs (34) ; Coca-Cola en vignette « Boisson ».

## Structure d'origine
Pages : accueil, /shop/, huit catégories, CGV, confidentialité. Nav : « Home | Menu », logo centré, recherche, compte, panier. Pied : coordonnées, numéro d'entreprise, e-mail personnel (non repris), horaires, paiements, mention Order & Eat. Hero : titre condensé rouge, adresse, téléphone, bouton, assiette rognée (Counter). Animation : flocons. Images : huit visuels de rayon détourés. Mobile : burger, panier, correct. Copie : anglais pour la baseline, français pour le reste, fautes.

## Findings par tier (extraits de before.txt)
- **Floor** : 48 (littéraux couleur), 34 (overflow-x), 7a (#fff/#000), 10a (transition de largeur), 19 (tiret dans la copie).
- **Reflex** : 24b, 26b, 39b, 44c, 49b, 59, 71, 83, 7b.
- **Finish** : F1 (apostrophe droite), F3 (pas de text-wrap: balance), F21 (h2 puis h6 vide).
- **Jugées (gates § 5)** : 8 (hero, grille, CTA), 54 (faute dans le bouton), 58 (copie), 77 (deux sections), 83 (photos).

## Axes d'amélioration
Faible coût : fautes, :active, contrôles 48 px, apostrophes. Moyen : hiérarchie carte, horaires en Schedule. Seul full règle : tout le système (type, couleur par jetons, surfaces, composition des rayons en liste avec prix).
