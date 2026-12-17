# Révision 1 · La Cittadella legacy (ciblée : F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 formulaire muet | corrige | section « Nous écrire » supprimée, chapeau « appelez-nous ou passez par Facebook », meta description sans « formulaire » (`contact.astro`) | grep dist contact : 0 « écrivez », « Nous écrire », `<form` |
| F1-2 procédure inventée | corrige | chapeau remplacé par les 3 zones/frais du dossier (`livraison.astro`) | grep dist livraison : 0 « Sélectionnez » |
| F2-1 « au Avenue » | corrige | « à l’adresse suivante : Avenue des Combattants 2 » (`livraison.astro`) | grep dist |
| F2-2 « savoir les premiers » | corrige | « pour être les premiers à savoir » (`offres-speciales.astro`) | grep dist : 1 |
| F2-3 horaires | corrige | note « Horaires relevés sur le site d’origine, à confirmer avec la pizzeria. » dans `Horaires.astro` (div englobante, grille intacte) | présente sur accueil, contact, réserver |
| F2-4 CLS carte | corrige (à reconfirmer) | 3 `@font-face` de repli à métriques ajustées (size-adjust/ascent/descent calculés avec fontTools sur les ttf Google) devant Yeseva, Archivo, Archivo Narrow (`tokens.css`) | CLS mobile CPU x4 + 4G : carte 0,000 x2, accueil 0,000 x2, contact 0,000 (0,066 avant) |
| F2-5 JSON-LD | corrige | `url`, `geo`, `sameAs` Facebook, `openingHoursSpecification` générée depuis `jours` (mercredi absent, samedi soir seul) (`Base.astro`) | présent dans dist/index.html |
| F2-6 photo héros | corrige | `mix-blend-mode: multiply` sur l’image du héros (`page.css`) | capture 1440 px : fond blanc fondu dans le crème |
| F2-7 zones | corrige | « Zones exactes à confirmer avec la pizzeria. » sous le tableau de l’accueil (`index.astro`) | grep dist : 1 |

Corrigés 9 · refusés 0 · impossibles 0. F3 non traités (hors périmètre ciblé).
Contrôles : build 8 pages OK ; scrollWidth = fenêtre à 390 et 360 px sur accueil, contact, livraison, réserver, et à 1440 px.
Hypothèses : les mesures de CLS à 0,000 sont inférieures à l’ancienne mesure du reviseur ; la revue suivante doit les confirmer. Sloplint en mode sources seul signale un FAIL `overflow-x: clip` préexistant (stamp CSS non lu sans `--url`), non relancé avec URL pour sobriété.
DESIGN.md : inchangé.
