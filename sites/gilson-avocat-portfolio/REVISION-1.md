# Révision 1 (réponse à REVUE-1)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | Guillaume Van de Laer retiré de l'affiche 03 (portrait : Olivier) ; page matière : « droit des contrats et du bail » à côté de son nom ; fiche : « Droit des contrats » et « Droit du bail » (`site.ts`, `matieres/[id].astro`, `avocats.astro`) | grep `dist/` : page Contrats et fiche conformes |
| F1-1 | corrigé | sous 601 px de haut : affiches en flux, sommaire statique, défilement et ancres natifs ; au bureau, voie réservée à la pastille (`signature.css`, `panneau.ts`) | 844x390 : vue `static`, aucun lien d'affiche couvert, téléphone non couvert, sommaire 04 mène à l'affiche 04 ; 640x400, 720x450, 320x568 sans chevauchement |
| F1-2 | corrigé | téléphone sous 681 px de haut : chiffre et portrait de la 1re affiche effacés (`signature.css`) | captures 320x640 et 360x640 (360x640 avait le même défaut) ; 390x667 idem ; 360x700 visuel à y=95, sous l'en-tête (68) |
| F2-1 | corrigé | « Droit de la fonction publique » sur la fiche de France Lambinet, sans page | grep `dist/avocats/` |
| F2-2 | corrigé | « commission chargée d'étudier la faisabilité d'une codification… » | grep `dist/avocats/` |
| F2-3 | corrigé | `html { scroll-padding-bottom }` au téléphone (`base.css`) | 45 Tab à 390x844 sur `/avocats/` et `/rendez-vous/` : aucun élément focalisé sous la barre |
| F2-4 | corrigé | libellés « Voir le droit social », « Voir les contrats et le commerce », etc. | grep `dist/index.html`, 0 « Lire : » |
| F3-2 | corrigé | `.btn` à 17 px | CSS |
| F3-6 | corrigé en partie | « prépension » retirée ; `a_verifier` : terme de la page ancienne du cabinet ; les listes de publications pointent vers le site actuel | |
| F3-1, 3, 4, 5 | non traités | hors périmètre (F0 à F2) | |

`og.jpg` régénérée (libellé du premier écran). Contrôle métier : 0 ALERTE (les deux lignes §9 sont des faux positifs).

À signaler hors de ce site : `data/avocats/gilson-avocat/donnees.json` rattache encore Guillaume Van de Laer à « droit des contrats et droit commercial » (`matieres[2].avocats`) ; les autres variantes le lisent. Non modifié ici (dossier hors périmètre de la révision).

`DESIGN.md` : la vue collante ne vaut qu'au-dessus de 600 px de haut.
