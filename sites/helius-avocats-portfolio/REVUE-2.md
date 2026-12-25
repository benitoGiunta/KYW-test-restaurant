# Revue portfolio · Helius Avocats · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 4 F3)

Lecture en une ligne de l'idée du site : une ligne d'encre traverse chaque titre, monte d'un cran à chaque matière, et la réponse du cabinet s'écrit sous la ligne.

## Scores /10
- design : 7,5. Parti net (Spectral et Manrope, deux tons, aucun cliché) ; accueil resserré (7 786 px à 1440x900, 12 487 en passe 1).
- usabilité : 8. Plus aucune phrase coupée à l'arrêt ; téléphone et adresse au premier écran aux 9 largeurs mesurées.
- créativité : 8. La ligne d'encre reste la signature, sans l'épinglage.
- contenu : 8. Faits rattachés au dossier, libellés de matières propres à chaque fiche, honoraires mot pour mot.
- technique : 8,5. 0 violation axe sur 14 pages x 2 largeurs, 0 erreur console, 41 liens internes sans mort, CLS 0 (QA-revue2).

## Corrections de REVISION-1.md, vérifiées

| id | état | preuve (mesure de la passe 2 sur le `dist/`) |
|---|---|---|
| F1-1 | corrigé | axe complet après défilement, 14 pages à 1440 et 390 : 0 violation ; aucun `aria-label` sur les `<p>` écrits |
| F1-2 | corrigé | arrêts tous les 0,6 écran, aller et retour (30 à 1440x900, 32 à 1280x720, 34 à 390x844) : 0 ligne coupée, 0 lien pâle ; sommaire, « La matière », retour arrière : position rendue et chapitre entier ; ancre directe `#chapitre-3` à 56 px |
| F2-1 | corrigé | à 1,5 s, présentation entière, devise et « Prendre rendez-vous » à opacité 1, aux trois largeurs |
| F2-2 | corrigé | 7 786 px à 1440x900, 6 879 px à 1280x720 |
| F2-3 | corrigé | Mentions à la voix du site ; droits et réclamation conformes à `vie-privee.txt`, traitement des données conforme à `faqs.txt` |

Régressions cherchées après le retrait de l'épinglage : texte clair passé sur le papier pendant la montée de l'encre (pas de 90 px à 1440, 1280, 390 et 320) : 0 ; mouvement réduit et JS coupé : rien de caché ; formulaire JS coupé : bouton désactivé, 0 requête ; Tab puis Maj+Tab (390, 900, 1440 sur 3 pages) : 0 focus masqué.

## Contrôle métier (QA-revue2) et déontologie : aucun F0
- ALERTE « préférentiel » : levée. `donnees.json` porte `matieres_preferentielles_annuaire` pour Gilles Vandermeeren (liste identique à la page), et la passe 1 a relu la fiche de l'annuaire. Eve Ramaekers reste sous « Matières ».
- Grep du § 9 : « expertise » et « expert » sont des sujets ou des débours, « 21 % » vient de la FAQ, les « % » de Contact sont un encodage d'URL.
- Liens `avocats.be/deontologie` et `avocats.be/aide-juridique` : 200 ; code lié sur 14 pages ; 0 police tierce ; mention, logo et `noindex` partout ; aucun texte sous 17 px (pied KYW compris).
- WARN d'audit « Me Gilles Vandermeeren , » : artefact d'extraction, le HTML porte `</a>,` sans espace.
- Faux positif de mesure : les 6 liens « hors écran » à 390 px sont ceux du menu `<details>` fermé.

## Findings (restes F3 de la passe 1, hors périmètre de la révision)

- **F3-1 · typographie · `src/pages/*.astro`, `src/data/site.ts:128`**. Espaces ordinaires avant « : » « % » et dans « » (accueil 6, Mentions 6, Honoraires 5, Rendez-vous 2). Visible : « 21 » puis « % » à la ligne sur Honoraires à 1280 px ; « - Intégrité » en début de ligne à 1024x700. Correction : U+00A0.
- **F3-2 · fiches · `src/pages/avocats.astro:21-27`**. « Matières », « Matières préférentielles » et « Il pratique aussi » collent au paragraphe ou à la liste précédente (capture à 1280). Correction : marge haute.
- **F3-3 · cibles**. À 390 px : « Helius » 61x21, noms « Me … » 36 px, titres de la page Matières 38 px (règle § 8 : 44 px).
- **F3-4 · transition · `src/motion/setup.ts:83-90`**. Changement de page en 1,8 s (rideau 0,8 s + 0,9 s). Correction : environ 0,45 s par phase.

## Ce qui est bien (à garder)
- La ligne d'encre à travers les titres, lisible de 320 à 1440 px.
- L'écriture au temps, entière dès qu'elle est jouée, y compris après retour arrière.
- Chaque avocat listé sur chaque matière avec le libellé de sa propre fiche.

## Limites
Fiche de l'annuaire non relue en ligne dans cette passe ; liens `kyngroup.be` et OpenStreetMap non testés ; build et contrôle métier repris de QA-revue2 (aucun fichier de `src/` plus récent que `dist/`).
