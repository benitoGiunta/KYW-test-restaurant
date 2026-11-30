# Audit Hallmark · Oh Happy Food · 2026-11-30

**Source** : https://oh-happy-food.odoo.com (Odoo Website), 10 pages sauvegardées dans `data/restaurants/oh-happy-food/site-actuel/` + captures. `sloplint --before` : 79 FAIL, 62 REFLEX, 63 WARN (journal `.hallmark/before.txt`, avant rendu, CSS externe absent : les tells de rendu sont lus sur la capture pleine page).

**Genre inféré** : playful (ateliers pour enfants et familles, cuisine santé), pas un restaurant : activité d'animation culinaire de Gwen (ateliers, teambuilding, stages, traiteur). Pas de carte ni d'horaires.

## Lecture en quatre lignes
1. Pour : faire connaître Gwen et déclencher un contact (formulaire, téléphone) pour un atelier, un teambuilding ou un stage.
2. Reste : la philosophie (4 phrases), les 4 services, les photos de plats, la palette vert pomme et jaune-vert, la forme ondulée autour de l'assiette.
3. Se lit généré : gabarit Odoo « hero, 3 cartes, galerie » (8), cartes avec ombre (4), sections de 24 px (78), photos 95 % de la page (83), carrousel de grille de photos sans légende.
4. Cassé : bandeau « retours gratuits et expédition », boutique vide, /recettes en 404, coordonnées modèle Odoo (info@yourcompany.example.com, +1 650 555 0111), images non chargées (76), pas de meta description (F23).

## Structure d'origine
Pages : /, /about-us, /our-services, /ateliers, /teambuilding, /ateliers-extrascolaires, /stages-pour-enfants, /agenda, /contactus, /shop (vide), /event. Nav : Accueil, Services, Agenda, À propos, Contact, Boutique, Événements + bouton « Contactez-moi », recherche, panier. Hero : bandeau ondulé puis « Ma philosophie » et assiette de légumes en forme organique, posture calme. Pas d'animation au scroll. Mobile : empilé. Copie : 1re personne, chaleureuse.

## Findings par tier
- Floor : 76 images qui ne chargent pas, 34 (overflow), F23 meta description absente.
- Reflex : 26b états actif/désactivé absents, 39b contrôles hors 44-52 px, 44a/44c hero bas et trop long, 49b liens qui passent à 2 lignes à 320, 59 espaces de sections trop faibles, 78 titres de section à 24 px, 83 photos 95 %.
- Finish : F1 guillemets droits, F2 points de suspension, F21 sauts de niveaux (h2 puis h5).
- Jugées : 8 gabarit, 54 labels, 58 mots par écran (81 à 86), 77 sections (2), 85 bandeau hors sujet.

## Axes d'amélioration
Peu coûteux : meta description, `lang`, typographie, titres. Moyens : hiérarchie de titres, suppression des bandeaux et de la boutique vide. Seul le mode full règle : système visuel (papier, carton, bord déchiré), composition des sections, rythme et échelle.
