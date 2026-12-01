# Révision 1 · O'Poké portfolio
Traités : F1-1, F1-2, F2-1 à F2-5 (F0 : aucun). F3 laissés (hors liste ciblée).

- F1-1 : fond de `.section--corail` passé de #e8392e à #f04a3e (4,72:1 avec l'encre). Axe color-contrast : 0 violation à 390 et 1440 px.
- F1-2 : phrase « ce dossier » et « elle se choisit à la commande » supprimées.
- F2-1 : étape « Venir » (adresse seule), phrase et étiquette « à confirmer » supprimées, bouton « Téléphone : … ».
- F2-2 : pied du site en `<div>` + `<section aria-label>` (un seul contentinfo, celui de KYW) ; marquee en `<aside aria-label="Horaires du jour">`. Axe complet : 0 violation sur accueil, commander, contact à 390 et 1440 px.
- F2-3 : tableau d'horaires retiré du pied (« mercredi à dimanche, midi et soir », sur toutes les pages).
- F2-4 : paragraphe de tarifs de « Petit ou grand » remplacé par une phrase sans prix.
- F2-5 : filigrane « Avis » retiré ; nom de l'auteur en couleur d'encre.
- Bonus F3-3 : légende « Photo illustrative ».
Hypothèse : le pied est le même sur toutes les pages (pas seulement Accueil et Contact).
Vérifié : build via q.sh OK, axe sur le dist. Pas de QA complète ; captures non refaites (sauf accueil mobile, section rouge).
