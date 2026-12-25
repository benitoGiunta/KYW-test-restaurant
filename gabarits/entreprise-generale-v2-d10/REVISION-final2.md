# Révision finale 2 : d10 « L'enveloppe » (jury final 2, A_REVISER, note stricte 6,45)

Ordre suivi : F0, F1, puis F2 dans l'ordre du critique, F3 à une ligne. Plafond de réponses atteint : les corrections
lourdes de composition (créativité, fiches) sont listées « non faites » avec la raison, pour la passe suivante.
Mesures : `/tmp/…/entreprise-generale-v2-d10-final2/m4.mjs` (Playwright, 1440/1024/390, normal et réduit), grep sur `dist/`.

| # | Niveau | Correction | État | Preuve / raison |
|---|---|---|---|---|
| 1 | F0 | Horaires : « samedi et dimanche fermé », statut « Fermé, ouvre lundi » | fait | `Horaires.astro` : lignes « fermé » déduites filtrées, statut désactivé par défaut. `grep -ri 'fermé\|ouvre lundi' dist/…d10` : 0 (avant 25 + 3). |
| 2 | F1 | /services/toiture-facade/ : dessin 1344 / photo 1300 | fait | Relevé passé en tête en 5/7, bloc borné à 1300 px : svg = fantôme = photo `646,136,746,397` à 1440, `463,124,533,283` à 1024, `17,328,357,190` à 390. |
| 3 | F1 | renovation-03 à 653 px (max 600) | fait | C'était la vignette « Sur nos chantiers » : `Photo.astro` expose `--lmax` (largeur servie), `.vignette__photo img` et `.onglets__panneau img` plafonnées. Mesure (largeur rendue > plus grande largeur du srcset) : 0 image sur intérieur et rénovation aux 3 largeurs (avant : renovation-03 653>600, transformation-03 653>500). |
| 10 | F1 | Trait d'union espacé dans les titres serif | fait | Pas d'U+2011 dans le HTML : c'est le « - » d'Instrument Serif (0,43 em, approches larges). `@font-face` « Instrument Serif » supplémentaire, `unicode-range: U+2D, U+2010-2011`, servi par Libre Franklin (Base.astro). |
| 11 | F1 | Photo grisée brouillée sous le trait (0-25 %, toiture, 390) | fait en partie | Fantôme retiré sous 640 px, ramené de 0,3 à 0,16 (gris 0,4) en bureau ; photo éclaircie (brightness 1,12) ; trait 2 / 2,6 px et voisin + reprise masqués sous 640 px. La frontière nette reste la couture lichen. |
| 12 | F1 | Relevé annoté sur chaque chantier et sur les cartes | non fait | Demande un tracé SVG par photo de tête (`outils/trace.py`), hors du plafond de cette passe. Les étiquettes reliées (sujet d'actifs.json) restent la variante fiche du cahier. À faire en priorité à la passe suivante. |
| 13 | F1 | Blocs répétés sur les fiches → commune, année, existant, matériaux, surface, durée | non fait (données null) | Aucune de ces données n'existe au dossier (charte : rien d'inventé) ; retirer les blocs ferait tomber les fiches sous 100 mots (FAIL page-pauvre). Données déjà listées dans `client/a-demander-au-client.md` (point 1). |
| 14 / 6 | F1 / F2 | CTA « projet de toiture ou d'isolation » sur les pages générales | fait | `Appel.astro` : défaut « Décrire mon projet ». Le libellé long ne reste que sur l'accueil (h1 « Toiture, isolation et façade »), /services/toiture-facade/ et les fiches d'enveloppe (grange, annexe bois) ; plus aucun sur index, entreprise, zone, /services/. |
| 15 | F1 | Le devis demande des photos sans champ fichier | fait | `<input type="file" form="formulaire" multiple accept="image/*,.pdf">` hors du Formulaire du socle, rangé avant le bouton d'envoi par script ; phrase « envoyez-les à » retirée. Mesure : `input.form.id = formulaire`, frère suivant = BUTTON. |
| 4 | F2 | Toiture : dessin coupé par le pli sans photo | fait | Relevé en tête (y 136, h 397 à 1440 ; y 124, h 283 à 1024) : entier dans le premier écran, deux rangs du bas en photo. |
| 23 | F2 | Toiture réduit : photo plus étroite que le calque | fait | Même boîte en réduit (mesures ci-dessus). |
| 20 | F2 | 80 vh épinglés pour peu de changement | fait | Course ramenée à 50 vh (CSS `::after` et `trait.ts`), mêmes paliers. |
| 21 | F2 | Accueil sans Eric Depasse ; entreprise sans visage | fait en partie | Accueil : bloc final « Eric Depasse… présent chaque jour sur le chantier » (FAQ du client) + lien Entreprise. « 25 ans » reste sur la page Entreprise seule (consigne du cahier). Aucun portrait au dossier (déjà demandé). |
| 22 | F2 | « Fermé, ouvre lundi » le jeudi soir | fait | Statut supprimé (voir 1). |
| 25 | F3 | Horaires et téléphone répétés au-dessus du pied | fait | Remplacés par la preuve humaine ; le pied garde le bloc unique. |
| 26 | F3 | « Postes compris / Chantiers en photo » | fait | Relevé retiré des pages services. |
| 28 | F3 | Chapeau Entreprise en serif étroite | fait | Classe `serif` retirée. |
| 29 | F3 | 404 : dessin coupé par le pli | fait | `max-width: min(40rem, (100svh − 24rem) × 1,88)`. |
| 5 | F2 | /realisations/ en onglets à italique actif | non fait | Plafond ; à reprendre avec le composant `Onglets` (9 titres, photo active). |
| 16, 17, 18, 19, 24 | F2 | Paire Avant / En cours, fiches à demi-colonne, fond perdu et contraste, en-tête à 390, carte de zone | non faits | Plafond de réponses. Carte de zone : aucune commune au dossier (déjà demandé). |
| 7, 27 | F3 | Grange répétée sur rénovation ; compteurs de l'index | non faits | Plafond. |
| 8, 9 | F3 | Pignon coupé ; fiches sous 250 mots | non faisables | Données absentes (photo entière, commune, année, durée), déjà au fichier client. |

## Contrôle
Voir `qa/controle-revision.json` (résultat recopié dans ETAT.md).
