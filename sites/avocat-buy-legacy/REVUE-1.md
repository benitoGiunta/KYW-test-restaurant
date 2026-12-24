# Revue legacy · Julien Buy, avocat fiscaliste · passe 1

Verdict : A_CORRIGER (0 F0, 3 F1, 6 F2, 5 F3)

Lecture en une ligne de l'idée du site : la carte de visite éditoriale d'un fiscaliste qui publie et enseigne : son visage, un cartouche qui mord la photo, puis des listes réglées (matières, honoraires, publications).

Scores /10 (auto-notation) :
- Design 7 : hero net à 768, 1024, 1440 et 1920 (w-*.png), système typographique tenu ; les pages intérieures sont des listes au même gabarit, closes par le même bloc.
- Usabilité 7 : appel et rendez-vous dès le premier écran mobile, menu et formulaire fonctionnels ; rangées cliquables sans signe, deux numéros sous un même libellé.
- Créativité 5 : un seul geste (le cartouche), le reste est sobre et attendu.
- Contenu 7 : faits conformes au dossier ; descriptions de matières faibles par endroits.
- Technique 8 : 0 erreur console, 0 lien interne mort, 0 débordement de 320 à 1920, axe sans violation serious ; CLS mobile 0,092 sur À propos, pas de JSON-LD.

Contrôles faits : build OK (QA-revue1) ; 10 pages à 1440, 390 et 320 (axe, console, débordement, h1, lang) ; menu, Échap, lien d'évitement, formulaire vide puis rempli ; CLS et LCP sous CPU x4 et réseau lent, 2 passes. Grep déontologie § 9 : aucune occurrence. Mise en garde du formulaire présente au-dessus du bouton. Mention KYW, logo et noindex présents. Honoraires conformes à `site-actuel/textes/honoraires.txt`. Sloplint non revérifié (rendu impossible hors serveur ; les FAIL statiques viennent du CSS non lu).

## Findings

### F1

1. **R1 · F1 · deontologie (précaution)** · `src/pages/index.astro:51`, photo `entretien`.
   Preuve : home/m-04-scroll.png et d-05 : une femme non identifiée, visage de profil, en rendez-vous avec Me Buy, posée à côté de « La première réunion [...] coûte 125 € ». Elle se lit comme une cliente reconnaissable (déontologie § 2.2 et § 4). Aucun consentement au dossier. Manquement non établi (la photo vient du site du cabinet), d'où F1 et non F0.
   Correction : remplacer par `05-julien-buy-entretien.jpg` (personne de dos) ou `06-mains-clavier.jpg`.

2. **R2 · F1 · contenu** · `src/pages/index.astro:23`.
   Preuve : sur l'accueil, le bandeau donne « Téléphone +32 497 26 64 83 » ; plus bas, « Prendre rendez-vous » donne « GSM +32 497 26 64 83 » et « Téléphone +32 81 40 79 40 ». Même libellé, deux numéros. Le bandeau montre aussi la seule adresse principale, déjà écrite dans le cartouche juste au-dessus.
   Correction : libeller « GSM » (ou afficher les deux numéros), ou supprimer le bandeau, redondant avec le cartouche, le bloc rendez-vous et le pied.

3. **R3 · F1 · texte** · `src/data/site.ts:34,36,41`, accueil et Matières.
   Preuve (matieres-preferentielles-1440 et -390) : « Dossiers de consultance. » sert de description identique à « Régularisation fiscale » et à « Fiscalité des droits d'auteurs » et n'explique rien. « Ces problèmes peuvent aussi être traités par Me Buy. » ouvre une rubrique sans antécédent : quels problèmes ?
   Correction : supprimer les deux descriptions vides (le titre et la liste suffisent) ; écrire « Les litiges de bail et de roulage et les conflits entre actionnaires peuvent aussi être traités par Me Buy. » en vérifiant la portée contre `donnees.json` (la source ne dit « aussi » que pour le bail commercial et les actionnaires), ou retirer la phrase.

### F2

4. **R4 · F2 · usabilité** · `.rangs li > a` (`src/styles/page.css:90`), accueil.
   Preuve : home/m-03-scroll.png et m-04 : les rangées des matières et de « Écrire, enseigner » sont des liens, mais au repos rien ne le dit (ni soulignement ni flèche) ; le seul signe est un fond au survol, inexistant au toucher.
   Correction : souligner le titre de rangée ou ajouter une flèche.

5. **R5 · F2 · design** · `src/components/RendezVous.astro:16`.
   Preuve : la même photo « au téléphone » ferme accueil, À propos, Matières, Publications, Honoraires, Séminaires et Actualités, et revient sur Contact (pd1.png, pd2.png), alors que les photos `05` et `06` ne sont pas utilisées.
   Correction : ne la garder que sur l'accueil et Contact, ou varier.

6. **R6 · F2 · performance / RGPD** · `src/layouts/Base.astro` (Google Fonts).
   Preuve : CLS mobile 0,092 sur `a-propos-de-nous/` en 2 passes (source : `section.scinde` et sa photo à ~2,3 s), seuil 0,05. Les polices viennent de Google (IP des visiteurs transmise), ce que les mentions ne disent pas.
   Correction : auto-héberger les deux woff2 (~250 Ko), les précharger, police de repli à métriques ajustées.

7. **R7 · F2 · mentions** · `src/pages/mentions-legales.astro:14`.
   Preuve : « AVOCATS.BE » et « code de déontologie » pointent tous deux vers `https://avocats.be` ; le lien n'ouvre pas le code (déontologie § 7).
   Correction : URL de la page du code sur avocats.be, vérifiée ; sinon retirer le lien du libellé « code de déontologie ».

8. **R8 · F2 · SEO** · toutes les pages.
   Preuve : 0 `application/ld+json`, 0 `og:image` sur les 10 pages.
   Correction : JSON-LD `LegalService` (nom, les deux adresses, téléphones, e-mail, horaires du dossier, rien d'autre) et une image OG tirée du portrait.

9. **R9 · F2 · usabilité** · `src/pages/news.astro`.
   Preuve : news-1440 : 17 titres d'articles, aucun cliquable ; un seul lien global en fin de liste.
   Correction : lier chaque titre à son article quand l'URL existe sur avocat-buy.be ; sinon placer le lien global avant la liste en disant que les articles se lisent sur le site actuel.

### F3

10. **R10 · F3** · axe `landmark-no-duplicate-contentinfo` sur les 10 pages (`.pied` et pied KYW) : passer le pied du site en `div` ou dans un seul `footer`.
11. **R11 · F3** · `404.html` : « Accueil » porte `aria-current="page"` (le `path` vide vaut l'accueil).
12. **R12 · F3** · `src/pages/contact.astro:34` : le placeholder « 081 00 00 00 » est un faux numéro ; le retirer.
13. **R13 · F3** · Typographie : « droits d'auteurs » (usage : « droits d'auteur », déjà écrit ainsi sur Actualités) ; guillemets anglais sur deux références de Publications à côté des « » des autres.
14. **R14 · F3** · `mentions-legales-390` : le lien « code de déontologie » (cible 44 px en ligne) écarte les lignes du paragraphe.

## Notes et hypothèses (hors findings)
- « Avocat fiscaliste » est la dénomination du cabinet : gardée ; aucun « spécialiste » ni « expert » sur le site.
- « Conférence CBC Banque et UCM » (Séminaires) est un intitulé factuel, non lu comme une publicité pour un tiers ; le retirer si le porteur veut la lecture stricte du § 2.8.
- Actualités : 3 articles du site actuel ne sont pas repris (13/07/2023 ×2, « Délai de réclamation d'un an » du 29/03/2023), sans doute pour leur ton ; acceptable.
- Le taux daté « En 2025 » est repris tel quel : à faire actualiser par le cabinet.
- La 404 en `color-contrast` de QA-revue1 n'est pas celle du site (`404.html` du site : aucune violation de contraste).

## Ce qui est bien
1. Aucun fait inventé : honoraires, parcours, publications et coordonnées suivent le dossier ; les mentions portent le BCE et la TVA.
2. Le hero : vraie photo, cartouche lisible, appel et rendez-vous immédiats, tenu de 390 à 1920.
3. Le formulaire : mise en garde avant le bouton, erreurs claires avec focus, message honnête « Rien n'a encore été envoyé ».
