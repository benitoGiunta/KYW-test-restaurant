# Revue raw-skills · Le Myconos · passe 1

Verdict : BLOQUANT

Idée du site en une ligne (sans avoir lu DESIGN.md) : la table de terrasse, nappe blanche posée de travers sur nappe bleue, sert de cadre aux photos, aux fiches et à la frise de petites tables ; Cinzel et marine pour la Grèce, ambre pour réserver.

Scores /10 :
- design 6,5 : hero, carte et horaires ont une identité nette ; sur fond crème les fiches et menus n'ont plus de « nappe blanche », il reste des équerres bleues.
- usabilité 6 : réservation à un geste partout ; index de carte qui mène à des familles fermées, filtre « Sans viande » faux.
- créativité 7 : frise de tables, serviette qui se plie, décalage des nappes : propres à ce lieu.
- contenu 6 : 80 lignes et prix conformes (0 écart), mais prix du gigot trompeur, information de 2016 au présent, allergènes disparus, jargon « lignes ».
- technique 9 : 0 erreur console, 0 lien interne mort, 0 violation axe (6 pages, 1440, 820, 390, 320), 0 débordement, CLS 0, LCP mobile 0,97 s au plus.

Méthode : QA-revue1.md et planches (accueil, carte), puis captures ciblées des 6 pages à 1440/820/390/320, filtres et ancres cliqués, texte du `dist/` comparé à `donnees.json`.

## Findings

### F0 bloquant

**F0-1 · Le filtre « Sans viande » affiche un plat à l'agneau.** `src/data.js:36` classe toute la famille « Salades et mézès froids » en `vert` ; `src/pages/carte.astro:11`.
Preuve : clic sur « Sans viande » (1440) : seule cette famille reste, ouverte, avec « Les Dolmas, feuilles de vigne farcies au haché d'agneau maison, 14,00 € ».
Correction : donner le genre plat par plat (ou masquer les lignes carnées sous ce filtre). Les Dolmas disparaissent de « Sans viande » et apparaissent sous « De la terre ». Vérifier les 10 lignes, et ne rien présenter comme sans viande sans preuve dans le libellé.

### F1 majeur

**F1-1 · Prix du gigot présenté sans « par personne ».** La carte source dit « Min. 2 couverts, prix par personne ». Accueil (`src/pages/index.astro:33-36`) : « Le Gigot d'agneau flambé au cognac grec 27,50 € », sans aucune mention. Carte, « Trois tables pour commencer » (`src/pages/carte.astro:31`) : « Pour deux et plus · 27,50 € », qui se lit comme 27,50 € à deux.
Correction : « 27,50 € par personne, dès 2 couverts » aux deux endroits.

**F1-2 · Information de 2016 affirmée « Aujourd'hui ».** `src/pages/maison.astro:37` : « Aujourd'hui, ses enfants Vangelis et Alexandra travaillent en cuisine » ; repris dans le chapeau (« ses enfants en cuisine ») et la meta description (`maison.astro:18`). La source est un article de L'Avenir de janvier 2016, marqué « à confirmer » au dossier ; il s'agit de personnes nommées.
Correction : retirer « Aujourd'hui » et dater (« En 2016, L'Avenir présentait ses enfants... »), ou retirer les prénoms ; aligner chapeau et description.

### F2 mineur

**F2-1 · La nappe blanche est invisible sur fond crème.** Fiches « Fait ici, à la main » (`global.css:223-224`) et menus de groupe (`global.css:202-205`) : fond calculé `rgb(245,241,232)`, identique à celui de la page. À l'état posé, on ne voit que deux équerres bleues, et le texte flotte hors de toute carte (maison et groupes, 1440 et 390). Les familles de la carte ne tiennent que par un filet à 12 %.
Correction : un blanc de nappe distinct du fond (plus clair), ou poser ces blocs sur un fond qui contraste.

**F2-2 · Les allergènes ont disparu.** Le site actuel a une page « Les Allergènes » (14 allergènes, `site-actuel/pg-les-allergenes.html`) ; `grep -i allerg` sur les pages du `dist/` : 0.
Correction : reprendre la liste (bas de carte ou page), sans attribuer d'allergène à un plat sans preuve.

**F2-3 · Fermeture périmée.** `/infos/` affiche « Fermeture de fin d'année : le 1er janvier. » (`data.js:29-32`, calculé à la date de build, 01/01/2027). Le `dist/` est statique : dès le 2 janvier l'encart annonce une fermeture passée, sans année.
Correction : retirer l'encart, ou le masquer côté client après la date.

**F2-4 · L'index de la carte mène à une porte fermée.** Clic sur « Rôtis » dans l'index : défilement jusqu'à la famille, `details` fermé ; idem pour `/carte/#vins-grecs`. Seule la première famille est ouverte (`carte.astro:54`).
Correction : ouvrir le `details` ciblé (clic d'index et `hashchange`/chargement).

**F2-5 · Jargon « lignes ».** « 11 familles · 80 lignes » (`carte.astro:16`), « 10 lignes » par famille (`carte.astro:55`), « Les 80 lignes de la carte » (`index.astro:38`). Un client ne parle pas de « lignes ».
Correction : « Lire toute la carte » ; « 10 plats » ou « 7 boissons » ; supprimer l'eyebrow chiffré.

**F2-6 · Détail inventé.** `maison.astro:36` : « il reprend le commerce... et en fait Le Myconos ». Rien au dossier ne dit qu'il a donné ce nom.
Correction : s'arrêter à « il reprend le commerce de la rue de la Halle ».

**F2-7 · Surtitres qui répètent et texte creux.** Fiches maison : « Feuilles de vigne farcies » puis « Les Dolmas » puis « feuilles de vigne farcies au haché... » ; « La merguez d'agneau » puis « merguez d'agneau maison » (`maison.astro:56`). Groupes : « Le même soin, deux formules » (`groupes.astro:26`), « on dresse une longue table, comme la terrasse dans la ruelle » (`groupes.astro:18`), phrase sans sens.
Correction : supprimer les surtitres des fiches ; « Deux formules » ; couper la comparaison.

### F3 finition

- **F3-1** · Carte à 390 px : « Sans viande » est hors écran dans la rangée de filtres (x = 453 à 591), seul indice « De la » coupé ; avec l'en-tête, 193 px restent collés (23 % de 844). Passer les 4 filtres à la ligne ou les resserrer.
- **F3-2** · `infos.astro:16` : « devant le store marine » est une description de photo, pas un repère utile, et la photo à côté montre un parasol.
- **F3-3** · Pied : « sauf le mercredi (fermé) et le jeudi midi », le « (fermé) » est redondant (`data.js`, `horairesLigne`).
- **F3-4** · « Plats à emporter » (vitrine, photo 01) n'est mentionné nulle part ; à confirmer avec le client avant de l'écrire.
- **F3-5** · Liens de nav et liens soulignés hauts de 17 à 21 px sur bureau (QA) : ajouter du padding.

## Ce qui est bien (à ne pas casser)

1. Carte exacte : 80 noms, descriptions et prix identiques à `donnees.json`, lisible à 320 px, les deux menus de groupe fidèles.
2. Identité tenue : nappes décalées sur les photos, frise de tables, serviette qui se plie, sans photo de plat inventée ni faux avis ; l'avis et la presse sont sourcés.
3. Socle technique propre : tél. cliquable partout, horaires en tableau et JSON-LD `Restaurant`, focus ambre 3 px visible, mention, logo KYW et `noindex` sur les 6 pages, liens internes tous à 200.

Hypothèses : date de référence 01/01/2027 ; la « 404 » en violation de contraste dans QA-revue1.md est le `dist/404.html` racine servi par `serve.mjs`, hors de ce site (`/le-myconos/raw-skills/404.html` : 0 violation), non comptée.
