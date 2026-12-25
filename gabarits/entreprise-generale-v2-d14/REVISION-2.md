# REVISION-2 · entreprise-generale-v2-d14 « Vous avez » (après JURY-2, 24/12/2026)

Preuves : `/tmp/claude-0/s/467410499116/scratchpad/entreprise-generale-v2-d14-r2/apres/` (accueil 1440/390 normal et réduit, en vol, après choix, liste ouverte ; fiches, entreprise, index, loupe), script `preuves.mjs` du même dossier. Contrôle : `qa/controle-revision-2.json`, **0 FAIL**, 23 WARN (page-pauvre 14, cliche-metier 8, phrases-copiees-accueil 1). 0 erreur console, scrollWidth 1440 / 390 sur l'accueil et les fiches.

## Signature retravaillée (étalon « en dessous »)
Le trou pilote désormais un **cadre de réponse** : la photo prend la moitié du héros en bureau (7fr / 5fr, cadre de 499 × 576 px à 1440, hauteur fixe) et une bande de 187 px sous la phrase en mobile. Au choix, la nouvelle réponse entre par le bas par-dessus l'ancienne (clip-path 640 ms, photo qui se pose de 1,12 à 1), l'ancienne monte de 14 % et s'assombrit, l'étiquette « Notre réponse : <service> » glisse ensuite : le même trajet que le mot de la phrase. Mouvement réduit : remplacement sec (classe `sort` ignorée hors `html.motion`). Fichiers : `index.astro` (`.cadre`), `PhraseTrou.astro` (classe `sort` 720 ms), `base.css` (bloc « Révision 2 »), `situations.ts` (`hero` par situation, distinct des photos de la réponse).

## Corrections
| # | Niv. | Fait | Preuve / pourquoi |
|---|---|---|---|
| 1 | F0 | fait | `site.ts` : la semaine calculée et le statut sont retirés ; seule la ligne publiée « Du lundi au vendredi · 8 h-19 h · Horaires de bureau. » s'affiche (pied, accueil, devis, zone). grep dist : 0 « ouvre lundi », « fermé » seulement dans « Fermer » (menu). |
| 2 | F2 | fait | L'aperçu latéral devient le cadre de la moitié du héros ; sa photo n'est jamais celle de la réponse dessous (`hero` séparé). |
| 3 | F2 | fait | Cadre aligné en haut, hauteur fixe : y = 109 px liste fermée et ouverte à 1440 (avant : +380 px). |
| 4 | F2 | fait | Fiches : galerie en rangées égales de 3 au plus (5 = 3 + 2, 4 = 2 + 2, 3, 2), format 4:3 commun ; mesure annexe-brique-foncee 1440 : 2 + 2 à 614 px. |
| 5, 11 | F2/F0 | fait | Ligne « À faire » supprimée (aucune demande du client au dossier : à demander). |
| 6 | F2 | fait | « pas encore en photo » supprimé ; source dite « Banque-Carrefour des Entreprises (registre public) », sans outil ni date. |
| 7 | F3 | non fait | Index : grille des grands formats inchangée (famille Extérieurs ajoutée, voir 22). |
| 8 | F3 | fait | E-mail : corps propre (5,2vw, 4,75rem max), une ligne, interlettrage −0,01 em (FAIL interlettrage à 390 corrigé). Phrase à quatre lignes à 390 : non traité. |
| 9 | F3 | fait | « l'entreprise en nom propre d'Eric Depasse, inscrite à la Banque-Carrefour des Entreprises ». |
| 10, 28 | F3 | non fait | En-tête mobile inchangé (composant du socle, rien de bon marché). |
| 12 | F1 | fait | Ligne « À la fin » supprimée ; le résultat est porté par la vue maîtresse (travail fini quand il existe, étiquetée). |
| 13 | F1 | fait | Accueil « Tout ce que nous faisons » : légendes de photos retirées (alt vide, le résumé du service reste) ; services : « · en photo : … » remplacé par la phrase du trou « « J'ai … » ». |
| 14 | F1 | fait | Fiche : titre, texte et tableau (services, photos) à gauche, meilleure photo (travail fini le plus net, sinon la plus nette) en grand à droite (5fr / 6fr), cliquable. |
| 15 | F1 | fait | Héros : photo sur la moitié (1440) et bande sous la phrase (390, bouton à 572 px) ; douche surexposée remplacée par la salle de bain sous toiture (sanitaire-05). |
| 16 | F1 | fait | Accueil par défaut : 0 photo affichée deux fois (mesure par nom de fichier, 1440 et 390) ; vignettes avec `exclure`, salle de bain remplacée par les abords en pierre bleue dans « Sorti de nos chantiers ». |
| 17 | F1 | fait | Galeries composées (voir 4) + agrandissement au clic (`dialog.loupe`, Échap / Fermer / clic à côté ; ouvert vérifié 1440 et 390). Page service extérieur : non recomposée. |
| 18 | F1 | partiel | Aucun portrait au dossier : photo de deux ouvriers au travail (transformation-02) dans « Sur votre chantier » ; portrait ajouté à `client/a-demander-au-client.md`. |
| 19 | F2 | fait | Format 4:3 commun en galerie et vue maîtresse (plus d'images plus étroites que leur colonne dans les fiches). |
| 20 | F2 | fait | Hauteur du héros 639 px pour les 5 choix à 1440 ; cadre à hauteur fixe sous la phrase en 390 (sa position suit le nombre de lignes de la phrase). |
| 21 | F2 | fait | Relais photo + service dans le même cadre (voir « Signature »), coupé en réduit ; captures `accueil-*-vol.png`. |
| 22 | F2 | fait | Famille « Extérieurs » (`famille()` dans `metier.ts`) : terrasses et abords sortis de « Rénovation » (index, accroche des fiches, « autres chantiers »). |
| 23 | F2 | fait | « J'ai une façade à isoler ». |
| 24 | F2 | fait | Bloc « À quoi nous tenons » retiré. |
| 25 | F2 | fait | Les 10 capacités affichées dans un seul tableau (services en face quand il y en a), sans repli. |
| 26 | F2 | non fait | Ni communes ni commune des chantiers au dossier : pas de carte inventée ; ajouté à `a-demander-au-client.md`. |
| 27 | F3 | non fait | — |
| 29 | F3 | fait | Rôles de l'équipe avec minuscule initiale (« Eric Depasse, fondateur, bachelier… »). |
| 30 | F3 | partiel | Liste ouverte, survol de la loupe et loupe ouverte capturés dans les preuves ; focus clavier et FAQ non capturés. |

WARN restante `phrases-copiees-accueil` (/services/interieur/) : les inclus du service intérieur sont listés tels quels sur l'accueil (réponse par défaut) ; laissée, c'est la page qui les porte.
