# ANTISLOP : Les Terrasses de Crupet, variante awwwards (copie R&D)

antislop actif : during (consigne de session de la R&D lot 2). Skills : antislop 4.1.4 (@39f240b) avec antislop-ui, -copywriting, -human, -layoutmobile ; frontend-design (anthropics/skills @c82f95b) ; avoid-ai-writing-fr 1.0.0 (@1dac06d).

Design Read : site vitrine de brasserie de village, langage « mur aux miroirs ronds » sur nuit verte, dial ENERGY 3 / RHYTHM 3 / MOTION 2 (voir DESIGN.md, concept A).

## Ce qui a changé
- Boutons : le remplissage cuivre animé (pseudo-élément qui montait) laissait le texte clair sur cuivre à 2,1:1 et, sur la page carte, un survol encre sur vert à 1,2:1 dans le pied. Survol et focus = fond cuivre direct, texte bleu nuit ; bouton plein = fond pierre au survol. Couleurs fixées pour le pied et le menu plein écran.
- Capitales espacées retirées des boutons et de la navigation (classe `.ui`), cliché frontend-design n° 5.
- Bouton « Réserver » de l'en-tête : marge intérieure rétablie (`.nav a` l'écrasait à 4 px).
- Éclat du grand hublot : plus de rotation continue au repos (boucle sans fin), il suit seulement le pointeur.
- Texte réécrit (avoid-ai-writing-fr) : 11 textes. « Trois miroirs, trois façons de s'asseoir » (triade et anaphore) devient « Dehors, en salle ou au comptoir » ; lede et méta de « Le lieu » sans « conviviale et familiale au cœur du village » ; « au rythme des beaux jours » devient « quand il fait beau » ; passifs sans acteur (« Des bons cadeaux sont proposés / peuvent s'offrir ») deviennent « Le restaurant vend des bons cadeaux » ; 404 sans métaphore du miroir ; « dans un nouvel écran » (faux) devient « sur Zenchef ».

## Delivery Gate (rapport complet, preuves)

### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans le HTML construit.
- R-03 PASS : 1440 x 900 et 390 x 844, débordement horizontal 0 ; mur de hublots en bande défilante au téléphone (existant) ; cibles de 44 px et plus.
- R-17 PASS : prix et horaires de la carte réelle uniquement.
- R-18 PASS : aucun avis.
- R-23 PASS : photos et marque du client.
- R-24 PASS : 11 liens internes vérifiés, 0 manquant.
- R-25 PASS : Impeccable après = 0 (4 `low-contrast` avant, 0 après).
- R-26 PASS : Zenchef, `tel:`, `mailto:`, OSM, pages internes ; bouton Menu ouvre et ferme le panneau.
- R-27 N/A : pas de données chargées.
- R-28 PASS : pas de FAQ.
- R-32 PASS : 19/19 éléments tabulés avec focus visible ; menu mobile fermé à Échap (vérifié en Chromium).
- R-33 PASS : modifications dans `src/styles/base.css`, `src/pages`, `src/motion/miroirs.ts`.
- R-34 PASS : variante pierre (carte) vérifiée par Impeccable (0 signalement).
- R-35 PASS : build OK (5 pages), 0 erreur console à 1440 et 390, liens vérifiés par script, menu mobile ouvert / fermé, tabulation vérifiée.
- R-36 PASS ; R-37 PASS (DESIGN.md existant + section anti-slop) ; R-38 PASS.
- R-39 PASS : contrôles natifs, `cursor: pointer`, noms accessibles (aria-label du mur corrigé : « défilement horizontal ») ; plus de mouvement continu au repos ; reduced motion géré par l'engine.
- R-40 PASS : image du hero en `<img>` `fetchpriority="high"`, non lazy, dimensions fournies par `astro:assets`. Lighthouse : non mesuré.

### Bloc 2 : Purpose-Gate
- R-01 PASS (pas de dégradé hors l'éclat, qui est le reflet de la lampe sur le verre) ; R-04 PASS (pas d'icônes) ; R-06 PASS (casse normale) ; R-07 PASS ; R-08 PASS (aucune flèche) ; R-09 PASS ; R-10 PASS (aucun flou) ; R-12 PASS ; R-13 PASS ; R-14 PASS (trois hublots décalés en hauteur, pas de cartes) ; R-19 PASS (iris d'ouverture = un moment orchestré) ; R-22 PASS.

### Bloc 3 : Liveliness
- Dials déclarés, cohérents (poster, mur décalé, données, index, paire asymétrique) ; point focal = grand hublot ; un accent cuivre ; motif = le rond ; Design Read déclaré : oui.

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS ; R-05 PASS ; R-11 PASS (rond pour les images, pilule pour les boutons, angle droit ailleurs) ; R-15 PASS (« Réserver une table », « Appeler le 083 655 111 », « Voir toute la carte ») ; R-16 PASS ; R-20 PASS ; R-21 PASS (sombre = carrelage vert de la salle, raison écrite dans DESIGN.md) ; R-29 PASS ; R-30 PASS ; R-31 PASS.

**Résultat : PASS.**
