# Anti-slop · d04 « Le nom en façade » (27/12/2026)

## Mesures (avant → après)
- Impeccable : total 98 → 98, slop 20 → 20, distincts 5 → 5 (slop 1 → 1).
- WARN anti-slop : 2 → 0 (titre-deux-points). Contrôle strict : 0 FAIL.

## DA protégée
Grège, bois #6E4A2E, ivoire, encre ; Archivo large ; « DEPASSE » en façade ; veinage bois des bandes (DESIGN.md).

## Textes réécrits
9 : 404, titre du formulaire, 2 appels en question, « se répondent », « la pierre bleue fait le lien », « l’autre voie », chute de la rénovation.
**Retirés (ne jamais remettre)** : « Nos métiers, eux, sont à leur place » ; titres d’appel en question rhétorique.

## Gardés
`repeating-stripes-gradient` : veinage bois déclaré au DESIGN.md (signature). Flèche `::after` des noms de service (repère de lien, H10). Impeccable `cramped-padding` : bandes pleine largeur dont le texte est retenu par le conteneur interne (vu sur captures 1440 et 390).

## Faits
Aucun fait ajouté. Les réécritures s'appuient sur les textes déjà sourcés (donnees.json, exemples.json, actifs.json).

## Tics communs (non modifiés, pour la session mère)
- `src/components/Formulaire.astro` des socles `_socle-entreprise-generale-v3` et `_socle-portfolio` : titre « Votre e-mail est prêt : il reste à l’envoyer » → « Il reste à envoyer votre e-mail ».
- `client/exemples.json` : « Plus la demande est précise, plus… » (chute en balancier) → « Le devis détaille chaque poste. »
- Impeccable `cramped-padding` sur les sections pleine largeur (contenu retenu par un conteneur interne) : défaut de mesure du gabarit commun.
