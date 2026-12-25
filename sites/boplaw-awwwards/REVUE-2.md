# Revue awwwards · Boplaw Avocats · passe 2

Verdict : **PUBLIABLE** (F0 0 · F1 0 · F2 0 · F3 4)

Lecture en une ligne de l'idée du site : le nom, puis chaque titre de page, est coupé par un trait horizontal, blanc sur bleu au-dessus, bleu sur blanc au-dessous.

## Scores /10

- Design : 7,5. La coupe est tenue sur l'accueil, les titres de page, le pied, la 404 et l'image de partage.
- Usabilité : 8,5. Téléphone au premier écran aux onze tailles mesurées ; adresse visible à 320x640 (497-523 px) ; ancres à 16 px du haut.
- Créativité : 7. Une seule idée, bien exploitée ; listes et fiches classiques.
- Contenu : 8. Faits rattachés aux sources ; la phrase d'accueil et le bloc des tarifs sont corrigés.
- Technique : 9. 7 pages à 320, 390, 1024, 1440 : 0 erreur console, 0 débordement, 0 violation axe, un h1 par page ; 0 lien interne ou ancre morte.

## Corrections de la passe 1 (REVISION-1.md)

| Id | État | Preuve |
|---|---|---|
| F1-1 phrase d'accueil | corrigé | `cible/ecran-320.png`, planche accueil `m-01-hero` : trois groupes séparés par « ; » |
| F1-2 conditions des tarifs | corrigé | `cible/honoraires.txt` : barème au-dessus des montants, forfait, première consultation et provisions dessous, « peut varier » ; 65, 90, 110 à 150, 50 euros conformes au texte source |
| F2-1 pénal sur la fiche | corrigé | « Droit pénal » dans les matières de Me Dassonville (`cible/cabinet.txt`), lien réciproque depuis la section ; point à confirmer par le cabinet (`RAPPORT.md:34`) |
| F2-2 adresse à 320x640 | corrigé | adresse 497-523 px à 320x640, 510-537 à 360x640, 574-601 à 390x844 ; phrase à 17 px |
| F2-3 cibles 44 px | corrigé | à 390 et 320, seuls restent sous 44 px les liens de prose (« honoraires », code de déontologie, e-mail dans le paragraphe vie privée), 24 px au moins |

## Contrôles

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE, « à juger » ni « montant sur » ; liens avocats.be en 200 ; polices tierces 0.
- Grep § 9 sur `dist/boplaw/awwwards/` : aucune occurrence.
- Couples avocat ↔ matière : seul changement depuis la passe 1 (vérifiée sur les 10 matières), le pénal de Me Dassonville, sourcé par l'annuaire.
- Mentions § 7 : dénomination, forme, adresse, BCE, TVA, `tel:`, `mailto:`, 4 avocats avec barreau, deux Ordres, code, RGPD.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé, URL inchangée, `noscript` avec téléphone et e-mail ; avec JS, `mailto:` encodé (« Zoé & fils » intact), aucun message « envoyé ».
- Pied : mention, logo KYW et `noindex` sur les 7 pages.
- Captures : accueil, matières, 404 (QA) ; cabinet, honoraires, rendez-vous, mentions, navigation au repos (`.shots-boplaw-awwwards-revue2/cible/`). Les traits sur « MATIÈRES » dans les frames de transition disparaissent au repos (`cible/nav-matieres.png`).
- Audit : la phrase répétée quatre fois est l'intitulé des quatre fiches ; `sitemap-index.xml` existe dans `dist/`. Pas de défaut.

## Findings (restes de la passe 1, hors du périmètre de la révision ; aucun ne bloque)

**F3-1 · SEO · `src/pages/index.astro:14` et `matieres.astro:8`** : la méta description de l'accueil omet « commercial » ; celle des matières en cite six sur dix sans le signaler. Correction : ajouter « commercial » à l'accueil, et « notamment » ou les quatre manquantes sur les matières.

**F3-2 · français · `src/pages/mentions.astro:19`** : « Les responsables du traitement sont Maîtres …, pour le cabinet. » est bancal. Les quatre noms viennent de la politique de confidentialité du cabinet. Correction : « Pour le cabinet, les responsables du traitement sont Maîtres … ».

**F3-3 · survol · en-tête** : « 081 23 05 02 » ne réagit pas au survol (`home/report.json`, `hover.noHoverChange` : h-04).

**F3-4 · fraîcheur · `donnees.json` `a_verifier`** : « Les pratiques du commerce » est un intitulé ancien, repris du cabinet : à signaler, sans changer le site.

Hors périmètre : la mention du pied partagé `packages/kyw-footer` est en 12 px (§ 8 : 17 px), à traiter dans le paquet.

## Ce qui est bien (à ne pas casser)

1. La coupe BOPLAW, lisible sur ses deux moitiés et immobile au repos.
2. La liste des matières avec les avocats en regard et des ancres justes.
3. La retenue du contenu : rien d'inventé, montants sur la seule page Honoraires, formulaire qui n'envoie rien lui-même.
