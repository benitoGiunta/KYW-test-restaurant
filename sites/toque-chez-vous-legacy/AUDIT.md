# Audit Hallmark · Toque & Chez Vous · 2026-12-01

Source : toquechezvous.com (one-page WordPress, capture du 01/12/2026), `data/restaurants/toque-chez-vous/`. Genre inféré : atmospheric (fond noir, photographie de plats sous lumière basse), le thème dealé fixant ensuite le genre.

## Lecture en quatre lignes
- Pour quoi : un chef privé à domicile et traiteur premium ; l'action unique est la demande de devis (formulaire Fillout), pas une réservation de table.
- Reste : photographie professionnelle cohérente, noir et rose, serif d'affichage, parcours de devis clair, mobile propre.
- Se lit généré : dégradés violet-rose en `:root` (WordPress, gate 2a), `#fff` pur (7a), italique sur un mot dans un titre roman (38i, Floor 3), eyebrows en capitales espacées (54, 67), trois cartes photo puis CTA (8), 657 mots (58), 10 sections (59).
- Cassé : `<title>` = « WordPress » ; anneaux de focus à 1,0 à 1,7:1 (26a) ; menus en PDF ; aucun prix ; aucun avis.

## Structure d'origine
Pages : une seule (`/`), ancres #prestations, #menus, #cadeaux, #salle, #chef. Nav : Prestations, Menus, Carte cadeau, La Salle, Le chef + bouton « Demander un devis ». Ordre : bandeau fêtes, hero poster (photo de la sauce versée, texte à gauche), Prestations (3), Formules (3, PDF), Carte cadeau Toque Box, Comment ça se passe (4 étapes), En cuisine (3 photos), La Salle sur Demande, Le chef, Devis, pied. Animations : WebGL (ogl) à confirmer, reveals. Mobile 375 : burger, propre.

## Findings (before.txt : 74 FAIL, 12 REFLEX, 11 WARN, dont beaucoup viennent du CSS WordPress)
- Floor : 2a dégradés, 7a blanc pur, 26a focus, 38i italique, 54/67 eyebrows.
- Reflex : 8 gabarit hero + 3 cartes + CTA ; 49 libellé long « Votre devis en quelques clics » ; 58 mots ; 59 sections ; F20 formules orpheline ; F21 h2 puis h5.
- Jugées (gates.md § 5) : 6b, 8, 9, 23, 29, 44, 54, 58, 63, 66, 69, 77 à 85 : notées au passage, pas toutes pesées en phase 1 (budget de réponses).

## Axes d'amélioration
Faible coût : title, focus, tokens, apostrophes. Moyen : composition des sections, libellés de boutons. Seul le full règle : le gabarit de séquence et le système typographique.
