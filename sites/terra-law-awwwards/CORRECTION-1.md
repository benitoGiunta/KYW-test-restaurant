Anti-slop : avant 6/1 → après 6/1 (Impeccable 4.13.20)

# Correction 1 · Terra Law awwwards (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| T1 | contenu | corrige | Mentions : « Gautier Beaujean, SRL » (forme non prouvée) devient « Société de Me Gautier Beaujean » | /tmp/claude-0/terra-law-awwwards-apres.png |
| T2 | contenu | corrige | Rendez-vous : les avocats intervenant en aide juridique sont nommés (liste tirée des données) | idem |
| T3 | lisibilite | corrige | Pied KYW porté à 17 px sur ce site (`site.css`, composant commun inchangé) | idem ; mesure Playwright : plus aucun texte sous 17 px, aucun débordement de 320 à 1100 px |

## À vérifier
- Matières de Me Loïc Anciaux : le bloc de sa fiche (droit de la construction) contredit sa bio et l'annuaire (déjà dans `donnees.json`).
- Forme juridique de la société 0766.942.574.

## Contrôles
- Scan brouillon : vide. Contrôle métier : aucune ALERTE avérée (« Expertise » est une situation listée par le cabinet).
- `low-contrast` « :hover » (6) : faux positif déjà décrit dans `ANTISLOP.md`.
