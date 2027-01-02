# Révision raw-skills · Le 54 · passe 1

9 corrigés, 1 refusé (F2-7), 0 impossible. F3 non traités (hors périmètre).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | plan dessiné remplacé par un losange « 54 · Rue de Longeau · Dave », sans rue ni fleuve ; lien « Ouvrir le plan » gardé (`infos/index.astro`, DESIGN.md) | capture infos 1440 et 390 |
| F1-2 | corrigé | « Fermé le mardi et le mercredi toute la journée, et le samedi midi » (`data.ts`) | capture du pied |
| F1-3 | corrigé | « Quelques assiettes du 54 » (`carte/index.astro`) | grep dist, capture |
| F1-4 | corrigé | « Suivre Le 54 » et les deux liens, phrase supprimée (`infos/index.astro`) | grep dist, capture |
| F2-1 | corrigé | « Dites-le » en `nowrap` (`.insecable`) | capture 1440 et 390 |
| F2-2 | corrigé dans la limite des sources | `Losange.astro` multiplie `sizes` par le ratio paysage ; `sizes` recalés ; salle de l'accueil en `calc(62vh * 1.575)` | mesure fichier/boîte : restent salle accueil ×1,20 à 1440 DPR 2 (source 2400 px) et salle infos ×1,12 (source 1280 px) ; 0 écart à DPR 1 et à 390 DPR 3 |
| F2-3 | corrigé | la section suivante passe sous la pointe (`global.css`) ; pointe retirée entre « bols » et « Gault&Millau » (`maison/index.astro`) | captures |
| F2-4 | corrigé | mot-symbole « Le 54 · Dave » à côté du logo ; en mobile, seule la première rangée (64 px) reste collée ; `aria-label` du logo remplacé par le texte (`Entete.astro`, `global.css`) | 390 et 360 : hauteur 108 au chargement, 64 collé, scrollWidth égal à la fenêtre |
| F2-5 | corrigé | au bureau, liste verticale en vis-à-vis d'une photo de 420 px au plus (`global.css`) | capture 1440 |
| F2-6 | corrigé | numéros retirés, listes `ul` (accueil, carte) ; DESIGN.md mis à jour | captures |
| F2-7 | refusé | Rien. `agents/variante-raw-skills/regles.md` R14 (« ne jamais affirmer ce qui n'est pas sûr ») et DESIGN.md R14 excluent les heures de fin de service ; `donnees.json` marque les plages 12-14 et 18:30-21 « à confirmer », et le lundi est contradictoire. Les dernières commandes restent affichées. À demander au client. | `donnees.json`, `horaires._notes` |
| F2-8 | corrigé | « Le parcours du chef », « Produits et saison », « Un avis de client » | captures |
