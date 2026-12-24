# Jury 1 : gabarit installation-electrique-d12 (« Dix-huit mois »), passe 1

Estimation, sans lien avec Awwwards. **Auto-évaluation aveugle** : l'outil Agent n'est pas disponible dans cette
session, pas de critique neuf possible. Notée sous le critic brief de `references/quality-bar.md`, sur captures et
mesures seulement (ni `src/`, ni `DESIGN.md`, ni jurys précédents lus), 12 pages, 23/12/2026.

Preuves : agent captures `.shots-installation-electrique-d12-jury1/` (accueil, conformité, 404 racine) ; captures
complémentaires du jury dans `/tmp/claude-0/s/467410499116/scratchpad/jury-d12/shots/` (12 pages en 1440 et 390 pleine
page, mesures à 1440/390/360 dans `mesures.json`, signature testée avec 4 dates, formulaire de devis rempli et envoyé,
survol du bouton Devis, menu mobile ouvert, en-tête mobile après défilement). Serveur `dist/` racine sur le port 4523.

**L'idée, lue sur les captures :** un compte à rebours de 18 cases pour l'acheteur dont le PV est négatif ; on entre la
date de l'acte, les mois écoulés se barrent, le chiffre géant donne le temps restant (rouge et « Appeler » une fois le
délai dépassé), et tout le site décline le motif des cases comptées (5/7 jours, 13 communes, 5+2 ans, 1/10 champs, 404
« a dépassé son échéance »).

**Note stricte du critique : 7,04** (0,4 × 6,8 + 0,3 × 7,2 + 0,2 × 7,4 + 0,1 × 6,8)
**Estimation jury : environ 8,1** (stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day range (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,8 | d-01-hero : rangée de 18 cases pleine largeur, « 18 mois » en grotesque étendue ~190 px, titre à gauche et champ à droite, affiche forte ; système d'en-têtes à cases tenu sur toutes les pages (1440-contact « 5/7 », 1440-zone « 13 », 1440-certifications « 5+2 », 1440-404 cases barrées). Perd : prix cassé en corps display « à partir de 15000A0€00A0HTVA » dans la carte de d-03 et sur 1440-tarifs (4 cartes) ; le bloc 18 mois répété trois fois sur l'accueil (hero, « Combien de temps », « Posez la date ») et le hero de conformité copie de l'accueil ; pictos de traits génériques des 3 étapes ; quart droit vide sous « Ce que Dyvelec installe aussi » ; menu mobile en liens nus (m-menu). |
| Usabilité (30 %) | 7,2 | LCP mobile 1 040 ms, CLS 0, 60 fps (report.json) ; « Aller au contenu » en premier arrêt, 0 focus invisible ; signature qui marche (sig-1440-9mois : 9 cases barrées, « en cours » sur la 10e, « 8 mois restants », bouton « Envoyer mon PV pour un devis » vers `devis/?acte=…`, date bien reprise par le formulaire). Perd : en-tête mobile non collant (position relative, top −3000 à scrollY 3000) donc aucun appel persistant au pouce ; 3 cibles primaires sans retour au survol (h-01, h-04, h-06) ; date future effacée sans message. |
| Créativité (20 %) | 7,4 | L'outil d'abord est propre au métier (délai légal de 18 mois après vente) et pilote la mise en page, l'état d'échec (sig-1440-depasse, « 0 mois » rouge) et le compteur du devis (devis-envoi : « 4/10 cases remplies »). Perd : la répétition du widget dilue la signature ; presque rien ne bouge en dehors du calcul. |
| Contenu (10 %) | 6,8 | 14 services par situation (« Vous voulez produire votre électricité »), marques, FAQ, zone de 13 communes, avis sourcé, certifications marquées « à confirmer · illustratif ». Perd : les 9 prix affichés sont faux à la lecture (« 15000A0€ » pour 150 €) ; légendes de réalisations qui répètent le titre (« Tableau électrique. ») ; devis sans délai de réponse. |

| Développeur | Note | Preuve |
|---|---|---|
| Semantics/SEO | 7 | un h1 par page, titres uniques (mesures.json), sitemap et robots.txt présents dans le gabarit (les 2 WARN de l'audit visent la racine) |
| Animations/Transitions | 6 | CTA à remplissage inversé (hov-devis : plein noir → contour), pas de transition de page, 3 noHoverChange et 4 colorOnly dont la nav (h-05) |
| Accessibility | 8 | 0 violation axe sérieuse sur les pages du gabarit (celle de la 404 vient de `dist/404.html` racine), lien d'évitement, focus visibles, rien ne bouge en mouvement réduit |
| WPO | 8 | LCP mobile 0,9-1,0 s, CLS 0, page la plus lourde `/realisations/` 2,2 Mo |
| Responsive | 7 | aucun élément de `main` au-delà de 390/360 sur les 12 pages, aucun titre rogné, cases en 3 × 6 au mobile ; 5 petites cibles, menu mobile non composé |
| Markup/Meta-data | 7 | audit 0 FAIL, og.jpg et favicon présents, `noindex, nofollow` voulu |

## Lecture étalon (heatgeek)

Planche : `/tmp/claude-0/s/467410499116/scratchpad/jury-d12/shots/cols/etalon.png` (d-01-hero contre
`captures/heatgeek/desktop-haut.png`). Le gabarit a la même franchise : un champ et une accroche nette suffisent au
premier écran. Sa composition est même plus tenue (rangée de 18 cases, titre à gauche, champ à droite, sans écusson,
comme demandé). Heatgeek garde l'avantage sur la personnalité (mascotte, rose franc, pastille « certified geeks ») et
le fini. Le gabarit est plus austère, ses pictos sont génériques et l'écran du prix est cassé. **Verdict : `proche`.**

## Lecture métier

- **Parcours principal V2 (devis)** : bouton « Devis » noir en haut à droite de chaque page à 1440, trouvable en moins
  de 3 s et à 1 clic de partout. Au mobile, « Appeler » et « Devis » sont en tête mais disparaissent au défilement :
  il faut remonter (F2). V3 (appel) : numéro dans l'en-tête et état « délai dépassé : appelez ». V5 (réalisations) :
  12 chantiers filtrables par type.
- **Contenus obligatoires** : services par besoin ✓ (14) ; parcours RGIE ✓ (3 étapes, 18 mois, documents, visite
  favorable) ; réalisations ✓ mais fiches minces (commune et année absentes sauf la n° 1) ; urgence ✗ partielle (pas
  d'appel persistant au mobile) ; zone ✓ ; certifications ✓ (marquées) ; devis qualifiant ✓ pour les champs (PV et
  photo du tableau en pièces jointes, date de l'acte reprise) mais sans délai de réponse ni visite technique ; FAQ ✓ (6).
- **Données d'exemple** : certifications marquées « à confirmer · illustratif », formulaire « de démonstration »,
  calcul « indicatif ». Prix, photos et avis viennent du site du client. Mention KYW et noindex sur les 12 pages.

## Corrections, les plus rentables d'abord

1. **F0 · contenu**, prix illisibles et faux à la lecture sur 5 pages : « à partir de 15000A0€00A0HTVA » (accueil
   d-03, conformité, avant-vente), « 5500A0€00A0HTVA » et « 7500A0€00A0HTVA » (dépannage-rénovation ×4, tarifs ×4),
   « 9900A0€00A0HTVA » et « 50 à 18000A0€00A0HTVA » (accompagnement). L'espace insécable est rendue en texte « 00A0 ».
   Afficher « 150 € HTVA », « 55 € HTVA », « 75 € HTVA », « 99 € HTVA », « 50 à 180 € HTVA » avec de vraies espaces
   insécables, puis le vérifier sur les 5 pages.
2. **F2 · créativité**, accueil : le bloc 18 mois revient trois fois (hero, « Combien de temps vous reste-t-il ? »,
   « Posez la date, voyez l'échéance »), et le hero de `conformite/` copie celui de l'accueil. Garder le hero et une
   seule reprise en bas de page. Donner à conformité un en-tête à compteur comme les autres pages.
3. **F2 · usabilité**, mobile : l'en-tête n'est pas collant (top −3000 à scrollY 3000 sur réalisations), donc pas
   d'« Appeler » ni de « Devis » au pouce une fois le haut passé. La fiche le rend obligatoire : barre d'appel et de
   devis persistante à 390.
4. **F2 · design**, menu mobile (m-menu) : le `summary` « Menu » déplie 6 liens nus sur 3 lignes qui poussent le hero.
   Le composer en panneau (corps, interlignes et filets du site).
5. **F2 · contenu**, `devis/` : ni délai de réponse ni mention de la visite technique (gratuite ou facturée), demandés
   par la fiche. Les ajouter sous « Devis gratuit. » (« à préciser par l'entreprise » si la donnée manque).
6. **F2 · usabilité/design**, survol : h-01 « Hors vente, le délai est différent », h-04 logo et h-06 téléphone ne
   bougent pas ; la nav (h-05) ne change que son soulignement. Il leur faut un retour dans la voix du site (case ou
   filet qui se remplit, comme l'inversion des CTA).
7. **F2 · contenu**, réalisations : 11 légendes sur 12 répètent le titre (« Tableau électrique / Tableau électrique. »)
   et n'ont ni commune ni année. Mettre les données qui existent, sinon supprimer la ligne répétée.
8. **F3 · design**, accueil « Ce que Dyvelec installe aussi » : 3 photos sur une grille de 4 laissent près de la moitié
   droite vide à 1440. Étendre les 3 cartes à la largeur, ou en mettre 4.
9. **F3 · contenu**, « Les documents à préparer » (accueil, conformité, avant-vente) : « Données techniques de la
   borne » n'a pas sa place dans un PV de vente sans borne. Écrire « (si borne) ».
10. **F3 · usabilité**, signature : une date d'acte future efface le calcul sans rien dire. Afficher « date à venir :
    le délai démarrera le … ».
11. **F3 · contenu**, 404 du gabarit : le bouton « Retour au compte » est ambigu. Écrire « Retour au compte à rebours »
    ou « Accueil ».
12. **F3 · design**, pictos de traits des 3 étapes (presse-papiers, schéma, tableau) : du générique de banque d'icônes
    sous une typographie très affirmée. Les remplacer par des cases du motif, ou les retirer.
13. **F3 · technique**, 5 petites cibles sur l'accueil (report.json `smallTargets`) : passer à 24 px au moins.

## Mesures

LCP mobile 1 040 ms (accueil), 888 ms (conformité) ; CLS 0 ; pas de chargeur ; 60 fps bureau et mobile ; 0 violation
axe sérieuse sur les pages du gabarit ; débordement : aucun à 1440, 390 et 360 sur les 12 pages (mesure des éléments de
`main`, pas seulement `scrollWidth`) ; noHoverChange 3, colorOnly 4 (accueil) ; mouvement au repos : non ; audit
0 FAIL, 20 WARN (18 phrases répétées, 2 de la racine). Non noté : le ressenti du mouvement.

## Verdict

Estimation jury 8,1 ≥ seuil 8, étalon `proche`, 0 F1, mais **1 F0** (prix cassés sur 5 pages) : **A_REVISER**.
