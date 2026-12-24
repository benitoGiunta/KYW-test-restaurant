# Revue legacy · Wallaw · passe 1 (24/12/2026)

Verdict : **BLOQUANT** (3 F0, 1 F1, 4 F2, 6 F3)

Lecture en une ligne de l'idée du site : un site de cabinet sobre, terre cuite et crème, où l'accueil sert d'index « matière → avocats qui la pratiquent », avec les deux lignes directes toujours à portée.

## Scores /10

- Design 7 : hiérarchie nette et palette tirée du logo (`home-1440`) ; index des matières désaligné à 4 noms, deux bandes collées sur Honoraires.
- Usabilité 8 : téléphone et adresse au premier écran de l'accueil à 320, 360, 390, 1024x700 et 1366x768 ; pas de téléphone dans l'en-tête mobile des pages intérieures.
- Créativité 5 : composition typographique propre, devise en grand, index croisé ; rien de plus marquant.
- Contenu 7 : texte tiré du site du cabinet, aucun chiffre ni tarif inventé ; rattachements de matières trop larges sur l'accueil.
- Technique 9 : axe 0 violation (9 pages à 1440 et 390), 0 débordement à 320/390/768/1024/1440, 0 texte sous 17 px hors pied KYW, 19 liens et ressources internes sans 404, menu et ancres bons, formulaire muet JS coupé.

## Contrôles de déontologie (§ 9)

- Contrôle métier (`QA-revue1.md`) : aucune ligne ALERTE. La ligne « §9 : spécialis » est un intitulé de diplôme (« études spécialisées en droit international »), conforme.
- Grep du § 9 : les « % » sont du CSS ou la TVA à 21 %. Aucun avis, chiffre, promesse, superlatif ni « spécialiste ».
- Tarifs : aucun montant publié ni affiché ; méthodes, provisions et TVA conformes à `honoraires.txt`.
- Mentions contre le § 7 : CEKAVOCAT S.R.L., trois BCE, quatre avocats avec barreau, adresse, `tel:`, `mailto:`, Ordres, code de déontologie (200), vie privée : complet. TVA et assureur non publiés par le cabinet.
- Formulaire : mise en garde présente, `mailto:` encodé (« Zoé & fils » correct), bouton désactivé sans JS.
- Couples avocat ↔ matière : fiches de l'équipe conformes à `equipe.txt` ; index de l'accueil non conforme (F0 ci-dessous).

## Findings

### F0 (déontologie § 3 v2 : libellé composé dont la source ne prouve qu'une partie)

- **F0-1 · Pénal** · `src/data/site.ts:142`. « Droit pénal et procédure pénale », détail « droit commun, droit pénal des affaires », attribué à K. Steinier, C. Bothy et A. Embrechts. Les fiches de C. Bothy (`equipe.txt:75`) et d'A. Embrechts (`equipe.txt:84`) disent seulement « Droit pénal » ; seul K. Steinier nomme le droit pénal des affaires et la procédure pénale (`equipe.txt:39`). Preuve : `home-1440`, ligne « Droit pénal ».
  Correction : deux lignes, comme pour « Droit judiciaire » / « Saisies » : « Droit pénal » (KS, CB, AE, sans détail) et « Procédure pénale, droit pénal des affaires » (KS).
- **F0-2 · Famille et personnes** · `src/data/site.ts:133`. C. Bothy est listée sous « Droit de la famille et des personnes » alors que sa fiche dit « Droit de la famille » (`equipe.txt:72`). Le détail commun attribue aussi « cohabitation » (KS seul), « violence conjugale » (CL seule) et « hébergement » (CB et AE) aux quatre.
  Correction : « Droit de la famille » (KS, CL, CB, AE), détail limité à ce que les quatre fiches nomment (« divorce, filiation ») ; « Droit des personnes » (KS, CL, AE) à part. Les autres situations restent sur les fiches.
- **F0-3 · C. Leblanc** · `src/data/site.ts:136` et `:155`. « Successions et indivisions » : sa fiche dit « Successions » (`equipe.txt:57`). « Faillites et entreprises en difficulté », détail « réorganisation judiciaire, liquidations » : sa fiche ne nomme ni l'une ni l'autre (`equipe.txt:56`).
  Correction : « Successions » (KS, CL) puis « Indivisions » (KS, ou dans le détail « indivisions : K. Steinier ») ; retirer le détail de la ligne Faillites ou le porter sur une ligne KS seule.

Les mêmes libellés figurent dans `donnees.json.matieres[]` : partir des fiches (`avocats[].matieres` et `equipe.txt`), pas de cette liste.

### F1

- **F1-1 · Appeler depuis le téléphone, pages intérieures** · `src/components/Entete.astro:10-23`. Sous 60 rem, l'en-tête ne garde que le logo et « Menu », et le menu n'a aucun numéro (`menu-390`). Sur Équipe, Honoraires, Charte, Localisation, Liens et Mentions à 390 px, aucun numéro au premier écran : il faut aller au pied ou à Contact (déontologie § 8, parcours 1).
  Correction : les deux liens `tel:` (avec les noms) dans le menu, et un lien d'appel visible dans l'en-tête mobile sans faire déborder à 320 px.

### F2

- **F2-1 · Charte modifiée** · `src/pages/charte.astro:5,13`. Présentée comme « la charte publiée par le cabinet », mais « garantissent l'efficacité » devient « assurent » et « est garantie par l'Ordre » devient « encadrée par » (`charte.txt:19,27`). Correction : rendre les mots du cabinet (citation, pas une promesse de résultat).
- **F2-2 · Pourcentage sur l'enjeu** · `src/pages/honoraires.astro:34`. Entrée séparée « Complément » dans « Les méthodes de calcul », avec une phrase que le cabinet n'écrit pas (« Il n'est jamais la seule rémunération »). Correction : le rattacher dans le même paragraphe à la méthode de base, avec les mots du cabinet : « En complément d'un honoraire de base : un pourcentage sur l'enjeu du litige (tenant compte du résultat obtenu). » Garder le `a_verifier`.
- **F2-3 · Honoraires et aide juridique collés** · `honoraires.astro:25,38`. Deux `bloc--bande` de suite : l'aide juridique se lit comme une suite des méthodes de calcul (`honoraires-1440`, `honoraires-390`). Correction : retirer `bloc--bande` sur la section aide.
- **F2-4 · Index à quatre noms** · accueil, 1440 px. « A. Embrechts » passe seul à la ligne sous les trois autres (`home-1440`, ligne Famille). Correction : élargir la colonne des noms pour quatre liens (disparaît en partie avec F0-2).

### F3

- **F3-1** · `equipe.astro:23` : « Avocat au barreau de Namur-Dinant. Inscrit au barreau de Namur en juin 1997. » répète le barreau sous deux noms (quatre fiches). Proposition : garder l'inscription et ne nommer « Namur-Dinant » qu'une fois.
- **F3-2** · `index.astro:32` : « Et, pour chacune, les avocats qui la pratiquent. » commence par « Et ». Proposition : « Pour chacune, les avocats qui la pratiquent. »
- **F3-3** · `contact.astro:33` : dans le `<noscript>`, téléphones et e-mails en texte simple ; en faire des liens `tel:` et `mailto:`.
- **F3-4** · Contact à 1440 px : les `.aide` vides décalent les rangées (Nom et Prénom n'ont pas le même pas), la zone de texte est un peu plus étroite que la grille (`contact-1440`).
- **F3-5** · Portraits de 373 px de large affichés pleine largeur au téléphone : un peu mous sur écran dense ; borner vers 280 px sur les fiches.
- **F3-6** · Liens externes : `wallonie.org` sans réponse depuis le conteneur (adresse du site d'origine ; `wallonie.be` injoignable aussi, donc non tranché) ; Sénat, Communauté flamande et germanophone en 403 anti-robot. À ouvrir dans un navigateur.

## À vérifier avant envoi (hors findings)

- C. Bothy et A. Embrechts : lien actuel avec Wallaw et statut (le site les dit « avocat stagiaire », la maquette « Avocate » ; l'annuaire leur donne un cabinet propre, et la maquette annonce leur aide juridique et leur BCE).

## Ce qui est bien (à garder)

1. L'accueil répond tout de suite à « qui, où, comment appeler » à toutes les largeurs testées, avec la photo des associés.
2. Formulaire exemplaire : mise en garde exacte, rien ne part sans JS, message d'erreur par champ, `mailto:` encodé.
3. Fiches d'équipe et Mentions fidèles et complètes ; aucune note de travail, aucun montant, aucune invention de tarif ou d'horaire.

## Méthode

Planches de `QA-revue1.md` (accueil, équipe, 404) ; script Playwright maison pour les 9 pages (axe, débordement, corps, premier écran, formulaire, menu, liens) ; sloplint `--render` sur 8 URL : 0 FAIL, 3 WARN, 17 waivers. Captures ciblées dans le scratchpad (`wallaw-legacy-caps/`).
