export const meta = {
  name: 'refonte-avocat-v3',
  description: 'Refonte d un cabinet d avocats en 3 variantes, agents avocat v3 (v2 complétée par la revue du lot 11 : contrôle métier étendu, matières par personne, pied KYW à 17 px, anti-slop sans fait nouveau et tracé, captures vérifiées)',
  whenToUse: 'Lancer avec args = { slug, phase?, campagne } pour un cabinet présent dans data/avocats.json (mode d emploi : agents/avocat/README.md)',
  phases: [
    { title: 'Recherche', detail: 'dossier du cabinet (site actuel, avocats, matières, mentions), sans invention' },
    { title: 'Construction', detail: '3 agents courts par variante : structure, motion, QA' },
    { title: 'Captures', detail: 'shoot + audit + contrôle métier par Haiku, résumé QA-<étape>.md' },
    { title: 'Revue', detail: 'texte + fonctionnel, par variante' },
    { title: 'Révision', detail: 'corrections ciblées puis re-revue' },
    { title: 'Anti-slop', detail: 'retrait des tics d IA (texte, UI), DA protégée, mesure Impeccable avant/après (approche 8)' },
    { title: 'Publication', detail: 'build, index, commit ciblé, push en avance rapide seulement, vérification locale (aucun déploiement)' },
    { title: 'Leçons', detail: 'auto-amélioration des prompts' },
  ],
}

// Règles de sobriété : agents/sobriete.md. Chaque agent a un modèle explicite, au plus 40 réponses, aucune attente
// longue ; les captures complètes sont faites par un agent Haiku avant l'agent qui les exploite.
const slug = typeof args === 'string' ? args : args?.slug
if (!slug) throw new Error('args.slug manquant')
const variantes = args?.variantes || ['portfolio', 'awwwards', 'legacy']
const passesMax = args?.passesMax || 2
const ROOT = '/home/user/KYW-test-restaurant'
// Agents avocat, version figée v3 (agents/avocat/VERSIONS.md ; revues : agents/avocat/v2/REVUE-LOT1.md, agents/avocat/v3/REVUE-LOT11.md). Ne jamais modifier pendant qu'un lot l'utilise.
const VERSION = 'v3'
const DIR = `agents/avocat/${VERSION}`
const prompts = { portfolio: 'variante-portfolio', awwwards: 'variante-awwwards', legacy: 'variante-legacy' }
// Test D (01/11) : effort medium pour construction phases 1 et 3 et révisions ; low pour captures et publication.
// Test C (01/11) : construction de la variante legacy sur Sonnet 5.5 ; portfolio et awwwards restent sur Opus.
// Test H (01/11) : construction portfolio et révisions sur Sonnet 5.5 ; awwwards reste sur Opus (témoin).
const MODELE_BUILD = { portfolio: 'sonnet', awwwards: 'opus', legacy: 'sonnet' }
// Test I (06/11) : awwwards phases 1 (structure) et 3 (QA) sur Sonnet, phase 2 (animations) sur Opus.
// Garde-fou : si la revue 1 awwwards du restaurant 7 relève plus de F0+F1 qu'au restaurant 6 (2), ou s'il reste un F0/F1 en fin de cycle, remettre AWWWARDS_PAR_PHASE à null.
const AWWWARDS_PAR_PHASE = { 1: 'sonnet', 2: 'opus', 3: 'sonnet' }
const modeleBuild = (v, n) => (v === 'awwwards' && AWWWARDS_PAR_PHASE ? AWWWARDS_PAR_PHASE[n] : MODELE_BUILD[v])
const MODELE_REVISION = 'sonnet'
// v2 (lot 1 : 4 cabinets ont mesuré le serveur d'un autre agent sur un port fixe partagé) : ports dérivés du slug, propres à
// chaque variante ; astro dev = port + 2100. Plages 4400-6399 (statique) et 6500-8499 (dev) ; la correction prend 8600-9599.
const hashSlug = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 1000003, 7)
const PORT0 = 4400 + (hashSlug % 400) * 5
const PORTS = { portfolio: PORT0, awwwards: PORT0 + 1, legacy: PORT0 + 2, publication: PORT0 + 3 }
const portDe = (v) => PORTS[v] || PORTS.publication

// Test A (01/11) : awwwards et legacy lisent commun.md + phase-N.md au lieu du prompt complet ; portfolio garde le sien.
const promptPhase = (v, n) => (v === 'awwwards' || v === 'legacy') ? [`${DIR}/variante-${v}/commun.md`, `${DIR}/variante-${v}/phase-${n}.md`] : undefined
// Phase de mesure (args.phase, ex. « test ») : ajoutée à la ligne d'identification pour séparer développement et test des agents.
const PHASE = args?.phase ? ` · Phase : ${args.phase}` : ''
// Mode figé (args.lecons === false, phase de test) : aucun agent ne modifie agents/ ; les leçons sont seulement proposées
// dans data/usage/<campagne>/lecons-proposees/<slug>.md, et l'étape Leçons n'amende aucun prompt.
const FIGE = true // toujours figé : la version suivante est écrite par la revue indépendante de fin de lot
const DOSSIER_LECONS = `data/usage/${args?.campagne || 'campagne'}/lecons-proposees/${slug}.md`
const CONSIGNE_FIGE = ` Mode figé : ne modifie RIEN dans agents/ ni .claude/ (ni prompts ni leçons) ; si tu as une leçon structurelle, ajoute-la en une ligne datée à ${DOSSIER_LECONS} (crée le dossier).`
const entete = (role, v, passe) => `Rôle : ${role} · Avocat : ${slug} · Variante : ${v || '-'} · Passe : ${passe || '-'} · Version : avocat-${VERSION}${PHASE}`
// v2 : règles d'outillage communes à tous les agents (lot 1 : journaux q.sh écrasés entre variantes dans 6 cabinets, refus du hook
// sur cat > 80 lignes dans 6, pull --rebase / autostash en conflit dans un arbre partagé dans 11 publications).
const outillage = (v) => {
  const nom = `${slug}-${v || 'cabinet'}`
  const pd = portDe(v)
  const vv = v || '<variante>'
  return ` Outillage (v2, impératif) : (1) journaux et étapes : scripts/q.sh ${nom}-<étape> (jamais un nom générique comme build, shoot, corr-build) ; scripts temporaires, fichiers PID et dossiers de captures préfixés ${nom}-. (2) Ports réservés : serveur statique ${pd} (node .claude/skills/awwwards/scripts/serve.mjs dist --port ${pd} > .logs/${nom}-serve.log 2>&1 &), astro dev ${pd + 2100} ; jamais 4321, 4400 ni un autre port fixe ; avant toute mesure, la 1re ligne du journal dit « serving … » et kill -0 <PID> réussit, sinon (EADDRINUSE) prends port + 10 ; un serveur peut mourir entre deux appels Bash : lance, mesure et arrête dans la même commande quand c'est possible. (3) Le hook refuse cat, sed -n, head et tail au-delà de 80 lignes : lis les fichiers longs avec l'outil Read (offset/limit) ; il refuse node scripts/…, npx, curl, pnpm, python3 scripts/…, planche.py, theme.mjs, capture.mjs, shoot, audit et sloplint hors scripts/q.sh, et un refus annule TOUTE la commande composée (éditions comprises) : édite et construis dans des appels séparés ; un script de plusieurs lignes s'écrit avec Write puis se lance par scripts/q.sh ${nom}-<étape> bash <script>. (4) Arbre git partagé par des agents parallèles : jamais git stash, pull, rebase, merge, checkout, switch, reset, restore ni clean ; jamais git add -A, git add . ni dist/${slug}/ entier ; un commit ne prend que tes chemins (git add <chemins> && git commit -m "…" -- <chemins>), soit ${v ? `sites/${slug}-${v}/ et dist/${slug}/${v}/` : `data/avocats/${slug}/ (recherche) ou la liste de publication.md § 3 (publication)`} plus ton fichier de leçons, plus data/avocats/${slug}/donnees.json si tu l'as complété (fait, source, date : v3, lot 11 : fichier laissé non commité) ; si le commit par chemins est refusé parce que l'index contient des conflits d'une autre session (UU), commit par index temporaire (v3) : T=$(mktemp) ; GIT_INDEX_FILE=$T git read-tree HEAD && GIT_INDEX_FILE=$T git add <chemins> && GIT_INDEX_FILE=$T git commit -m "…" ; puis git add <chemins> dans l'index réel ; « cannot lock ref HEAD » (commit d'un agent frère) : réessaie une fois ; aucun push, sauf l'agent publication. (5) Liens officiels : code de déontologie https://avocats.be/deontologie, aide juridique https://avocats.be/aide-juridique, annuaire https://avocats.be/trouver-une-avocate (jamais /fr/…, index.php ni la seule racine pour le code). (6) Contrôle métier mécanique après chaque build : scripts/q.sh ${nom}-metier bash ${DIR}/controle-metier.sh ${slug} ${vv} ; chaque ligne ALERTE se juge (lecture de la phrase). (7) (v3) Scripts de mesure navigateur (Tab, Maj+Tab, ancres, largeurs) : un lancement par largeur ou par lot de 3 pages, délai d'appel 580 s, chaque écart imprimé au fil de l'eau (lot 11 : scripts tués à 290 s ou 540 s sans rien imprimer) ; un timeout laisse serve.mjs vivant : retrouve son PID et tue-le.`
}
const socle = (role, v, passe, fichiersPrompt) => `${entete(role, v, passe)}\nTu es l'agent « ${role} » du dépôt ${ROOT} (cd ${ROOT} avant toute commande). Lis d'abord intégralement, avec l'outil Read (jamais cat), ${ROOT}/agents/sobriete.md (règles de sobriété, prioritaires sur tout le reste), puis intégralement ${ROOT}/${DIR}/deontologie.md (règles du corps de métier des avocats, prioritaires sur tout sauf la sobriété), puis ${fichiersPrompt ? fichiersPrompt.map((f) => `${ROOT}/${f}`).join(' + ') : `${ROOT}/${DIR}/${role}.md`} (ton prompt de production) et ${ROOT}/${DIR}/lecons/avocats-lot2.md (v3 : leçons du lot 11, prioritaires) + ${ROOT}/${DIR}/lecons/avocats-lot1.md (leçons du lot 1, prioritaires sur les leçons plus anciennes) + ${ROOT}/${DIR}/lecons/commun.md + le fichier de ton rôle dans ${ROOT}/${DIR}/lecons/ (construction, revue, revision, recherche ou publication). Cabinet d'avocats : slug « ${slug} » (entrée de data/avocats.json, dossier data/avocats/${slug}/). Aucun contenu inventé ni illustratif (seule la mention du pied KYW l'est). Chromium Playwright est préinstallé : ne lance jamais « playwright install ». Serveur : note son PID, arrête-le avec kill <PID> (jamais pkill -f).${outillage(v)} Ne touche jamais à gabarits/ ni aux dossiers d'autres cabinets ou restaurants. Ne pose aucune question : décide, note tes hypothèses, livre. Au plus 40 réponses : vers 35, écris ETAT.md dans le dossier du site et termine. Réponse finale : compte rendu factuel court.${CONSIGNE_FIGE}`

const SCHEMA_RECHERCHE = { type: 'object', properties: { ok: { type: 'boolean' }, hors_metier: { type: 'boolean' }, avocats: { type: 'number' }, photos: { type: 'number' }, manques: { type: 'array', items: { type: 'string' } }, resume: { type: 'string' } }, required: ['ok', 'hors_metier', 'photos', 'resume'] }
const SCHEMA_BUILD = { type: 'object', properties: { ok: { type: 'boolean' }, build_passe: { type: 'boolean' }, termine: { type: 'boolean' }, resume: { type: 'string' }, placeholders: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'build_passe', 'resume'] }
const SCHEMA_QA = { type: 'object', properties: { ok: { type: 'boolean' }, fichier: { type: 'string' }, fails: { type: 'number' }, resume: { type: 'string' } }, required: ['ok', 'fichier', 'resume'] }
const SCHEMA_REVUE = { type: 'object', properties: { verdict: { type: 'string', enum: ['BLOQUANT', 'A_CORRIGER', 'PUBLIABLE'] }, f0: { type: 'number' }, f1: { type: 'number' }, f2: { type: 'number' }, f3: { type: 'number' }, fichier: { type: 'string' }, resume: { type: 'string' } }, required: ['verdict', 'f0', 'f1', 'fichier', 'resume'] }
const SCHEMA_REVISION = { type: 'object', properties: { corriges: { type: 'number' }, refuses: { type: 'number' }, impossibles: { type: 'number' }, publiable: { type: 'boolean' }, amendements_prompts: { type: 'array', items: { type: 'object', properties: { prompt: { type: 'string' }, paragraphe: { type: 'string' } }, required: ['prompt', 'paragraphe'] } }, resume: { type: 'string' } }, required: ['corriges', 'publiable', 'resume'] }
const SCHEMA_ANTISLOP = { type: 'object', properties: { ok: { type: 'boolean' }, avant: { type: 'object', properties: { total: { type: 'number' }, slop: { type: 'number' }, distincts: { type: 'number' } } }, apres: { type: 'object', properties: { total: { type: 'number' }, slop: { type: 'number' }, distincts: { type: 'number' } } }, textes_reecrits: { type: 'number' }, resume: { type: 'string' } }, required: ['ok', 'resume'] }
const SCHEMA_PUB = { type: 'object', properties: { urls: { type: 'array', items: { type: 'string' } }, etat: { type: 'string' }, non_publie: { type: 'array', items: { type: 'string' } } }, required: ['urls', 'etat'] }

// Agent mécanique : build + serveur + shoot + audit, tout via scripts/q.sh ; écrit un résumé chiffré.
const captures = (v, etape) => agent(`${entete('captures', v, etape)}\nTu es un agent d'exécution mécanique dans ${ROOT} (cd ${ROOT}). Lis ${ROOT}/agents/sobriete.md. Site : sites/${slug}-${v}/. Étapes, toutes via scripts/q.sh (jamais de sortie longue dans ta réponse) : 1) scripts/q.sh ${slug}-${v}-${etape}-build node scripts/build-site.mjs sites/${slug}-${v} ; si exit ≠ 0, écris l'erreur (grep -m5 -i error dans le journal) dans le résumé et arrête. 2) node .claude/skills/awwwards/scripts/serve.mjs dist --port ${PORTS[v]} > .logs/${slug}-${v}-serve.log 2>&1 & ; note le PID ; vérifie que la 1re ligne du journal dit « serving » et que kill -0 <PID> réussit (sinon EADDRINUSE : port + 10, une fois ; un port pris sert le site d'un autre agent). 3) U=http://127.0.0.1:<port>/${slug}/${v}/ (port ${PORTS[v]}, ou celui lu dans le journal) ; scripts/q.sh ${slug}-${v}-${etape}-shoot node .claude/skills/awwwards/scripts/shoot.mjs $U --crawl --nav --out .shots-${slug}-${v}-${etape} (PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers) ; puis scripts/q.sh ${slug}-${v}-${etape}-audit node .claude/skills/awwwards/scripts/audit.mjs $U. La 404 du crawl est celle de la racine de dist/ (restaurants), pas celle du site : capture en plus ${'$'}{U}404.html (scripts/q.sh ${slug}-${v}-${etape}-404 node .claude/skills/awwwards/scripts/shoot.mjs ${'$'}{U}404.html --out .shots-${slug}-${v}-${etape}/404-site --hovers 0) et ignore la 404 racine. 4) Pour chaque dossier de page dans .shots-${slug}-${v}-${etape}/, fais une planche : scripts/q.sh ${slug}-${v}-${etape}-planche python3 scripts/planche.py <dossier>/planche.png <dossier>/d-*.png <dossier>/m-*.png --colonnes 4 --largeur 480 (toujours par q.sh : le hook refuse planche.py nu). 5) Arrête le serveur par kill <PID>. 5 bis) Contrôle métier : Q_TAIL=60 scripts/q.sh ${slug}-${v}-${etape}-metier bash ${DIR}/controle-metier.sh ${slug} ${v} ; recopie toutes ses lignes ALERTE, « à juger » et « montant sur » dans le résumé (section « Contrôle métier »). 6) Écris sites/${slug}-${v}/QA-${etape}.md : pour chaque page, chemin du dossier de captures et de la planche, et les chiffres utiles extraits par grep/jq des report.json (erreurs console, requêtes en échec, violations axe, CLS, LCP mobile et desktop, débordement, éléments cachés, clavier) ; puis les lignes FAIL et le nombre de WARN de l'audit, puis la section « Contrôle métier ». Pages du site non capturées par le crawl : liste-les (l'agent suivant les capture). (v3) Avant d'écrire, ouvre avec l'outil Read la planche de l'accueil et d'une autre page : si une capture montre une page d'erreur du navigateur (ERR_CONNECTION_REFUSED, page blanche, « This site can't be reached »), le serveur est mort pendant le shoot : relance-le (étape 2) et refais les étapes 3 et 4 une fois ; jamais de résumé chiffré sur des pages d'erreur. Pas d'analyse de design : des faits. Ne modifie aucun fichier source, ne commite pas, aucune commande git qui écrit. Lis les fichiers de plus de 80 lignes avec l'outil Read. Au plus 20 réponses.`, { label: `captures-${etape}:${v}:${slug}`, phase: 'Captures', schema: SCHEMA_QA, effort: 'low', model: 'haiku' })

phase('Recherche')
const recherche = await agent(`${socle('recherche-cabinet')} Si ${ROOT}/data/avocats/${slug}/donnees.json existe déjà et est complet (avocats, matières, photos/index.json), vérifie-le, complète ce qui manque et ne refais pas ce qui est fait.`, { label: `recherche:${slug}`, phase: 'Recherche', schema: SCHEMA_RECHERCHE, model: 'sonnet' })
if (!recherche) throw new Error('Recherche échouée (agent mort)')
log(`Recherche ${slug} : ${recherche.avocats ?? '?'} avocat(s), ${recherche.photos} photos ; ${recherche.resume}`)
if (recherche.hors_metier) { log(`${slug} : hors métier (pas un cabinet d'avocats) → aucun site construit, à retirer`); return { slug, hors_metier: true, recherche } }

const resultats = await pipeline(
  variantes,
  async (v) => {
    const role = prompts[v]
    const site = `${ROOT}/sites/${slug}-${v}/`
    const a = await agent(`${socle(role, v, 'construction-1', promptPhase(v, 1))} PHASE 1 sur 3 de la construction de la variante « ${v} » (${site}) : concept, DESIGN.md, contenu (site.ts / données), toutes les pages et leur mise en page statique, build qui passe (scripts/q.sh). (v3, dès cette phase) : surcharge du pied KYW dans la feuille du site, « body .kyw-footer, body .kyw-footer * { font-size: 1.0625rem } » (le paquet partagé l'écrit à 12 px : 19 sites sur 27 au lot 11) ; avec un en-tête fixe ou collant, « html { scroll-padding-top: <hauteur d'en-tête> } » et aucun « scroll-margin-top » sur « [id] » (focus masqué au Maj+Tab dans 5 cabinets au lot 11, WCAG 2.4.11) ; libellés des matières par personne recopiés de sa fiche (déontologie § 3 v3). PAS d'animations avancées ni de QA en navigateur dans cette phase. Termine par ETAT.md (fait / reste / décisions) dans ${site}.`, { label: `build1:${v}:${slug}`, phase: 'Construction', schema: SCHEMA_BUILD, effort: 'medium', model: modeleBuild(v, 1) })
    const b = await agent(`${socle(role, v, 'construction-2', promptPhase(v, 2))} PHASE 2 sur 3 de la variante « ${v} » (${site}) : lis ${site}ETAT.md et DESIGN.md (un agent précédent a fait la phase 1 ; ne refais pas ce qui est fait). Fais : motion, signature, interactions, états, mobile, reduced-motion, finitions, puis build qui passe (scripts/q.sh). Pas de shoot complet : un agent « captures » le fera après toi. Mets ETAT.md à jour.`, { label: `build2:${v}:${slug}`, phase: 'Construction', schema: SCHEMA_BUILD, effort: 'high', model: modeleBuild(v, 2) })
    const qa1 = await captures(v, 'build')
    const c = await agent(`${socle(role, v, 'construction-3', promptPhase(v, 3))} PHASE 3 sur 3 de la variante « ${v} » (${site}) : QA. Lis ${site}ETAT.md puis ${site}QA-build.md (captures et audit déjà faits par l'agent « captures » : lis les planches indiquées, n'en refais pas de complètes). Corrige ce qui est cassé et chaque ALERTE avérée de la section « Contrôle métier » (lien du code de déontologie, polices tierces, notes de travail, montant sans ses conditions, valeur fictive, titre en question), capture les pages que le crawl n'a pas prises (390 et 1440), rebuild (scripts/q.sh), relance le contrôle métier, vérifie chaque correction par capture ciblée d'une page. Écris RAPPORT.md (QA, placeholders) et mets ETAT.md à jour. Build final qui passe.`, { label: `build3:${v}:${slug}`, phase: 'Construction', schema: SCHEMA_BUILD, effort: 'medium', model: modeleBuild(v, 3) })
    return { v, build: c || b || a, qa1 }
  },
  async (etat) => {
    const v = etat.v
    const site = `${ROOT}/sites/${slug}-${v}/`
    const revues = [], revisions = []
    let passe = 1
    await captures(v, `revue${passe}`)
    let revue = await agent(`${socle('relecteur-site', v, passe)} Site : ${site}. Les captures complètes, l'audit et le contrôle métier sont déjà faits : lis ${site}QA-revue${passe}.md et ses planches (ne relance pas de shoot complet ; captures ciblées seulement si une preuve manque). Juge chaque ligne ALERTE du contrôle métier (une ALERTE avérée de déontologie est un F0) et fais les contrôles croisés du § 9 de la déontologie (couples avocat ↔ matière dans les deux sens et sur chaque vue, tarifs contre la source complète, Mentions contre le § 7 ; v3 : Maj+Tab sous l'en-tête collant à 390, 900 et 1440, clic d'ancre puis retour arrière après navigation, pied KYW à 17 px). Écris REVUE-${passe}.md dans ce dossier.`, { label: `revue${passe}:${v}:${slug}`, phase: 'Revue', schema: SCHEMA_REVUE, effort: 'high', model: 'sonnet' })
    revues.push(revue)
    // Test B (01/11) : revue 1 sans F0 ni F1 → une révision ciblée des F2 éventuels, sans revue 2.
    if (revue && revue.f0 === 0 && revue.f1 === 0 && revue.verdict !== 'BLOQUANT' && ((revue.f2 || 0) > 0)) {
      const rev = await agent(`${socle('reviseur-site', v, passe)} Site : ${site}, revue à traiter : REVUE-${passe}.md (aucun F0 ni F1). RÉVISION CIBLÉE des F2 seulement, chacun vérifié par capture ciblée, grep ou mesure ; pas de QA complète. Rebuild final via scripts/q.sh. Écris REVISION-${passe}.md. Pas de revue 2 ensuite : la session de reporting contrôlera un échantillon. Rends amendements_prompts (tableau vide si rien).`, { label: `revision${passe}:${v}:${slug}`, phase: 'Révision', schema: SCHEMA_REVISION, effort: 'medium', model: MODELE_REVISION })
      revisions.push(rev)
      log(`${v} : revue 1 sans F0/F1 → révision des F2, revue 2 dispensée (test B)`)
    }
    while (revue && revue.verdict !== 'PUBLIABLE' && (revue.f0 > 0 || revue.f1 > 0 || revue.verdict === 'BLOQUANT') && passe <= passesMax) {
      const rev = await agent(`${socle('reviseur-site', v, passe)} Site : ${site}, revue à traiter : REVUE-${passe}.md. RÉVISION CIBLÉE : corrige la liste F0, F1, F2 de la revue et vérifie seulement ces points (capture ciblée d'une page, grep, mesure) ; pas de QA complète. Si deux findings se contredisent, tranche avant de coder ; si une correction change un texte du premier écran, régénère l'image OG ; relance le contrôle métier après le build. Rebuild final via scripts/q.sh. Écris REVISION-${passe}.md. Rends dans amendements_prompts les paragraphes exacts à ajouter aux prompts de agents/ si tu as détecté une lacune de méthode (sinon tableau vide).`, { label: `revision${passe}:${v}:${slug}`, phase: 'Révision', schema: SCHEMA_REVISION, effort: 'medium', model: MODELE_REVISION })
      revisions.push(rev)
      passe++
      await captures(v, `revue${passe}`)
      revue = await agent(`${socle('relecteur-site', v, passe)} Site : ${site}, passe ${passe} après REVISION-${passe - 1}.md : vérifie chaque correction annoncée. Captures déjà faites : lis ${site}QA-revue${passe}.md, ses planches et sa section « Contrôle métier » (toute ALERTE restante se juge). Écris REVUE-${passe}.md.`, { label: `revue${passe}:${v}:${slug}`, phase: 'Revue', schema: SCHEMA_REVUE, effort: 'high', model: 'sonnet' })
      revues.push(revue)
    }
    const derniere = revues[revues.length - 1]
    const publiable = !!derniere && derniere.f0 === 0 && derniere.verdict !== 'BLOQUANT'
    // Approche 8 (23/12/2026) : passe anti-slop après la dernière revue, DA protégée (agents/anti-slop.md).
    const antislop = publiable
      ? await agent(`${socle('anti-slop', v, 'anti-slop')} Site : ${site}. Le site sort de sa dernière revue (publiable) : applique ${ROOT}/${DIR}/anti-slop.md (skills dans ${ROOT}/agents/anti-slop/skills/), mesure Impeccable avant et après, rebuild, captures de contrôle, écris ${site}ANTISLOP.md. Cherche aussi les boucles invisibles au détecteur (grep gsap.ticker, repeat: -1, wrap, setInterval) : un mouvement de repos s'arrête après 5 s au plus (WCAG 2.2.2). Une question adressée à une personne en difficulté n'est jamais « gardée » (déontologie § 2.6). (v3) Tes modifications arrivent après la dernière revue et ne sont relues que par la correction : une réécriture raccourcit ou reprend les mots de la source, elle n'ajoute jamais une définition, un effet juridique, une procédure ni une étiquette (« devise », « slogan ») absents de la source (lot 11 : définition de la médiation écrite par l'anti-slop, devise non sourcée retirée en correction) ; dans ANTISLOP.md, un tableau « fichier | avant (mot pour mot) | après » de chaque texte réécrit et la liste des fichiers de src touchés ; relance le contrôle métier après le build final (0 ALERTE nouvelle). Ne change ni la palette, ni les polices, ni la mise en page, ni le concept. Ne commite pas : la publication s'en charge.`, { label: `antislop:${v}:${slug}`, phase: 'Anti-slop', schema: SCHEMA_ANTISLOP, effort: 'medium', model: 'sonnet' })
      : null
    if (antislop) log(`${v} : anti-slop ${antislop.avant?.total ?? '?'} → ${antislop.apres?.total ?? '?'} signalements Impeccable`)
    log(`${v} : ${revues.length} revue(s), verdict final ${derniere?.verdict} (F0 ${derniere?.f0}, F1 ${derniere?.f1}) → ${publiable ? 'publiable' : 'NON publiable'}`)
    return { v, build: etat.build, revues, revisions, publiable, antislop }
  },
)

phase('Publication')
const ok = resultats.filter(Boolean).filter((r) => r.publiable).map((r) => r.v)
const pub = ok.length
  ? await agent(`${socle('publication')} Variantes à publier : ${ok.join(', ')}. Variantes non publiables (ne pas publier, les lister dans non_publie) : ${variantes.filter((x) => !ok.includes(x)).join(', ') || 'aucune'}. Git (v2) : commit ciblé sur tes seuls chemins, jamais git pull, rebase, stash ni autostash ; push seulement en avance rapide, sinon commit laissé en local et signalé (publication.md § 3). (v3) Les modifications de src postérieures à la dernière REVUE et listées dans ANTISLOP.md sont celles de l'anti-slop (attendues, relues par la correction) : ne les signale pas ; une modification de src absente d'ANTISLOP.md et de toute REVISION se signale dans etat (fichiers et heure). Commandes longues via scripts/q.sh.`, { label: `publication:${slug}`, phase: 'Publication', schema: SCHEMA_PUB, effort: 'low', model: 'haiku' })
  : { urls: [], etat: 'rien à publier', non_publie: variantes }
log(`Publication ${slug} : ${pub?.urls?.join(' ') || 'aucune URL'}`)

phase('Leçons')
const amendements = resultats.filter(Boolean).flatMap((r) => r.revisions.filter(Boolean).flatMap((x) => x.amendements_prompts || []))
const lecons = (log(`Mode figé : étape Leçons sautée, ${amendements.length} amendement(s) proposé(s), lus par la revue indépendante de fin de lot`), { fige: true, amendements_proposes: amendements })

return { slug, recherche, resultats: resultats.filter(Boolean).map((r) => ({ v: r.v, publiable: r.publiable, verdicts: r.revues.filter(Boolean).map((x) => `${x.verdict} F0=${x.f0} F1=${x.f1}`), antislop: r.antislop ? { avant: r.antislop.avant, apres: r.antislop.apres } : null })), publication: pub, lecons }
