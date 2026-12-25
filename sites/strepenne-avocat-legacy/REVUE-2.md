# Revue legacy · Laurent Strepenne, avocat · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : la colonne grise du logo LS pend du haut de la page et introduit la phrase du cabinet, puis une page unique (présentation, matières, secteurs, contact).

## Scores /10

- design : 7. La colonne et la palette tirées du logo tiennent l'accueil ; matières et secteurs ne se concurrencent plus.
- usabilité : 8. Téléphone au premier écran aux 14 tailles mesurées ; Tab et Maj+Tab sans écart (320 à 1440) ; seule l'adresse passe sous le pli à 640x400.
- créativité : 6. La signature vient bien du logo, le reste est une suite de listes à filets.
- contenu : 8. Faits conformes aux sources, sous-titre vide retiré ; les coordonnées restent répétées sur l'accueil.
- technique : 9. axe sans violation (3 pages à 390, 900, 1024, 1440), 0 erreur console, 0 requête externe au chargement, 0 débordement, 0 mot coupé, sloplint 0 FAIL.

## Corrections annoncées par REVISION-1 (vérifiées)

| id | état | preuve |
|---|---|---|
| F1-1 titre des matières coupé | corrigé | 0 mot coupé à 961, 1024, 1050, 1089, 1100 et aux 9 autres largeurs ; capture 1024 (`cibles/a-1024-pleine.png`) |
| F2-1 secteurs plus forts que les matières | corrigé | même corps à toutes les largeurs (20 à 25,2 px), h2 de 28 à 47,7 px |
| F2-2 sous-titre « Celles de Laurent Strepenne. » | corrigé | absent du DOM et de `index.astro` |
| F2-3 cibles des Mentions | corrigé | les téléphones et l'e-mail du bloc d'identité ne sortent plus des cibles sous 44 px ; restent des liens en ligne dans la prose (exception WCAG) |

Aucune régression vue après la révision.

## Déontologie et contrôle métier (aucun F0)

- ALERTE « préférentiel » : justifiée. Fiche de Laurent Strepenne à l'annuaire AVOCATS.BE relue pendant cette passe : « Matière préférentielle : » devant chacune des 5 matières, libellés identiques à ceux de l'accueil, barreau « Barreau de Bruxelles (Francophone) ».
- Pied KYW : surcharge à 1.0625rem, aucun texte sous 17 px mesuré.
- Secteurs : les 4 du site actuel. Aucun montant, aucune aide juridique, aucun formulaire, aucun avis.
- Mentions (§ 7) : dénomination et forme, avocat et barreau, adresse, BCE, TVA, deux `tel:`, `mailto:`, Ordre, code, protection des données. Aucun assureur publié.
- Liens : `https://avocats.be/deontologie` 200, `https://www.autoriteprotectiondonnees.be` 200, 0 lien interne ni ancre morte.
- noindex, mention maquette, logo KYW et un seul `h1` sur les 3 pages.

## Alertes de QA-revue2 écartées

- « Focus invisible » sur le téléphone du hero : contour présent au Tab réel.
- « Survol sans changement » : « Appeler » change au survol ; « Laurent Strepenne » est la page courante, déjà soulignée.
- `color-contrast x2` du journal de shoot : axe relancé, 0 violation.
- WARN sitemap/robots : faux positif sous `base`.
- sloplint REFLEX 44c et 79 : le premier écran remplit la fenêtre à la capture ; l'en-tête de navigation est pris pour le hero.

## Findings (restent de la passe 1, hors périmètre de la révision ; aucun ne bloque)

### F3-1 · Citation raccourcie présentée comme citation signée
`src/pages/index.astro:19-22`. La source dit « mon expertise et mon réseau » ; le `<blockquote>` signé garde « mon réseau ». Correction : paragraphe de présentation à la place du `<blockquote>`.

### F3-2 · Finalité des données affirmée sans source
`src/pages/mentions-legales.astro:35`. « servent à répondre à votre demande ». Correction : « sont notamment utilisées pour répondre à votre demande ».

### F3-3 · Coordonnées répétées sur l'accueil
`cibles/a-1440-pleine.png` : section Contact puis clôture avec les mêmes adresse, téléphones et e-mail.

### F3-4 · La pilule flottante coupe titres et texte au défilement
Planche Mentions d-02 (« Mentions lég… ») et accueil d-06 (« Secteurs d'activit… »). Dès 641 px.

### F3-5 · 640x400 : adresse sous le premier écran, monogramme coupé
`cibles/a-640.png`. Correction : réduire les marges de `.accroche` sous `max-height: 32rem` et ne pas étirer la colonne sous le pli.

### F3-6 · Détails
Lien « Réalisé par » du pied KYW haut de 25 px ; pas de `<link rel="canonical">`.

### F3-7 · 404 : le texte colle au titre
`src/pages/404.astro:9-10`, planche 404 d-01 : aucun espace entre « Page introuvable » et la phrase suivante. Correction : marge haute sur ce paragraphe.

## Ce qui est bien

1. La colonne grise et le monogramme viennent du logo, et le premier écran donne nom, métier, téléphone et adresse.
2. La rigueur des faits : matières et barreau exacts de l'annuaire, aucun texte inventé, Mentions complètes.
3. La tenue technique : clavier et ancres justes (depuis les 3 pages à 390, 1024, 1440), polices locales, rien ne dépend de JavaScript.
