# Revue legacy · Rive Avocats · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (avant DESIGN.md) : le site d'origine remis en ordre (marine et turquoise, vue de Namur à côté d'un panneau de texte, diagonale du logo en signature) et une avocate joignable en un geste.

Scores /10
- design 7 : hiérarchie et grille propres à 1440 et 390 (planche `home`), mais portraits réduits à 96×120 et pages filles très dépouillées.
- usabilité 8 : téléphone et adresse au premier écran mobile, menu fermé après ancre, cibles du menu à 52 px, 45 cas (9 pages × 320/768/961/1024/1920) sans débordement.
- créativité 5 : la diagonale est la seule idée propre ; attendu pour la variante legacy.
- contenu 6 : fidèle et sobre, mais contact RGPD désigné sans source, section « Famille » des liens perdue, phrases sur le premier rendez-vous faussées.
- technique 8 : 0 erreur console ni requête en échec, LCP mobile 1204 ms et CLS 0 (QA-revue1), 84 Ko de polices réellement chargées ; manquent OG et JSON-LD.

Contrôles : grep déontologie § 9 (seule occurrence « 3% » dans une URL), mention KYW et `noindex` sur les 9 pages, un `h1` par page. Pas de formulaire. Les 1495 Ko de polices et les TTF de l'audit sont un artefact (Google Fonts sert du TTF à un client non navigateur). La violation de contraste « 404 » de QA-revue1 ne se reproduit pas sur `/404.html` du site.

## Findings

### F0
1. **Contact RGPD désigné sans source** (`deontologie`, `T-invente`). `src/pages/politique-de-confidentialite.astro:11` : « Pour exercer vos droits […] écrivez à rosalie.dognies@avocat.be ». Le cabinet ne publie aucun contact RGPD (`donnees.json` : `mentions.rgpd: null`) ; ETAT.md note lui-même « hypothèse ». Même choix arbitraire dans « Contact » de `mentions-legales.astro:14` (Dognies puis Richir, sans Velle, pourtant associée).
   Correction : « écrivez au cabinet, Rue Patenier 52, 5000 Namur, ou à l'avocate qui suit votre dossier » ; dans les Mentions, lister les quatre adresses publiées par le cabinet ou renvoyer au bloc contact, sans en mettre une en avant.

### F1
2. **Section « Famille » des liens utiles absente.** La page d'origine (`site-actuel/textes/formations.txt`) publie « FAMILLE : ASBL Parents and Co'M (https://parentsandcom.be/) ; Médiateurs agréés (https://search-fbcfm.just.fgov.be/cgi-bemed/liste-mediateur.pl?lg=fr) ». `src/data/site.ts:84` n'a que Informations générales, Migration, Jeunesse, Pénal (capture `b.png`, page Liens utiles). La première matière du cabinet perd ses liens.
   Correction : ajouter le groupe « Famille » avec ces deux liens.
3. **Tarif du premier rendez-vous : la condition « sinon » a disparu.** `site.ts:78` : « Le tarif de cet entretien et la convention d'honoraires vous sont communiqués au préalable », pour tous ; le paragraphe suivant (`site.ts:82`) dit qu'il peut être gratuit. Le cabinet écrit « Si cela n'est pas le cas, le tarif […] ». L'étape 3 perd de même « Si vous décidez de continuer avec nous ».
   Correction : remettre la phrase d'aide juridique dans l'étape 2, suivie de « Sinon, le tarif de cet entretien et la convention d'honoraires vous sont communiqués au préalable » ; rétablir la condition à l'étape 3.
4. **Consignes contradictoires sur l'envoi de documents.** Accueil (`site.ts:82`) : « envoyez l'ensemble des documents par e-mail avant le rendez-vous ». Protection des données (ligne 9) : « N'y joignez pas d'informations confidentielles avant que le cabinet vous l'ait demandé ». Une personne à l'aide juridique ne sait pas quoi faire (secret professionnel).
   Correction : « N'y joignez pas d'informations confidentielles, sauf les documents que le cabinet vous demande (notamment pour l'aide juridique totalement gratuite) » ; ajouter près des e-mails du bloc contact « décrivez brièvement l'objet de votre demande ».

### F2
5. **Matières de Violaine Velle incohérentes.** `site.ts:39` omet « Droit des étrangers », que sa bio (même page), l'accueil (`site.ts:63`) et `donnees.json` citent. Correction : l'ajouter à la liste.
6. **Page Hélène Gribomont vide** : une phrase qui répète titre et adresse, portrait de 267×360 px natifs (flou en écran 2x), puis le bloc contact (capture `b.png`). Le dossier dit de ne pas faire de fiche pour elle. Correction : supprimer la page et le lien « Voir la page de Hélène » ; la carte avec e-mail suffit.
7. **Portraits de l'accueil trop petits** : 96×120 px (`page.css:74`) contre environ 190×220 sur le site d'origine (`site-actuel/desktop-pleine-page.png`) ; le visage de J. Richir, en pied, ne se lit pas (planche `home`, d-04 et m-03). Correction : portraits d'au moins 180×225 (grille en colonne : image au-dessus du nom), recadrage sur le visage.
8. **Aide juridique sans renvoi officiel** (déontologie § 6) : aucun lien vers le BAJ ni avocats.be à côté de la mention. Correction : un lien « aide juridique sur avocats.be », sans seuils ni montants.
9. **Liens utiles en double** : « Écoute violences conjugales » (`site.ts:91` et `:111`) et « Centre(s) de prise en charge des violences sexuelles » (`:89` et `:114`, deux URL différentes). Correction : une entrée chacun, numéro 0800 30 030 conservé.
10. **Métadonnées absentes** : aucune balise `og:*`, pas de JSON-LD `LegalService`, pas de canonical (mesuré sur l'accueil servi). Correction : OG avec la vue de Namur, `LegalService` avec nom, adresse, géo et horaires publiés seulement.
11. **Phrase sans verbe** (fiche Gilloteaux, `site.ts:54`) : « […] (droit administratif et droit des étrangers). Recours contre les décisions administratives, séjour, […] ». Correction : « Elle intervient dans les recours contre les décisions administratives, le séjour, […] et le regroupement familial. »

### F3
12. « Notre vision » (menu, h1) et « Notre philosophie » (section d'accueil, `<title>`) désignent la même page : choisir un seul nom.
13. Le bloc contact (adresse, heures) est répété immédiatement par le pied de page sur les 9 pages (planche `home`, d-07, m-06).
14. axe `landmark-no-duplicate-contentinfo` (modéré) sur 9 pages sur 9 : `<footer class="foot">` (`Base.astro:45`) et pied KYW. Passer `.foot` en `div`.
15. À 961 px, le titre du hero tombe sur quatre lignes (`Bienvenue / chez Rive / Avocats`) ; à 768 px, liseré d'un pixel de photo sous la diagonale.
16. `sloplint --url --render` sur l'accueil : 2 FAIL 58 (densité : 151 mots sur un écran, trois blocs de texte avant l'action du hero). La « 0 FAIL » d'ETAT.md ne se reproduit pas.
17. Liens e-mail et `avocats.be` des Mentions : 23 px de haut (cible du § 8 : 44 px).

## À confirmer par le cabinet (rien à afficher sur le site)
- Composition de l'équipe (la page Richir ne cite pas Velle ; Lisa Signore n'apparaît que là).
- Portrait d'Hélène Gribomont : deux photos différentes (accueil 06, page 07) ; la 07 est utilisée.
- Barreau d'inscription (non prouvé, donc absent des Mentions, à juste titre), numéros BCE des autres avocates.
- Droits sur la vue aérienne de Namur (auteur inconnu).
- Lien `http://www.barreaudenamur.be/` : domaine non résolu depuis le bac à sable (502 en https), à vérifier en navigateur.

## Ce qui est bien (à ne pas casser)
1. Hero : panneau marine, vue de Namur, bouton et deux numéros nommés dès le premier écran, à 390 comme à 1440.
2. Matières en lignes reliées aux avocates : lisible, sans grille de cartes, vocabulaire « matières ».
3. Sobriété des faits : aucun avis, chiffre ni « spécialiste » ; initiales pour les avocates sans portrait ; Gilloteaux présentée comme juriste.
