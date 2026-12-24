# ETAT · consultants-gestion-d14 (Place des Célestines)

## Phase 1 (structure et contenu) : FAITE
- Copie du socle `_socle-consultants-gestion`, `motion: M2`, Cabinet Grotesk 400/500/800, palette du cahier.
- 15 pages ; build OK ; `controle-gabarit` : 0 FAIL, 7 WARN `page-pauvre` (fiches sous 300 mots : prévu par le cahier
  pour les fiches peu documentées ; acquisition 264 et levée de fonds 248 visaient 350, matière du dossier épuisée).
  Détail : `controle.json` (dernière retouche d'une phrase de `data/voix.ts` après ce contrôle, non recontrôlée).
- Accueil vérifié à 1440×900 (h1 86 px, panneau 378 px, ligne visible) et 390 (ligne verticale, Namur en aplat).
- Écarts au socle : action d'en-tête = « Demander un entretien » (V1) ; champ facultatif « Bureau le plus proche de
  vous » sur V1, prérempli par `/contact/?bureau=<commune>` ; alt des portraits élidé (`Personne.astro`) ;
  « LinkedIn » au pied.

## Reste
- Phase 2 : signature au défilement (voir `DESIGN.md`, « Phase 2 ») ; clic sur une station déjà en place
  (`components/LigneBureaux.astro`). Le panneau a un grand vide central à 1440 : à composer en phase 2.
- Phase 2b : pages intérieures (`components/Ligne.astro`, `Panneaux.astro` servent de base).
- Phase 3 : QA, captures, `apercu.png`, `FICHE.md`, `RAPPORT.md`.
- Hors gabarit : `pitch_galerie` demandé par la critique à reporter dans `directions.json` et la galerie.

## Pièges
- `controle-gabarit` signale « de Omega Group » : ne pas écrire « de ${client} » dans un libellé.
- Sous `html.motion` et ≥ 900 px, les adresses sous les stations sont masquées (le panneau les porte) ; elles
  restent visibles sans JS et en mouvement réduit.
- Serveur utilisé : port 4714 (arrêté).
