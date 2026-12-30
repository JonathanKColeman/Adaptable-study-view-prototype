// Runs the compiled generator against the mock Figma API, then simulates the
// prototype interactions and checks the study requirements.
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const M = require('./mockfigma');

const results = [];
function ok(name, cond, detail = '') { results.push({ name, pass: !!cond, detail }); if (!cond) console.log('FAIL:', name, detail); }

async function build(opts = {}) {
  global.__SIM_STORE = null;
  global.__NO_ITALIC = !!opts.noItalic;
  const figma = M.makeFigma();
  const ctx = vm.createContext({ figma, console, Math, JSON, Date, Promise, setTimeout });
  const code = fs.readFileSync(path.join(__dirname, '..', 'code.js'), 'utf8');
  vm.runInContext(code, ctx, { filename: 'code.js' });
  for (let i = 0; i < 400 && !figma._closed; i++) await new Promise(r => setTimeout(r, 10));
  return { figma, ctx };
}

function evalData(d, store) {
  if (d.type === 'VARIABLE_ALIAS') return store.get(d.value.id);
  if (d.type === 'EXPRESSION') {
    const a = d.value.expressionArguments.map(x => evalData(x, store));
    switch (d.value.expressionFunction) {
      case 'MULTIPLICATION': return a[0] * a[1];
      case 'ADDITION': return a[0] + a[1];
      case 'SUBTRACTION': return a[0] - a[1];
      case 'DIVISION': return a[0] / a[1];
      case 'EQUALS': return a[0] === a[1];
      case 'LESS_THAN': return a[0] < a[1];
      case 'LESS_THAN_OR_EQUAL': return a[0] <= a[1];
      case 'GREATER_THAN': return a[0] > a[1];
      case 'GREATER_THAN_OR_EQUAL': return a[0] >= a[1];
      case 'NOT_EQUAL': return a[0] !== a[1];
      case 'AND': return a[0] && a[1];
      case 'OR': return a[0] || a[1];
      case 'NOT': return !a[0];
      default: throw new Error('fn ' + d.value.expressionFunction);
    }
  }
  return d.value;
}
function runActions(acts, store, sim) {
  for (const a of acts) {
    if (a.type === 'SET_VARIABLE') store.set(a.variableId, evalData(a.variableValue, store));
    else if (a.type === 'CONDITIONAL') {
      // if/else, as in Figma: the first block runs when its condition is true, otherwise the second
      const [ifBlock, elseBlock] = a.conditionalBlocks;
      if (evalData(ifBlock.condition, store) === true) runActions(ifBlock.actions, store, sim);
      else if (elseBlock) runActions(elseBlock.actions, store, sim);
    } else if (a.type === 'NODE' && a.navigation === 'NAVIGATE') { sim.history.push(sim.frame); sim.frame = sim.byId.get(a.destinationId); sim.scrolls.push('top'); }
    else if (a.type === 'NODE' && a.navigation === 'SCROLL_TO') sim.scrolls.push(sim.byId.get(a.destinationId));
    else if (a.type === 'BACK') { sim.frame = sim.history.pop(); }
  }
  M.markDirty();
}
function topFrameOf(n) { let p = n; while (p.parent && p.parent.type !== 'PAGE') p = p.parent; return p; }
function shown(n) { let p = n; while (p && p.type !== 'PAGE') { if (!p.visible) return false; p = p.parent; } return true; }
function reactive(frame) { return frame.findAll(n => n.reactions && n.reactions.length); }

(async () => {
  // ----------------------------------------------------------- build ----
  const { figma, ctx } = await build();
  ok('Generator completes on the mock API', figma._closed && figma._closed.startsWith('Prototype built'), figma._closed);
  const G = (name) => vm.runInContext(name, ctx);
  const CHECKS = G('CHECKS'), WARN = G('WARN');
  for (const c of CHECKS) ok('[builder check] ' + c.name, c.ok, c.detail);
  ok('No builder warnings', WARN.length === 0, WARN.join(' | '));
  const { figma: f2, ctx: ctx2 } = await build({ noItalic: true });
  ok('Generator still completes without Inter Italic', f2._closed.startsWith('Prototype built') && vm.runInContext('WARN', ctx2).length === 1, f2._closed);
  // Starter plan: interactions with several actions or conditions are refused by Figma
  {
    global.__STARTER = true;
    const { figma: fs1, ctx: cs1 } = await build();
    global.__STARTER = false;
    const rootS = M.getRoot();
    const protoS = rootS.children.filter(p => p.name === 'Prototype')[0];
    const launcherS = protoS.children.filter(n => n.name === 'Start screen')[0];
    const tilesS = launcherS.findAll(n => /^Open /.test(n.name));
    const navOnly = tilesS.every(t => t.reactions.length === 1 && t.reactions[0].actions.length === 1 && t.reactions[0].actions[0].navigation === 'NAVIGATE');
    const notice = protoS.children.some(n => n.name === 'Incomplete build notice');
    ok('Starter plan: the build is reported as incomplete, tiles still open their frames and a notice is placed on the canvas', fs1._closed.startsWith('Incomplete build') && navOnly && notice && vm.runInContext('PLAN_BLOCKED', cs1) === true, fs1._closed);
  }
  // rebuild in the same file must not duplicate pages
  const { figma: f3, ctx: ctx3 } = await build();
  const root = M.getRoot();
  const proto = root.children.filter(p => p.name === 'Prototype')[0];
  const byId = new Map();
  for (const page of root.children) for (const n of page.findAll(() => true)) byId.set(n.id, n);
  for (const page of root.children) byId.set(page.id, page);
  const V = G.call(null, 'V');
  const VAR_DEFS = G('VAR_DEFS'), DERIVED = G('DERIVED'), TS = G('TS'), LS = G('LS'), WIDTHS = G('WIDTHS'), PASSAGES = G('PASSAGES');
  const Vb = vm.runInContext('V', ctx);
  const frames = proto.children.filter(n => n.type === 'FRAME');
  const frameByName = new Map(frames.map(f => [f.name, f]));
  ok('Prototype page has launcher, display check, pause and 12 condition frames', frames.length === 15, frames.map(f => f.name).join(', '));
  ok('Flow starting points: start screen plus 12 conditions', proto.flowStartingPoints.length === 13);
  const vars = new Map([...M.VARIABLES.values()].map(v => [v.name, v]));
  const defaults = new Map([...M.VARIABLES.values()].map(v => [v.id, v.valuesByMode[M.MODE]]));
  const key2id = {}; for (const [k] of VAR_DEFS) key2id[k] = Vb[k].id;
  const val = (store, k) => store.get(key2id[k]);

  // ---------------------------------------------- reaction targets -----
  let badTargets = [];
  for (const fr of frames) for (const n of reactive(fr)) {
    const walk = (acts) => { for (const a of acts) {
      if (a.type === 'NODE') {
        const d = byId.get(a.destinationId);
        if (!d) badTargets.push(n.name + ' -> missing');
        else if (a.navigation === 'NAVIGATE' && !(d.parent === proto)) badTargets.push(n.name + ' navigates to a non-top frame');
        else if (a.navigation === 'SCROLL_TO' && topFrameOf(d) !== fr) badTargets.push(n.name + ' scrolls outside its frame');
      }
      if (a.type === 'CONDITIONAL') for (const b of a.conditionalBlocks) walk(b.actions);
    } };
    walk(n.reactions[0].actions);
  }
  ok('Every navigation goes to a top-level frame on the same page and every scroll stays in its own frame', badTargets.length === 0, badTargets.slice(0, 5).join('; '));

  // O and F are fixed: no variable bindings
  for (const fr of frames) {
    if (/ · [OF]$/.test(fr.name)) {
      const bound = fr.findAll(n => Object.keys(n.boundVariables || {}).length > 0).filter(n => !(n.type === 'INSTANCE'));
      ok(fr.name + ' has no variable bindings (presentation fixed)', bound.length === 0, bound.map(n => n.name).slice(0, 3).join(', '));
      const r = reactive(fr).map(n => n.name);
      ok(fr.name + ' has only the return-to-start control', r.length === 1 && r[0] === 'Button: Return to the start screen', r.join(', '));
    }
  }

  // ------------------------------------------------------ simulator ----
  const launcher = frameByName.get('Start screen');
  function newSim() {
    const store = new Map(defaults);
    global.__SIM_STORE = store; M.markDirty();
    return { store, frame: launcher, history: [], scrolls: [], byId };
  }
  function click(sim, node) {
    if (!shown(node)) throw new Error('clicked hidden node ' + node.name);
    runActions(node.reactions[0].actions, sim.store, sim);
  }
  function invariants(store) {
    const e = [];
    const fs_ = val(store, 'fsBody'), r = val(store, 'ratio'), d = DERIVED[fs_];
    if (!d) e.push('text size off-scale ' + fs_);
    else {
      if (Math.abs(val(store, 'lhBody') - fs_ * r) > 1e-9) e.push('body line height');
      if (Math.abs(val(store, 'lhSmall') - d.sm * r) > 1e-9) e.push('small line height');
      for (const [k, dk] of [['fsH1', 'h1'], ['fsH2', 'h2'], ['fsSmall', 'sm'], ['lhH1', 'lh1'], ['lhH2', 'lh2'], ['paraGap', 'pg'], ['secGap', 'sp']]) if (val(store, k) !== d[dk]) e.push(k);
    }
    const one = (keys, pred) => keys.filter(k => val(store, k)).length === 1 && keys.every(k => val(store, k) === pred(k));
    if (!one(TS.map(s => 'selTS' + s), k => k === 'selTS' + fs_)) e.push('text size selection');
    if (!one(LS.map(x => 'selLS' + x.toFixed(1)), k => k === 'selLS' + r.toFixed(1))) e.push('line spacing selection');
    const w = WIDTHS.filter(x => x.w === val(store, 'width'))[0];
    if (!w) e.push('width off-scale'); else if (!one(WIDTHS.map(x => 'selW' + x.key), k => k === 'selW' + w.key)) e.push('width selection');
    if (val(store, 'lblTS') !== fs_ + ' px' || val(store, 'lblLS') !== r.toFixed(1) || (w && val(store, 'lblW') !== w.label)) e.push('labels');
    if (val(store, 'focusOn') === val(store, 'focusOff')) e.push('focus on/off');
    if (val(store, 'lblFocus') !== (val(store, 'focusOn') ? 'On' : 'Off')) e.push('focus label');
    const idx = val(store, 'focusIndex');
    if (![1, 2, 3, 4, 5].includes(idx)) e.push('focus index ' + idx);
    const shows = [1, 2, 3, 4, 5].map(i => val(store, 'show' + i));
    if (val(store, 'focusOn')) {
      if (!(shows.filter(Boolean).length === 1 && shows[idx - 1])) e.push('focus shows ' + shows);
      if (val(store, 'hasPrev') !== idx > 1 || val(store, 'hasNext') !== idx < 5) e.push('prev/next');
    } else if (!shows.every(Boolean)) e.push('sections hidden while focus off');
    if (val(store, 'panelOpen') === val(store, 'panelClosed')) e.push('panel flags');
    if (val(store, 'confirmReset') === val(store, 'resetIdle')) e.push('reset flags');
    return e;
  }
  const settingsKeys = VAR_DEFS.map(x => x[0]).filter(k => !['panelOpen', 'panelClosed', 'confirmReset', 'resetIdle'].includes(k));
  const sameAsDefaults = (store, keys = settingsKeys) => keys.every(k => store.get(key2id[k]) === defaults.get(key2id[k]));

  const cFrames = frames.filter(f => / · C$/.test(f.name));
  ok('Four customisable frames (practice and three passages)', cFrames.length === 4);
  for (const cf of cFrames) {
    const pkey = cf.name.split(' · ')[0];
    const tile = launcher.findOne(n => n.name === 'Open ' + pkey + ' C');
    const fFrame = frameByName.get(pkey + ' · F');
    const named = (name) => cf.findAll(n => n.name === name && n.reactions && n.reactions.length);
    const chips = (label) => cf.findOne(n => n.name === 'Option: ' + label && n.parent && n.parent.name === 'Options');
    const panel = cf.findOne(n => n.name === 'Presentation settings panel');
    const sections = cf.findAll(n => /^Section \d$/.test(n.name) || n.name === 'References').filter(n => n.parent.name === 'Reading column');
    const focusTop = cf.findOne(n => n.name === 'Section Focus bar (top)');

    // fresh start from the launcher
    let sim = newSim();
    sim.store.set(key2id.fsBody, 24); // dirty state before launch
    click(sim, tile);
    ok(pkey + ' C: launcher opens the frame with every setting at its starting value', sim.frame === cf && sameAsDefaults(sim.store) && val(sim.store, 'panelOpen') === true);

    // each control changes only its own settings
    const groups = {
      text: ['fsBody', 'fsH1', 'fsH2', 'fsSmall', 'lhBody', 'lhH1', 'lhH2', 'lhSmall', 'paraGap', 'secGap', 'lblTS', ...TS.map(s => 'selTS' + s)],
      spacing: ['ratio', 'lhBody', 'lhSmall', 'lblLS', ...LS.map(x => 'selLS' + x.toFixed(1))],
      width: ['width', 'lblW', ...WIDTHS.map(w => 'selW' + w.key)],
    };
    const changedKeys = (before, after) => VAR_DEFS.map(x => x[0]).filter(k => before.get(key2id[k]) !== after.get(key2id[k]));
    let leak = [];
    const tryControl = (node, allowed, label) => {
      const before = new Map(sim.store);
      click(sim, node);
      const ch = changedKeys(before, sim.store).filter(k => !allowed.includes(k));
      if (ch.length) leak.push(label + ': ' + ch.join(','));
      const inv = invariants(sim.store); if (inv.length) leak.push(label + ' invariant ' + inv.join(','));
    };
    // set a non-default combination first so preservation is tested
    click(sim, chips('Wide')); click(sim, chips('2.0'));
    for (const s of TS) tryControl(chips(String(s)), groups.text, 'text ' + s);
    for (const x of LS) tryControl(chips(x.toFixed(1)), groups.spacing, 'spacing ' + x);
    for (const w of WIDTHS) tryControl(chips(w.label), groups.width, 'width ' + w.label);
    ok(pkey + ' C: text size, line spacing and width each change only their own settings', leak.length === 0, leak.slice(0, 4).join(' | '));
    // values reachable
    let reach = [];
    for (const s of TS) { click(sim, chips(String(s))); if (val(sim.store, 'fsBody') !== s) reach.push('size ' + s); }
    for (const x of LS) { click(sim, chips(x.toFixed(1))); if (val(sim.store, 'ratio') !== x) reach.push('spacing ' + x); }
    ok(pkey + ' C: every listed value can be selected and is shown as current', reach.length === 0, reach.join(', '));

    // element toggles
    let tog = [];
    for (const e of ['Location path', 'Site menu', 'Related information', 'Page footer']) {
      const row = cf.findOne(n => n.name === 'Toggle: ' + e);
      const k = { 'Location path': 'el_path', 'Site menu': 'el_menu', 'Related information': 'el_info', 'Page footer': 'el_footer' }[e];
      const before = new Map(sim.store);
      click(sim, row);
      const ch = changedKeys(before, sim.store);
      if (!(ch.length === 1 && ch[0] === k)) tog.push(e + ' changed ' + ch.join(','));
      click(sim, row);
      if (val(sim.store, k) !== before.get(key2id[k])) tog.push(e + ' not restored');
    }
    ok(pkey + ' C: each page-element control hides or restores only its own element', tog.length === 0, tog.join('; '));

    // Section Focus
    let foc = [];
    // Leaving Section Focus and reset return to the page header, which sits at the very top of
    // the frame, so the view matches the starting view of the condition.
    const pageTop = cf.findOne(n => n.name === 'Header');
    if (!pageTop || !shown(pageTop) || Math.abs(pageTop.absoluteBoundingBox.y - cf.absoluteBoundingBox.y) > 0.01) foc.push('page header is not at the top of the frame');
    const onChip = chips('On'), offChip = chips('Off');
    sim.scrolls = [];
    click(sim, offChip);
    if (sim.scrolls.length) foc.push('Off while already off moved the page');
    click(sim, onChip);
    if (!(val(sim.store, 'focusOn') && val(sim.store, 'focusIndex') === 1 && sections[0].visible && !sections[1].visible)) foc.push('On does not show section 1 only');
    if (sim.scrolls[sim.scrolls.length - 1] !== cf.findOne(n => n.name === 'Reading column').children[0]) foc.push('On does not scroll to the top of the passage');
    const next = cf.findOne(n => n.name === 'Button: Next section →');
    const prev = cf.findOne(n => n.name === 'Button: ← Previous section');
    if (shown(prev)) foc.push('Previous shown on section 1');
    for (let i = 2; i <= 5; i++) { click(sim, next); if (val(sim.store, 'focusIndex') !== i || !sections[i - 1].visible || sections.filter(s => s.visible).length !== 1) foc.push('next to ' + i); }
    if (shown(next)) foc.push('Next shown on the last section');
    for (let i = 4; i >= 1; i--) { click(sim, prev); if (val(sim.store, 'focusIndex') !== i) foc.push('prev to ' + i); }
    const goChips = cf.findAll(n => n.parent && n.parent.name === 'Sections' && /^Option: \d$/.test(n.name));
    for (const c of goChips) { const i = +c.name.slice(-1); click(sim, c); if (val(sim.store, 'focusIndex') !== i || !sections[i - 1].visible) foc.push('go to ' + i); }
    // settings preserved while in focus, and focus preserved while settings change
    click(sim, chips('22')); click(sim, chips('Narrow'));
    if (!(val(sim.store, 'focusOn') && val(sim.store, 'focusIndex') === 5)) foc.push('settings change altered focus');
    // route back
    click(sim, goChips[2]);
    sim.scrolls = [];
    const fullTop = cf.findOne(n => n.name === 'Button: Show complete passage');
    click(sim, fullTop);
    if (!(sections.every(s => s.visible) && !val(sim.store, 'focusOn'))) foc.push('complete passage not restored');
    if (sim.scrolls[sim.scrolls.length - 1] !== pageTop) foc.push('route back does not return to the top of the page');
    if (val(sim.store, 'fsBody') !== 22 || val(sim.store, 'width') !== 560) foc.push('route back changed settings');
    // the bottom link works too
    click(sim, onChip); click(sim, next); sim.scrolls = [];
    click(sim, cf.findOne(n => n.name === 'Show complete passage link'));
    if (!(sections.every(s => s.visible)) || sim.scrolls[0] !== pageTop) foc.push('bottom route back');
    // switching Section Focus off and on again returns to the section that was being read
    click(sim, onChip); click(sim, goChips[3]); click(sim, offChip); click(sim, onChip);
    if (!(val(sim.store, 'focusIndex') === 4 && sections[3].visible && sections.filter(s => s.visible).length === 1)) foc.push('Off then On does not return to section 4');
    click(sim, offChip);
    ok(pkey + ' C: Section Focus starts off, shows one section with its position, reaches every section in both directions and returns to the complete passage', foc.length === 0, foc.join('; '));

    // reset
    let rs = [];
    click(sim, onChip); click(sim, goChips[3]); // Section Focus on, showing section 4
    const idxBefore = val(sim.store, 'focusIndex');
    click(sim, cf.findOne(n => n.name === 'Toggle: Site menu'));
    click(sim, chips('1.4'));
    const resetBtn = cf.findOne(n => n.name === 'Button: Reset to starting layout');
    click(sim, resetBtn);
    if (!(val(sim.store, 'confirmReset') && !shown(resetBtn))) rs.push('confirmation not shown');
    click(sim, cf.findOne(n => n.name === 'Button: Cancel'));
    if (val(sim.store, 'fsBody') !== 22) rs.push('cancel changed settings');
    click(sim, resetBtn); sim.scrolls = [];
    click(sim, cf.findOne(n => n.name === 'Button: Reset'));
    if (!sameAsDefaults(sim.store)) rs.push('not at defaults: ' + settingsKeys.filter(k => sim.store.get(key2id[k]) !== defaults.get(key2id[k])).join(','));
    if (sim.scrolls[0] !== pageTop) rs.push('reset does not return to the top of the page');
    sim.scrolls = [];
    click(sim, resetBtn); click(sim, cf.findOne(n => n.name === 'Button: Reset'));
    if (sim.scrolls.length !== 1) rs.push('reset with focus off should return to the top once');
    ok(pkey + ' C: reset (with confirmation) restores the exact starting values and switches Section Focus off', rs.length === 0, rs.join('; '));

    // panel hide/show changes nothing else
    const before = new Map(sim.store);
    click(sim, cf.findOne(n => n.name === 'Button: Hide'));
    const opener = cf.findOne(n => n.name === 'Show presentation settings');
    const hiddenOk = !shown(panel) && shown(opener);
    click(sim, opener);
    const ch = changedKeys(before, sim.store);
    ok(pkey + ' C: hiding and showing the panel changes no reading setting', hiddenOk && ch.length === 0 && shown(panel), ch.join(','));

    // random walk with invariants and geometry
    const clickable = () => reactive(cf).filter(n => shown(n) && !n.name.startsWith('Button: Return'));
    let rnd = 12345; const rand = (n) => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd % n; };
    let bad = [];
    for (let i = 0; i < 3000; i++) {
      const cs = clickable();
      const n = cs[rand(cs.length)];
      click(sim, n);
      const inv = invariants(sim.store);
      if (inv.length) { bad.push(n.name + ': ' + inv.join(',')); break; }
      if (i % 50 === 0) {
        // geometry in the mock layout engine
        const col = cf.findOne(x => x.name === 'Reading column');
        const cb = col.absoluteBoundingBox, fb = cf.absoluteBoundingBox;
        const cx = cb.x - fb.x;
        if (Math.abs(cx - (1440 - cb.width) / 2) > 0.5 || cb.width !== val(sim.store, 'width')) bad.push('column not centred at width ' + cb.width);
        if (cx + cb.width > 1152 - 16) bad.push('column under panel');
        const rail = cf.findOne(x => x.name === 'Left rail');
        if (shown(rail) && (val(sim.store, 'el_menu') || val(sim.store, 'el_info'))) { const rb = rail.absoluteBoundingBox; if (rb.x - fb.x + rb.width > cx - 16) bad.push('rail meets column'); }
      }
    }
    ok(pkey + ' C: 3000 random control presses keep every setting consistent and the column clear of the side areas', bad.length === 0, bad.slice(0, 3).join(' | '));
    // after the walk, return to start, then launcher gives fresh defaults
    click(sim, cf.findOne(n => n.name === 'Button: Return to the start screen'));
    const keep = new Map(sim.store);
    click(sim, launcher.findOne(n => n.name === 'Go back to the previous page'));
    ok(pkey + ' C: "Go back to the previous page" returns to the same page without changing settings', sim.frame === cf && changedKeys(keep, sim.store).length === 0);
    click(sim, cf.findOne(n => n.name === 'Button: Return to the start screen'));
    click(sim, tile);
    ok(pkey + ' C: starting the condition again from the launcher gives fresh starting values', sim.frame === cf && sameAsDefaults(sim.store) && val(sim.store, 'panelOpen') && !val(sim.store, 'confirmReset'));

    // F and C render identically at the start (mock layout, approximate)
    sim = newSim(); click(sim, tile);
    const contentF = fFrame.findAll(n => n.type === 'TEXT' && n.getPluginData('asv')), contentC = cf.findAll(n => n.type === 'TEXT' && n.getPluginData('asv') && JSON.parse(n.getPluginData('asv')).role === 'content');
    const cF = contentF.filter(n => JSON.parse(n.getPluginData('asv')).role === 'content');
    const rel = (n, fr) => { const b = n.absoluteBoundingBox, f = fr.absoluteBoundingBox; return [b.x - f.x, b.y - f.y, b.width, b.height].map(x => Math.round(x * 100) / 100).join(','); };
    const diffs = cF.filter((n, i) => rel(n, fFrame) !== rel(contentC[i], cf) || n.characters !== contentC[i].characters || n.fontSize !== contentC[i].fontSize);
    ok(pkey + ': F and the starting state of C match item by item (mock layout)', cF.length === contentC.length && diffs.length === 0, diffs.slice(0, 2).map(n => n.name).join(', '));
  }

  // ------------------------------------------------ added for build 1.0.0 ----
  // No setting carries over between passages: change settings in one C frame, return to the start
  // screen and open every other condition. Each opens with the starting values.
  {
    let carry = [];
    for (const cf of cFrames) {
      const pkey = cf.name.split(' · ')[0];
      const sim = newSim();
      click(sim, launcher.findOne(n => n.name === 'Open ' + pkey + ' C'));
      const chip = (label) => cf.findOne(n => n.name === 'Option: ' + label && n.parent && n.parent.name === 'Options');
      click(sim, chip('24')); click(sim, chip('2.0')); click(sim, chip('Wide'));
      click(sim, cf.findOne(n => n.name === 'Toggle: Site menu'));
      click(sim, chip('On'));
      click(sim, cf.findOne(n => n.name === 'Button: Return to the start screen'));
      for (const p of PASSAGES) for (const m of ['O', 'F', 'C']) {
        if (p.code === pkey && m === 'C') continue;
        const s2 = { store: new Map(sim.store), frame: launcher, history: [], scrolls: [], byId };
        global.__SIM_STORE = s2.store; M.markDirty();
        click(s2, launcher.findOne(n => n.name === 'Open ' + p.code + ' ' + m));
        if (!sameAsDefaults(s2.store) || !val(s2.store, 'panelOpen')) carry.push(pkey + ' C -> ' + p.code + ' ' + m);
      }
    }
    ok('No setting carries over: after changes in any C frame, every other tile opens with the starting values', carry.length === 0, carry.slice(0, 4).join(', '));
  }

  // O and F show every section and the references, with no hidden content
  {
    let hid = [];
    for (const fr of frames.filter(f => / · [OF]$/.test(f.name))) {
      const secs = fr.findAll(n => (/^Section \d$/.test(n.name) || n.name === 'References') && n.parent && n.parent.name === 'Reading column');
      if (secs.length !== 5 || !secs.every(shown)) hid.push(fr.name);
    }
    ok('O and F frames show all four sections and the references (nothing can be hidden)', hid.length === 0, hid.join(', '));
  }

  // Controls never change the passage content: after random use, every content text matches the source
  {
    let changed = [];
    for (const cf of cFrames) {
      const pkey = cf.name.split(' · ')[0];
      const p = PASSAGES.filter(x => x.code === pkey)[0];
      const sim = newSim();
      click(sim, launcher.findOne(n => n.name === 'Open ' + pkey + ' C'));
      const clickable = () => reactive(cf).filter(n => shown(n) && !n.name.startsWith('Button: Return'));
      let rnd = 777; const rand = (k) => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd % k; };
      for (let i = 0; i < 500; i++) { const cs = clickable(); click(sim, cs[rand(cs.length)]); }
      const texts = cf.findAll(n => n.type === 'TEXT' && n.getPluginData('asv') && JSON.parse(n.getPluginData('asv')).role === 'content').map(n => n.characters);
      const expected = [p.title, ...p.sections.flatMap(s => [s.heading, ...s.paragraphs]), p.figureCaption, 'References', ...p.references.map(r => r.replace(/\*/g, ''))];
      if (JSON.stringify(texts.slice().sort()) !== JSON.stringify(expected.slice().sort())) changed.push(pkey);
    }
    ok('Controls never change the passage content: after 500 random presses, every content text still matches the source', changed.length === 0, changed.join(', '));
  }

  // Every combination of the reading settings (5 sizes x 4 spacings x 3 widths x 16 element states,
  // 960 per frame) in the mock layout engine: column centred at its width, clear of the panel and the
  // left rail, every content item inside the column, the Section Focus bar inside the column.
  {
    let bad = [], combos = 0;
    const setv2 = (store, k, v) => store.set(key2id[k], v);
    for (const cf of cFrames) {
      const store = new Map(defaults);
      global.__SIM_STORE = store;
      const col = cf.findOne(x => x.name === 'Reading column');
      const rail = cf.findOne(x => x.name === 'Left rail');
      const panel = cf.findOne(n => n.name === 'Presentation settings panel');
      const contents = cf.findAll(n => n.getPluginData && n.getPluginData('asv') && ['content', 'figure'].includes(JSON.parse(n.getPluginData('asv')).role));
      const bar = cf.findOne(n => n.name === 'Section Focus bar (top)');
      const barB = cf.findOne(n => n.name === 'Section Focus bar (bottom)');
      for (const s of TS) for (const r of LS) for (const w of WIDTHS) for (let e = 0; e < 16; e++) {
        const d = DERIVED[s];
        setv2(store, 'fsBody', s); setv2(store, 'fsH1', d.h1); setv2(store, 'fsH2', d.h2); setv2(store, 'fsSmall', d.sm);
        setv2(store, 'lhBody', s * r); setv2(store, 'lhSmall', d.sm * r); setv2(store, 'lhH1', d.lh1); setv2(store, 'lhH2', d.lh2);
        setv2(store, 'paraGap', d.pg); setv2(store, 'secGap', d.sp); setv2(store, 'ratio', r); setv2(store, 'width', w.w);
        setv2(store, 'el_path', !!(e & 1)); setv2(store, 'el_menu', !!(e & 2)); setv2(store, 'el_info', !!(e & 4)); setv2(store, 'el_footer', !!(e & 8));
        // Section Focus on, showing section 1, for every second combination, so both states are covered
        const focus = (combos % 2) === 1;
        setv2(store, 'focusOn', focus); setv2(store, 'focusOff', !focus);
        for (let j = 1; j <= 5; j++) setv2(store, 'show' + j, focus ? j === 1 : true);
        M.markDirty();
        combos++;
        const fb = cf.absoluteBoundingBox, cb = col.absoluteBoundingBox;
        const cx = cb.x - fb.x;
        const tag = cf.name + ' ' + s + '/' + r + '/' + w.label + '/e' + e + (focus ? '/focus' : '');
        if (cb.width !== w.w || Math.abs(cx - (1440 - w.w) / 2) > 0.5) bad.push(tag + ': column at ' + cx + ' width ' + cb.width);
        const pb = panel.absoluteBoundingBox;
        if (cx + cb.width > pb.x - fb.x - 16) bad.push(tag + ': column reaches the panel');
        if ((store.get(key2id.el_menu) || store.get(key2id.el_info))) { const rb = rail.absoluteBoundingBox; if (rb.x - fb.x + rb.width > cx - 16) bad.push(tag + ': rail meets the column'); }
        for (const n of contents) {
          if (!shown(n)) continue;
          const b = n.absoluteBoundingBox;
          if (b.x < cb.x - 0.5 || b.x + b.width > cb.x + cb.width + 0.5) { bad.push(tag + ': ' + n.name + ' outside the column'); break; }
        }
        for (const bb of [bar, barB]) {
          if (!shown(bb)) continue;
          const kids = bb.findAll(() => true).filter(shown);
          for (const k of kids) { const b = k.absoluteBoundingBox; if (b.x + b.width > cb.x + cb.width + 0.5) { bad.push(tag + ': ' + bb.name + ' item ' + k.name + ' overflows'); break; } }
        }
        if (bad.length > 20) break;
      }
    }
    ok('Every combination of text size, line spacing, width and page elements (' + combos + ' layouts in the mock engine) keeps the column centred, clear of the panel and rail, with all content and the Section Focus bars inside it', bad.length === 0, bad.slice(0, 4).join(' | '));
  }

  // launcher: every tile goes where it says
  let tiles = [];
  for (const p of PASSAGES) for (const m of ['O', 'F', 'C']) {
    const sim = newSim();
    click(sim, launcher.findOne(n => n.name === 'Open ' + p.code + ' ' + m));
    if (sim.frame.name !== p.code + ' · ' + m) tiles.push(p.code + ' ' + m);
  }
  ok('Launcher: each of the 12 tiles opens the matching frame', tiles.length === 0, tiles.join(', '));
  {
    const sim = newSim();
    click(sim, launcher.findOne(n => n.name === 'Display check'));
    const a = sim.frame.name;
    click(sim, sim.frame.findOne(n => n.name === 'Button: Return to the start screen'));
    click(sim, launcher.findOne(n => n.name === 'Pause screen'));
    const b = sim.frame.name;
    ok('Launcher: display check and pause screen open and return', a === 'Display check' && b === 'Pause screen');
  }

  // decorative-control check: every C control changes a bound variable or moves the view
  {
    const boundIds = new Set();
    for (const page of root.children) for (const n of page.findAll(() => true)) for (const b of Object.values(n.boundVariables || {})) boundIds.add(b.id);
    let dec = [];
    for (const cf of cFrames) for (const n of reactive(cf)) {
      const ids = new Set(); let nav = false;
      const walk = (acts) => { for (const a of acts) { if (a.type === 'SET_VARIABLE') ids.add(a.variableId); if (a.type === 'NODE' || a.type === 'BACK') nav = true; if (a.type === 'CONDITIONAL') for (const b of a.conditionalBlocks) walk(b.actions); } };
      walk(n.reactions[0].actions);
      if (!nav && ![...ids].some(id => boundIds.has(id))) dec.push(n.name);
    }
    ok('No decorative controls: every control changes something that is displayed or moves the view', dec.length === 0, dec.join(', '));
    // unused variables
    const used = new Set([...boundIds]);
    const setIds = new Set();
    for (const fr of frames) for (const n of reactive(fr)) { const walk = (acts) => { for (const a of acts) { if (a.type === 'SET_VARIABLE') setIds.add(a.variableId); if (a.type === 'CONDITIONAL') for (const b of a.conditionalBlocks) { if (b.condition) JSON.stringify(b.condition).replace(/VariableID:\d+/g, m => used.add(m)); walk(b.actions); } } }; walk(n.reactions[0].actions); }
    const unusedVars = [...M.VARIABLES.values()].filter(v => !used.has(v.id) && !setIds.has(v.id)).map(v => v.name);
    ok('Every variable is used by a layer or an interaction', unusedVars.length === 0, unusedVars.join(', '));
  }

  // content parity directly from the passages
  {
    let par = [];
    for (const p of PASSAGES) {
      const lists = ['O', 'F', 'C'].map(m => frameByName.get(p.code + ' · ' + m).findAll(n => n.getPluginData && n.getPluginData('asv') && ['content', 'figure'].includes(JSON.parse(n.getPluginData('asv')).role)).map(n => n.type === 'TEXT' ? n._characters : 'FIG:' + n.mainComponent.name));
      if (!(JSON.stringify(lists[0]) === JSON.stringify(lists[1]) && JSON.stringify(lists[1]) === JSON.stringify(lists[2]))) par.push(p.code);
      const expected = [p.title, ...p.sections.flatMap(s => [s.heading, ...s.paragraphs]), p.figureCaption, 'References', ...p.references.map(r => r.replace(/\*/g, ''))];
      const texts = lists[0].filter(x => !x.startsWith('FIG:'));
      if (expected.some(e => !texts.includes(e)) || texts.length !== expected.length) par.push(p.code + ' text differs from source');
    }
    ok('Every passage text, heading, caption and reference appears unchanged in all three versions', par.length === 0, par.join(', '));
  }

  const passed = results.filter(r => r.pass).length;
  console.log('\n' + passed + ' of ' + results.length + ' tests passed');
  fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
  process.exit(passed === results.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
