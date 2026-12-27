# Raw skills · phase 2 sur 3 : mouvement, interactions, mobile, livraison

Lis `commun.md`, `regles.md`, puis `ETAT.md` et `DESIGN.md` du site. La phase 1 est faite : ne la refais pas.

1. **Mouvement signé (R10)**, avec Emil Kowalski : emil-design-eng, improve-animations, choreograph, fix-layout-shift. À produire :
   - une séquence d'entrée ;
   - une révélation au défilement liée à l'objet ;
   - une interaction signature tirée du concept ;
   - une transition de page **avec élément partagé** (`view-transition-name` sur le titre ou l'image de tête, 400 à 700 ms, sans superposition illisible) ;
   - des survols qui changent au moins 2 propriétés (forme, pas seulement couleur) sur tous les liens, pied du restaurant compris. Le pied KYW reste intact.

   Tout se coupe sous `prefers-reduced-motion`. Pas de boucle infinie.
2. **Navigation et action (R16)** :
   - un appel à l'action principal par écran ;
   - le numéro en très grand **une seule fois sur le site** ;
   - en-tête sticky avec le logo réel ;
   - pour un restaurant de commande, CTA collant en mobile.
3. **Héros mobile composé (R17)** : à 390×844, la marque, une image et le CTA sont dans le premier écran, et aucun titre n'est coupé au pli.
4. **Liste de livraison (R19)** :
   - og:* avec og:image 1200×630 composée ;
   - favicon et apple-touch-icon ;
   - canonical ;
   - JSON-LD Restaurant, avec seulement les champs sûrs ;
   - 404 de marque propre au site ;
   - polices woff2 de 60 Ko au plus ;
   - images AVIF/WebP.

   Écris `sites/<slug>-raw-skills/verifier-livraison.mjs`, qui sort en code 1 s'il manque un élément dans `dist/<slug>/raw-skills/`, et lance-le après le build.
5. Build qui passe, puis mets `ETAT.md` à jour. Ne lance pas de captures complètes : l'agent « captures » s'en charge.
