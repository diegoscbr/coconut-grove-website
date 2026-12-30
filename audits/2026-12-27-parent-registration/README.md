# Audit: a parent registering a child on a phone

Date: December 27, 2026. Path: Home, Register, Youth Sailing or Winter Camp, Clubspot.
Status: **built, but unproven with parents.** Nobody outside this project has tested the fixes yet. [The parent test](parent-test.md) is ready to run.

## What was built

The sections after this one describe the site before the fixes, at commit `24445c8`. File and line references point there.

![Home, Register, Youth Sailing and Winter Camp on a phone after the fixes](shots/0-after.jpg)

| Problem | Fix | Where |
| --- | --- | --- |
| 1. Typed season text | One season file. Ended seasons leave every page within about an hour, without a deploy. | `lib/seasons.ts` |
| 2. Winter Camp hidden | Linked from Home, Register, the menus and the footer while a session is open. Register is in both menus. | `registerRoutes`, `homeSeasonNotes`, `campLink` |
| 3. Give covers Register | One bar with both. It hides near a page Register button. | `StickyCTA.tsx` |
| 4. Youth page order | Age picker and program list first. Ages live with the programs. | `ProgramFinder.tsx`, `lib/youthPrograms.ts` |
| 5. Site and Clubspot disagree | **Still open.** Only the club can edit Clubspot. "Session 3" now says "Both sessions" on the site. | See "Ask the club" |
| 6. Contrast | Accents are now blue instead of rust, with one shade for light sections and one for dark. Darker Home video. | `--accent` in `globals.css` |
| 7. Menu, video, header | Focus stays in the menu. Pages fit 320 pixels. The video pause button was built, then removed at the owner's request, so WCAG 2.2.2 is not met on Home. | `SiteScripts.tsx` |
| Type sizes | Six sizes below 36 pixels, plus the large headline. | `--text-*` in `globals.css` |

**Checked on the built site**, at three dates: October 15, December 27 and January 5.

- axe-core found 0 WCAG 2.2 A or AA violations in 52 checks. These cover all 16 pages at phone and desktop width.
- Register was reachable at all 2,039 phone scroll positions, and Give never covered it. Give was reachable at 84% of positions today and 67% in mid-season. The prototype measured 83%. The drop comes from the 12 Register buttons in the program list.
- Text over the Home video measures at least 4.8 to 1.
- The December 27 pages contain no link to the closed fall registration.

**To close a season early**, add `registrationClosed: true` to it in `lib/seasons.ts`. **To add the next season**, that file needs a new record and the Youth page needs the club's new programs and prices.

**Between seasons**, the youth button says "Ask about the next season" and opens the contact page. The fall letter from Rosa Lamela is hidden, because it talks about "this fall". Decision 2 can change both.

## Verdict

A parent who follows the main path today cannot register. The site promotes the fall season, which ended December 13, and its Register button opens a Clubspot page that says "Sorry, registration is closed". Winter Camp is open and its second session starts December 28, but Home, Register and the menu never mention it. The pages load fast and look consistent, so the site does not need a redesign. It needs one shared list of current seasons, a phone bar that stops covering the Register button, and a shorter way to find a program.

## Root problems, ranked by harm to the parent

### 1. Season status is typed by hand in five files

![Register page and the Clubspot page it opens](shots/1-expired-season.jpg)

- **Evidence:** On December 27 the live site still said "Fall season runs through December 13". Clubspot said fall registration is closed. The last production deploy was November 13.
- **Cause:** Each page stores the season as text: `lib/content/home.ts:24`, `register.ts:55-57`, `fallYouth.ts:39-41`, `programsIndex.ts:32`, `parentGuide.ts:176-177`. Nothing connects them to a date.
- **Fix:** Keep one list of seasons with start and end dates. Each page asks that list what to show. [season.mjs](prototypes/season.mjs) is a working version with tests.
- **Effort:** Medium. One new file and five small edits.
- **Verify:** Run the date tests. Then set a fake date in the prototype and read all five pages.

### 2. Open programs are missing from the pages where parents choose

![Live Home and Register, then the prototype of both](shots/2-winter-camp-hidden.jpg)

- **Evidence:** The only link to Winter Camp in the whole site is a button on the Youth page. "Register" is not in the desktop menu or the phone menu.
- **Cause:** Register has a fixed list of three routes (`register.ts:48`) and the menus have fixed links (`TopNav.tsx`, `MobileDrawer.tsx`). A new camp page has to be added to each by hand.
- **Fix:** Show every current season from the list in problem 1 on Home and Register. Add Register to both menus.
- **Effort:** Small, once problem 1 is fixed.
- **Verify:** On December 27, Winter Camp session 2 shows on Home and Register. On January 1 it is gone.

### 3. On phones, the Give bar covers the Register button

![Youth page today, then the prototype](shots/3-give-covers-register.jpg)

- **Evidence:** On a 390 by 844 screen, Give sits at 780 to 830 pixels and Register at 788 to 844. Both are the same orange. Keyboard users land on a Register button that is 75% hidden.
- **Cause:** `StickyCTA.tsx` shows one global bar on every page. `globals.css:725` floats it over the content and does not know what is under it.
- **Fix:** Dock the bar at the bottom with Register and Give. Drop Give when a page Register button is partly in view, and hide the bar when that button is fully in view (version E below).
- **Effort:** Small to medium.
- **Verify:** Run `measure.mjs sticky`. "Give on top of Register" must be 0.

### 4. The Youth page puts the letter first and Register last

![Youth page today, then the age picker](shots/4-find-program.jpg)

- **Evidence:** A parent of a 13-year-old beginner scrolls about 13 phone screens to see the right program, its price and a Register button. The Opti cards, which suit most 9-year-old beginners, do not state an age.
- **Cause:** `FallYouth2026.tsx` follows the order of the club's document. Ages live in a different file (`parentGuide.ts`), so the cards cannot show them.
- **Fix:** Put a short program list with an age picker above the letter. Each row has the age, price and Register button (version B below). Move the ages next to the programs.
- **Effort:** Medium.
- **Verify:** Run `measure.mjs youth`, then the parent test.

### 5. The site and Clubspot disagree

- **Evidence:** The site says teens and windsurfing go up to age **16** (`winterCamp.ts:78, 131, 142, 165, 170`). Clubspot says **17**. Clubspot charges $425 and $800, which matches the site, but its class descriptions say $440 and $825.
- **Cause:** The same facts are typed in two systems and nobody compares them.
- **Fix:** The club picks the right values. Then compare both pages each time a season opens.
- **Effort:** Small.
- **Verify:** A person reads both pages side by side before each season.

### 6. Text is hard to read on key labels and photos

- **Evidence:** "When", "Season Fee" and "Session 1" are orange on white at 2.3 to 1. WCAG asks for 4.5 to 1. On Home, the small text over the video drops to 1.3 to 1 on bright frames.
- **Cause:** `--rust` (`globals.css:13`) is used for both button backgrounds and small text. It only works as a background. The video overlay is too light for the text on top of it.
- **Fix:** Add a darker rust for text (`#A8441E`). Darken the video.
- **Effort:** Small.
- **Verify:** axe-core shows no contrast failures. Measure text over the video on several frames.

### 7. The phone menu, video and header fail basic accessibility checks

![Phone menu](shots/5-menu.jpg)

- **Evidence:** With the menu open, Tab moves through the page behind it. The Home video loops with no pause button. At 320 pixels wide the page scrolls sideways by 9 pixels. The accessibility page says that zooming does not cause sideways scrolling, so that claim is not true at this width.
- **Cause:** `SiteScripts.tsx` only toggles a CSS class when the menu opens. `Hero.tsx:33` loops the video without controls. The header text cannot shrink.
- **Fix:** Move focus into the menu, block the page behind it, and return focus on close. Add a pause button. Hide the logo's second line below 360 pixels.
- **Effort:** Small.
- **Verify:** Open the menu with a keyboard and press Tab. Check the page at 320 pixels.

## Experiments

I set the rules before running anything: see [the first-pass findings](00-findings-before-brand-docs.md). The versions run on the real pages. The recommended versions are in **bold**.

### Season status

False claims a visitor would see, counted over nine places on the site. The baseline is the real site text.

| Simulated date | A: by hand (today) | **B: from dates** | C: by hand, build fails when expired |
| --- | --- | --- | --- |
| During fall | 0 | 0 | 0 |
| One minute after fall ends | 7 | 0 | 7 |
| December 27 | 8 | 0 | 8 |
| January 5 | 9 | 0 | 9 |

- **Recommendation: B.** C only helps if someone deploys. Nobody deployed after fall ended, so its check would never have run.
- **Live timing test:** I built a copy of the site with a cutoff 75 seconds away and did not redeploy. The text changed by itself. The first visitor after the cutoff still got the old page, and the next visitor got the new one. For a hard deadline, that matters.
- **It cannot prove** that registration is open. Dates do not say that. The club needs to set an "open" or "closed" value for each season.
- B scoring 0 is expected, because it reads the same dates as the check. The useful results are how fast A goes wrong, and that C does not help.

### Phone bar

1,259 scroll positions, four pages, three phone sizes.

| Version | Give on top of Register | Register missing at first view | Register usable | Give usable | Screen covered |
| --- | --- | --- | --- | --- | --- |
| A: Give only (today) | 36 | 11 of 12 | 15% | 100% | 7.1% |
| B: Register and Give, always | 32 | 0 | 100% | 100% | 9.8% |
| C: steps aside | 0 | 2 of 12 | 98% | 82% | 8.0% |
| D: no bar | 0 | 10 of 12 | 16% | 0% | 0% |
| **E: steps aside, drops Give first** | **0** | **0** | **100%** | **83%** | **8.2%** |

- **Recommendation: E.** It is the only version that passes the first two rules.
- E is a second attempt. In the first run, C overlapped in 4 positions and failed. I built E, loosened a one-pixel rounding check, and ran all five again.
- **It cannot prove** that parents notice the bar, or that donations stay level. Give is visible less often. That trade is yours to make (decision 1).

### Youth page

Shortest possible scroll, in pixels, until the program, price and Register button are all in reach. One phone screen is 844 pixels. The simulated date is mid-season.

| Task | A: today | **B: age picker** | C: grouped by age |
| --- | --- | --- | --- |
| Age 9, beginner | 3,638 | 807 | 723 |
| Age 13, beginner | 10,993 | 1,719 | 2,365 |
| Age 7, windsurfing | 9,021 | 1,383 | 1,350 |
| **Total** | 23,652 | **3,909** | 4,438 |
| Taps, all tasks | 3 | 6 | 3 |

- **Recommendation: B**, by the rule I set. The win over C is small, at 12%, and it costs one extra tap per task. If the parent test shows people miss the picker, use C.
- **It cannot prove** that a parent picks the right program. It measures a perfect user who already knows the answer.

### Type sizes

| Version | Sizes on a phone | Text under 14px | Wrapped buttons | Page growth | Overflow at 320px |
| --- | --- | --- | --- | --- | --- |
| A: today | 16 | 120 | 1 | | 9px |
| **B: 7 sizes** | **7** | 120 | 1 | 2.6% | 26px, or 0 after the header fix |
| C: 6 sizes | 6 | 0 | 4 | 3.9% | 42px, or 0 after the header fix |

- **Recommendation: B, after the header fix in problem 7.** Without that fix, both versions fail. C fails because it wraps three more buttons.
- This is the least urgent change. A parent is not blocked by 16 text sizes.
- **It cannot prove** that people find the text easier to read.

### Accessibility of the recommended versions

- **Automated:** axe-core found 0 WCAG 2.2 A or AA violations in 31 checks: five pages, phone and desktop, three dates, plus the open menu. Today's site has violations on all five pages.
- **An earlier run** reported 1 or 2 contrast failures on Home. The cause was the check reading colors in the same instant they changed. A 250 millisecond wait fixed it.
- **By hand, on the prototypes:** focus moves into the menu and back. Text over photos and video measures at least 4.8 to 1. No sideways scroll at 320 pixels.
- **Not tested:** a screen reader, a real phone, or browsers other than Chromium.
- **Lighthouse, today's site:** performance 93 to 99, accessibility 96 on all five pages. Speed is not a problem here.

### Run the prototypes

The prototypes change the old pages, so check out commit `24445c8` first.

```bash
npm run build && npm start
node audits/2026-12-27-parent-registration/prototypes/serve.mjs   # in a second terminal
# open http://localhost:4100/__proto
```

To repeat the measurements: `node season-experiment.mjs`, `node --test season.test.mjs`, and `node measure.mjs sticky`, `youth` or `type`. The type test needs `WITH_FIXES=1` to include the header fix. `measure.mjs` needs Playwright. I measured the pages before the copy edits in this pull request.

The prototypes change pages in the browser after they load, so you may see a flash. Do not ship this code. The Winter page headline still lists both sessions after session 1 ends.

## Leave alone

- **The colors, logo and card style.** They are consistent, and the October audit settled them.
- **Page speed.** It is already good.
- **Clubspot.** It takes payment and medical details. Do not rebuild that.
- **The parent guide's price table.** It reads prices from the Youth page, so the two cannot disagree. Copy this pattern for ages and seasons.
- **The permanent `/register` and `/winter-camp` addresses.** They survive a season change.

## What the brand docs already say

I read these after writing the findings.

- **Already decided, never built:** `BRAND_DECISIONS.md` section 7 says the seasonal feature "should be a CMS or config field, not hardcoded". Problem 1 is that decision left undone.
- **Conflict:** Section 16 sets the phone bar to "Visit / Inquire". The site shows "Give". No reason is recorded in that section.
- **Known false or unproven facts:** `BRAND_DECISIONS.corrections.md` flagged "365 sailable days" and "76°F" in May. The Racing Teams page still shows both.

## Decisions for you

| # | Question | Options and tradeoff | Who decides |
| --- | --- | --- | --- |
| 1 | What matters most in the phone bar? | Register and Give together (version E). Register only gives parents more room. Give only favors donors and keeps parents hunting. | The club |
| 2 | What does the site promote between seasons? | "Ask about the next season" creates emails for staff. A waitlist needs a tool. The next season's dates need early planning. The prototype uses the first as a placeholder. | The club |
| 3 | Who marks registration open or closed? | You, on request. Or the club, through a tool they can edit, which costs you build time. | You and the club |
| 4 | Is the darker video acceptable? | Darker video keeps the footage. A solid panel behind the text keeps the video bright but covers part of it. | You |
| 5 | Keep `/calendar/sample-story`? | **Decided: removed.** The old address now goes to the calendar. | Done |

## Ask the club

1. Is the top age for winter teen sailing and windsurfing 16 or 17?
2. Please correct $440 and $825 in the Clubspot class descriptions. Clubspot charges $425 and $800.
3. Are there places left in Winter Camp session 2?
4. When does spring registration open, and what are the dates?
5. Is there a source for "365 sailable days", "76°F", and David Hughes training here? If not, remove them.
6. The Camp Policies page links to a Sailor Code of Conduct that returns "not found". When will the text arrive?
7. Do you have permission to use the photos that show a photographer's credit?

## Two design lessons

**One source of truth (problems 1 and 2).** When the same fact is stored in five places, someone has to remember five edits. Store it once and have each page read it. The tradeoff is that pages now depend on a shared file, so one wrong date is wrong everywhere. That is why the shared file has tests.

**Shared parts must know their context (problem 3).** The Give bar was built once and placed in the layout, so it runs on every page without knowing what is under it. A global part is cheap to add and easy to keep consistent. The tradeoff is that it can break a page nobody checked. Either give it the information it needs, as version E does, or show it only on pages where it helps.
