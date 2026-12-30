export const meta = {
  name: 'refonte-restaurant',
  description: 'Refonte d un restaurant en 4 variantes (approche 9 : portfolio, awwwards, legacy, raw-skills), version sobre : agents courts, captures par Haiku, révision ciblée',
  whenToUse: 'Lancer avec args = { slug, phase? } pour un restaurant présent dans data/restaurants.json (mode d emploi : agents/production/)',
  phases: [
    { title: 'Recherche', detail: 'dossier client complet (site actuel, photos, faits)' },
    { title: 'Construction', detail: '3 agents courts par variante : structure, motion, QA (raw-skills : direction du lieu, mouvement signé, contrôle R1-R22)' },
    { title: 'Captures', detail: 'shoot + audit par Haiku, résumé QA-<étape>.md' },
    { title: 'Revue', detail: 'texte + fonctionnel, par variante' },
    { title: 'Révision', detail: 'corrections ciblées puis re-revue' },
    { title: 'Anti-slop', detail: 'retrait des tics d IA (texte, UI), DA protégée, mesure Impeccable avant/après (approche 8)' },
    { title: 'Publication', detail: 'build, index, commit, push sur la branche de travail, vérification locale (aucun déploiement)' },
    { title: 'Leçons', detail: 'auto-amélioration des prompts' },
  ],
}

// Règles de sobriété : agents/sobriete.md. Chaque agent a un modèle explicite, au plus 40 réponses, aucune attente
// longue ; les captures complètes sont faites par un agent Haiku avant l'agent qui les exploite.
const slug = typeof args === 'string' ? args : args?.slug
if (!slug) throw new Error('args.slug manquant')
// Approche 9 (27/12/2026) : 4e variante raw-skills (harnais « D5 » de la R&D design du lot 2, agents/variante-raw-skills/).
const variantes = args?.variantes || ['portfolio', 'awwwards', 'legacy', 'raw-skills']
const passesMax = args?.passesMax || 2
const ROOT = '/home/user/KYW-test-restaurant'
const prompts = { portfolio: 'variante-portfolio', awwwards: 'variante-awwwards', legacy: 'variante-legacy', 'raw-skills': 'variante-raw-skills' }
// Test D (01/11) : effort medium pour construction phases 1 et 3 et révisions ; low pour captures et publication.
// Test C (01/11) : construction de la variante legacy sur Sonnet 5.5 ; portfolio et awwwards restent sur Opus.
// Test H (01/11) : construction portfolio et révisions sur Sonnet 5.5 ; awwwards reste sur Opus (témoin).
const MODELE_BUILD = { portfolio: 'sonnet', awwwards: 'opus', legacy: 'sonnet', 'raw-skills': 'opus' }
// Raw skills (approche 9) : direction et système (1) et mouvement (2) sur Opus, comme en R&D ; contrôle et QA (3) sur Sonnet.
const RAW_PAR_PHASE = { 1: 'opus', 2: 'opus', 3: 'sonnet' }
// Test I (06/11) : awwwards phases 1 (structure) et 3 (QA) sur Sonnet, phase 2 (animations) sur Opus.
// Garde-fou : si la revue 1 awwwards du restaurant 7 relève plus de F0+F1 qu'au restaurant 6 (2), ou s'il reste un F0/F1 en fin de cycle, remettre AWWWARDS_PAR_PHASE à null.
const AWWWARDS_PAR_PHASE = { 1: 'sonnet', 2: 'opus', 3: 'sonnet' }
const modeleBuild = (v, n) => (v === 'awwwards' && AWWWARDS_PAR_PHASE ? AWWWARDS_PAR_PHASE[n] : v === 'raw-skills' ? RAW_PAR_PHASE[n] : MODELE_BUILD[v])
const MODELE_REVISION = 'sonnet'
const PORTS = { portfolio: 4501, awwwards: 4502, legacy: 4503, 'raw-skills': 4504 }

// Test A (01/11) : awwwards et legacy lisent commun.md + phase-N.md au lieu du prompt complet ; portfolio garde le sien.
const promptPhase = (v, n) => (v === 'awwwards' || v === 'legacy' || v === 'raw-skills') ? [`agents/variante-${v}/commun.md`, `agents/variante-${v}/phase-${n}.md`] : undefined
// Phase de mesure (args.phase, ex. « test ») : ajoutée à la ligne d'identification pour séparer développement et test des agents.
const PHASE = args?.phase ? ` · Phase : ${args.phase}` : ''
// Mode figé (args.lecons === false, phase de test) : aucun agent ne modifie agents/ ; les leçons sont seulement proposées
// dans data/usage/<campagne>/lecons-proposees/<slug>.md, et l'étape Leçons n'amende aucun prompt.
const FIGE = args?.lecons === false
const DOSSIER_LECONS = `data/usage/${args?.campagne || 'campagne'}/lecons-proposees/${slug}.md`
const CONSIGNE_FIGE = FIGE ? ` Mode figé (phase de test des agents) : ne modifie RIEN dans agents/ (ni prompts ni leçons) ; si tu as une leçon structurelle, ajoute-la en une ligne datée à ${DOSSIER_LECONS} (crée le dossier).` : ''
const entete = (role, v, passe) => `Rôle : ${role} · Restaurant : ${slug} · Variante : ${v || '-'} · Passe : ${passe || '-'}${PHASE}`
const socle = (role, v, passe, fichiersPrompt) => `${entete(role, v, passe)}\nTu es l'agent « ${role} » du dépôt ${ROOT} (cd ${ROOT} avant toute commande). Lis d'abord intégralement ${ROOT}/agents/sobriete.md (règles de sobriété, prioritaires sur tout le reste), puis ${fichiersPrompt ? fichiersPrompt.map((f) => `${ROOT}/${f}`).join(' + ') : `${ROOT}/agents/${role}.md`} (ton prompt de production) et ${ROOT}/agents/lecons/commun.md + le fichier de ton rôle dans ${ROOT}/agents/lecons/ (construction, revue, revision, recherche ou publication). Restaurant : slug « ${slug} » (entrée de data/restaurants.json). Chromium Playwright est préinstallé : ne lance jamais « playwright install ». Serveur : note son PID, arrête-le avec kill <PID> (jamais pkill -f). Ne touche jamais à gabarits/ ni aux dossiers d'autres restaurants. Ne pose aucune question : décide, note tes hypothèses, livre. Au plus 40 réponses : vers 35, écris ETAT.md dans le dossier du site et termine. Réponse finale : compte rendu factuel court.${CONSIGNE_FIGE}`

const SCHEMA_RECHERCHE = { type: 'object', properties: { ok: { type: 'boolean' }, photos: { type: 'number' }, manques: { type: 'array', items: { type: 'string' } }, resume: { type: 'string' } }, required: ['ok', 'photos', 'resume'] }
const SCHEMA_BUILD = { type: 'object', properties: { ok: { type: 'boolean' }, build_passe: { type: 'boolean' }, termine: { type: 'boolean' }, resume: { type: 'string' }, placeholders: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'build_passe', 'resume'] }
const SCHEMA_QA = { type: 'object', properties: { ok: { type: 'boolean' }, fichier: { type: 'string' }, fails: { type: 'number' }, resume: { type: 'string' } }, required: ['ok', 'fichier', 'resume'] }
const SCHEMA_REVUE = { type: 'object', properties: { verdict: { type: 'string', enum: ['BLOQUANT', 'A_CORRIGER', 'PUBLIABLE'] }, f0: { type: 'number' }, f1: { type: 'number' }, f2: { type: 'number' }, f3: { type: 'number' }, fichier: { type: 'string' }, resume: { type: 'string' } }, required: ['verdict', 'f0', 'f1', 'fichier', 'resume'] }
const SCHEMA_REVISION = { type: 'object', properties: { corriges: { type: 'number' }, refuses: { type: 'number' }, impossibles: { type: 'number' }, publiable: { type: 'boolean' }, amendements_prompts: { type: 'array', items: { type: 'object', properties: { prompt: { type: 'string' }, paragraphe: { type: 'string' } }, required: ['prompt', 'paragraphe'] } }, resume: { type: 'string' } }, required: ['corriges', 'publiable', 'resume'] }
const SCHEMA_ANTISLOP = { type: 'object', properties: { ok: { type: 'boolean' }, avant: { type: 'object', properties: { total: { type: 'number' }, slop: { type: 'number' }, distincts: { type: 'number' } } }, apres: { type: 'object', properties: { total: { type: 'number' }, slop: { type: 'number' }, distincts: { type: 'number' } } }, textes_reecrits: { type: 'number' }, resume: { type: 'string' } }, required: ['ok', 'resume'] }
const SCHEMA_PUB = { type: 'object', properties: { urls: { type: 'array', items: { type: 'string' } }, etat: { type: 'string' }, non_publie: { type: 'array', items: { type: 'string' } } }, required: ['urls', 'etat'] }

// Agent mécanique : build + serveur + shoot + audit, tout via scripts/q.sh ; écrit un résumé chiffré.
const captures = (v, etape) => agent(`${entete('captures', v, etape)}\nTu es un agent d'exécution mécanique dans ${ROOT} (cd ${ROOT}). Lis ${ROOT}/agents/sobriete.md. Site : sites/${slug}-${v}/. Étapes, toutes via scripts/q.sh (jamais de sortie longue dans ta réponse) : 1) scripts/q.sh ${slug}-${v}-${etape}-build node scripts/build-site.mjs sites/${slug}-${v} ; si exit ≠ 0, écris l'erreur (grep -m5 -i error dans le journal) dans le résumé et arrête. 2) node .claude/skills/awwwards/scripts/serve.mjs dist --port ${PORTS[v]} > .logs/serve-${v}.log 2>&1 & ; note le PID. 3) U=http://127.0.0.1:${PORTS[v]}/${slug}/${v}/ ; scripts/q.sh ${slug}-${v}-${etape}-shoot node .claude/skills/awwwards/scripts/shoot.mjs $U --crawl --nav --out .shots-${slug}-${v}-${etape} (PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers) ; puis scripts/q.sh ${slug}-${v}-${etape}-audit node .claude/skills/awwwards/scripts/audit.mjs $U. 4) Pour chaque dossier de page dans .shots-${slug}-${v}-${etape}/, fais une planche : python3 scripts/planche.py <dossier>/planche.png <dossier>/d-*.png <dossier>/m-*.png --colonnes 4 --largeur 480. 5) Arrête le serveur par kill <PID>. 6) Écris sites/${slug}-${v}/QA-${etape}.md : pour chaque page, chemin du dossier de captures et de la planche, et les chiffres utiles extraits par grep/jq des report.json (erreurs console, requêtes en échec, violations axe, CLS, LCP mobile et desktop, débordement, éléments cachés, clavier) ; puis les lignes FAIL et le nombre de WARN de l'audit. Pas d'analyse de design : des faits. Ne modifie aucun fichier source, ne commite pas. Au plus 20 réponses.`, { label: `captures-${etape}:${v}:${slug}`, phase: 'Captures', schema: SCHEMA_QA, effort: 'low', model: 'haiku' })

phase('Recherche')
const recherche = await agent(`${socle('recherche-client')} Si ${ROOT}/data/restaurants/${slug}/donnees.json existe déjà et est complet (carte, horaires, photos/index.json), vérifie-le, complète ce qui manque et ne refais pas ce qui est fait.`, { label: `recherche:${slug}`, phase: 'Recherche', schema: SCHEMA_RECHERCHE, model: 'sonnet' })
if (!recherche) throw new Error('Recherche échouée (agent mort)')
log(`Recherche ${slug} : ${recherche.photos} photos ; ${recherche.resume}`)

const resultats = await pipeline(
  variantes,
  async (v) => {
    const role = prompts[v]
    const site = `${ROOT}/sites/${slug}-${v}/`
    const a = await agent(`${socle(role, v, 'construction-1', promptPhase(v, 1))} PHASE 1 sur 3 de la construction de la variante « ${v} » (${site}) : concept, DESIGN.md, contenu (site.ts / données), toutes les pages et leur mise en page statique, build qui passe (scripts/q.sh). PAS d'animations avancées ni de QA en navigateur dans cette phase. Termine par ETAT.md (fait / reste / décisions) dans ${site}.`, { label: `build1:${v}:${slug}`, phase: 'Construction', schema: SCHEMA_BUILD, effort: 'medium', model: modeleBuild(v, 1) })
    const b = await agent(`${socle(role, v, 'construction-2', promptPhase(v, 2))} PHASE 2 sur 3 de la variante « ${v} » (${site}) : lis ${site}ETAT.md et DESIGN.md (un agent précédent a fait la phase 1 ; ne refais pas ce qui est fait). Fais : motion, signature, interactions, états, mobile, reduced-motion, finitions, puis build qui passe (scripts/q.sh). Pas de shoot complet : un agent « captures » le fera après toi. Mets ETAT.md à jour.`, { label: `build2:${v}:${slug}`, phase: 'Construction', schema: SCHEMA_BUILD, effort: 'high', model: modeleBuild(v, 2) })
    const qa1 = await captures(v, 'build')
    const c = await agent(`${socle(role, v, 'construction-3', promptPhase(v, 3))} PHASE 3 sur 3 de la variante « ${v} » (${site}) : QA. Lis ${site}ETAT.md puis ${site}QA-build.md (captures et audit déjà faits par l'agent « captures » : lis les planches indiquées, n'en refais pas de complètes). Corrige ce qui est cassé, rebuild (scripts/q.sh), vérifie chaque correction par capture ciblée d'une page. Écris RAPPORT.md (QA, placeholders) et mets ETAT.md à jour. Build final qui passe.`, { label: `build3:${v}:${slug}`, phase: 'Construction', schema: SCHEMA_BUILD, effort: 'medium', model: modeleBuild(v, 3) })
    return { v, build: c || b || a, qa1 }
  },
  async (etat) => {
    const v = etat.v
    const site = `${ROOT}/sites/${slug}-${v}/`
    const revues = [], revisions = []
    let passe = 1
    await captures(v, `revue${passe}`)
    let revue = await agent(`${socle('relecteur-site', v, passe)} Site : ${site}. Les captures complètes et l'audit sont déjà faits : lis ${site}QA-revue${passe}.md et ses planches (ne relance pas de shoot complet ; captures ciblées seulement si une preuve manque). Écris REVUE-${passe}.md dans ce dossier.`, { label: `revue${passe}:${v}:${slug}`, phase: 'Revue', schema: SCHEMA_REVUE, effort: 'high', model: 'sonnet' })
    revues.push(revue)
    // Test B (01/11) : revue 1 sans F0 ni F1 → une révision ciblée des F2 éventuels, sans revue 2.
    if (revue && revue.f0 === 0 && revue.f1 === 0 && revue.verdict !== 'BLOQUANT' && ((revue.f2 || 0) > 0)) {
      const rev = await agent(`${socle('reviseur-site', v, passe)} Site : ${site}, revue à traiter : REVUE-${passe}.md (aucun F0 ni F1). RÉVISION CIBLÉE des F2 seulement, chacun vérifié par capture ciblée, grep ou mesure ; pas de QA complète. Rebuild final via scripts/q.sh. Écris REVISION-${passe}.md. Pas de revue 2 ensuite : la session de reporting contrôlera un échantillon. Rends amendements_prompts (tableau vide si rien).`, { label: `revision${passe}:${v}:${slug}`, phase: 'Révision', schema: SCHEMA_REVISION, effort: 'medium', model: MODELE_REVISION })
      revisions.push(rev)
      log(`${v} : revue 1 sans F0/F1 → révision des F2, revue 2 dispensée (test B)`)
    }
    while (revue && revue.verdict !== 'PUBLIABLE' && (revue.f0 > 0 || revue.f1 > 0 || revue.verdict === 'BLOQUANT') && passe <= passesMax) {
      const rev = await agent(`${socle('reviseur-site', v, passe)} Site : ${site}, revue à traiter : REVUE-${passe}.md. RÉVISION CIBLÉE : corrige la liste F0, F1, F2 de la revue et vérifie seulement ces points (capture ciblée d'une page, grep, mesure) ; pas de QA complète. Rebuild final via scripts/q.sh. Écris REVISION-${passe}.md. Rends dans amendements_prompts les paragraphes exacts à ajouter aux prompts de agents/ si tu as détecté une lacune de méthode (sinon tableau vide).`, { label: `revision${passe}:${v}:${slug}`, phase: 'Révision', schema: SCHEMA_REVISION, effort: 'medium', model: MODELE_REVISION })
      revisions.push(rev)
      passe++
      await captures(v, `revue${passe}`)
      revue = await agent(`${socle('relecteur-site', v, passe)} Site : ${site}, passe ${passe} après REVISION-${passe - 1}.md : vérifie chaque correction annoncée. Captures déjà faites : lis ${site}QA-revue${passe}.md et ses planches. Écris REVUE-${passe}.md.`, { label: `revue${passe}:${v}:${slug}`, phase: 'Revue', schema: SCHEMA_REVUE, effort: 'high', model: 'sonnet' })
      revues.push(revue)
    }
    const derniere = revues[revues.length - 1]
    const publiable = !!derniere && derniere.f0 === 0 && derniere.verdict !== 'BLOQUANT'
    // Approche 8 (23/12/2026) : passe anti-slop après la dernière revue, DA protégée (agents/anti-slop.md).
    const antislop = publiable
      ? await agent(`${socle('anti-slop', v, 'anti-slop')} Site : ${site}. Le site sort de sa dernière revue (publiable) : applique ${ROOT}/agents/anti-slop.md (skills dans ${ROOT}/agents/anti-slop/skills/), mesure Impeccable avant et après, rebuild, captures de contrôle, écris ${site}ANTISLOP.md. Ne change ni la palette, ni les polices, ni la mise en page, ni le concept. Ne commite pas : la publication s'en charge.`, { label: `antislop:${v}:${slug}`, phase: 'Anti-slop', schema: SCHEMA_ANTISLOP, effort: 'medium', model: 'sonnet' })
      : null
    if (antislop) log(`${v} : anti-slop ${antislop.avant?.total ?? '?'} → ${antislop.apres?.total ?? '?'} signalements Impeccable`)
    log(`${v} : ${revues.length} revue(s), verdict final ${derniere?.verdict} (F0 ${derniere?.f0}, F1 ${derniere?.f1}) → ${publiable ? 'publiable' : 'NON publiable'}`)
    return { v, build: etat.build, revues, revisions, publiable, antislop }
  },
)

phase('Publication')
const ok = resultats.filter(Boolean).filter((r) => r.publiable).map((r) => r.v)
const pub = ok.length
  ? await agent(`${socle('publication')} Variantes à publier : ${ok.join(', ')}. Variantes non publiables (ne pas publier, les lister dans non_publie) : ${variantes.filter((x) => !ok.includes(x)).join(', ') || 'aucune'}. Toujours git pull --rebase avant git push ; commandes longues via scripts/q.sh.`, { label: `publication:${slug}`, phase: 'Publication', schema: SCHEMA_PUB, effort: 'low', model: 'haiku' })
  : { urls: [], etat: 'rien à publier', non_publie: variantes }
log(`Publication ${slug} : ${pub?.urls?.join(' ') || 'aucune URL'}`)

phase('Leçons')
const amendements = resultats.filter(Boolean).flatMap((r) => r.revisions.filter(Boolean).flatMap((x) => x.amendements_prompts || []))
const lecons = FIGE
  ? (log(`Mode figé : étape Leçons sautée, ${amendements.length} amendement(s) proposé(s) non appliqué(s)`), { fige: true, amendements_proposes: amendements })
  : await agent(`${entete('gardien-des-lecons')}\nTu travailles dans le dépôt ${ROOT} (cd ${ROOT} avant toute commande), en français, sans poser de question. Lis ${ROOT}/agents/lecons/commun.md et les fichiers de rôle de ${ROOT}/agents/lecons/ concernés, les RAPPORT.md, REVUE-*.md et REVISION-*.md de ${ROOT}/sites/${slug}-*/ (grep ciblé si longs) et ces amendements proposés par les réviseurs : ${JSON.stringify(amendements)}. 1) Ajoute les leçons structurelles nouvelles à la fin de agents/lecons/<rôle>.md (construction, revue, revision, recherche, publication ou commun si elle vaut pour tous ; une ligne datée chacune, sans doublon, sans toucher à lecons-archive.md). 2) Pour chaque amendement pertinent et général, ajoute-le à la fin du prompt visé (agents/<prompt>.md) sous « ## Leçons intégrées », sans supprimer ni réécrire le reste. 3) git add agents && git commit -m "Intègre les leçons du restaurant ${slug}" && git pull --rebase && git push. Au plus 20 réponses. Réponds par la liste des leçons ajoutées et des prompts modifiés.`, { label: `lecons:${slug}`, phase: 'Leçons', model: 'sonnet' })

return { slug, recherche, resultats: resultats.filter(Boolean).map((r) => ({ v: r.v, publiable: r.publiable, verdicts: r.revues.filter(Boolean).map((x) => `${x.verdict} F0=${x.f0} F1=${x.f1}`), antislop: r.antislop ? { avant: r.antislop.avant, apres: r.antislop.apres } : null })), publication: pub, lecons }
