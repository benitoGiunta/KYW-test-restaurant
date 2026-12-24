# Fiche · installation-electrique-d12

## Pour qui
- Segments : électriciens résidentiels actifs sur la mise en conformité RGIE après vente (acquéreur avec PV négatif), le contrôle avant vente et le dépannage.
- Gamme : site vitrine de 11 pages + 404, sobre, noir et blanc, typographie géante.
- Parcours : date de l'acte, mois restants, étapes, devis prérempli (`?acte=`), ou appel ; un clic vers le devis et le téléphone depuis chaque page.

## Sections et pages
Accueil (compte, trois étapes, services, garantie, certifications), mise en conformité, avant une vente, dépannage et rénovation, réalisations (filtres), tarifs, devis, questions, certifications et garanties, zone, contact, 404.

## Composants
`Compte` (calcul des 18 mois), `Tete` (rangée de cases propre à chaque page), `Etapes`, `Forfait`, `Questions`, `Visite`, `Photo`, `Header`, `Footer` (+ pied KYW).

## Limites
- La signature suppose un délai après vente de 18 mois (`DELAI_VENTE_MOIS` dans `site.ts`) : à revérifier avant adaptation. Hors vente, le délai n'est pas chiffré.
- Sans un métier avec une échéance, l'accroche perd son sens.
- La rangée de cases s'adapte au nombre d'éléments ; au-delà d'environ 18, elle prend plusieurs rangées.
- Le formulaire de devis est une démonstration : rien n'est envoyé.

## Données exigées (`src/data/site.ts`)
Identité (nom, adresse, téléphone, e-mail, TVA, horaires, réseaux), services, forfaits, documents avant vente, réalisations avec photos, communes, questions, garanties, certifications.
