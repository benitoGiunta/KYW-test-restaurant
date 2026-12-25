# DESIGN · consultants-gestion-d11 « Cinq temps » (ex « Cinq atouts », révision de collection 25/12/2026)

## Concept Card
- Idée : la phrase `cabinet.atouts_intro` reste fixe, ses cinq compléments prennent sa fin l'un après l'autre (1/5 à 5/5).
- Métaphore : le tableau à volets qui bascule d'une ligne à la suivante. Verbe : basculer. Émotion : conviction.
- Signature (phase 2) : à 50 %, « notre vaste carnet d'adresses d'acquéreurs et d'investisseurs potentiels », compteur 3/5.
- Étalon : quinngtl.com (présence d'une grande phrase). Ni mot à mot, ni brun, ni photo, ni services numérotés.
- Test de généricité : les cinq compléments sont la phrase exacte de Closing ; sans eux la page n'existe pas.

## Système
- Couleurs : fond #141414, encre #F1EEE8, accent #7BC47F (compléments, réponses, bouton), filet #2A2A28,
  compteur #8C8A84, discret #B9B6AE. Sombre partout.
- Typo : Zilla Slab 400/600 (titres, phrase, réponses), Work Sans 400 (texte), auto-hébergées dans `src/fonts`
  (Google Fonts). Zéros non barrés vérifiés sur le BCE.
- Tailles : h1 34 à 82 px (toujours le plus grand) ; complément 28 à 60 px ; phrase fixe 22 à 36 px.
- Grille 12 colonnes (`.douze`, `.col-titre` 1-4, `.col-corps` 5-12) ; suites numérotées 10 + 2 (`.suite`).
- Rayon 0, aucune ombre, aucune texture. Portraits N&B bornés à `largeur_max` (320 px au plus).
- Mouvement (code M2, phase 2 faite) : verbe « basculer », rotateX + translateY, jamais d'opacité.
  - Signature (`motion/atouts.ts`, `data-motion="atouts"` sur `.phrase`) : mode **volets** si ≥ 1024×680 ET si la
    section entière tient dans la fenêtre (sinon mode liste) ; section épinglée 145 vh (`start: top top`, en-tête
    compensé par `--decale`) ; zone = hauteur du plus long atout ; bascule à 20/40/60/80 % (sortant 0,32 s power2.in,
    entrant 0,36 s back.out) ; compteur de l'atout actif en encre ; dessous, l'index des cinq (`.phrase__index`,
    aria-hidden, boutons tabindex -1, clic = saut à l'atout), atout courant en vert. Corps bornés en vh sous
    `.est-epinglee` (1366×768 et 1280×800 restent épinglés). Le bouton `.phrase__fin` s'efface en volets (doublon).
  - Mode **liste** (390, fenêtres basses) : chaque atout, volet suspendu par le haut (rotateX -72°), retombe à son
    entrée (IO, délai 90 ms par rang) ; ceux sautés par ancre sont posés sans animation.
  - Entrées : `data-motion="bascule"` sur les h2 de l'accueil (rotateX -32° → 0, sans opacité, état de départ lisible).
  - Survols : boutons et actions d'en-tête = volet d'encre qui monte du bas (`background-size`) ; liens de navigation
    et `a.ligne__nom` = filet vert tracé de gauche ; `.lien` garde son soulignement, qui passe au vert. Mêmes états au
    `:focus-visible` ; transitions seulement sous `prefers-reduced-motion: no-preference`.
  - Au repos : pas de mouvement continu (décision : la conviction se dit par la phrase immobile ; un volet qui
    bougerait seul ferait panneau publicitaire).
  - Reduced motion et sans JS : la liste des cinq, statique, `.phrase__index` masqué, aucun épinglage.
  - Pages intérieures (phase 2b, `motion/crans.ts`) : `reponse` = sous une question fixe, chaque morceau de réponse
    retombe comme un volet suspendu (rotateX -60°, IO, 90 ms par rang, mode liste d'`atouts.ts`) ; `crans` = suite
    listée en entier (méthode 1/5-5/5, deux temps 1/2-2/2), le cran qui passe la ligne de lecture (55 %) bascule et
    passe au vert, les autres en discret ; grand compteur vert dans la colonne de titre, collant ≥ 900 px, dont le
    chiffre bascule. Aucun épinglage ni masquage hors accueil.
  - En-tête 1024-1279 : « Accueil » masqué, téléphone en « Appeler » (le nom n'est plus tronqué).

## Wireframes
```
Accueil            [en-tête : Closing · liens · tél · Demander un entretien]
  h1 (10/12)
  présentation ........................ [Demander un entretien]
  phrase fixe
  complément (grand, vert) ...................... 1/5   (x5 ; phase 2 : une seule zone de 3 lignes)
  [Demander un entretien]
  Approche : titre | 2 paragraphes, puis 3 portraits d'associés
  Transactions | Conseil financier (2 listes)
  Neuf clients (lignes) + chiffre FUSACQ | registre
  Équipe (8 lignes)   ->  Premier entretien
/expertises        h1 · famille > [nom | question puis réponse qui bascule]
/expertises/[id]   h1 · question · actions / Deux temps 1/2 2/2 / repère + questions / méthode / cas / registre / voisines
/etudes-de-cas     h1 · [titre, secteur | contexte fixe, puis rôle et suite qui basculent] x9 · registre 28
/cabinet           h1 · phrase · fiche / Cinq temps 1/5-5/5 / équipe (portrait + parcours) / publications / bureaux
/contact           h1 · phrase d'invitation fixe / formulaire V1 | téléphone, adresse, bureaux
/proposition       h1 · avertissement slab vert / formulaire V2 | repères
404                « Cette page n'existe pas » · liens
```

## Consignes de construction : comment elles sont tenues
| Consigne | Tenue |
|---|---|
| h1 le plus grand, métier + Namur ; tél. en en-tête | `--t-xxl` > `--t-complement` ; EnTete du socle |
| Portraits bornés, alt = sujet | `Portrait.astro` + `actifs.json` (chargeur du socle lit `consultants`) |
| Entretien : seul « sans engagement » ; aucun honoraire | `premierEntretien` seul affiché |
| Chèques-entreprises : Thierry Dehout seul | parcours de sa fiche uniquement |
| FUSACQ libellé complet + « déclaré » ; pas de compteur animé | accueil, texte simple |
| Transactions sans montant, rôle si connu | registre et fiches |
| Aucune citation ; R-Medic sans résultat | `resultat` affiché s'il existe |
| Atouts jamais sans leur phrase | une seule section (accueil), sous `atouts_intro` |
| Méthode : cinq titres dans l'ordre sur /cabinet | vérifié au grep de la page construite |
| Formulaires V1 / V2, avertissement, RGPD, pas d'e-mail général | Formulaire + MentionDonnees du socle |
| Logo orange | non utilisé (nom en slab) |
| Clichés, adresse, ni comptabilité ni crédit | textes du gabarit ; `controle-gabarit` (interdits) 0 FAIL |
| Bureaux sans numéro propre | masqué (cabinet), absent (contact) |
| Pas de page par cas | index seul |
| Pas de carte Flandre ; aucune preuve ajoutée aux atouts | rien |
| Bascule sans passage d'opacité, 3 états distincts, ≤ 150 vh | 145 vh ; 0 % atout 1 (1/5), 50 % atout 3 (3/5), 100 % atout 5 (5/5) ; aucune opacité |
| Sous-titre sans « … » | `cabinet.presentation.texte` entier |

## Révision de collection (25/12/2026)
- Signature : même mécanique (phrase fixe, complément qui bascule, compteur, index en volets), contenu changé : la question
  « Où en est votre projet à Namur ? » reste fixe et les cinq temps réels de `methode` basculent (titre en slab vert,
  glose de `reperes.ts` dessous ; ≥ 1280 en volets, titre 7/12 et glose 5/12 côte à côte). 390 : liste qui bascule.
- Premier écran sans aucun portrait (cahier `typo_seule`, I7) ; h1 « Du premier contact au closing, une transmission en
  cinq temps » ; ≥ 1280, chapeau et bouton à droite du h1 (colonnes 9-12).
- Associés : dans « L'équipe » (avant-dernière section), portraits 260 px à 1440, 170 px à 390 (2 colonnes), nom et rôle
  en 16-17 px ; plus de portraits dans « Un moment clé ».
- Les cinq atouts (compliments) passent sur /cabinet/ (« Cinq atouts », crans 1/5 → 5/5, inactifs en encre, actif en
  vert) ; la méthode n'est plus sur /cabinet/ (doublon de l'accueil évité) ; les fiches renvoient à `/#methode`.
