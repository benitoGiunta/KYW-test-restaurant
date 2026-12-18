# Audit Hallmark · Brasserie 126 · 18/12/2026
Source : site-actuel/page.html (Resto1Click, one-page Astro, + /privacy), captures desktop et mobile ; sloplint --before : 39 FAIL, 8 REFLEX, 5 WARN (.hallmark/before.txt).
Genre inféré : atmospheric (fond nuit, cocktails, soirées au chalet).

**Lecture en quatre lignes**
1. Pour quoi : réserver par téléphone et connaître les horaires (aucun module en ligne).
2. Reste : nom, baseline, texte de présentation, horaires, adresse, téléphone, e-mail, Facebook, lien Maps, route /privacy.
3. Se lit généré : couleurs en littéraux dans le HTML (48), tirets dans la copie (19), paragraphe de hero de 107 mots (58), chiffre décoratif « 01 » (82), capitales espacées (54), pas de focus (26a).
4. Cassé : défilement horizontal à 320 à 768 px (34), contraste 3,55:1 sur les titres de section (40), texte collé au bord à 1920 (44d), bandeau de statistiques qui masque le bas.

**Structure d'origine** : une page, nav pilule « Brasserie 126 / Contact », hero scindé texte/photo, bloc rose plein écran répétant le texte, bloc Contact et Horaires, pied « Créé avec Resto1Click », bandeau de consentement. Une seule photo (851 × 315, charcuterie et verre de vin). Aucun carrousel.
**Findings par tier** : Floor 19, 26a, 34, 40, 44d, 48 ; Reflex 77 (section mince), 58 ; jugées : 54, 63, 82, 85 présentes (capitales espacées, numéro décoratif).
**Axes** : coût faible = tokens, focus, dvh, copie ; full = recomposition, hiérarchie, photo en duotone, horaires en Schedule.
