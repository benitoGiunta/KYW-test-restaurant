# Revue awwwards · Avocats Evrard · passe 1

Verdict : BLOQUANT (F0 : 2, F1 : 6, F2 : 5, F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la route, avec sa ligne discontinue, sépare deux publics (poursuivi ou victime) et guide vers la matière puis l'appel.

Scores /10 :
- Design : 7. Titres Overpass, bande sombre à deux voies et plaques bleues d'adresses cohérents ; photo de rue britannique en ouverture (planche accueil d-03).
- Usabilité : 5. Téléphone visible au premier écran, mais les liens de matières de l'accueil n'arrivent pas à la matière (F1-3).
- Créativité : 7. La ligne, les « bornes » du dossier et la 404 « Sortie de route » sont propres au métier, sans cliché juridique.
- Contenu : 6. Faits en général rattachés au dossier ; deux énoncés de droit sans leur condition, une relance anxiogène, des phrases au ton de note de recherche.
- Technique : 7. 7 pages × 3 largeurs : 0 erreur console, 0 débordement, 0 lien mort ; ancres cassées, images agrandies au téléphone.

Vérifications : QA-revue1.md (accueil, matières, 404) complété par des scripts ciblés sur les 7 pages à 1440, 390 et 768 (`.logs/evrard-rev1-maison.log`, `-cib.log`, `-anc.log`).

## Findings

### F0 (bloquants)

**F0-1 · deontologie (§ 1, droit inexact)** · `src/data/site.ts:31-32` (page Matières)
- « Les piétons, cyclistes et passagers bénéficient d'une indemnisation automatique de leurs dommages corporels, sans responsabilité à démontrer. » La condition manque : l'article 29bis de la loi du 21/11/1989 suppose qu'un véhicule automoteur soit impliqué. Un cycliste qui tombe seul n'a rien d'automatique. Le site du cabinet le dit ailleurs (« lorsqu'un véhicule automoteur soumis à l'obligation d'assurance automobile est impliqué »).
- « Accident mortel : Les proches ont le droit de réclamer l'indemnisation… » : affirmé sans condition. La source dit « ont alors le droit » après un contexte, et la réclamation suppose un débiteur (tiers responsable ou régime des usagers faibles).
- Correction : « Lorsqu'un véhicule à moteur est impliqué dans l'accident, les piétons, cyclistes et passagers… » ; « Selon les circonstances de l'accident, les proches peuvent réclamer… ».

**F0-2 · deontologie (§ 2.6, démarchage)** · `src/pages/index.astro:60-65` (planche accueil d-06, m-05)
- Grand titre « Vous avez reçu une convocation ? », puis la crainte d'une « sanction plus lourde », puis le bouton « Appeler le cabinet ». C'est la forme interdite par le § 2.6 (sollicitation dans une affaire précise, appuyée sur l'inquiétude).
- Correction : titre informatif (« La convocation devant le tribunal de police »), texte neutre (on peut comparaître ou se faire représenter par un avocat), lien vers la matière ; pas de relance par la peur.

### F1 (majeurs)

**F1-3 · bug, ancres de l'accueil** · `src/engine/index.ts:97-101`
- Mesure avec animations actives, à 1440 et 390 : clic sur « Alcool au volant » ou « Accident avec blessé » → URL `/matieres/#alcool` ou `#blesse`, mais `scrollY=0` et la cible à 1097-2866 px sous le haut, encore après 4,5 s. `enter()` appelle `resetScroll()` sans condition après la transition. En mouvement réduit et en chargement direct, l'ancre fonctionne.
- Correction : si `location.hash` existe, défiler vers la cible (en tenant compte de l'en-tête de 77 px) au lieu de remettre à zéro. Vérifier les 9 liens et le retour arrière (même appel inconditionnel : la position restaurée est probablement perdue, non mesuré).

**F1-4 · deontologie / T-faux, crédit photo** · `src/layouts/Base.astro:92`
- « Photos : Avocats Evrard » sur les 7 pages. `photos/index.json` : images de banque reprises des sites du cabinet, vue de Namur « jamais attribuée au cabinet ».
- Correction : retirer la ligne, ou « Images reprises des sites du cabinet ».

**F1-5 · pertinence, photo d'ouverture** · `src/pages/index.astro` (`03-route.jpg`)
- La bande pleine largeur montre une rue de Londres : circulation à gauche, bus rouges, double ligne jaune. Pour un cabinet de roulage à Assesse et Namur, l'erreur se voit tout de suite.
- Correction : retirer la bande (composition typographique) ou la remplacer par la vue de Namur ou une route sans indice britannique.

**F1-6 · contenu, ton de note de recherche** · `src/pages/matieres.astro:42`, `src/pages/honoraires.astro`
- « Le cabinet mentionne aussi le droit de la famille. Pour savoir s'il peut traiter votre demande, contactez-le. » et « Le cabinet indique pratiquer des tarifs forfaitaires. » : le site du cabinet parle de lui comme d'une source non vérifiée. Ailleurs il dit « nous » (mélange avec « il » et « le cabinet »).
- Correction : une seule ligne sans grand titre, « Droit de la famille : contactez-nous. » (aucun texte source pour en dire plus) ; « En récupération de créances, nos tarifs sont forfaitaires. »

**F1-7 · français, titre de spécialiste** · `src/pages/index.astro:45-47` (planche accueil d-05)
- « Dans le droit de la circulation routière et réparation du dommage » (accord fautif) et « Un titre reconnu dans ces deux matières. » placé avant que les matières soient nommées (le titre se coupe aussi en « dans ces / deux matières »).
- Correction : « Titre de spécialiste » en h2 ; « Maître Olivier Evrard a reçu le titre de spécialiste en droit de la circulation routière et en réparation du dommage. »

**F1-8 · T-invente** · `src/pages/honoraires.astro:16`
- « Avant de nous appeler, retrouvez votre contrat d'assurance auto ou familiale : la couverture y est décrite. » Aucune source ne porte cette phrase, et un contrat n'a pas forcément de protection juridique.
- Correction : supprimer, ou « Vérifiez dans vos contrats d'assurance si vous disposez d'une protection juridique. »

### F2 (mineurs)

**F2-9 · images agrandies au téléphone** · bandes photo (`site.css:60`, `sizes="100vw"`)
- À 390 px DPR 3, boîte 390×523 en `object-fit: cover` : 0,49 pixel de fichier par pixel d'écran sur l'accueil, 0,33 sur Le cabinet (Namur floue et recadrée sans le pont, capture mobile), 0,66 sur Matières.
- Correction : au mobile, réduire la hauteur (ratio proche de l'image) ou `<picture>` avec recadrage dédié et `sizes` fidèle.

**F2-10 · mentions, lien de déontologie** · `src/pages/mentions.astro:15`
- Le lien pointe vers `https://avocats.be` (accueil). Le § 7 demande le code de déontologie ; le site du cabinet donne `https://avocats.be/fr/deontologie`.

**F2-11 · transition trop longue**
- Accueil → Honoraires : rideau noir plein écran à 0,3 s, 0,7 s et 1,1 s ; titre lisible vers 2 s. Public pressé ou stressé. Viser 0,8 s au total.

**F2-12 · adresses répétées**
- Les deux plaques « Deux cabinets, une même route. » suivent la liste identique de Le cabinet et de Rendez-vous (deux fois de suite sur la même page), et doublent les plaques du hero de l'accueil.
- Correction : pied compact sur ces pages, ou retirer le bloc propre de la page.

**F2-13 · axe `landmark-no-duplicate-contentinfo`** · 7 pages sur 7
- `footer.pied` et `kyw-footer` sont deux `contentinfo`. Passer `.pied` en `<div>` ou `<section>` (ne pas toucher au paquet KYW).

### F3 (finitions)

- **F3-14** `rendez-vous` : lien du portable 26 px de haut à 390 (cible 44 px, déontologie § 8).
- **F3-15** Cabinet : « Lire le dossier avant de recevoir. » est obscur ; « Nous lisons votre dossier avant de vous recevoir. »
- **F3-16** Accueil : le tiret jaune au bout de chaque ligne de matière se lit comme un « replier » plutôt que comme un lien ; préférer une flèche.
- **F3-17** Cabinet : l'aplat « OE » occupe un large bloc qui ressemble à une image manquante ; le réduire.
- **F3-18** 404 : QA signale `.kyw-footer__note` à 4,36:1 ; non reproduit dans ma passe. À confirmer après correction, sans modifier le paquet KYW depuis le site.

## Ce qui est bien
1. L'entrée « poursuivi / victime » en deux voies : claire, propre à ce cabinet, sans aucun cliché juridique ; téléphone et les deux adresses au premier écran, bureau et mobile.
2. Déontologie de base tenue : aucun avis, chiffre de résultat ni montant ; titre de spécialiste sourcé ; formulaire `mailto:` avec la mise en garde exacte ; page Mentions avec les deux numéros BCE et la RGPD.
3. Solidité : contenu entier en mouvement réduit et sans JavaScript, menu mobile (focus, Échap, après navigation) correct, lien d'évitement en premier, `noindex`, mention et logo KYW partout, JSON-LD avec adresses et horaires.

## Hypothèses
- Barreau local non prouvé : « avocat » seul est jugé correct.
- F1-3 pourrait être classé bloquant ; laissé en F1 car la page de destination existe et se parcourt.
