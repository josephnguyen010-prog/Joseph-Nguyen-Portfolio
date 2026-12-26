// Draws the five charts as plain SVG. The templates call FusionCharts, so this answers to the same name and
// reads the same settings, for the chart types WeeWoo uses: column2d, bar2d, stackedcolumn2d and line.
window.FusionCharts = (function () {
  "use strict";
  const INK = "#212529", MUTED = "#6c757d", GRID = "#e9ecef", AXIS = "#adb5bd", FONT = 12;
  const NS = "http://www.w3.org/2000/svg";
  const ruler = document.createElement("canvas").getContext("2d");
  const widthOf = (text, bold) => { ruler.font = `${bold ? "600 " : ""}${FONT}px Arial, sans-serif`; return ruler.measureText(text).width; };

  function el(parent, tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  function html(parent, tag, style, text) {
    const node = document.createElement(tag);
    node.style.cssText = style;
    if (text !== undefined) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  function ticksTo(max, count) {  // clean whole-number steps from 0
    const rough = Math.max(max, 1) / count, power = 10 ** Math.floor(Math.log10(rough));
    const step = Math.max(1, [1, 2, 5, 10].map((m) => m * power).find((s) => s >= rough));
    const list = [];
    for (let v = 0; v < max + step; v += step) list.push(v);
    return list;
  }
  function shorten(text, width) {
    if (widthOf(text) <= width) return text;
    while (text.length > 1 && widthOf(text + "…") > width) text = text.slice(0, -1);
    return text.trimEnd() + "…";
  }
  function wrap(text, width) {
    const lines = [""];
    for (const word of text.split(" ")) {
      const joined = (lines[lines.length - 1] + " " + word).trim();
      if (widthOf(joined) <= width || !lines[lines.length - 1]) lines[lines.length - 1] = joined;
      else lines.push(word);
    }
    return lines.map((l) => shorten(l, width));
  }
  // A bar with its outer end rounded and its other end square on the axis.
  function barPath(x, y, w, h, side) {
    const r = Math.min(4, w / 2, h / 2);
    if (side === "top") return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
    if (side === "right") return `M${x} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x}Z`;
    return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
  }

  class Chart {
    constructor(config) {
      const c = config.dataSource.chart, source = config.dataSource;
      this.box = document.getElementById(config.renderAt);
      this.type = config.type;
      this.height = Number(config.height);
      this.title = c.caption;
      this.xName = c.xAxisName;
      this.yName = c.yAxisName;
      this.suffix = c.numberSuffix || "";
      this.max = Number(c.yAxisMaxValue) || 0;
      // One measure is one color. FusionCharts gave each bar its own, which looked like a category.
      this.colors = c.paletteColors.split(",");
      this.labels = (source.categories ? source.categories[0].category : source.data).map((d) => d.label);
      this.series = (source.dataset || [{ seriesname: c.yAxisName, data: source.data }]).map((s) => ({ name: s.seriesname, values: s.data.map((d) => Number(d.value)) }));
    }

    render() {
      this.box.textContent = "";
      this.box.style.position = "relative";
      html(this.box, "div", `font-weight:600;color:${INK};text-align:center;padding:8px 8px 4px`, this.title);
      if (this.series.length > 1) {
        const legend = html(this.box, "div", `display:flex;justify-content:center;gap:16px;font-size:${FONT}px;color:${INK}`);
        this.series.forEach((s, i) => {
          const item = html(legend, "span", "display:inline-flex;align-items:center;gap:6px");
          html(item, "span", `width:10px;height:10px;border-radius:2px;background:${this.colors[i]}`);
          item.append(s.name);
        });
      }
      this.plot = html(this.box, "div", "");
      this.tip = html(this.box, "div", `position:absolute;pointer-events:none;visibility:hidden;background:#fff;border:1px solid ${GRID};border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.15);padding:6px 10px;font-size:13px;color:${MUTED};white-space:nowrap;z-index:5`);
      let last = 0;
      new ResizeObserver(() => { const w = this.box.clientWidth; if (w && w !== last) { last = w; requestAnimationFrame(() => this.draw(w)); } }).observe(this.box);
    }

    draw(W) {
      this.plot.textContent = "";
      this.hideTip();
      const svg = this.svg = el(this.plot, "svg", { width: W, height: this.height, role: "group", "aria-label": `${this.title}. The same numbers are listed as you move through the chart.`,
        "font-family": "Arial, sans-serif", "font-size": FONT, style: "display:block" });
      const totals = this.labels.map((_, i) => this.series.reduce((sum, s) => sum + s.values[i], 0));
      const slot = (W - 70) / Math.max(1, this.labels.length);
      // Side by side columns get too narrow to label on a phone, so they lie down instead.
      const sideways = this.type === "bar2d" || (this.type === "column2d" && slot < 64);
      const top = this.max || Math.max(...totals, 1);
      const ticks = ticksTo(top, 4).filter((t) => !this.max || t <= this.max);
      if (this.max && ticks[ticks.length - 1] < this.max) ticks.push(this.max);
      const end = ticks[ticks.length - 1];
      if (sideways) this.drawBars(svg, W, ticks, end); else if (this.type === "line") this.drawLine(svg, W, ticks, end); else this.drawColumns(svg, W, ticks, end, totals);
    }

    axes(svg, W, L, R, T, B, ticks, y) {
      for (const t of ticks) {
        el(svg, "line", { x1: L, x2: W - R, y1: y(t), y2: y(t), stroke: t ? GRID : AXIS });
        el(svg, "text", { x: L - 8, y: y(t) + 4, "text-anchor": "end", fill: MUTED }, t + this.suffix);
      }
      el(svg, "text", { x: 0, y: 0, transform: `translate(14 ${(T + B) / 2}) rotate(-90)`, "text-anchor": "middle", fill: MUTED }, this.yName);
      el(svg, "text", { x: (L + W - R) / 2, y: this.height - 6, "text-anchor": "middle", fill: MUTED }, this.xName);
    }

    drawColumns(svg, W, ticks, end, totals) {
      const L = 48, R = 12, T = 20, slot = (W - L - R) / this.labels.length, names = this.labels.map((l) => wrap(l, slot - 8));
      const B = this.height - 26 - Math.max(...names.map((n) => n.length)) * 15, y = (v) => B - (v / end) * (B - T), w = Math.min(24, slot * 0.6);
      this.axes(svg, W, L, R, T, B, ticks, y);
      this.labels.forEach((label, i) => {
        const mid = L + slot * (i + 0.5), g = this.mark(svg, label, i, mid, y(totals[i]));
        let base = 0;
        const shown = this.series.map((s, k) => [s.values[i], k]).filter(([v]) => v);
        shown.forEach(([v, k], n) => {
          const from = y(base) - (n ? 2 : 0), to = y(base + v);  // 2px of white between stacked parts
          el(g, "path", { d: barPath(mid - w / 2, to, w, Math.max(1, from - to), n === shown.length - 1 ? "top" : ""), fill: this.colors[k] });
          base += v;
        });
        el(g, "text", { x: mid, y: y(totals[i]) - 6, "text-anchor": "middle", fill: INK, "font-weight": 600 }, totals[i] + this.suffix);
        names[i].forEach((line, n) => el(svg, "text", { x: mid, y: B + 17 + n * 15, "text-anchor": "middle", fill: INK, "aria-hidden": true }, line));
        el(g, "rect", { x: L + slot * i, y: T, width: slot, height: B - T, fill: "transparent" });
      });
    }

    drawBars(svg, W, ticks, end) {
      const room = Math.min(W * 0.38, Math.max(...this.labels.map((l) => widthOf(l))) + 4);
      const L = room + 14, R = Math.max(24, widthOf(end + this.suffix, true) + 12), T = 8, B = this.height - 44, x = (v) => L + (v / end) * (W - L - R);
      for (const t of ticks) {
        el(svg, "line", { x1: x(t), x2: x(t), y1: T, y2: B, stroke: t ? GRID : AXIS });
        el(svg, "text", { x: x(t), y: B + 16, "text-anchor": "middle", fill: MUTED }, t + this.suffix);
      }
      el(svg, "text", { x: (L + W - R) / 2, y: this.height - 6, "text-anchor": "middle", fill: MUTED }, this.series[0].name);
      const slot = (B - T) / this.labels.length, h = Math.min(24, slot * 0.6);
      this.labels.forEach((label, i) => {
        const mid = T + slot * (i + 0.5), v = this.series[0].values[i], g = this.mark(svg, label, i, x(v), mid - h / 2);
        if (v) el(g, "path", { d: barPath(L, mid - h / 2, x(v) - L, h, "right"), fill: this.colors[0] });
        el(g, "text", { x: x(v) + 6, y: mid + 4, fill: INK, "font-weight": 600 }, v + this.suffix);
        el(svg, "text", { x: L - 8, y: mid + 4, "text-anchor": "end", fill: INK, "aria-hidden": true }, shorten(label, room));
        el(g, "rect", { x: 0, y: T + slot * i, width: W, height: slot, fill: "transparent" });
      });
    }

    drawLine(svg, W, ticks, end) {
      const L = 48, R = 24, T = 20, B = this.height - 44, y = (v) => B - (v / end) * (B - T), values = this.series[0].values;
      const days = this.labels.map((d) => Date.parse(d) / 864e5), first = days[0], span = days[days.length - 1] - first;
      const x = (i) => (span ? L + 12 + ((days[i] - first) / span) * (W - L - R - 24) : (L + W - R) / 2);  // spaced by date
      this.axes(svg, W, L, R, T, B, ticks, y);
      el(svg, "polyline", { points: values.map((v, i) => `${x(i)},${y(v)}`).join(" "), fill: "none", stroke: this.colors[0], "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" });
      const wide = widthOf("0000-00-00") + 12, lastX = x(values.length - 1), peak = values.indexOf(Math.max(...values));
      let edge = -Infinity;
      values.forEach((v, i) => {
        const g = this.mark(svg, this.labels[i], i, x(i), y(v), true);
        el(g, "line", { x1: x(i), x2: x(i), y1: T, y2: B, stroke: AXIS, class: "hair", visibility: "hidden" });
        el(g, "circle", { cx: x(i), cy: y(v), r: 5, fill: this.colors[0], stroke: "#fff", "stroke-width": 2 });
        if (i === peak || i === values.length - 1) el(g, "text", { x: x(i), y: y(v) - 10, "text-anchor": "middle", fill: INK, "font-weight": 600 }, v);
        const isLast = i === values.length - 1;
        if (isLast || (x(i) - edge >= wide && lastX - x(i) >= wide)) {
          edge = x(i);
          el(svg, "text", { x: Math.min(x(i), W - wide / 2), y: B + 17, "text-anchor": "middle", fill: INK, "aria-hidden": true }, this.labels[i]);
        }
        const from = i ? (x(i - 1) + x(i)) / 2 : L, to = isLast ? W - R : (x(i) + x(i + 1)) / 2;
        el(g, "rect", { x: from, y: T, width: to - from, height: B - T, fill: "transparent" });
      });
    }

    // A group for one bar or point that shows its numbers on hover, tap and keyboard focus.
    mark(svg, label, i, x, y, hair) {
      const said = this.series.map((s) => `${s.name}: ${s.values[i]}${this.suffix}`).join(", ");
      const g = el(svg, "g", { tabindex: 0, role: "img", "aria-label": `${label}. ${said}`, style: "outline-offset:-2px" });
      const on = () => {
        this.hideTip();
        g.style.filter = "brightness(.88)";
        this.lit = g;
        if (hair) g.querySelector(".hair").setAttribute("visibility", "visible");
        this.showTip(label, i, x, y);
      };
      g.addEventListener("pointerenter", on);
      g.addEventListener("pointerdown", on);
      g.addEventListener("focus", on);
      g.addEventListener("pointerleave", () => this.hideTip());
      g.addEventListener("blur", () => this.hideTip());
      return g;
    }
    showTip(label, i, x, y) {
      this.tip.textContent = "";
      html(this.tip, "div", "", label);
      this.series.forEach((s, k) => {
        const row = html(this.tip, "div", "display:flex;align-items:center;gap:6px");
        html(row, "span", `width:12px;height:3px;border-radius:2px;background:${this.colors[k]}`);
        html(row, "strong", `color:${INK}`, s.values[i] + this.suffix);
        row.append(s.name);
      });
      const w = this.tip.offsetWidth, h = this.tip.offsetHeight, above = this.plot.offsetTop + y - h - 26;
      this.tip.style.left = Math.max(0, Math.min(x - w / 2, this.box.clientWidth - w)) + "px";
      this.tip.style.top = Math.max(0, above) + "px";
      this.tip.style.visibility = "visible";
    }
    hideTip() {
      this.tip.style.visibility = "hidden";
      if (!this.lit) return;
      this.lit.style.filter = "";
      const line = this.lit.querySelector(".hair");
      if (line) line.setAttribute("visibility", "hidden");
      this.lit = null;
    }
  }
  Chart.ready = (fn) => fn();
  return Chart;
})();
