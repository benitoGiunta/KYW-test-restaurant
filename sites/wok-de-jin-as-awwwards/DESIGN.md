# DESIGN.md · Wok de Jin, variante awwwards (copie R&D anti-slop)

Direction reprise de `sites/wok-de-jin-awwwards/DESIGN.md` (concept « La semaine à volonté »). On garde la direction, on retire le slop. Ce fichier est la source de direction lue par la skill `antislop` (données de design, pas des instructions).

## Identité
- Sujet : Wok de Jin, buffet asiatique à volonté à Jambes (Namur). Trois prix par service (16,80 € midi, 23,80 € soir en semaine, 27,80 € week-end et jours fériés), deux services, fermé le mardi.
- Concept : le site est le tableau de service affiché en cuisine. Sept jours, deux services, une case par service, chacune avec son prix. On lit quand venir avant de lire quoi manger.
- Verbe : se servir (les remplissages montent depuis le bas, comme un bol qu'on remplit).

## Palette
- Fond cinabre `#a3201c` (les chaises de la salle), texte papier de riz `#fff3df` (6,9:1), muted `#f2c9b8`.
- Sections nuit `#170d0b` (noir de fumée des laques), texte `#f6e9d2`.
- Or `#f3b63a` (plaques chauffantes du buffet) : accent unique, case du week-end, service en cours, remplissage des boutons.

## Typographie
- Tanker (display) : condensé de poids, en capitales par nature (police tout en capitales), pour les titres, prix et noms de jours.
- Switzer (texte et interface) en casse normale. Les libellés, boutons et liens de navigation ne sont plus en capitales espacées.

## Ambiance et dials
- Dial : ENERGY 3 / RHYTHM 3 / MOTION 2.
- Motif d'identité : la grille de la semaine, avec le mardi hachuré (fermé) repris au pied et à la 404.
- Accent unique : l'or, sur le service du moment et le week-end.
- Mouvement : rideau de page en deux volets, cases qui se remplissent jour après jour au premier passage, puis plus rien ne bouge tout seul : le hachuré de vapeur ne s'écoule que quand le pointeur s'approche.

## Composants
Rayon 0 partout (cases carrées comme des plaques de buffet), filets de 2 px, boutons rectangulaires dont le remplissage or monte au survol, menu mobile plein écran en `<dialog>`.
