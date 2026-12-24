# Revue awwwards · Pierre Lothe, avocat · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le « rôle » d'audience lu à l'envers ; le titre appelle tour à tour les juridictions où le visiteur peut devoir se présenter, et la liste renvoie à la matière.

Scores /10 :
- design 7 : hiérarchie typographique nette et tenue sur 7 pages ; la photo de prétoire, petite et tramée, casse l'ensemble.
- usabilité 6,5 : 24 liens sans mort, menu et Échap bons ; titre qui change toutes les 3,2 s sans pause, aucun téléphone (conflit de données).
- créativité 7 : le rôle est une idée propre au métier ; hors accueil, les pages sont des tableaux sobres et répétitifs.
- contenu 6 : faits traçables dans l'ensemble, mais crédit photo inventé, pièces du BAJ altérées, voix mêlées.
- technique 8 : 0 erreur console, 0 violation axe (7 pages x 320/390/1024/1440), 0 débordement, CLS 0, LCP mobile bridée 0,8 à 1,85 s (2 passes, 390 px DPR 2).

Preuves : `QA-revue1.md` et ses planches, puis captures ciblées et mesures du relecteur (7 pages dont le vrai `404.html`). Grep du § 9 sur le dist : seuls « expertises » (liste des prestations), « 21 % » (TVA publiée) et des valeurs CSS. Aucun avis, promesse, comparaison ni « spécialiste ». Mention KYW, logo et noindex présents.

## Findings

### F0 (bloquants)

1. **F0-1 · deontologie · photo de prétoire avec un tiers** · `src/pages/index.astro:6,64-65` (`lothe-audience.png`). La photo montre, derrière l'avocat, une personne en uniforme (un policier, semble-t-il) et une seconde robe : c'est une audience réelle. La trame évoque une coupure de presse. `data/avocats/avocat-lothe/photos/index.json` la classe « à éviter (tiers visible, faible définition, origine probablement presse : droits non établis) ». Preuve : le fichier `photos/04-portrait-pierre-lothe-audience.png` et `1440-home-3`. Correction : retirer la figure, le fichier de `src/assets` et donc du dist ; garder la citation seule en composition typographique, ou y placer le portrait 03 en petit.
2. **F0-2 · T-invente · crédit « Photos : Pierre Lothe, avocat »** · `src/layouts/Base.astro:102` (toutes les pages) et `src/pages/mentions.astro:21`. Aucune source n'attribue les photos à l'avocat ; la vue aérienne de Namur et la photo d'audience ne sont visiblement pas de lui, et les droits de la seconde sont « non établis ». Correction : supprimer les deux crédits, ou écrire seulement la provenance prouvée (« Photos reprises du site du cabinet »).
3. **F0-3 · T-invente · « sur rendez-vous »** · `src/pages/index.astro:12` (meta description et og:description). Les textes du site client ne contiennent aucune occurrence de « rendez-vous » et ne disent pas que le cabinet reçoit sur rendez-vous seulement. Correction : « Cabinet rue Fernand Danhaive, à Saint-Servais (Namur). »

### F1 (majeurs)

4. **F1-1 · accessibilité · titre en rotation automatique sans pause** · `src/motion/role.ts:11,69-86`. Le `h1` et la ligne surlignée du rôle changent toutes les 3,2 s, sans fin ; la seule pause est `pointerenter` (souris), rien au clavier ni au toucher, aucun bouton. WCAG 2.2.2 (niveau A), alors que la déontologie § 8 exige AA. Public en stress. Correction : arrêter après un tour (ou en 5 s au plus) sur « Tribunal de la famille », ou ajouter un bouton « Mettre en pause » de 44 px utilisable au clavier et au toucher.
5. **F1-2 · T-faux · pièces de l'aide juridique altérées** · `src/data/site.ts:147`. Source (`site-actuel/textes/aide.txt`) : preuve des revenus et avertissements-extraits de rôle « de toutes les personnes majeures figurant sur la composition de ménage » ; sans revenu, « attestation du CPAS **et** de l'ONEM » précisant l'absence de revenu d'intégration et d'allocations. Le site écrit « CPAS **ou** de l'ONEM » et perd « toutes les personnes majeures » : un dossier préparé d'après le site serait incomplet. Correction : reprendre la formulation exacte, introduite par « Pièces indiquées par le cabinet (à vérifier auprès du BAJ) ».

### F2 (mineurs)

6. **F2-1 · exactitude et français du rôle** · `src/data/site.ts:105`, `src/pages/index.astro:36`. « À vos côtés devant le SAJ et SPJ » est fautif (« devant le SAJ et le SPJ »). Le SAJ et le SPJ ne sont pas des juridictions et n'ont pas de rôle d'audience, alors que le chapeau définit le rôle comme « la liste des affaires appelées à l'audience… les lieux où vous pouvez être appelé ». Correction : « le SAJ et le SPJ » (ou deux entrées), et un chapeau qui dit « les juridictions et les services devant lesquels le cabinet vous accompagne ».
7. **F2-2 · « lieux » qui n'en sont pas** · `src/pages/matieres.astro:9` et `site.ts` (`lieux` civil, étrangers, autres). Le chapeau annonce « les lieux où elle se joue », puis liste « La mise en demeure », « La procédure de régularisation », « Le recours contre la décision de la mutuelle ». Correction : « Six matières, avec leurs lieux et leurs étapes. », ou retirer les listes d'un seul élément qui répètent le texte.
8. **F2-3 · voix et syntaxe de la page Cabinet** · `src/pages/cabinet.astro:23`. Première personne (« Il m'apparaît essentiel… », « J'agis donc… ») puis « Il se définit comme… » ; « Le cabinet est établi Rue Fernand Danhaive 6 depuis le 1er janvier 2014, après un stage effectué… » fait faire le stage au cabinet, avec une majuscule à « Rue » en milieu de phrase. Correction : une seule voix (la première, comme sur les autres pages) ; « Après un stage sous les patronages de…, j'ai établi mon cabinet au 6 de la rue Fernand Danhaive le 1er janvier 2014. » (conforme à la bio).
9. **F2-4 · étiquettes qui ressemblent à des boutons** · `src/pages/matieres.astro:26,41`. Les « Vos situations » sont des cases bordées, de même apparence que « Prendre rendez-vous » juste dessous, et non cliquables (mesuré : aucun lien, bordure 1 px). Sur mobile on les touche sans effet (`QA` matières `m-02`, `m-05`). Correction : liste à puces ou texte en ligne sans cadre.

### F3 (finitions)

10. **F3-1** · Portraits de 255 x 236 px affichés à 256 px CSS, donc agrandis 2 fois sur écran DPR 2 (`lothe-portrait`, page Cabinet) ; l'index photo dit « ne pas agrandir ». Correction : largeur d'affichage de 160 à 180 px.
11. **F3-2** · Tarif horaire de 110 € non daté (page Honoraires) : repris fidèlement avec les services couverts, donc conservé ; à faire confirmer par le cabinet avant toute mise en ligne réelle.
12. **F3-3** · Aucun téléphone ni lien d'appel, alors que c'est le parcours prioritaire (§ 8). C'est conforme au dossier (site : 0472/43.63.43 ; BCE : 0472 43 16 06, en conflit) : ne rien inventer, faire trancher par le cabinet. Pas de correction pour le réviseur.

## Ce qui est bien (à ne pas casser)

1. Le rôle : liste lisible, article « le » / « la » juste, hauteur du `h1` réservée (CLS 0, aucun saut de 320 à 1440), rendu complet sans JS et en mouvement réduit.
2. La déontologie du texte : mise en garde de confidentialité au-dessus du bouton, `mailto` sans envoi, « peut prendre en charge » au lieu de la promesse du site client, chiffre comparatif « l'un des 6 avocats » retiré, SAJ/SPJ corrigés, mentions avec BCE, barreau et assureur.
3. La solidité : 0 violation axe, 0 erreur console, 0 lien ou ancre morts, cibles principales d'au moins 44 px, menu mobile avec adresse et e-mail.
