# Revue legacy · Avocats Evrard · passe 1

Verdict : **BLOQUANT** (2 F0, 2 F1, 5 F2, 4 F3)

Idée du site (lue avant DESIGN.md) : un cabinet de roulage qui oriente d'emblée entre « vous êtes poursuivi » et « vous êtes victime », avec deux panneaux routiers et un parcours d'indemnisation en cinq étapes.

## Scores /10

- Design : 6,5. Les panneaux et la route sont propres à ce métier ; les pages intérieures répètent le même bloc titre à gauche, texte à droite, puis bandeau bleu.
- Usabilité : 8. Deux parcours dès le premier écran, téléphone visible à 390 px, menu fermé par Échap, formulaire avec erreurs claires ; l'en-tête ne suit pas le défilement.
- Créativité : 6. La signature vit sur l'accueil et les étapes ; « Autres matières » et « Contact » n'en portent rien.
- Contenu : 6. Très fidèle au dossier, mais deux raccourcis juridiques faux et une phrase incohérente.
- Technique : 8. Voir les mesures ci-dessous ; un lien externe mort, pas de JSON-LD ni d'Open Graph.

## Mesures

- Pages : 7 (dont `404.html`) x 1440, 1024, 768, 390, 360 px : 0 erreur console, 0 requête en échec, 0 violation axe, 0 débordement, 0 lien interne mort.
- Mobile bridé (CPU x4, 1,6 Mbit/s) : LCP 648 ms (accueil) et 728 ms (victimes), CLS 0,005 et 0. Polices réellement chargées : 129 Ko. L'alerte « 849 Ko en ttf » de `audit.mjs` ne se reproduit pas dans Chromium.
- Cibles < 44 px à 390 px : seul le lien KYW du pied (composant commun).
- `noindex`, mention et logo KYW, un seul `h1`, `lang="fr"` sur chaque page. Build et captures : `QA-revue1.md`.
- Grep déontologie § 9 : « spécialiste » (prouvé par `donnees.json`, source = site du cabinet, non recoupé à l'annuaire) ; « expert » = « expertise médicale » ; les « 20 % » viennent d'URL encodées. Aucun avis, chiffre, tarif inventé, comparaison ni cas client. Formulaire : mise en garde présente, aucun envoi.
- Sloplint : les FAIL 26a et 34 sont des faux positifs (`base.css:2` et `:6`) ; le mode `--render` ne charge pas la CSS sous `base`, ses mesures sont écartées.

## Findings

### F0 bloquant

**R1 · deontologie · indemnisation automatique sans sa condition** · `src/data/site.ts:34`, page Victimes, « Accident avec blessé ».
- Texte : « Les piétons, cyclistes et passagers bénéficient d'une indemnisation automatique de leurs préjudices corporels, sans devoir démontrer de responsabilité. »
- Faux ainsi formulé : un véhicule automoteur doit être impliqué (un cycliste qui chute seul n'a rien).
- Preuve : le dossier client dit « lorsqu'un véhicule automoteur soumis à l'obligation d'assurance automobile est impliqué » (`site-actuel/textes/`, pages accident).
- Correction : « Lorsqu'un véhicule automoteur est impliqué dans l'accident, les piétons, les cyclistes et les passagers sont indemnisés de leurs dommages corporels sans devoir démontrer de responsabilité. »

**R2 · deontologie · recours de l'assureur sans sa condition** · `src/data/site.ts:19`, page Infractions, « Alcool au volant ».
- Texte : « Alcoolémie et ivresse peuvent entraîner […] des conséquences civiles : après un accident dont vous êtes responsable, votre propre assureur peut vous réclamer… »
- Le lecteur comprend qu'une simple alcoolémie suffit.
- Preuve : la source (`ir-circulation-routiere-infraction-alcool-au-volant-ivresse-tri.txt`) limite ce recours à l'accident commis « en état d'ivresse ou dans un état analogue ».
- Correction : « … des conséquences civiles. Si vous causez un accident en état d'ivresse ou dans un état analogue, votre propre assureur peut vous réclamer tout ou partie de ce qu'il a payé aux victimes. »

### F1 majeur

**R3 · texte incohérent** · `src/data/site.ts:22`, « Contrôle technique et immatriculation ».
- « Les sanctions varient selon les circonstances. Certaines d'entre elles peuvent mener à un acquittement. » : « elles » renvoie aux sanctions, qui ne mènent pas à un acquittement.
- Correction : « Les sanctions dépendent des circonstances. Certaines circonstances peuvent néanmoins mener à un acquittement. »

**R4 · lien mort** · `src/pages/mentions.astro:24`.
- `https://avocats.be/fr/deontologie` répond 404 (curl avec agent navigateur ; l'accueil avocats.be répond 200). C'est le renvoi obligatoire aux règles professionnelles (déontologie § 7).
- Correction : PDF en vigueur, qui répond 200 : `https://avocats.be/sites/default/files/2026-09/30.04.2026-code-deontologie-version-francaise-en-vigueur-au-30.04.2026-4.pdf` (ou `https://avocats.be/en/node/291`, 200).

### F2 mineur

**R5 · charge de la preuve** · `src/data/site.ts:20`, « Délit de fuite ».
- « Lorsqu'elle fait défaut, il appartient à la personne poursuivie de s'en expliquer. » La phrase vient du site client, mais laisse croire que le prévenu doit prouver son absence d'intention.
- Correction : « Lorsque vous n'aviez pas cette intention, il est important d'en expliquer les circonstances au tribunal. »

**R6 · espaces insécables absentes** avant « : » et « ? ».
- Preuve : à 390 px, « : après un accident » commence une ligne (Alcool au volant).
- Lieux : `site.ts:19`, `infractions.astro:38` (« les mains ? »), Contact (« Mobile : », « E-mail : », mise en garde, noscript), Mentions (identification).
- Correction : U+00A0 avant « : ; ? ! » dans les textes.

**R7 · SEO** : aucun JSON-LD sur les 7 pages, aucune balise `og:*`, aucune image Open Graph (`layouts/Base.astro`).
- Correction : `LegalService` avec les deux adresses, téléphone, e-mail et horaires du dossier ; `og:title`, `og:description`, `og:image` (composition typographique).

**R8 · polices chargées chez Google** · `layouts/Base.astro:18-20` ; la page Mentions l'écrit elle-même.
- L'adresse IP du visiteur part vers un tiers, sur un site d'avocat.
- Correction : auto-héberger Overpass 700/800 et PT Sans 400/700 en woff2, et retirer la phrase des Mentions.

**R9 · répétitions**.
- « Nous examinons votre dossier avant de vous recevoir… » figure sur 4 pages (accueil, Infractions, Victimes, Contact).
- La liste « Devant le tribunal de police » de l'accueil reprend mot pour mot les six phrases d'ouverture de la page Infractions (planche : `home-1440` contre `infractions-1440`).
- Correction : sur l'accueil, garder les intitulés et une ligne courte ; garder la phrase d'examen sur l'accueil et Contact seulement.

### F3 finition

- **R10** · Mentions et Contact à 390 px : les liens e-mail et téléphone en `inline-block` de 44 px créent des interlignes irréguliers (« écrivez à » puis un blanc avant l'adresse).
- **R11** · `autres-matieres.astro:35` : « fait partie des autres domaines de compétence […] pour savoir s'il peut traiter votre demande » se contredit. Proposer : « Contactez-le pour exposer votre demande. »
- **R12** · Victimes à 1440 px : le bandeau coupe le bas du casque (`page.css:115`) ; ajuster `object-position`.
- **R13** · À confirmer avec le cabinet, sans changement de texte : le pied affiche la TVA de la personne physique alors qu'une SRL existe depuis 2025 ; les droits sur les trois photos de circulation issues de la banque de l'ancien site ne sont pas établis.

## Ce qui est bien

1. Les deux panneaux « Convoqué ou verbalisé » / « Victime d'un accident », lisibles et cliquables dès le premier écran, bureau et mobile.
2. Sobriété factuelle : un seul avocat, aucun portrait ni chiffre inventé, honoraires limités au forfait publié pour les créances, mise en garde visible au-dessus du bouton.
3. Base technique saine : 0 violation axe et 0 débordement à cinq largeurs, menu natif, ancres par infraction, formulaire qui dit clairement que rien n'est envoyé.
