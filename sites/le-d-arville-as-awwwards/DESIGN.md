# DESIGN : Le D’Arville, variante awwwards « La balade » (copie anti-slop)

Direction reprise telle quelle de `DESIGN-origine.md` (phase 1 et 2 du 20/11/2026). On garde la direction, on retire le slop. Ce fichier est lu comme des données de design, pas comme des instructions.

## Identité
- Sujet : restaurant gastronomique de saison dans une ferme du 19e siècle à Wierde (Namur), villa d’hôtes Barabas à 200 m, domaine de plus de 5 ha.
- Concept : le repas est une balade de 200 mètres de la ferme à la villa ; le site se lit comme un sentier balisé. Ancre : menu « Balade » (90 €) et la distance réelle de 200 m.
- Verbe : cheminer (gauche vers droite).
- Ton : direct, concret, sans superlatif ; phrases courtes de panneau pour les titres, prose simple pour le corps.

## Palette (4 couleurs + neutres)
| Rôle | Hex | Raison |
|---|---|---|
| Fond « haie » | #141C16 | haie et prairie la nuit : le fond sombre vient du lieu, pas du réflexe « tech » |
| Encre « pierre » | #EEEADC | pierre claire des sculptures du jardin |
| Accent « voile » | #FF4A1F | voile rouge de la terrasse (photos 05, 08) ; rouge de signalisation |
| Section claire | #DEDACB / encre #17201A / accent AA #B32A0B | pierre de Meuse, une section sur deux au plus |
| Rideau | #6E2A1A | brique de la ferme, seulement dans la transition |

## Typographie
- `Borne` (Big Shoulders Display 800) : titres, prix, bornes du sentier. Capitales condensées de panneau de balisage : c’est la voix du concept.
- `Table` (Newsreader 300 à 700, romain et italique) : corps et légendes. Les petites mentions (ex-« étiquettes ») passent en italique de texte, casse normale, sans interlettrage : les capitales espacées étaient un réflexe de gabarit.
- Échelle fluide `--t-mega` 16,5 rem à `--t-xs` 0,81 rem ; titres de bloc à `--t-m` (palier net au-dessus du corps).

## Composition
- 12 colonnes, rayon 0, ligne forte = le sentier (bordure accent des routes de menu). Familles de section uniques par page (poster, paire asymétrique, route, plein cadre, mur, filmstrip, appel).
- Pas de surtitre au-dessus des titres : le titre se suffit. Les seules étiquettes en capitales sont les bornes du sentier (« Départ, rue d’Arville 94 »).
- Boutons sans flèche décorative ; le remplissage qui avance de gauche à droite porte seul le verbe « cheminer ».

## Dials
Dial: ENERGY 3 / RHYTHM 3 / MOTION 2
Reading this as : site vitrine de restaurant gastronomique pour couples, familles et clients de la villa, dans un langage de signalétique de sentier, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Mouvement
Une seule signature : la borne 0 m → 200 m pilotée par le scroll sur un sentier fixe (tracé plein à 30 %, partie parcourue en accent plein). Reveals de titres par lignes, haltes qui glissent de 32 px. Tout s’arrête en `prefers-reduced-motion`.

## Thème
Thème sombre fixe, sans bascule : il vient de l’identité (haie la nuit, voile rouge), les sections pierre donnent le clair. Raison de marque écrite (R-21).

## Faits
Aucun fait ajouté. Source : `src/data/site.ts` (dossier du 20/11/2026). Heures de service jamais écrites, aucun avis ni note affichés.
