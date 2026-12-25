# Revue legacy · Avocats Huet-Duvivier · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cabinet familial namurois, coordonnées et permanence au premier écran, transmission lisible en trois serments (1967, 1998, 2024), sur le lilas du logo.

Scores /10 :
- design 7 : hiérarchie nette, serif et filets tenus ; la lignée reste la seule pièce de signature d'une longue page de texte.
- usabilité 9 : nom, téléphone et adresse au premier écran sur 9 tailles (320x568 à 1366x768) et 4 pages ; ancre « Histoire » à 80 px (sous l'en-tête) depuis les Mentions à 390 et 1440.
- créativité 6 : la lignée se lit maintenant sans ambiguïté, le reste est une composition sage.
- contenu 8 : textes du cabinet, avis, compteurs, citation et comptes bancaires absents, doublon et fautes corrigés.
- technique 9 : axe 0 violation (4 pages x 390 et 1440), 0 erreur console, 12 liens internes sans mort, CLS 0, LCP mobile 784 à 804 ms.

Aucun F0, F1 ni F2. F3 : 5.

## Corrections de REVISION-1 vérifiées

| id | état | preuve |
|---|---|---|
| F1-1 paragraphe en double | tenu | « dernières révisions et mises à jour » : 1 occurrence dans `dist/…/rgpd/index.html` |
| F1-2 lignée sans « serment » | tenu | « Serment en » visible, 17 px, opacité 1, à 320, 390, 768, 1024 et 1440 ; aucun débordement ; captures de `#histoire` |
| F2-1 deux libellés de barreau | tenu | « inscrite au Barreau de Namur » : 0 sur l'accueil ; 1 dans la politique, mots du cabinet |
| F2-2 accords et ponctuation | tenu | « représentée par », « nous y répondrons » après « ; », « décrite », « responsables » ; anciennes formes : 0 |

Aucune régression : build réussi et `dist/` identique au commit ; comparaison mot à mot de la politique avec `textes/rgpd.txt` : hormis l'habillage, seules des corrections de langue, « ( at ) » devenu « @ » et le retrait de la section COVID-19.

## Findings (tous F3, aucun ne bloque)

### F3-1 · Portrait d'Hélène Huet : forme floue d'un tiers en bas à gauche (reste de la passe 1)
- Fichier : `public/photos/helene-huet.webp` (395x500).
- Preuve : agrandissement x2, forme sombre floue et non identifiable dans le coin inférieur gauche.
- Correction : recadrer un peu plus serré à gauche et en bas. Le portrait seul est déjà demandé dans `a_verifier`.

### F3-2 · Section COVID-19 retirée de la politique sans trace (reste de la passe 1)
- Preuve : présente dans `site-actuel/textes/rgpd.txt`, absente de `rgpd.json` ; aucune mention dans `donnees.json`.
- Correction : une ligne `a_verifier` ; rien à changer à l'écran.

### F3-3 · Phrase d'introduction rendue en titre (reste de la passe 1)
- Fichier : `src/data/rgpd.json:40`, `h2` « Renseignements personnels doivent s'entendre comme ».
- Correction : paragraphe terminé par « : ».

### F3-5 · Téléphones du JSON-LD au format local (reste de la passe 1)
- Fichier : `src/layouts/Base.astro`, `telephone: tels.map((t) => t.txt)`.
- Preuve : `"telephone":["081 73 79 40","0472 60 29 66"]` avec U+00A0.
- Correction : `+3281737940`, `+32472602966`.

### F3-6 · Dossiers visibles sur le portrait de Me Duvivier, non signalés au cabinet
- Fichier : `public/photos/nathalie-duvivier-1400.webp`.
- Preuve : agrandissement, chemises et intercalaires sous le bras ; aucun texte ni nom lisible, donc la photo reste publiable (déontologie § 1).
- Correction : ajouter en `a_verifier` l'accord du cabinet sur cette photo ; rien à changer à l'écran.

F3-4 (espaces sécables) : non reproduit, 0 espace ordinaire avant « : ; ? ! » » dans la politique, avant comme après la révision.

## Contrôle métier : lignes jugées

| Ligne | Jugement |
|---|---|
| ALERTE titre en question (2) | Faux positif : intertitres neutres de la politique du cabinet, repris mot pour mot. |
| ALERTE préférentiel | Faux positif : la fiche de Nathalie Duvivier à l'annuaire emploie « Matière préférentielle » pour les deux libellés affichés à l'identique. |
| §9 (5 passages) | Politique de confidentialité : sécurité des données, expert judiciaire, réseaux sociaux ; aucune promesse ni titre de spécialiste. |
| Liens avocats.be, polices, pied KYW, Mentions, 404 | 200 ; 0 police tierce ; 17 px ; protection des données présente ; 404 du site présente. |

## Contrôles croisés (§ 9)

- Avocat et matière : seule la fiche de Me Duvivier porte des matières (les deux de l'annuaire) ; aucune attribution à Me Huet.
- Tarifs : aucun montant.
- Mentions (capturées à 390 et 1440, hors crawl) : SRL, deux BCE et TVA, adresse, deux `tel:`, deux `mailto:` et rgpd@, barreau des deux avocates, Ordre, AVOCATS.BE, code de déontologie, protection des données.
- Tab et Maj+Tab à 390, 900 et 1440 sur 3 pages : 0 focus masqué (132 arrêts par largeur).
- sloplint (accueil, politique, mentions) : 0 FAIL, 0 WARN, 7 WAIVED, 2 REJECTED (waiver 78 côté CSS), 4 NOTE.
- « Survol sans changement » du QA sur « Prendre rendez-vous » : faux positif, le fond passe de rgb(118, 68, 168) à rgb(39, 34, 46).
- Non revérifié : envoi sans JavaScript (aucun formulaire), lien `kyngroup.be` du paquet KYW.

## Ce qui est bien (à ne pas casser)

1. Le bloc « Sur rendez-vous, à Namur » : numéros, adresse et permanence au premier écran.
2. La lignée « Serment en 1967 / 1998 / 2024 », lisible à toutes les largeurs.
3. Le tri des contenus du site actuel (avis, compteurs, citation, comptes bancaires, photo avec tiers non repris).
