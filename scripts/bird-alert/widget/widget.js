const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;                                           // month: 1 to 12. dayAt(2026, 11, 31) is Dec 1
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };   // each format is made 1 time: to make one is slow
const dayOf = (when, zone) => {   // NaN when there is no date: null, "", a text that is no date. Guard it, and show a dash
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;   // a day already
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};   // 1e9 to 4e9 are the seconds of 2001 to 2096. As ms they would be 5 weeks of 1970
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));   // the weekday and the date from 1 number: "Sat, Nov 14"
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);                                       // "1 day", "2 days", "0 days"
// Mercer County, the Delaware River and nearby county lines as [longitude, latitude], from the US Census Bureau (us-atlas, simplified).
const COUNTY = [[-74.943,40.341],[-74.857,40.347],[-74.871,40.377],[-74.803,40.385],[-74.81,40.417],[-74.749,40.424],[-74.72,40.375],[-74.652,40.391],[-74.62,40.374],[-74.624,40.325],[-74.484,40.273],[-74.484,40.254],[-74.545,40.217],[-74.562,40.19],[-74.616,40.182],[-74.588,40.139],[-74.624,40.143],[-74.71,40.182],[-74.724,40.151],[-74.771,40.215],[-74.842,40.25],[-74.868,40.295],[-74.943,40.341]];
const RIVER = [[-75.417,39.802],[-75.356,39.84],[-75.27,39.849],[-75.212,39.865],[-75.14,39.889],[-75.13,39.959],[-75.061,39.992],[-74.975,40.049],[-74.86,40.084],[-74.817,40.127],[-74.781,40.121],[-74.724,40.151],[-74.771,40.215],[-74.842,40.25],[-74.868,40.295],[-74.943,40.341],[-74.968,40.4],[-75.058,40.416],[-75.072,40.455],[-75.065,40.536],[-75.101,40.568],[-75.162,40.564],[-75.191,40.591],[-75.198,40.609],[-75.201,40.647],[-75.176,40.673],[-75.205,40.692],[-75.173,40.778],[-75.133,40.773],[-75.051,40.871],[-75.097,40.924],[-75.119,40.968],[-75.133,40.989]];
const BORDERS = [[[-75.191,40.591],[-75.148,40.628],[-75.108,40.639],[-75.018,40.694],[-74.968,40.711],[-74.889,40.788]],[[-74.889,40.788],[-74.825,40.743],[-74.724,40.719]],[[-74.724,40.719],[-74.728,40.633],[-74.702,40.621],[-74.713,40.584],[-74.774,40.504],[-74.799,40.516],[-74.749,40.424]],[[-75.485,40.419],[-75.41,40.488],[-75.334,40.537]],[[-75.334,40.537],[-75.198,40.609]],[[-74.975,40.049],[-74.964,40.119],[-75.015,40.138]],[[-75.015,40.138],[-75.108,40.192],[-75.485,40.419]],[[-75.474,40.815],[-75.377,40.833],[-75.284,40.866],[-75.219,40.928],[-75.119,40.968]],[[-75.334,40.537],[-75.402,40.581],[-75.377,40.615],[-75.431,40.674],[-75.481,40.656],[-75.532,40.737],[-75.557,40.721],[-75.593,40.735],[-75.611,40.787]],[[-74.968,41.095],[-74.771,40.911]],[[-74.771,40.911],[-74.807,40.882],[-74.817,40.837],[-74.889,40.788]],[[-75.359,40.066],[-75.277,39.977]],[[-75.277,39.977],[-75.234,39.938],[-75.262,39.877],[-75.212,39.865]],[[-74.724,40.719],[-74.555,40.758],[-74.512,40.698],[-74.523,40.649],[-74.462,40.674]],[[-74.462,40.674],[-74.451,40.654],[-74.405,40.667],[-74.426,40.62],[-74.462,40.599]],[[-74.462,40.599],[-74.512,40.582],[-74.527,40.56],[-74.458,40.496],[-74.53,40.441],[-74.584,40.418],[-74.62,40.374]],[[-74.419,39.557],[-74.39,39.596],[-74.39,39.774],[-74.552,40.079]],[[-74.552,40.079],[-74.408,40.172],[-74.261,40.167],[-74.243,40.115],[-74.153,40.1],[-74.107,40.137],[-74.071,40.089],[-74.031,40.101]],[[-73.985,40.799],[-74.017,40.823],[-74.099,40.776],[-74.146,40.786]],[[-74.146,40.786],[-74.132,40.82]],[[-74.132,40.82],[-74.121,40.859],[-74.143,40.967],[-74.25,40.992],[-74.272,41.021],[-74.211,41.133]],[[-74.462,40.599],[-74.304,40.609],[-74.29,40.592],[-74.214,40.604],[-74.204,40.593]],[[-74.225,40.453],[-74.247,40.408],[-74.354,40.325],[-74.394,40.28],[-74.484,40.254]],[[-74.878,39.609],[-74.735,39.73]],[[-74.735,39.73],[-74.659,39.669],[-74.659,39.631],[-74.62,39.627],[-74.53,39.57],[-74.476,39.552],[-74.419,39.557]],[[-74.588,40.139],[-74.552,40.079]],[[-74.735,39.73],[-74.821,39.788],[-74.903,39.791],[-74.932,39.886],[-74.975,39.938],[-75.015,39.947],[-75.011,39.98],[-75.061,39.992]],[[-74.272,40.897],[-74.132,40.82]],[[-74.146,40.786],[-74.168,40.748],[-74.121,40.742],[-74.114,40.703],[-74.135,40.675]],[[-74.135,40.675],[-74.211,40.691],[-74.222,40.707],[-74.286,40.722],[-74.326,40.717],[-74.372,40.74]],[[-74.372,40.74],[-74.369,40.793],[-74.336,40.814],[-74.326,40.908],[-74.272,40.897]],[[-74.16,40.645],[-74.135,40.675]],[[-74.501,41.086],[-74.641,40.964],[-74.652,40.921],[-74.71,40.899],[-74.731,40.921],[-74.771,40.911]],[[-75.277,39.977],[-75.205,40.011],[-75.266,40.054],[-75.223,40.093],[-75.176,40.085],[-75.112,40.047],[-75.015,40.138]],[[-74.462,40.674],[-74.372,40.74]],[[-74.501,41.086],[-74.501,41.042],[-74.448,41.054],[-74.39,41.012],[-74.3,40.999],[-74.279,40.974],[-74.272,40.897]],[[-74.878,39.609],[-74.943,39.699],[-74.986,39.707],[-75.09,39.815],[-75.083,39.841],[-75.14,39.889]]];
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const P = (light, dark) => ({ light, dark });
// Natural colors: parchment and bark, moss for the county, river blue.
const GROUND = P("#F6F4EA", "#20261F"), INK = P("#2C3527", "#EEF0E4"), SOFT = P("#2C3527C7", "#EEF0E4C7");
const LAND = P("#E3E3CC", "#2E372B"), MOSS = P("#BFCE9F", "#4C6040"), RIVER_BLUE = P("#7FAEBB", "#4F8798"), HEDGE = P("#C6C7A9", "#46523F");
// One color for each hotspot: rust, river blue, ochre, plum, pine, clay, bark. More hotspots than colors share stone.
const HUES = [P("#B4492A", "#E8825F"), P("#22577A", "#8CC4E0"), P("#C68A12", "#F0C050"), P("#7A3F69", "#D79AC5"), P("#2F6B3C", "#9AD69B"), P("#D0705F", "#F5B0A0"), P("#6B4A2F", "#CDA680")];
const STONE = P("#7B7F72", "#A3A898");
const { t, second, root } = system({ ground: GROUND, well: LAND, ink: INK, gray: SOFT, accent: P("#2F6B3C", "#9AD69B") });
const OLD = 2 * DAY + 3600000, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const NJ = "America/New_York", MOST = 40;
const text = v => (typeof v === "string" ? v.trim() : ""), degree = v => (typeof v === "number" && isFinite(v) ? v : null);
const birdsOf = ctx => settingsOf(ctx).option === "Confirmed only" ? ctx.state.birds.filter(b => b.confirmed) : ctx.state.birds;
// More birds can be found than the list holds: then the count has a plus.
const total = ctx => { const n = birdsOf(ctx).length; return ctx.state.total > ctx.state.birds.length && n ? n + "+ birds" : count(n, "bird"); };
const isOld = ctx => ctx.state.at > 0 && ctx.now - ctx.state.at >= OLD;
// Calendar days in New Jersey, where the birds are.
const ago = (b, ctx) => { const n = dayOf(ctx.now, NJ) - dayOf(b.seenAt, NJ); return isNaN(n) ? "" : n <= 0 ? "today" : count(n, "day") + " ago"; };
const emptyWords = ctx => !ctx.state.at ? ["No birds yet", "Coming soon"] : ctx.state.birds.length ? ["None confirmed", "Only unconfirmed reports"] : ["Nothing new", "No unseen birds reported"];
const age = (ctx, z) => HStack({ spacing: 4, maxWidth: "infinity", height: z * 1.2 }, second("Age", z), Text({ date: ctx.state.at, style: "relative", font: z, color: SOFT, lineLimit: 1, ...LEFT }));
const spotsOf = ctx => { const spots = new Map(); for (const b of ctx.state.birds) if (b.lat !== null && b.lng !== null) { const key = b.lat + "," + b.lng; if (!spots.has(key)) spots.set(key, { lat: b.lat, lng: b.lng, color: HUES[spots.size] || STONE }); } return spots; };
const dot = (color, size) => Circle({ fill: color, width: size, height: size });

// MAP. Lines are cut at the frame, so nothing is drawn outside it.
const cutLine = pts => { const d = [];
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], dx = b[0] - a[0], dy = b[1] - a[1]; let from = 0, to = 1, out = false;
    for (const [p, q] of [[-dx, a[0]], [dx, 1 - a[0]], [-dy, a[1]], [dy, 1 - a[1]]]) { if (p === 0) { if (q < 0) out = true; } else if (p < 0) from = Math.max(from, q / p); else to = Math.min(to, q / p); }
    if (!out && from < to) d.push(["M", a[0] + from * dx, a[1] + from * dy], ["L", a[0] + to * dx, a[1] + to * dy]); }
  return d; };
const cutArea = pts => { for (const [axis, edge, sign] of [[0, 0, 1], [0, 1, -1], [1, 0, 1], [1, 1, -1]]) { const out = [], inside = p => (p[axis] - edge) * sign >= 0;
    pts.forEach((p, i) => { const q = pts[(i + pts.length - 1) % pts.length]; if (inside(p) !== inside(q)) { const k = (edge - q[axis]) / (p[axis] - q[axis]); out.push([q[0] + k * (p[0] - q[0]), q[1] + k * (p[1] - q[1])]); } if (inside(p)) out.push(p); });
    pts = out; }
  return pts.map((p, i) => [i ? "L" : "M", ...p]).concat(pts.length ? [["Z"]] : []); };
const map = (ctx, w, h, size) => {
  const spots = [...spotsOf(ctx).values()], KX = 84.9, KY = 111.2;   // km in a degree at 40.3 north
  const xs = spots.length ? spots.map(s => s.lng) : [-74.71], ys = spots.length ? spots.map(s => s.lat) : [40.28];
  const mid = v => (Math.min(...v) + Math.max(...v)) / 2, span = v => Math.max(...v) - Math.min(...v), cx = mid(xs), cy = mid(ys);
  // Wide enough for every dot with room around it, and never closer than 30 km across.
  const wide = Math.max(30, span(xs) * KX / 0.66, span(ys) * KY / 0.72 * w / h), high = wide * h / w;
  const at = ([lng, lat]) => [0.5 + (lng - cx) * KX / wide, 0.5 - (lat - cy) * KY / high];
  const path = (d, paint) => d.length ? Path({ d, width: w, height: h, ...paint }) : null;
  return ZStack({ align: "topLeading", width: w, height: h, background: LAND, label: "Map of the hotspots" },
    path(cutArea(COUNTY.map(at)), { fill: MOSS }),
    path(BORDERS.flatMap(b => cutLine(b.map(at))).slice(0, 200), { stroke: HEDGE, lineWidth: 1 }),
    path(cutLine(RIVER.map(at)), { stroke: RIVER_BLUE, lineWidth: 4, lineCap: "round" }),
    spots.map(s => { const [x, y] = at([s.lng, s.lat]); return Circle({ fill: s.color, width: size, height: size, border: { color: GROUND, width: 2 }, clip: "circle", offset: { x: x * w - size / 2, y: y * h - size / 2 } }); }),
    t("eBird", 13, "regular", { background: GROUND, cornerRadius: 6, padding: { horizontal: 6, vertical: 2 }, offset: { x: 16, y: h - 36 } }));
};

widget = {
  layout: 2,
  settings: { option: { title: "Reports", type: "list", choices: ["All", "Confirmed only"], default: "All" } },
  initialState: { at: 0, area: "", total: 0, birds: [] },
  refreshMinutes: 60,
  // A scheduled task publishes data.json. The iPhone stores it under "data" and runs load().
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN;
    ctx.state.at = isNaN(at) ? 0 : at;
    ctx.state.area = d ? text(d.area) : "";
    ctx.state.birds = (d && Array.isArray(d.birds) ? d.birds : []).filter(b => b && text(b.name)).slice(0, MOST)
      .map(b => ({ name: text(b.name), place: text(b.place), lat: degree(b.lat), lng: degree(b.lng), seenAt: text(b.seenAt), confirmed: b.confirmed === true, url: /^https:\/\/ebird\.org\//.test(text(b.url)) ? text(b.url) : "" }));
    ctx.state.total = d && typeof d.total === "number" ? d.total : ctx.state.birds.length;
  },
  // The days change at midnight in New Jersey.
  timeline(ctx) {
    const today = dayOf(ctx.now, NJ), out = []; let at = Math.ceil((ctx.now + 1) / 3600000) * 3600000;
    for (let n = 1; n <= 3; n++) { while (dayOf(at, NJ) < today + n) at += 3600000; out.push({ at: at + 1000, state: {} }); }
    if (ctx.state.at && ctx.state.at + OLD > ctx.now) out.push({ at: ctx.state.at + OLD, state: {} });
    return out.sort((a, b) => a.at - b.at);
  },
  render(ctx) {
    const f = ctx.family, small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge", W = ctx.width, H = ctx.height;
    const list = birdsOf(ctx), old = isOld(ctx), spots = spotsOf(ctx), colorOf = b => spots.get(b.lat + "," + b.lng)?.color || STONE;
    const link = (b, node) => b.url ? Link(b.url, node) : node;
    // A question mark after the name: eBird's reviewers have not confirmed the report yet.
    const mark = (b, z) => b.confirmed ? null : t("?", z, "bold", { label: "Unconfirmed", fixedSize: true });
    if (small) {
      const base = { ...root, spacing: 0, align: "leading", padding: { horizontal: 4, bottom: 4 } };
      if (!list.length) { const [big] = emptyWords(ctx); return VStack({ ...base, padding: 4 }, Icon("bird", { font: 48, style: "fill", color: "accent", accentable: true }), Spacer({ minLength: 0 }), old ? age(ctx, 13) : second(ctx.state.area || "New Jersey", 13, { minScale: 0.8, ...LEFT }), t(big, 17, "bold", { minScale: 0.8, padding: { top: 4 }, ...LEFT })); }
      return VStack(base, List({ id: "birds", spacing: 0 }, Header({ height: 32 }, t(total(ctx), 15, "semibold", { minScale: 0.8, ...LEFT })),
        list.map(b => VStack({ align: "leading", spacing: 4, height: H - 68, ...LEFT, frameAlign: "topLeading" }, link(b, t(b.name, 15, "semibold", { lineLimit: 2, minScale: 0.8, ...LEFT, minHeight: 32, frameAlign: "topLeading" })),
          HStack({ spacing: 6, maxWidth: "infinity" }, dot(colorOf(b), 10), second(b.place || "New Jersey", 13, { minScale: 0.75, ...LEFT })), Spacer({ minLength: 0 }),
          second(old ? "Old list" : ago(b, ctx) + (b.confirmed ? ", eBird" : ", eBird ?"), 13, { minScale: 0.8, ...LEFT })))));
    }
    const mapWidth = Math.round(W / 3), page = (...kids) => HStack({ ...root, fullBleed: true, padding: 0, spacing: 0, align: "top" }, map(ctx, mapWidth, H, medium ? 14 : 18),
      VStack({ align: "leading", spacing: 0, ...FULL, padding: { top: 16, bottom: 20, leading: 12, trailing: 16 } }, kids));
    if (!list.length) { const [big, note] = emptyWords(ctx);
      return page(Icon("bird", { font: 48, style: "fill", color: "accent", accentable: true }), Spacer({ minLength: 0 }), old ? age(ctx, 13) : second(ctx.state.area || "New Jersey", 13, { minScale: 0.8, ...LEFT }),
        t(big, medium ? 20 : 28, "bold", { minScale: 0.7, padding: { top: 4 }, ...LEFT }), second(note, 13, { minScale: 0.8, padding: { top: 4 }, ...LEFT })); }
    const rows = medium ? 2 : xl ? 7 : 4, high = (H - 68) / rows;
    const z = wide ? 17 : 13, name = b => [t(b.name, z, "semibold", { minScale: 0.75, layoutPriority: 1 }), mark(b, z), Spacer({ minLength: 0 })], where = b => b.place || "New Jersey";
    const line = (words) => second(words, z, { minScale: 0.8, ...LEFT }), spot = b => Circle({ fill: colorOf(b), width: 10, height: 10 });
    const row = b => link(b, VStack({ align: "leading", spacing: 4, height: high, ...LEFT }, HStack({ spacing: 6, maxWidth: "infinity" }, spot(b), name(b)),
      medium || wide ? line(ago(b, ctx) + ", " + where(b)) : [line(where(b)), line(ago(b, ctx))]));
    return page(List({ id: "birds", spacing: 0 }, Header({ height: 32 }, old ? Text({ date: ctx.state.at, style: "relative", font: 15, color: SOFT, lineLimit: 1, minScale: 0.7, ...LEFT }) : t(total(ctx), medium ? 15 : 17, "semibold", { minScale: 0.7, ...LEFT })), list.map(row)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("bird", { font: 20, style: "fill" }), Text(String(birdsOf(ctx).length), { font: 17, weight: "bold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => { const list = birdsOf(ctx), [big, note] = emptyWords(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(list.length ? total(ctx) + " to see" : big, { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
      list.length ? list.slice(0, 2).map(b => Text(b.name, { font: 15, lineLimit: 1, minScale: 0.6 })) : Text(note, { font: 15, lineLimit: 2 })); },
    inline: ctx => Text(birdsOf(ctx).length ? total(ctx) + " to see" : emptyWords(ctx)[0]),
  },
};
