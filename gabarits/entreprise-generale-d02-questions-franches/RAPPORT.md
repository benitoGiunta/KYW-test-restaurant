# Rapport : d02 · Questions franches

Concept : avant de signer on se pose six questions ; le site les pose et répond sans détour.

## QA (phase 3)
- Build OK (6 pages). Audit de la capture initiale : 0 FAIL, 9 WARN (phrases répétées voulues : marques d'exemple et
  liens par fiche ; robots.txt et sitemap : faux positifs sous base).
- Contrôle ciblé après corrections (accueil, services, devis, réalisations, 404 ; 1440 et 390 px) : 0 erreur console,
  0 débordement horizontal, 0 violation axe sérieuse.
- Capture initiale : CLS 0, LCP mobile 1,6 s (accueil). Non remesurés après corrections.
- Corrigé : lien d'évitement entièrement masqué hors focus ; état de survol et de focus du nom de l'entreprise ;
  photos recompressées (page réalisations sous 3 Mo d'images) ; cadres blancs retirés des trois photos de
  transformation.
- Le contraste signalé sur la 404 (pied de page KYW, 4,36:1) ne se reproduit pas sur `/404.html` chargé et posé.

## Placeholders à valider par l'entreprise
- Réponses sur le prix, la durée et le permis ; réponse sur la TVA.
- Titres et descriptions des réalisations.

## Ce qui manque
- Prix, durées, gratuité de la visite (seul le devis gratuit est au dossier).
- Photos plus définies (`garage-piscine-04`, 800x450).
- Envoi réel du formulaire.

## Non vérifié
- Contraste à mi-course de la bascule mousse vers soir sur une capture (encre basculée à 0,2 s, fond en 0,4 s).
- FPS sur appareil réel (mesure headless : 48 à 61).

## Leçons structurelles
- Les roulements par bloc dans une fente évitent de couper les jambages à interligne 1.
- Une capture mobile prise pendant l'entrée d'une fin de question montre un vide : attendre 2 s avant de conclure.
