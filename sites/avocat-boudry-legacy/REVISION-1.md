# Révision 1 · avocat-boudry legacy (REVUE-1.md : F0, F1, F2)

12 findings traités : 12 corrigés, 0 refusé, 0 impossible. F3 hors périmètre.
Vérification : build OK (12 pages) ; Playwright sur 8 pages à 320, 390, 768 et 1440 px (débordement, corps, cibles, balises), recherche à 390 px ; 0 erreur console ; sloplint sur `src` 0 FAIL, 1 WARN.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 barème | corrigé | lignes « Total cumulé » min et max comme dans la source, phrase sur le cumul par tranches (`site.ts`, page tarifs) | capture ciblée du tableau |
| F0-1 frais | corrigé | « Frais fixes (loyer, assurances, matériel) : 5 % de l’ensemble des frais » (`site.ts`) | build, mesure des cellules |
| F0-1 débours | corrigé | paragraphe « Débours » tiré de l’art. 4 (page tarifs) | relu contre `site-actuel/textes` |
| F1-1 | corrigé | sous les 150 € il ne reste que la consultation ; ligne « Où rencontrer l’avocat » dans « La manière de travailler », déplacements à 0,50 € / km HTVA ; « Elle a lieu » retiré (`index.astro`) | dist |
| F1-2 | corrigé | soulignement accent permanent, 4 px au survol et au focus (`page.css`) | capture 390 px |
| F1-3 | corrigé | recherche en début de mot, chaque mot cherché ; garde → hébergement, héritage → succession (`Registre.astro`) | garde, héritage, pension, succession : famille seule ; suspension : urbanisme |
| F2-1 | corrigé | finalités, bases, destinataires, conservation, cookies (art. 6 et 8) ; la maquette n’en dépose aucun | aucun `document.cookie` ni `localStorage` dans dist |
| F2-2 | corrigé | section « Paiement, responsabilité, résiliation » (art. 7, 9, 10, 12) | relu contre la source |
| F2-3 | corrigé | première partie de l’art. 13 (aide gratuite, Bureau d’aide juridique, avocats.be) avant la renonciation | dist |
| F2-4 | corrigé | « pourraient » ; « de l’atteinte des objectifs fixés par le client » | dist |
| F2-5 | corrigé | 150 € TVAC, sans obligation, et le reste facturé, au-dessus du formulaire (`contactez-nous.astro`) | dist |
| F2-6 | corrigé | h2 au corps des autres, phrase « Les prestations suivantes et les frais sont facturés selon les conditions » | dist |
| F2-7 | corrigé | canonical, `og:*`, JSON-LD `LegalService` sans horaires (`Base.astro`) ; og:image = logo ; pas de canonical sur la 404 | contrôle sur les 8 pages |
| F2-8 | corrigé | `.cible` sur les deux liens ; en-têtes de tableaux, étiquette et aides à 17 px | aucun texte de `main` sous 17 px, liens ≥ 44 px |

Grep § 9 : les occurrences de « expert », « gagn », « garanti », « réussite » viennent des textes publiés (expert judiciaire, partie qui gagne le procès, garanties d’assurance, honoraire complémentaire) ; aucune promesse.

## À signaler au cabinet
- Art. 13 : la renonciation générale à l’aide juridique est reprise telle quelle ; à faire revoir par le cabinet.
- Politique de vie privée, art. 6 : un alinéa prévoit la transmission à des tiers à des fins publicitaires ; il contredit l’alinéa sur les destinataires et n’est pas repris.
- `ETAT.md` annonce sloplint `--render` sans FAIL, ce que F3-8 conteste (mode `--url`) ; non revérifié ici.
