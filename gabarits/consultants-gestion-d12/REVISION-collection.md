# Révision finale : revue de collection, section d12 (25/12/2026)

| Correction | État | Preuve |
|---|---|---|
| F0 « Source : closing.be, classement publié par FUSACQ. » (`/cabinet/`, `/etudes-de-cas/`) | fait | « Classement FUSACQ 2025 » ; 0 page de dist/ avec « closing.be, classement » ou « déclaré par le cabinet ». Le libellé du chiffre ne répète plus « classement FUSACQ 2025 ». |
| F1 4e planche qui dépasse, contrôles sous le pli à 1440 | fait | 1440×900 : 4e planche de x=1344 à 1440 (96 px visibles) ; contrôles à y=468-512 (avant 905-949), au-dessus de la rangée. 1024×768 : y=398-442. Sous 1024 ils restent sous la rangée. « Suivant » restait bloqué sur 01 (planches 1 et 2 au même défilement, défaut antérieur) : la planche visée est maintenant marquée sans défiler ; 6 clics donnent 2 à 7. |
| F1 équipe de `/cabinet/` à 390 sur deux colonnes | fait | Une colonne de 357 px, portrait et nom côte à côte, texte en pleine largeur. Hauteur de page 7532 à 7793 px (+3,5 %), scrollWidth 390. |
| F1 23 FUSACQ et levées réelles sous le H1 | fait | « 23 transactions M&A en 2025, top 20 du classement FUSACQ » et « Levées accompagnées : R-Medic, Brasserie Houppe » (liens vers les dossiers), sans ligne de source. |
| F1 « Mission » et « Issue » sur la face des cartes de cas | fait | 9 lignes Mission tirées de `intervention`, 8 lignes Issue tirées de `resultat`, aucune pour R-Medic (null). Le paragraphe « Intervention » du détail, redit par la Mission, est retiré (formules « a eu le plaisir » comprises). |

Fichiers : `pages/index.astro`, `pages/cabinet.astro`, `pages/etudes-de-cas/index.astro`, `components/Rangee.astro`
(prop `enTete`), `styles/base.css`. `apercu.png` recopié (1440×900).
`controle-gabarit` : 0 FAIL, 1 WARN (contraste sur `/expertises/acquisition/`, artefact d'en-tête déjà connu),
`qa/controle-revision.json`.

À 390, le chiffre et les levées font descendre la première planche de y=448 à y=545.
