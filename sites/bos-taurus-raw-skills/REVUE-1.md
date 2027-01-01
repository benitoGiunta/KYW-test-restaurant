# Revue raw-skills · Bos Taurus · passe 1

Verdict : **A_CORRIGER** (0 F0, 5 F1, 7 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le mur de carreaux en cubes de la salle devient le motif de tout le site (fond, puces, hexagones de photos, losanges de prix), autour d'une carte de viandes maturées.

## Scores /10
- Design : 7. Le motif cuivre et ardoise est tenu et propre à ce lieu (home, maison, 404) ; deux plats sur trois de l'accueil n'ont qu'un cube à la place de la photo (`home/d-03-scroll.png`).
- Usabilité : 6. Réservation et téléphone visibles partout ; légendes des côtes à l'os collées à 768 px, débordement à 320 px, 155 px d'en-têtes collants sur mobile.
- Créativité : 7. Géométrie tirée du décor (`bt-maison`, photo du mur), pas d'un gabarit ; titres de relance convenus.
- Contenu : 6. 25 plats et prix confrontés à `donnees.json` sans écart ; règles de la carte et bons cadeaux absents.
- Technique : 8. 0 erreur console, 0 violation axe sur 5 pages (`404.html` réelle) à 5 largeurs, 0 lien interne mort ; LCP mobile CPU x4 + 4G 1,0 à 1,1 s, CLS 0, environ 210 Ko, 2 passes.

## Findings

### F1 majeur
1. **Bloc « Les côtes à l'os » cassé en tablette** (`src/styles/site.css:156`, `src/pages/carte.astro:41`). À 768 px les deux noms se chevauchent de 11 px (on lit « (Danemark)Rubia Gallega ») et les deux losanges de prix se recouvrent. Preuve : mesure des boîtes [350-476] et [465-597], capture de fenêtre à 768. À 1024 px c'est correct. Attendu : deux colonnes avec photo en dessous (règle mobile) jusqu'à environ 64rem, ou losanges et texte bornés à leur colonne.
2. **Débordement horizontal à 320 px sur `/carte/`** : `scrollWidth` 356. La seconde colonne `.cotes__cote` (prix 130 €, nom, photo) finit à x = 356. Attendu : losange plus petit (`.cube-prix`, `site.css:92`, minimum 9rem) ou une colonne sous 24rem.
3. **Règles pratiques de la carte absentes** (`site-actuel/carte-1.txt`, lignes 36 à 42, et dossier § Offre) : viandes cuites bleues ou saignantes, au moins un plat principal par personne, un seul paiement par table, addition déposée au plus tard à 23 h 30, signaler les allergènes. Un client qui veut sa viande à point ne l'apprend qu'à table. Attendu : un encart en tête ou en pied de carte ; ajouter aussi les moyens de paiement (carte, sans contact, Bancontact) sur `/infos/`.
4. **Bons cadeaux disparus** : le site actuel a un bouton et la page `/bons-d-achats/` (dossier § Site actuel). Aucune mention sur les 5 pages : c'est une vente perdue par rapport à l'existant. Attendu : un lien vers la page du client, sans inventer de montants ni de conditions.
5. **Accueil, « Sur la carte du moment » : burger et tagliata sans image** (`src/pages/index.astro:12-13` et `35`, `img: null`). Le grand cube posé à la place se lit comme une photo qui n'a pas chargé (`home/d-03-scroll.png`, `home/m-03-scroll.png`, `bt-home-768`). Attendu : soit des photos prouvées par `photos/index.json` (la 04 montre un burger, à recadrer ; ne rien attribuer à la tagliata sans preuve), soit une composition typographique assumée, sans emplacement d'image vide.

### F2 mineur
6. **Chapeau de « La maison » = note de fiche recopiée** (`src/pages/maison.astro:20`, champ `positionnement`) : « Restaurant de viande de bœuf, pièces maturées et d'exception, carte courte renouvelée « du moment », rue du Lombard à Namur. » Pas de verbe, et le même contenu revient sur l'accueil et la carte. Attendu : deux phrases sur la salle (boiseries, banquettes, cave, mur signé), tirées du dossier.
7. **Le site parle de lui-même au client du restaurant** (`maison.astro:32`) : « Ce site en reprend la géométrie. » Attendu : supprimer la phrase.
8. **Deux rubriques quasi homonymes** : « À partager ou pas » et « À partager… ou pas » dans le sommaire et les titres de la carte (`bt-carte-768`), impossibles à distinguer. De plus « Suggestions du moment » sert trois fois de surtitre. Attendu : un seul titre « Suggestions du moment » qui regroupe, avec des sous-titres distincts.
9. **Carte en tablette étranglée** (`site.css:148`) : à 768 px le sommaire de 15rem laisse deux colonnes d'environ 195 px ; les noms passent sur 3 lignes et un grand vide reste sous la colonne de gauche (`bt-carte-768.png`). Attendu : sommaire horizontal jusqu'à environ 64rem, ou une seule colonne de plats.
10. **Plan dessiné avec des rues qui n'existent pas forcément** (`src/pages/infos.astro:37-53`) : deux rues transversales sans nom, inventées. La mention « Plan stylisé » n'est que dans l'`aria-label` (`bt-infos-1440`). Attendu : légende visible « Plan schématique », ou retirer les rues non vérifiées.
11. **En-têtes collants trop hauts sur mobile** : 103 px (deux rangées), plus 52 px de sommaire sur la carte, soit 155 px sur 844 (`bos-taurus-item/m-03-scroll.png`). Attendu : en-tête compact au défilement, ou première rangée seule non collante.
12. **« D'où viennent les pièces » déséquilibré à 1440 px** (`bt-maison-1440.png`) : 6 hexagones en ligne puis 2 orphelins à gauche et un grand vide ; textes très petits par rapport à la section. Attendu : 4 + 4 à 1440.

### F3 finition
13. « Restaurant de viande, Rue du Lombard 50 » : majuscule à « Rue » au milieu de la phrase (héros d'accueil).
14. `og.png` : le « r » de « Namur » touche la photo ; réduire le corps ou élargir le panneau.
15. Les noms de plats sont des `<p>` (titres : accueil h1 puis quatre h2, aucun h3) : les passer en `h3` sur l'accueil et la carte.
16. Formules convenues et surtitre au-dessus de chaque `h1` : « Votre pièce vous attend », « À votre tour de passer », « Maturée, puis saisie ». Le `h1` « Le mur signé » sur la page « La maison » est obscur avant d'avoir vu le mur.

## À confirmer avec le client (pas des défauts du site)
- Le dossier signale un possible départ de la rue du Lombard après un 15 août (non confirmé) : à vérifier avant tout envoi de la maquette.
- La date des prix de la carte est inconnue.

## Vérifié sans écart
Adresse, téléphone, e-mail, horaires (5 jours dans le JSON-LD), lien Zenchef, Instagram, Facebook, noms et prix des plats. `noindex`, mention KYW et logo sur les 5 pages, `lang="fr"`, un `h1` par page. Lien d'évitement bien en premier au clavier (le « non » de `QA-revue1.md` est un faux positif). Reduced-motion : aucun texte masqué (accueil, carte, maison).

Limite : les captures « 404 » de `QA-revue1.md` sont la réponse brute du serveur ; la vraie `404.html` (« Pas sur le mur ») a été vérifiée à part et son contraste est correct.

## Ce qui est bien
1. Le motif en cubes repris du mur de la salle, présent sans gêner la lecture (textes toujours posés sur des cartons pleins).
2. La carte complète en HTML, lisible à 390 px, prix alignés, sommaire par rubrique : net progrès sur les deux PDF.
3. Les photos du client en hexagones, bien recadrées (héros, salle, mur à la vache), et un site léger et stable.
