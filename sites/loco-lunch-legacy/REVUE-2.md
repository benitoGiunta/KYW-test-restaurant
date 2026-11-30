# Revue legacy · Loco (Loco Lunch) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : inchangée depuis la passe 1 (menu de comptoir « un peu fou » sur papier crème, titres Ultra noir, bande L-O-C-O du client en signature, carte en trois paliers de prix, téléphone comme seule réservation).

Scores /10 (passe 1 entre parenthèses) :
- Design 7 (7) : rien de changé côté composition ; panneau de menu à 1024 px propre (`rv2-1024-open.png`, scratchpad).
- Usabilité 8 (6) : CTA du bandeau plus jamais coupé (burger jusqu'à 1088 px, CTA visible à 1100 px) ; 0 lien autonome sous 24 px.
- Créativité 6 (6) : inchangé.
- Contenu 8 (7) : procédure inventée retirée ; F3 de texte restants mineurs.
- Technique 9 (8) : 6 pages × 1440 et 390 px : 0 erreur console, 0 requête en échec, 0 violation axe, 0 « à vérifier », 0 débordement ; 133 liens et ressources internes de `dist`, 0 mort.

Méthode : `dist/` (18:36) postérieur à tout `src/` (18:35) ; `QA-revue2.md` et ses planches (18:42) relus, puis mesures ciblées par script maison sur un serveur local (port 4511, arrêté par `kill`) : position du CTA et du burger à 980, 1024, 1040, 1060, 1088, 1100, 1280, 1440 px ; hauteur des liens de `main` et du pied à 1440 px ; axe-core (3 s de repos) + console + requêtes sur 6 pages × 2 largeurs ; ouverture du panneau à 1024 px ; grep de `dist`.

## Vérification des corrections annoncées dans REVISION-1.md

| id | résultat | preuve |
|---|---|---|
| F1-1 burger 60 rem à 68 rem | CONFIRMÉ | `.nav__cta` `display: none` et burger (bord droit 916, 960, 976, 996, 1024 px) à 980, 1024, 1040, 1060, 1088 ; à 1100 px CTA visible (bord droit 1043), 1280 px : 1216, 1440 px : 1376 ; `scrollWidth` = fenêtre partout. À 1024 px le burger s'ouvre (`aria-expanded` false, true, false après Échap) et le bouton « Réserver au 081/24.10.21 » du panneau tient dans la fenêtre (bord droit 960). `page.css:60` et `base.css:26` en 68rem. |
| F1-2 procédure inventée | CONFIRMÉ | `grep "Retrait au comptoir"` : 0 sur les 6 pages ; la page Business dit « Livraison possible. » et « Écrivez-nous à … » (e-mail du dossier). |
| F2-1 cibles 19 px | CONFIRMÉ | liens de `main` et du pied sous 24 px de haut à 1440 px : 0 sur l'accueil, 0 sur Contact (`.lien-seul`, 32 px). |
| F2-2 og:image / twitter:card | CONFIRMÉ | `og:image` (URL absolue `https://kyw-test-restaurant.vercel.app/loco-lunch/legacy/photos/comptoir-1600.webp`, fichier présent, 50 Ko) et `twitter:card summary_large_image` sur les 6 pages ; noindex, mention « Maquette KYW, certaines données sont illustratives » et un logo KYW sur les 6 pages. |

## Écarts entre `QA-revue2.md` et les mesures (non retenus)

- **Axe 404 « color-contrast »** (`.kyw-footer__note`, 4,36 : 1) : mesuré sur la page de repli du serveur de test, pas sur `404.html`. Axe sur `/loco-lunch/legacy/404.html` après 3 s : 0 violation à 1440 et 390 px (le pied de page était passé en `#314044`, ETAT.md). Cible « la page d'accueil » 128 × 20 : lien dans une phrase, exception WCAG 2.5.8, non retenu.
- **Audit FAIL « h3 texte dupliqué »** sur La carte : c'est le nom du plat « T’chin T’chin » (`carte.json:39`), faux positif.
- **WARN audit** : polices ttf/otf (4 par page), « 11 h 00 à 14 h 00 » répété (voir F3-2), pas de `robots.txt` (volontaire pour une maquette noindex), sitemap présent (`sitemap-index.xml`).

## Findings restants (F0 : 0, F1 : 0, F2 : 0, F3 : reportés de la passe 1, non traités par consigne)

**F3-1 · ajout non prouvé** `loco.astro` « le plus près possible de Namur » (le dossier : « le plus près possible ») : toujours présent (1 occurrence dans `dist`).
**F3-2 · répétitions** horaires et « sans faire la file » : inchangés.
**F3-3 · saison en dur** « suggestions d'hiver » (accueil) et « pour cet hiver » (La carte) : toujours présents.
**F3-5 · libellé** « Voir sur la carte » (Contact) vers OpenStreetMap : inchangé (écrire « Voir le plan »).
**F3-6 · étiquette** colonne du pied « Ouvert » : inchangée (écrire « Horaires »).
**F3-4, F3-7, F3-8** (trames à colonnes égales, doublon de CTA à 1440 px, légende « rue de Bruxelles », nom du fichier CSS) : inchangés, sans effet fonctionnel.
**F3-9 (nouveau) · polices** 4 fichiers ttf/otf servis par page (WARN audit) : passer en woff2 si l'outillage le permet ; sans effet mesuré (LCP mobile 820 ms, CLS 0,019 selon `QA-revue2.md`).

## Ce qui est bien (à ne pas casser)
1. La bande L-O-C-O pleine largeur sous le hero et le puits crème sur la photo de comptoir.
2. La carte en trois paliers de prix, 15 plats conformes au dossier.
3. Menu mobile Popover, désormais aussi correct entre 980 et 1088 px ; jour courant marqué ; reveal unique compatible `prefers-reduced-motion`.
