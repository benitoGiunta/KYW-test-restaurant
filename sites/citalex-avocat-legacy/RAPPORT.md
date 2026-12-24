# CITALEX · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
Multi-pages conservé (mêmes rubriques : cabinet, avocates, équipe, matières, tarification, contact), 21 pages. Système et composition changés.

| Élément | Legacy |
|---|---|
| Type | Radio Canada Big et Radio Canada (thème Grid) |
| Hero | Stage : titre, phrase, actions, photo des deux associées |
| Nav | barre alignée aux bords, menu `popover` sous 70rem, barre Appeler / Rendez-vous au téléphone |
| Matières | index de rangs sur champ outremer, une page par matière et mandat |
| Avocates | fiches avec portraits du cabinet |
| Animations | un reveal des filets, menu, appui des boutons ; mouvement réduit respecté |

## 2. Axes traités
Voir AUDIT.md (axes) et DESIGN.md (preuves). Stock clichés, superlatifs, exemples de cas et avis retirés.

## 3. Sloplint
- Before : 61 FAIL, 16 REFLEX. After : 0 FAIL, 0 REFLEX, rendu exécuté sur 9 URL (`.logs/sloplint.log`).
- Waived : 44c, 59, 77, 78, 79 (raisons en tête de page.css). Dismissed : 28a, 49. WARN kept x2 : le relevé d'origine n'est pas rendu (comparaison manuelle), lignes `dropped` en tête de page.css.
- Kept : « nothing recorded ». Compare : non produit. Build : 21 pages, passe.

## 4. Reviews
- Pre-emit : P4 H4 E4 S4 R4 V3. Hero review `self` : ship. Finish review `self` (aucun outil Agent) : 3 findings, 3 résolus. Jury non lancé.

## QA phase 3
- Contrôle Playwright des 21 pages à 1440, 1024 et 375 : aucune erreur JS, image cassée, débord, cible sous 43 px ; un h1, noindex et pied KYW partout. Contrôle à 320 sur accueil, contact, tarification : pas de débord.
- Vérifiés par capture : fiches d'avocates, menu, validation du formulaire (aucun envoi).
- Corrigé : nom accessible du mot-marque (axe `label-content-name-mismatch`), descriptions meta courtes, `twitter:card`, bouton d'appel sans retour à la ligne.
- Laissé : polices chargées depuis Google Fonts (WARN ttf/poids de l'audit) ; pas de canonical ni sitemap (maquette noindex).

## 5. Placeholders, faits manquants, déontologie
- Aucun placeholder. Seule mention illustrative : celle du pied KYW.
- Absents faute de source : e-mail, aide juridique, avis, « 25 ans ». Retirés : pourcentage sur l'enjeu (art. 446ter), pièces jointes, TVA au numéro erroné.
- Grep § 9 sur `dist/citalex-avocat/legacy/` : « Garanties », « garantie locative » (termes juridiques), « Expertise et évaluation de dommages » (acte, pas un titre), « sans pouvoir garantir le résultat » (mise en garde). Admis.
- Tarifs (150 € par heure, frais) : repris de donnees.json.

## 6. Demande de matériel
- Portraits en haute définition des deux associées (la photo la plus utile : les deux associées au cabinet, format paysage 2400 px).
- Logo vectoriel (`public/photos/logo.webp` non repris, mot-marque du thème), adresse e-mail du cabinet.

## 7. Leçons
Ligne ajoutée dans `data/usage/avocats-1/lecons-proposees/citalex-avocat.md`.
