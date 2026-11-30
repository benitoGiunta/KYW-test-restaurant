# Revue awwwards · The Royal Snail (La Table du Royal Snail) · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 3 F3)

Lecture en une ligne de l'idée du site : un restaurant d'hôtel vu par un hublot, nuit d'encre et bleu piscine, titre typographique, photos dans des cercles à anneau ambré, rideau-iris entre les pages.

Scores /10
- Design 8 : identité inchangée et cohérente ; en-tête mobile désormais lisible (planches m-home, m-carte, m-resa) ; à 1440 px l'en-tête en `difference` chevauche encore le contenu (F2-A).
- Usabilité 8 : 0 cible < 24 px sur 25 cas, bande de /histoire/ focusable au clavier (Tab : bande atteinte, anneau visible), CTA téléphone / réservation partout.
- Créativité 8 : iris, anneau ambré, rideau (QA-revue2, d-90) ; signature conservée en mobile.
- Contenu 8 : inventions de la passe 1 retirées (voir vérifications) ; reste un point de procédure (F3-A).
- Technique 9 : build OK (dist 22:01 postérieur à src), 25 cas (5 pages dont 404.html réelle x 1440/1024/768/390/360) : axe complet 0 violation, 0 erreur console, 0 requête en échec, scrollWidth = fenêtre partout, 1 h1, lang fr, noindex, mention, 1 logo KYW, 1 contentinfo, JSON-LD présent ; LCP mobile 1,07 s, CLS 0 (QA-revue2) ; reduced-motion : 0 texte caché sur 4 pages x 2 largeurs, iris absent.

## Vérification des corrections de REVISION-1
- F1-1 (en-tête mobile) : CORRIGÉ. Mesure à 360, 390, 768 : `mix-blend-mode: normal`, fond rgb(10 59 66 / .94). Planches m-home-1..5, m-histoire, m-carte, m-resa (390 px, après défilement) : titres et photos ne traversent plus logo ni « Appeler ». Non corrigé à 1024 et 1440 (voir F2-A, le réviseur le dit « inchangé »).
- F1-2 (bande /histoire/) : CORRIGÉ. `role=region`, `aria-label="Photos de la maison"`, tabindex 0 ; axe 0 violation à 390 ; Tab atteint la bande avec anneau de focus. Le scroller n'existe qu'à 768 et moins.
- F1-3 (inventions) : CORRIGÉ. Grep dist : 0 « rez-de-chauss », « prévenez », « Midi et soir ». Texte de l'accueil : « Le restaurant se trouve dans l'hôtel The Royal Snail. Les beaux jours, la terrasse en bois ouvre sur la piscine. » ; légende « Le point ambré signale une sélection ». Réserve : « murs végétaux » subsiste dans l'alt de la photo 03 (index.html), mais il reprend le `sujet` de photos/index.json : conforme, non retenu. Le grep annoncé « 0 occurrence de murs végétaux » est donc inexact pour l'alt, sans conséquence.
- F2-1 (« par personne ») : CORRIGÉ. site.css:93 ; planche m-home-3 / capture m-02 : « 30 € par personne » lisible.
- F2-2 : refusé à raison (404.html réelle : 0 violation axe ; la violation du QA-revue2 vient de la réponse brute de serve.mjs).
- F2-3 : CORRIGÉ. « Horaires relevés le 30 novembre 2026 ; dimanche à confirmer par téléphone. » (accueil, planche).
- F2-4 : CORRIGÉ. « Ancien L'Agathopède, cuisine de Carl Gillain, terrasse sur la piscine. » : faits du dossier.
- F3-1 : CORRIGÉ. `mailto:…?subject=R%C3%A9servation`.
- Texte rechargé du dist et confronté à donnees.json / dossier.md (5 pages) : adresse, téléphone, e-mail, horaires, menus 30 € et 62 €, paiement (dossier.md:23), réseaux : 0 écart.

## Findings
F2-A · F2 · En-tête de bureau (>= 900 px) toujours transparent en `mix-blend-mode: difference` : il chevauche le contenu
- Preuve : .shots-royal-snail-awwwards-revue2/home/d-06-scroll.png (1440) : le logo « The Royal Snail » est posé sur le « Quand » du titre (illisible) et « La carte / La maison / Réserver » sur la ligne « Mardi 19 h à 21 h ». Déjà noté dans REVUE-1 F1-1 (« même cause visible à 1440 ») ; la révision l'a laissé « inchangé ». site.css:25.
- Correction attendue : fond plein ou flou de l'en-tête aussi à partir de 900 px (ou masquer au défilement vers le bas), après vérification sur fond clair et sombre.
F3-A · F3 · `carte.astro` : « demandez-la à table » (carte de vins) : procédure non prouvée ; le dossier dit seulement « carte de vins étendue » (dossier.md:48). Remplacer par « Vins au verre et carte de vins étendue. »
F3-B · F3 · `histoire.astro` : « biche et truffe d'hiver à l'automne » : la saison est une déduction de la date de relevé ; écrire « biche et truffe d'hiver selon la carte du moment ».
F3-C · F3 · Pas de robots.txt (WARN audit.mjs, sans effet vu le noindex voulu ; sitemap présent, WARN sous base = faux positif connu).

## Ce qui est bien (à ne pas casser)
1. En-tête mobile opaque, lisible, menu et CTA stables sur 5 pages.
2. Hygiène : 0 violation axe sur 25 cas, 0 débordement (les `img` hors fenêtre sont rognées par leur hublot, faux positifs), mention, logo unique, noindex, mailto encodé.
3. Hero hublot, iris et rideau intacts ; textes désormais tous traçables au dossier.

Méthode : captures QA-revue2 (22:06, postérieures au dist 22:01, `src/` plus ancien) réutilisées ; mesures maison de cette passe (axe-core de node_modules, 25 cas ; Tab, reduced-motion, rognage des img, 9 planches mobiles) dans .shots-royal-snail-awwwards-revue2b. Serveur propre sur 4811, tué par PID. Non refaits : LCP / CLS (repris du QA).
