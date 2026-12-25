# REVISION-final3 · entreprise-generale-v2-d14 « Vous avez »

Verdict : JURY-final3.md (A_REVISER, note stricte 6,65). Port 6346, rebuild `pnpm build:site gabarits/entreprise-generale-v2-d14`.
Mesures : scratchpad `entreprise-generale-v2-d14/mesure3.mjs` (journal `.logs/entreprise-generale-v2-d14-mesure3.log`).
Contrôle : `qa/controle-revision-final3.json` — **0 FAIL, 25 WARN** (page-pauvre 16, cliche-metier 8, phrases-copiees-accueil 1).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 10 | F0 | Gros œuvre légendé « Finitions en cours » | fait | `moment()` (situations.ts) : regex `GROS_OEUVRE` élargie (terrassement, fouilles, fondation, coulée, coffrage, treillis, ferraillage, armature, implantation), testée avant tout le reste. Garage et piscine : « Pendant le chantier » = fouilles, fondations, dalle coulée, élévation ; arche coffrée de la maison neuve idem. « En photos » supprimé. |
| 1 | F1 | Photos `en_cours` dites « travail fini » (transformation-03, -08) | fait | Règle « rénové → travail fini » retirée : une photo `en_cours` n'est jamais « travail fini ». Fiche bâtiment en pierre : « Finitions en cours : Grange rénovée… » + « Il reste : Abords en terre. » ; cadre « mur » sans « travail fini ». |
| 2, 15 | F1/F2 | « Un mur à ouvrir » montre une toiture | fait | Cadre du choix = transformation-04 (« Ouverture d'un mur porteur : poutres métalliques sur étais · pendant le chantier », grep `cadre__etat` de l'accueil) ; la longère (transformation-08) passe dans la réponse dessous. Capture `accueil-mur-1440.png`. |
| 11 | F1 | « Travaux faits » recopie le catalogue | fait | Ligne supprimée sur toutes les fiches (plus d'`inclusVus` affiché). |
| 13 | F1 | Fiches = tableau sans histoire | fait en partie | Récit par étape photographiée, dans l'ordre : « Au départ / Pendant le chantier / Finitions en cours / Résultat / Il reste », écrit à partir des sujets d'actifs.json (aucune donnée inventée). Problème, demande, commune, année : `null` au dossier, déjà listés dans `client/a-demander-au-client.md` (forme demandée non appliquée faute de données). |
| 12 | F1 | Vide sous le titre (maison brique, garage-piscine) | fait | `.fiche-tete--large` : récit en rangées 1-4 de la colonne droite, chapeau collé au titre (h1 bas 264 → chapeau 283 à 1440), photo pleine largeur juste après le récit (676 au lieu d'après un vide). Capture `fiche-garage-1440.png`. |
| 14 | F1 | Vignettes de tailles inégales, « Rénovation » seul | fait | Réalisations : 3 colonnes égales dès 1024 (toutes les vignettes 390 px = colonne 390, sous chaque largeur_max ≥ 500) ; tuile seule : photo dans une colonne, texte sur les deux autres. `max-width` en ligne retiré. |
| 3 | F2 | Suite d'aplats prune | fait en partie | Fiches : dernière section en `section--claire` (rose clair) entre la galerie prune et le pied ; services et accueil l'avaient déjà. |
| 4, 17 | F2 | Photo de tête des services en vignette | fait | `.tete-service` en deux moitiés égales ; photo de l'inclus jusqu'à sa largeur max (toiture-façade 598 px à 1440, au lieu de 440). |
| 5, 23 | F2/F3 | Hauteur de phrase variable, bouton qui saute | fait | `PhraseTrou` : `reserver()` mesure la phrase pour chaque choix et pose `min-height` (h1 constant : 357 px à 1440, 249 px à 390 pour les 5 choix). « J'ai » seul à 390 pour « une terrasse… » : non traité (« J'ai une terrasse » ne tient pas sur une ligne à 51 px ; coller le début au trou crée un débordement). |
| 6, 21 | F2 | Capacités orphelines, page sans visage | fait en partie | Entreprise : seules les capacités employées par un service sont listées, une phrase résume les autres ; Eric Depasse en tête de « Sur votre chantier » (chapeau fort, « présent sur les chantiers » d'après son rôle). Photo de lui : `null`, demandée au client. |
| 18 | F2 | « J'ai un carrelage à poser » redit | fait | Services : la mention « · « J'ai … » » est retirée ; chaque prestation est un lien vers la demande préremplie (`?service=…&inclus=n`). |
| 19 | F2 | Chevron partout | non fait | Le chevron ouvre réellement la liste sur devis, entreprise, zone et 404 (même composant `PhraseTrou`, liste mesurée à la phase 2b) : retiré nulle part ; preuve par capture de liste ouverte non refaite (plafond de réponses). |
| 20 | F2 | « Horaires de bureau. », zone répétitive | fait en partie | Mention par défaut supprimée (`site.ts`) ; zone : bloc horaires retiré (déjà au pied). Carte, rayon : `null`, demandés. |
| 16 | F2 | Photo de tête douche brûlée | non fait | Plafond de réponses atteint ; à traiter en finition (recadrage de sanitaire-04 ou ouverture sur un autre choix). |
| 25 | F3 | « Inscrite à la BCE depuis 2010 » | fait | Services : « Entreprise à Malonne depuis 2010 : capacités enregistrées ». |
| 22 | F3 | Photo décalée à droite à 768 | fait | `.fiche-tete__photo` en `justify-self: start` sous 1024 (photo x = 17 à 390, alignée sur le texte). |
| 7, 8, 9, 24 | F3 | sanitaire-04 715 px, nom coupé, horaires répétés, devis « Choisir… », rangée mobile, gris pâle | en partie | Horaires répétés sur la zone : retirés. Le reste non traité (F3, plafond). |

Mesures sans débordement (scrollWidth 1440 / 390 sur accueil, fiches, réalisations, service toiture-façade).
Reste pour la finition : photo de tête de l'accueil (16), « J'ai » seul à 390, chevron prouvé (19), photo 21/9 de garage-et-piscine centrée sur le ciel (cadrer sur la piscine), F3 7-9 et 24.
