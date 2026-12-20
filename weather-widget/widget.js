// Weather and rain for the next days, by the person's place (Open-Meteo, no key).
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const draw = (d, w, h, paint) => Path({ d, width: w, height: h, ...paint });
const system = ({ ground, well, ink, gray, accent }) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

const GROUND = { light: "#1F5FAF", dark: "#0E2038" }, INK = "#FFFFFF", SOFT = "#FFFFFFD0", TRACK = "#FFFFFF2E", RAIN = "#7CCBFF", SUN = "#FFD15C";
const line = (color, lineWidth = 2) => ({ stroke: color, lineWidth, lineCap: "round" });
const onGrid = s => s.match(/[A-Z][^A-Z]*/g).map(c => [c[0], ...(c.slice(1).match(/[\d.]+/g) || []).map((v, i) => (c[0] === "A" && i > 2 ? +v : v / 20))]);
const SKY_GLYPHS = { low: "M5 17.4C3.3 17.4 2 16.1 2 14.4C2 12.9 3.1 11.6 4.6 11.4C5.3 9.6 7 8.4 9 8.4C11.4 8.4 13.3 10.1 13.7 12.4C14.9 12.7 15.8 13.7 15.8 14.9C15.8 16.3 14.7 17.4 13.3 17.4Z", mid: "M5.6 15.6C3.7 15.6 2.2 14.1 2.2 12.2C2.2 10.5 3.5 9 5.2 8.8C6 6.4 7.9 4.6 10.2 4.6C12.9 4.6 15.1 6.8 15.5 9.6C16.9 9.9 17.8 11.2 17.8 12.6C17.8 14.3 16.6 15.6 15 15.6Z", high: "M5.6 12.4C3.7 12.4 2.2 10.9 2.2 9C2.2 7.3 3.5 5.8 5.2 5.6C6 3.6 7.9 2.2 10.2 2.2C12.9 2.2 15.1 4.2 15.5 6.8C16.9 7.1 17.8 8.2 17.8 9.6C17.8 11.2 16.6 12.4 15 12.4Z",
  sun: "M9.4 6.8C9.9 5.2 11.4 4.2 13 4.2C15.1 4.2 16.8 5.9 16.8 8C16.8 9.1 16.3 10.1 15.6 10.8C15.3 10.7 15.1 10.6 14.9 10.6C14 8.4 11.9 6.9 9.4 6.8Z", rays: "M13 1L13 2.2M17.9 3.1L17.1 3.9M20 8L18.8 8M8.1 3.1L8.9 3.9", moon: "M10.4 6.9C10.5 4.6 11.9 2.7 13.9 2C13.5 4.9 15.6 7.6 18.6 7.7C18.1 9.3 16.9 10.5 15.4 11C15.2 10.9 15.1 10.8 14.9 10.7C14.1 8.7 12.4 7.3 10.4 6.9Z",
  rain: "M6.4 14.6L5.4 17.8M10.4 14.6L9.4 17.8M14.4 14.6L13.4 17.8", drizzle: "M6 14.8L5.7 15.8M10 16.6L9.7 17.6M14 14.8L13.7 15.8", snow: "M6 15.2L6 15.3M10 15.2L10 15.3M14 15.2L14 15.3M8 17.8L8 17.9M12 17.8L12 17.9", fog: "M4 14.9L14 14.9M6 17.6L16 17.6", storm: "M10.8 13.2L7.6 16.6L9.8 16.6L9 19.4L12.6 15.6L10.2 15.6Z" };
const skyGlyph = (kind, font, cloud, sun, wet = cloud, night = false) => { const s = font * 1.2, fill = (k, c) => draw(onGrid(SKY_GLYPHS[k]), s, s, { fill: c }), rule = (k, c, w = 13) => draw(onGrid(SKY_GLYPHS[k]), s, s, line(c, s / w));
  return kind === "clear" ? Icon(night ? "moon" : "sun", { style: "fill", font, color: sun, label: kind }) : ZStack({ width: s, height: s, label: kind }, kind === "partly" ? [fill("low", cloud), fill(night ? "moon" : "sun", sun), night ? null : rule("rays", sun, 16)] : kind === "cloud" ? fill("mid", cloud) : [fill("high", cloud), kind === "storm" ? fill(kind, sun) : rule(kind, kind === "rain" || kind === "drizzle" ? wet : cloud, kind === "snow" ? 11 : 13)]); };

const white = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
const word = c => (c === 0 ? "Clear" : c === 1 ? "Mostly clear" : c === 2 ? "Partly cloudy" : c === 3 ? "Overcast" : c <= 48 ? "Fog" : c <= 57 ? "Drizzle" : c <= 67 ? "Rain" : c <= 77 ? "Snow" : c <= 82 ? "Showers" : c <= 86 ? "Snow showers" : "Thunderstorm");
const skyOf = (c, day, size = 17) => skyGlyph(c === 0 ? "clear" : c <= 2 ? "partly" : c === 3 ? "cloud" : c <= 48 ? "fog" : c <= 57 ? "drizzle" : white(c) ? "snow" : c >= 95 ? "storm" : "rain", size, INK, SUN, RAIN, !day);
const lockIcon = (c, day) => (c === 0 ? (day ? "sun" : "moon") : c <= 2 ? "cloud-sun" : c === 3 ? "cloud" : c <= 48 ? "cloud-fog" : white(c) ? "cloud-snow" : c >= 95 ? "cloud-lightning" : "cloud-rain");
const deg = v => Math.round(v) + "°";

const pick = ctx => {
  const w = ctx.state.w; if (!w) return null;
  const us = ctx.units.system === "us", fmt = v => (!(v >= (us ? 0.01 : 0.05)) ? "0" : us ? v.toFixed(2) : v >= 10 ? String(Math.round(v)) : v.toFixed(1));
  const today = w.days.filter(d => d.at <= ctx.now).pop() ?? w.days[0], days = w.days.filter(d => d.at >= today.at);
  const day = ctx.now >= w.rise && ctx.now < w.set, at = w.hours.filter(h => h.at <= ctx.now).pop();
  const fresh = at && ctx.now - at.at < 3600000;
  return { w, us, fmt, unit: us ? "in" : "mm", today, days, day, temp: fresh ? at.temp : w.temp, code: fresh ? at.code : w.code };
};
const rainLine = p => (p.today.mm > 0 ? "Rain " + p.fmt(p.today.mm) + " " + p.unit : "No rain today");

widget = {
  layout: 2,
  initialState: { w: null, place: "", err: "" },
  refreshMinutes: 60,
  async load(ctx) {
    let here;
    try { here = await location.current({ maxAge: 600, place: true }); } catch (e) { if (!ctx.state.w) throw e; ctx.state.w = null; ctx.state.place = ""; ctx.state.err = "location"; return; }
    const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + here.latitude.toFixed(2) + "&longitude=" + here.longitude.toFixed(2)
      + "&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day"
      + "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset"
      + "&forecast_days=7&timezone=auto&timeformat=unixtime&temperature_unit=" + ctx.units.temperature + "&precipitation_unit=" + (ctx.units.system === "us" ? "inch" : "mm"));
    if (!r.ok) throw new Error("HTTP " + r.status + " for forecast: " + (await r.text()).slice(0, 200));
    const d = await r.json(), n = d.hourly.time.length, from = Math.max(0, d.hourly.time.findIndex(t => t * 1000 > Date.now() - 3600000));
    ctx.state.w = { zone: d.timezone, temp: d.current.temperature_2m, code: d.current.weather_code, rise: d.daily.sunrise[0] * 1000, set: d.daily.sunset[0] * 1000,
      hours: d.hourly.time.slice(from, Math.min(n, from + 30)).map((t, i) => ({ at: t * 1000, temp: d.hourly.temperature_2m[from + i], code: d.hourly.weather_code[from + i] })),
      days: d.daily.time.map((t, i) => ({ at: t * 1000, hi: d.daily.temperature_2m_max[i], lo: d.daily.temperature_2m_min[i], code: d.daily.weather_code[i], mm: d.daily.precipitation_sum[i] ?? 0, pop: d.daily.precipitation_probability_max[i] ?? 0 })) };
    ctx.state.place = here.place?.city ?? here.place?.name ?? ""; ctx.state.err = "";
  },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  leftOut: { small: ["refresh"] },
  timeline(ctx) { const next = Math.ceil((ctx.now + 1000) / 3600000) * 3600000; return Array.from({ length: 4 }, (_, i) => ({ at: next + i * 3 * 3600000, state: {} })); },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, p = pick(ctx), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
    const { t, second, round, root } = system({ ground: GROUND, well: TRACK, ink: INK, gray: SOFT, accent: RAIN }), digits = { monospacedDigit: true };
    if (!p) return VStack({ ...root, spacing: 8, align: "leading" }, Spacer(), Icon("cloud-rain", { font: 34, style: "duotone", color: INK, fill: RAIN, label: "Rain" }), t(ctx.loadError || ctx.state.err ? "No forecast" : "Finding you", 17, "semibold", LEFT));
    const { w, fmt, unit, days, today, day, temp, code } = p, zone = w.zone ?? ctx.timeZone, wide = f === "extraWide", tall = f === "extraLarge" || wide;
    const N = tall ? 7 : 5, list = days.slice(0, N), top = Math.max(5, ...list.map(d => d.mm));
    const wk = (d, i, long) => (i === 0 && long ? "Today" : new Intl.DateTimeFormat(ctx.locale, { weekday: "short", timeZone: zone }).format(new Date(d.at + 43200000)));
    const place = ctx.state.place || "Here", range = "H:" + deg(today.hi) + " L:" + deg(today.lo);
    const hero = (size = 34) => VStack({ align: "leading", spacing: 2, ...LEFT }, t(place, 15, "regular", { color: SOFT }), t(deg(temp), size, "bold", { contentTransition: "numericText", accentable: true }));
    const bars = (h, axis) => Chart({ type: "bar", data: list.map((d, i) => ({ x: wk(d, i), y: d.mm })), color: RAIN, xAxis: axis, yAxis: false, domain: [0, top], barRadius: "capsule", height: h, maxWidth: "infinity" });
    if (f === "small") return VStack({ ...root, spacing: 4, align: "leading" }, VStack({ align: "leading", spacing: 2, ...LEFT }, t(place, 15, "regular", { color: SOFT }), HStack({ ...LEFT }, t(deg(temp), 34, "bold", { contentTransition: "numericText", accentable: true }), Spacer({ minLength: 0 }), skyOf(code, day, 20))), Spacer({ minLength: 0 }), bars(28, false), second(rainLine(p), 13, LEFT));
    const colW = 35, BH = 44;
    if (f === "medium") {
      const cell = k => HStack({ spacing: 0, width: colW * N }, list.map(k));
      const plot = VStack({ spacing: 2, width: colW * N }, cell(d => ZStack({ width: colW, height: 21 }, skyOf(d.code, true))), bars(62, true), cell(d => t(fmt(d.mm), 13, "semibold", { ...digits, width: colW, textAlign: "center" })));
      return HStack({ ...root, spacing: 8, align: "top" }, plot, VStack({ align: "leading", spacing: 6, width: 117 }, HStack({ ...LEFT }, t(deg(temp), 34, "bold", { contentTransition: "numericText", accentable: true }), Spacer({ minLength: 0 }), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" })), t(place, 15, "regular", { color: SOFT, ...LEFT }), t(word(code), 15, "semibold", LEFT), second("Rain, " + unit, 13, LEFT)));
    }
    const colWide = wide ? (W - 72) / 2 : W - 40, bar = Math.max(30, colWide - 48 - 26 - 72 - 64 - 32);
    const header = Header({ height: 32 }, t(wide ? "Rain, next 7 days" : "Rain, next " + N + " days", 17, "semibold", LEFT), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    const hh = 80, extra = f === "extraLarge" ? 84 : 0, rowH = Math.min(56, Math.floor(((wide ? H - 40 : H - 40 - hh - (extra ? 16 : 8) - extra) - 32) / N) - 1);
    const row = (d, i) => HStack({ spacing: 8, height: rowH, maxWidth: "infinity" }, t(wk(d, i, true), 15, "semibold", { width: 48, frameAlign: "leading" }), ZStack({ width: 26 }, skyOf(d.code, true)),
      second(deg(d.lo) + "/" + deg(d.hi), 15, { width: 72, frameAlign: "leading", ...digits }),
      ZStack({ align: "leading", width: bar, height: 8 }, Capsule({ fill: TRACK, width: bar, height: 8 }), d.mm > 0 ? Capsule({ fill: RAIN, width: Math.max(8, bar * Math.min(1, d.mm / top)), height: 8 }) : null),
      t(fmt(d.mm) + " " + unit, 15, "semibold", { ...digits, width: 64, frameAlign: "trailing" }));
    const rows = List({ id: "days", spacing: 0 }, header, list.map(row));
    const top2 = HStack({ align: "top", spacing: 8, height: hh, ...LEFT }, hero(), VStack({ align: "trailing", spacing: 8 }, skyOf(code, day, 20), t(word(code), 15, "semibold", { frameAlign: "trailing" }), second(range, 15, { ...digits, frameAlign: "trailing" })));
    if (wide) return HStack({ ...root, spacing: 32, align: "top" }, VStack({ spacing: 12, align: "leading", width: colWide }, top2, bars(H - 40 - hh - 12, true)), VStack({ width: colWide }, rows));
    return VStack({ ...root, spacing: 8, align: "leading" }, top2, extra ? bars(extra, true) : null, rows);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const p = pick(ctx); return p ? VStack({ spacing: 0 }, Icon(lockIcon(p.code, p.day), { font: 17 }), Text(deg(p.temp), { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })) : Icon("cloud-rain", { font: 20 }); },
    rectangular: ctx => { const p = pick(ctx); return p ? VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(deg(p.temp) + " " + word(p.code), { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.7 }), Text(rainLine(p), { font: 15, lineLimit: 1, minScale: 0.7 }),
      Text("Chance " + p.today.pop + "%", { font: 15, lineLimit: 1 })) : Text("Weather", { font: 15, weight: "semibold" }); },
    inline: ctx => { const p = pick(ctx); return Text(p ? deg(p.temp) + " · " + rainLine(p) : "Weather"); },
  },
};
