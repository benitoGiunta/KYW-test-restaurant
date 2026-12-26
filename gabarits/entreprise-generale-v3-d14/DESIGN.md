# DESIGN d14 « Vous avez » (entreprise générale v3)

## Concept Card
- Idée : le premier écran est une phrase que le visiteur reconnaît : « Entreprise générale à Malonne : j'ai … ». La fin change seule toutes les cinq secondes ; à côté, la photo et le service qui répondent.
- Métaphore : la première phrase dite au téléphone (« J'ai un mur à ouvrir »).
- Émotion : être compris. Verbe de mouvement : compléter.
- Signature (majeure, une seule fois) : la phrase à trou du premier écran. Échos : « J'ai … » en tête des pages intérieures, rose pâle du trou, photos 4:5 à côté du texte, soulignement repris sur les liens.
- Profil visé : artisan polyvalent dont les clients arrivent avec une situation concrète. Étalon : montarville.ca (aiguillage qui part de la situation).

## Système
- Palette : prune `#4A1631` (fond), prune profond `#3A1026` (services), rose très pâle `#FBF0F5` (texte sur prune, fond des réalisations), rose pâle `#F4B3CF` (trou, bouton, texte prune dessus), secondaire `#E3C3D2` sur prune, `#6B3A55` sur rose pâle. Aucune ombre, aucune texture.
- Typo : Bricolage Grotesque variable (Google Fonts, `opsz 12..96`, `wght 400..800`, un seul fichier latin, `public/fonts/bricolage-var.woff2`). Phrase 800, situations et titres 600, texte 400. Interlettrage -0,02em sur les grands titres seulement (contrôle : rien sous -0,02em en petit).
- Grille : phrase sur 8 colonnes, photo et service sur 4 (12 colonnes, `--largeur` 80rem). Photos 4:5, coins 0, bouton 4 px.
- Motion (M1, phase 2) : verbe « compléter ». Trois traitements pour tout le site :
  1. Signature : chaque bloc de mots de la fin est une fenêtre (`.mot`, clip-path) ; l'ancienne fin monte et sort (260 ms, décalage 35 ms, WAAPI), la nouvelle monte à sa place (560 ms, expo-out, décalage 45 ms) ; le soulignement voyage avec ses mots, celui des espaces revient après l'entrée. À l'arrivée, la première fin monte une fois (700 ms, après 220 ms). La photo nouvelle se découvre de bas en haut sur la précédente (clip-path 800 ms, image de 1,08 à 1) ; la première photo (LCP) n'a aucune entrée. Le nom du service suit (fondu-montée 0,5 s, après 0,35 s).
  2. Remplissage de bas en haut : boutons (`--remplissage`), choix (voile rose 16 %), pression 0,97.
  3. Soulignement qui remonte : liens, noms de services (le trait apparaît en rose), numéro de téléphone du devis.
- Mouvement au repos : la jauge du choix pressé (trait de 3 px qui se remplit en 5 s) ; c'est elle qui déclenche la situation suivante (`animationend`), se suspend au survol, au focus, hors écran et onglet caché (reprend où elle était), s'arrête sur un choix ou Pause.
- Entrées au défilement : aucune, par décision (le mouvement se concentre dans la phrase ; le filet de 2,5 s de M1 rendrait invisibles des entrées en bas de page, et les sections restent entières dans les captures). Aucun `data-motion`.
- 390 : phrase sur trois lignes, choix sur une rangée qui défile au doigt (Pause en tête, choix pressé recentré, fondu de bord), balayage horizontal sur la phrase ou la photo ; le bouton de devis tient dans le premier écran (678-727 px sur 844).
- Mouvement réduit : aucune avance, aucune jauge, aucune animation ; la fin change d'un coup au choix.

## Wireframes

Accueil (1440×900)
```
| Entreprise Depasse      Services Réalisations Contact   0479 25 26 16  [Demander un devis] |
| Entreprise générale à Malonne :                          |            photo 4:5            |
| j'ai une salle de bain                                   |            (520 px max)         |
| à refaire            (phrase 6vw, trou souligné)         |                                 |
| [Salle de bain][Annexe][Terrasse][Mur][Toiture][Maison]  | Aménagements intérieurs →       |
| [Pause]                                                  |                                 |
| [Demander un devis]  Nos services                        |                                 |
|------------------- #3A1026 : Services (3 colonnes : Construire / Rénover / Aménager) -----|
|------------------- #FBF0F5 : Réalisations (ligne de 6, nom + service) --------------------|
|------------------- prune : Zone (une ligne) ----------------------------------------------|
|------------------- prune : Devis « J'ai … » + formulaire ---------------------------------|
| pied entreprise + pied KYW |
```
Services `/services/` : h1 « Services » précédé de « J'ai des travaux à faire », liste par catégories (nom, résumé, inclus), appel.
Service `/services/[id]/` : « J'ai … » + nom (h1) + résumé + appel | photo 4:5 ; « Pour quels projets » (inclus une par ligne) ; déroulé ; réalisations du service ; questions (2 au plus) ; appel.
Réalisations `/realisations/` : « J'ai … » (six fins = filtres) ; h1 ; grille régulière (titre, service) ; appel.
Fiche `/realisations/[slug]/` : « J'ai … » + titre (h1) + service en grand ; contexte ; travaux ; Sequence (séries vérifiées) ou grille ; liées ; appel.
Contact : h1 « J'ai un projet de travaux » (devient la situation choisie) ; formulaire | téléphone, e-mail, adresse, horaires ; zone.
404 : « J'ai… perdu cette page » en grand sur prune, appel ; services en grandes lignes sur le plan profond.

## Test de généricité
Les six situations sont les travaux réels (services[].inclus) et leurs photos viennent des chantiers du client : retirer le nom ne laisse pas un site interchangeable.

## Consignes de construction : comment chacune est tenue
| Consigne | Tenue |
| --- | --- |
| Un seul h1, texte exact au repos, ligne 20 à 24 px, phrase 6vw max, pas d'aria-live, aucune phrase en p, lien de service non-titre | `PhraseATrou.astro` ; hauteur réservée par des spans à `::before` (textContent propre) |
| Six situations, une par service | `data/choix.ts` (SITUATIONS). Toiture : « une toiture à isoler » (et non « toiture plate ») car aucune photo nette de toit plat ne cite la toiture ; `transformation-08` montre une toiture en tuiles : la phrase ne contredit pas la photo |
| Avance 5 s, arrêt survol/focus, aucune en mouvement réduit | script de PhraseATrou |
| R1 services à l'écran 2, trois catégories | `Services.astro`, `data/categories.ts` (Construire / Rénover / Aménager) |
| R2 premier écran | 1 photo visible, 1 h1, 1 appel primaire + 1 secondaire ; sous-titre « Devis gratuit… » omis (cliché de la fiche, absent de la structure et de la capture décrite) |
| R3 signature en majeur au seul premier écran | ailleurs une ligne « J'ai … » |
| R4 déclencheur et visuel ensemble | colonnes côte à côte ≥ 900 px ; vérifié à 1366×768 |
| R5 | `Sequence.astro` sur les séries vérifiées (bâtiment en pierre, garage et piscine, maison à baie cintrée) ; `Deroule.astro` avec appel sur Échange |
| R6 / R7 | pages sur la structure du socle ; `RangeeRealisations` |
| R8 | alternance prune / prune profond / rose pâle / prune |
| R9 | téléphone `nowrap` (base.css) |
| R11 / véracité | aucune légende descriptive ; phase lue dans actifs.json (`choix.ts` : etatPhoto) ; aucun délai, visite, garantie, TVA |
| Critique : formulaire pré-rempli seulement par un choix du visiteur | événement émis au clic, jamais par l'avance ; `?type=` sur /contact/ |
| Critique : sanitaire-04 à 520 px max | colonne photo bornée à 32,5rem |
| Critique : hauteur réservée | pile de spans de réserve |
| Critique : 1366×768 | h1, choix, Pause, bouton et photo dans la fenêtre (capture) |

## R1 à R11
| Règle | Écran / composant | Seuil |
| --- | --- | --- |
| R1 | écran 2, `Services` ; « Services » en nav | lien vers chaque page service |
| R2 | premier écran | ≤ 3 images, 1 h1, 2 niveaux, ≥ 14 px |
| R3 | phrase à trou seule en majeur | échos une ligne |
| R4 | phrase + choix + photo | 1440×900 et 1366×768 |
| R5 | `Sequence`, `Deroule` | pas de grille 2×2 |
| R6 | services/[id], realisations/[slug] | sections distinctes |
| R7 | RangeeRealisations | titre seul, service en petit |
| R8 | alternance de fonds | 2 plans au moins |
| R9 | `a[href^=tel]` nowrap | une ligne |
| R10 | six situations + six réalisations (5 segments) | aucun segment dominant |
| R11 | pas d'annotation technique | omettre |
