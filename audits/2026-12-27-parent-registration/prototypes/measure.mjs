// Measures the variants. Needs Playwright (not a dependency of this repo): npm i -g playwright
// Usage: node measure.mjs sticky|youth|type     with serve.mjs running
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE ?? "http://localhost:4100";
const PAGES = { home: "/", register: "/register", youth: "/programs/camps-coaching", winter: "/winter-camp" };
const browser = await chromium.launch();

async function open(path, proto, [width, height]) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(`${BASE}${path}?proto=${proto}`);
  await page.waitForFunction(() => window.__protoReady);
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}*{transition:none!important}" });
  await page.waitForTimeout(150);
  return { page, close: () => context.close() };
}

const experiments = {
  async sticky() {
    const sizes = [[390, 844], [390, 664], [360, 640]]; // 664 = same phone with browser toolbars showing
    const rows = await Promise.all(["A", "B", "C", "D", "E"].map(async (v) => {
      const total = { steps: 0, reach: 0, give: 0, clash: 0, covered: 0, firstView: [] };
      for (const size of sizes) for (const [name, path] of Object.entries(PAGES)) {
        const { page, close } = await open(path, `sticky:${v}`, size);
        const r = await page.evaluate(async () => {
          const frame = () => new Promise((f) => requestAnimationFrame(() => setTimeout(f, 8)));
          const text = (a) => a.textContent.trim();
          const bar = document.querySelector(".mobile-sticky-cta, .dock");
          const links = [...document.querySelectorAll("main a, .dock a, .mobile-sticky-cta")];
          const regs = links.filter((a) => /^register/i.test(text(a))), gives = links.filter((a) => /^give/i.test(text(a)));
          const nav = document.querySelector(".topnav").getBoundingClientRect().bottom;
          const usable = (a) => {
            const q = a.getBoundingClientRect();
            if (!q.width || q.top < nav || q.bottom > innerHeight + 1) return false;
            return [0.1, 0.5, 0.85].every((f) => a.contains(document.elementFromPoint(q.left + q.width / 2, q.top + q.height * f)));
          };
          const clash = () => {
            const g = gives.find((a) => a.closest(".dock,.mobile-sticky-cta"));
            if (!g || g.hidden || getComputedStyle(g).visibility === "hidden") return false;
            const b = g.getBoundingClientRect();
            return regs.some((a) => { if (a.closest(".dock")) return false; const q = a.getBoundingClientRect(); return Math.min(q.bottom, b.bottom) - Math.max(q.top, b.top) > 2 && Math.min(q.right, b.right) - Math.max(q.left, b.left) > 2; });
          };
          const o = { steps: 0, reach: 0, give: 0, clash: 0, covered: 0 };
          const end = document.querySelector("footer").offsetTop;
          for (let y = 0; y < end; y += 60) {
            scrollTo(0, y); await frame();
            const ok = regs.some(usable);
            if (!y) o.first = ok;
            o.steps++; o.reach += ok; o.give += gives.some(usable); o.clash += clash();
            if (bar?.isConnected && getComputedStyle(bar).visibility !== "hidden") o.covered += bar.getBoundingClientRect().height / innerHeight;
          }
          return o;
        });
        for (const k of ["steps", "reach", "give", "clash", "covered"]) total[k] += r[k];
        if (!r.first) total.firstView.push(`${name}@${size[1]}`);
        await close();
      }
      const pct = (n) => `${Math.round((n / total.steps) * 100)}%`;
      return { version: v, "Give on top of Register (positions)": total.clash, "first view without Register": total.firstView.join(" ") || "none", "Register usable": pct(total.reach), "Give usable": pct(total.give), "screen covered (avg)": `${((total.covered / total.steps) * 100).toFixed(1)}%`, positions: total.steps };
    }));
    console.table(rows);
  },

  async youth() {
    const tasks = [["age 9 beginner", "Discover Opti Sailing", "9–11"], ["age 13 beginner", "C420 Development", "12–17"], ["age 7 windsurf", "Discover Windsurfing", "6–8"]];
    const rows = [];
    for (const v of ["A", "B", "C"]) {
      const sum = { version: v, scroll: 0, taps: 0 };
      for (const [task, program, pick] of tasks) {
        const { page, close } = await open(PAGES.youth, `youth:${v},sticky:D,season:B,now:2026-10-15`, [390, 844]);
        const r = await page.evaluate(([name, age]) => {
          const vh = innerHeight, nav = 68;
          const btn = [...document.querySelectorAll(".pf-pick button")].find((b) => b.textContent === age);
          let taps = 0, scrolled = 0, y = 0;
          const box = (e) => { const q = e.getBoundingClientRect(); return { top: q.top + scrollY, bottom: q.bottom + scrollY }; };
          // Smallest move that brings something fully into view.
          const see = (top, bottom) => { const to = bottom > y + vh ? bottom - vh : top < y + nav ? Math.max(0, top - nav) : y; scrolled += Math.abs(to - y); y = to; };
          if (btn) { const q = box(btn); see(q.top, q.bottom); btn.click(); taps++; }
          const title = [...document.querySelectorAll(".course-name,.pf-row h3")].find((h) => h.textContent === name);
          const card = title.closest(".course-card,.pf-row");
          const price = card.querySelector(".pf-facts") ?? [...card.querySelectorAll("dd")].find((d) => d.textContent.includes("$"));
          const start = box(title), stop = box(price);
          const seen = [...document.querySelectorAll(".course-card,.pf-row")].filter((c) => !c.hidden);
          see(start.top, stop.bottom);
          const toPrice = scrolled;
          const own = card.querySelector(".pf-register");
          const regs = own ? [own] : [...document.querySelectorAll("main a")].filter((a) => /^register/i.test(a.textContent.trim()));
          const cost = (a) => { const q = box(a); return q.bottom > y + vh ? q.bottom - vh - y : q.top < y + nav ? y + nav - q.top : 0; };
          const near = regs.sort((a, b) => cost(a) - cost(b))[0]; const q = box(near); see(q.top, q.bottom); taps++;
          return { toPrice: Math.round(toPrice), total: Math.round(scrolled), taps, passed: seen.indexOf(card), ageOnCard: /\bages?\s*\d/i.test(card.querySelector(".pf-facts")?.textContent ?? card.textContent), height: document.documentElement.scrollHeight };
        }, [program, pick]);
        rows.push({ version: v, task, "px to name+price": r.toPrice, "px to register too": r.total, screens: (r.total / 844).toFixed(1), taps: r.taps, "programs passed": r.passed, "age on card": r.ageOnCard, "page height": r.height });
        sum.scroll += r.total; sum.taps += r.taps;
        await close();
      }
      rows.push({ version: v, task: "TOTAL", "px to register too": sum.scroll, taps: sum.taps });
    }
    console.table(rows);
  },

  async type() {
    const rows = [];
    for (const v of ["A", "B", "C"]) {
      const o = { sizes: new Set(), small: 0, h: 0, over: 0, wrapped: 0, titles: 0 };
      await Promise.all([320, 390].flatMap((w) => Object.values(PAGES).map(async (path) => {
        const { page, close } = await open(path, `${process.env.WITH_FIXES ? "a11y:1," : ""}type:${v}`, [w, 800]);
        const r = await page.evaluate(() => {
          document.querySelectorAll("details").forEach((d) => { d.open = true; });
          const lines = (e) => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size; };
          const text = [...document.querySelectorAll("main *")].filter((e) => e.getBoundingClientRect().width && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()));
          const sizes = text.map((e) => getComputedStyle(e).fontSize);
          return { sizes, small: sizes.filter((s) => parseFloat(s) < 14).length, h: document.documentElement.scrollHeight, over: document.documentElement.scrollWidth - innerWidth,
            wrapped: [...document.querySelectorAll("main .btn-primary, main .btn-register, main .btn-light, main .hero-cta")].filter((b) => lines(b) > 1).length,
            titles: [...document.querySelectorAll("main h1, main h2, main h3")].reduce((n, h) => n + lines(h), 0) };
        });
        if (w === 390) r.sizes.forEach((s) => o.sizes.add(s));
        o.small += r.small; o.h += r.h; o.over = Math.max(o.over, r.over); o.wrapped += r.wrapped; o.titles += r.titles;
        await close();
      })));
      rows.push({ version: v, "sizes on screen (390px)": o.sizes.size, "texts under 14px": o.small, "max overflow px": o.over, "wrapped buttons": o.wrapped, "heading lines": o.titles, "total height": o.h, growth: rows[0] ? `${((o.h / rows[0]["total height"] - 1) * 100).toFixed(1)}%` : "-" });
    }
    console.table(rows);
  },
};
await experiments[process.argv[2]]();
await browser.close();
