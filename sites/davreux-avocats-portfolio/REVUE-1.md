# Revue portfolio · THALES Namur (davreux-avocats) · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 7 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : on tourne une roue des 25 matières et la carte à droite dit quel avocat du bureau de Namur la pratique et comment le joindre.

Scores /10
- design : 7. Typographie et aplats nets (`home-1024x700`, planche accueil), mais pages intérieures en colonnes désaxées et titres de deux tailles (F2-4).
- usabilité : 7,5. Roue pilotable au clavier, aux boutons et au glisser sans écart avec la carte ; paysage téléphone et mouvement réduit moins bons (F2-5, F2-6).
- créativité : 7. Signature propre au cabinet (matière vers avocat), le reste est un socle sobre.
- contenu : 8. Tous les couples avocat / matière sont sourcés ; un contact vie privée inexact (F1-1).
- technique : 8,5. 0 erreur console, 0 requête en échec, 0 débordement de page à 12 tailles, axe sans violation grave à 390 et 1440 sur 10 pages.

## Contrôles métier (passe 1)

- Contrôle métier (`.logs/davreux-avocats-portfolio-revue1-metier.log`) : aucune ligne ALERTE. Liens avocats.be 200, polices tierces 0.
- Grep du § 9 : seule occurrence textuelle « Expertise immobilière » (mot de la page `specialites/immobilier`, matière et non titre d'expert) ; les « % » de `contact/` sont l'encodage de l'URL OpenStreetMap. Pas de manquement.
- Couples avocat / matière (25 matières contre `donnees.json`, fiches et annuaire) : aucun rattachement non prouvé.
- Tarifs : aucun montant ; le paragraphe général sur les honoraires est conforme au § 5. Les taux de THALES Brussels ne sont pas repris.
- Mentions contre le § 7 : dénomination, BCE, adresse, `tel:`, `mailto:`, cinq avocats et barreaux, Ordres, code `https://avocats.be/deontologie` présents. Seul écart : F1-1.
- E-mails individuels : absents de `data/` (masqués par Cloudflare), vérifiés en direct sur les cinq fiches thales.be : les cinq sont exacts.
- Formulaire : mise en garde présente ; JS coupé, bouton désactivé et rien ne part ; `?matiere=` présélectionne la matière après navigation.

## Findings

### F1-1 · F1 · contact vie privée inexact
`src/pages/mentions.astro:20`. Le site écrit « Contact : namur@thales.be » pour le traitement des données. La politique de vie privée de THALES, vers laquelle la page renvoie, publie pour ces questions `privacy@thales.be` (« Pour toute question concernant la présente politique vie privée… », adresse décodée en direct le 24/12).
Correction : « Pour toute question sur vos données : privacy@thales.be. », en lien `mailto:` ; noter l'adresse et sa source dans `donnees.json` (`mentions.rgpd`).

### F2-1 · F2 · notes de rédaction visibles
`src/pages/matieres/[id].astro:46` : « Présentation commune aux bureaux de Bruxelles, Anvers et Namur. La page sur thales.be » (pages `immobilier` et `societes`, `matieres_immobilier_1440`). `src/pages/matieres/index.astro:64` : « présente aussi ces domaines sur thales.be ». Le site parle de lui-même à la troisième personne (§ 1, notes de travail).
Correction : porter la portée dans le titre (« L'immobilier chez THALES, à Bruxelles, Anvers et Namur »), supprimer la phrase de note, libeller le lien « En savoir plus sur thales.be » ; chapô « THALES, à Bruxelles, Anvers et Namur, traite aussi ces domaines. »

### F2-2 · F2 · liste « Autres matières » tronquée sans le dire
`src/pages/matieres/[id].astro:34` (`slice(0, 4)`). Sur `matieres/immobilier/`, F. Loute a « Autres matières : » quatre libellés suivis d'un point, alors qu'il en a huit autres (baux, copropriété, famille, construction manquent sur la page immobilier).
Correction : afficher toute la liste, ou « Aussi : … et d'autres » avec lien vers sa fiche.

### F2-3 · F2 · français
`src/pages/rendez-vous.astro:9` : « au bureau de la Rue du Lombard 67 » (`rendez-vous_1440`).
Correction : « à notre bureau, Rue du Lombard 67, 5000 Namur ».

### F2-4 · F2 · pages intérieures désaxées, hiérarchie des titres incohérente
`matieres_immobilier_1440` : h1 et « L'avocat » alignés à gauche, bloc « L'immobilier chez THALES » centré (x 347 au lieu de 96) avec un h2 de 22 px contre environ 48 px pour ses voisins ; la carte unique occupe la moitié gauche (`cartes--2`). `mentions_1440` : titre à x 96, texte à x 347. `rendez-vous_1440` : « Préparer un e-mail » en 48 px face à « Les honoraires » en 22 px.
Correction : `.wrap.prose` aligné sur la gouttière (ne pas centrer), un seul style de h2 de section (`.prose h2.section__title` compris).

### F2-5 · F2 · téléphone en paysage et largeurs 801 à 999 px
`petit-844` (844x390) et `petit-900` : l'en-tête passe sur deux rangées (127 px, un tiers de l'écran à 390 px de haut) et, en 844x390, la matière choisie de la roue est sous le pli (roue de 293 à 645 px).
Correction : en dessous de 500 px de haut, en-tête sur une rangée non collant ou nav compacte, et roue en liste horizontale comme au téléphone.

### F2-6 · F2 · mouvement réduit : liste de 25 matières dans une boîte à défilement
`reduit` (1440x900, `prefers-reduced-motion`) : `.roue` en `overflow: auto`, 1130 px de contenu dans 544 px (`styles/base.css:180`) ; 11 matières visibles, coupées pile sur un filet, rien n'indique qu'il en reste 14.
Correction : hauteur libre (`height: auto; overflow: visible`) avec la carte collante, ou un dégradé de bas de boîte et une barre de défilement visible.

### F2-7 · F2 · cibles de moins de 44 px pour des liens seuls sur leur ligne
À 390 px : noms et e-mails des avocats, e-mails de la page contact, intitulés du tableau des matières à 26 à 31 px de haut (§ 8 : 44 px). shoot.mjs ne le voit pas (seuil 24 px).
Correction : `display: inline-flex; align-items: center; min-height: 44px` sur ces liens isolés (comme `.footer a.link`), pas sur les liens de prose.

### F3
- F3-1 `components/Roue.astro:14` : « Tournez la roue » au téléphone, où la roue est une bande horizontale (`mob-haut`). Écrire « Faites glisser » sous 801 px.
- F3-2 `components/Roue.astro:152` : au retour arrière depuis une page matière, la roue revient à 1 / 25 (testé après Entrée sur « Médias »). Retenir la dernière matière (dans l'historique, sans stockage) ou laisser tel quel.
- F3-3 `components/Roue.astro:227` : pendant l'entrée (1,8 s), la roue montre « Implantations commerciales » au centre et la carte « Réparation du dommage corporel » (planche accueil `d-00`). Raccourcir la rotation d'entrée.
- F3-4 `components/Header.astro` (`.barre`) : axe `region` (modéré) à 390 px sur les 10 pages. Mettre la barre dans un `<nav aria-label="Appeler ou écrire">`.
- F3-5 `pages/mentions.astro:12` : « DAVREUX-AVOCATS-ASSOCIES » en capitales, « Davreux-Avocats-Associés » au pied. Une seule graphie par usage (dénomination BCE admise aux Mentions, à préciser ou harmoniser).
- F3-6 `pages/index.astro:33` : les cartes d'avocat de l'accueil montrent trois matières sans dire qu'il y en a d'autres. Ajouter un lien « Toutes ses matières ». La note et le logo du pied KYW sont en 12 px (paquet partagé ; surcharge locale possible à 17 px, § 8).

## Ce qui est bien (à ne pas casser)

1. La roue : clavier (flèches, Début, Fin, Entrée), boutons, glisser et molette de page cohérents avec la carte ; repli en liste de liens sans JS.
2. Premier écran : nom, adresse et téléphone visibles à 320, 360, 390, 1024x700, 1280x720, 1366x768 et 1440x900.
3. Sobriété métier : aucun chiffre d'argument, aucun titre de spécialiste, portée « bureau de Namur » tenue, formulaire qui n'envoie rien et le dit.

## Note pour la suite

- Les captures `fullPage` maison montrent l'en-tête et « Aller au contenu » au milieu des pages : artefact (au repos le lien est à y = -71), pas un défaut.
- `a_verifier` inchangé : statut de François Davreux, graphie Sylvianne / Sylviane Leprince.
