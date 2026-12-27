# Anti-slop · d06 « Aplats de métier » (27/12/2026)

## Mesures (avant → après)
- Impeccable : total 62 → 62, slop 0 → 0, distincts 5 → 5.
- WARN anti-slop : 4 → 0 (2 fleche-texte, 2 titre-deux-points). Contrôle strict : 0 FAIL.

## DA protégée
Crème, sapin, brique, ardoise, or ; Literata et Work Sans ; aplats empilés au défilement.

## Textes réécrits
34 : appels par service (« … ? Dites-nous » → impératif), titres de déroulé (« de la demande à… » ×6), engagements, 404, appels, titre du formulaire.
Ex. « Cette page est passée sous l’enduit » → « Cette page est introuvable ».
**Retirés (ne jamais remettre)** : « d’autant plus précis que » ; « Posé sous le regard du fondateur » ; « Une équipe resserrée » ; questions rhétoriques des relances.

## Gardés
Flèches des noms de service et de réalisation, isolées en `.fleche` (repère de lien, G13 et H10). Impeccable `cramped-padding` : bandes pleine largeur dont le texte est retenu par le conteneur interne (vu sur captures 1440 et 390).

## Faits
Aucun fait ajouté. Les réécritures s'appuient sur les textes déjà sourcés (donnees.json, exemples.json, actifs.json).

## Tics communs (non modifiés, pour la session mère)
- `src/components/Formulaire.astro` des socles `_socle-entreprise-generale-v3` et `_socle-portfolio` : titre « Votre e-mail est prêt : il reste à l’envoyer » → « Il reste à envoyer votre e-mail ».
- `client/exemples.json` : « Plus la demande est précise, plus… » (chute en balancier) → « Le devis détaille chaque poste. »
- Impeccable `cramped-padding` sur les sections pleine largeur (contenu retenu par un conteneur interne) : défaut de mesure du gabarit commun.
- WARN `phrases-copiees-accueil` sur /contact/ : phrases du formulaire commun répétées sur l’accueil (G05 : formulaire permis).
