# REVISION-1 · entreprise-generale-v2-d15 (jury p1, A_REVISER, stricte 6,65)

Build : `scripts/build-site.mjs gabarits/entreprise-generale-v2-d15` OK (21 pages). controle-gabarit (qa/controle-revision.json) :
**0 FAIL**, 23 WARN (page-pauvre 14 au lieu de 17, cliche-metier 8 = « devis gratuit » et « 25 ans », faits du client ;
erreur-controle 1 = capture du pied sur /realisations/ pendant le chargement, passagère). Un FAIL intermédiaire
(typo-espace-ponctuation /entreprise/, liste des capacités) corrigé par `fr()`. Preuves visuelles : captures pleine page
1440 et 390, mouvement réduit, de 9 pages (scratchpad `entreprise-generale-v2-revision/`, planche1.jpg).

| # | Niv. | Correction | Statut | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | « Inscrite à la BCE depuis le 4 août 2010 » | fait | bloc BCE retiré des pages services (cf. 19) ; Entreprise : « Capacités … enregistrées à la BCE depuis le 4 août 2010 » ; grep dist : 0 « Banque-Carrefour des Entreprises depuis ». |
| 2 | F2 | « 4 postes compris » | fait | compte des inclus (`inclus.length`) : « 5 postes compris, terrassement… en premier » ; « chantiers en photos plus bas » supprimé. |
| 3 | F1 | Couches visibles, rail nommé | fait | `data-matiere` sur chaque bande (services, index et fiches) : teinte de matière + coupe dessinée de 14 px (terre, béton, bloc, brique, pierre, bois, toit, isolant, carrelage, plaque, pavé, coupe.css) ; rail = couche réelle (« fond de fouille, sous la dalle, les murs, déroulement, chantiers » ; index : type de chantier). |
| 4 | F1 | « Au niveau du sol » partout | fait | `NIVEAUX` (coupe.ts) : « Au toit et en façade », « À l'intérieur, du sol au grenier », « Aux abords de la maison »… ; grep dist : 0 « Au niveau du sol ». |
| 5 | F1 | Lien visible par bande (index) | fait | « Voir le chantier (n photos) → » par bande + photo cliquable (survol éclairci). |
| 6 | F1 | Faits par chantier, ordre avant/pendant/après | fait partiel | `dl.faits` : type, travaux (postes illustrés par les photos), service, photos par phase ; photos triées avant → pendant → fini ; commune, année, demande sont `null` → a-demander-au-client.md (rien d'inventé). |
| 7 | F1 | Photo sur Entreprise | fait | transformation-02 (deux ouvriers au travail), légende liée au chantier ; aucune photo d'Eric au dossier → a-demander. |
| 8 | F2 | Accueil : chantiers en grand | fait | `.vitrine` : 4 chantiers (un par type), photos 4:3 sur 2 colonnes, puis « Voir les 9 chantiers → ». |
| 9 | F2 | Photo de tête | fait | `photoBande` : état fini, sinon dernière photo nette pendant les travaux, jamais « avant » ni « gros œuvre » (bâtiment en pierre : grange rénovée ; annexe foncée : vue du jardin). |
| 10 | F2 | Portraits centrés dans le vide, sous-exposition | fait | photos de bande calées à gauche sur la colonne du titre ; `brightness(1.08)`. |
| 11 | F2 | Postes sans photo grisés | fait | retirés des bandes ; liste « Nous faisons aussi » pleine teinte avec une phrase, dans le déroulement. |
| 12 | F2 | Paragraphe utile par service | fait partiel | bande « Comment ça se passe » : échange, devis gratuit poste par poste, présence quotidienne d'Eric avec l'équipe (faits du dossier) ; délais `null` → a-demander. page-pauvre 17 → 14. |
| 13 | F2 | Registres sur services / Entreprise | fait | bloc BCE supprimé des services ; Entreprise : une ligne discrète (forme, BCE, TVA, jalons) + capacités repliées dans `<details>`. |
| 14 | F2 | Texte qui commente la mise en page | fait | supprimés : « Du plus visible au plus administratif », « Tout au fond, les registres », « Chaque bande est un chantier », « 3 chantiers en photos plus bas », « Sous le trait, un chantier par couche » (grep dist : 0). |
| 15 | F2 | Eric ×3, 2010 ×2 | fait | une seule mention d'Eric dans le bloc « qui » (liste de l'équipe) ; 2010 en grand + « Première année d'activité, à Malonne » (jalons repliés dans les inscriptions). |
| 16 | F2 | « En cours » | fait | `etatLegende` → « Pendant les travaux » (grep dist : 0 « En cours · »). |
| 17 | F2 | 404 cadre vide | fait | photo réelle du fond de fouille (garage-piscine-05) sous « En fond de fouille ». |
| 18 | F2 | Formulaire décalé (devis) | fait | `margin-inline: 0` : formulaire calé à gauche sur la colonne du titre. |
| 19 | F2 | Rail et légendes minuscules | fait | rail et repères 14 px #C8BFB3, légendes 16 px #C8BFB3. |
| 20 | F2 | Zone de remplissage | fait partiel | descriptions inventées retirées (Meuse, « village du siège », « province voisine ») → repère cardinal ; plan SVG schématique (Malonne, province de Namur, Brabant wallon au nord, Hainaut à l'ouest, « sans échelle ») ; pas de communes : seules « Malonne et environs » sont au dossier → a-demander. |
| 21 | F3 | Jauge services peu parlante | fait | cf. 3. |
| 22 | F3 | Descriptions hors données (accueil) | fait | « vérifie chaque couche » → « le travail est contrôlé et validé étape après étape » (texte du client). |
| 23 | F3 | EPDM, Eternit, WC en minuscules | fait | `toLowerCase()` remplacé par une minuscule initiale qui garde les sigles. |
| 24 | F3 | Étape 03 orpheline (devis) | fait | trois colonnes dès 700 px. |
| 25 | F3 | Horaires répétés (accueil) | fait | `<Horaires />` retiré du bloc contact (restent au pied). |
| 26 | F3 | Petites photos, postes grisés à 1440 | fait | cf. 10, 11. |
| 27 | F3 | Pièces jointes au devis | non fait | Formulaire du socle sans champ fichier ; F3 au-delà d'une ligne ; la phrase « Photos ou plans : envoyez-les à … » reste. |
| 28 | F3 | État actif du menu sur les sous-pages | non fait | logique dans `EnTete.astro` (socle) ; pas de version maison d'un composant du socle pour un F3. |
| 29 | F3 | Liste des chantiers en petites vignettes | fait | cf. 8. |

Haut de l'accueil inchangé : `apercu.png` non recopié. Non vérifié ici (rôle de la revue suivante) : mouvement normal
des nouvelles bandes (les entrées `descend`/`lampe` existantes sont réutilisées).
