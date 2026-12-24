# Anti-slop : gilson-avocat · portfolio (avocat v2, 24/12/2026)

## Mesures (Impeccable 4.13.20, `--no-config`, `dist/gilson-avocat/portfolio/`)
| | total | slop | distincts |
|---|---|---|---|
| avant | 0 | 0 | 0 |
| après | 0 | 0 | 0 |

## Changements (passe manuelle)
- UI : surtitres (eyebrows) retirés au-dessus des titres des pages Avocats (nom du cabinet, déjà dans l'en-tête) et
  Rendez-vous (« Consultations sur rendez-vous », toujours dit au pied de chaque page).
- Texte, accueil « Accueil personnalisé et disponibilité » : première phrase retirée (« Votre dossier n'est pas un
  numéro traité par un collaborateur... ») : tournure « pas X mais Y » et comparaison implicite (déontologie § 2.5).
  La phrase restante est celle du cabinet, mot pour mot.
- Texte, Mentions « Vie privée » : chute à deux-points reformulée (même fait).
- Faux contenu : rien à retirer. Faits : aucun modifié.

## Contrôles
- Boucles (`gsap.ticker`, `repeat: -1`, `wrap`, `setInterval`) : ticker de Lenis seulement (aucun mouvement au repos) ;
  le ticker du loader ne tourne pas (pas de `#loader` dans la page) et s'arrête de lui-même. Aucune animation CSS sans fin.
- Flèches, capitales espacées, ombres, halos : aucun.
- Contrôle métier : liens avocats.be en 200, 0 police tierce. Deux lignes « §9 » jugées fausses alertes (diplôme
  « études spécialisées » ; « revenu garanti aux personnes âgées », terme légal).
- Captures 1440 et 390 (accueil, Rendez-vous, Avocats) : DA inchangée, 0 débordement, 0 erreur JS.

## Gardés
- Numéros 01 à 07 et marques géantes (RDV, Me, §, €) : signature du gabarit d13.
- Valeurs, présentation et biographies : texte du cabinet (R-37). Points médians entre noms : séparateur de liste.
