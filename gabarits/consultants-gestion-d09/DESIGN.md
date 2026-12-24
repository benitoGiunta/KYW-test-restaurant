# DESIGN · consultants-gestion-d09 « Nom en marge »

## Concept Card
- Idée : `cabinet.nom` en capitales condensées, vertical, collant à gauche sur toute la hauteur ; les chapitres changent le fond et la couleur du nom ; au dernier, le nom repasse à l'horizontale au-dessus du bouton d'entretien.
- Métaphore : l'enseigne peinte sur la façade. Verbe : épingler. Émotion : assurance.
- Étalon : raggededge (présence du nom géant), transposé en vertical.

## Système
- Palette : ivoire #F1ECE2, nuit #17151C, accent #6B3FA0 (sur clair, et en aplat plein à l'ouverture de l'accueil), prune #3A2346, lilas #E2D8E8, violet clair #B08FE0 (sur sombre).
- Fond évolutif de l'accueil (révision heros, 24/12) : violet plein (ton `violet`, nom et h1 couleur papier, bouton principal papier sur violet) pour l'ouverture et « Deux métiers », papier pour Transactions, prune pour Conseil financier, nuit pour les associés et l'entretien. Pages intérieures : ouverture ivoire (`PageMarge ton`).
- Typo : Big Shoulders Display 800 (Google), Public Sans 400-600 (Google, un fichier variable), auto-hébergées.
- Grille : marge `clamp(200px, 22vw, 330px)` + contenu ; bandeau de 56 px sous 900 px. Rayon 0, aucune ombre.
- Motion (M2) : couleur par chapitre (script de `PageMarge`, transition 0,3 s) ; pivot final du nom sur la scène collante de l'entretien (100 vh) : le mot tourne autour de sa première lettre en montant, puis grandit et se pose au-dessus du bouton ; en mobile, il quitte le bandeau et grandit. Entrées : titres en rideau, listes en montée. Mouvement au repos : aucun (l'enseigne ne bouge pas, émotion « assurance »). Mouvement réduit : pas de pivot, copie horizontale statique.

## Wireframes
```
Accueil                          Page intérieure
[en-tête : nom · liens · tél · Entretien]
|C| h1 métier + Namur (violet)   |M| fil, h2, chapeau
|L| approche[0] · 2 boutons (vio.)|O| chapitre 1
|O| Deux métiers (violet)        |T| chapitre 2 (autre couleur)
|S| Transactions (papier)        |  | chapitre 3
|I| Conseil financier (prune)    Mots : EXPERTISES, nom de l'expertise, CAS,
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
