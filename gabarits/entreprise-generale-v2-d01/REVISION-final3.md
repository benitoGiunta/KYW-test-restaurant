# Révision finale 3 : entreprise-generale-v2-d01 « Numéro direct » (25/12/2026)

Entrées : `JURY-final3.md` (verdict calculé), `jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`.
Mesures : script Playwright maison (`launch` de browser.mjs) sur `scripts/serve-gabarit.sh 6320`, accueil, /services/interieur/,
fiche salle de bain, /devis/ à 1440, 768, 390, et 1440 en mouvement réduit. Contrôle : `qa/controle-revision.json`.

| # | Niv. | Correction | Statut | Preuve / motif |
|---|---|---|---|---|
| 7 | F0 | « EN COURS » sur l'avant de la grange et sur des ouvrages finis | fait | `metier.ts` : `etatDe()` lit `phase` avec le sujet : « Avant travaux » seulement si le sujet le dit ; `en_cours` + motif d'inachevé dans le sujet principal (avant le « ; ») = « Gros œuvre » ou « En cours » ; ouvrage fini dont seul le reste est inachevé (abords en terre, sol brut) = « Finitions en cours ». Aucune mention si la légende la dit déjà (grange « avant travaux » : 0 étiquette). Sur la fiche, « Finitions en cours » est dit une fois au niveau du chantier (liste « Le chantier en photos »), plus sous chaque photo : fiche salle de bain, 0 étiquette sous les photos. Vignettes et couvertures triées par `rangEtat()` (fini, finitions, chantier, gros œuvre, avant) : la vignette d'un chantier est la vue la plus finie. |
| 1 | F1 | Statut absent sur les pages services et /entreprise/ | fait | Même fonction `etat()` posée sous chaque légende des services (photo de tête, cas par poste, galerie) et de /entreprise/ ; mesuré : /services/interieur/ porte « Finitions en cours » sous sanitaire-05/08. Mention en `display: table` sous la légende (F3 19 : jamais collée au dernier mot). |
| 8 | F1 | Volet avant/après sur un tiers de la largeur | fait (dans la contrainte) | Volet gardé à 500 px (largeur_max des deux sources, jamais agrandi) mais centré dans un triptyque « Avant | volet | Après » qui occupe la mesure : 1440, `.avant-apres` 1376 px, volet x 470, légendes à 32 et 1018 ; 768, volet centré (x 134), légendes en deux colonnes dessous ; 390 empilé. La pleine largeur ou 8 colonnes demanderait d'agrandir une source de 677 px (consigne largeur_max) : non appliqué. |
| 9 | F1 | « Sur nos chantiers » à une ou deux images, moitié droite vide | fait | Grille `.galerie-remplie` (services avec ≤ 3 photos ou petites sources, toutes les fiches) : dès 1024, colonne de titre `minmax(13rem, 1fr)` + une piste par photo bornée à sa largeur utile (≤ 640) ; dessous, `auto-fit` en deux colonnes. Mesure : /services/interieur/ 1440, la photo finit à 1408 (bord de mesure) ; fiche salle de bain 1440, trois photos jusqu'à 1408 ; 768, trois colonnes jusqu'à 750. |
| 10 | F1 | Fiches sans récit (demande, étapes, résultat, commune, année) | en partie | Commune, année, demande et durée sont `null` dans donnees.json (déjà demandés : `a-demander-au-client.md` point 1) : rien inventé. Ajouté : les étapes photographiées du chantier (« Gros œuvre / En cours / Finitions en cours / Terminé », avec les numéros des photos), lues dans actifs.json. |
| 11 | F1 | Premier écran d'accueil timide | fait | h1 de 80 px à `clamp(4.25rem, 7.4vw, 8rem)` (≈ 107 px à 1440), photo du service passée à 6/11 de la largeur, colonne du numéro sous le titre, liste des services qui commence sous le pli à 1440×900. |
| 2 | F2 | Colonne du numéro absente de l'accueil ; numéro de fin sur une ligne | fait | `ColonneNumero variante="accueil"` dans l'ouverture dès 1024 (numéro, horaires, libellé du service actif qui change avec la ligne via l'événement `ligne-active`, « Voir le service ») ; numéro de fin en quatre lignes (un groupe par ligne) dès 1024, corps `min(17vh, 10rem)` borné en rem pour la capture pleine page. |
| 12 | F2 | Accueil : liste, texte, grille | fait | Nouvelle section « Gros œuvre, élévation, finitions » : les états lus dans actifs.json, chacun montré par une vraie photo de chantier titrée par sa réalisation (jamais une photo déjà sur l'accueil, un chantier par étape), numérotés 01-03 en capitales condensées, filet brique. Titre d'abord « Du gros œuvre à la finition » : refusé par le contrôle (cliché de la fiche métier). |
| 13 | F2 | Même bloc avant/après et mêmes phrases trois fois | fait | Prop `mode` et notes propres à l'accueil (« La grange telle que nous l'avons trouvée… » / « Parement en pierre, pignon vitré, oculus et porte en bois. ») et consigne propre au service Rénovation ; la fiche garde les légendes d'actifs. |
| 15 | F2 | Numéro de fin invisible en réduit (pleine page) | fait | `prefers-reduced-motion` : animation neutralisée, opacité 1 ; mesuré à 1440 réduit : opacité des quatre groupes = 1. Corps sans vh non borné (cause probable en capture pleine page). |
| 3 | F2 | /realisations/ en grille de vignettes | non fait | Plafond de réponses atteint ; la liste liée à aperçu existe (`ListeLiee large`) : à reprendre en premier à la passe suivante. |
| 14 | F2 | /realisations/ : titre au-dessus de la photo sous 1440 | non fait | Même page que 3 ; se règle avec la refonte de l'index. |
| 16 | F2 | Carte de zone en polygones qui se chevauchent | non fait | Plafond de réponses ; contours réels des provinces à tracer. |
| 17 | F2 | Portrait d'Eric Depasse et de l'équipe | non fait (donnée absente) | Aucune photo avec visage dans le dossier ; déjà demandé (`a-demander-au-client.md` points 4 et 16). |
| 4 | F3 | /devis/ : vide sous le numéro | fait | Les étapes « Échange / Devis » passent sous le numéro, dans la colonne gauche (bloc collant retiré). |
| 22 | F3 | « Échange / Devis » sans titre | fait | Titré « Comment ça se passe ». |
| 5 | F3 | Moitié droite vide autour de médias | fait | Par 8 et 9 (triptyque, galerie qui remplit). |
| 18 | F3 | En-tête à 768 sans numéro | fait | De 600 à 1023 px, le bouton d'appel affiche le numéro (horaires dessous). |
| 19 | F3 | « EN COURS » collé au dernier mot | fait | `.etat` en `display: table`, toujours sous la légende. |
| 20 | F3 | Fil d'Ariane qui commence par « / » | fait | Séparateur porté par la fin de l'élément précédent (`li:not(:last-child)::after`). |
| 21 | F3 | « Cinq choses tenues » | fait | « Cinq engagements ». |
| 6 | F3 | Bouton « Appeler » fixe absent à 390 | non fait | `AppelFixe` existe, masqué au premier écran et sur le numéro de fin : il n'apparaît qu'au défilement réel, que la capture pleine page ne fait pas. |

## Contrôle
Build OK ; `qa/controle-revision.json` : voir ci-dessous (mesure finale).
Mesure finale : **0 FAIL**, 20 WARN (page-pauvre ×15 : récits de chantier absents des données, demandés au client ;
image-surdimensionnee ×3 ; cliche-metier ×2 : « devis gratuit » et « 25 ans », faits du client). Un premier passage
donnait 2 FAIL (espace avant « : » dans la consigne du volet, cliché « du gros œuvre à la finition » en titre) : corrigés.
`apercu.png` recopié (haut de l'accueil changé). Piège ajouté à `agents/lecons/portfolio-revision.md`.
