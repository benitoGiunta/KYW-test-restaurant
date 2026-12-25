# Rapport : bouvier-avocats, variante portfolio (avocat-v3)

Gabarit : avocats-d07 (détail dans DESIGN.md). 9 pages dont la 404. Build : `pnpm build:site` passe.

## QA
- Agent captures (accueil, Matières, 404) : 0 erreur console, 0 violation axe, CLS ≤ 0,001, aucun débordement ; audit 0 FAIL, 20 WARN.
- Pages restantes (avocats, contact, FAQ, honoraires, mentions, rendez-vous) capturées en 390 et 1440 : 0 erreur console, aucun débordement.
- Corrigé : index des matières complété d'après les matières préférentielles de l'annuaire (Thibault et Geoffroy en droit des biens ; Geoffroy en circulation routière avec le libellé de sa fiche) ; espacement des intertitres de la page Mentions.
- Audit non relancé après ces deux corrections (contenu et CSS d'une page).

## Contrôle métier et déontologie
- avocats.be/deontologie et /aide-juridique en 200 ; aucune police tierce ; protection des données présente ; pied KYW à 17 px.
- ALERTES jugées et gardées : « préférentiel » (matières de la fiche d'annuaire de chaque personne) ; « spécialisation » (intitulés de diplômes) ; « 40% » (adresse encodée dans un lien).

## Retiré ou non publié faute de preuve
Numéro de TVA (le site affiche des IBAN), assureur, barreau de Me Roiseux, numéros d'entreprise individuels (absents des données).

## Placeholders
Aucun, hormis la mention du pied KYW.

## À vérifier avec le cabinet
Statut d'Henri Lesne ; barreau et fiche d'annuaire de Lise Roiseux ; numéro de TVA ; délégués à la protection des données ; photo avec dossiers sur leur page Domaines.
