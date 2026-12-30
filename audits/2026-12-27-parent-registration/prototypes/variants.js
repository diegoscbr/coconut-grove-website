// Applies the chosen audit variants to the real page after it loads.
// This is throwaway code: the approved fixes belong in the React components and globals.css.
import { SEASONS, currentSeasons, seasonLine, statusOf } from "/__proto/season.mjs";

const choice = window.__proto ?? {};
const path = location.pathname;
const now = choice.now ? new Date(`${choice.now}T12:00:00-05:00`) : new Date();
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const css = (text) => { // survives React re-rendering <head>
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(text);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
};
const el = (html) => Object.assign(document.createElement("template"), { innerHTML: html.trim() }).content.firstElementChild;
const YOUTH = "/programs/camps-coaching";
const [fall] = SEASONS;

if (document.readyState !== "complete") await new Promise((done) => addEventListener("load", done, { once: true }));
// Wait until React owns the page, or it may discard these changes.
const hydrated = () => ["main", ".topnav", "#mobile-drawer"].every((sel) => Object.keys($(sel)).some((key) => key.startsWith("__react")));
for (let i = 0; i < 200 && !hydrated(); i++) await new Promise((done) => setTimeout(done, 25));
await new Promise((done) => setTimeout(done, 400));

if (choice.season === "B") season();
if (path === YOUTH && (choice.youth === "B" || choice.youth === "C")) youth(choice.youth);
if (choice.a11y) a11y();
if (choice.type && choice.type !== "A") typeScale(choice.type === "B" ? [13, 15, 17, 21, 28, 34] : [14, 16, 21, 28, 34]);
if (choice.sticky) sticky(choice.sticky);

// Full page loads, so every page gets its variant.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.('a[href^="/"]');
  if (link && !link.target) { event.preventDefault(); event.stopPropagation(); location.href = link.href; }
}, true);
window.__protoReady = true;

/* ---------- Season status ---------- */
function season() {
  const open = currentSeasons(now);
  const fallOver = statusOf(fall, now) === "ended";
  if (path === "/") {
    $(".hero-cta-note").textContent = [...open.map((s) => seasonLine(s, now)), "Adult courses year-round"].join(" · ");
  }
  if (path === "/register") {
    const card = $(".register-card");
    if (fallOver) {
      $$(".register-meta dd", card)[1].textContent = "Fall season ended December 13";
      const cta = $(".btn-primary", card);
      cta.textContent = "Ask about the next season"; // placeholder wording: the club decides
      cta.href = "/contact";
      cta.removeAttribute("target");
    }
    const camps = open.filter((s) => s.page === "/winter-camp");
    if (camps.length) {
      const camp = el(`<div class="register-card"><p class="register-eyebrow">Youth camp</p><h2 class="register-title">Winter Break Camp</h2>
        <dl class="register-meta"><div><dt>Who</dt><dd>Ages 6 to 16, no experience needed</dd></div><div><dt>When</dt><dd>${camps.map((s) => s.dates).join(" and ")}</dd></div><div><dt>Cost</dt><dd>$425 per session</dd></div></dl>
        <p class="register-body">Four-day camp, 8:30 AM drop-off to 3:30 PM pickup. Registration is handled on Clubspot.</p>
        <div class="register-actions"><a class="btn-primary" target="_blank" rel="noopener noreferrer" href="${camps[0].register}">Register for winter camp</a><a class="register-detail" href="/winter-camp">See the camp day and what to bring</a></div></div>`);
      if (fallOver) card.before(camp); else card.after(camp);
    }
  }
  if (path === YOUTH && fallOver) {
    $(".camp-hero-title").textContent = "Youth Sailing";
    $(".camp-hero .chip").textContent = "Fall season ended December 13";
    for (const link of $$(`a[href="${fall.register}"]`)) {
      link.textContent = "Ask about the next season";
      link.href = "/contact";
      link.removeAttribute("target");
    }
    $(".camp-hero small")?.remove();
    if (!open.length) $('.camp-hero a[href="/winter-camp"]')?.closest("p").remove();
  }
  if (path === "/winter-camp") {
    const [first, second] = $$(".winter-sessions .course-card");
    const both = $$(".winter-sessions .course-card")[2];
    if (statusOf(SEASONS[1], now) === "ended") { first.remove(); both.remove(); }
    if (statusOf(SEASONS[2], now) === "ended") {
      second.remove();
      $$(".winter-register").forEach((a) => a.remove());
      $(".winter-cta-note").textContent = "The 2026 sessions have ended.";
    }
  }
  if (path === "/programs/parent-guide" && fallOver) {
    for (const link of $$(`a[href="${fall.register}"]`)) { link.textContent = "Ask about the next season"; link.href = "/contact"; link.removeAttribute("target"); }
  }
}

/* ---------- Youth page ---------- */
function youth(version) {
  // Ages copied from PROGRAM_FACTS in lib/content/parentGuide.ts. In production both pages should read one source.
  const AGES = {
    "Discover Opti Sailing": [6, 12], "After School Opti Sailing": [6, 12], "After School + Weekend Combo": [6, 12], "Intermediate Level Opti": [6, 12],
    "Discover Windsurfing": [6, 17], "Learn to Windsurf": [6, 17], "Windsurfing Intermediate": [6, 17], "Wing Foiling": [9, 17], "Wing Foil + Windsurf": [9, 17],
    "ILCA (Laser) Development": [12, 17], "C420 Development": [12, 17], "Home School Sailing": [6, 17],
  };
  const LABEL = { "6,12": "Ages 6–12", "9,17": "Ages 9+", "12,17": "Ages 12+" };
  const money = (n) => `$${n.toLocaleString("en-US")}`;
  const range = (list) => (Math.min(...list) === Math.max(...list) ? money(list[0]) : `${money(Math.min(...list))}–${money(Math.max(...list))}`);
  const register = $(".camp-hero .btn-register");
  const ended = choice.season === "B" && statusOf(fall, now) === "ended";

  const programs = $$(".course-card").map((card) => {
    const name = $(".course-name", card).textContent;
    const fees = $$("dd", card).map((d) => d.textContent).filter((t) => t.includes("$"));
    const member = [], guest = [];
    for (const fee of fees) {
      const n = fee.match(/\$[\d,]+/g).map((v) => Number(v.replace(/[$,]/g, "")));
      member.push(n[0]); guest.push(n[1] ?? n[0]);
    }
    const ages = AGES[name];
    const label = name === "Home School Sailing" ? "Ages 6–17" : LABEL[ages] ?? "Ages 6+";
    const same = range(member) === range(guest);
    const row = el(`<li class="pf-row"><h3>${name}</h3><p class="pf-facts"><b>${label}</b> · ${range(guest)}${same ? "" : ` <span>(members ${range(member)})</span>`}</p>
      <div class="pf-actions">${ended ? "" : `<a class="pf-register" target="_blank" rel="noopener noreferrer" href="${fall.register}" aria-label="Register for ${name}">Register</a>`}
      <details><summary>Schedule and details</summary></details></div></li>`);
    const body = $(".course-card-inner", card);
    $(".course-name", body).remove();
    $("details", row).append(body);
    return { name, ages, label, row };
  });

  const box = el(`<section class="panel" id="find"><div class="container"><h2 class="section-headline">Find a program</h2>
    <p class="section-sub">${ended ? "Fall 2026 prices, for reference." : "Prices are for the fall season."}</p><div class="pf-body"></div></div></section>`);
  const body = $(".pf-body", box);
  if (version === "B") {
    const picks = [["All ages", null], ["6–8", 8], ["9–11", 10], ["12–17", 14]];
    const group = el(`<div class="pf-pick" role="group" aria-label="Your child's age">${picks.map(([t], i) => `<button type="button" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>`);
    const list = el('<ul class="pf-list"></ul>');
    const count = el('<p class="pf-count" role="status"></p>');
    const show = (i) => {
      const age = picks[i][1];
      $$("button", group).forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      const fits = programs.filter((p) => !age || (age >= p.ages[0] && age <= p.ages[1]));
      programs.forEach((p) => { p.row.hidden = !fits.includes(p); });
      count.textContent = `${fits.length} programs`;
    };
    $$("button", group).forEach((b, i) => b.addEventListener("click", () => show(i)));
    list.append(...programs.map((p) => p.row));
    body.append(el("<p class=\"pf-q\">How old is your child?</p>"), group, count, list);
    show(0);
  } else {
    for (const label of ["Ages 6–12", "Ages 6+", "Ages 9+", "Ages 12+", "Ages 6–17"]) {
      const list = el('<ul class="pf-list"></ul>');
      list.append(...programs.filter((p) => p.label === label).map((p) => p.row));
      body.append(el(`<h3 class="pf-group">${label}</h3>`), list);
    }
  }
  // Programs come first; the letter, photo and windsurfing introduction move below them.
  const letter = $(".camp-block");
  const top = $("#fall-youth");
  top.after(box);
  const story = el('<section class="panel grey"><div class="container"></div></section>');
  $(".container", story).append(letter);
  box.after(story);
  for (const id of ["opti", "more-ways"]) $(`#${id}`).remove();
  $("#beyond-opti .course-grid").remove();
  register?.setAttribute("data-top-register", "");
  css(`.pf-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
    .pf-row{border:1px solid var(--hairline);border-radius:8px;padding:14px 16px;background:#fff}.pf-row[hidden]{display:none}
    .pf-row h3{margin:0;font:700 17px/1.3 var(--display);color:var(--charcoal)}
    .pf-facts{margin:4px 0 10px;font-size:15px;color:var(--charcoal)}.pf-facts span{color:var(--grey-700)}
    .pf-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}
    .pf-register{order:0;background:var(--navy);color:#fff;font-weight:600;font-size:15px;padding:10px 18px;border-radius:6px}
    .pf-row details{flex:1 1 150px}.pf-row details[open]{flex-basis:100%}
    .pf-row summary{cursor:pointer;font-size:15px;color:var(--navy);text-decoration:underline;padding:10px 0}
    .pf-row .course-card-inner{padding:4px 0 0}
    .pf-q{font-weight:700;font-size:17px;margin:0 0 8px}.pf-pick{display:flex;flex-wrap:wrap;gap:8px}
    .pf-pick button{min-height:44px;padding:8px 14px;border:1px solid var(--navy);border-radius:6px;background:#fff;color:var(--navy);font-weight:600;font-size:15px}
    .pf-pick button[aria-pressed=true]{background:var(--navy);color:#fff}
    .pf-count{font-size:15px;color:var(--grey-700);margin:12px 0}.pf-group{font:700 21px/1.2 var(--display);margin:26px 0 10px}
    #find .section-sub{margin-bottom:18px}`);
}

/* ---------- Phone bar ---------- */
function sticky(version) {
  const give = $(".mobile-sticky-cta");
  if (version === "A") return;
  if (version === "D") { give.remove(); css("body.has-sticky-cta{padding-bottom:0!important}"); return; }
  const own = $$("main a").find((a) => a.href.includes("theclubspot.com") && /^register/i.test(a.textContent.trim()));
  const target = path === "/register" ? "#choices" : path === YOUTH || path === "/winter-camp" ? own?.href : "/register";
  $(".register-grid")?.setAttribute("id", "choices");
  const bar = el(`<div class="dock" role="region" aria-label="Quick actions">${target ? `<a class="dock-reg" href="${target}"${target.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>Register</a>` : '<a class="dock-reg" href="/register">Register</a>'}<a class="dock-give" href="${give.getAttribute("href")}">Give</a></div>`);
  give.replaceWith(bar);
  css(`.dock{display:none}@media(max-width:980px){.dock{display:flex;gap:10px;position:fixed;inset:auto 0 0;z-index:60;padding:9px 16px calc(9px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid var(--hairline);transition:transform .18s}
    .dock a{flex:1;text-align:center;font-weight:600;font-size:15px;padding:12px;border-radius:6px}
    .dock-reg{background:var(--navy);color:#fff}.dock-give{background:#fff;color:var(--navy);border:1px solid var(--navy)}
    .dock-give[hidden]{display:none}.dock.away{transform:translateY(100%);visibility:hidden}html{scroll-padding-bottom:80px}}`);
  if (version === "B") return;
  const inPage = $$("main a").filter((a) => /^register/i.test(a.textContent.trim()));
  const give2 = $(".dock-give", bar);
  if (version === "C") {
    // Round 1: hide the bar as soon as any part of a page Register button shows.
    const seen = new Set();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      bar.classList.toggle("away", seen.size > 0);
    }, { threshold: 0.01, rootMargin: "-68px 0px 0px 0px" });
    inPage.forEach((a) => watch.observe(a));
    return;
  }
  // E, round 2: page button fully visible, hide the bar. Page button partly visible, drop Give and
  // keep Register, so Give can never sit on a Register button. Otherwise show both.
  const update = () => {
    const boxes = inPage.map((a) => a.getBoundingClientRect()).filter((q) => q.width);
    const full = boxes.some((q) => q.top >= 68 && q.bottom <= innerHeight + 1);
    const part = boxes.some((q) => q.bottom > innerHeight - 90 && q.top < innerHeight);
    bar.classList.toggle("away", full);
    give2.hidden = !full && part;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}

/* ---------- Type scale ---------- */
function typeScale(sizes) {
  const jobs = $$("body *").filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && !e.closest("script,style"))
    .map((e) => [e, parseFloat(getComputedStyle(e).fontSize)]);
  for (const [e, size] of jobs) {
    if (size > 36) continue; // hero display size stays fluid
    e.style.fontSize = `${sizes.reduce((best, s) => (Math.abs(s - size) <= Math.abs(best - size) ? s : best))}px`;
  }
}

/* ---------- Accessibility fixes that need no experiment ---------- */
function a11y() {
  css(`.panel:not(.charcoal):not(.dark) :is(.section-eyebrow,.section-tag),.footer-col .footer-col-head,.course-meta dt,.winter-session-name,.winter-group-ages{color:#A8441E!important}
    .hero-video{filter:brightness(.42)}.hero-inner :is(.hero-eyebrow,.hero-modifier,.hero-cta-note){color:#fff!important;opacity:1!important}
    .hero-compact .breadcrumb,.hero-compact .breadcrumb *{color:#fff!important;opacity:1!important}
    .motion{position:absolute;right:16px;top:14px;z-index:2;min-height:44px;padding:8px 14px;border:1px solid #fff;border-radius:6px;background:var(--navy);color:#fff;font-size:15px}
    @media(prefers-reduced-motion:reduce){.motion{display:none}}
    @media(max-width:359px){.wordmark .bot{display:none}}`);
  $(".topnav .wordmark").removeAttribute("aria-label");
  const wrap = $(".compare-wrap");
  if (wrap) { wrap.tabIndex = 0; wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", "Program comparison table"); }
  const video = $(".hero-video");
  if (video) {
    const button = el('<button type="button" class="motion">Pause video</button>');
    button.addEventListener("click", () => { if (video.paused) video.play(); else video.pause(); button.textContent = video.paused ? "Play video" : "Pause video"; });
    $(".hero").append(button);
  }
  // Menu: focus moves in, the page behind is inert, focus returns on close.
  const drawer = $("#mobile-drawer"), burger = $(".topnav-burger");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-controls", "mobile-drawer");
  new MutationObserver(() => {
    const open = drawer.classList.contains("open");
    if (open === (burger.getAttribute("aria-expanded") === "true")) return;
    burger.setAttribute("aria-expanded", String(open));
    $$("body > *").filter((n) => n !== drawer && n.tagName !== "SCRIPT").forEach((n) => { n.inert = open; });
    (open ? $(".mobile-drawer-close") : burger).focus();
  }).observe(drawer, { attributes: true, attributeFilter: ["class"] });
  const contact = $('#mobile-drawer nav a[href="/about"]');
  contact.before(Object.assign(el('<a href="/register">Register</a>'), {}));
}
