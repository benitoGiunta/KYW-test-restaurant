# ANTISLOP · davreux-avocats · legacy (avocat-v2)

## Mesure Impeccable 4.13.20 (`--no-config`, dist/davreux-avocats/legacy/)
- Avant : 5 signalements, 0 slop, 5 quality, 2 distincts (`tight-leading` 1,20 et 1,15).
- Après : 0.

## Texte (8 passages réécrits, aucun fait ajouté)
- `contenu.json` (textes du cabinet) : Sport (« Que vous soyez… à chaque étape de votre parcours »), Médiation (« incontournable », « de plus en plus », solutions « rapides et durables »), Data (« omniprésents », « transcendent votre activité »), Propriété intellectuelle (formule creuse), Social (« très diversifiés »).
- `vision.astro` : « offre sur mesure » retirée ; « étroits et personnalisés » devient « étroits » ; « relations privilégiées » devient « travaille aussi avec » ; « tous les domaines juridiques importants » devient « les principaux domaines du droit ».
- Coquilles des listes : « Suivi », « Gouvernance et fonctionnement », « Gestion », « Élections » ; tirets remplacés par des virgules.

## UI
- Interligne porté à 1,3 : noms de matières, noms d'avocats, énoncés (`page.css`). Palette, polices, mise en page et concept inchangés.
- Aucun eyebrow, capitale espacée, flèche, dégradé décoratif visible ni boucle (grep ticker, repeat -1, wrap, setInterval : rien).

## Contrôles
- Build : 12 pages. Contrôle métier : une seule ligne §9, faux positif (« Expertise immobilière », situation publiée par le cabinet).
- Captures accueil, Le cabinet, Matières à 1440 et 390 : site reconnaissable, débordement horizontal 0.

## Gardés
- « THALES veut pratiquer des tarifs raisonnables et transparents » : intention publiée par le cabinet, sans montant ni comparaison.
- « Partner » sur les fiches : titre employé par le cabinet.
- `[data-slot]` en dégradé dans `base.css` : repli d'image, non utilisé à l'écran.
- `og.jpg` inchangé : aucun texte du premier écran modifié.
