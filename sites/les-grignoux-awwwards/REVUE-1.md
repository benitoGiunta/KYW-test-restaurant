# Revue awwwards · Brasserie Sauvenière (Les Grignoux) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : une brasserie de cinéma racontée comme un générique de film (rubriques « rôle / interprète / suite », carte « Le générique », projecteur de rail qui glisse sur les lignes), sombre, vert acide et crème, typographie Familjen Grotesk très grande.

Méthode : QA-revue1.md (accueil, carte, 404 brute) lu avec ses 3 planches ; dist (12:48) postérieur à src, captures réutilisées. Pages non couvertes par le QA mesurées par script maison (axe-core de node_modules, console, requêtes, balises, débordement, cibles, contraste canvas par nœud texte à 6 positions de défilement, 5 pages x 1440 et 390 px, `404.html` réelle comprise) et captures ciblées (La maison, Venir, 404.html, menu mobile) en planches. Prix : 41 plats de la carte confrontés à donnees.json (nom + prix), 0 écart, aucun prix en trop. Horaires (tableau, 7 lignes) conformes. Serveur propre (port 4871) arrêté par kill du PID noté.

## Scores /10
- Design 7 : identité cohérente et tenue (sombre, vert acide, crème, projecteur de rail), mais de grandes zones noires vides (La maison 1440 px, planche `lg-pl-d-ap`) et seulement deux photos.
- Usabilité 7 : navigation claire, CTA Appeler/Venir dans la flottaison, menu mobile plein écran OK (`aria-expanded` true puis false après Échap), 0 focus invisible (QA) ; texte courant à 14 px et légendes mono à 13 px à 1440 px.
- Créativité 8 : le générique de cinéma est propre au lieu (carte « Le générique », 404 « Rôle / Interprète / Suite », pied « Bon appétit »), pas un gabarit de restaurant.
- Contenu 8 : texte tiré du dossier, 41 prix et horaires exacts, « pas de réservation » respecté, aucune métrique ni avis inventés ; un seul ajout non prouvé (F2-2).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 débordement de page (scrollWidth = fenêtre sur 10 cas), LCP mobile 0,92 s, CLS 0, un seul `h1`, JSON-LD Restaurant avec adresse et horaires, `lang="fr"`, `noindex, nofollow`, mention et logo KYW sur les 5 pages, un seul `<footer>`, 0 contraste sous 4,5:1 (3:1 en grand corps) mesuré sur tous les nœuds texte.

## Findings (par gravité)
Aucun F0 (build OK, 0 fait faux, 0 lien mort : 8 liens internes et externes du dossier cohérents, 5 pages en 200).

**F2-1 · axe `label-content-name-mismatch` (serious, 1 nœud, sur les 5 pages à 1440 px ; absent à 390 px).** `src/components/Header.astro:15` : `aria-label="Sauvenière Les Grignoux, accueil"` contre le texte visible « Sauvenière LES GRIGNOUX » (la virgule et « accueil » rompent la correspondance). Preuve : axe par page dans `.logs/relecteur-mesure.log` et `report.json` du QA (accueil, carte). Correction : retirer `aria-label` (le texte visible suffit) ou le faire commencer par le texte visible exact sans virgule (« Sauvenière Les Grignoux accueil »).

**F2-2 · T-invente léger : « un groupe » (procédure de contact).** `src/pages/reservation.astro:17` : « Pour une question, un groupe ou un événement, écrivez ou appelez. » Le dossier et donnees.json ne disent rien sur les groupes ni sur la privatisation (seulement « pas de réservation »). Correction : « Pour une question, écrivez ou appelez. »

**F2-3 · Corps de texte trop petit en grand écran.** Mesuré à 1440 px sur accueil, carte et Venir : polices les plus fréquentes 14 px (34 nœuds) et 13 px (17 nœuds, mono), y compris plats, descriptions et prix de la carte (`.plat__nom` = `--t-m`, `.plat__desc` = `--t-s`). Sur `d-01-hero` et `d-02-scroll` de la carte, deux lignes lisibles par écran pour une page dont c'est la fonction. Correction : corps 16 à 18 px et lignes de carte ≥ 18 px dès 1280 px (tokens `--t-s`, `--t-m` de `site.css`).

**F2-4 · Pauvreté visuelle et photo de la mauvaise maison.** Seulement 2 photos au dossier : la salle Sauvenière sert deux fois sur l'accueil (hero puis avant « Bon appétit », `m-04-scroll`) ; La maison est illustrée par le Caféo de Namur (légendé honnêtement « Le Caféo, à Namur, autre brasserie du groupe », mais page consacrée à la brasserie liégeoise) ; la carte et Venir n'ont aucune image ; La maison 1440 px laisse de grandes plages noires (`lg-pl-d-ap`, vues 1 et 2). Correction : mettre la photo Sauvenière en tête de La maison et celle du Caféo seulement dans « Le groupe » (déjà le cas) ; remplir les plages vides par la photo Sauvenière recadrée différemment plutôt que de la répéter à l'identique ; photos libres marquées placeholder possibles (dossier § Photos).

**F3-1 · Pas de `robots.txt`** (WARN de l'audit confirmé : absent de `dist/`; le sitemap existe). Page en noindex de toute façon ; ajouter `public/robots.txt` (`Disallow: /`).

**F3-2 · JSON-LD d'horaires partiel.** `Base.astro:28` : seuls les horaires du bar sont structurés (11:00-23:59), la cuisine (12-21/22) est absente ; « 23:59 » pour minuit. Correction : ajouter les créneaux cuisine (ou mention `description`), fin `00:00`.

**F3-3 · `h1` d'accueil contenant le sur-titre.** `index.astro:14` : `<span class="kicker">Brasserie</span>Sauvenière` dans le `h1` ; `textContent` = « BrasserieSauvenière » (sans espace). Sortir le kicker du `h1` ou ajouter une espace insécable.

**F3-4 · Survol par la couleur seule** sur 1 cible de la carte (QA, tableau des survols). Ajouter un soulignement ou un décalage.

## Ce qui est bien (à ne pas casser)
1. Le dispositif « générique » (carte en rôles, projecteur de rail, 404 « Rôle / Interprète / Suite », pied « Bon appétit ») : idée unique, ancrée dans le lieu, cohérente de l'accueil à la 404.
2. Rigueur du contenu : 41 prix et noms exacts, horaires bar et cuisine exacts, « pas de réservation » traité en vraie page « Venez. », aucun avis ou chiffre inventé.
3. Technique propre : 0 console, 0 débordement, LCP mobile 0,9 s, contraste mesuré partout conforme, mouvement réduit sans texte masqué, menu mobile fonctionnel avec Échap, mention + logo KYW + noindex partout.
