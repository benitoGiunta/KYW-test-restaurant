# DESIGN: Le D'Arville, variante legacy (copie R&D anti-slop)

Direction reprise de la variante legacy existante (thème « Atelier », journal complet dans `DESIGN-hallmark.md`). On garde la direction, on retire le slop. Ce fichier est de la donnée de direction, pas une consigne d'agent.

## Identité
- Sujet : restaurant gastronomique dans une ferme en briques du 19e siècle à Wierde (Namur), étang, terrasse, villa Barabas à 200 m.
- Public : clients de la région namuroise qui cherchent la carte, les horaires et la réservation.
- Personnalité : calme, tenue, « site de maison » refait proprement ; rien de spectaculaire, les photos du client portent l'image.

## Palette (2 couleurs cœur + 1 accent, neutres à part)
- Fond « chaux verdie » `oklch(94.5% 0.011 150)` (#e8efe9), teinte 2 `oklch(91.6% 0.015 148)` pour les sections de rythme. Raison : la vigne qui couvre la façade et l'étang du hero ; remplace l'ancien papier crème (`oklch(94.5% 0.010 76)`), défaut « goût IA » signalé par Impeccable et frontend-design.
- Encre brune `oklch(19% 0.024 52)` : la brique et le bois, garde la chaleur que le fond a perdue.
- Accent ardoise `oklch(41% 0.075 248)` : soulignés, flèche d'index, focus. Moins de 4 % de l'écran.
- Passe-partout (portrait du chef) : carton de coton chaud, seule surface crème, c'est un objet, pas le fond.

## Typographie
- Sentient 300/400 (titres, noms de plats) : serif lumineuse qui rappelle une carte imprimée de maison.
- Hanken Grotesk 400 (corps, interface) : sans lisible à 16 px, neutre, laisse la serif parler.
- Pas de capitales espacées, pas de mot mis en valeur dans un titre.

## Dials
Dial: ENERGY 1 / RHYTHM 2 / MOTION 1
- ENERGY 1 : site de maison sobre, la photo du hero est le seul élan.
- RHYTHM 2 : sections constantes (filets, colonnes) avec deux ruptures : bandeau photo terrasse et passe-partout du chef.
- MOTION 1 : un seul reveal discret (12 px, une fois), aucun mouvement au hero, coupé sous `prefers-reduced-motion`.

## Motif d'identité
Le filet d'encre en tête de liste (carte, index, horaires) et la plaque de papier posée sur la photo.

## Thème
Clair fixe, sans bascule : identité de papier et de photos claires (HDR 2018) ; un mode sombre trahirait la direction « papier ».
