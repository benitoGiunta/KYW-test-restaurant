# Revue legacy · Goisse-Lamal & Associés · passe 2

Verdict : PUBLIABLE

Les 4 corrections annoncées par REVISION-1 sont en place. 0 F0, 0 F1, 0 F2. Il reste 12 F3 (9 de la passe 1, non traités, et 3 nouveaux).

Lecture en une ligne de l'idée du site : le cabinet rural se lit comme un plan cadastral, où chaque matière est une parcelle et le bail à ferme la plus grande.

Scores /10 :
- Design 7 : mosaïque propre au cabinet ; pages intérieures sobres et très semblables.
- Usabilité 8 : nom, téléphone et « Menu » tiennent dans un en-tête de 73 px de 320 à 1100 px.
- Créativité 6,5 : une idée forte sur l'accueil, reprise en repère sur les pages matière.
- Contenu 8,5 : couples avocat / matière égaux à `donnees.json` (7 matières, 0 écart), vie privée complétée d'après la source.
- Technique 9 : 21 pages à 1440, 1024, 390 et 320 px (84 cas), 0 violation axe, 0 erreur console ou requête, 0 débordement, 0 titre rogné ; 48 liens internes, 0 mort.

## Corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 Mentions, protection des données | fait | `cible/mentions-1440.png` : responsable, adresse, BCE 0632.719.320, `mailto:`, puis lien vie privée |
| F1-1 nom du cabinet sous 640 px | fait | mesure de l'en-tête de 320 à 1100 px ; `cible/planche-mobile.png`, `cible/planche-barre.png` ; « Goisse-/Lamal » à 320 px |
| F2-1 bloc à un seul avocat | fait | `cible/planif-1440.png` : nom en tête, lien vers la fiche, 7 matières conformes |
| F2-2 vie privée | fait | `cible/vieprivee-1440.png` comparée aux sections I à V de la source ; rien d'ajouté, la loi de 1993 n'est pas reprise |

Les captures `cible/` sont dans `.shots-goisse-lamal-legacy-revue2/`.

## Contrôles
- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE ni « à juger ». Code de déontologie et aide juridique répondent 200.
- Grep § 9 : « experts » et « expertises » viennent de la page Honoraires du cabinet ; « 10 ans » est la durée de conservation publiée dans sa politique de vie privée. Aucun manquement. Aucune note de travail.
- Audit (0 FAIL, 6 WARN) : les deux phrases répétées sont des listes de noms ; le sitemap existe (`sitemap-index.xml`).
- Formulaire : `contact.astro` n'a pas changé depuis la passe 1 ; bouton désactivé dans le HTML, mise en garde présente. L'envoi n'a pas été rejoué.
- Mention maquette et `noindex` sur les 21 pages.
- sloplint `--render` sur 20 URL : 0 FAIL, 4 REFLEX, 10 WARN, 34 WAIVED.

## Findings

### F0, F1, F2
Aucun.

### F3 (finition), nouveaux
- **F3-10** · pages Droit civil, familial, pénal et réel immobilier : sloplint REFLEX 77, « Les avocats de cette matière » occupe la moitié de la largeur (`cible/familial-1440.png`, `page.css:127`). Le « 0 REFLEX » de `RAPPORT.md` ne couvrait pas ces routes. Correction : élargir la liste à deux avocats (portrait et texte côte à côte).
- **F3-11** · `avocat-politique-de-confidentialite/index.astro:31-32` : « Hors les interventions de tiers…, il ne transmet… vos données sans votre consentement » suit le paragraphe sur la transmission aux autorités et semble le contredire. Mettre ce paragraphe avant, comme dans la source.
- **F3-12** · pied KYW : mention et « Réalisé par » à 12 px (`kyw-footer__note`), sous les 17 px du § 8 ; tout le reste du site est à 17 px ou plus. Surcharger depuis le site, sans toucher au paquet.

### F3 de la passe 1, toujours présents
- F3-1 parcelle courante peu marquée sur les pages matière.
- F3-2 `honoraires.astro:12`, phrase sur l'orientation du cabinet peu claire.
- F3-3 `honoraires.astro:20`, « Maître » au lieu de « Me ».
- F3-4 `equipe/[slug].astro:8`, méta « fondateur du cabinet à Namur chez ».
- F3-5 description de 44 caractères (Droit civil), titre de 71 caractères (Planification).
- F3-6 `contact.astro:13-17`, écarts inégaux entre les champs.
- F3-7 `contact.astro:22`, `<noscript>` sans téléphone ni e-mail (le § 4 les attend ; ils sont affichés à la ligne juste au-dessus, donc visibles sans JavaScript).
- F3-8 césure « patri-moniale » sur la mosaïque à 390 px.
- F3-9 `site.ts:32,36`, « Facultés Notre-Dame de la Paix à Namur, à Leuven et à Louvain-la-Neuve » ambigu.

## Ce qui est bien (à ne pas casser)
1. La mosaïque cadastrale, qui tient de 320 à 1440 px et sert aussi de repère sur les pages matière.
2. L'en-tête mobile : nom, numéro et « Menu » sur une seule rangée, sans débordement.
3. La page Mentions complète et des textes dans les mots du cabinet, sans chiffre d'argument ni « spécialisé ».
