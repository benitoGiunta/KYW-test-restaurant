# Anti-slop, Bouvier awwwards (25/12/2026, agent anti-slop avocat v3)

## Mesures (Impeccable 4.13.20, `dist/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 2 | 0 | 2 | 2 |
| Après | 0 | 0 | 0 | 0 |

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| `src/pages/index.astro` | Trois adresses, une même maison | Les trois adresses du cabinet |
| `src/pages/404.astro` | Le cabinet, lui, est au 40, avenue Reine Elisabeth. | Le cabinet est au 40, avenue Reine Elisabeth. |

## UI et qualité
- `.appel p.titre-l` : interligne 1,02 porté à 1,3 (phrase sur plusieurs lignes, Honoraires et Matières).
- `.avant` : `padding-top` sous le filet (texte collé au trait, Rendez-vous).
- Boucles : aucune. `gsap.ticker` sert à Lenis (défilement) et au chargeur non utilisé ; le reflet du « 40 » passe une fois (1,8 s).

## Fichiers de src touchés
`src/pages/index.astro`, `src/pages/404.astro`, `src/styles/site.css`.

## Gardé
- Capitales des plaques, du nom « Bouvier » et du rideau ; plaque « 40 » : signature (DESIGN.md).
- « Une pratique transmise sur trois générations. Le cabinet allie l'expérience des aînés… » : mots du cabinet.

## Contrôles
- Contrôle métier avant et après : sorties identiques, 0 ALERTE.
- Captures 1440 et 390 (accueil, honoraires, rendez-vous, 404), mouvement réduit : aucun débordement, site reconnaissable.
- Aucun fait ajouté ni retiré. Non commité (publication).
