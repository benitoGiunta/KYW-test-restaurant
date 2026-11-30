# Revue portfolio · Les Coulisses (Floreffe) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une ardoise de restaurant sur fond bordeaux, mot géant « LES COULISSES », carte lue comme des lignes écrites, onglets midi / soir, suggestion du jour et barre d'état ouvert / fermé.

Preuves : QA-revue2.md et ses planches (accueil, carte, 404 brute), deux scripts maison de cette passe (`.logs/relsite-p2.log`, `.logs/relsite-p2b.log` : 7 pages x 1440 et 390 px, axe-core complet, console, requêtes, débordement, liens internes, tel, JSON-LD, contraste canvas sur tous les nœuds texte après défilement), 5 captures de fenêtre (`…/scratchpad/relsite-coulisses-p2-*.png`), texte extrait du `dist/` (build du 30/11 21:38, postérieur au dernier `src/`). Aucun REVISION-1.md n'existe : les corrections annoncées sont celles du commit 17090a90 (« contraste, notes, doublons, téléphone »), vérifiées une à une contre REVUE-1.md.

## Scores /10
- Design : 6. Inchangé : palette cohérente et mot géant net (`d_.png`), mais le logo calligraphique n'apparaît que sur `/salle/`, pas sur l'en-tête ni le hero.
- Usabilité : 7. 0 cible < 24 px, 0 débordement (390 et 1440), clavier sans piège ; la première ligne de carte reste à y = 974 sur 900 px de haut.
- Créativité : 6. Ardoise, suggestion effacée, 404 « Effacé » ; identité propre toujours mince.
- Contenu : 7. Notes non vérifiées retirées, doublon de réservation supprimé, mentions de chantier retirées ; deux affirmations à nuancer (voir F2-1, F3-2).
- Technique : 8. Build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort (6 testés, 0 x 404), 0 violation axe serious/critical, contraste mesuré min 5,68 sur la page Menus, LCP mobile 1,05 s, CLS 0 (QA), JSON-LD avec adresse, géo, horaires.

## Vérification des corrections de la passe 1
| Id | Annoncé | Constat |
|---|---|---|
| F1-1 contraste Menus | `.clair .formule__quand/.formule__desc` en `--c-clair-muted` | CORRIGÉ : axe 0 `color-contrast` sur `/formules/` (1440 et 390) ; 18 nœuds mesurés, minimum 5,68 : 1 ; 0 nœud sous le seuil sur accueil, carte, maison, salle. |
| F2-1 notes publiques | section retirée | CORRIGÉ : plus de 9,1 / 9,2 / Tripadvisor / Guru dans aucune page ; renvoi vers la fiche Resto.be (lien présent). |
| F2-2 phrase doublée | une seule phrase | CORRIGÉ : « Réservation en ligne via Resto.be, ou par téléphone. » une fois. |
| F2-3 carte dupliquée | extrait de 7 lignes + « Toute la carte » | CORRIGÉ en partie : 7 lignes par panneau, lien présent ; les 5 mêmes plats restent dans les deux panneaux (voir F3-1). |
| F2-4 identité / logo | logo ajouté | PARTIEL : logo placé seulement sur `/salle/`, ni en-tête ni hero de l'accueil (voir F2-2). |
| F2-5 pages minces | lead de `/histoire/` reformulé | PARTIEL : `/salle/` fait toujours 573 caractères, pas fusionnée ; le nouveau lead de `/histoire/` crée une incohérence (F2-1). |
| F2-6 Noël | « dates à confirmer » au titre | CORRIGÉ : badge dans le h2 « Menus de Noël », lignes « (année à confirmer) » conservées. |
| F3-1 mentions de chantier | libellés courts | CORRIGÉ : 0 occurrence de « à compléter », « à remplacer », « attend le récit », « selon le visuel » sur 7 pages. |
| F3-2 téléphone | format international | CORRIGÉ : `tel:+3281834383`, `tel:+32485488883`, JSON-LD « +32 81 83 43 83 ». |
| F3-3 h1 accueil | `aria-label` | CORRIGÉ pour le nom accessible (`aria-label="Les Coulisses"`) ; `textContent` reste « LesCoulisses », sans effet pour un lecteur d'écran. |
| F3-4 axe moderate | non annoncé | NON CORRIGÉ : `landmark-no-duplicate-contentinfo` et `region` sur 7 pages, `heading-order` sur l'accueil (identique à la passe 1). |
| F3-5 ordre du sélecteur | Midi avant Soir | CORRIGÉ : « Midi, du mardi au samedi » puis « Soir… » (texte extrait de `/reservation/`). |
| F3-6 carte sous le pli | non annoncé | NON CORRIGÉ : à 1440x900, onglets à y = 747, première ligne de carte à y = 974 (barre basse à y = 836). |

## Findings (aucun F0, aucun F1)
Build OK (7 pages), 0 faux chiffre, 0 invention non marquée, mention « Maquette KYW, certaines données sont illustratives », logo KYW unique (`.kyw-footer__logo` = 1) et `noindex, nofollow` sur les 7 pages.

### F2 mineur
- **F2-1 Incohérence introduite par la révision** (`src/pages/histoire.astro`, lead « Une maison de Floreffe, ouverte depuis 2010. », capture `d_histoire_.png`). Le dossier ne date que « Restaurant depuis 2010 » (visuel Noël) ; le restaurant a déménagé à Floreffe, et le paragraphe juste dessous le dit. Le lead laisse lire « à Floreffe depuis 2010 ». Correction : « Restaurant depuis 2010, aujourd'hui à Floreffe. »
- **F2-2 Identité toujours générique sur l'accueil** (`d_.png`) : en-tête texte « LES COULISSES » et mot géant, aucune image ni le logo calligraphique rouge (présent seulement sur `/salle/`, où il côtoie un h1 « LA SALLE » et un second mot géant « SALLE » qui le redit). Correction : logo WebP dans l'en-tête ou au hero de l'accueil ; retirer le doublon « SALLE » ou fusionner `/salle/` (573 caractères, une seule photo) dans `/histoire/`.

### F3 finition
- **F3-1** Les 5 mêmes plats sont dans les panneaux midi et soir de l'accueil (audit : « phrase répétée 2x » sur ces plats, « Midi et soir, du mardi au samedi » sur 6 pages) ; un seul panneau est visible à la fois, donc surtout un bruit d'audit.
- **F3-2** `/salle/` : « Photos illustratives, d'avant le déménagement » affirme un fait que le dossier donne comme « probablement … à confirmer » ; écrire « Photos illustratives, probablement d'avant le déménagement ».
- **F3-3** Axe moderate inchangé (F3-4 de la passe 1) : `.etat` hors landmark → `role="status"` ou dans le header ; `heading-order` (`#panneau-soir` > « Les entrées »).
- **F3-4** Carte sous le pli à 1440x900 (y = 974) : réduire le mot géant (bas du h1 à y = 411) ou l'interligne pour faire remonter les onglets et la première ligne.
- **F3-5** Guillemets : espaces simples dans « « au couteau » » ; sur `d_histoire_.png`, le « » » passe seul en début de ligne. Utiliser U+00A0 à l'intérieur des guillemets (accueil, carte, maison).
- **F3-6** Mobile 390 : l'en-tête n'affiche que La carte, La maison et Réserver (Menus et La salle absents, `m_formules_.png`) ; les pages restent atteignables par le pied de page. À confirmer par le concepteur que c'est voulu.

## Faux positifs écartés
- QA « 404 : color-contrast serious » et « cible 128x20 » : réponse brute de `serve.mjs`. Le vrai `404.html` : h1 « Effacé », lang fr, noindex, 0 erreur, 0 axe serious, 0 cible < 24 px.
- QA « pas de robots.txt / sitemap » : `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml` présents dans `dist/coulisses-de-namur/portfolio/`.
- QA « contraste à vérifier » (5 à 7 nœuds par page) : mesure maison nœud par nœud, 0 nœud sous le seuil sur 4 pages.
- `aria-prohibited-attr` / `duplicate-id-aria` en « incomplete » d'axe : non confirmés comme violations.

## Ce qui est bien (à ne pas casser)
1. Exactitude : prix, horaires, adresse, téléphone, SMS Noël, jours fériés tous retrouvés dans `dossier.md` / `donnees.json` ; notes non vérifiées retirées proprement.
2. Contraste de la page Menus réellement réparé (5,68 : 1 minimum), sans changer la composition claire/sombre.
3. Technique et mobile : 0 débordement, 0 erreur, barre basse Réserver / Appeler / Itinéraire, numéros au format international.
