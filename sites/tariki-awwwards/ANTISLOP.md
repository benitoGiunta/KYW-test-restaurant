# Anti-slop, Tariki awwwards (23/12/2026)

## Mesure (impeccable 4.13.20, `dist/tariki/awwwards/`)
| | total | slop | distincts |
|---|---|---|---|
| avant | 5 | 0 | 3 |
| après | 5 | 0 | 3 |

## Changements
- Texte (7) : énoncé d'accueil (triade), chapô de la carte, chapô de la réservation, récit (« nouveau chapitre »,
  chute à deux-points), titre « Les trois adresses », méta de la 404.
- UI : repos de la route limité (deux pulsations du halo, moins de 5 s, au lieu d'une boucle infinie) ;
  titres du pied en casse de phrase, sans capitales espacées (13 → 14 px). DESIGN.md (« Repos ») mis à jour.
- Faux contenu : aucun trouvé (le formulaire `mailto:` dit déjà que rien n'est envoyé).

## Gardé
- `low-contrast` :hover (#e0a030 sur #e0a030, 5 signalements, 3 distincts) : faux positif, remplissage `::before` des CTA.
- Signatures : fil et voyageur, mot arabe, « Votre *table.* », 17 € en affiche, index 1 à 5 (ordre réel des étapes).
- Voix du client : baseline, « mon chemin », « sans les remplacer ».

## Faits
- « né de cette gratitude » n'avait plus d'antécédent : « né de la gratitude envers le pays d'accueil »
  (source : `data/restaurants/tariki/site-actuel/`, « nous a accueillis… Bayti est né de cette gratitude »).

## À vérifier
- Champ `idleMotion` du jury : le mouvement de repos s'arrête désormais après environ 4 s.
