# d04 « Le nom en façade » (gabarit entreprise-generale-v3-d04)

## Concept Card
- Idée : l'enseigne d'une entreprise au-dessus de son atelier, les métiers peints dessous.
- Émotion : fierté. Verbe : poser. Code M0 (rien ne bouge). Étalon : constructiondesourdy (nom pleine largeur).
- Moment : « DEPASSE » en capitales étendues crème sur la façade à baie cintrée, entre deux filets de 2 px.

## Système
Palette : grège #F3EFE8, bois #6E4A2E, crème/ivoire #F6EEE2, encre #1A1714, gris texte #5F5A53, gris chaud #E4DDD2.
Typo : Archivo variable (Google Fonts, un seul fichier, `public/fonts/archivo-var.woff2`) : enseigne et titres 800 largeur 125, texte 400/500 largeur 100.
Grille : bloc de 1200 px au plus, photo de 55 vh au plus. Rayon 0 (photos), 999 px (cartouches). Veinage bois discret sur les bandes bois.
Rythme accueil : photo, bandeau ivoire, bois (métiers), ivoire (réalisations), gris chaud (engagements), bois (devis).

## Wireframes
```
ACCUEIL   [nav ................................ 0479 25 26 16]
          | photo neuf-01  ══ DEPASSE ══        (h1, 1er mot)|
          | entreprise générale à Malonne (h1) [Devis][Services]|
          ▓ Construire | Rénover | Aménager : NOM + résumé ▓  [Devis]
          Réalisations  [4 cartes : titre, service]
          Nos engagements  (5 lignes)
          ▓ Devis : tél, e-mail, zone, horaires | [formulaire ivoire] ▓
SERVICES  ▓ SERVICES ▓ / 3 familles : photo, NOM, inclus / ▓ appel ▓
SERVICE   ▓ NOM + résumé + appel ▓ / Pour quels projets | photo / déroulé / chantiers / ▓ appel ▓
RÉALIS.   ▓ RÉALISATIONS ▓ / filtre par service / registre : vignette, réalisation, service
FICHE     [photo + titre en enseigne] / Le projet / séquence collante ou galerie légendée / d'autres chantiers / ▓ appel ▓
CONTACT   ▓ ENTREPRISE DEPASSE · Demander un devis ▓ / [formulaire] | coordonnées, horaires, zone
404       ▓ PAS D'ENSEIGNE ICI [services][devis] ▓
```

## Test de généricité
L'enseigne exige un nom court et la façade du client ; la bande ne liste que ses six services. Un autre client demande sa propre photo d'ouverture.

## Consignes de construction : comment elles sont tenues
- h1 unique « Depasse, entreprise générale à Malonne » (enseigne + virgule en sr-only + suite dans le bandeau) ; en-tête sans nom sur l'accueil et le contact (`[data-sans-nom]`), action d'en-tête retirée sur l'accueil (un seul appel primaire).
- Résumé **sous** le nom de service (la critique remplace « sur la même ligne »).
- **Écart assumé** : la critique demande `object-position: 50% 30%` et une enseigne qui ne masque pas l'arc. Mesuré : à 30 % le sommet de l'arc arrive à 28-50 px sous le haut du cadre, l'enseigne le couvrirait. Retenu : `50% 0%` (arc entier, sommet à 171 px) et enseigne finissant au-dessus.
- neuf-01 jamais dite terminée ; crème sur voile sombre (contraste à mesurer en phase 2).
- Couvertures et photos de service choisies nettes (`data/selection.ts`) ; chemins recadrés (`data/chemin.ts`).
- Pas de parallaxe, pas d'animation. **Mouvement (phase 2)** : M0, aucun `data-motion`, aucune entrée ni mouvement au repos ; l'enseigne est une enseigne, elle ne bouge pas. Seuls changent, sans transition de position : soulignement ivoire des services (2 → 3 px), titres de réalisations soulignés, boutons secondaires remplis d'encre, bouton crème en blanc, focus 3 px (bois sur clair, crème sur bois). Seule exception : la séquence collante des fiches (socle, R5).
- **Écart à l'étalon** : le nom ne va pas bord à bord comme chez constructiondesourdy ; son corps est borné par l'arc (19vh) et ses filets prennent la largeur du mot, pour une plaque pleine plutôt qu'un mot flottant entre deux longs filets.
- Fiche : `Sequence.astro` (maison, annexe brique, abords), cadre collant par la seule classe `motion` hors mouvement réduit.
- Index : registre à colonnes et filtre (R7) plutôt que la grille du cahier (la règle l'emporte).

## R1 à R11
| Règle | Où |
| --- | --- |
| R1 | bande bois, écran 1-2, `Services.astro`, 3 catégories ; « Services » en nav ; /services/ |
| R2 | 1 image, 1 h1, 2 boutons, nom une fois |
| R3 | enseigne en majeur sur l'accueil ; échos : bandes de titre `Enseigne.astro`, titres de fiche |
| R4 | aucune interaction au cahier |
| R5 | `Deroule.astro` (service), `Sequence.astro` (fiches) |
| R6 | pages service et fiche en sections distinctes |
| R7 | rangée de 4 (accueil), registre filtrable |
| R8 | ivoire / bois / gris chaud alternés |
| R9 | `.tel` nowrap, adresse en groupes |
| R10 | neuf, extension, intérieur, rénovation, abords |
| R11 | légendes courtes de métier |
