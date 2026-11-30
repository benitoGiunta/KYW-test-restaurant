# Audit Hallmark · Les Terrasses du Prince · 2026-11-30

Source : http://www.lesterrassesduprince.be (WordPress, thème Poush, jQuery, Swiper), HTML et captures sauvegardés dans `data/restaurants/terrasses-du-prince/site-actuel/`. Le CSS externe n'est pas sauvegardé : `sloplint --render --before` lit le CSS inline de WordPress (186 FAIL, surtout des règles du cœur WP et du constructeur Divi), le rendu est un repli sans polices (WARN render) ; les tells visuels sont lus sur `desktop-haut.png`.

Genre inféré : editorial (brasserie de quartier, cuisine et décor, aucun produit à expliquer).

## Lecture en quatre lignes
1. Pour : réserver une table (Tablebooker, téléphone) et lire la carte ; l'action est dans la nav et la section Réservations.
2. Reste : la photo de la salle au papier peint floral, la baseline « Plaisirs raffinés et convivialité », les routes (carte, job, contact, menu des fêtes), les liens externes.
3. Se lit généré : bulle grise en forme de blob sur le hero (gate 29, 80), pure #fff et #000 (7a, 7b), gradients WP par défaut (2a), trois largeurs de conteneur (F15), popup au premier écran (hero encombré, 44b), carte seulement en PDF.
4. Cassé : logo clair illisible sur la photo, trois adresses e-mail différentes, un seul bloc « section » dans le sens de 77 (landing en bande), nav à six entrées qui passe à la ligne à 1024 px (49b).

## Structure d'origine
Une page d'accueil en one-page (hero photo plein cadre, À propos, La carte, Heures d'ouverture, Réservations, Adresse), plus cinq routes : La carte (PDF), Job, Contact (formulaire), Menu des fêtes à emporter, flipbook des fêtes patronales. Nav : six liens en texte sur la photo. Footer : quatre colonnes (Navigation, Réseaux, Contact, Signature « By Poush »). Animations : Swiper et reveals du thème. Mobile 375 : lu sur `mobile-haut.png`. Copie : courte, correcte, générique (« Découvrez nos délices »).

## Findings par tier
- Floor : 7a/7b couleurs pures, 2a gradients, 34/26a absents du CSS de thème, F15 trois conteneurs.
- Reflex : 24b marges hors échelle, 26b pas de :active/:disabled, 37 sept familles de polices, 49b liens sur deux lignes, 79 vide sous le hero, 83 photos 36 % de la page.
- Finish : F3 pas de text-wrap: balance, F19 quatre graisses, F22 texte justifié sans césure.
- Jugées : 8 gabarit hero + cartes (waive), 9 blob décoratif, 23 popup, 29 halo chromatique, 42 pied à quatre colonnes, 54 eyebrow « Brasserie contemporaine », 58 texte SEO générique, 63 aucun, 77 une seule section, 80 blob dessiné.

## Axes d'amélioration (par coût)
Tokens, polices, états : bas. Popup retiré, carte en HTML au lieu du PDF, nav à une ligne : moyen. Seul le full règle : composition du hero (blob retiré, titre sur la partie calme de la photo), rythme des sections, pied en mast.
