# Revue legacy · Toque & Chez Vous · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une page unique sombre (brun-noir, rose saumon, serif gras) qui vend un chef privé à domicile, hero photo de sauce versée, un seul appel à l'action répété, le devis.
Scores /10 :
- Design 8 : desktop inchangé et cohérent (`home/d-01-hero.png`) ; à 390 et 768 px les sections Prestations, Salle et Devis sont désormais pleine largeur, sans colonne vide (`rel/planche-r3-390.png`, `rel/planche-r3-768.png`).
- Usabilité 8 : titres lisibles à toutes les largeurs (mesure ci-dessous), 0 cible de moins de 24 px à 390/768/1024/1440, 12 arrêts clavier sans focus invisible (QA-revue2), CTA devis répété.
- Créativité 6 : parti pris net mais mises en page de section attendues (titre à gauche, liste à droite, chiffres romains I. II. III. encore présents, F3-2 de la passe 1 non traité) ; legacy sans mouvement, assumé.
- Contenu 8 : 0 fait faux, 0 invention. Balises et JSON-LD ajoutés recoupés avec `donnees.json` : nom, tél. +32 471 79 10 14, e-mail, adresse 13 Chaussée de Dinant 5530 Spontin, URL Fillout identiques ; pas d'horaires (null au dossier, donc non inventés). Citation du chef et « Quentin Dupont » présents au dossier.
- Technique 8 : build OK (QA-revue2, exit 0), 0 erreur console, 0 requête en échec, pas de débordement, canonical/og/twitter/ld+json présents ; reste CLS 0,056 et polices TTF externes (F3).

Méthode : dist (13:02) postérieur à src (13:00), captures QA (13:03) postérieures au dist, réutilisées. Mesures propres par script maison (`.logs/rel2-mes.log`, serveur local port 4617, arrêté) : accueil et `404.html` réelle à 390, 768, 1024, 1440 ; axe-core de node_modules à 390 et 1440 ; CLS x2 ; grep Python sur `dist/.../index.html`. Planches lues : `home/planche.png` (QA), `rel/planche-r3-390.png`, `rel/planche-r3-768.png`.

## Vérification des corrections de REVISION-1
| id | annonce | verdict | preuve propre |
|---|---|---|---|
| F1-1 | corrigé | CONFIRMÉ | largeur h2 = conteneur à 390 px (aucun h2 de section sous 90 % sauf les 3 titres du pied, plafonnés à 282/358 par design) ; à 768 px les h2 font 635 px (plafond de mesure, conteneur 720) contre 219 et 281 avant ; scrollWidth = clientWidth aux 4 largeurs ; aucun h2 rogné (`scrollWidth > clientWidth` faux) ; captures : « Chaque occasion a sa table », « Recevoir ailleurs que chez soi » sur 2 lignes lisibles, `dl.table` pleine largeur. |
| F2-1 | corrigé | CONFIRMÉ | grep `dist/.../index.html` : 0 « lettre espace : », 8 « lettre U+00A0 : », 0 espace avant ; ? ! ; capture 390 : « type de repas : quelques questions » et « mariages : une cuisine » ne commencent plus une ligne par « : ». |
| F2-2 | corrigé | CONFIRMÉ | 0 lien ou bouton de moins de 24 px de haut à 390/768/1024/1440 (accueil) et sur la 404. |
| F2-3 | corrigé | CONFIRMÉ | canonical, og:title/description/url/image (1200x630, `og-1200x630.jpg` 47 Ko, JPEG 1200x630 vérifié), twitter:card, 1 bloc ld+json `CateringService` aux données conformes, sans horaires ; `noindex` conservé. |
| F2-4 | refusé | REFUS ACCEPTÉ | la « 404 » de QA-revue2 est la réponse brute de `serve.mjs` (leçon commune) ; la vraie `404.html` : axe 0 violation à 390 et 1440, 1 h1, `lang=fr`, 0 débordement, 0 cible < 24 px. |

## Findings (aucun F0, F1 ni F2)
- **F3-3 · Landmarks (reste ouvert, moderate)** · `src/components/Chef.astro:13` et `src/components/Nav.astro:8` · axe-core 4.14 à 390 et 1440 : `landmark-no-duplicate-contentinfo` (nœud `blockquote > footer`, le `<footer>` de la citation compte comme second contentinfo avec le pied KYW) et `region` (`.annonce-body`, bandeau hors landmark). Correction : remplacer ce `<footer>` par `<cite>` ou `<p>` ; donner au bandeau un `role="region"` + `aria-label="Annonce"` (ou le placer dans le `header`).
- **F3-5 · CLS desktop 0,056** (seuil 0,05) : mesuré 0,056 aux deux passes (défilement jusqu'à 3000 px). Non traité. Mobile 0,001. Correction : réserver la hauteur du bandeau annonce avant chargement des polices.
- **F3-4 · Polices** : 4 TTF externes (WARN audit, 244 Ko), pas de preload. Non traité. Correction : woff2 locaux + `font-display: swap`.
- **F3-2 · Chiffres romains I. II. III.** devant trois items égaux (Prestations, Formules) : non traité, motif décoratif.
- **F3-7 · Adresse répétée 2x** (WARN audit) : contact et pied de page ; acceptable, à garder une seule fois si le pied est allégé.
- **F3-1, F3-6 · non revérifiés** : 404 nue (mise en page) et favicon blanc ; pas dans la liste de la révision, non mesurés cette passe.
- Hypothèses : canonical sur `kyw-test-restaurant.vercel.app` (suit `Astro.site`) ; `ReserveAction` du JSON-LD pour un formulaire de devis est tolérable, aucun écart avec le dossier.

## Ce qui est bien (à ne pas casser)
1. Hero : photo de sauce, titre et deux boutons dans le premier écran, mobile comme desktop.
2. Sections à 390 et 768 px désormais propres : titres sur 2 lignes lisibles, listes pleine largeur, tél. et e-mail en grand dans le bloc Devis.
3. Contenu fidèle au client : 0 invention, JSON-LD sans horaires inventés, noindex, mention « Maquette KYW… » et logo KYW sur la page et la 404.
