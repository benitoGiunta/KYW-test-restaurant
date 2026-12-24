# DESIGN · consultants-gestion-d09 « Nom en marge »

## Concept Card
- Idée : `cabinet.nom` en capitales condensées, vertical, collant à gauche sur toute la hauteur ; les chapitres changent le fond et la couleur du nom ; au dernier, le nom repasse à l'horizontale au-dessus du bouton d'entretien.
- Métaphore : l'enseigne peinte sur la façade. Verbe : épingler. Émotion : assurance.
- Étalon : raggededge (présence du nom géant), transposé en vertical.

## Système
- Palette : ivoire #F1ECE2, nuit #17151C, accent #6B3FA0 (sur clair seulement), prune #3A2346, lilas #E2D8E8, violet clair #B08FE0 (sur sombre).
- Typo : Big Shoulders Display 800 (Google), Public Sans 400-600 (Google, un fichier variable), auto-hébergées.
- Grille : marge `clamp(200px, 22vw, 330px)` + contenu ; bandeau de 56 px sous 900 px. Rayon 0, aucune ombre.
- Motion (M2) : couleur par chapitre (script léger en phase 1), pivot final du nom (phase 2).

## Wireframes
```
Accueil                          Page intérieure
[en-tête : nom · liens · tél · Entretien]
|C| h1 métier + Namur            |M| fil, h2, chapeau
|L| approche[0] · 2 boutons      |O| chapitre 1
|O| Deux métiers (présentation)  |T| chapitre 2 (autre couleur)
|S| Transactions (prune)         |  | chapitre 3
|I| Conseil financier (nuit)     Mots : EXPERTISES, nom de l'expertise, CAS,
|N| Les associés (nuit)          ÉQUIPE, CONTACT, PROPOSITION, 404
|G|
      CLOSING (horizontal)       Mobile : mot en bandeau collant sous l'en-tête
      entretien · boutons
```
- /expertises : introduction, puis un chapitre par famille. /expertises/[id] : déroulé et question, opérations du type, famille + atouts + méthode.
- /etudes-de-cas : neuf cas dépliables. /cabinet : fiche + atouts, méthode (5 titres), 11 personnes, bureaux + publications.
- /contact : V1 + bureaux. /proposition : V2 + avertissement.

## Test de généricité
Le mot vient de `e.nom` (taille selon `--n`, repli à 25 caractères et plus) : un autre cabinet y met le sien sans toucher la mise en page.

## Consignes de construction
- h1 = nom + métier et « Namur », plus grand texte ; téléphone en en-tête (`appeler={true}`).
- Portraits : `consultants[].photo` via `Portrait.astro` (borne `largeur_max`, 320 px au plus) ; alt = sujet d'actifs.json.
- Premier entretien : seul « sans engagement » ; aucun honoraire. Labellisation : preuve rattachée à Thierry Dehout seul.
- FUSACQ : libellé complet + « chiffre déclaré par le cabinet », sans compteur. Transactions : rôle seulement s'il existe.
- Aucune citation ; atouts toujours précédés d'`atouts_intro` ; cinq titres de méthode sur /cabinet.
- Formulaires du socle, avertissement de confidentialité et mention des données.
- Aucun jeu sur « Closing » dans les textes rédigés ; le titre de méthode « Bouclage (le « closing ») » est la donnée exacte.
- Logo orange non utilisé ; bureaux sans numéro propre : aucun numéro affiché ; aucune route de cas.
