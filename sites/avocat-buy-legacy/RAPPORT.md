# Me Julien Buy · variante legacy · 24/12/2026

## 1. Approche conservée vs site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Type | multi-pages | multi-pages, mêmes routes |
| Hero | photo et titre sur la photo | Poster conservé, titre sur cartouche de papier |
| Nav | mât centré | mât centré et rangée de liens ; menu Popover sous 60rem |
| Matières | pages et carrousel | sommaire en rangs |
| Couleurs | blanc, or, rouge-orangé, balance | papier chaud, encre, vert de focus ; logo à balance retiré |

## 2. Axes traités
Voir AUDIT.md : lisibilité du hero (cartouche), coordonnées cohérentes, mentions avec BCE, mise en garde du formulaire, clichés retirés, mobile. Non traité : polices chargées depuis Google Fonts (non auto-hébergées ; l'audit signale du TTF).

## 3. Sloplint
Avant : 80 FAIL, 17 REFLEX. Après (9 URL, rendu) : 0 FAIL, 0 REFLEX, 2 WARN « kept » dismissed (le « avant » est un fichier local non rejoué ; liens, routes, mailto et tel contrôlés à la main). Waivés : 59, 77, 44c, 78. 3 lignes REJECTED sur 78 : pages où la règle ne se déclenche pas, sans effet. Build : OK (10 pages).

QA phase 3, corrigé : mentions légales éclatées (le style des rangs cliquables s'appliquait aux liens dans le texte), téléphone des mentions en lien tel:, bord des champs sous 3:1, deux ou trois liens repliés à 320px, nom accessible du mât différent du texte visible. Faux positifs : cadres photo et logo KYW vides sur les captures pleine page (chargement différé, vérifié en défilant) ; contraste 4,36:1 de la « 404 » de l'agent captures (404 racine générique, hors site).

## 4. Reviews
Hero review : fix, 3 findings, 3 résolus (auto-notation). Finish review : auto-notation, aucun outil de sous-agent ; verdict fix (points ci-dessus), résolus. Jury non lancé.

## 5. Faits manquants et contrôle déontologique
Placeholders : aucun. Seule mention illustrative : celle du pied KYW. Non publiés faute de source : aide juridique, langues, assurance RC, accès. SRL BUY AVOCATS non citée. Lien « code de déontologie » vers l'accueil d'avocats.be (URL exacte non vérifiée). Profil AVOCATS.BE non consulté. Séminaires : liste partielle. Actualités : trois titres polémiques retirés.
Grep du § 9 sur dist/avocat-buy/legacy/ : aucune occurrence. noindex et mention sur les 10 pages.

## 6. Demande de matériel
Photos du client suffisantes (4). La plus utile : la façade ou l'entrée du cabinet de la rue Henri Lemaître, 1800 x 1200, pour la page Contact. Aussi : source de l'aide juridique, des langues et de l'assurance si le cabinet souhaite les afficher.

## 7. Leçon structurelle
Voir data/usage/avocats-1/lecons-proposees/avocat-buy.md.
