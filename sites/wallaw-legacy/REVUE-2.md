# Revue legacy · Wallaw · passe 2 (24/12/2026)

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 8 F3)

Lecture en une ligne de l'idée du site : un cabinet namurois sobre, terre cuite et crème, dont l'accueil sert d'index « matière → avocats qui la pratiquent », avec les lignes directes des deux associés toujours à portée.

## Scores /10

- Design 7 : hiérarchie nette et palette tirée du logo ; noms de matières sur trois lignes autour de 961 px (F3-7).
- Usabilité 9 : les deux numéros sont au premier écran des 9 pages aux 10 largeurs mesurées (320 à 1440), dans le menu, et l'accueil donne l'adresse au premier écran.
- Créativité 5 : composition typographique propre et index croisé, rien de plus marquant.
- Contenu 9 : chaque couple avocat ↔ matière correspond à sa fiche ; aucun montant, horaire ou fait inventé.
- Technique 9 : 0 violation axe (9 pages à 390 et 1440), 0 erreur console, 0 débordement, 32 liens et ressources internes sans 404, aucun texte sous 17 px hors pied KYW.

## Corrections de REVISION-1 vérifiées

| id | état | preuve |
|---|---|---|
| F0-1 Pénal | fait | « Droit pénal » (KS, CB, AE) et « Procédure pénale, droit pénal des affaires » (KS) ; conforme à `equipe.txt` |
| F0-2 Famille et personnes | fait | « Droit de la famille » (4, « divorce, filiation », nommés par les quatre fiches), « Droit des personnes » (KS, CL, AE) |
| F0-3 C. Leblanc | fait | Successions (KS, CL), Indivisions (KS), Faillites sans détail (KS, CL), Réorganisation et liquidations (KS) |
| F1-1 Appel au téléphone | fait | numéros sous le logo sur les pages intérieures ; menu à 320 px : deux liens `tel:` de 52 px |
| F2-1 Charte | fait | « garantissent l'efficacité » et « est garantie par l'Ordre » conformes à `charte.txt` |
| F2-2 Pourcentage | fait | dans la ligne « Méthode de calcul », en complément d'un honoraire de base |
| F2-3 Bandes collées | fait | seule l'aide juridique est en bande (capture honoraires 1440) |
| F2-4 Index à quatre noms | fait | 0 ligne de noms coupée sur 21 à 961, 1024 et 1440 (effet de bord : F3-7) |

## Contrôles de déontologie (§ 9)

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE. Les trois lignes §9 sont le diplôme « études spécialisées » et deux phrases de la charte générale de l'avocat, citées mot pour mot : ce ne sont pas des promesses du cabinet sur un résultat.
- Couples avocat ↔ matière : les 21 lignes de l'accueil et les quatre fiches relues contre `equipe.txt`, sans écart.
- Honoraires : aucun montant ; méthodes, provisions et TVA conformes à `honoraires.txt` ; aide juridique exacte.
- Mentions contre le § 7 : société, trois BCE, quatre avocats avec barreau, adresse, `tel:`, `mailto:`, Ordres, code de déontologie (200), vie privée. TVA et assureur non publiés par le cabinet.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et rien ne part ; « Zoé & fils » bien encodé ; le choix de C. Leblanc change le destinataire ; aucune valeur fictive.
- Mention maquette, logo KYW (un par page) et `noindex` sur les 9 pages. Aucune note de travail visible.

## Findings (F3 seulement)

- **F3-1** · `src/pages/equipe.astro:23` : « Avocat au barreau de Namur-Dinant. Inscrit au barreau de Namur en juin 1997. » nomme le barreau deux fois sous deux noms (quatre fiches). Attendu : ne le nommer qu'une fois. (Repris de la passe 1.)
- **F3-2** · `src/pages/index.astro:32` : « Et, pour chacune, les avocats qui la pratiquent. » Attendu : « Pour chacune, les avocats qui la pratiquent. » (Repris.)
- **F3-3** · `src/pages/contact.astro:33` : dans le `<noscript>`, numéros et e-mails en texte simple. Attendu : liens `tel:` et `mailto:`. (Repris.)
- **F3-4** · Contact à 1440 px : les champs se répartissent sur des rangées décalées (Nom seul à droite du destinataire, e-mail seul). Capture `contact-1440`. (Repris.)
- **F3-5** · Fiches d'équipe au téléphone : portraits de 373 px affichés pleine largeur (planche `wallaw-item`, m-03 à m-05). Attendu : les borner vers 280 px. (Repris.)
- **F3-6** · Page Liens : `wallonie.org` répond 503 depuis le conteneur (Sénat, ONU, Communautés : 403 anti-robot). Non tranché : à ouvrir dans un navigateur. (Repris.)
- **F3-7** · `src/styles/page.css:87` : la colonne des noms fixée à 24rem laisse peu de place aux matières vers 961 px (« Construction, immobilier et copropriété », « Assurances et réparation du préjudice corporel » sur trois lignes, grand vide à côté). Attendu : colonne `auto` avec un maximum, ou 24rem à partir de 1100 px seulement.
- **F3-8** · `src/pages/equipe.astro:18` : `alt` « Portrait de Alix Embrechts ». Attendu : « Portrait d’Alix Embrechts ».

## À vérifier avant envoi (hors findings)

- C. Bothy et A. Embrechts : lien actuel avec Wallaw et statut (le site du cabinet les dit « avocat stagiaire » ; l'annuaire leur donne un cabinet propre ; la maquette annonce leur aide juridique et leur BCE).

## Ce qui est bien (à garder)

1. Qui, où et comment appeler : lisible dès le premier écran, à toutes les largeurs et sur toutes les pages.
2. Formulaire : mise en garde exacte, rien ne part sans JS, erreurs par champ, `mailto:` encodé.
3. Index des matières et fiches fidèles aux mots du cabinet, sans rattachement élargi.

## Méthode

Planches de `QA-revue2.md` (accueil, équipe, 404 du site) ; scripts Playwright pour les 9 pages à 10 largeurs (axe, débordement, corps, premier écran, menu, formulaire avec et sans JS, clavier, liens) ; texte du `dist` confronté à `donnees.json` et `site-actuel/textes/` ; sloplint `--render` sur 8 URL : 0 FAIL, 1 REFLEX et 3 WARN (gate 77, pages courtes du site d'origine), 17 waivers. Le `dist` est postérieur à `src` : pas de reconstruction.
