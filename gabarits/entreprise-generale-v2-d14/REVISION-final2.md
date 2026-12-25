# REVISION-final2 · entreprise-generale-v2-d14 « Vous avez »

Verdict : JURY-final2.md (A_REVISER, note stricte 6,7). Mesures : script Playwright du scratchpad
(`entreprise-generale-v2-d14/mesure.mjs`, journal `.logs/entreprise-generale-v2-d14-mesure1.log`), port 6346, après rebuild.
Contrôle : `qa/controle-revision-final2.json`.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F1 | « un mur à ouvrir » montre transformation-04 | fait | `situations.ts` : réponse = transformation-04 seule, 640×544 à 1440 (max 700, plafond intérieur 640), 293 px à 390. Le cadre du haut prend la longère rénovée (transformation-08), légendée. |
| 2 | F1 | Légende sujet + état sur la photo du cadre | fait | `.cadre__etat` (`court()` + `moment()`) : « Douche carrelée de noir · travail fini », « Pièce sous toiture · finitions en cours », « Annexe en brique foncée · pendant le chantier »… pour les 5 choix. |
| 3 | F1 | Largeurs maximales tenues | fait | Fiche combles : renovation-05/-02 200 px (au lieu de 403) ; transformation-01/-03 ≤ 500 px partout (fiche 500 et 320, index 500, vitrine 403) ; renovation-03 360 px ; sanitaire-04 480 px. Galerie des fiches en rangées justifiées bornées par `--max` (`maxFiche()`). Cadre « grenier » : transformation-07 (2000×947, servie en 544) au lieu de renovation-01 (800×449 agrandie 1,9 fois). |
| 4 | F2 | Ouverture sur sanitaire-04 | fait | Cadre initial = sanitaire-04 (499×576, source 900×1022 : sans agrandissement) ; sanitaire-05 passe dans la réponse. |
| 5 | F3 | Légendes ≠ textes alternatifs | fait en partie | `court()` coupe à la première proposition (« , », « : », « avec ») au-delà de 34 signes ; les sujets courts sans virgule restent identiques à l'alt. |
| 6 | F3 | neuf-01 ≤ 320 px sur l'accueil | fait | Vitrine : neuf-01 et annexe-05 exclues, la maison neuve montre neuf-03. |
| 7 | F0 | « Pendant le chantier » sur des ouvrages posés | fait | `moment()` : nouvel état « finitions en cours » (ouvrage principal posé, reste dit après le « ; »), jamais « terminé » (consigne du cahier : la phase d'actifs.json reste `en_cours`). Salle de bain : « Travail fini / Finitions en cours » ×3 ; combles : palier = finitions en cours, plaques non jointoyées = pendant le chantier. Vaut pour toutes les fiches et les services. |
| 8 | F1 | Grande composition de la photo finie | fait en partie | Vue extérieure nette (largeur_max ≥ 1000) : bandeau pleine largeur 21/9 sous le titre (annexe bois 1248×535). Intérieurs (salle de bain, combles) et grange (transformation-03, max 500) : bornés par le cahier (« sous largeur_max et sous 640 px ») : vue maîtresse à sa largeur maximale et à son format réel, galerie justifiée aux formats variés (portrait, paysage) au lieu des tuiles 4/3. |
| 9 | F1 | Fiches : demande, travaux, contrainte, résultat | fait en partie | Bloc « Travaux faits » (inclus que les photos montrent, `inclusVus()`), « Résultat » (sujet de la vue maîtresse et état), « En photos » (états présents). Demande et contrainte : `null` dans le dossier, non inventées, ajoutées à `client/a-demander-au-client.md`. |
| 10 | F1 | Devis : la phrase porte le type de travaux | fait | `devis.astro` : PhraseTrou « J'ai [un grenier à aménager]. » (5 situations + « des travaux à prévoir »), pré-remplie par l'adresse ; un choix dans la phrase règle le select et la 1re ligne du message (`trou:choix`). Preuve : accueil → choix grenier → bouton → `?situation=grenier`, h1 « J'ai un grenier à aménager. », select « Aménagements intérieurs », message « J'ai un grenier à aménager. » ; rechoix « mur » → select « Rénovation et transformations » ; `?service=toiture-facade` → select réglé ; 0 erreur console. Capture : scratchpad `entreprise-generale-v2-d14/devis-grenier.png`. |
| 13 | F2 | Cartouche sous la photo en mobile | fait | < 1024 px : photo en bande, cartouche dessous (`nomSousPhoto: true` pour les 5 choix à 390), scrollWidth 390. |
| 14 | F2 | Photos sombres (grenier) | fait en partie | Réponse grenier : renovation-01 (palier clair) au lieu de renovation-03 (plafond noir) ; cadre : transformation-07. Toiture-façade : non traité. |
| 15 | F2 | Seconde photo coupée en mobile | à vérifier | Réponse salle de bain : deux vues 293 px dans la rangée au doigt (inchangée) ; légendes plus courtes (`court()`). |
| 11, 12, 16-19 | F2 | Rythme des aplats, hauteur de phrase, grilles toiture/entreprise/devis, carte de zone, registre, chevron mobile | non faits | Plafond de réponses atteint (rôle : 35). Carte et photo d'équipe : données absentes, demandées au client. |
| 20-23 | F3 | Horaires répétés, phrases copiées, étapes 2+1, signature du nom | non faits | Idem. |

Contrôle final : **0 FAIL, 24 WARN** (page-pauvre 15, cliche-metier 8, phrases-copiees-accueil 1), `qa/controle-revision-final2.json`.
Un FAIL intermédiaire (image-surdimensionnee, galerie de la maison neuve servie pour 75vw) corrigé par un `sizes` calculé
d'après le format (ratio × 2 × 13 rem, borné par la largeur maximale). `apercu.png` recopié (ouverture sur sanitaire-04).
