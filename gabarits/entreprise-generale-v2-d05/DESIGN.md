# DESIGN · entreprise-generale-v2-d05 « Ton sur ton »

## Concept Card
- Idée : les maisons de la région sont en brique, pierre bleue et bois ; le site prend la couleur de la matière de chaque chantier.
- Métaphore : le nuancier de chantier. Verbe de mouvement : teinter. Émotion : de vraies matières, sans bruit.
- Moment (phase 2) : survol d'une tuile = la page prend la teinte (240 ms) ; clic = la photo garde sa place et grandit (View Transitions) jusqu'à la fiche. « Bois » : le fond cèdre grandit, annexe-08 se fond dans annexe-05.
- Étalon : dinesen.com (un projet, un fond accordé, un titre au centre).

## Système
- Palette : brique #8E4B3A, pierre #4F5A62, bois #B88A5E, crème #F1EBE2, encre #1D1B19, plus carrelage #D3C8B8 (4e groupe de l'index).
  Encre sur teinte : crème sur brique (5,5:1) et pierre (6,0:1), encre sur bois (5,6:1). Tout passe par `data-teinte` (`styles/gabarit.css`).
- Typo : Newsreader 400/500/italique (titres, mots de matière), Public Sans 400/500 (texte), auto-hébergées (`src/fonts/`), tracking -0.01em sur les titres.
- Grille : 3 tuiles égales à partir de 800 px, bandes empilées en dessous ; fiches en photo centrée ; radius 0 ; aucune ombre.
- Mouvement : code M1 (socle, `data-motion` sur quelques blocs) ; signature en phase 2.
- Matière par réalisation et par service : `src/data/matieres.ts`.

## Wireframes
    Accueil (fond pierre au repos)   Réalisations (index)          Fiche (fond = matière)
    [nom   nav   tel   devis]        h1 + 4 boutons de matière     fil / h1 centré / type
         h1 (2-3 lignes)             == BRIQUE (fond brique) ==    [   photo principale   ]
         sous-titre [bouton]         [tuile] Brique                <- précédente   suivante ->
    [ Pierre bleue ][Brique][Bois]   [chantier][chantier]          texte
    == extensions (brique) ==        == PIERRE / BOIS / CARR. ==   [photo][photo] ...
    liste serif | photo              CTA devis                     travaux concernés, CTA
    == une réalisation par écran, <- -> ==
    == rénovation (pierre) : grange | liste ==
    services (6 liens, crème)
    devis : texte | formulaire

    Service (fond matière)           Devis (crème)                 Entreprise (liserés)
    h1, résumé, inclus | photo       h1                            h1 + texte | faits
    chantiers liés [ ][ ]            formulaire (4 tuiles) | tel   équipe / engagements / registre
    BCE, méthode                     méthode                       méthode, 4 échantillons

    Zone (fond pierre)               404 (crème)
    h1, réponse, 4 entrées,          3 tuiles vides, titre, liens
    adresse, horaires, FAQ

## Test de généricité
Sans les photos ni les noms, restent trois aplats brique / pierre bleue / cèdre portant un mot de matière, et un site qui change de teinte par chantier : transposable à une autre entreprise seulement si elle travaille ces matières.

## Consignes de construction et comment elles sont tenues
- 25 ans : uniquement Eric Depasse (`experienceFondateur`, page Entreprise) ; 2010 = début de l'entreprise.
- Pas de « Devis gratuit » en bouton ; gratuité seulement dans la méthode (`Methode.astro`, une fois par page).
- Aucun délai, garantie, visite offerte, aide fiscale ; aucune commune, année, surface, durée ou budget sur les chantiers.
- Photos : légende = sujet d'actifs.json (+ « en cours » si phase en_cours), précédé du titre du chantier quand des chantiers voisinent (`Vue.astro`).
- Photos floues : 480 px au plus (`largeurMax`) ; tuile Bois = recadrage vertical 480×640 d'annexe-08 (`photos/recadrages/annexe-08-tuile.webp`).
- transformation-03 : 500 px au plus (largeur_max), « en cours ».
- Teinte au survol et au focus : texte, en-tête et bouton suivent les jetons de la teinte (critique).
- Téléphone en en-tête (`appeler` forcé dans `Base.astro`) ; h1 et sous-titre exacts du cahier.

## Phase 2 · signature et mouvement (fait)
- **Survol / focus d'une tuile (bureau)** : la page entière prend la teinte en 240 ms (`body:has(.tuile…)`), en-tête et
  boutons compris (jetons de teinte : crème sur brique et pierre, encre sur bois) ; la tuile se fond dans la page, la
  photo s'avance (scale 1,035, 700 ms), le voile s'éclaircit, le titre se souligne ; focus = liseré 3 px de l'encre de la teinte.
- **Bandes tactiles (sans survol, 390)** : bandes contiguës de 40 svh (nuancier), mot à gauche ; la bande qui passe au
  milieu de l'écran donne sa teinte à la page (`body[data-teinte-active]`, script de `index.astro`, seulement après 24 px de défilement).
- **Clic** : transition de vue entre documents (`@view-transition`, Chromium 126+, sinon navigation simple). Au `pageswap`,
  seules la photo (`photo-<slug>`) et le mot (`mot-tuile`) de la tuile cliquée sont nommés ; la fiche nomme sa photo
  principale (`.fiche__scene`, `--vt`). Le fond `::view-transition` prend la teinte de la page d'arrivée
  (`html[data-teinte-page]`) : l'ancienne page s'efface en 220 ms, la photo grandit en 680 ms, la nouvelle page apparaît
  de 420 à 680 ms. À 50 % : la photo occupe deux tiers de l'écran sur la teinte, en-tête fixe, aucun texte. Bois :
  annexe-08 se fond dans annexe-05. Toute autre navigation passe par la teinte de sa destination.
- **Entrées** : M1 (`data-motion` sur les blocs texte) ; lignes des listes en serif et liste des services en CSS
  `animation-timeline: view()` (fin de course = ligne entière à l'écran).
- **États par rôle** : bouton plein ↔ contour à l'encre de la teinte, lien au soulignement qui se creuse, flèches de fiche
  qui avancent de 0,3 rem ; flèches du carrousel à l'encre de la vue courante, jauge de position sous la piste.
- **Pied** : couleur de la dernière matière vue (sessionStorage `matiere-vue`, posée par les pages teintées) sur les
  pages crème ; l'accueil garde la pierre (dernière section).
- **Au repos** : aucun mouvement, par décision (« sans bruit ») ; seule la teinte bouge, et seulement sur un geste.
- **Reduced motion** : pas de transition de vue (`@view-transition` sous `prefers-reduced-motion: no-preference`), teintes
  instantanées, même contenu.

## Phase 2b · pages intérieures (fait)
- Famille commune : le mot de matière en Newsreader italique (tuile → en-tête de groupe, fiche, service, nuancier,
  échantillons) ; chaque page garde sa teinte (fiche = matière du chantier, service = matière du service, zone = pierre).
- Index : tuile en-tête (mot, sommaire, photo). Service : nuancier des autres travaux. Zone : dalles de pierre bleue
  (#434D54 sur #4F5A62). Entreprise : liste des travaux en trois colonnes, échantillons légendés. 404 : trois plats vides.
- Textes génériques : `src/data/conseils.ts` (aucun fait sur l'entreprise).

## Révision héros (planche tour 1, 24/12) · fait
- Le premier écran s'ouvre sur la matière d'ouverture du cahier : au repos, la page de l'accueil (en-tête compris) porte la
  teinte pierre bleue #4F5A62 (`body:where(:has(.ouverture[data-ouverture='pierre']))`, spécificité nulle : survol, focus
  et bande tactile la remplacent toujours). Services et devis portent `data-teinte="creme"`.
- Tuiles : Pierre bleue (exterieur-04) en premier et la plus large (1,75fr / 1fr / 1fr ; bande de 50 svh en 390), puis
  Brique avec exterieur-08 (volume neuf en brique claire, en cours ; chantier sans fiche : la tuile mène au service
  Construction neuve), puis Bois. annexe-03 ne paraît plus sur l'accueil (image de partage : exterieur-04).

