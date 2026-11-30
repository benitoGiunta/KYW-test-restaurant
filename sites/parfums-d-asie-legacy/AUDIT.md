# Audit Hallmark · Parfums d'Asie · 30/11/2026

**Source** : https://www.parfums-dasie.be (one-page Bootstrap/jQuery, © 2017), HTML sauvegardé et captures dans `data/restaurants/parfums-d-asie/site-actuel/`. **Genre inféré** : atmospheric (salle sombre brun et noir, lanternes rouges, restaurant du soir et de quartier ; thème dealt Darkroom).

**Lecture en quatre lignes**
1. Pour quoi : venir manger chinois ou thaï à Namur-Salzinnes ; action unique : réserver (téléphone 081 73 88 22) ou commander en ligne.
2. Ce qui reste : photo de salle aux lanternes, carte numérotée de 116 plats avec prix, menus et lunch, horaires 7 j sur 7, coordonnées.
3. Ce qui se lit généré : FAIL 34 (scroll horizontal), 40 (contraste), 44d, 48 (couleurs en ligne), 58 (190 mots par écran), 76 ; REFLEX 26b, 39b, 44a, 44c, 59, 75, 77, 78.
4. Cassé : `$(...).backstretch` jette au chargement, polices en http (contenu mixte), images absentes (logo_ry1, bg1), titre d'onglet sans description, formulaire vers `validatie_nl.php`.

**Structure d'origine** : une page ; nav Home, À la carte, Photos, Réserve, Contact + Facebook ; hero plein écran (titre serif espacé, adresse, téléphone, bouton rouge « commander en ligne ») ; accueil d'une phrase ; carte en modales par catégorie ; carrousel de témoignages (vide) ; photos en lightbox ; formulaire de réservation ; contact et carte Google. Animations : fadeInRightBig, owl-carousel, backstretch. Mobile : colonnes Bootstrap, débordement. Copie : minimale, aucune description de plat.

**Findings** (détail : `.hallmark/before.txt`, 20 FAIL, 9 REFLEX, 3 WARN) : Floor 34, 40, 44d, 48, 58, 76, render ; Reflex 26b, 39b, 44a, 44c, 59, 75, 77, 78 ; jugées : 8 (gabarit hero + sections), 54 (casse), 63 aucune, 83 (photos de salle uniquement), 85 absent.

**Axes d'amélioration** : peu coûteux (titre, lang, polices locales, https, gutter) ; moyens (carte lisible, menus structurés, horaires en liste) ; seul le full règle le système typographique et la composition.
