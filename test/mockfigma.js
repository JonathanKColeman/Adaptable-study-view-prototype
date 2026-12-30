// Minimal mock of the Figma Plugin API used by the generator, with a simple
// auto layout engine. It enforces a few rules that the real API enforces, so
// that ordering mistakes are caught before running inside Figma.
'use strict';

let NEXT_ID = 1;
let DIRTY = true;
const LOADED_FONTS = new Set();
let ROOT = null;
let CURRENT_PAGE = null;
const VARIABLES = new Map();
const COLLECTIONS = new Map();
const MODE = 'mode:1';

function fontKey(f) { return f.family + '|' + f.style; }

function resolveBound(node, field, fallback) {
  const b = node.boundVariables && node.boundVariables[field];
  if (!b) return fallback;
  const v = VARIABLES.get(b.id);
  if (!v) throw new Error('bound variable missing ' + b.id);
  const val = (global.__SIM_STORE && global.__SIM_STORE.has(v.id)) ? global.__SIM_STORE.get(v.id) : v.valuesByMode[MODE];
  return val;
}

const NODES = new Map();
class BaseNode {
  constructor(type) {
    this.id = 'n' + (NEXT_ID++);
    NODES.set(this.id, this);
    this.type = type;
    this.name = type;
    this.parent = null;
    this._visible = true;
    this._x = 0; this._y = 0; this._w = 100; this._h = 100;
    this.boundVariables = {};
    this.reactions = [];
    this.pluginData = {};
    this.fills = [];
    this.strokes = [];
    this.effects = [];
    this.constraints = { horizontal: 'MIN', vertical: 'MIN' };
    this._layoutPositioning = 'AUTO';
    this._lsh = 'FIXED'; this._lsv = 'FIXED';
    this.layoutGrow = 0;
    this.removed = false;
  }
  get visible() { return resolveBound(this, 'visible', this._visible); }
  set visible(v) { this._visible = v; DIRTY = true; }
  get x() { return this._x; } set x(v) { this._x = v; DIRTY = true; }
  get y() { return this._y; } set y(v) { this._y = v; DIRTY = true; }
  get width() { layoutAll(); return this._w; }
  get height() { layoutAll(); return this._h; }
  resize(w, h) {
    if (!(w > 0 && h > 0)) throw new Error('resize: invalid size ' + w + 'x' + h + ' on ' + this.name);
    this._w = w; this._h = h; DIRTY = true;
    if (this.layoutMode && this.layoutMode !== 'NONE') { this._lsh = 'FIXED'; this._lsv = 'FIXED'; }
  }
  setPluginData(k, v) { this.pluginData[k] = v; }
  getPluginData(k) { return this.pluginData[k] || ''; }
  setBoundVariable(field, variable) {
    const allowedNode = ['height', 'width', 'characters', 'itemSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'visible', 'cornerRadius', 'minWidth', 'maxWidth', 'opacity', 'counterAxisSpacing'];
    const allowedText = ['fontFamily', 'fontSize', 'fontStyle', 'fontWeight', 'letterSpacing', 'lineHeight', 'paragraphSpacing', 'paragraphIndent'];
    if (!allowedNode.includes(field) && !(this.type === 'TEXT' && allowedText.includes(field))) throw new Error('field not bindable: ' + field);
    if (field === 'characters' && this.type !== 'TEXT') throw new Error('characters on non-text');
    if (variable === null) { delete this.boundVariables[field]; return; }
    const want = { visible: 'BOOLEAN', characters: 'STRING' }[field] || 'FLOAT';
    if (variable.resolvedType !== want) throw new Error('type mismatch binding ' + field + ': ' + variable.resolvedType);
    if (field === 'width' && this.parent && this.parent.layoutMode && this.parent.layoutMode !== 'NONE' && this._lsh === 'FILL') throw new Error('binding width on FILL node');
    this.boundVariables[field] = { type: 'VARIABLE_ALIAS', id: variable.id };
    DIRTY = true;
  }
  async setReactionsAsync(r) { validateReactions(r, this); this.reactions = r; }
  remove() {
    if (this.parent) { const i = this.parent.children.indexOf(this); if (i >= 0) this.parent.children.splice(i, 1); }
    this.parent = null; this.removed = true; DIRTY = true;
  }
  get layoutPositioning() { return this._layoutPositioning; }
  set layoutPositioning(v) {
    if (!this.parent || !this.parent.layoutMode || this.parent.layoutMode === 'NONE') throw new Error('layoutPositioning only for children of auto layout: ' + this.name);
    this._layoutPositioning = v; DIRTY = true;
  }
  get layoutSizingHorizontal() { return this._lsh; }
  set layoutSizingHorizontal(v) { this._setSizing('h', v); }
  get layoutSizingVertical() { return this._lsv; }
  set layoutSizingVertical(v) { this._setSizing('v', v); }
  _setSizing(axis, v) {
    const parentAL = this.parent && this.parent.layoutMode && this.parent.layoutMode !== 'NONE';
    if (v === 'FILL' && !parentAL) throw new Error('FILL needs an auto layout parent: ' + this.name);
    if (v === 'FILL' && parentAL) {
      // Real Figma refuses FILL on the primary axis when the parent hugs along that axis.
      const pr = this.parent;
      const parentAxisSizing = axis === 'h' ? pr._lsh : pr._lsv;
      const primary = (pr.layoutMode === 'HORIZONTAL') === (axis === 'h');
      if (primary && parentAxisSizing === 'HUG') throw new Error('FILL child in a HUG parent on the primary axis: ' + this.name + ' in ' + pr.name);
      if (!primary && parentAxisSizing === 'HUG' && axis === 'h') throw new Error('FILL width child in a width-HUG parent: ' + this.name + ' in ' + pr.name);
    }
    if (v === 'HUG' && this.type !== 'TEXT' && !(this.layoutMode && this.layoutMode !== 'NONE')) throw new Error('HUG needs auto layout or text: ' + this.name);
    if (axis === 'h') this._lsh = v; else this._lsv = v;
    if (this.type === 'TEXT' && axis === 'h' && v === 'FILL') this.textAutoResize = 'HEIGHT';
    DIRTY = true;
  }
  get absoluteBoundingBox() {
    layoutAll();
    let x = this._x, y = this._y, p = this.parent;
    while (p && p.type !== 'PAGE') { x += p._x; y += p._y; p = p.parent; }
    return { x, y, width: this._w, height: this._h };
  }
}

class ContainerNode extends BaseNode {
  constructor(type) {
    super(type);
    this.children = [];
    this.layoutMode = 'NONE';
    this._itemSpacing = 0;
    this._pt = 0; this._pr = 0; this._pb = 0; this._pl = 0;
    this.primaryAxisAlignItems = 'MIN';
    this.counterAxisAlignItems = 'MIN';
    this.clipsContent = false;
    this.overflowDirection = 'NONE';
    this.numberOfFixedChildren = 0;
    this.cornerRadius = 0;
  }
  get itemSpacing() { return resolveBound(this, 'itemSpacing', this._itemSpacing); } set itemSpacing(v) { this._itemSpacing = v; DIRTY = true; }
  get paddingTop() { return resolveBound(this, 'paddingTop', this._pt); } set paddingTop(v) { this._pt = v; DIRTY = true; }
  get paddingRight() { return this._pr; } set paddingRight(v) { this._pr = v; DIRTY = true; }
  get paddingBottom() { return this._pb; } set paddingBottom(v) { this._pb = v; DIRTY = true; }
  get paddingLeft() { return this._pl; } set paddingLeft(v) { this._pl = v; DIRTY = true; }
  appendChild(c) {
    if (c.parent) c.parent.children.splice(c.parent.children.indexOf(c), 1);
    // a node keeps its sizing; auto-layout children default to FIXED/HUG semantics
    this.children.push(c); c.parent = this; DIRTY = true;
    if (c._layoutPositioning === 'ABSOLUTE' && !(this.layoutMode && this.layoutMode !== 'NONE')) c._layoutPositioning = 'AUTO';
  }
  insertChild(i, c) {
    if (c.parent) c.parent.children.splice(c.parent.children.indexOf(c), 1);
    this.children.splice(i, 0, c); c.parent = this; DIRTY = true;
  }
  findAll(fn) {
    const out = [];
    const walk = (n) => { for (const c of n.children || []) { if (!fn || fn(c)) out.push(c); walk(c); } };
    walk(this);
    return out;
  }
  findOne(fn) { return this.findAll(fn)[0] || null; }
  set layoutModeSetter(v) { this.layoutMode = v; }
}

class FrameNode extends ContainerNode {
  constructor(type = 'FRAME') { super(type); this.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; }
  get width() { layoutAll(); return resolveBound(this, 'width', this._w); }
}
class ComponentNode extends FrameNode {
  constructor() { super('COMPONENT'); }
  createInstance() {
    const inst = cloneTree(this, 'INSTANCE');
    inst.mainComponent = this;
    CURRENT_PAGE.appendChild(inst);
    return inst;
  }
}
function cloneTree(src, typeOverride) {
  let n;
  if (src.type === 'TEXT') n = new TextNode();
  else if (src instanceof ContainerNode) n = new FrameNode(typeOverride || src.type);
  else n = new BaseNode(src.type);
  for (const k of Object.keys(src)) {
    if (['id', 'parent', 'children', 'removed', 'type'].includes(k)) continue;
    n[k] = JSON.parse(JSON.stringify(src[k] === undefined ? null : src[k]));
  }
  if (src.children) {
    n.children = [];
    for (const c of src.children) { const cc = cloneTree(c); cc.parent = n; n.children.push(cc); }
  }
  return n;
}

class TextNode extends BaseNode {
  constructor() {
    super('TEXT');
    this._fontName = { family: 'Inter', style: 'Regular' };
    this._characters = '';
    this._fontSize = 12;
    this._lineHeight = { unit: 'AUTO' };
    this.textAutoResize = 'WIDTH_AND_HEIGHT';
    this.textAlignHorizontal = 'LEFT';
    this.textDecoration = 'NONE';
    this.ranges = [];
    this._lsh = 'HUG'; this._lsv = 'HUG';
  }
  get fontName() { return this._fontName; }
  set fontName(f) { if (!LOADED_FONTS.has(fontKey(f))) throw new Error('font not loaded ' + fontKey(f)); this._fontName = f; DIRTY = true; }
  get characters() { return resolveBound(this, 'characters', this._characters); }
  set characters(s) { if (!LOADED_FONTS.has(fontKey(this._fontName))) throw new Error('font not loaded for characters'); this._characters = s; DIRTY = true; }
  get fontSize() { return resolveBound(this, 'fontSize', this._fontSize); }
  set fontSize(v) { this._fontSize = v; DIRTY = true; }
  get lineHeight() { const b = resolveBound(this, 'lineHeight', null); return b === null ? this._lineHeight : { unit: 'PIXELS', value: b }; }
  set lineHeight(v) { this._lineHeight = v; DIRTY = true; }
  setRangeFontName(a, b, f) { if (!LOADED_FONTS.has(fontKey(f))) throw new Error('font not loaded ' + fontKey(f)); if (b > this._characters.length) throw new Error('range'); this.ranges.push([a, b, f]); }
  resize(w, h) { this._w = w; this._h = h; DIRTY = true; }
}

class PageNode extends ContainerNode {
  constructor() { super('PAGE'); this.flowStartingPoints = []; this.name = 'Page'; }
  async loadAsync() { }
}
class DocumentNode extends ContainerNode { constructor() { super('DOCUMENT'); } }

// ---------------------------------------------------------------- layout ---
function textMeasure(t, availW) {
  const size = t.fontSize;
  const lhv = t.lineHeight.unit === 'PIXELS' ? t.lineHeight.value : size * 1.21;
  const charW = size * (t._fontName.style === 'Regular' ? 0.52 : 0.55);
  const chars = String(t.characters).length;
  if (t.textAutoResize === 'HEIGHT' || t._lsh === 'FILL') {
    const w = availW !== undefined ? availW : t._w;
    const perLine = Math.max(1, Math.floor(w / charW));
    // greedy word wrap
    const words = String(t.characters).split(/\s+/);
    let lines = 1, cur = 0;
    for (const wd of words) {
      const L = wd.length;
      if (cur === 0) cur = L; else if (cur + 1 + L <= perLine) cur += 1 + L; else { lines++; cur = L; }
    }
    return { w, h: lines * lhv };
  }
  return { w: Math.max(1, chars * charW), h: lhv };
}
function isAL(n) { return n.layoutMode && n.layoutMode !== 'NONE'; }
function flowChildren(n) { return (n.children || []).filter(c => c.visible && c._layoutPositioning !== 'ABSOLUTE'); }

// returns intrinsic size given an imposed width (or undefined)
function measure(n, imposedW, imposedH) {
  if (n.type === 'TEXT') {
    const m = textMeasure(n, imposedW);
    n._w = m.w; n._h = m.h;
    return m;
  }
  if (!isAL(n)) {
    let w = resolveBound(n, 'width', n._w);
    if (imposedW !== undefined) w = imposedW;
    let h = imposedH !== undefined ? imposedH : n._h;
    n._w = w; n._h = h;
    for (const c of n.children || []) {
      if (c.constraints && c.constraints.horizontal === 'STRETCH') c._w = w;
      if (c.constraints && c.constraints.vertical === 'STRETCH') c._h = h;
      measure(c, c._lsh === 'FILL' ? undefined : (c.constraints && c.constraints.horizontal === 'STRETCH' ? w : undefined), c.constraints && c.constraints.vertical === 'STRETCH' ? h : undefined);
    }
    return { w, h };
  }
  const horiz = n.layoutMode === 'HORIZONTAL';
  const pt = n.paddingTop, pb = n.paddingBottom, pl = n.paddingLeft, pr = n.paddingRight, gap = n.itemSpacing;
  let W;
  if (imposedW !== undefined) W = imposedW;
  else if (n._lsh === 'FIXED') W = resolveBound(n, 'width', n._w);
  const kids = flowChildren(n);
  if (!horiz) {
    // vertical: widths first
    let maxW = 0, sumH = 0;
    for (const c of kids) {
      let cw;
      if (c._lsh === 'FILL') cw = W !== undefined ? W - pl - pr : undefined;
      const m = measure(c, cw);
      maxW = Math.max(maxW, m.w);
    }
    if (W === undefined) {
      W = maxW + pl + pr;
      for (const c of kids) if (c._lsh === 'FILL') measure(c, W - pl - pr);
    }
    for (const c of kids) sumH += c._h;
    let H = sumH + gap * Math.max(0, kids.length - 1) + pt + pb;
    if (imposedH !== undefined) H = imposedH; else if (n._lsv === 'FIXED') H = n._h;
    else if (typeof n.minHeight === 'number' && H < n.minHeight) H = n.minHeight;
    n._w = W; n._h = H;
    // positions
    let y = pt;
    for (const c of kids) {
      let x = pl;
      if (n.counterAxisAlignItems === 'CENTER') x = pl + (W - pl - pr - c._w) / 2;
      if (n.counterAxisAlignItems === 'MAX') x = W - pr - c._w;
      c._x = x; c._y = y; y += c._h + gap;
    }
    if (n.primaryAxisAlignItems === 'CENTER') { const extra = H - (sumH + gap * Math.max(0, kids.length - 1) + pt + pb); for (const c of kids) c._y += extra / 2; }
  } else {
    let fixedSum = 0, fills = [], maxH = 0;
    for (const c of kids) {
      if (c._lsh === 'FILL' || c.layoutGrow === 1) { fills.push(c); continue; }
      const m = measure(c); fixedSum += m.w;
    }
    const gaps = gap * Math.max(0, kids.length - 1);
    if (W === undefined) {
      let fillMin = 0; for (const c of fills) fillMin += measure(c).w;
      W = fixedSum + fillMin + gaps + pl + pr;
    }
    const remain = W - pl - pr - gaps - fixedSum;
    for (const c of fills) measure(c, Math.max(1, remain / fills.length));
    for (const c of kids) maxH = Math.max(maxH, c._lsv === 'FILL' ? 0 : c._h);
    let H = maxH + pt + pb;
    if (imposedH !== undefined) H = imposedH; else if (n._lsv === 'FIXED') H = n._h;
    else if (typeof n.minHeight === 'number' && H < n.minHeight) H = n.minHeight;
    for (const c of kids) if (c._lsv === 'FILL') measure(c, c._w, H - pt - pb);
    n._w = W; n._h = H;
    const used = kids.reduce((s, c) => s + c._w, 0) + gaps;
    let x = pl;
    if (n.primaryAxisAlignItems === 'CENTER') x = pl + (W - pl - pr - used) / 2;
    if (n.primaryAxisAlignItems === 'MAX') x = W - pr - used;
    let sbGap = gap;
    if (n.primaryAxisAlignItems === 'SPACE_BETWEEN' && kids.length > 1) sbGap = (W - pl - pr - kids.reduce((s, c) => s + c._w, 0)) / (kids.length - 1);
    for (const c of kids) {
      let y = pt;
      if (n.counterAxisAlignItems === 'CENTER') y = pt + (H - pt - pb - c._h) / 2;
      if (n.counterAxisAlignItems === 'MAX') y = H - pb - c._h;
      c._x = x; c._y = y; x += c._w + sbGap;
    }
  }
  // absolute children
  for (const c of n.children || []) {
    if (c._layoutPositioning === 'ABSOLUTE') {
      if (c.constraints && c.constraints.horizontal === 'STRETCH') measure(c, n._w, c.constraints.vertical === 'STRETCH' ? n._h : undefined);
      else measure(c);
    }
  }
  return { w: n._w, h: n._h };
}
function layoutAll() {
  if (!DIRTY || !ROOT) return;
  DIRTY = false;
  for (const page of ROOT.children) for (const top of page.children) measure(top);
  DIRTY = false;
}

// ------------------------------------------------------------ validation ---
function validateData(d, ctxName) {
  if (!d || !d.type) throw new Error('variable data without type in ' + ctxName);
  if (d.type === 'VARIABLE_ALIAS') { if (!VARIABLES.has(d.value.id)) throw new Error('alias to unknown variable'); return VARIABLES.get(d.value.id).resolvedType; }
  if (d.type === 'EXPRESSION') {
    const args = d.value.expressionArguments.map(a => validateData(a, ctxName));
    const fn = d.value.expressionFunction;
    if (['MULTIPLICATION', 'ADDITION', 'SUBTRACTION', 'DIVISION'].includes(fn) && !args.every(t => t === 'FLOAT')) throw new Error('math on non-number');
    if (fn === 'EQUALS' && args[0] !== args[1]) throw new Error('equals on different types');
    if (['LESS_THAN', 'LESS_THAN_OR_EQUAL', 'GREATER_THAN', 'GREATER_THAN_OR_EQUAL'].includes(fn) && !args.every(t => t === 'FLOAT')) throw new Error('comparison on non-number');
    if (!['MULTIPLICATION', 'ADDITION', 'SUBTRACTION', 'DIVISION', 'EQUALS', 'NOT_EQUAL', 'LESS_THAN', 'LESS_THAN_OR_EQUAL', 'GREATER_THAN', 'GREATER_THAN_OR_EQUAL', 'AND', 'OR', 'NOT', 'NEGATE'].includes(fn)) throw new Error('unknown expression function ' + fn);
    return d.resolvedType;
  }
  if (d.type !== d.resolvedType) throw new Error('literal type mismatch');
  return d.type;
}
function validateActions(acts, node) {
  for (const a of acts) {
    if (a.type === 'SET_VARIABLE') {
      const v = VARIABLES.get(a.variableId);
      if (!v) throw new Error('SET_VARIABLE unknown variable on ' + node.name);
      const t = validateData(a.variableValue, node.name);
      if (t !== v.resolvedType) throw new Error('SET_VARIABLE type mismatch ' + v.name + ' ' + t);
    } else if (a.type === 'CONDITIONAL') {
      // Figma conditionals are if/else only: tested in the prototype viewer, a second block runs as
      // "else" whatever its condition, and later blocks never run. Refuse anything else here.
      const bl = a.conditionalBlocks;
      if (!bl.length || bl.length > 2) throw new Error('conditional with ' + bl.length + ' blocks on ' + node.name + ' (Figma supports if/else only)');
      if (!bl[0].condition) throw new Error('conditional without an if condition on ' + node.name);
      if (bl.length === 2 && bl[1].condition) throw new Error('second conditional block has a condition on ' + node.name + ' (Figma treats it as else)');
      bl.forEach((b) => {
        if (b.condition) { if (validateData(b.condition, node.name) !== 'BOOLEAN') throw new Error('condition not boolean'); }
        // The Plugin API refuses a conditional inside a conditional block (seen when building 1.0.1).
        if (b.actions.some((x) => x.type === 'CONDITIONAL')) throw new Error('Property "reactions" failed validation: nested conditional on ' + node.name);
        validateActions(b.actions, node);
      });
    } else if (a.type === 'NODE') {
      if (!['NAVIGATE', 'SCROLL_TO', 'OVERLAY', 'SWAP', 'CHANGE_TO'].includes(a.navigation)) throw new Error('bad navigation');
      if (!a.destinationId) throw new Error('missing destination');
      if (a.navigation === 'SCROLL_TO') {
        const d = NODES.get(a.destinationId);
        let p = d, hidden = false;
        while (p && p.type !== 'PAGE') { if (!p.visible) hidden = true; p = p.parent; }
        if (!d || hidden) throw new Error('Reaction at index 0 was invalid (destination ' + a.destinationId + ' was rejected - the destination node may not exist, the source may not be a valid prototype source, or the destination may not be reachable from this source)');
      }
    } else if (a.type === 'BACK' || a.type === 'CLOSE') {
    } else throw new Error('unknown action ' + a.type);
  }
}
function validateReactions(r, node) {
  for (const x of r) {
    if (global.__STARTER) {
      if (x.actions.some(a => a.type === 'CONDITIONAL')) throw new Error('You cannot use Conditional actions in Reactions with your current plan.');
      if (x.actions.length > 1) throw new Error('You cannot create multiple actions on Reactions with your current plan.');
    }
    if (!x.trigger || x.trigger.type !== 'ON_CLICK') throw new Error('trigger');
    if (!Array.isArray(x.actions) || !x.actions.length) throw new Error('no actions');
    validateActions(x.actions, node);
  }
}

// ------------------------------------------------------------- the API ----
function makeFigma() {
  NEXT_ID = 1; DIRTY = true; LOADED_FONTS.clear(); VARIABLES.clear(); COLLECTIONS.clear();
  ROOT = new DocumentNode();
  const p1 = new PageNode(); p1.name = 'Page 1'; ROOT.appendChild(p1);
  CURRENT_PAGE = p1;
  const notes = [];
  const figma = {
    root: ROOT,
    get currentPage() { return CURRENT_PAGE; },
    notify(msg) { notes.push(msg); },
    closePlugin(msg) { figma._closed = msg; },
    async loadFontAsync(f) { if (f.style === 'Italic' && global.__NO_ITALIC) throw new Error('no italic'); LOADED_FONTS.add(fontKey(f)); },
    async setCurrentPageAsync(p) { CURRENT_PAGE = p; },
    createPage() { const p = new PageNode(); ROOT.appendChild(p); return p; },
    createFrame() { const f = new FrameNode(); CURRENT_PAGE.appendChild(f); return f; },
    createComponent() { const c = new ComponentNode(); CURRENT_PAGE.appendChild(c); return c; },
    createText() { const t = new TextNode(); CURRENT_PAGE.appendChild(t); return t; },
    createRectangle() { const r = new BaseNode('RECTANGLE'); CURRENT_PAGE.appendChild(r); return r; },
    createEllipse() { const r = new BaseNode('ELLIPSE'); CURRENT_PAGE.appendChild(r); return r; },
    createVector() { const r = new BaseNode('VECTOR'); r.vectorPaths = []; CURRENT_PAGE.appendChild(r); return r; },
    viewport: { scrollAndZoomIntoView() { } },
    variables: {
      async getLocalVariableCollectionsAsync() { return [...COLLECTIONS.values()]; },
      createVariableCollection(name) {
        const c = { id: 'VariableCollectionId:' + (NEXT_ID++), name, modes: [{ modeId: MODE, name: 'Mode 1' }], variableIds: [],
          renameMode(id, nm) { this.modes[0].name = nm; }, remove() { COLLECTIONS.delete(this.id); for (const id of this.variableIds) VARIABLES.delete(id); } };
        COLLECTIONS.set(c.id, c); return c;
      },
      createVariable(name, coll, type) {
        if (typeof coll === 'string') throw new Error('pass the collection object');
        if (/[.{}]/.test(name)) throw new Error('in createVariable: invalid variable name ' + name);
        const v = { id: 'VariableID:' + (NEXT_ID++), name, resolvedType: type, valuesByMode: {},
          setValueForMode(m, val) {
            const t = typeof val;
            if ((type === 'FLOAT' && t !== 'number') || (type === 'BOOLEAN' && t !== 'boolean') || (type === 'STRING' && t !== 'string')) throw new Error('value type mismatch for ' + name);
            this.valuesByMode[m] = val; DIRTY = true;
          } };
        VARIABLES.set(v.id, v); coll.variableIds.push(v.id); return v;
      },
    },
    _notes: notes,
  };
  return figma;
}

module.exports = { makeFigma, VARIABLES, MODE, layoutAll, getRoot: () => ROOT, markDirty: () => { DIRTY = true; } };
