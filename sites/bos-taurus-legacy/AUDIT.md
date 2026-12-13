# Audit Hallmark · Bos Taurus · 2026-12-13

Source : https://www.bostaurus.be (Zenchef, rid 376775), HTML sauvegardé `data/restaurants/bos-taurus/site-actuel/page.html` et captures. Genre inféré : **atmospheric** (salle sombre aux boiseries cuivrées, soirée seule, viande maturée) ; editorial écarté, la matière est la lumière des lampes.

## Lecture en quatre lignes
1. Pour quoi : réserver une table du soir (bouton et widget flottant Zenchef).
2. Ce qui reste : les photos professionnelles, la carte du moment, les suggestions, les horaires, le texte d'accueil.
3. Ce qui se lit généré : gabarit Zenchef générique (gate 8), `#fff` pur et `#333` en dur (7a, 48), 1071 mots visibles (58), tirets dans la copie (19), apostrophes droites (F1).
4. Ce qui est cassé : bandeau cookies plein écran bloquant au premier affichage, carte en deux PDF, page de 3,9 Mo, h2 suivi de h5 (F21), pas de reduced-motion (27).

## Structure d'origine
One-page : hero photo, menu Photos / Carte du moment / Suggestions du moment / Accès-contact, boutons Réserver et Bons cadeaux, sélecteur de 12 langues, widget flottant. Pages internes : /photos/, /informations-contact/, /bons-d-achats/ (vide), mentions légales, accessibilité. Animations : parallaxe légère des photos. Mobile 375 : non rendu ici (capture `mobile-haut.png` du dossier seulement). Copie : paragraphe d'accueil conservé mot pour mot.

## Findings par tier (`.hallmark/before.txt`, 43 FAIL, 12 REFLEX, 10 WARN)
- Floor : 7a pur #fff (x10), 19 tiret, 27 sans reduced-motion, 34 sans overflow-x clip, 48 couleurs en dur (x29), 63 point médian dans la mention cookies.
- Reflex : 12 easing à dépassement (tippy), 24b marges hors échelle, 26b pas de `:disabled`.
- Finish : 49 libellés cliquables longs (cookies), 58 trop de mots, F1 guillemets droits, F21 h2 puis h5.
- Jugées § 5 : 8 gabarit Zenchef, 58 (densité), 63, 85 (pas de newsletter, bien).

## Axes d'amélioration
Faible coût : tokens teintés, typographie, hiérarchie des titres. Moyen : carte HTML au lieu de PDF, un seul reveal. Seul full règle : la composition (hero sur photo plein cadre floue sous cookies, gabarit Zenchef).
