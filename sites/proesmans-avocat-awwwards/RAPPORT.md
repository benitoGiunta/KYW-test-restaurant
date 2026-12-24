# Proesmans Avocats : variante awwwards

**Concept** : le seuil avant / après, tiré de la phrase publiée par le cabinet. **Stack** : Astro 5, GSAP, Lenis (pas d'OGL : la ligne et le texte suffisent). Base `/proesmans-avocat/awwwards/`.
**Lancer** : `scripts/q.sh proesmans-avocat-awwwards-build pnpm build:site sites/proesmans-avocat-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5486`.

## Scores du critique jury
Non évalué : la skill `jury` n'a pas été exécutée dans la passe QA (pas d'outil Agent, budget de réponses). Aucun score n'est avancé.

## QA (passe 3, 24/12/2026)
### Corrigé
- Téléphone, pages intérieures : la bande bordeaux sous le titre était vide (texte et liens du sommaire en blanc sur blanc, `--c-accent` redéfini sur `.seuil__apres`). Fond passé à `--c-curtain` ; vérifié à 390 px sur les 5 pages.
- Image OG : la phrase était reformulée et se lisait « avant après ». Recomposée avec le texte exact du hero et la police du site.
- Cabinet : panorama de Namur la nuit à 529 Ko, repassé sous 500 Ko (`quality={62}`).

### Mesures
- Audit final : 0 FAIL, 3 WARN. « La famille et la vie quotidienne » répétée (lien du sommaire et titre de section, voulu) ; `robots.txt` et sitemap absents à la racine du serveur (le noindex est dans chaque page, `sitemap-index.xml` est dans `dist/`).
- Contrôle métier : aucune ALERTE ; liens avocats.be en 200 ; 0 police tierce.
- Grep déontologie § 9, tirets cadratins, meta robots : aucune occurrence, aucune page manquante.
- 390 et 1440 sur matières, cabinet, honoraires, rendez-vous, mentions : 0 erreur console, 0 requête échouée, 0 débordement.
- Formulaire : JS coupé, bouton désactivé et rien ne part ; « Zoé & fils » correctement encodé dans le `mailto:`.
- Accueil (passe captures, avant les corrections) : LCP mobile 828 ms, CLS 0,012 (bureau) et 0 (mobile), 60 FPS, `settledMs` 4345, `idleMotion` vrai, pas de loader.

## Points non résolus
- [clavier] `skipLinkFirst` faux : faux négatif, le premier arrêt est « Aller au contenu » (le script attend « skip »).
- [survol] Lien de marque de l'en-tête (et lien de la page courante) sans changement au survol.
- [cible] « CC BY-ND 3.0 » (114 x 22 px au bureau) : lien en ligne dans une légende.
- [mobile] À 320 x 568, les boutons du hero sont sous le pli ; téléphone et « Rendez-vous » restent visibles. Sur les pages intérieures, le téléphone n'est pas au premier écran (menu et pied), sauf Rendez-vous.
- `pnpm index` non lancé (arbre partagé entre agents).

## Placeholders et hypothèses (à confirmer par le cabinet)
Aucun placeholder sur le site ; seule la mention du pied KYW est « illustrative ». Hors site : numéro 081/72.16.30 non repris ; SRL inscrite à la BCE non présentée ; licence de la photo de nuit (Luc Viatour) à confirmer ; dénomination « Namur-Dinant » reprise de l'annuaire.

## Décisions de théâtre
Pas de loader (rien à charger), pas de GL, repos : souffle de la ligne éteint à 4,8 s (WCAG 2.2.2). Aucun accessoire retiré dans cette passe.

## Leçons structurelles
Voir `data/usage/avocats-2/lecons-proposees/proesmans-avocat.md`.
