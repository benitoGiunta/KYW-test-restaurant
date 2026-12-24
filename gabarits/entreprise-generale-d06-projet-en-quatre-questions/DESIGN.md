# Projet en quatre questions (d06)

## Concept Card
- Idée : préparer sa demande de devis en quatre réponses ; la fiche range, elle ne conclut jamais à la place de l'entrepreneur.
- Métaphore : le bon de demande imprimé, rempli au comptoir : cases numérotées, lignes pointillées, talon détachable.
- Signature : la fiche ardoise se remplit à droite des questions ; chaque réponse s'écrit lettre à lettre en mono (phase 2), puis « À vérifier à la visite » apparaît si une règle s'applique.
- Verbe : composer. Émotion : premier pas fait en une minute, sans se tromper de case.
- Références : cover (champ qui se tape, étalon), loamhouse (étapes à points), koto (deux voies), abodu (barre qui garde la saisie).

## Système
- Palette : ground #FFFFFF, ink #101214, muted #5F6670 (5,9:1), ardoise #22272B, craie #ECEAE4 (14,2:1), vert validé #1F7A4D (seul accent : focus, case remplie).
- Typo (Google Fonts, auto-hébergées) : Archivo variable (wdth 100-125, 400-700) ; titres et questions 700 en 125 %, -0.02em ; texte 400/500 en 100 %. JetBrains Mono 400/500 pour les valeurs de la fiche et les repères.
- Grille : 12 colonnes ; questions 1-6, fiche 8-12 en sticky ; à l'envoi la fiche passe pleine largeur.
- Radius : 0 pour la fiche (papier), 6 px pour les boutons de réponse. Aucune carte blanche à ombre.
- Textures : talon pointillé en bas de fiche (SVG/CSS). Rien d'autre.
- Motion language (phase 2) : composer. La valeur s'écrit (frappe par découpe du texte, voir motion/fiche.ts), la case se coche (numéro vert), la fiche se réarrange par Flip à l'envoi ; fiche qui « se pose » à l'entrée ; curseur clignotant dans la case active. Reduced motion : tout d'un coup. Pas de loader (outil utile : le bon doit être là tout de suite).

## Wireframes
Accueil, 1440 :
```
[marque]        Le bon  Services  Réalisations  TVA et permis  Contact      0479 25 26 16
 ●○○○  1 sur 4                                  ┌ ardoise ──────────────┐
 Quels travaux                                  │ BON DE DEMANDE        │
 préparez-vous ?                                │ 1 Travaux    ______   │
 [Construction neuve] [Rénovation]              │ 2 Commune    ______   │
 [Extensions]         [Toiture, isolation]      │ 3 Logement   ______   │
 [Intérieur]          [Extérieur]               │ 4 Surface    ______   │
 [← Précédent]                                  │ À vérifier à la visite│
                                                ┆┆┆┆ talon ┆┆┆┆ tél     │
Envoi (fiche pleine largeur) : nom, téléphone, échéance, message -> e-mail préparé.
[Je sais ce que je veux -> envoyer]   [J'ai besoin d'un avis -> appeler / visite]
Projets comparables : 3 photos selon le type répondu
Ce qui se passe ensuite : 1 2 3 4 5 (liste)
TVA et permis : ce qu'on vérifie (texte + liens officiels)
Pied entreprise + pied KYW
```
390 px : une question par écran, boutons 56 px pleine largeur ; fiche repliée en barre basse « 2/4 remplies », dépliable.

Services : six rangées (photo 5 col, liste d'inclus 6 col), « Remplir le bon avec ce type ».
Réalisations : une rangée par chantier, photos avant/après étiquetées, mention « Texte d'exemple, à confirmer ».
TVA et permis : deux colonnes « TVA » / « Permis », règles en clair, renvois SPF Finances et SPW Territoire, aucune conclusion.
Contact : fiche en cours + formulaire ; coordonnées, horaires, engagements, inscriptions BCE, zone, FAQ.
404 : le bon avec la seule question « Vous cherchiez quoi ? » et trois liens.

## Règles de la fiche (table de données `src/data/bon.ts`)
- Logement de plus de 10 ans (hors construction neuve) : taux réduit de TVA possible sous conditions, à vérifier.
- Extension ou construction neuve : permis à vérifier auprès de la commune.
- Commune hors de la liste de la zone annoncée : à confirmer avec l'entreprise.
- Surface inconnue : à mesurer à la visite.
- Révision 2 : une ligne par case remplie, dans l'ordre des cases (travaux : corps de métier à coordonner ; commune reconnue : urbanisme ou permis auprès du service communal ; logement : TVA ou date de première occupation ; surface : ordre de grandeur, métré à la visite). Le bloc se construit au fil des réponses.
- Sections du bas tirées du ticket (révision 2) : « Deux voies » = un ticket à deux souches (A ardoise, B papier) séparées par une ligne de détache à encoches ; « Ce qui se passe ensuite » = talon ardoise à 6 cases numérotées (3 × 2, durées en mono vert).

## Test de généricité
Un bon qui range âge du logement, commune et permis d'un chantier belge, sans rien promettre ; un modèle générique ferait un formulaire de contact.
