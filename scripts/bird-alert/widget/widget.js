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
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const P = (light, dark) => ({ light, dark }), SUN = "#FFCB47", SOFT = "#FFFFFFC7";
const { t, second, root } = system({ ground: P("#0B6B4C", "#084232"), well: P("#0A573F", "#0D5641"), ink: "#FFFFFF", gray: SOFT, accent: SUN });
const OLD = 2 * DAY + 3600000, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const text = v => (typeof v === "string" ? v.trim() : "");
const MOST = 40;
const birdsOf = ctx => settingsOf(ctx).option === "Confirmed only" ? ctx.state.birds.filter(b => b.confirmed) : ctx.state.birds;
// More birds can be found than the list holds: then the count has a plus.
const total = ctx => { const n = birdsOf(ctx).length; return ctx.state.total > ctx.state.birds.length && n ? n + "+ birds" : count(n, "bird"); };
const isOld = ctx => ctx.state.at > 0 && ctx.now - ctx.state.at >= OLD;
const dayOfBird = (b, ctx) => { const d = dayOf(b.seenAt, ctx.timeZone); return isNaN(d) ? "" : sayDay(d, ctx.locale, { weekday: "short" }); };
const bird = (size, o = {}) => Icon("bird", { font: size, style: "fill", color: SUN, accentable: true, ...o });
// Where the most unseen birds are, best first.
const spots = list => { const by = new Map(); for (const b of list) if (b.place && b.place !== "Private place") by.set(b.place, (by.get(b.place) || 0) + 1); return [...by].sort((a, b) => b[1] - a[1]); };
const emptyWords = ctx => !ctx.state.at ? ["No birds yet", "Coming soon"] : ctx.state.birds.length ? ["None confirmed", "Only unconfirmed reports"] : ["Nothing new", "No unseen birds reported"];
const age = (ctx, z) => HStack({ spacing: 4, maxWidth: "infinity", height: z * 1.2 }, second("Age", z), Text({ date: ctx.state.at, style: "relative", font: z, color: SOFT, lineLimit: 1, ...LEFT }));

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
      .map(b => ({ name: text(b.name), place: text(b.place), seenAt: text(b.seenAt), confirmed: b.confirmed === true, url: /^https:\/\/ebird\.org\//.test(text(b.url)) ? text(b.url) : "" }));
    ctx.state.total = d && typeof d.total === "number" ? d.total : ctx.state.birds.length;
  },
  timeline(ctx) { return ctx.state.at ? [{ at: ctx.state.at + OLD, state: {} }] : []; },
  render(ctx) {
    const f = ctx.family, small = f === "small", wide = f === "extraWide", tall = f === "large" || f === "extraLarge", xl = f === "extraLarge", H = ctx.height;
    const list = birdsOf(ctx), old = isOld(ctx), area = ctx.state.area || "New Jersey";
    const base = { ...root, spacing: 0, align: "leading" };
    if (!list.length) { const [big, note] = emptyWords(ctx);
      return VStack({ ...base }, bird(small ? 48 : tall || wide ? 120 : 48), Spacer({ minLength: 0 }), old ? age(ctx, 13) : second(area, small ? 13 : 15, { minScale: 0.8, ...LEFT }),
        t(big, small ? 17 : tall || wide ? 28 : 20, "bold", { minScale: 0.8, padding: { top: 4 }, ...LEFT }), small ? null : second(note, 13, { padding: { top: 4 }, ...LEFT })); }
    const link = (b, node) => b.url ? Link(b.url, node) : node;
    // A question mark after the name: eBird's reviewers have not confirmed the report yet.
    const mark = (b, z) => b.confirmed ? null : t("?", z, "bold", { color: SUN, label: "Unconfirmed" });
    const row = (b, h, z) => link(b, VStack({ align: "leading", spacing: z > 13 ? 6 : 4, height: h, ...LEFT },
      HStack({ spacing: 6, maxWidth: "infinity" }, t(b.name, z, "semibold", { layoutPriority: 1 }), mark(b, z), Spacer({ minLength: 0 }), second(dayOfBird(b, ctx), z, { fixedSize: true })), second(b.place || "New Jersey", z, { minScale: 0.8, ...LEFT })));
    if (small) return VStack({ ...base, padding: { horizontal: 4, bottom: 4 } }, List({ id: "birds", spacing: 0 },
      Header({ height: 32 }, t(total(ctx), 15, "semibold", { minScale: 0.8, ...LEFT })),
      list.map(b => VStack({ align: "leading", spacing: 4, height: H - 68, ...LEFT, frameAlign: "topLeading" }, link(b, t(b.name, 15, "semibold", { lineLimit: 2, minScale: 0.8, ...LEFT, minHeight: 32, frameAlign: "topLeading" })),
        second(b.place || "New Jersey", 13, { lineLimit: 2, minScale: 0.75, ...LEFT }), Spacer({ minLength: 0 }),
        old ? second("Old list", 13, { ...LEFT }) : second(dayOfBird(b, ctx) + (b.confirmed ? ", eBird" : ", unconfirmed"), 13, { ...LEFT })))));
    if (!tall && !wide) return HStack({ ...root, spacing: 16, align: "bottom", padding: { horizontal: 4, bottom: 4 } }, VStack({ align: "leading", spacing: 4, width: 56 }, bird(48), second("eBird", 13)), List({ id: "birds", spacing: 0 },
      Header({ height: 32 }, old ? Text({ date: ctx.state.at, style: "relative", font: 15, color: SOFT, lineLimit: 1, ...LEFT }) : t(total(ctx) + " to see", 15, "semibold", { minScale: 0.8, ...LEFT })),
      list.map(b => row(b, (H - 68) / 2, 13))));
    const hero = size => HStack({ spacing: 12, height: 58, maxWidth: "infinity" }, size ? bird(size) : null, VStack({ align: "leading", spacing: 2, ...LEFT }, old ? age(ctx, 15) : second(area, 15, { minScale: 0.8, ...LEFT }),
      t(total(ctx) + " to see", 28, "bold", { minScale: 0.7, contentTransition: "numericText", accentable: true, ...LEFT })));
    const birds = (room, n) => List({ id: "birds", spacing: 0 }, Header({ height: 32 }, t("Reported on eBird", 15, "semibold", { minScale: 0.8, ...LEFT })), list.map(b => row(b, (room - 32) / n, 15)));
    const best = spots(list), top = n => VStack({ align: "leading", spacing: 8, maxWidth: "infinity" }, t("Best places", 15, "semibold", { ...LEFT }),
      best.slice(0, n).map(([place, c]) => HStack({ spacing: 8, maxWidth: "infinity" }, second(place, 13, { ...LEFT }), t(count(c, "bird"), 13, "semibold", { fixedSize: true }))));
    if (wide) return HStack({ ...root, spacing: 32, align: "top" }, VStack({ align: "leading", spacing: 0, ...FULL }, bird(120), Spacer({ minLength: 0 }), hero(0), Spacer({ minLength: 0 }), top(3)), VStack({ spacing: 0, ...FULL }, birds(H - 40, 5)));
    if (xl) return VStack({ ...base }, hero(48), VStack({ spacing: 0, padding: { top: 8 }, ...FULL }, birds(H - 40 - 66 - 126, 5)), VStack({ height: 126, maxWidth: "infinity", frameAlign: "bottomLeading" }, top(3)));
    return VStack({ ...base }, hero(48), VStack({ spacing: 0, padding: { top: 4 }, ...FULL }, birds(H - 40 - 62, 4)));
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
