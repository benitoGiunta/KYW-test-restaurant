# Socle du métier : consultants en gestion (client Closing, Namur)

Copie de `gabarits/_socle-portfolio` remplie avec `data/portfolio-consultants-gestion/client/`. Les garanties et le
contrat des composants sont ceux du socle commun (voir son README). Ce socle ne se publie pas : après un build,
supprimer `dist/gabarits/_socle-consultants-gestion`.

```bash
scripts/q.sh consultants-gestion-socle node scripts/build-site.mjs gabarits/_socle-consultants-gestion
rm -rf dist/gabarits/_socle-consultants-gestion   # après les contrôles
```

## Pages (15)

| Route | Contenu |
|---|---|
| `/` | h1, présentation, expertises par famille, 3 références, chiffre FUSACQ, atouts, associés, invitation |
| `/expertises` | approche, deux familles, 8 expertises (résumé, déroulé, nombre d'opérations), méthode |
| `/expertises/[id]` | 8 fiches : déroulé, références et registre du même type, approche, méthode, atouts |
| `/etudes-de-cas` | 9 références dépliées (ancre `#<id>`) puis registre des 28 transactions ; pas de page par cas |
| `/cabinet` | présentation, fiche signalétique, méthode (5 titres), 11 personnes, 7 bureaux, 4 publications |
| `/contact` | parcours V1 (entretien) |
| `/proposition` | parcours V2 (proposition), avertissement de confidentialité |
| 404 | titre, lien d'accueil, téléphone |

Pas de `/formations` (`formations` vide) ni de `/questions` (`faq` vide).

## Données

- `src/data/client/donnees.json`, `actifs.json` : tels quels. `exemples.json` : copié mais lu par aucune page du socle
  (matière à rédiger : usages `faq` et `methode`, avec leur liste `interdit_d_ajouter`).
- `fiche.json`, écarts à la fiche métier (rien n'est proposé que le cabinet ne fait pas) :
  - `metier` raccourci en « conseil en transmission et finance d'entreprise » (il sert au `<title>` de l'accueil ; le
    libellé long du métier annonce de l'organisation et des RH) ;
  - options `besoin` = les 8 noms d'expertises de `donnees.json` + « Autre sujet » ;
  - parcours V7 retiré (aucune formation), champ `mode_entretien` retiré de V1 (lieu et format non publiés) ;
  - `apres_envoi` de la fiche non affiché (délais et durée non publiés).
- Vue typée des champs du métier : `src/data/metier.ts` (`cabinet`, `expertises`, `consultants`, `references`,
  `transactions`, `ressources`, `premierEntretien`, `transactionsDe()`, `referencesDe()`).
- Compléments de `charger.ts` : `expertises` → services, `consultants` → équipe, `references` → réalisations,
  `methode[].description` → texte, `cabinet.accroche` / `presentation` (objets) → leur `texte`, `cabinet.zone` → note,
  `extras.cabinet` = objet `cabinet` entier.
- Composants ajoutés : `Portrait.astro` (borne chaque portrait à `largeur_max`, 320 px au plus),
  `MentionDonnees.astro` (mention sous les formulaires).
- Portraits : les pages utilisent `consultants[].photo` (3:4). Les carrés centrés sur le visage sont dans
  `src/photos/recadrages/` (chacun porte `original` dans `actifs.json`, clé que `charger.ts` ignore).

## Champs `null` ou vides et blocs masqués

- `email` du cabinet : aucun lien e-mail général (e-mails nominatifs sur `/cabinet`).
- `honoraires` : seul `premier_entretien.cout` (« sans engagement ») s'affiche.
- `temoignages`, `references[].citation` : aucun avis ni citation. `faq`, `formations` : aucune section.
- `expertises[].livrables`, `duree_type`, `format` : non affichés ; `deroule` absent pour les 4 services de conseil
  financier (stratégique, évaluation, montage, reporting) : fiches courtes.
- Horaires, GPS, communes d'intervention, TVA : blocs absents.
- Bureaux de Marche-en-Famenne, Gosselies et Kain : leur numéro est celui de Namur, il n'est pas affiché.

## Contrôles

`controle.json` : 0 FAIL, 16 WARN.
- `page-pauvre` (5) : fiches conseil financier stratégique, évaluation, montage, reporting, transmission familiale
  (209 à 223 mots pour 300), matière non publiée, sans remplissage.
- `phrases-copiees-accueil` (11) : la même matière courte sert à l'accueil et aux pages intérieures ; chaque gabarit
  répartit autrement.

## Défauts du socle commun

- `lib/fr.ts` `telHref()` : « +32 (0)81 41 29 23 » donne `tel:+32081412923` (corrigé ici seulement).
- `data/charger.ts` : `slogan` et `presentation` sous forme d'objet `{titre, texte}` donnent « [object Object] » ;
  `actifs.json` → `original` ignoré.
- `components/SEO.astro` : le titre de l'accueil reprend `fiche.metier` en entier, sans limite de longueur.
