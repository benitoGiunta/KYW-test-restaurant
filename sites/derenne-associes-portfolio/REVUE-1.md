# Revue portfolio · Derenne & Associés · passe 1

Verdict : A_CORRIGER (0 F0, 3 F1, 4 F2, 8 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un panneau routier à messages variables, à points
jaunes, qui annonce les domaines du cabinet (roulage, accidents, assurances) et ouvre la matière et les avocats.

Scores /10
- design : 7 (identité nette et tenue, panneau lisible au repos ; pages intérieures en longues listes de rangs toutes semblables)
- usabilité : 6 (téléphone et adresse au premier écran partout ; 3 ancres sur 5 mortes sur Matières, focus caché au téléphone)
- créativité : 7 (le panneau est propre à un cabinet de roulage ; il se réduit ensuite à un bandeau de titre)
- contenu : 8 (textes du cabinet, aucune invention trouvée ; une ligne de Mentions trompeuse)
- technique : 6 (0 erreur console, 0 débordement, 0 violation axe grave ; LCP bureau 4,5 s, ancres et retour arrière)

## Contrôles faits

- Contrôle métier (QA-revue1.md) : aucune ligne ALERTE. Grep § 9 relu : « spécialiste » (titre sourcé, Lefèvre et
  Cataldo), « expertise », « succès » (frais de procédure), « meilleure » (titre d'article) : aucun manquement.
- Couples avocat ↔ matière, deux sens, fiches, page Matières et volet : conformes à `donnees.json avocats[].matieres`
  (l'annuaire a été relu pour Potelle). `matieres[].avocats` omet Vanhooland sous Responsabilité ; le site l'y met avec
  « Responsabilité civile », libellé de sa fiche.
- Honoraires : texte intégral identique à `informations__honoraires.txt`, montants sur la seule page Honoraires,
  pourcentage placé comme complément. Aide juridique et code de déontologie : liens en 200.
- Mentions § 7 : SRL, adresse, 3 BCE, TVA, téléphone, e-mail, Ordre, code, protection des données présents.
- 9 pages à 320 et 390 et 1440 (axe compris), accueil et 3 pages à 360, 768, 844x390, 1024x700, 1280x720, 1366x768 :
  pas de débordement, téléphone et adresse au premier écran, pied KYW à 17 px, mention, logo, noindex.
- Sans JavaScript : bouton désactivé, `noscript` avec téléphone et e-mail, rien ne part. Liens externes du cabinet en 200.
- Maj+Tab à 390, 900, 1440 : jamais sous l'en-tête. Panneau arrêté après deux changements, Pause, Échap : conformes.

## Findings

### F1-1 · Ancres internes mortes sur la page Matières (mouvement normal)
`src/engine/scroll.ts:22` (`anchors: true` avec `ClientRouter`) ; liens `src/pages/matieres.astro`.
Clic réel sur page fraîche (4 s d'attente, `scrollY` suivi 3 s) : à 390, « Circulation routière », « Assurances » et
« Responsabilité » restent à `scrollY=0` (sections à 610, 2460, 3542 px) ; à 1440, « Circulation routière »,
« Responsabilité » et « Contrats et obligations » restent à 0 (945, 2777, 3450 px). L'URL prend pourtant le `#`.
Même échec après arrivée par le menu. En mouvement réduit, les ancres fonctionnent.
Correction : ne plus laisser Lenis et le routeur traiter le même clic (`anchors: false`, ou un seul saut maison après
`lenis.resize()`), puis recliquer les 5 liens à 390 et 1440, à la souris et au clavier.

### F1-2 · Au téléphone, le focus passe sous la barre d'appel fixe
`src/styles/base.css:4` et `:130-135` (pas de `scroll-padding-bottom`).
Tab à 390x844, élément actif entièrement couvert par `.barre-appel` : accueil (« Rendez-vous », lien aide juridique,
téléphone), Matières (« Appeler le cabinet », « Rendez-vous », « Mentions légales »), Avocats, Honoraires, Mentions,
et sur Rendez-vous le champ **E-mail** du formulaire (y 790-838). WCAG 2.4.11.
Correction : sous 768 px, `scroll-padding-bottom` au moins égal à la hauteur de la barre ; refaire la tabulation.

### F1-3 · Mentions : « Avocat associé : Me Michel Derenne »
`src/pages/mentions.astro` (rangs « Avocats inscrits au barreau » puis « Avocat associé »). Capture mentions 1440 et 390.
La ligne se lit comme si le cabinet n'avait qu'un associé (Me Lefèvre et Me Cataldo le sont aussi), et Me Derenne est
sorti de la liste des avocats sans raison lisible.
Correction : une ligne « Avocats associés » (Derenne, Lefèvre, Cataldo) et une « Avocats collaborateurs », puis le
barreau pour les seules personnes prouvées (sans écrire celui de Me Derenne dans cette ligne).

### F2-1 · Retour arrière : position de l'accueil perdue
Accueil défilé jusqu'aux portraits, clic sur Me Beine, retour : `scrollY` 2408 → 2026 à 390, 1638 → 1087 à 900
(clic par `el.click()`), 2945 → 3100 en mouvement réduit à 390. Exact à 1440 et depuis la liste Matières.
Correction : restaurer la position après que l'accueil a repris sa hauteur finale (`src/engine/astro.ts`).

### F2-2 · LCP bureau 4488 ms, porté par un message du panneau
`QA-revue1.md` (élément `span`), `src/components/Panneau.astro`, `src/data/site.ts:83`. Le 3e message, plus grand que
les précédents, s'affiche après 4,2 s et devient le LCP.
Correction : mettre en premier le message le plus étendu (ou donner à tous la même surface) et remesurer.

### F2-3 · Protection juridique : la 2e phrase se lit comme une promesse
`src/data/site.ts:103`, page Honoraires : « nous agissons de telle sorte que cette couverture vous soit bien acquise et
intervienne effectivement en votre faveur ». Texte du cabinet, mais il annonce un résultat qui dépend de l'assureur
(déontologie § 2.4).
Correction : garder la 1re phrase seule (ne pas réécrire la 2e) et signaler `a_verifier`.

### F2-4 · « Situé au cœur de Namur… » sans sujet
`src/data/site.ts:15`, accueil (Premier rendez-vous) et Contact.
Correction : « Le cabinet est situé au cœur de Namur, à deux pas de la gare et du nouveau palais de justice. »
(sujet présent dans la phrase source, `accueil.txt`).

### F3
1. Espaces sécables avant « : » et dans « » (20 lignes distinctes dans `dist/`, dont « Me … : matière », « Matière : … ») : U+00A0.
2. Fiche Potelle : « Responsabilité, assurances, circulation routière » redouble les quatre matières listées au-dessus
   (conforme à l'annuaire ; au plus, la placer en premier).
3. Honoraires : la note HTVA et TVA en gras est répétée deux fois à l'identique (acceptable si voulu : un bloc par montants).
4. Clic sur un voyant : le volet s'ouvre sous l'écran (haut à 883 px pour 844 de haut à 390) sans défilement, focus ni
   annonce ; soit il défile comme le clic sur le panneau, soit il ne fait que changer le message.
5. Panneau « Procédure au Tribunal de Police » contre « Procédure devant le Tribunal de Police » ailleurs.
6. Texte masqué « Arrêter le panneau et voir la matière » même quand le panneau est déjà arrêté.
7. `.coordonnees` hors de tout repère (axe `region`, modéré, 9 pages).
8. Me Michel Derenne : statut non confirmé (annuaire, BCE) ; affiché comme le site du cabinet. À confirmer par le
   cabinet avant publication réelle (`a_verifier` déjà noté) ; rien à changer sans preuve.

## Ce qui est bien (à ne pas casser)

1. Le panneau : lisible au repos, arrêté en moins de 5 s, commandes, Échap, liste de repli sans JS et en mouvement réduit.
2. Contenu tenu par les sources : honoraires complets dans leurs conditions, aucune photo de banque, aucune note de travail.
3. Accès direct : adresse, téléphone et rendez-vous au premier écran de chaque page, à toutes les largeurs mesurées ;
   formulaire avec mise en garde, muet sans JavaScript, matière préremplie.
