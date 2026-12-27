# Anti-slop · d05 « Ton sur ton » (27/12/2026)

## Mesures (avant → après)
- Impeccable : total 58 → 58, slop 0 → 0, distincts 5 → 5.
- WARN anti-slop : 17 → 0 (15 fleche-texte, 2 titre-deux-points). Contrôle strict : 0 FAIL.

## DA protégée
Crème, encre, pierre, brique, bois ; Newsreader et Public Sans ; champs de teinte par réalisation ; aucun texte de matière.

## Textes réécrits
25 : titres de fin de fiche (questions → actions), contextes de chantier, 404, contact, repères de service, titre du formulaire.
Ex. « Ce mur ne donne sur rien » → « Cette adresse ne mène à aucune page ».
**Retirés (ne jamais remettre)** : « → » après « Voir le chantier » et « Tout le service… » ; « rien à recasser ensuite » (promesse non sourcée) ; « Plusieurs façons de sortir de chez soi ».

## Gardés
Flèche des postes de fiche, isolée en `.fleche` (G13). Impeccable `cramped-padding` : bandes pleine largeur dont le texte est retenu par le conteneur interne (vu sur captures 1440 et 390).

## Faits
Aucun fait ajouté. Les réécritures s'appuient sur les textes déjà sourcés (donnees.json, exemples.json, actifs.json).

## Tics communs (non modifiés, pour la session mère)
- `src/components/Formulaire.astro` des socles `_socle-entreprise-generale-v3` et `_socle-portfolio` : titre « Votre e-mail est prêt : il reste à l’envoyer » → « Il reste à envoyer votre e-mail ».
- `client/exemples.json` : « Plus la demande est précise, plus… » (chute en balancier) → « Le devis détaille chaque poste. »
- Impeccable `cramped-padding` sur les sections pleine largeur (contenu retenu par un conteneur interne) : défaut de mesure du gabarit commun.
