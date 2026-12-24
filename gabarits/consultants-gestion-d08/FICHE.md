# FICHE · consultants-gestion d08 · « Proposition en une phrase »

## Pour qui
Cabinet de conseil financier qui convertit par la demande de mission plus que par l'appel.
Segments démontrables : finance et contrôle de gestion, transmission (cession, acquisition, levée de fonds).
Parcours : accueil → phrase à trous (nom, société, taille, besoin, projet, e-mail) → « Recevoir une proposition » ;
secondaires : fiche du besoin (phrase préremplie), /proposition (lettre longue), /contact (entretien), appel.

## Sections
- Accueil : h1 et phrase à trous (réponse par besoin en marge dès 1200 px), huit besoins, contenu de la demande,
  opérations, équipe, entretien.
- Pages (15) : expertises + 8 fiches, études de cas (phrase par dossier, registre), cabinet (méthode, équipe, bureaux,
  publications), contact, proposition, 404.

## Composants
Socle : en-tête, `Formulaire.astro` (seul ajout : un slot), `Portrait`, `FilAriane`, pied KYW.
Propres : `Phrase.astro` (variantes `accueil`, `fiche`, `lettre`), `PhraseEntretien.astro`, `Trou.astro`,
`data/voix.ts`. Police Switzer 400/500/700. Mouvement M0 (CSS seul).

## Données consommées
Nom, téléphone, adresse, bureaux, présentation, familles de services ; expertises (nom, résumé, problèmes) ; références
(client, contexte, intervention, expertise) ; opérations ; consultants (nom, rôle) ; méthode ; coût du premier entretien.

## Champs absents qui masquent un bloc
Sans téléphone : boutons d'appel retirés. Sans références ni opérations pour une expertise : « Dossiers publiés » cède la
place au déroulé de la mission (« Comment la mission avance »). Personne sans portrait : ligne de texte.

## Limites
- La signature suppose une liste de besoins courte (huit ici) ; au-delà, l'index en marge dépasse l'écran.
- Sous 1200 px, la réponse au besoin n'apparaît qu'au choix, sous l'envoi.
- Nombre d'opérations et classement : « chiffre déclaré par le cabinet », à remplacer avec les données d'un autre prospect.

## Contrôle « valeurs absentes des données »
Aucune exclusion.
