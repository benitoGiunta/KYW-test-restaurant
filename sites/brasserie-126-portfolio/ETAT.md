# ETAT — brasserie-126 · portfolio · phase 1 (construction-1)

## Fait
- Gabarit guinguette copié (sans node_modules, dist, ETAT/RAPPORT/REVUE du gabarit) ; package renommé.
- DESIGN.md (matrice, sections, art direction, adéquation 70 %).
- `src/data/site.ts` réécrit depuis dossier.md / donnees.json : adresse, téléphone, e-mail du site actuel, horaires
  (mar-sam 12:00-14:30 et 18:00-20:30, dim midi, lun fermé), Facebook, histoire (4 paragraphes du site actuel), chalet.
- Pages : accueil, carte, la maison (histoire), terrasse et chalet, réservation (téléphone/e-mail, sans formulaire), 404.
  Page « À emporter » supprimée (+ lien d'en-tête).
- Photos : 1 photo client (charcuterie-vin, 851x315, non agrandie) + 10 photos libres Picsum/Unsplash (placeholder, crédits
  dans `site.ts` `credits` et affichés sur la page la maison), versions carrées dans `public/photos/s/`.
- Favicon « 126 », og.jpg générés. JSON-LD sans geo ni acceptsReservations (inconnus).
- Build OK : `scripts/q.sh portfolio-build node scripts/build-site.mjs sites/brasserie-126-portfolio` → dist/brasserie-126/portfolio/.
  Contrôles statiques : aucun reste du gabarit (potes, chefs, Zenchef), mention « Maquette KYW » et noindex sur chaque page.

## Reste (phases 2 et 3)
- Aucun rendu navigateur vérifié : mesurer hero (h1 « Chez Del et Geo » en 2 lignes), tirage client 851x315 sur la
  page la maison et l'accueil, table à 10 tirages (positions x/y recalculées à la main, risque de trous/chevauchements),
  rail mobile (8 premiers tirages), marquee, 390 px.
- Animations/signature (saisie des objets, table) : héritées du gabarit, non testées.
- Tests réels de clics en-tête et capture du bas de page (leçon commune), audit axe, sloplint.
- RAPPORT.md (placeholders, shoot/audit) en phase 3.

## Décisions et hypothèses
- Malgré l'alerte faillite du dossier, développement demandé par l'orchestrateur : contenu neutre au présent, à valider.
- Nom des hôtes « Del » et « Geo » : tels qu'écrits par le site actuel (pas de noms de famille affichés).
- Aucune note d'avis (Restaurant Guru 4,5/79, resto.be 8,8) affichée : non vérifiée en direct.
- STUDIO126 / KARAOKE126 : cités sans description au-delà du dossier (« cocktails, tapas » au chalet).
- Carte réelle = « repères » sans prix ; carte longue d'exemple conservée, bandeau « exemple » et astérisques.

## Pièges / à signaler
- `gabarits/UTILISATION.md` non modifié (dossier protégé) : ajouter « guinguette | brasserie-126 ».
- Le gabarit guinguette embarquait les photos et textes de Les Potes au Feu : tout a été retiré (grep propre).
- Pas de `playwright install`, aucun serveur lancé dans cette phase (aucun PID à arrêter).

---
# Phase 2 (construction-2) : motion, signature, interactions, mobile, finitions

## Fait
- Signature « table » : `.table` avait 10u de padding de section (1185 px au lieu de 900) et le rail restait affiché en bureau (`.rail` après `.table__rail`) : `.table { padding-block: 0 }`, `.table .table__rail`. Scène `max(100svh, 54rem)`.
- 10 tirages en deux rangées de 5 (y 1-4 % et 60-63 %), bande libre pour le titre ; badge « attrapez-moi » réduit (5,5 rem) à 50 % à droite ; 3 objets de scène (verre, citron, fourchette, 90 px) sur les bords.
- Mesures Playwright 1440 : drag réel d'un tirage (dx 273 avec inertie), flèches clavier (+16 px), 0 tirage hors scène, 0 erreur console.
- Marquee d'état : heure de Namur par `Intl` Europe/Brussels (plus l'heure du visiteur).
- Mobile 390 : nav basse tient (libellé court « Terrasse », padding 0,6em, 0,8125rem ; scrollWidth = clientWidth de 360 à 414) ; objets décoratifs du manifeste masqués (le parasol recouvrait « Viandes »). Pas de débordement horizontal (sw = iw) sur les 5 pages en 390 et 1440.
- Reduced motion : hero objets visibles (opacité 1), loader absent, tirages en grille statique ; aucun [data-reveal] caché sur les 5 pages.
- Clics réels : 25 liens d'en-tête (5 pages x 5) cliqués au centre, tous des `<a>`, tous naviguent. Bas de page 1440 : bande KYW et mention « Maquette KYW » visibles.
- Build passe : `scripts/q.sh p2-build node scripts/build-site.mjs sites/brasserie-126-portfolio`. Serveur du test (port 4426) arrêté.

## Reste (phase 3 / captures)
- Shoot complet, audit axe, sloplint, RAPPORT.md, placeholders listés.
- Au repos, vérifier visuellement `bas-d.png` et les images des tirages en reduced motion (les captures fullPage montrent les `loading=lazy` vides : artefact de capture, à confirmer par défilement).
- Le titre de la table touche parfois le haut des tirages de la rangée basse en 1280x720 (marge faible).
- `gabarits/UTILISATION.md` à mettre à jour par la session mère (guinguette | brasserie-126).

## Pièges
- Wheel Lenis : défiler par paquets de 150 px et tester la position de la scène, `scrollTo` est ignoré.
- Leçon proposée : data/usage/test-4/lecons-proposees/brasserie-126.md.

---
# Phase 3 (construction-3) : QA

## Fait
- Lu QA-build.md et la planche home ; défaut corrigé : pastille « attrapez-moi » (texte circulaire qui se chevauchait), `textLength` + 2 répétitions. Vérifié par capture ciblée.
- Contrôle 5 pages en 1440 et 390 : pas de débordement, d'image cassée ni d'erreur console. Build final OK. Serveur (port 4533) arrêté.
- RAPPORT.md écrit (placeholders, non-corrigés justifiés).

## Reste
- `gabarits/UTILISATION.md` : ajouter « guinguette | brasserie-126 » (session mère). Contraste du `kyw-footer__note` sur la 404 (paquet partagé).
