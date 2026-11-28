# HOLY — Website Redesign Plan
**A step-by-step guide to a calmer, more professional site — keeping the cybersecurity identity**

- **Baseline:** round-2 inspect (0 FAIL / 4 WARN, score 6.5 · `.taste-skill/after/`)
- **Direction dealt:** `type-only-statement` (seed 953824380, `--keep palette,type`) — reprint: `node <skill>/scripts/draw.mjs --show`
- **Stack stays:** static HTML/CSS/JS, no framework. Consent gate, legal pages, command palette, terminal, counter — all preserved.

---

## 1. Diagnosis — why the site feels chaotic

| # | Finding | Evidence |
|---|---|---|
| 1 | **Length with no rhythm** | 22.7 screens, 16 homepage blocks; every section uses the same skeleton (label → headline → sub → card grid), so nothing signals "this part matters more". |
| 2 | **Card-grid monotony** | 8 rows of identical boxed cards (certs, experience, arsenal, ops, lab, notes, reports, research) — the `card-rows` WARN. The template shows under the console skin. |
| 3 | **Label noise** | 12 section labels, but the index is broken: 01–08 numbered, plus 4 unnumbered (`SOC //`, `FIELD NOTES //`, `PROFESSIONAL PRACTICE //`, `$ //`). Eyebrow + inner mono labels + chips compete on every screen. |
| 4 | **Nav bloat** | 10 flat all-caps links + عربي + PROFILE + burger. No hierarchy, no primary action, everything equal weight. |
| 5 | **Red overuse** | `#FF3355` on labels, links, borders, badges, buttons — alarm fatigue; red stops meaning "act here". |
| 6 | **First-screen competition** | Hero carries 3 buttons + auth bar + ethics line + emblem + telemetry panel + ticker below — ~6 things asking for attention before the fold ends. |
| 7 | **Details that leak engineering** | Contact says *"Links are placeholders in config.js"*; playground panes carry inline `border-top` rules the rest of the site removed; vault footer is 11px (below the 13px floor). |

---

## 2. The direction, in one sentence

> **On this page, the name HOLY — and the one line that explains it — becomes the whole first screen; every section after it is a different typographic set piece, and the console components appear only where they are real tools.**

- **Idea engine:** *Type and nothing else* — words, colour and space good enough that nobody misses a picture. Competing cyber portfolios shout (neon, glitch, fake dashboards); a page this quiet reads as the most confident one in the room.
- **Live thing (kept):** the interactive terminal — the one thing a visitor can operate.
- **Signature motion:** the giant wordmark scales a few percent as the page scrolls (travel < 8%).

**Five principles** (every decision below traces back to one):

1. **Evidence over ornament** — proof (certs, employers, writing) is the decoration.
2. **One dominant thing per screen** — headline or tool, never both shouting.
3. **Restraint reads as trust** — one accent, one action, one texture zone.
4. **Every section a different composition** — no two neighbouring sections share a layout.
5. **Real only** — real data in readouts, real states, no placeholder copy.

---

## 3. The system (foundation — build this first)

### 3.1 Colour roles & budgets

| Role | Value | Budget |
|---|---|---|
| Ground | `#05070a` | whole page |
| Surface step | `#090d12` → `#10161d` | panels by tone step only, never a line |
| Ink | `#F5F7FA` | all running text |
| Muted | `#98A2B0` (7.8:1) | secondary notes only |
| Accent | `#FF3355` | **≤ 5% of pixels per screen**: the one primary action + critical state text |
| Semantic | green/amber | **state readouts only** — 6px dots and status words (`● OPEN TO OPPORTUNITIES`), never decoration |

**Rules:** one red-filled button per screen maximum. Outline buttons become text links (`Label →`). No red borders, no red labels for flavour.

### 3.2 Type roles (existing scale kept: 13 / 16 / 20 / 24 / 34 / 40 / 62 / 150)

| Role | Size | Use |
|---|---|---|
| Display | 150 home h1 · 96 page h1 · 62 contact rows | the name, page titles, contact display rows |
| Section head | 40 (max 2 lines) | one per act |
| Statement | **≤ 34** | the mind principles — currently 62px over 7 lines, drop to statement size; the drama now lives in the hero name |
| Sub | 20 | section intro, one sentence |
| Body | 16 / 1.6 | prose, max 64ch measure |
| Data | 13 mono | readouts, code, fingerprints, table figures — **mono never carries prose or buttons' sentence copy** |

### 3.3 Spacing scale (8px base)

`8 · 16 · 24 · 40 · 64 · 96 · 128 · 160`

- **Page margins:** 144 desktop (current, keep) · 32 tablet · 20 mobile — equal both sides, every page.
- **Section padding:** 128 desktop / 80 tablet / 64 mobile. Gap between acts ≥ 120.
- **Inside a section:** label→head 12 · head→sub 20 · sub→content 40 · grid gap 24 · card padding 28 · list row padding 20.
- **Measure:** prose 64ch, hero support 36ch.
- **Controls:** buttons 48px tall, radius = the one radius already chosen for the site; touch targets ≥ 44px.

### 4.4 Layout primitives — four, assigned by content type

| Primitive | Geometry | Used by |
|---|---|---|
| **A. Split** | text left / mass right (or reversed) | hero support, about |
| **B. Set-piece** | full-width type (statement, sentence, index) | proof sentence, research index, mind |
| **C. Table/list** | one type size, fixed column starts, space only | capabilities, records, contact rows |
| **D. Panel** | genuine tool chrome (only when interactive) | terminal, form fields, playground panes |

Assign by content, alternate A→B→C→D down the page: **no two neighbouring acts share a primitive.** Card grids are not a primitive — lists and set-pieces replace them.

### 3.5 Ornament budget (brand devices keep a quota — this is what stops the noise)

| Device | Quota |
|---|---|
| Section eyebrow label (`01 // WHO IS HOLY?`) | **one per act**, nowhere else (no inner labels, no chips above headings) |
| Index numbering | **the six acts only, complete and true (01–06)** — kill numbering on sub-labels and playground tabs |
| Monospace | data, code, readouts, fingerprints, tabular figures — **not prose, not headings** |
| Code-grid texture | **hero ground only**, ≤ 5% opacity, static (today it is `position: fixed` and follows you down the page — stop that) |
| Ambient glow / scanbeam | hero glow only; scanbeam stays on the portrait only — **one ambient motion per screen** |
| Red accent | per §3.1 budget |

### 3.6 Icons, pictures, states

- **Icons:** one outline family (Lucide/Phosphor, 1.5px stroke, `currentColor`, 16/20px), **next to a label only** — never an icon-topped card. Decorative symbol glyphs (⊙ ± ✕ in chrome) become icons or disappear; `→` stays as the link arrow; ⌘K stays (it names a real shortcut).
- **Pictures (floor: 4 real):** today 2. Add 2–4 **real pictures of this subject's world** from the open collections — `node <skill>/scripts/assets.mjs "Enigma machine"`, `"Colossus"`, `"ARPANET"`, `"punch card"`, `"telephone exchange"` — downloaded, credited in the footer. Plus **one honest clip**: a 10–15s muted screen recording of the terminal/lab in use (poster frame, `loading="lazy"`). Never stock "hacker in a hoodie".
- **Grid pattern:** hero-only (see budget). No crosshairs, crop marks, or outlined boxes anywhere else.
- **States:** hover = tone step (no lift/shadow) · focus = 2px accent ring, offset 2 · empty states written for every list (courses, quiz, dashboard) · form errors inline at 13px accent.

---

## 4. Homepage — section-by-section

### Target page map

| Before (16 blocks · 22.7 screens) | After (7 blocks · ~8 screens) |
|---|---|
| hero (3 buttons + emblem + telemetry + auth bar) + ticker | **Hero** — type only, one action; ticker removed |
| 01 about · 03 experience | **04 About** (side facts + wide paragraph + record lists + portrait) |
| 02 credentials (cards + timeline) | **01 Proof** (credential names as one statement) |
| 04 arsenal · 05 operations · SOC | **02 Capabilities** (one table) — radar/SOC move to Playground |
| FIELD NOTES · PROFESSIONAL PRACTICE · 07 research (3 card sections) | **03 Research** (book-spine index + one featured piece; full lists → `/research`) |
| mind statement (62px × 7 lines) | inside **04 About**, at statement size ≤ 34px |
| 06 lab + $ terminal | **05 Lab** (header fixed + live terminal; experiment cards → Playground) |
| 08 contact | **06 Contact** (display rows, no form box-stack) |
| footer (dense mono block) | footer — name returns at full width |

### 4.1 Navigation (all 10 pages)

| Current | Change | Why it reduces chaos |
|---|---|---|
| 10 flat links + عربي + PROFILE + burger | **Wordmark (→ home) · Work · Research · Playground · About + one action: Contact** + عربي. Mobile burger = grouped menu: *Sections / Tools (Vault, Orb, Courses, Terminal) / Legal*. PROFILE and secondary pages leave the desktop bar. | Five decisions instead of twelve; one obvious action; grouping answers "where do I find…" without scanning a list. |
| Active link = outlined box | Active = ink text + weight (no box) | Removes a 1px box from every screen; hierarchy by tone, not by frames. |
| Fixed bar 66px opaque (keep) | Keep opaque, keep `scroll-margin-top: 84px` | Already correct — content never hides under it. |

### 4.2 Hero — "Name across the middle"

**Current:** kicker + HOLY + 40px statement + lead + 3 buttons + auth bar + ethics line + emblem + telemetry panel.

**Change:**
1. **H1 = `HOLY` on one line spanning the content width** (inline SVG text or tuned `vw` so it never wraps) — the monument.
2. **One supporting sentence** at 20–24px, top-left corner block, ≤ 36ch: what he does, in plain words (folds in the current lead; the 40px statement becomes this sentence or is cut).
3. **One primary action** under it: **`View my work →`** (red fill). One text link beside it: `Open the terminal →`. Kill `VIEW CREDENTIALS` (credentials are act 01) and the third button.
4. **Corner meta:** top-right = nav links (per §4.1); bottom-left = `Offensive security · authorized labs only` (absorbs the auth bar as text, no box); bottom-right = `Playground · Research`.
5. **Emblem** moves to the about act or sits as a small mark — it is not needed where the name is 150px tall.
6. **Telemetry panel → one status strip** under the hero: `SYSTEM ONLINE · authorized lab ·172 visits` — **real data only** (the visit counter is real; the simulated metrics are not). Fake dashboards are the single loudest "template" signal.
7. **Ticker:** remove from home (its phases belong to the Playground). One screen = one moving thing.

**Chaos ↓** first screen goes from ~6 competing elements to name → sentence → one action. **Professionalism ↑** the five-second test (who/what/what now) passes without ornament.

### 4.3 Act 01 — Proof (was: credentials cards + progression timeline)

- **Blueprint:** *Names as one sentence.* Heading words in full ink, then the credential names run as one statement (clamp 40–76px → mapped to the 40px step, ≤ 3 lines): `CCNA, Security+, eJPT, PNPT, CRTO, OSWE…` with one name lit in full ink, cycling every 2s.
- Employers (Kaspersky, Huawei, Microsoft, Hassan Allam) live in act 04's record lists — proof sentence = credentials.
- **Kills:** cert card grid + timeline (2 card rows → 1 set-piece).
- **Why:** a sentence of names reads as texture and proof at once; cards made every cert look like a product tile.

### 4.4 Act 02 — Capabilities (was: arsenal cards + operations)

- **Blueprint:** *Line-up at one type size.* A four-column table, one size (20–30px mapped to 24/34), no bold, fixed column starts do the organising: `capability · context · stack · status`. 8–14 rows. Section heads as single accent lines with 72px above.
- Radar / mission deck / SOC logs → **Playground gets a "Simulations" pane** (radar only); purely decorative log walls are cut — they say nothing true.
- **Kills:** 6 arsenal boxes + 2 ops sections (3 card rows → 1 table).
- **Why:** a table is scannable in one pass (the user's ask: "easy to scan"); cards of chips are not.

### 4.5 Act 03 — Research (was: FIELD NOTES + PROFESSIONAL PRACTICE + 07 research)

- **Blueprint:** *Book-spine index.* All write-ups/reports/notes as vertical spines across the content width (20–40 names), discipline colour-blocked from four palette tones, hover/focus = full ink (never faded below 4.5:1). One featured report above it as a normal row: title, date, one-line finding.
- Full lists move to a **`research.html`** page (or the section expands in place if one-page is preferred).
- **Kills:** 3 consecutive card sections (the biggest card-row win) → 1 set-piece.
- **Why:** three grids of similar tiles is the definition of clutter; one dense typographic object says "body of work" instantly.

### 4.6 Act 04 — About (was: about grid + identity card + journey + mind)

- **Blueprint:** *Side facts, wide paragraph.* One vertical line at 34%: left column = 3 label/value pairs (based in · focus · status), right = the profile paragraph (clamp 20–26px, 5 lines). Second row = **record lists** in two 260px columns: experience (year, role, org) and credentials/education (year, cert) — replaces the identity card, journey list and experience cards.
- **Portrait** (existing photo) sits large, full-bleed or half-width, between this act and Research — pictures arrive large and few.
- **Mind principles** become the closing band of this act: one statement at ≤ 34px, 3 lines (`Assume nothing. Verify everything. Reduce the attack surface.`), separated by space only.
- **Kills:** 3 more card rows; the numbering break (identity/journey were unlabelled); the oversized statement.
- **Why:** one act answers "who is this" in one reading; the record lists are the résumé's honest form.

### 4.7 Act 05 — Lab / Terminal (was: lab cards + `$` terminal)

- **Header fix (the lopsided WARN):** headline left, **right-aligned hint row on the same baseline** (`try help · whoami · certs` as text links) — the right half is no longer empty.
- Keep the terminal panel full-width (it is the live thing, `data-ui` chrome, simulation-labeled).
- Experiment/concept cards → Playground.
- **Why:** one tool, full width, honest label = the page's credibility moment; the section header no longer hugs one side.

### 4.8 Act 06 — Contact (was: form + channels card + PGP card + notes)

See §6 for the full spec. Summary: **display rows replace the card stack**; the form becomes a mailto composer; PGP collapses to one row with copy; the `config.js` placeholder line is deleted.

### 4.9 Footer

- **Name returns at full width** (the hero's bracket closes), then three link columns: *Sections · Tools · Legal*, then one bottom line: copyright + `Simulation labels mark fictional UI · authorized testing only`.
- Move the legend/easter eggs (`KNOCK THRICE`) to `credits.html`.
- **Why:** today's footer is a dense mono paragraph of mixed legal, brand and jokes — a designed close is the last proof of care.

---

## 5. Service pages

### 5.1 Playground (`playground.html`) — the training hub
1. Drop `01 QUIZ … 05 RECORD` numbers from the tab row; active tab = ink + tone step (not a box).
2. Remove the inline `border-top/bottom: 1px solid var(--line2)` on panes — separate panes by tone step, like the homepage now does.
3. One primary action per pane; pane heroes step down to the page-h1 tier (clamp 44–96), not 110px.
4. Add real **empty states** ("No record yet — take your first quiz"), keep `THIS BROWSER ONLY` honesty lines.
5. Receive: radar (Simulations pane), lab experiment cards.
- **Why:** numbered tabs + rules + five hero headlines made five features look like five sites.

### 5.2 Courses (`courses.html`) — honest empty state
1. Replace giant `COMING SOON` with a real page: h1 `Courses`, one sentence, **the actual track list as rows** (topic · format · status `planning`), and one CTA (`Notify me →` mailto).
2. Never invent launch dates or enrolment numbers.
- **Why:** an empty state designed with the same care as the rest reads as professional; a giant placeholder reads as abandoned.

### 5.3 Vault (`vault.html`) — app screen rules
1. Render a static `<h1>Vault</h1>` + one trust sentence in HTML (JS fills `#app` after) — the page has a title even before script runs.
2. Footer 11px → 13px floor.
3. App-screen styling: quiet borders, small labels, no hero ornament — it is a tool, not a poster.
- **Why:** tools earn trust by looking like instruments, not campaigns.

### 5.4 Orb (`orb.html`) — contain the experiment
1. Move out of the main nav into footer/burger **Tools → Experiments**.
2. The liquid-glass material stays **inside the orb canvas** (it is the subject); page chrome (nav, buttons, panels) follows the system — no glass elsewhere.
- **Why:** one experimental page must not set the tone for the whole site.

### 5.5 Legal + 404
- Privacy/Disclosure/Credits: same nav/footer, prose 64ch, 16px body — typography only, no cards.
- `404.html`: one sentence + `Back home →`.

---

## 6. Contact — deep dive (the section the brief calls out)

| Element | Current | Change | Why |
|---|---|---|---|
| Structure | headline + 3-field form + channels card + PGP card + 2 notes | **Five display rows** (44–88px → the 62px step, alternating tone bands): `hello@…` · `GitHub` · `LinkedIn` · `PGP fingerprint` · greeting row | One scan answers "how do I reach him"; cards-within-cards are the clutterest pattern on the page. |
| Form | 3 fields + button, no working backend (edge function undeployed) | **Mailto composer:** one `What is this about?` select + `Message` field → button opens a pre-written email (per skill no-backend rule). Or drop the form and let the greeting row's button do it. | Never show a form that silently goes nowhere; an honest mailto always works. |
| Greeting row | — | `Let's talk` at 62px + one solid round/square arrow button → mailto with subject prefilled | The single red action of the section. |
| PGP | label + fingerprint + 4 buttons + warning | One row: `PGP fingerprint` → expands/inline fingerprint + **one** Copy button; keep the verify warning at 13px under it | Trust signal kept, buttons4 → 1. |
| Status | `● OPEN TO OPPORTUNITIES` + OPEN TO + RESPONSE lines inside the channels card | One row under the greeting: `● Open to internships & junior SOC roles · replies within ~3 days` | Availability is the most valuable line — it currently hides in a card. |
| Leaks | *"Links are placeholders in config.js → HOLY_SOCIALS"* | **Delete.** Wire real URLs or show the channel as `coming soon` in muted ink. | Dev-facing copy in the UI is the fastest way to look unfinished. |
| Privacy note | 3 lines under the form | One line: `Your message opens in your email client — nothing is stored here.` + `Privacy policy →` | Honest, short, no repetition of the footer. |
| CTA placement | button buried under the form | Greeting-row button is the CTA; hero's `Contact` nav button scrolls here | One obvious action, reachable from every screen via the nav. |

---

## 7. Cross-page content flow & CTA rules

1. **One red-filled action per screen.** Secondary actions are text links with `→`.
2. **CTA ladder:** hero `View my work →` → mid-page none (content breathes) → terminal section `Open the full lab →` (Playground) → research end `All writing →` → contact greeting row. Service pages: one primary per pane, repeated once at the pane's end.
3. **Reading order per act:** heading (names it) → one sentence → the content. Never label-then-label.
4. **Alternation:** act N and act N+1 use different primitives (§4.4) and different horizontal positions (left / right / full).
5. **Every list has an empty state**; every external link says where it goes.

---

## 8. Motion budget (calm, not static)

| Keep | Where |
|---|---|
| Scaling wordmark (scroll-linked, < 8% travel, reduced-motion fallback) | hero — the signature |
| Section entrances: heading → text → picture, 60–90ms stagger, rise 16–32px, once | every act |
| Control feedback: press/hover/focus | every control |
| One moving picture: terminal typing loop or radar sweep | exactly one |
| Scramble-on-reveal for headings | keep — it is the brand's voice |

| Cut / tame | Why |
|---|---|
| Ticker on home | ambient motion while reading = distraction |
| Fixed grid/glow following the scroll | texture belongs to the hero ground |
| Scanbeam outside the portrait | one ambient motion per screen |

`prefers-reduced-motion`: all travel dropped, content intact.

---

## 9. Phased roadmap (each phase ends green)

| Phase | Scope | Exit gate |
|---|---|---|
| **1. Tokens** | palette roles + budgets, type roles, spacing scale, ornament quotas as CSS custom properties | `lint.mjs` clean on all files |
| **2. Nav + footer** | new nav/groups + footer close, all 10 pages | all links click through; `legalcheck` (privacy links), `consentsmoke` (banner on every page) |
| **3. Homepage IA** | 16 blocks → 7 acts; move radar/SOC/cards to Playground & `/research` | `inspect.mjs` 0 FAIL on the restructured page |
| **4. Set pieces** | proof sentence, capabilities table, spine index, about side-facts, terminal header, hero rebuild | screenshots reviewed at 1440/768/390 |
| **5. Contact** | display rows, mailto composer, PGP row, leak deletion | `consentsmoke` + manual send test |
| **6. Service pages** | playground, courses, vault, orb, 404, legal | `inspect.mjs --app` for playground/vault; 0 FAIL on courses |
| **7. Imagery** | `assets.mjs` search (Enigma/Colossus/ARPANET…), download + credits; terminal recording | picture floor ≥ 4, credits in footer |
| **8. Motion & states** | signature move, entrances, empty/error states, focus rings | reduced-motion pass; keyboard walk |
| **9. Proof** | `lint` → `inspect` (0 FAIL @1440/768/390, allow list = brand devices) → critique round (≤3) → full smoke suite (kbbattery, agentsmoke, orbsmoke, orbcheck) → before/after report | all green at final HEAD |

---

## 10. How each change reduces chaos → reinforces professionalism

| Change | Chaos reduced | Professionalism reinforced |
|---|---|---|
| 16 blocks → 7 acts (22.7 → ~8 screens) | scrolling without structure | an argument you can follow: who → proof → capability → work → about → tool → contact |
| 8 card rows → sentence / table / spine index / lists | sameness = clutter | composition chosen per content = deliberate craft |
| Nav 10 → 4 + 1 action, grouped menu | twelve equal choices | clear hierarchy and one obvious next step |
| Hero: one action, status strip of real data | six competing elements | confidence — the name and one line carry it |
| Label budget (one eyebrow/act, true 01–06) | broken index, double labels | a system that is visibly consistent |
| Red ≤ 5%, one red button/screen | alarm fatigue | red now means "act" — trust through restraint |
| Grid texture hero-only, one ambient motion | background noise while reading | calm surfaces, tools stand out when they move |
| Contact display rows + mailto, no leak copy | cards-in-cards, dev text, fake form | reachable, honest, finished-looking |
| Real pictures + one honest recording | empty stretches | evidence and atmosphere, credited and true |
| Empty states, focus rings, 13px floor | unfinished corners | the details a juror or recruiter notices |

---

## 11. Keep-list & risks

**Must survive:** static stack · consent gate + counter gating · legal pages and links · `config.js` as the content source · terminal commands and ⌘K palette · Arabic toggle · 144/144 frame · 13px floor · 7.8:1 contrast · all smoke gates.

**Risks:** (1) moving content to new pages changes URLs — add redirects or keep anchors; (2) the proof-sentence and spine index are new patterns — budget a look-round each; (3) archival pictures need credits verified per licence; (4) do not re-grow the label budget — every added eyebrow is a step back to chaos.

**Known caps that stay:** with eyebrow/mono/numbering/gradient kept as brand devices, the score ceiling is 6.5 — clearing card-rows and reaching 4+ pictures moves design, but the device caps hold until the brand itself retires a device.
