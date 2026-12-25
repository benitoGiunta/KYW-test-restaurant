Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1 · Derenne & Associés · awwwards (25/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| DA-AW-01 | contenu (important) | corrige | Légende du tableau des honoraires : « Honoraires, frais et débours » (elle annonçait le forfait de 10 €/page hors TVA, ce que la source ne dit pas) | `src/pages/honoraires.astro` ; lecteur d'écran seulement, aucune capture |
| DA-AW-02 | langue (mineur) | corrige | « Il est aujourd'hui dirigé » → « Le cabinet est aujourd'hui dirigé » | `data/review/derenne-associes/captures/awwwards-02.webp` (bureau et mobile) |

## À vérifier avec le cabinet
- Me Michel Derenne : statut non confirmé (absent de l'annuaire et des administrateurs BCE). La fiche garde les mots de la page Équipe.
- Dactylographie, 10 € par page : HTVA ou TVAC non précisé par le cabinet.
- Pourcentage des sommes récupérées : la source ne le rattache pas à un honoraire de base ; le site le présente en complément du taux horaire (art. 446ter).
- Forme de la société : SRL (BCE) contre « SNC » au pied du site du cabinet.

## Contrôles
- Montants : uniquement dans le bloc « Taux horaire, frais et débours » de la page Honoraires ; déplacements (60 € HTVA par heure) conformes à la source.
- Contrôle des bords, 2 signalements : faux positifs (`h2#equipe-titre.sr-only` de l'accueil et `caption.sr-only` des honoraires, à 390 px).
- Contrôle métier : 0 ALERTE. Lignes « § 9 » : diplômes « à finalité spécialisée », frais d'expert, critère de spécialisation repris du cabinet, titres de spécialiste confirmés par l'annuaire. Scan brouillon : 0.
- Sans JavaScript, bouton du formulaire désactivé ; téléphone et adresse au premier écran de 320 à 1440 px ; aucun texte sous 17 px.
- Maj+Tab à 390 px sur Rendez-vous : la zone de texte passe de 16 px sous l'en-tête, elle reste visible ; non modifié.
