# d06 · Onze et des chiffres

## Pour qui
- Profil : cabinet d'une dizaine de personnes qui veut montrer sa taille réelle.
- Segments démontrables : transmission, finance et contrôle de gestion.
- Parcours : V1 (premier entretien, `/contact` + case de la mosaïque), V5 (proposition écrite, `/proposition`).

## Sections
- Accueil : h1, mosaïque (onze portraits, cinq chiffres, case « Demander un entretien »), bande des cinq chiffres,
  deux familles de services, neuf cas, sept bureaux, invitation.
- `/expertises` (huit cases + deux cases d'opérations), `/expertises/[id]` (huit fiches), `/etudes-de-cas`
  (neuf cas dépliables + registre des 28 opérations), `/cabinet`, `/contact`, `/proposition`, 404.

## Signature et mouvement (M2)
- Bureau (≥ 1024 × 880) : scène collante de 110 vh, la case « 28 » passe en 2 × 2, puis les cinq chiffres se
  réunissent en bande. Sous 880 px de haut et en mouvement réduit : mosaïque puis bande, statiques.
- Tactile : la case « 28 » s'élargit sur deux colonnes au passage, sans épinglage.

## Composants
Socle : EnTete, Formulaire, FilAriane, Faq, Horaires, Photo, Portrait, Personne, PiedSite, SEO.
Propres : CaseChiffre, CasePortrait, `src/motion/signature.ts`.

## Données consommées
Cabinet (nom, adresse, téléphone, fondation, forme, BCE, affiliations, partenaires, bureaux, chiffres), consultants
(nom, rôle, photo, parcours), expertises (nom, résumé, problèmes, déroulé), références (client, contexte,
intervention), transactions (opération, registre), méthode (titres), honoraires (premier entretien).

Compteurs calculés au build (hors règle « valeurs absentes des données ») : nombre d'opérations publiées (28), par
type (15 cessions, 4 levées de fonds), nombre d'expertises et de bureaux, numéros d'ordre.

## Champs `null` ou vides : blocs masqués ou recomposés
E-mail, coordonnées géographiques, durée et format des expertises, honoraires (diagnostic, jour, méthode, succès,
TVA, durée du premier entretien), durées et livrables de la méthode, citations, résultats, tailles et provinces des
références, rôle dans les transactions, FAQ, déroulé de quatre expertises, secteurs, langues et certifications des
consultants.

## Structures prêtes pour un segment non démontrable
Stratégie, RH, coaching, création d'indépendants : mêmes cases expertises et formulaire ; il faut des expertises et
des cas publiés.

## Limites
- La mosaïque suppose une dizaine de portraits (200 px au plus, grille de 1 200 px au plus) ; sans portraits, ce
  gabarit n'a pas lieu d'être. La signature ne s'active que si le plan calculé depuis la grille est possible.
- Cinq fiches d'expertise restent courtes faute de matière publiée.
