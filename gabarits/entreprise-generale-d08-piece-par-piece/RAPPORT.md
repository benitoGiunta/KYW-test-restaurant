# RAPPORT · d08-piece-par-piece

Concept : le défilement traverse cinq parties de maisons et la colonne fixe allume les services que chacune a demandés.

## QA (phase 3, 22/12/2026)
- Audit : 0 FAIL, 6 WARN (phrases répétées sur services et réalisations, voulues ; robots.txt et sitemap non vus
  parce que le gabarit est servi sous un sous-chemin).
- Axe (6 pages, 1440 et 390) : 0 violation après correction (pied de page de l'entreprise en section nommée,
  pour éviter le double `contentinfo`). 0 erreur console, pas de débordement, lien
  d'évitement en premier à la tabulation. CLS 0 ; LCP mobile environ 1,2 s.
- Corrections : description de la page services, majuscule des heures de bureau, photos recompressées à 1280 px
  (page réalisations d'environ 3,6 Mo à 2,4 Mo), deux-points insécable du chapô, survol du lien « Voir les chantiers ».

## Placeholders et exemples
- Services attribués à chaque partie : déduits des photos (marqués « Exemple »).
- Titres et descriptifs des réalisations : d'exemple (mention visible).
- Aides et primes : « à vérifier ».

## À obtenir du client
- Accord d'usage des photos ; confirmation des services par partie, titres des chantiers, heures de bureau.
- Une photo de salle de bain sans le reflet du photographe dans le miroir (visible sur la première partie).
- Des photos d'extension pour que « Extensions et annexes » apparaisse dans l'enfilade.

## Leçons structurelles
- Deux `<footer>` de premier niveau (entreprise et KYW) déclenchent `landmark-no-duplicate-contentinfo`.
- `text-transform: capitalize` met une majuscule à chaque mot (« Lundi Au Vendredi ») : utiliser `::first-letter`.
- Un contraste signalé sur le pied de page KYW peut venir d'une mesure prise pendant la transition d'entrée.
