const BLOOD_REPO = 'https://github.com/anomalyco/blood/blob/v0.0.30';

const COMPONENTS = [
  // INPUTS
  {
    id: 'button',
    category: 'Inputs',
    name: 'Button',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/button.blood`,
    desc: 'Themed push button with Primary, Secondary, Ghost, and Danger styles, three sizes, disabled state, and WCAG AA hover/pressed contrast shifts.',
    sig: 'pub fn button<Msg>(mut v: ui.View<Msg>, key: str, label: str, spec: ButtonStyle, theme: ui.tokens.Theme, move msg: Msg)',
    code: `ui.kit.button(mut v, "b_primary", "Primary", ui.kit.ButtonStyle { kind: .Primary }, tok, .Save)
ui.kit.button(mut v, "b_secondary", "Secondary", ui.kit.ButtonStyle { kind: .Secondary }, tok, .Cancel)
ui.kit.button(mut v, "b_ghost", "Ghost", ui.kit.ButtonStyle { kind: .Ghost }, tok, .Noop)
ui.kit.button(mut v, "b_danger", "Danger", ui.kit.ButtonStyle { kind: .Danger }, tok, .Delete)`,
    preview: 'wasm/index.html',
    previewHint: 'Visible on the Overview tab inside the live Blood WebAssembly UI Showcase below.',
    props: [
      ['kind', 'Primary | Secondary | Ghost | Danger', 'Visual emphasis preset.'],
      ['size', 'Sm | Md | Lg', 'Height (26 / 32 / 40 pt), padding, and font scale.'],
      ['radius', 'f32 (default 6.0)', 'Corner radius in points.'],
      ['disabled', 'bool (default false)', 'Renders non-interactive dimmed box marked ui.DISABLED.'],
      ['fill', 'bool (default false)', 'Expands horizontally to fill parent width.'],
    ],
  },
  {
    id: 'checkbox',
    category: 'Inputs',
    name: 'Checkbox',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/checkbox.blood`,
    desc: 'Tri-state accessible checkbox supporting Unchecked, Checked, and Indeterminate states.',
    sig: 'pub fn checkbox<Msg>(mut v: ui.View<Msg>, key: str, label: str, state: CheckState, move msg: Msg, theme: ui.tokens.Theme)',
    code: `let st: ui.kit.CheckState = if s.enabled { .Checked } else { .Unchecked }
ui.kit.checkbox(mut v, "chk_hw", "Enable hardware acceleration", st, .ToggleHw, tok)
ui.kit.checkbox(mut v, "chk_sync", "Sync preferences (partial)", .Indeterminate, .ToggleSync, tok)`,
    preview: 'wasm/index.html',
    previewHint: 'Click the Inputs tab inside the live WASM preview to toggle the checkboxes.',
    props: [
      ['state', 'Unchecked | Checked | Indeterminate', 'Current selection state.'],
      ['label', 'str', 'Accessible label displayed next to the box.'],
      ['move msg', 'Msg', 'Message emitted on click or Space/Enter.'],
    ],
  },
  {
    id: 'radio-group',
    category: 'Inputs',
    name: 'Radio Group',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/radio.blood`,
    desc: 'Single-choice radio rows or indexed radio groups with keyboard navigation.',
    sig: 'pub fn radio_row<Msg>(mut v: ui.View<Msg>, key: str, label: str, selected: bool, move msg: Msg, theme: ui.tokens.Theme)',
    code: `ui.kit.radio_row(mut v, "rad_fast", "Fast (dev)", s.profile == .Fast, .SelectProfile(.Fast), tok)
ui.kit.radio_row(mut v, "rad_bal", "Balanced", s.profile == .Balanced, .SelectProfile(.Balanced), tok)
ui.kit.radio_row(mut v, "rad_th", "Thorough (release + LTO)", s.profile == .Thorough, .SelectProfile(.Thorough), tok)`,
    preview: 'wasm/index.html',
    previewHint: 'Click the Inputs tab inside the live WASM preview to switch build profiles.',
    props: [
      ['selected', 'bool', 'Highlights the active radio button.'],
      ['radio_group', '([str], u64, pick: |u64| -> Msg)', 'Shorthand helper for a slice of labels.'],
    ],
  },
  {
    id: 'switch',
    category: 'Inputs',
    name: 'Switch',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/switch.blood`,
    desc: 'Spring-animated boolean toggle switch. Keyboard focus binds cleanly to the .child("action") track.',
    sig: 'pub fn switch<Msg>(mut v: ui.View<Msg>, key: str, label: str, checked: bool, move msg: Msg, theme: ui.tokens.Theme)',
    code: `ui.kit.switch(mut v, "theme_switch", "Dark mode", s.dark, Msg.ToggleTheme, tok)`,
    preview: 'wasm/index.html',
    previewHint: 'Use the Dark mode switch in the top-right toolbar of the live WASM preview.',
    props: [
      ['checked', 'bool', 'On/off toggle state; animates with SwitchPose spring.'],
      ['theme', 'ui.tokens.Theme', 'Dark or Light palette tokens.'],
      ['action key', '.child(key).child("action")', 'Node ID targeted by keyboard focus and headless tests.'],
    ],
  },
  {
    id: 'slider',
    category: 'Inputs',
    name: 'Slider',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/slider.blood`,
    desc: 'Numeric range slider with min/max/step clamping, snapping, and ratio helpers.',
    sig: 'pub struct SliderSpec { min: f32, max: f32, step: f32, ... }\npub fn slider<Msg: std.Clone>(mut v: ui.View<Msg>, key: str, value: f32, spec: SliderSpec, ...)',
    code: `let clamped = ui.kit.slider_clamp(s.volume, spec)
let ratio = ui.kit.slider_ratio(clamped, spec)
let next = ui.kit.slider_step_by(clamped, 1, spec)`,
    preview: 'wasm/index.html',
    previewHint: 'See the Feedback tab for related progress/meter stepping controls.',
    props: [
      ['slider_clamp', '(value, spec) -> f32', 'Clamps value to [min, max].'],
      ['slider_snap', '(value, spec) -> f32', 'Snaps value to nearest step.'],
      ['slider_ratio', '(value, spec) -> f32', 'Normalizes value into 0.0..1.0.'],
    ],
  },
  {
    id: 'select',
    category: 'Inputs',
    name: 'Select',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/select.blood`,
    desc: 'Dropdown menu picker over a list of choices with keyboard traversal and overlay placement.',
    sig: '// See pkg/ui/kit/select.blood and pkg/ui/kit/select_tests.blood',
    code: `// Combines overlay portal positioning with keyboard arrow navigation
// and Choice trait integration from pkg/ui/kit/segments_choice.blood.`,
    preview: 'wasm/index.html',
    previewHint: 'Overlay-capable preview running in Blood WebAssembly.',
    props: [
      ['Source', 'pkg/ui/kit/select.blood', 'Full implementation and tests in anomalyco/blood v0.0.30.'],
    ],
  },
  {
    id: 'segments',
    category: 'Inputs',
    name: 'Segments',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/segments_choice.blood`,
    desc: 'Type-safe segmented control driven by any enum implementing ui.Choice.',
    sig: 'pub fn segments_of<C: ui.Choice, Msg>(...)',
    code: `// Define your enum with ui.Choice and render a segmented bar
// with automatic active indicator and keyboard support.`,
    preview: 'wasm/index.html',
    previewHint: 'Button-group tab switcher shown at the top of the live WASM preview.',
    props: [
      ['C: ui.Choice', 'trait', 'Enumerates option labels and values safely at compile time.'],
    ],
  },
  {
    id: 'text-field',
    category: 'Inputs',
    name: 'Text Field / Editor',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/README.md`,
    desc: 'Native single-line text input (v.field / v.text_field) and multiline editor (v.editor) with IME, clipboard, undo/redo, and UTF-8 bridging on Web.',
    sig: 'v.field(key, label, value, spec, send)\nv.editor(key, label, doc, owner, spec, send)',
    code: `v.field("name", "Project name", s.name, ui.FieldSpec {}, |change| Msg.SetName(change))`,
    preview: 'wasm/index.html',
    previewHint: 'On ui.web, text fields mirror into positioned HTML <input> elements for native IME and selection.',
    props: [
      ['v.field', 'Single-line', 'Simple stateless text field keyed by ui.Id.'],
      ['v.text_field', 'Single-line (full)', 'Backed by ui.TextField with apply_change.'],
      ['v.editor', 'Multiline', 'Backed by SharedDocument with 2D caret, selection, and IME.'],
    ],
  },
  {
    id: 'rolling-number',
    category: 'Inputs',
    name: 'Rolling Number',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/rolling_number.blood`,
    desc: 'Animated odometer-style digit display driven by motion.Odometer with tabular numerals.',
    sig: 'pub fn rolling_number<Msg>(mut v: ui.View<Msg>, key: str, o: motion.Odometer, f: NumberType)',
    code: `let num_type = ui.kit.NumberType.from_theme(tok, 32.0)
ui.kit.rolling_number(mut v, "counter", s.odometer, num_type)`,
    preview: 'wasm/index.html',
    previewHint: 'See the Inputs tab for the live counter state.',
    props: [
      ['o', 'motion.Odometer', 'Tracks digit offsets and spring velocity.'],
      ['f', 'NumberType', 'Font size, face, and tabular digit metrics from theme.'],
    ],
  },

  // DATA DISPLAY
  {
    id: 'badge',
    category: 'Data Display',
    name: 'Badge',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/badge.blood`,
    desc: 'Compact status pills in 6 semantic tones matching light and dark themes.',
    sig: 'pub fn badge<Msg>(mut v: ui.View<Msg>, key: str, label: str, tone: BadgeTone, theme: ui.tokens.Theme)',
    code: `ui.kit.badge(mut v, "bg_neutral", "Neutral", .Neutral, tok)
ui.kit.badge(mut v, "bg_accent", "Accent", .Accent, tok)
ui.kit.badge(mut v, "bg_ok", "Ok", .Ok, tok)
ui.kit.badge(mut v, "bg_warn", "Warn", .Warn, tok)
ui.kit.badge(mut v, "bg_danger", "Danger", .Danger, tok)
ui.kit.badge(mut v, "bg_link", "Link", .Link, tok)`,
    preview: 'wasm/index.html',
    previewHint: 'All 6 Badge tones are rendered live on the Overview tab below.',
    props: [
      ['tone', 'Neutral | Accent | Ok | Warn | Danger | Link', 'Semantic color palette token.'],
      ['label', 'str', 'Short text displayed inside the pill.'],
    ],
  },
  {
    id: 'kbd',
    category: 'Data Display',
    name: 'Keyboard Chip (kbd)',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/badge.blood`,
    desc: 'Styled keycap label for documenting keyboard shortcuts.',
    sig: 'pub fn kbd<Msg>(mut v: ui.View<Msg>, key: str, keys: str, theme: ui.tokens.Theme)',
    code: `ui.kit.kbd(mut v, "k_cmd", "Ctrl+K", tok)
ui.kit.kbd(mut v, "k_esc", "Esc", tok)`,
    preview: 'wasm/index.html',
    previewHint: 'Ctrl+K and Esc keycaps are rendered live on the Overview tab below.',
    props: [
      ['keys', 'str', 'Key combination string (e.g. "Ctrl+K", "Esc").'],
    ],
  },
  {
    id: 'table',
    category: 'Data Display',
    name: 'Table / Data Inspector',
    live: true,
    source: 'https://github.com/samyem/blood-forge/blob/main/tools/data-inspector/data_inspector.blood',
    desc: 'Structured multi-column dataset viewer with filtering, dataset switching, and highlighted status badges.',
    sig: 'v.col("table", ui.Box { h: .Fill, gap: 6.0, style: card }) { mut v => ... }',
    code: `for r in rows {
    if s.filter == .All || r.highlight {
        v.row("r_\${i}", ui.Box { gap: 12.0, align: .Center, style: row_st }) { mut v =>
            v.text("c1_\${i}", r.c1, ui.StyleId.none())
            v.text("c2_\${i}", r.c2, ui.StyleId.none())
            v.text("c3_\${i}", r.c3, ui.StyleId.none())
            ui.kit.badge(mut v, "c4_\${i}", r.c4, .Ok, tok)
        }
    }
}`,
    preview: 'demos/data-inspector/index.html',
    previewHint: 'Live Blood WASM Data Inspector — switch between Benchmarks, Packages, and Logs.',
    props: [
      ['Datasets', 'Benchmarks | Packages | Logs', 'Switchable in-memory tables.'],
      ['Filter', 'All | Highlighted', 'Filters rows dynamically inside draw().'],
    ],
  },
  {
    id: 'canvas',
    category: 'Data Display',
    name: 'Vector Canvas',
    live: true,
    source: 'https://github.com/samyem/blood-forge/blob/main/tools/ui-showcase/ui_showcase.blood',
    desc: 'GPU-accelerated 2D vector drawing surface supporting lines, quadratic Bézier curves, rings, arcs, and optional time-based Drift animations.',
    sig: 'v.canvas(key, ui.Size { w, h }) { mut c, _ => ... }',
    code: `let crimson = ui.canvas.StrokeStyle {
    width: 3.0
    ink: ui.Color.srgb(225u8, 29u8, 72u8, 1.0)
    caps: ui.CAP_ROUND
}
c.quad_bezier(ui.canvas.Pt.new(16.0, 120.0), ui.canvas.Pt.new(280.0, -10.0), ui.canvas.Pt.new(560.0, 120.0), crimson)
c.line(ui.canvas.Pt.new(0.0, 90.0), ui.canvas.Pt.new(580.0, 90.0), grid)
c.ring(ui.canvas.Pt.new(120.0, 90.0), 32.0, -2.356, 2.356, 0.78, blue)
c.arc(ui.canvas.Pt.new(460.0, 90.0), 28.0, 0.0, 4.2, crimson)`,
    preview: 'wasm/index.html',
    previewHint: 'Click the Canvas tab inside the live WASM preview to see the exact same vector drawing as ui-showcase.exe.',
    props: [
      ['quad_bezier', '(p0, ctrl, p1, StrokeStyle)', 'Draws a smooth quadratic Bézier stroke.'],
      ['ring', '(center, r, start, end, lit, style)', 'Draws a partial ring arc.'],
      ['arc', '(center, r, start, sweep, style)', 'Draws an arc segment.'],
      ['Limits', '256 strokes / 128 tris', 'Use v.tris for larger meshes.'],
    ],
  },
  {
    id: 'avatar',
    category: 'Data Display',
    name: 'Avatar',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/avatar.blood`,
    desc: 'Circular user initials or image avatar component.',
    sig: '// See pkg/ui/kit/avatar.blood',
    code: `// Part of Blood v0.0.30 ui.kit — see anomalyco/blood/pkg/ui/kit/avatar.blood`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [['Source', 'pkg/ui/kit/avatar.blood', 'Avatar helper in ui.kit.']],
  },
  {
    id: 'divider',
    category: 'Data Display',
    name: 'Divider',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/divider.blood`,
    desc: 'Horizontal or vertical hairline separator.',
    sig: 'pub enum DividerOrientation { Horizontal, Vertical }\npub fn divider_oriented<Msg>(...)',
    code: `ui.kit.divider_oriented(mut v, "sep", .Horizontal, tok)`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [['orientation', 'Horizontal | Vertical', 'Axis of the separator line.']],
  },

  // FEEDBACK
  {
    id: 'progress',
    category: 'Feedback',
    name: 'Progress Bar',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/progress.blood`,
    desc: 'Determinate linear progress indicator ranging from 0.0 to 1.0.',
    sig: 'pub fn progress_bar<Msg>(mut v: ui.View<Msg>, key: str, value: f32, width: f32, theme: ui.tokens.Theme)',
    code: `ui.kit.progress_bar(mut v, "prog_bar", s.progress, 360.0, tok)`,
    preview: 'wasm/index.html',
    previewHint: 'Click the Feedback tab and use -10% / +10% to update the live Progress Bar.',
    props: [
      ['value', 'f32 (0.0..1.0)', 'Completion fraction.'],
      ['width', 'f32', 'Bar width in points.'],
    ],
  },
  {
    id: 'meter',
    category: 'Feedback',
    name: 'Threshold Meter',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/progress.blood`,
    desc: 'Status meter that automatically transitions color at warn_at and danger_at thresholds.',
    sig: 'pub fn meter<Msg>(mut v: ui.View<Msg>, key: str, value: f32, warn_at: f32, danger_at: f32, width: f32, theme: ui.tokens.Theme)',
    code: `ui.kit.meter(mut v, "prog_meter", s.progress, 0.65, 0.85, 360.0, tok)`,
    preview: 'demos/http-studio/index.html',
    previewHint: 'Used live in both the Feedback tab of UI Showcase and the HTTP Studio latency meter below.',
    props: [
      ['warn_at', 'f32', 'Threshold where bar switches to warning tone.'],
      ['danger_at', 'f32', 'Threshold where bar switches to danger tone.'],
    ],
  },
  {
    id: 'spinner',
    category: 'Feedback',
    name: 'Spinner',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/progress.blood`,
    desc: 'GPU-driven animated activity spinner rendered via ui.canvas.',
    sig: 'pub fn spinner<Msg>(mut v: ui.View<Msg>, key: str, size_pt: f32, color: ui.Color)',
    code: `ui.kit.spinner(mut v, "spinner", 18.0, t.accent)`,
    preview: 'wasm/index.html',
    previewHint: 'Click the Feedback tab inside the live WASM preview to see the animated spinner.',
    props: [
      ['size_pt', 'f32', 'Spinner diameter in points.'],
      ['color', 'ui.Color', 'Stroke color (linear RGBA).'],
    ],
  },
  {
    id: 'skeleton',
    category: 'Feedback',
    name: 'Skeleton',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/skeleton.blood`,
    desc: 'Shimmer placeholder blocks for loading states.',
    sig: '// See pkg/ui/kit/skeleton.blood',
    code: `// Loading shimmer blocks in anomalyco/blood/pkg/ui/kit/skeleton.blood`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [['Source', 'pkg/ui/kit/skeleton.blood', 'Placeholder helpers in ui.kit.']],
  },
  {
    id: 'toast',
    category: 'Feedback',
    name: 'Toast',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/toast.blood`,
    desc: 'Transient notification banner with timed dismissal via Cmds.after.',
    sig: '// See pkg/ui/kit/toast.blood',
    code: `// Use Cmds.after(ms, Msg.DismissToast) for automatic dismissal without polling.`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [['Source', 'pkg/ui/kit/toast.blood', 'Overlay notification helper.']],
  },
  {
    id: 'dialog',
    category: 'Feedback',
    name: 'Dialog',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/dialog.blood`,
    desc: 'Accessible modal dialog rendered on the input-blocking overlay layer with Role.Dialog.',
    sig: '// See pkg/ui/kit/dialog.blood',
    code: `// Emits an overlay surface with blocks_input: true and Escape handling.`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [['Source', 'pkg/ui/kit/dialog.blood', 'Modal overlay helper.']],
  },

  // SURFACES & NAV
  {
    id: 'accordion',
    category: 'Surfaces & Nav',
    name: 'Accordion',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/accordion.blood`,
    desc: 'Expandable/collapsible section state machine supporting single or multi-open modes.',
    sig: 'pub fn AccordionState.new(count: u64, mode: AccordionMode, collapsible: bool) -> AccordionState',
    code: `let acc = ui.kit.AccordionState.new(3u64, .Single, true)
let _ = acc.toggle(0u64)
if acc.is_open(0u64) { /* render body */ }`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [
      ['is_open', '(state, index) -> bool', 'Checks whether a panel is expanded.'],
      ['toggle', '(mut state, index) -> bool', 'Expands or collapses a panel.'],
    ],
  },
  {
    id: 'card',
    category: 'Surfaces & Nav',
    name: 'Card',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/card.blood`,
    desc: 'Elevated rounded surface container using theme panel tokens.',
    sig: 'let card = v.style(ui.Style { bg: .Some(t.surface), pad: ui.Insets.all(16.0), radius: 10.0 })',
    code: `v.col("body", ui.Box { h: .Fill, gap: 14.0, style: card }) { mut v =>
    v.text("heading", "Card content", ui.StyleId.none())
}`,
    preview: 'wasm/index.html',
    previewHint: 'The main content panel inside the live WASM preview uses this card pattern.',
    props: [['bg / pad / radius', 'ui.Style', 'Rounded surface styling tokens.']],
  },
  {
    id: 'tabs',
    category: 'Surfaces & Nav',
    name: 'Tabs',
    live: true,
    source: `${BLOOD_REPO}/pkg/ui/kit/tabs.blood`,
    desc: 'Tabbed navigation bar switching views cleanly inside draw().',
    sig: '// See pkg/ui/kit/tabs.blood and pkg/ui/kit/tabs_tests.blood',
    code: `let ov_k: ui.kit.ButtonKind = if s.tab == .Overview { .Primary } else { .Secondary }
ui.kit.button(mut v, "tab_overview", "Overview", ui.kit.ButtonStyle { kind: ov_k, size: .Sm }, tok, .SelectTab(.Overview))`,
    preview: 'wasm/index.html',
    previewHint: 'The 4 tabs (Overview, Inputs, Feedback, Canvas) are live inside the preview below.',
    props: [['Source', 'pkg/ui/kit/tabs.blood', 'Full tabs component in ui.kit.']],
  },
  {
    id: 'menu',
    category: 'Surfaces & Nav',
    name: 'Menu / Popover / Tooltip',
    live: false,
    source: `${BLOOD_REPO}/pkg/ui/kit/menu.blood`,
    desc: 'Overlay floating primitives for context menus, popovers, drawers, and hover tooltips.',
    sig: '// See pkg/ui/kit/{menu,popover,drawer,tooltip}.blood',
    code: `// All floating widgets share Style.overlay: true so ui.web renders them
// onto #overlay and #overlay-labels above base controls.`,
    preview: 'wasm/index.html',
    previewHint: 'Live UI Showcase surface running in Blood WebAssembly.',
    props: [
      ['menu.blood', 'Context / dropdown menu', 'Keyboard-navigable action menu.'],
      ['popover.blood', 'Anchored popover', 'Floating content tied to a trigger rect.'],
      ['tooltip.blood', 'Hover tooltip', 'Lightweight hint overlay.'],
      ['drawer.blood', 'Slide-over drawer', 'Side panel overlay.'],
    ],
  },
];

const sidebar = document.getElementById('comp-sidebar');
const search = document.getElementById('comp-search');
const catEl = document.getElementById('comp-cat');
const titleEl = document.getElementById('comp-title');
const srcLink = document.getElementById('comp-source-link');
const descEl = document.getElementById('comp-desc');
const sigEl = document.getElementById('comp-sig');
const codeEl = document.getElementById('comp-code');
const propsEl = document.getElementById('comp-props');
const previewFrame = document.getElementById('comp-preview-frame');
const previewOpen = document.getElementById('comp-preview-open');
const previewHint = document.getElementById('comp-preview-hint');

let activeId = 'button';

function renderSidebar(filter = '') {
  const q = filter.trim().toLowerCase();
  const groups = new Map();
  for (const c of COMPONENTS) {
    if (q && !c.name.toLowerCase().includes(q) && !c.category.toLowerCase().includes(q)) continue;
    if (!groups.has(c.category)) groups.set(c.category, []);
    groups.get(c.category).push(c);
  }
  sidebar.innerHTML = '';
  for (const [cat, items] of groups) {
    const g = document.createElement('div');
    g.className = 'sb-group';
    const gt = document.createElement('div');
    gt.className = 'sb-group-title';
    gt.textContent = cat;
    g.appendChild(gt);
    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sb-item${item.id === activeId ? ' active' : ''}`;
      btn.innerHTML = `<span>${item.name}</span>${item.live ? '<span class="sb-pill">LIVE</span>' : ''}`;
      btn.addEventListener('click', () => selectComponent(item.id));
      g.appendChild(btn);
    }
    sidebar.appendChild(g);
  }
}

function selectComponent(id) {
  const c = COMPONENTS.find((x) => x.id === id) || COMPONENTS[0];
  activeId = c.id;
  if (location.hash !== `#${c.id}`) history.replaceState(null, '', `#${c.id}`);
  catEl.textContent = c.category;
  titleEl.textContent = c.name;
  srcLink.href = c.source;
  descEl.textContent = c.desc;
  sigEl.textContent = c.sig;
  codeEl.textContent = c.code;
  propsEl.innerHTML = c.props
    .map(([n, t, d]) => `<tr><td><code>${n}</code></td><td><code>${t}</code></td><td>${d}</td></tr>`)
    .join('');
  if (previewFrame.getAttribute('src') !== c.preview) {
    previewFrame.setAttribute('src', c.preview);
  }
  previewOpen.href = c.preview;
  previewHint.textContent = c.previewHint;
  renderSidebar(search.value);
}

function wireCopy(btnId, targetEl) {
  const btn = document.getElementById(btnId);
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(targetEl.textContent);
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1200);
    } catch {
      btn.textContent = 'Select & copy';
    }
  });
}

wireCopy('copy-sig-btn', sigEl);
wireCopy('copy-code-btn', codeEl);
search.addEventListener('input', () => renderSidebar(search.value));

const initial = location.hash ? location.hash.slice(1) : 'button';
selectComponent(initial);
