# Revue legacy · Brasserie 126 · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : inchangée depuis la passe 1, une page nuit marine et rose qui répond en questions (cuisine, terrasse, soirées, horaires) autour d'une seule photo en duotone ; la passe 1 a assaini le texte, mais la révision a déséquilibré l'accroche.

Méthode : dist (08:54) postérieur à `src/` (08:51), QA-revue2 et planches (08:57) postérieures au dist, donc réutilisés ; planches home et 404 lues, `d-01-hero` et `d-04-scroll` ouvertes ; capture ciblée hero à 1920 (`rev2-b126-hero-1920.png` du scratchpad) ; script maison (axe-core complet, console, requêtes, débordement, cibles < 24 px, h1, JSON-LD) sur accueil, `/privacy/` et `/404.html` réels à 1440, 390, 360 ; 3 horloges ; reduced-motion ; menu mobile tactile ; texte du dist confronté à `donnees.json` et `dossier.md`. Serveur propre port 4771 (PID 4329), arrêté par `kill`. Non faits : capture visuelle de `/privacy/` (mesures seules), badge « C'est le moment » sous horloge un mardi (sélecteur non concluant, le jour courant est bon aux 3 horloges).

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constat | résultat |
|---|---|---|---|
| F1-1 | formules retirées | dist : « Au chalet, au fond de la terrasse. », « Au chalet. », « Des suggestions changent chaque semaine. » présents ; « Au bar », « belle soirée », « bouge au fil » absents. Reste « Cocktails : Au chalet, les soirs d'événement. » (`site.ts:33`) : le dossier dit seulement « cocktails, tapas » au chalet ; hypothèse reconnue dans REVISION mais non marquée sur la page | corrigé en partie, voir F2-A |
| F2-1 | mention « À confirmer avec la maison » | présente et marquée en pointillé (`d-04-scroll`, `m-03-scroll`) ; formulation lourde (voir F3-A) | corrigé |
| F2-2 | décision orchestrateur | inchangé : faillite SRL GODELFRAY (06/03/2026) à confirmer avant diffusion | reste ouvert, voir F2-C |
| F2-3 | `<footer>` → `<aside>` | 1 seul `<footer>` par page ; axe : 0 violation sur accueil, privacy, 404 à 1440, 390 (360 accueil) | corrigé |
| F2-4 | terrasse en bande basse | 747 x 320 à 1440 (avant 748 x 560), libellé « Photo de la terrasse à fournir » lisible en 16 px (`d-04-scroll`, `m-04-scroll`) ; 0 débordement | corrigé |
| F2-5 | canonical, og, JSON-LD | accueil : 1 `ld+json` valide (Restaurant, adresse, téléphone, e-mail, 11 plages horaires conformes à `donnees.json`, sameAs Facebook, hasMap), canonical, og:image (fichier présent dans dist), og:url ; `noindex` conservé ; JSON-LD absent de privacy et 404 (normal) | corrigé |
| F2-6 | photo réduite | 992 x 416 à 1440 et 1920, rapport d'agrandissement ~1,17 : net. Mais composition déséquilibrée, voir F2-B | corrigé, effet de bord |

## Scores /10
- Design 5 : lisibilité et typographie intactes, mais le hero 1440/1920 laisse un vide de ~320 px à droite et ~200 px entre photo et titre (`d-01-hero`, capture 1920) ; la photo flotte à gauche sans raison.
- Usabilité 8 : jour courant juste (dimanche, mardi, lundi), menu popover s'ouvre (4 liens de 48 px) et se ferme au clic (`#terrasse`), 0 texte à opacité 0 en reduced-motion, 0 débordement à 360, 390, 768 (sw = 768), 1440, 1920.
- Créativité 5 : inchangé, la voix « question-réponse » reste le seul parti pris ; trio de colonnes égales « soirées ».
- Contenu 6 : faits exacts (adresse, téléphone, e-mail, horaires, Facebook, Maps), un invention résiduelle non marquée (Cocktails), carte toujours à fournir (marqué).
- Technique 9 : 0 erreur console, 0 requête en échec, axe 0 sur 3 pages, LCP 376 ms bureau et 756 ms mobile, CLS 0, JSON-LD et canonical en place.

## Findings

### F2 mineur
- **F2-A T-invente non marqué · « Cocktails : Au chalet, les soirs d'événement. »** (`src/data/site.ts:33`). « Les soirs d'événement » n'est pas dans le dossier (ligne 17 : « cocktails, tapas (site actuel) », sans condition). REVISION-1 reconnaît l'hypothèse mais la page l'affiche comme un fait, sans marque illustrative. Correction : « Au chalet. » (comme Cocktails et tapas du trio) ou marquer la phrase en illustratif/à confirmer comme les autres.
- **F2-B Hero déséquilibré à 1440 et 1920** (effet de la correction F2-6, `page.css` `.hero__photo` max 62 rem x 26 rem, alignée à gauche). `d-01-hero.png` : photo x 64 à 1056 sur une page de 1440, vide à droite (320 px) et grand trou nuit entre la photo (y 505) et le titre (y 730) ; à 1920 la photo reste collée au bord gauche du conteneur. La révision l'avait signalé comme réserve. Correction : centrer la photo ou la faire déborder à droite (alignement `justify-self: end` avec le CTA en regard), ou réduire la hauteur du hero pour rapprocher titre et photo ; garder le rapport d'agrandissement ≤ 1,2.
- **F2-C Activité de l'établissement (reporté de F2-2).** Dossier : faillite de la SRL GODELFRAY ouverte le 06/03/2026, à confirmer avant tout développement ; le site parle toujours au présent. Pas de correction de code : décision orchestrateur avant toute publication (`RAPPORT.md:26`).

### F3 finition
- **F3-A** La mention pointillée du non-stop est lourde : « À confirmer avec la maison : les horaires d'ouverture affichés ne couvrent pas tous les jours. » (m-03-scroll, 4 lignes pointillées). Raccourcir : « À confirmer avec la maison. ».
- **F3-B (reporté F3-1)** `/privacy/` : « Retour à l'accueil » 127 x 22 px à 1440 et 390 (mesuré) ; classe `.link` (`privacy.astro`).
- **F3-C (reporté F3-5)** Colophon : « Photographie : site d'origine (851 x 315 px, à remplacer par une prise de vue plus grande) » est une note de production visible au visiteur, et figure aussi sur `/privacy/` sans photo ; la limiter à l'accueil et retirer la mention de taille.
- **F3-D (reportés F3-2, F3-3, F3-4)** Décalage de la ligne du jour, STUDIO126 et KARAOKE126 non expliqués, trio de colonnes égales : non traités (hors liste de révision), inchangés.
- **F3-E Page `/privacy/` orpheline** : `grep privacy dist/brasserie-126/legacy/index.html` = 0 lien ; la page existe (axe 0, noindex, mention, logo) mais aucun visiteur n'y accède, ce qui explique aussi qu'elle ne soit pas capturée par l'agent captures. Correction : lien « Confidentialité » dans le `Colophon` (accueil et privacy) ou suppression de la page.

## Écarts du QA écartés (ne pas corriger)
- « 404 » du QA (axe `color-contrast` 2 nœuds, lien 128 x 20) : réponse brute de `serve.mjs` (page de l'index « Refontes de sites » visible dans la planche). `/404.html` réel : axe 0, h1, lang, noindex, pied KYW, aucune cible < 24 px.
- WARN sitemap/robots, polices ttf, phrase répétée 5 fois (tableau d'horaires) : faux positifs connus (`sitemap-index.xml` et `sitemap-0.xml` présents).
- `skipLinkFirst: false` : faux positif connu ; QA « clavier : 12 arrêts », 0 focus invisible.

## Contrôles passés
Build OK (QA) ; 0 erreur console ; 0 requête en échec ; 0 lien mort connu (tel, mailto, Maps, Facebook, ancres : ancre `#terrasse` testée) ; 0 débordement à 360, 390, 768, 1440, 1920 ; axe 0 violation sur accueil, privacy, 404 ; mention « Maquette KYW, certaines données sont illustratives », 1 logo `kyw-signature` et `noindex` sur les 3 pages ; `lang="fr"`, un seul h1, JSON-LD valide.

## Ce qui est bien (à ne pas casser)
1. Titres-questions en Mona Sans large et CTA rose « Réserver au 0478 60 75 05 » visibles sans défiler, bureau et mobile.
2. Tableau des horaires avec jour courant signalé (dimanche, mardi, lundi testés) et heures en chasse fixe.
3. Données structurées complètes et conformes (JSON-LD Restaurant, canonical, og:image) sans toucher au `noindex`, et libellés de placeholder désormais lisibles (« Photo de la terrasse à fournir »).
