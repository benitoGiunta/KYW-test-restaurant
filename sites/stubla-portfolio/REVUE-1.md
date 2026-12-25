# Revue portfolio · Cabinet d’avocats STUBLA · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : deux portes, « patrimoine » et « entreprise », séparées par une ligne cousue sur laquelle les matières communes passent d'un côté ou de l'autre.

Scores /10 :
- design 7,5 : deux aplats nets (craie, pétrole, soufre), hiérarchie lisible de 320 à 1440 (planche d'accueil, captures ciblées à 9 tailles).
- usabilité 7 : nom, adresse et téléphone au premier écran aux 9 tailles ; mais consigne « couture » obscure et 3 fils sur 5 sans texte au repos.
- créativité 7,5 : la couture est une signature propre au cabinet (clic, flèches, repli mobile en boutons).
- contenu 6 : faits sourcés et matières bien attribuées, mais bloc honoraires incomplet et deux phrases cassées.
- technique 8,5 : 19 pages sans erreur console ni débordement (390 et 1440), 64 liens internes et ancres sans lien mort, 0 violation axe sérieuse.

## Findings

### F0 bloquant

**F0-1 · deontologie · `src/pages/honoraires.astro:18` · assiette de l'honoraire de résultat tronquée**
- Publié : « … sur base des montants récupérés ou des dettes évitées. »
- Source (`site-actuel/textes/conditions-genarales.txt` § 6.6) : « … des montants récupérés ou des dettes évitées, **en principal et intérêts, majorés des amendes, pénalités ou accroissements**. »
- La condition retirée élargit l'assiette, donc le prix (déontologie § 2.7 : repris depuis le texte source, pas depuis un résumé).
- Correction : reprendre la phrase entière. Compléter aussi `data/avocats/stubla/donnees.json` > `honoraires.complement_resultat`, qui porte la même troncature.

**F0-2 · deontologie · `src/pages/honoraires.astro:17` · majoration d'urgence gommée**
- Publié : « ajustable à la hausse et à la baisse selon notamment l'importance de l'affaire et l'urgence du dossier (…) ».
- Source § 6.3 : « Ce taux sera, par exemple, **majoré** en cas de demande d'intervention en urgence. »
- Le lecteur ne sait pas que l'urgence augmente le taux (§ 2.7 cite la majoration d'urgence).
- Correction : ajouter « Il est notamment majoré en cas de demande d'intervention en urgence (prestations après 19 heures, le week-end ou disponibilité immédiate). » (« notamment », pas « par exemple ».)

### F1 majeur

**F1-1 · `src/pages/honoraires.astro:22` · liste des débours présentée comme fermée**
- Source § 6.5 : « peuvent être les suivants, **sans que cette liste ne soit limitative** ».
- Correction : « Facturés en plus, notamment : droits de greffe, … ».

**F1-2 · `src/data/site.ts:76` · phrase TVA devenue fausse**
- Publié : « La TVA au service de vos activités, projets et opérations … ». Visible sur `/patrimoine/`, `/entreprise/`, `/matieres/tva/` et sa meta.
- La source dit « **Notre expertise en matière de** TVA au service de vos activités » : une fois le sujet retiré, c'est la taxe qui sert le client.
- Correction : « Notre cabinet intervient en matière de TVA pour vos activités, projets et opérations (notamment immobilières), tant en consultation qu'au cours de litiges avec l'autorité fiscale. »

**F1-3 · `src/data/site.ts:89` et `:93` · français cassé sur les cartes « Avocats concernés »**
- Publié sous Me Florence Urbain : « Restructuration, de transmission et de création d'entreprises » (`/matieres/restructuration/`, `/matieres/transmission/`).
- Cause : fragment de phrase mis en majuscule (`[id].astro:39`).
- Correction : « Restructuration, transmission et création d'entreprises » (libellé de sa fiche dans `avocats[].matieres`).

### F2 mineur

**F2-1 · `src/components/Couture.astro:22` · jargon de conception visible**
- « Sur la couture : passez une matière d'un côté. » Le visiteur ne sait pas ce qu'est « la couture » et la phrase ne dit pas ce qu'il obtient.
- Correction : « Choisissez, pour chaque matière, le côté patrimoine ou le côté entreprise. »

**F2-2 · `src/pages/avocats.astro:16-23` · au téléphone, les coordonnées précèdent le nom**
- Capture 390 : portrait, e-mail, téléphone, LinkedIn, puis « Me Fatmir Stubla ». Même ordre au lecteur d'écran.
- Correction : nom et titre avant les liens dans le DOM ; au bureau, garder les deux colonnes par placement de grille.

**F2-3 · `src/data/site.ts:80` · « Durant toute la durée … durant tout litige » et « nous vous … négocions »**
- Phrase visible sur les deux portes et la page Contrôles.
- Correction, sans fait ajouté : « Pendant toute la procédure administrative et, à défaut d'accord, judiciaire, nous vous conseillons, vous assistons et vous défendons, et nous négocions, lors de tout litige ou contrôle vous opposant à l'autorité fiscale. »

**F2-4 · typographie · espaces sécables avant « : », « ; » et « % »**
- Dans `dist/` : 29 « : », 4 « ; », 2 « % » précédés d'une espace ordinaire.
- Visible à 390 sur `/mentions/` : une ligne commence par « ; Ordre des barreaux ».
- Correction : U+00A0 (vérifier par code de caractère dans `dist/`).

### F3 finition

- **F3-1** · `og.jpg` (et photo de `/contact/`) : la statuette de Thémis à la balance est au centre de l'aperçu partagé, avec les reliures (cliché § 8). Photo réelle du bureau, donc pas F0 ; recadrer l'OG hors statuette ou la composer en typographie.
- **F3-2** · 390 : logo d'en-tête 81 x 35, liens du menu et « Écrire au cabinet » à 43 px de haut (cible 44 px).
- **F3-3** · axe `region` (modéré) sur `.coordonnees` (`Header.astro:19`), relevé notamment sur Contact, Honoraires, Mentions et la 404 : placer la barre dans un repère.
- **F3-4** · 8 WARN d'audit : meta descriptions des matières au-delà de 160 caractères (résumé entier repris en `description`, `[id].astro:13`).
- **F3-5** · `/conferences/` : la source a deux entrées au 22 avril 2020 ; le séminaire sur les risques fiscaux en investissement immobilier privé à cette date manque (`actualites.txt`), ici et dans `donnees.json`.
- **F3-6** · `src/data/site.ts:95` : « Chèques-entreprises pour un projet d'acquisition ou de cession » figure comme une situation ; écrire la phrase du cabinet (« Vous pouvez bénéficier de chèques-entreprises pour l'assistance apportée … »).
- **F3-7** · `/mentions/` : la politique du cabinet liste les droits de la personne (accès, rectification, effacement, opposition) et leur exercice à fs@stubla.law ; une phrase les reprendrait.
- **F3-8** · accueil : sous la couture, les blocs « Votre patrimoine » et « Votre entreprise » répètent les intitulés et les listes des deux portes.

## Contrôles passés

- **ALERTE « préférentiel »** : levée. Annuaire AVOCATS.BE consulté ce jour : cinq « Matière préférentielle » pour Fatmir Stubla, identiques au site ; aucune pour Florence Urbain (aide juridique acceptée), et le site n'en affiche pas.
- **§ 9 « experts-comptables », « expert-conseil », « expert agréé », « succès »** : mots de la source, aucun titre de spécialiste.
- **Avocats et matières, dans les deux sens** (fiche, pages matière) : aucune attribution non prouvée, aucune matière de fiche perdue.
- **Mentions (§ 7)** : dénomination, SRL, deux avocats et barreau, deux BCE, adresse, `tel:`, `mailto:`, Ordres, code de déontologie, protection des données présents.
- **Liens** : code de déontologie et aide juridique en 200. Larcier 405, RTL 403, LinkedIn 999 (refus des robots). `kyngroup.be` (pied KYW partagé) a répondu 503 depuis ce poste : à revérifier, hors site.
- **Formulaire** : JS coupé, bouton inactif et rien ne part ; JS actif, message préparé par `mailto:`, mise en garde au-dessus du bouton.
- **Navigation** : Tab et Maj+Tab à 390, 900 et 1440 sans focus masqué (les alertes du script sur la barre d'adresse, placée au-dessus de l'en-tête, sont fausses) ; retour arrière à la position quittée ; ancre `#florence-urbain` sous l'en-tête à 1 px près.
- **Texte** : aucun texte sous 17 px sur les 19 pages ; photos sans dossier ni nom lisible à la taille publiée.

## Ce qui est bien

1. La couture : mots du cabinet de chaque côté, clic répété qui revient au centre, version mobile en deux boutons explicites.
2. Aucun vocabulaire de spécialité, de garantie ou de satisfaction repris du site actuel ; libellés par personne tirés de sa fiche.
3. Premier écran complet (nom, adresse, téléphone, « Écrire ») de 320 px à 1366, y compris en 844x390.
