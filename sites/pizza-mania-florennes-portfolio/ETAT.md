# ETAT : pizza-mania-florennes-portfolio (phase 1 sur 3, 11/12/2026)

## Fait
- Gabarit **affiche** choisi (matrice dans DESIGN.md), copié par tar sans photos ; package renommé.
- `src/data/site.ts` réécrit depuis donnees.json : carte 75 lignes (10 rubriques, coquilles corrigées, prix « 12,50 € »), Mini Mania,
  horaires 17h30-22h x 7, 4 avis Takeaway réels, note 4,5/92, logo. `placeholder: true` : seulement la définition du nom.
- Pages : accueil (hero, définition + logo, empile, bento, horaires, étapes, tour du monde, visite), carte, commander
  (remplace à-emporter + réservation, supprimée), avis (remplace histoire), 404. Header (La carte, Avis, Commander, Takeaway), footer, JSON-LD adaptés.
- Plat SVG redessiné (pizza la Mania, 5 couches), favicon, og.jpg, logo WebP. CSS ajouté en fin de base.css.
- Build OK : `scripts/q.sh pm-build node scripts/build-site.mjs sites/pizza-mania-florennes-portfolio` (5 pages) ; dist/ généré.

## Reste (phases 2 et 3)
- QA navigateur (shoot, audit, clics réels d'en-tête, capture du bas de page 1440) : rien n'a été regardé visuellement.
- Vérifier : bande « tour du monde » (cartes sans image, driver galerie, hauteur épinglée), plan SVG, contrastes (texte crème sur vert), mobile 320/360/390,
  titre « 4,5 sur 5 » en 3.2rem, pastille d'ouverture (Intl Europe/Brussels), `data-claque` sur `.liste-prix`.
- Animations propres au site non faites (le moteur du gabarit tourne tel quel).
- RAPPORT.md à écrire en fin de passe ; `pnpm index` + commit + `dist/` non faits dans cette phase.

## Décisions / hypothèses
- « Pizza Maredsous et jambon » : le site client écrit « Maredsous Sp » (sens inconnu), nom neutralisé. « Pizza proscuitto » corrigée en prosciutto.
- Badges végé (Margherita, parmigiana, végétarienne, 4 fromages) et épicé (texane, jalapenos x2) déduits des ingrédients.
- Étapes livraison / emporter déduites de « commande via Takeaway, livraison et emporter » ; aucune zone ni frais inventés.
- `gabarits/UTILISATION.md` (protégé) : à mettre à jour par la session mère : affiche : makimono, incorrect, pizza-mania-florennes.
- Drivers `drivers.ts` contiennent encore un commentaire « Réserver une table » (sans effet).
