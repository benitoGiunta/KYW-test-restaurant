# Revue legacy · Christine Paermentier & Aline Comps · passe 1

Verdict : **A_CORRIGER** (F0 0 · F1 2 · F2 4 · F3 5)

Idée du site, lue sans DESIGN.md : deux avocates, deux aplats (turquoise, prune) cousus par une esperluette, puis qui traite quoi et comment les joindre.

## Scores /10
- Design 7 : les aplats repris du site actuel et l'esperluette bicolore sont identitaires ; à 1440×900, plus de la moitié de la bande de couleur est vide au-dessus des noms.
- Usabilité 7 : téléphone dès le premier écran, ancres et menu mobile corrects ; adresse absente du premier écran mobile, formulaire qui n'annonce qu'après l'envoi qu'il n'envoie rien.
- Créativité 6 : un geste fort dans le héros, la suite (liste, bande, formulaire) est conventionnelle.
- Contenu 7 : tous les faits concordent avec le dossier, aucune invention ; peu de matière (le site client n'en donne pas).
- Technique 9 : 0 erreur console, axe 0 sur 3 pages à 1440 et 390, aucun débordement de 320 à 2560, sloplint 0 FAIL, environ 64 Ko.

## Contrôles passés
- Grep déontologie (§ 9) sur `dist/` : 0 occurrence. Aucun avis, chiffre, promesse, comparaison, « spécialiste », tarif ni cas client.
- Faits (noms, années 1999 et 2014, 6 matières, adresses, téléphone, fax, BCE) conformes à `donnees.json` et `dossier.md` ; faute « colectif » corrigée.
- Formulaire : mise en garde exacte au-dessus du bouton, 0 requête à l'envoi, `data-endpoint=""`, erreurs étiquetées, focus sur le premier champ fautif.
- Liens internes et fichiers en 200, `noindex`, mention et logo KYW sur les 3 pages, JSON-LD `LegalService`, `og.jpg` correct, clavier avec lien d'évitement en premier, sans JS le menu marche.
- QA-revue1 : le contraste 4,36:1 vient de la 404 racine (`dist/404.html`, page inexistante sous `serve.mjs`), pas de `404.html` du site (axe 0). Aucune action ici.

## Findings

### F1 majeur
- **R1 · Adresse absente du premier écran** (`deontologie` § 8, `src/pages/index.astro:18`). Preuve : capture 390×844, on lit « Avocates à Malonne, sur rendez-vous. » et le téléphone, la rue n'apparaît qu'à la section Contact, plusieurs écrans plus bas (idem en 1440×900). Attendu : « Place du Malpas 21, 5020 Malonne » dans le pied du héros, visible à 390×844 (lien vers la carte, cible 44 px).
- **R2 · Renvoi aux règles professionnelles incomplet** (`deontologie` § 7, `src/pages/mentions.astro:16`). Le lien va sur l'accueil `https://avocats.be/`, pas sur le code, et l'Ordre n'est pas nommé. Attendu : « code de déontologie d'AVOCATS.BE (Ordre des barreaux francophones et germanophone) » avec lien vers `https://avocats.be/sites/default/files/2026-09/30.04.2026-code-deontologie-version-francaise-en-vigueur-au-30.04.2026-4.pdf` (URL donnée par une recherche web le 24/12/2026 ; l'ouvrir avant de la poser). Ne pas écrire « barreau de Namur » : aucune source officielle au dossier. Classé F1 et non F0 : le renvoi existe et rien n'est faux ; à corriger avant publication.

### F2 mineur
- **R3 · BCE sans titulaire au pied de page** (`src/components/Colophon.astro`). « BCE 0818.325.553 / BCE 0719.421.086 » : impossible de savoir à qui est chaque numéro. Attendu : nom de la société devant chaque numéro.
- **R4 · Formulaire : l'absence d'envoi n'est dite qu'après la saisie** (`src/pages/index.astro`, bloc `.form`). Preuve : capture après envoi, « Rien n'a été envoyé ». Le héros propose « Écrire au cabinet » et la mise en garde annonce « le cabinet vous recontacte ». Attendu : la phrase « Ce formulaire n'envoie pas encore de message… » (déjà dans le `noscript`) visible au-dessus du premier champ ; garder la mise en garde mot pour mot.
- **R5 · Français de la description** (`src/pages/mentions.astro:5`). « Identification des sociétés d'avocate » est bancal. Attendu : « Identification des deux sociétés, coordonnées et protection des données. »
- **R6 · Héros bureau creux** (`src/styles/page.css`, `.hero__bande`). Preuve : 1440×900, bande de y=65 à 770, les noms commencent à y≈500 et seule l'esperluette occupe le haut ; « Matières » est hors écran. Attendu : réduire la hauteur de la bande (ou remonter la composition) pour que la suite s'amorce, sans toucher au duo ni à l'esperluette.

### F3 finition
- **R7** `index.astro`, section rendez-vous : « l'avocate vous informe » (singulier, deux avocates, tournure d'engagement). Reprendre la formule générale du § 5 : « Dès le premier rendez-vous, l'avocat informe le client de… ».
- **R8** Matières à 1440 : « Christine Paermentier » répété 5 fois, à plus de 1 000 px de l'intitulé. Regrouper par avocate, ou rapprocher le nom.
- **R9** Mentions, « Protection des données » : « le responsable… est le cabinet », alors qu'il y a deux SRL et aucune association prouvée. Formule conforme au § 7 ; à faire préciser par le cabinet, ne rien inventer.
- **R10** `404.html` à 1440×900 : environ 75 px de blanc sous le pied KYW (page courte). Colonne flex à `min-height: 100svh`.
- **R11** Champ e-mail : « a@b » est accepté alors que le message d'erreur demande une adresse complète.

## À confirmer avec le cabinet (pas à afficher)
Présence d'Aline Comps à Malonne (siège à Rhisnes), barreau d'inscription, e-mail.

## Ce qui est bien (à ne pas casser)
1. Le héros duo : noms, années, couleurs du cabinet, esperluette bicolore, repris proprement en mobile (empilé).
2. La sobriété des faits : « Spécialisée en… » retiré, rien d'ajouté, matières attribuées à la bonne avocate.
3. La tenue technique : légère, lisible, sans débordement, menu `popover` et formulaire accessibles.
