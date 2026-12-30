// Prototype server: serves the REAL site and swaps in audit variants. Production code is untouched.
//   1. In the repo root: npm run build && npm start          (port 3000)
//   2. node audits/2026-12-27-parent-registration/prototypes/serve.mjs
//   3. Open http://localhost:4100/__proto  (or http://<your-computer-ip>:4100/__proto on a phone)
// SITE and PORT can be set as environment variables.
import http from "node:http";
import { readFile } from "node:fs/promises";

const SITE = process.env.SITE ?? "http://localhost:3000";
const PORT = Number(process.env.PORT ?? 4100);
const here = (file) => new URL(file, import.meta.url);
const FILES = { "/__proto/variants.js": "variants.js", "/__proto/season.mjs": "season.mjs" };

const RECOMMENDED = "sticky:E,youth:B,type:B,season:B,a11y:1";
const LINKS = [
  ["Today's site (control)", "off"],
  ["Recommended versions together, today's date", RECOMMENDED],
  ["Recommended versions together, mid-season (Oct 15)", `${RECOMMENDED},now:2026-10-15`],
  ["Recommended versions together, after everything (Jan 5)", `${RECOMMENDED},now:2027-01-05`],
  ["Phone bar B: docked Register + Give", "sticky:B"],
  ["Phone bar C: same, steps aside", "sticky:C"],
  ["Phone bar D: no bar", "sticky:D"],
  ["Phone bar E: steps aside, never covers Register", "sticky:E"],
  ["Youth page B: age picker", "youth:B"],
  ["Youth page C: grouped by age", "youth:C"],
  ["Type B: 7 sizes", "type:B"],
  ["Type C: 6 sizes", "type:C"],
];
const PAGES = [["Home", "/"], ["Register", "/register"], ["Youth", "/programs/camps-coaching"], ["Winter", "/winter-camp"], ["Parent guide", "/programs/parent-guide"]];

const index = `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Audit prototypes</title>
<style>body{font:16px/1.5 system-ui;max-width:640px;margin:32px auto;padding:0 20px}h2{font-size:17px;margin:22px 0 4px}a{margin-right:14px}</style>
<h1>Audit prototypes</h1><p>Your choice sticks as you browse. Pick "Today's site" to reset.</p>
${LINKS.map(([name, v]) => `<h2>${name}</h2>${PAGES.map(([p, path]) => `<a href="${path}?proto=${v}">${p}</a>`).join("")}`).join("")}</html>`;

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    try {
      if (url.pathname === "/__proto") return res.writeHead(200, { "content-type": "text/html" }).end(index);
      if (FILES[url.pathname]) {
        return res.writeHead(200, { "content-type": "text/javascript", "cache-control": "no-store" }).end(await readFile(here(FILES[url.pathname])));
      }
      const asked = url.searchParams.get("proto");
      const saved = /proto=([\w:,-]+)/.exec(req.headers.cookie ?? "")?.[1];
      const choice = (asked ?? saved ?? "off").replace(/[^\w:,-]/g, "");
      url.searchParams.delete("proto");

      const headers = { ...req.headers, "accept-encoding": "identity" };
      delete headers.host;
      delete headers.connection;
      const upstream = await fetch(SITE + url.pathname + url.search, { method: req.method, headers, redirect: "manual" });
      const out = Object.fromEntries(upstream.headers);
      delete out["content-encoding"];
      delete out["content-length"];
      delete out["transfer-encoding"];
      if (asked) out["set-cookie"] = `proto=${choice}; Path=/`;
      let body = Buffer.from(await upstream.arrayBuffer());
      if ((out["content-type"] ?? "").includes("text/html")) {
        out["cache-control"] = "no-store";
        delete out.etag;
        const config = Object.fromEntries(choice.split(",").filter((p) => p.includes(":")).map((p) => p.split(":")));
        const tag = `<script>window.__proto=${JSON.stringify(config)}</script><script type="module" src="/__proto/variants.js"></script>`;
        body = body.toString().replace("</body>", `${tag}</body>`);
      }
      res.writeHead(upstream.status, out).end(body);
    } catch (error) {
      res.writeHead(502, { "content-type": "text/plain" }).end(`Could not reach ${SITE}. Is the site running?\n${error.message}`);
    }
  })
  .listen(PORT, () => console.log(`Prototypes: http://localhost:${PORT}/__proto  (site: ${SITE})`));
