# Révision 1 · raw-skills · Le Myconos

Périmètre : findings F0, F1, F2 de REVUE-1.md. F3 non traités (hors périmètre). Vérification ciblée (Playwright 1440 / 390 / 320, grep de `dist/`), sans QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | genre donné plat par plat pour les mézès froids, filtre appliqué aux lignes, note sous « Sans viande », compteurs masqués sous filtre (`src/data.js`, `carte.astro`, `global.css`) | « Sans viande » : 8 plats (La Mixte, Mousse d'aubergine, Tzatziki, Tyrokafteri, deux Feta, Bourekias, Plat végétarien) ; Dolmas seuls de cette famille sous « De la terre » |
| F1-1 | corrigé | « par personne, dès 2 couverts » sur l'accueil et les trois tables ; surtitre « Rôti au cognac » (`data.js`, `index.astro`, `carte.astro`) | capture 1440 et 390 |
| F1-2 | corrigé | « En 2016, le journal L'Avenir présentait ses enfants... » ; chapeau et description alignés (`maison.astro`) | grep : « Aujourd'hui » absent de `maison/` |
| F2-1 | corrigé | `--nappe: #fffefb`, filet et ombre (`global.css`, `DESIGN.md`) | capture maison, groupes 1440 et 390 |
| F2-2 | corrigé | liste des 14 allergènes du site actuel en bas de carte, aucun attribué à un plat (`carte.astro`) | capture ; grep « allerg » sur `carte/` |
| F2-3 | corrigé | encart masqué par défaut, dates filtrées à la visite (heure de Bruxelles), avec l'année (`infos.astro`, `data.js`) | horloge simulée : 24/12 liste, 01/01 « le 1er janvier 2027 », 02/01 masqué |
| F2-4 | corrigé | le volet ciblé s'ouvre au clic d'index, au chargement et au `hashchange` (`carte.astro`) | clic « Rôtis » et `/carte/#vins-grecs` : ouverts |
| F2-5 | corrigé | eyebrow chiffré supprimé, « Lire toute la carte », « N plats » / « N boissons » | grep « lignes » : 0 |
| F2-6 | corrigé | « et en fait Le Myconos » supprimé (`maison.astro`) | grep : 0 |
| F2-7 | corrigé | surtitres des fiches supprimés, « Deux formules », comparaison coupée (`maison.astro`, `groupes.astro`) | grep : 0 ; capture |

Rebuild : `scripts/q.sh revision-build pnpm build:site sites/le-myconos-raw-skills` (6 pages, sortie 0). Aucun débordement horizontal à 1440, 390, 320 px sur les 5 pages ; 0 erreur console.

Hypothèses : La Paysanne (« avec feta », composition non donnée) n'est classée ni « Sans viande » ni « De la terre » ; à confirmer avec le client. La Mousse d'aubergine est classée sans viande sur la foi de son nom.
