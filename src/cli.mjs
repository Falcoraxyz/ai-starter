import { realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { parse as parsePath } from 'node:path';
import { loadCatalog, SCOPES } from './catalog.mjs';
import { copyFoundation, readPkg, selfCommand } from './foundation.mjs';
import { makeT, pickLang } from './i18n.mjs';
import { run, versionOf, which } from './system.mjs';
import { ask, bold, choose, cyan, dim, green, isTTY, pause, red, yellow } from './ui.mjs';

// macOS memberi /var/... untuk folder sementara, padahal cwd-nya /private/var/....
// Samakan dulu supaya perbandingan path tidak salah.
const canonical = (p) => {
  try {
    return realpathSync(p);
  } catch {
    return p;
  }
};

const LOGO = [
  ' ___  ___  _  _    _   ',
  '|_ _||_ _|| \\| |  /_\\  ',
  ' | |  | | | .` | / _ \\ ',
  '|___||___||_|\\_|/_/ \\_\\',
];

class UsageError extends Error {
  constructor(key, vars = {}) {
    super(key);
    this.key = key;
    this.vars = vars;
  }
}

const list = (v, opt) => {
  if (!v || v.startsWith('-')) throw new UsageError('missingValue', { opt });
  return v.split(',').map((s) => s.trim()).filter(Boolean);
};

export function parseArgs(argv) {
  const o = { cmd: null, rest: [], yes: false, dry: false, noLaunch: false, with: [], agents: null, lang: null, scope: 'project', help: false, version: false };
  for (let i = 0; i < argv.length; i += 1) {
    const raw = argv[i];
    const [a, inline] = raw.startsWith('--') && raw.includes('=') ? [raw.slice(0, raw.indexOf('=')), raw.slice(raw.indexOf('=') + 1)] : [raw, undefined];
    const val = () => (inline !== undefined ? inline : argv[++i]);
    if (a === '-y' || a === '--yes') o.yes = true;
    else if (a === '--dry-run') o.dry = true;
    else if (a === '--no-launch') o.noLaunch = true;
    else if (a === '--with') o.with = list(val(), a);
    else if (a === '--agents') o.agents = list(val(), a);
    else if (a === '--lang') o.lang = list(val(), a)[0];
    else if (a === '--scope') {
      const v = list(val(), a)[0];
      if (!SCOPES.includes(v)) throw new UsageError('unknownScope', { v });
      o.scope = v;
    } else if (a === '-h' || a === '--help') o.help = true;
    else if (a === '-v' || a === '--version') o.version = true;
    else if (a.startsWith('-')) throw new UsageError('unknownOpt', { opt: a });
    else if (!o.cmd) o.cmd = a;
    else o.rest.push(a);
  }
  return o;
}

const pre = (argv) => {
  const i = argv.findIndex((a) => a === '--lang' || a.startsWith('--lang='));
  if (i < 0) return null;
  return argv[i].includes('=') ? argv[i].split('=')[1] : argv[i + 1];
};

export async function main(argv) {
  let o;
  try {
    o = parseArgs(argv);
  } catch (e) {
    if (!(e instanceof UsageError)) throw e;
    console.error(makeT(pickLang(pre(argv)))(e.key, e.vars));
    return 1;
  }
  const t = makeT(pickLang(o.lang));
  if (o.version) {
    console.log(readPkg().version);
    return 0;
  }
  if (o.help || o.cmd === 'help') {
    console.log(t('help'));
    return 0;
  }
  if (Number(process.versions.node.split('.')[0]) < 20) {
    console.error(t('needNode'));
    return 1;
  }
  const catalog = loadCatalog();
  switch (o.cmd ?? 'setup') {
    case 'setup': return setup(o, t, catalog);
    case 'add': return add(o, t, catalog);
    case 'list': return listPacks(t, catalog);
    case 'doctor': return doctor(t, catalog);
    default:
      console.error(t('unknownCmd', { cmd: o.cmd }));
      return 1;
  }
}

// ---------- util ----------

const L = (t, obj) => obj[t.lang] ?? obj.id;

function banner(t) {
  console.log(`\n${cyan(LOGO.join('\n'))}`);
  console.log(`${bold('AI Starter')} ${dim(`v${readPkg().version}`)}  ${dim('· ')}${t('tagline')}\n`);
}

function detectAgents(catalog) {
  return catalog.agents.map((a) => {
    for (const b of a.bins) {
      const path = which(b);
      if (path) return { ...a, bin: b, path, found: true };
    }
    return { ...a, bin: null, path: null, found: false };
  });
}

function printAgents(agents, t) {
  for (const a of agents) {
    if (a.found) console.log(`  ${green('✔')} ${a.name} ${dim(`(${a.bin}) ${versionOf(a.bin) ?? ''}`)}`);
    else console.log(`  ${dim('·')} ${dim(`${a.name}: ${t('notInstalled')}`)}`);
  }
}

function selectAgents(o, found, t) {
  if (!o.agents) return found;
  const out = [];
  for (const id of o.agents) {
    const a = found.find((x) => x.id === id);
    if (!a) {
      console.error(t('unknownAgent', { id }));
      return null;
    }
    out.push(a);
  }
  return out;
}

function pickPacks(catalog, ids, t) {
  const out = [];
  for (const id of ids) {
    const p = catalog.packs.find((x) => x.id === id);
    if (!p) {
      console.error(t('unknownPack', { id }));
      return null;
    }
    if (!out.includes(p)) out.push(p);
  }
  return out;
}

export function buildPlan(packs, agentIds, scope = 'project') {
  const plan = [];
  const unsupported = [];
  const seen = new Set();
  for (const pack of packs) {
    for (const step of pack.steps) {
      const targets = step.agents ?? [step.agent];
      const matched = targets.includes('*') ? agentIds : targets.filter((id) => agentIds.includes(id));
      if (!matched.length) continue;
      let argv = step.run ?? null;
      let applied = null;
      if (step.scopes) {
        argv = step.scopes[scope] ?? null;
        if (!argv) {
          unsupported.push({ pack, step, agents: matched, scope });
          continue;
        }
        applied = scope;
      }
      const key = JSON.stringify(argv ?? step.manual);
      if (seen.has(key)) continue;
      seen.add(key);
      plan.push({ pack, step, agents: matched, argv, applied });
    }
  }
  return { plan, unsupported };
}

function printPlan({ plan, unsupported }, t) {
  console.log(bold(t('planTitle')));
  let current = null;
  for (const { pack, step, agents, argv, applied } of plan) {
    if (current !== pack.id) {
      current = pack.id;
      console.log(`\n  ${bold(L(t, pack.name))}`);
    }
    const who = dim(`[${agents.join(', ')}]`);
    if (argv) {
      const scopeTag = dim(`· ${applied ? t('scopeTag', { scope: applied }) : t('scopeFixed')}`);
      console.log(`    ${cyan('$')} ${argv.join(' ')} ${who} ${scopeTag}`);
    } else {
      console.log(`    ${yellow('✋')} ${L(t, step.manual)} ${who} ${dim(`(${t('manualTag')})`)}`);
    }
    if (step.note) console.log(`      ${dim(L(t, step.note))}`);
  }
  if (unsupported.length) {
    console.log(yellow(`\n${t('scopeUnsupported', { n: unsupported.length, scope: unsupported[0].scope })}`));
    for (const { pack, step, agents } of unsupported) {
      const what = step.manual ? L(t, step.manual) : step.scopes && Object.keys(step.scopes).join(' / ');
      console.log(`  ${yellow('!')} ${L(t, pack.name)} ${dim(`[${agents.join(', ')}]`)} ${dim(`(${what ?? ''})`)}`);
    }
    console.log('');
  }
  console.log('');
}

function execute(plan, o, t) {
  const results = [];
  for (const item of plan) {
    const { step, argv } = item;
    if (!argv) results.push({ item, status: 'manual' });
    else if (o.dry) results.push({ item, status: 'dry' });
    else if (!which(argv[0])) results.push({ item, status: 'failed', why: t('binMissing', { bin: argv[0] }) });
    else {
      console.log(`\n${cyan('$')} ${argv.join(' ')}`);
      if (step.interactive) console.log(dim(t('interactiveNote')));
      const r = run(argv);
      const ok = r.status === 0;
      results.push({ item, status: ok ? 'ok' : 'failed', why: ok ? '' : r.error ? r.error.message : `exit ${r.status}` });
    }
  }
  return results;
}

function summarize(results, t) {
  const by = (s) => results.filter((r) => r.status === s);
  console.log(`\n${bold(t('sumTitle'))}`);
  if (by('ok').length) console.log(`  ${green('✔')} ${by('ok').length} ${t('sumOk')}`);
  if (by('dry').length) console.log(`  ${dim('·')} ${by('dry').length} ${t('sumDry')}`);
  for (const r of by('manual')) console.log(`  ${yellow('✋')} ${t('sumManual')}: ${L(t, r.item.step.manual)}`);
  for (const r of by('failed')) {
    console.log(`  ${red('✘')} ${t('sumFailed')}: ${r.item.argv.join(' ')} ${dim(`(${r.why})`)}`);
    console.log(`    ${dim(t('retry'))} ${r.item.argv.join(' ')}`);
  }
  return by('failed').length;
}

function needsPython(packs) {
  return packs.some((p) => (p.needs ?? []).includes('python'));
}
const hasPython = () => Boolean(which('python3') || which('python') || which('py'));

// ---------- commands ----------

async function setup(o, t, catalog) {
  const cwd = canonical(process.cwd());
  banner(t);
  if (cwd === canonical(homedir()) || parsePath(cwd).root === cwd) {
    console.error(red(t('badCwd')));
    return 1;
  }
  const interactive = isTTY() && !o.yes;
  if (!interactive && !o.yes && !o.dry) {
    console.error(t('needTty'));
    return 1;
  }

  console.log(dim(t('scanning')));
  const agents = detectAgents(catalog);
  printAgents(agents, t);
  console.log('');
  const found = agents.filter((a) => a.found);
  if (!found.length) {
    console.log(t('noAgents'));
    for (const a of agents) console.log(`  ${a.name}: ${a.install}`);
    return 1;
  }
  const selected = selectAgents(o, found, t);
  if (!selected) return 1;
  if (!selected.length) {
    console.error(t('noSelectedAgents'));
    return 1;
  }

  const ids = catalog.packs.filter((p) => p.default).map((p) => p.id);
  for (const id of o.with) if (!ids.includes(id)) ids.push(id);
  if (interactive) {
    for (const p of catalog.packs.filter((x) => !ids.includes(x.id))) {
      if (await ask(t('askPack', { name: L(t, p.name), summary: L(t, p.summary) }), 'n')) ids.push(p.id);
    }
  }
  const packs = pickPacks(catalog, ids, t);
  if (!packs) return 1;
  if (needsPython(packs) && !hasPython()) console.log(yellow(t('pythonMissing')));

  const agentIds = selected.map((a) => a.id);
  const built = buildPlan(packs, agentIds, o.scope);
  printPlan(built, t);
  if (o.dry) console.log(dim(`${t('dryNote')}\n`));
  else if (interactive && !(await ask(t('confirm'), 'y'))) {
    console.log(t('cancelled'));
    return 0;
  }

  const failed = summarize(execute(built.plan, o, t), t);

  console.log(`\n${bold(t('foundationTitle'))}`);
  try {
    const files = copyFoundation(cwd, { agents: agentIds, packs: packs.map((p) => p.id), lang: t.lang, scope: o.scope }, { dry: o.dry });
    console.log(`  ${o.dry ? dim('·') : green('✔')} ${t(o.dry ? 'foundationDry' : 'foundationDone', { n: files.length })}`);
  } catch (e) {
    console.error(red(t('foundationFail', { why: e.message })));
    return 1;
  }

  await launch(o, t, selected, cwd);
  return failed ? 1 : 0;
}

async function launch(o, t, selected, cwd) {
  const prompt = t('bootPrompt');
  const canLaunch = isTTY() && !o.noLaunch && !o.dry;
  if (!canLaunch) {
    console.log(`\n${t('launchSkip')}\n\n  ${bold(prompt)}\n`);
    return;
  }
  let agent = selected[0];
  if (selected.length > 1) {
    const i = await choose(`\n${t('launchChoose')}`, selected.map((a) => a.name));
    agent = selected[i];
  }
  const { mode, flag } = agent.launch;
  if (mode === 'manual') {
    console.log(`\n${t('launchManualHint', { name: agent.name })}\n\n  ${bold(prompt)}\n`);
    await pause(t('launchPause', { name: agent.name }));
    run([agent.bin], { cwd });
  } else {
    console.log(`\n${t('launchNow', { name: agent.name })}`);
    run(mode === 'flag' ? [agent.bin, flag, prompt] : [agent.bin, prompt], { cwd });
  }
}

async function add(o, t, catalog) {
  if (!o.rest.length) {
    console.error(t('addNeedPack'));
    return 1;
  }
  const packs = pickPacks(catalog, o.rest, t);
  if (!packs) return 1;
  const interactive = isTTY() && !o.yes;
  if (!interactive && !o.yes && !o.dry) {
    console.error(t('needTty'));
    return 1;
  }
  const found = detectAgents(catalog).filter((a) => a.found);
  if (!found.length) {
    console.log(t('noAgents'));
    for (const a of catalog.agents) console.log(`  ${a.name}: ${a.install}`);
    return 1;
  }
  const selected = selectAgents(o, found, t);
  if (!selected) return 1;
  if (needsPython(packs) && !hasPython()) console.log(yellow(t('pythonMissing')));
  const built = buildPlan(packs, selected.map((a) => a.id), o.scope);
  printPlan(built, t);
  if (o.dry) console.log(dim(`${t('dryNote')}\n`));
  else if (interactive && !(await ask(t('confirm'), 'y'))) {
    console.log(t('cancelled'));
    return 0;
  }
  return summarize(execute(built.plan, o, t), t) ? 1 : 0;
}

function listPacks(t, catalog) {
  console.log(`\n${bold(t('listTitle'))}\n`);
  for (const p of catalog.packs) {
    console.log(`  ${bold(p.id)} ${dim(`· ${t(p.default ? 'defaultTag' : 'optionalTag')}`)}`);
    console.log(`    ${L(t, p.name)}`);
    console.log(`    ${L(t, p.summary)}`);
    console.log(`    ${dim(`${p.homepage} · ${p.license}`)}`);
    const rows = catalog.agents.map((a) => {
      const s = p.steps.filter((x) => (x.agents ?? [x.agent]).some((id) => id === a.id || id === '*'));
      const kind = !s.length ? '–' : s.every((x) => x.run || x.scopes) ? t('auto') : t('manual');
      return `${a.id}: ${kind}`;
    });
    console.log(`    ${dim(rows.join(' · '))}\n`);
  }
  return 0;
}

function doctor(t, catalog) {
  console.log(`\n${bold(t('doctorTitle'))}\n`);
  const line = (ok, label, extra = '') => console.log(`  ${ok ? green('✔') : red('✘')} ${label} ${dim(extra)}`);
  const nodeOk = Number(process.versions.node.split('.')[0]) >= 20;
  line(nodeOk, 'Node.js', process.versions.node);
  line(Boolean(which('npx')), 'npx');
  line(Boolean(which('git')), 'git', versionOf('git') ?? '');
  line(hasPython(), 'Python 3', hasPython() ? '' : t('designPack'));
  console.log('');
  printAgents(detectAgents(catalog), t);
  console.log(`\n  ${dim(`ai-starter: ${selfCommand()}`)}\n`);
  return nodeOk ? 0 : 1;
}
