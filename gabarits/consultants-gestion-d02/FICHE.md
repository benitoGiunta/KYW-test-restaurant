# FICHE d02 « Chemises de dossiers »

Un tiroir d'archives vu de dessus : neuf chemises kraft, on soulève un onglet et le dossier s'ouvre à plat.

## Pour qui
- Profil : cabinet de transmission qui a peu de cas mais bien racontés (client nommé, contexte, intervention) et veut que
  le visiteur les manipule.
- Segments démontrables : transmission ; finance et contrôle de gestion (conseil stratégique, évaluation, montage,
  reporting).
- Parcours : V5 (lire les dossiers : tiroir, `/etudes-de-cas`) puis V1 (demander un entretien : en-tête, héros,
  fenêtre de chaque dossier, `/contact`). Proposition écrite : `/proposition`.
- Gamme G1, ton C2, mouvement M1 (sans GSAP).

## Pages (15)
Accueil ; `/expertises` et 8 fiches ; `/etudes-de-cas` ; `/cabinet` ; `/contact` ; `/proposition` ; 404.

## Sections de l'accueil
Tiroir et h1 (signature) ; dossier Synaco ouvert ; deux familles d'expertises ; registre des opérations ; trois associés ;
invitation à l'entretien.

## Composants propres
- `Tiroir.astro`, `Chemise.astro`, `Dossier.astro` : signature (bascule puis View Transition vers un `<dialog>`, précédent /
  suivant, Échap, retour du focus ; sans JS l'onglet mène à `/etudes-de-cas/#<id>`).
- `Facade.astro` : en-tête des pages intérieures (tiroir fermé). `Registre.astro`, `Appels.astro`, `Portrait.astro`.
- `data/voix.ts` (voix, ordre du tiroir, nombres annoncés contrôlés au build), `data/navigation.ts`, `styles/d02.css`.
- Socle : en-tête, formulaire, fil d'Ariane, FAQ, pied.

## Données consommées
`cabinet` (nom, fiche, présentation, atouts, adresse, bureaux, téléphone, familles de services), `expertises[]`,
`references[]` (client, secteur, contexte, intervention, résultat), `transactions[]`, `consultants[]`, `methode[]`,
`ressources[]`, `honoraires.premier_entretien.cout`, `exemples.json` (FAQ).

## Champs absents : ce qui disparaît
- `temoignages`, `formations` : aucune section. `faq` : la FAQ de `/contact` vient d'`exemples.json`.
- Résultat d'un dossier absent : la partie « Le résultat » n'est pas rendue.
- Portrait, parcours ou e-mail d'une personne absents : chemise réduite au nom et au rôle, sans cadre vide.
- Déroulé d'une expertise absent : la colonne « Le déroulé » n'est pas rendue.
- Description d'une étape de méthode absente : l'intitulé seul.

## Limites
- Il faut des références nommées avec accord : sans elles le tiroir est vide. La géométrie est réglée pour neuf
  chemises ; un autre nombre se reprend dans `voix.ts` et `Tiroir.astro`.
- Fiches d'expertises peu documentées : courtes (233 à 259 mots).
