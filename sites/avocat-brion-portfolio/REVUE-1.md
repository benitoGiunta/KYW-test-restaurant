# Revue portfolio · Yvon Brion (avocat-brion) · passe 1

Verdict : **BLOQUANT** (2 F0, 4 F1, 7 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un sommaire de dix volets en affiches bicolores saumon et noir, une matière par écran, avec un index en pied de fenêtre qui bascule de l'une à l'autre.

## Scores /10

- Design : 7. Palette et typographie nettes et tenues (`h_d_*`, 1440) ; les pages intérieures se réduisent à un grand signe et une phrase dans de grands aplats.
- Usabilité : 5,5. Téléphone visible au premier écran, mais index mobile inutilisable au-delà du volet 03 et en-tête perdu dès le premier défilement.
- Créativité : 7. La bascule en lamelles et l'index à dix colonnes sont une signature reconnaissable.
- Contenu : 5. Aucun chiffre ni avis inventé, mais lien déontologie mort, consignes non sourcées, huit pages de matière quasi vides.
- Technique : 8. Build 17 pages, 0 erreur console, 0 débordement à 1440 / 390 / 360, 61 liens internes et ancres sans erreur, 0 violation axe serious/critical, LCP mobile 884 ms, CLS 0,024.

## Contrôles faits

- QA-revue1.md et ses planches. Compléments : 17 pages à 1440, 390 et 360 (axe, console, débordement, liens) ; captures des pages non couvertes ; accueil au défilement, au clavier (40 Tab), en mouvement réduit et sans JS ; menu et formulaire.
- Grep déontologie § 9 : 3 occurrences sur `contact/index.html`, toutes dans l'URL encodée de la carte (faux positifs). Aucun « spécialiste », avis, tarif ni promesse de résultat.
- Mention maquette, pied KYW et `noindex` présents sur les 17 pages. Formulaire : `mailto:`, `data-endpoint=""`, mise en garde au-dessus du bouton.
- La violation de contraste « 404 » du QA est la réponse brute de `serve.mjs` : `/404.html` n'en a aucune.

## Findings

### F0 bloquants

**F0-1 · `deontologie` (§ 7) · lien vers le code de déontologie mort.**
`src/data/site.ts:83` : `https://avocats.be/fr/deontologie`.
Preuve : `curl -L` rend **404** (l'accueil avocats.be rend 200). Le lien est dans le pied de toutes les pages, sur `/avocat/` et sur `/mentions/`.
Correction : `https://avocats.be/deontologie` (200, titre « Déontologie | AVOCATS.BE », lien utilisé par l'accueil d'avocats.be). Reconstruire.

**F0-2 · `T-invente` / `deontologie` (§ 1 et § 8) · consignes et procédure prêtées au cabinet, absentes du dossier.**
Le § 8 n'admet les documents à apporter que si le cabinet les publie ; il ne publie rien.
- `src/pages/honoraires.astro:20` : « Vérifiez vos contrats d'assurance (habitation, véhicule, familiale) et apportez-les au rendez-vous. »
- `src/pages/rendez-vous.astro:40` : « Si vous avez une assurance protection juridique, ayez vos références de contrat sous la main. »
- `src/pages/contact.astro:25` : « Contactez le cabinet avant de vous déplacer pour convenir d'un rendez-vous. »
- `src/data/site.ts` (recouvrement, pénal, étrangers) : « Rassemblez le contrat ou la commande, les factures et les rappels envoyés », « la montrer à un avocat sans attendre, avec les autres documents reçus », « conservez la décision et la date ».

Correction : supprimer ces phrases (et le titre « Protection juridique » de `/rendez-vous/` s'il reste vide). Les règles de droit générales qui les précèdent peuvent rester.

### F1 majeurs

**F1-1 · Index mobile : le volet actif sort de l'écran.**
`src/motion/panneau.ts:34` et `:161` posent `aria-current` sans faire défiler le rail.
Preuve à 390 px : volet 04 actif à x = 360-480, 07 à x = 720-840, 09 à x = 960-1080, `scrollLeft` = 0. `h_m_5.png` (06 Jeunesse) et `h_m_9.png` (10) montrent toujours « 01 02 03 04 » sans aucun repère actif.
Correction : à chaque changement d'index, `rail.scrollTo({ left })` pour centrer l'entrée active (sans `scrollIntoView`, qui déplacerait la page) ; immédiat en mouvement réduit.

**F1-2 · `T-faux` · « juges aux affaires familiales » n'existe pas en droit belge.**
`src/data/site.ts:33`, affiché sur `/matieres/famille/`. C'est la phrase du site actuel, mais le terme est français.
Correction : « les juges de la famille » (ou « le tribunal de la famille »), et noter l'écart pour le client.

**F1-3 · Huit pages de matière quasi vides, contraires au dossier.**
`dossier.md` : « Sections à NE PAS faire : pages détaillées par matière (au-delà de famille et divorce) ».
Preuve : `/matieres/penal/`, `etrangers`, `succession`, `jeunesse`, `roulage`, `saisies`, `assurances`, `recouvrement` contiennent la phrase de l'accueil, une ou deux phrases générales non fournies par le cabinet, puis le même bloc « Comment votre dossier est suivi » (`p1440.png`, `_matieres_assurances`).
Correction : ne garder que `famille` et `divorce` ; pour les huit autres, retirer « En savoir plus » et la page (ou les regrouper en une liste sur une page unique), et mettre à jour `/avocat/`, le précédent/suivant et le sitemap.

**F1-4 · Répétitions entre pages.**
`/matieres/famille/` : « La collaboration entre parents est recommandée, notamment par la médiation » est écrite dans l'affiche puis recopiée mot pour mot dans le paragraphe suivant. Le bloc concertation / accord / courant / protection juridique apparaît sur l'accueil, `/avocat/` et les 10 pages de matière (`src/pages/matieres/[id].astro:23`).
Correction : une phrase d'affiche différente du corps ; le bloc relation sur `/avocat/` (et l'accueil), avec un simple lien ailleurs.

### F2 mineurs

- **F2-1 · En-tête perdu au défilement.** `src/styles/base.css:21` (`position: absolute`). L'accueil fait environ 11 000 px : dès le volet 02, plus de téléphone, de menu ni de nom (`h_d_05.png`, `h_m_25.png`). Correction : en-tête ou barre basse persistante avec « Appeler » à côté de « Rendez-vous ».
- **F2-2 · Corps sous 17 px (§ 8).** Libellés de l'index à 12,8 px (`base.css:52`, `--t-xs`), pied à 16 px (`base.css:77`), légende photo à 14 px, boutons à 16 px. Correction : 17 px au moins, libellés d'index compris.
- **F2-3 · Cibles sous 44 px (§ 8).** Liens du pied (téléphone, GSM, e-mail, mentions, rendez-vous) à 32 px (`base.css:80`). Correction : `min-height: 44px`.
- **F2-4 · Identité faible au premier écran.** Le `h1` « Yvon Brion, avocat au barreau de Namur » est masqué (1 × 1 px, classe `sr`) ; à l'écran, le plus gros élément est « 01 », le nom n'est qu'un surtitre et « BRION » un petit logo. Correction : rendre le nom et « avocat au barreau de Namur » lisibles en titre du premier volet.
- **F2-5 · Meta description identique** sur 7 pages (accueil, avocat, contact, honoraires, rendez-vous, mentions, 404) : `src/layouts/Base.astro:17`. Correction : une description par page, sans fait nouveau.
- **F2-6 · Grand vide en haut des volets mobiles.** Un tiers à la moitié de l'écran reste en aplat au-dessus du numéro (`h_m_05.png`, `h_m_25.png`, `h_m_9.png`). Correction : remonter ou agrandir la composition, ou y placer le nom de la matière.
- **F2-7 · Signe « 5000 » sur `/contact/`** (le code postal en affiche géante, `_contact_1440.png`) : lu comme un chiffre sans sens. « € », « § » et « RDV » sont du même registre décoratif. Correction : au moins remplacer « 5000 » par « Namur » ou retirer le signe.

### F3 finitions

- F3-1 · axe (moderate) sur les 17 pages : `landmark-no-duplicate-contentinfo` (pied du site + pied KYW) et `region` (`.pastille` hors de tout repère).
- F3-2 · Volet 01 de l'accueil sans « Domaine de prédilection », présent sur 02 et 03.
- F3-3 · « Langue : français » (`src/pages/avocat.astro:20`) : présent dans `donnees.json` mais déduit du site ; à retirer si le cabinet ne le publie pas (§ 3).
- F3-4 · `/mentions/` : titre et `h1` « Mentions » au lieu de « Mentions légales ».
- F3-5 · La phrase « tribunaux en Belgique… France et Grand-Duché » est répétée sous « Venir au cabinet » (`/contact/`), où elle n'aide pas à venir.

## À confirmer avant toute publication réelle (hors correction du site)

- Adresse : le site affiche celle de la BCE (Chaussée de Charleroi 63/002) ; le site actuel du cabinet et `data/avocats.json` disent Rue des Quatre Maisons 1.
- Photo de Namur : auteur et licence inconnus.

## Ce qui est bien (à ne pas casser)

1. Mouvement réduit et sans JS : les dix volets s'empilent, tout est lisible (`rm.png`), et le clavier atteint chaque lien sans élément masqué une fois le défilement posé (20 liens de volet sur 20, à 1440 et 390).
2. Prudence déontologique : « domaine de prédilection » au lieu de « spécialiste », aucun tarif, mise en garde exacte au-dessus du formulaire, mentions avec BCE, TVA, Ordre et RGPD.
3. Palette à fort contraste et pages légères : 0 violation de contraste, environ 420 Ko pour la page la plus lourde.
