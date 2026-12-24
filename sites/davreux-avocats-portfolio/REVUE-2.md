# Revue portfolio · THALES Namur (davreux-avocats) · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 11 F3)

Lecture en une ligne de l'idée du site : on tourne une roue des 25 matières et la carte dit quel avocat du bureau de Namur la pratique et comment le joindre.

Scores /10
- design : 7,5. Pages intérieures alignées sur la même gouttière (h1 et h2 à x = 96 en 1440, x = 26 en 1024).
- usabilité : 8. Téléphone et adresse au premier écran à toutes les tailles mesurées ; reste l'écran très bas (F3-A).
- créativité : 7. Signature propre au cabinet (de la matière vers l'avocat), le reste est un socle sobre.
- contenu : 8,5. Couples avocat / matière cohérents sur les 25 pages (0 écart), contact vie privée exact.
- technique : 9. 32 pages à 1440, 1024, 390 et 320 px : 0 erreur, 0 débordement, 0 lien interne mort ; LCP mobile 1,0 à 1,1 s (CPU x4, 4G), CLS 0.

## Corrections de REVISION-1 vérifiées

| id | état | preuve (passe 2) |
|---|---|---|
| F1-1 vie privée | confirmé | `mailto:privacy@thales.be` sur `mentions/` ; adresse présente sur thales.be/politique-vie-privee (HTTP 200, relevé en direct) |
| F2-1 notes de rédaction | confirmé | 0 « Présentation commune » ni « présente aussi » dans `dist/` ; portée dans les titres |
| F2-2 autres matières | confirmé | script sur les 25 pages matière contre `avocats/` : 0 écart |
| F2-3 français | confirmé | « à notre bureau, Rue du Lombard 67, 5000 Namur » |
| F2-4 alignement, h2 | confirmé | h2 de section à 48 px (40 en 1024) sur la gouttière ; les 22 px des Mentions sont des intertitres de prose |
| F2-5 paysage, 801 à 999 | confirmé sur les tailles du finding | 844x390, 932x430 : en-tête 65 px, matière choisie visible ; 801, 900, 999 : une rangée, 0 débordement (reste F3-A) |
| F2-6 mouvement réduit | confirmé | 1440, 1280, 1024 : roue à hauteur libre (`overflow: visible`), 25 matières, carte collante à 96 px après Fin (reste F3-B) |
| F2-7 cibles 44 px | confirmé | aucun lien `.seul` ni lien isolé sous 44 px à 390 px sur 32 pages (reste F3-E à 320) |

## Contrôles métier (passe 2)

- Contrôle métier (QA-revue2) : aucune ALERTE. Code de déontologie et annuaire : 200.
- Grep du § 9 sur le texte visible des pages matière et intérieures : seule occurrence « Expertise immobilière » (`matieres/immobilier/`), intitulé d'activité repris de la page du cabinet, pas un titre d'expert. Admis.
- Aucun montant ni tarif. Mentions : dénomination, BCE, adresse, `tel:`, `mailto:`, cinq avocats, Ordres, code ; ni assureur ni TVA publiés pour la SRL de Namur (les conditions générales visent THALES Brussels).
- Formulaire : mise en garde présente ; JS coupé, bouton désactivé, `method="post" action="mailto:…"`, `<noscript>` présent.
- WARN de `audit.mjs` : phrases répétées (libellés de cartes, voulu) ; « no robots.txt, no sitemap » est faux (les deux sont dans `dist/davreux-avocats/portfolio/`). « Lien d'évitement en premier : non » est faux (1er Tab : « Aller au contenu »).

## Findings (aucun ne bloque)

- F3-A · `styles/base.css` : à 667x375 et 740x360, en-tête sur deux rangées (109 px) plus barre Appeler / Écrire (68 px) ; la roue passe sous la barre (`.shots-davreux-avocats-portfolio-revue2/maison/e-667x375.png`). Sous 500 px de haut, en-tête sur une rangée aussi sous 801 px de large.
- F3-B · `components/Roue.astro`, mouvement réduit : après Fin, la dernière matière grossit sous le focus et sort en partie de l'écran (669 à 734 px pour 700 ; 869 à 951 pour 900 ; `maison/r-1024x700-fin.png`). Faire `scrollIntoView({ block: 'nearest' })` après la sélection.
- F3-C · en-tête de 801 à 999 px (et paysage de plus de 800 px) : plus de « Écrire » direct ; l'e-mail reste à un clic de plus (Rendez-vous, Contact, pied).
- F3-D · `data/site.ts` : « Droit commercial (PME) » de F. Loute (`donnees.json`) affiché « Droit commercial ». Préciser « (PME) » sur sa fiche.
- F3-E · accueil à 320 px : cran « Assurances » de la roue haut de 41 px.
- Restent de la passe 1, non traités par la révision ciblée : F3-1 « Tournez la roue » au téléphone ; F3-2 roue à 1 / 25 au retour arrière (non retesté) ; F3-3 matière au centre différente de la carte pendant l'entrée (planche accueil `d-00`) ; F3-4 axe `region` sur `.barre` à 390 px (32 pages) ; F3-5 deux graphies de la dénomination ; F3-6 cartes d'accueil à trois matières sans lien « toutes », pied KYW en 12 px.

## Ce qui est bien (à ne pas casser)

1. La roue et son repli : clavier, boutons, liste complète en mouvement réduit avec carte collante.
2. Nom, adresse et téléphone au premier écran sur toutes les tailles mesurées.
3. Sobriété métier : aucun chiffre d'argument, aucun titre de spécialiste, portée de chaque bloc dite dans son titre.

## Pour la suite

- `data/avocats/davreux-avocats/donnees.json` est modifié et non commité (ajout de `privacy@thales.be` et de sa source à `mentions.rgpd`) : à prendre par la correction ou la publication.
- `a_verifier` inchangé : statut de François Davreux (absent de l'annuaire, présenté « avocat » sans barreau), graphie Sylvianne / Sylviane Leprince, barreau « Namur » ou « Namur-Dinant ».
