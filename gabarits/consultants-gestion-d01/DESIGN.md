# d01 · Registre des opérations

## Concept Card
Le grand livre d'une banque d'affaires de province : l'accueil EST le registre des 28 opérations publiées, filtrable par
type ; une ligne avec référence s'ouvre sur contexte, intervention, résultat. Verbe : filtrer. Émotion : confiance par
le volume vérifiable. Mouvement : M1. Étalon : atoutcapital (densité de preuve), en clair et en mono.

## Système
- Palette : fond #F4F4F1, encre #151515, filet #CFCFC8, accent #E3F05A (ligne active, action), secondaire #5F5F5A
  (le #6B6B66 du cahier légèrement foncé pour le contraste sur les lignes teintées).
- Typo : IBM Plex Mono 400/600 (titres, registre), IBM Plex Sans (texte), Google Fonts auto-hébergées.
- Grille : table à colonnes fixes (n° 6ch, opération 22ch, secteur 30ch, intitulé fluide, rôle 24ch) ; rayon 0,
  filets 1 px ; dense en tête, respirations ensuite ; portraits en vignettes carrées (associés, cabinet).
- Fichiers : `styles/tokens.css`, `styles/registre.css`, `components/Registre.astro`, `data/voix.ts`.

## Wireframes
```
/            [Closing      nav      tel  Proposition]
             H1 Cession et acquisition de PME à Namur
             sous-titre                    [Demander un entretien]
             28 opérations        [toutes|cession|acquisition|levée|rappr.|MBO]
             n° | opération | secteur | intitulé + | rôle     (10 lignes)  [voir les 28]
             [23] libellé FUSACQ / chiffre déclaré
             Transactions (liste)  | Conseil financier (liste)
             9 cas en lignes (lien vers le cas)
             3 associés en vignettes
             Invitation + entretien + téléphone
/expertises          h1 + approche ; 2 tables famille : expertise | votre question | au registre
/expertises/[id]     h1, question ; déroulé (2 lignes) ; registre réduit à l'opération ; FAQ | famille ; approche
/etudes-de-cas       9 <details> en lignes, le premier ouvert, ancre #id
/cabinet             fiche signalétique | atouts ; méthode (5 lignes) ; table des 11 personnes
/contact             formulaire V1 numéroté | téléphone, bureaux, FAQ
/proposition         avertissement ; formulaire V2 numéroté | familles
/404                 ligne « Opération introuvable »
```
Mobile 390 : ligne = carte de deux lignes ; filtres en rangée défilante ; détail plein écran avec « Fermer » (Échap).

## Test de généricité
Sans opérations publiées, le registre n'existe pas : le héros se vide.

## Consignes de construction : comment elles sont tenues
- h1 plus grand texte, métier + Namur ; téléphone `tel:` en en-tête (« Appeler » sous 1024 px).
- Portraits : recadrages à 112 px au plus (sous toutes les `largeur_max`), alt = sujet d'actifs.json.
- Premier entretien : « sans engagement » seulement ; aucun honoraire ; `apres_envoi` de la fiche non affiché.
- Chèques-entreprises : ligne de Thierry Dehout seul. FUSACQ : libellé complet + « chiffre déclaré », sans animation.
- Rôle seulement si `transactions[].role` ; aucun montant, aucune année en colonne ; « depuis 2009 » qualifie le cabinet.
- Aucune citation client ; résultat = `references[].resultat` (absent pour R-Medic).
- Atouts toujours sous `atouts_intro` ; méthode : 5 titres sur /cabinet, descriptions issues d'exemples.json.
- V1 sur /contact, V2 sur /proposition (avertissement en tête), mention RGPD sous chaque formulaire.
- Filtres = valeurs exactes de `operation`, nombres calculés au build ; flèche (+) seulement avec référence.
- 10 lignes au repos + « voir les 28 » ; ligne surlignée = la première (visible à 1440 et 390 ; le cahier citait la 4e).
- Pas de route /etudes-de-cas/[id]. Écart : les « neuf cas dépliables » de l'accueil sont des liens (le dépliage est
  dans le registre ; un second dépliant recopiait les textes de /etudes-de-cas).

## Phase 2 · Signature, états, mouvement (code M1, aucun moteur)
Verbe : filtrer ; un seul geste décliné par rôle, le trait de surligneur (chartreuse sur papier, encre sur boutons).
- **Moment** (`Registre.astro`) : clic sur un filtre = transition de vue du même document (`startViewTransition`,
  noms posés le temps de la transition seulement) ; la racine ne fond pas (`::view-transition-*(root)` sans animation),
  les lignes gardées glissent à leur nouvelle place, les sortantes s'effacent en 160 ms, les entrantes arrivent de la
  gauche en fondu (14 px, sur `::view-transition-new`, décalage 28 ms par rang ; pas de `clip-path` : texte coupé à 50 %), la section suivante glisse ; le
  compteur change en un pas (ancien chiffre qui monte, nouveau qui arrive, jamais de comptage) ; la première ligne
  retenue reçoit le trait de surligneur (`background-size` 0 → 100 %, 0,55 s). Sans transition de vue : état final direct.
- **390** : l'onglet touché se centre dans la rangée défilante ; la fiche monte comme une feuille plein écran
  (`translateY`, 0,34 s) et redescend à « Fermer » / Échap ; bureau : la fiche se déroule sous sa ligne (`clip-path`)
  pendant que les lignes du dessous glissent.
- **États** : ligne survolée ou focalisée = voile + taquet d'encre 4 px à gauche, « + » qui avance de 5 px ; navigation =
  surligneur sous l'intitulé (page courante surlignée) ; boutons = encre qui inonde de gauche à droite (le bouton encre
  du héros se surligne) ; liens = soulignement qui s'épaissit ; tout survol est aussi sur `:focus-visible`, sous
  `@media (hover: hover)`.
- **Entrées** : les filets entre sections se tracent à la règle (`data-motion="filet"`, `view-timeline` CSS, décor seul ;
  le masquage M1 est neutralisé pour cette valeur, aucun contenu n'est caché).
- **Repos** : aucun mouvement au repos, décision : un grand livre ne bouge que quand on le consulte.
- **Accès permanent aux opérations** (étalon) : premier lien de navigation « Registre (28) » vers `/#registre` sur
  toutes les pages, replié dans le menu sous 1024 px (pas de pastille flottante : elle recouvrirait le texte).
- **Folios** : sections de l'accueil en marge de grand livre (rubrique « f° 0n » + titre à gauche, écritures à droite).
- **Total** (f° 01) : le chiffre FUSACQ en mono à 0,86 × le h1, surligné au trait (bas de la cellule), libellé en sans
  (pas de mono sur quatre lignes à 390), « chiffre déclaré » + source ; aucune animation.
- **Reduced motion** : pas de transition de vue ni d'animation ; surlignage et dépliage instantanés, même contenu.

## Phase 2b · Pages intérieures
- Tête commune `TeteRegistre` : le grand livre continue (folio f° 06 à f° 10, f° 00 pour la 404) ; rubrique en marge,
  h1 à droite, une seule ligne d'écritures surlignée (les comptes de la page). Plus basse que le héros (329-494 px à
  1440 contre 840), sans registre filtrable ni total.
- /expertises : familles en folios ; fiches : registre réduit sans colonne opération, « Repères » pour les expertises
  sans opération ; /etudes-de-cas : client en h2 dans la ligne ; /cabinet : ligne de personne surlignée au survol.
