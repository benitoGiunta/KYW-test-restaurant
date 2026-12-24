# Revue awwwards · Goisse-Lamal & Associés · passe 1

Verdict : BLOQUANT (2 F0 de déontologie, 2 F1, 7 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le cabinet rural comme un plan cadastral, chaque matière est une parcelle bornée par des jalons rouges.

Scores /10 :
- Design : 7. Plan de parcelles, palette de champs et grotesque large tenus sur les 7 pages (`p-desk.png`) ; en-tête mobile éclaté (`p-mob.png`).
- Usabilité : 7. Ancres justes après navigation (cible à 16 px, 8 cas) et aucun débordement ; adresse absente du premier écran des pages intérieures entre 1024 et 1366 px.
- Créativité : 7. Le bornage est propre au cabinet ; les pages intérieures redeviennent des registres à deux colonnes.
- Contenu : 6. Très ancré dans la source, mais une promesse tirée d'un « deux raisons » et un crédit photo sans auteur.
- Technique : 8. 0 erreur console, 0 requête en échec, 234 liens internes et ancres sans casse, rien n'est envoyé sans JavaScript ; 1 violation axe sérieuse.

## Contrôles faits

- Contrôle métier (`QA-revue1.md`) : aucune ligne ALERTE. Les extraits d'honoraires ne portent aucun montant.
- Grep § 9 : `expert` = « experts / expertises » (frais de justice), `10 ans` = conservation RGPD, `%` = valeurs CSS et URL encodées. Rien à retenir.
- Couples avocat ↔ matière (script sur le `dist/`, 7 matières et 4 fiches contre `donnees.json`) : 11 contrôles, 0 écart. Vincent Lamal en droit civil est confirmé par sa fiche.
- Tarifs : aucun montant sur le site ; la page Honoraires a été comparée à `textes/honoraires.txt` entier (conditions de paiement volontairement non reprises, honoraire « service rendu » dans le même bloc que la base).
- Mentions contre le § 7 : SRL, BCE, TVA, les 2 adresses, `tel:`, `mailto:`, fax, 4 avocats et barreau, BCE d'Eléonore Goisse, Ordre, `https://avocats.be/deontologie` (200), RGPD. Complet (assureur non publié).
- Formulaire : mise en garde au-dessus du bouton, bouton désactivé sans JS, aucune requête à la soumission JS coupé, aucune valeur fictive.
- Mouvement de repos : le tour des jalons est arrêté à 10 s (captures identiques à 10 et 20 s).

## Findings

### F0 bloquant

**F0-1 · deontologie (promesse de résultat, effet sans sa condition)** · `src/data/site.ts:102`, page Matières, « Planification patrimoniale et successorale ».
- Site : « Planifier à la fois l'organisation de son patrimoine et de sa succession **permet** à ses enfants d'économiser des impôts et d'éviter qu'ils ne s'entredéchirent. » (capture `goisse-lamal-item/m-03-scroll`).
- Source (`textes/specialites-avocat-planification-…txt`) : « **Deux raisons essentielles à planifier** sa succession, d'une part permettre à ses enfants d'économiser des impôts et d'autre part éviter que ceux-ci s'entredéchirent ».
- Des buts sont devenus un effet acquis (économie fiscale et paix familiale).
- Correction : « Il y a deux raisons essentielles de planifier sa succession : permettre à ses enfants d'économiser des impôts et éviter qu'ils ne s'entredéchirent. » Corriger aussi `donnees.json` n'est pas du ressort de la révision : le signaler `a_verifier`.

**F0-2 · deontologie (§ 1 v2, crédit photo sans auteur)** · `src/layouts/Base.astro:102`, `src/data/site.ts:148`, pied de l'accueil et de la page Cabinet.
- « Photos : Goisse-Lamal & Associés » (`home/m-06-scroll`). Aucune page de `site-actuel/` ne nomme l'auteur des portraits ; le crédit attribue les photos au cabinet sans preuve.
- Correction : retirer le `<span>` du crédit, la prop `photos` et l'export `credit`.

### F1 majeur

**F1-1 · axe `aria-prohibited-attr` (serious)** · `src/pages/index.astro:48`, `.devise`, à 1440 et 390 px.
- SplitText (`data-split="words"`) pose un `aria-label` sur un `<p>`. Le rapport QA annonçait 0 violation ; axe complet après défilement la relève.
- Correction : option `aria: 'none'` (ou `'hidden'` avec doublon `sr-only`) dans `engine/reveal.ts` pour les éléments sans rôle nommable, puis vérifier que la phrase reste lue.

**F1-2 · adresse absente du premier écran (§ 8)** · en-tête bureau, `Base.astro:55-62`.
- À 1024x700, 1100x800, 1280x720 et 1366x768 : Matières, Cabinet, Honoraires et 404 n'affichent aucune adresse au premier écran ; Rendez-vous non plus à 1280x720 (mesure, `p-desk.png`). L'en-tête bureau ne porte que le téléphone.
- Correction : « Rue Pépin 26, Namur » dans l'en-tête au-dessus de 900 px (sous le numéro ou à sa gauche), sans faire passer la marque sur deux lignes.

### F2 mineur

- **F2-1 · fait faux** · `pages/matieres.astro:12` : sous « Sept matières », le chapô n'en cite que six et oublie le droit rural, la matière principale. Ajouter « le droit rural ».
- **F2-2 · ambiguïté** · `pages/cabinet.astro` (ligne « Aide juridique ») : les deux fiches disent « Maître Goisse accepte l'aide juridique. », alors que trois avocats s'appellent Goisse et que Gaëtan n'est pas indiqué. Écrire `Maître {a.prenom} {a.nom}`.
- **F2-3 · devise à juger (déontologie)** · `pages/index.astro:48` : « Être conseillé avant évite le procès après. », en très grand. C'est la phrase du cabinet, mais elle affirme un effet sans réserve. La présenter comme la devise du cabinet, visiblement, ou la réduire à une phrase de la page Cabinet ; signaler `a_verifier`.
- **F2-4 · terme périmé** · `data/site.ts:96` : « Permis de lotir (bail à ferme) » reprend le site actuel, mais le permis de lotir a été remplacé en Wallonie par le permis d'urbanisation (§ 1 v2). Retirer la ligne et signaler `a_verifier`.
- **F2-5 · en-tête mobile** · `styles/site.css:59-63` : à 320-390 px, « Menu » tombe seul sous la marque avec un grand vide à droite ; en-tête de 158 à 180 px (`p-mob.png`). Garder marque et « Menu » sur la même ligne (marque sur deux lignes admise).
- **F2-6 · entrée du plan** · `motion/bornage.ts:51`, `styles/site.css` `.plan` : au premier affichage et au retour sur l'accueil, le fond encre de la grille apparaît en blocs pleins avant les parcelles (`home/d-00-firstpaint`, `goisse-lamal-item/d-90-transition-c`) ; cela se lit comme un chargement raté. Donner au fond la couleur du papier pendant le relevé, ou révéler le contenu plutôt que la parcelle.
- **F2-7 · cibles de moins de 44 px** (liens seuls sur leur ligne) : e-mail des fiches (22-25 px), « Comment sont calculés les honoraires » et « Conditions de l'aide juridique » (22 px), numéro des bureaux (34 px à 390). Classe `.seul` ou `min-height: 44px` en `inline-flex`.

### F3 finition

- **F3-1** `rendez-vous.astro` : « Vérifiez votre contrat d'assurance avant de venir. » et « Le rendez-vous se prend par téléphone ou par e-mail. » ne sont pas des phrases de la source. Supprimer la première ; écrire « Pour un rendez-vous : téléphone ou e-mail. »
- **F3-2** À 1024 px, la marque passe sur deux lignes dans l'en-tête (`pe-1024.png`).
- **F3-3** Pied KYW à 12 px (mention et « Réalisé par »), sous les 17 px du § 8 ; paquet partagé, à surcharger dans le CSS du site ou à signaler à la session mère.
- **F3-4** Formulations : « Habitats groupés, copropriétés, droits d'emphytéose et de superficie : la multiplication des habitats… » (énumération sans lien avec la suite) ; Honoraires, « comparutions aux audiences et plaidoiries » a perdu « pour remise, jugement par défaut » de la source.

## Ce qui est bien (à ne pas casser)

1. Le plan de parcelles de l'accueil : sept matières cliquables au premier écran, focus visible, ancres exactes.
2. Aucun chiffre, avis, « spécialiste » ni montant ; aide juridique, mise en garde du formulaire et Mentions conformes.
3. Version sans JavaScript et mouvement réduit complètes et lisibles ; aucun débordement de 320 à 1440 px.

## Preuves

`.shots-goisse-lamal-awwwards-revue1/` (captures QA) et `.shots-goisse-lamal-awwwards-relect/` (`p-desk.png`, `p-mob.png`, `p-misc.png`, `pe-*.png`) ; journal `.logs/goisse-lamal-awwwards-relect-full.log`.
