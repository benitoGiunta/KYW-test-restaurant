# Audit Hallmark · SVS Avocats · 23/12/2026

Source : http://www.avocats-svs.be/ (`.hallmark/site-actuel/index.html`, `sloplint --render --before`, `.hallmark/before.txt`). Genre inféré : modern-minimal (cabinet sobre, page d'information).

## Lecture en quatre lignes
- Pour quoi : joindre le cabinet (action unique : appeler ou écrire).
- Ce qui reste : le logo, le gris et le carmin, la police Lato, les coordonnées, la liste des trois avocats.
- Ce qui se lit comme un défaut : aucune hiérarchie (77, une seule section sans masse), guillemets droits (F1), pas de description (F23).
- Ce qui est cassé : rien n'est cliquable, second numéro au préfixe erroné, pas d'overflow-x: clip (34), aucune mention ni RGPD.

## Structure d'origine
Une page, sans nav ni pied. Logo centré, deux paragraphes « en reconstruction », liste de coordonnées, liste des avocats. Aucune animation, image unique (logo 141 × 99). Mobile : lisible, non cliquable. 0 lien, 0 champ, 0 script.

## Findings par tier
- Floor : 34. Reflex : 77. Finish : F1, F23 ; 77 WARN (une section) ; police non chargée au rendu (WARN render).
- Jugées : 58 (paragraphe d'attente long), 63 et 69 sans objet.

## Axes d'amélioration (coût croissant)
Liens tel: et mailto: ; description et mentions ; matières (annuaire AVOCATS.BE) ; fiches avocats ; honoraires et aide juridique (information générale). Seul le mode full règle la composition.
