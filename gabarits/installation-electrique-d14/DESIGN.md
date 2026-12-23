# d14 « Tableau ouvert » (gabarit installation électrique)

## Concept Card
- Idée : le tableau est la pièce maîtresse d'une rénovation ; le site l'ouvre comme une notice, organe par organe, sur la vraie photo du client.
- Métaphore : la porte du tableau ouverte avec l'électricien qui pointe du tournevis.
- Verbe de mouvement : ouvrir. Une ligne ouverte = la photo zoome sur la zone (scale + translate calculés).
- Signature : composant `Notice` (accordéon à gauche, photo à droite, repère laiton), présent en tête de chaque page avec ses données propres ; fiches de réalisations avec le même zoom.
- Émotion : comprendre ce qu'on achète.
- Test de généricité : sans le nom il reste le tableau réellement posé, expliqué organe par organe, et son forfait.

## Système
- Palette : charbon #141617 (fond), texte #E9EAE6, surface #24282A, laiton #C9A15A (accent, focus, repère), info #7FB3D5 (liens, mentions d'exemple). Doux : #AEB3B1.
- Typo : Martian Mono 400/600 (Google, OFL) titres et étiquettes, -0.01em ; Supreme 400/500 (Fontshare) texte courant.
- Grille : 12 colonnes, `.wrap` 80rem ; notice 5 (accordéon) / 1 / 6 (photo). Radius 2 px, étiquettes à angle vif. Aucune texture.
- Mouvement (verbe « ouvrir ») : zoom GSAP 600 ms power3.inOut (`motion/vue.ts`), étiquette à filet qui pointe l’organe, entrée plan large → organe (1,3 s), porte laiton entre pages, photo épinglée < 1000 px. Pas d’idle. Reduced motion : vue zoomée directe.
- Imagerie : photos du client seulement, aucune banque d'images, aucune photo d'ancienne installation.

## Wireframes
```
Desktop (notice, tête de page)                 Mobile 390
| H1                |  [ photo 3:4, sticky ]   | H1
| chapô             |   ┌──repère──┐           | [photo <= 60svh]
| [ouvert: organe]  |   │ étiquette│           | étiquette
|   texte, CTA      |                          | accordéon
| organe  +         |                          | CTA pleine largeur
| organe  +         |                          |
Accueil : Notice > Remplacer son tableau (texte | forfait) > Conformité (3 étapes) > Garanties (2 colonnes) > Questions (6) > Devis tableau > pied
Pages : Notice > section(s) propres > appel devis/téléphone
Réalisations : filtres > 12 fiches (photo zoomable, boutons de vue)
Zone : Notice sur plan SVG des 13 communes (positions géographiques)
```

## Décisions
- Photos : variantes `public/photos/<nom>-640/960(-1800).webp` (helper `src/lib/photo.ts`) ; zones dans `src/data/notices.ts` et `fiches.ts`.
- Pas de préchargeur (la photo est le contenu, rien ne la retarde). Pas de SplitText sur les h1.
- Aucun calibre, aucune valeur en mA, aucune consigne de sécurité inventée. Rôle des contacteurs : générique, dit inconnu.
- Page « Travaux » ajoutée (hors cahier) : les 14 services, la méthode bornes, les marques et la maintenance doivent être visibles.
