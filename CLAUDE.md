# CLAUDE.md

Project memory for **My Grocery List** — read this first when working in this repo.

## Project context

**My Grocery List is a Sri Lanka–based local grocery listing app.** It's built
around how a Sri Lankan household actually shops: the item catalogue is local
grocery goods (Sri Lankan / Tamil items — e.g. Kawpea, Ulundu, Samaposha, Goraka,
Maldive fish powder, Kithul paani, Karupathi), organised into the categories you'd
walk through at a local market or boutique. Category names and item names use
Sri Lankan / UK English grocery terms, not generic Western supermarket labels.
Keep this local framing in mind when adding items, naming categories, or wording UI.

## About the owner & what they want

- **Owner:** the sole developer/maintainer (GitHub `ashkarrrahman`), building this for
  their own Sri Lankan household. Treat them as the product owner **and** the engineer.
- **Goal:** a genuinely clean, minimal, well-structured vanilla PWA that they can ship
  publicly — on budget hosting with an easy CI/CD pipeline — once it's solid.
- **How they like to work (observed, correct if wrong):**
  - **Plan / recommend before implementing.** When a task is non-trivial, lay out the
    options, give a clear recommendation with trade-offs, and wait — don't jump straight
    to code. They often ask "what's the impact?" and "which is better?".
  - **Minimal and well-architected.** They've explicitly asked for lead-architect-level
    simplification and structure. Prefer removing/merging over adding; avoid speculative
    complexity and anything that adds a framework or build step.
  - **Documented code.** They want clear in-code documentation (comments / JSDoc) so the
    codebase stays understandable.
  - **Tested.** They want unit tests for core logic and CI that runs on merge to `main`.
  - **Honest status.** Report what was actually done/verified — no overclaiming. If tests
    couldn't run or a step was skipped, say so.
  - **Incremental & reviewed.** They move carefully, one decision at a time, and like to
    review before things land. Don't commit or push unless asked.
- **On the radar (not yet done):** security hardening before going public (CSP `<meta>`,
  security headers — deferred, not dropped); choosing/standing up hosting + CI/CD.

## What this is

A small **PWA** that generates a grocery shopping list: walk through items by
category, tick what you need, set brand/quantity, then share to WhatsApp or print.
Installable, offline-capable, no login, no backend.

- Built for a Sri Lankan household; the catalogue reflects local groceries.
- Repo: `github.com/ashkarrrahman/groceryapp`. Mainline: `main`. Work on `v1.x` branches.

## Hard constraints (do not break)

- **Vanilla only: HTML5 + CSS3 + ES6 modules. No frameworks, no build step, no bundler.**
  The browser loads `main.js` directly via `<script type="module">`. Keep it that way.
- **No backend, no login, no analytics.** Everything runs client-side.
- `package.json` exists **only** for the test toolchain (Vitest). It is not a build system.
- Persistence is **localStorage** only (see `storage.js`).

## Data source

- The item list is **built in** — `data.js` exports `DEFAULT_LIST`, the single source
  of items. (The old Google Sheet integration was removed; there is no `sheets.js`,
  no sheet URL in settings, and no network fetch of the list.)
- To change the list, edit `data.js`. Each entry is either `'Item name'` or
  `['Item name', 'Default brand']`. `grocery-list.csv` is a human-readable mirror
  of the same data — regenerate it from `DEFAULT_LIST` so the two stay in sync.
- Default brands are seeded from a real Mahajana Super (Kandy) monthly shop.

### Categories (13, each kept to 5–15 items)

`Core Provisions`, `Other Provisions`, `Breakfast, Tea & Snacks`, `Spices & Masala`,
`Chillies, Tamarind & Maldive Fish`, `Oils, Ghee & Sauces`, `Meat, Fish & Dairy`,
`Vegetables`, `Baking Needs`, `Cleaning`, `Toiletries & Personal Care`,
`Household & Paper`, `Pharmacy`.

Names use Sri Lankan / UK English grocery terms.

## Architecture

| File | Responsibility |
|------|----------------|
| `main.js` | Entry point: wires routes, theme, init, registers the service worker. |
| `router.js` | Hash router + render(); has an error boundary (renders a recovery screen on throw). |
| `state.js` | `App` state, `ensureList()` (loads `DEFAULT_LIST`), `getMasterList()` merge, `applyTheme()`. |
| `data.js` | `DEFAULT_LIST` — the built-in item list. |
| `keys.js` | `itemKey()` + `STATUS`. **Canonical item identity.** |
| `storage.js` | `Storage` — typed wrappers over localStorage (settings, prefill, sessions, custom/deleted items). |
| `session.js` | `Session` — building/advancing a shopping session, prefill memory. |
| `share.js` | `Share` — WhatsApp text, print, date formatting. |
| `ui.js` | Shared field inputs (brand/qty/unit) builder. |
| `icons.js` | `icon(name, size)` — inline Lucide SVG icons (zero-dependency). |
| `dom.js` | `el()` DOM helper, `$`, `toast`, small utils. |
| `screens/` | One module per screen: `home`, `shop`, `summary`, `settings`, `history`. |
| `sw.js` | Service worker — app shell cached stale-while-revalidate. Bump `CACHE_NAME` on shipped asset changes. |

### Item identity (important)

Identity is **category-scoped**: `itemKey()` returns `id:<id>` when an item has an
id, else `name:<category>|<item>` (lowercased/trimmed). This is why the same name in
two categories stays distinct. Always key custom items, deleted items, prefill and
history templates through `itemKey()` — never by raw name.

The runtime list = `DEFAULT_LIST` + user's custom items − user's deleted keys
(see `getMasterList()`). User edits to a built-in item are stored as a custom
override keyed by the item's stable key.

## Tests

- **Vitest + happy-dom.** `vitest.config.js` pins `TZ: 'UTC'` for deterministic dates.
- Suites in `tests/`: `state`, `storage`, `session`, `share`.
- Run: `npm test` (watch: `npm run test:watch`).
- **Node/npm may not be installed on this machine** — if `npm` errors with exit 127,
  the suite can't run locally; rely on CI or careful code-reading + browser preview.
- CI: GitHub Actions runs the suite on push / PR to `main` (`.github/workflows/test.yml`).

## Previewing locally

Static server only (no dev server needed). The sandbox blocks serving `~/Documents`,
so serve a copy from `/tmp` if the preview 404s or hits "Operation not permitted".
When testing after code changes, clear the old service worker + caches, then reload.

## Conventions

- Keep modules small and single-purpose; module scope provides privacy (no IIFE wrappers).
- Public surface of a module is an exported namespace object (`Storage`, `Session`, `Share`).
- Don't commit or push unless asked. If on `main`, branch first.

## Engineering rules

Industry-standard practices, scoped to a **minimalist vanilla PWA**. Follow these
by default; call out explicitly when a task needs an exception.

### Minimalism & scope
- **Do the least that fully solves the problem.** Prefer deleting or merging code over
  adding it. Every new file, dependency, abstraction or option must earn its place.
- **No new runtime dependencies.** Zero npm packages ship to the browser. Dev-only tools
  (test runner) are the only exception, and added sparingly.
- **No framework, no build step, no transpiler, no CSS preprocessor.** If something seems
  to "need" a build, it's probably out of scope — discuss first.
- **YAGNI.** Don't build for hypothetical futures. Solve today's requirement.
- **No dead code.** Remove unused functions, CSS, assets and feature flags as you go.

### Code style & structure
- One module = one responsibility. Small functions; name things for what they do.
- Pure functions where practical; isolate side effects (DOM, storage) at the edges.
- Fail safe: wrap `localStorage`, `JSON.parse`, clipboard and network in try/catch and
  degrade gracefully — never let one bad value white-screen the app (the router error
  boundary is the last line, not the first).
- No secrets, tokens or personal data in source, logs or URLs.
- Comment the *why*, not the *what*. Keep JSDoc on shared/public functions.
- Match existing patterns before introducing a new one.

### Accessibility (a11y)
- Semantic HTML first; ARIA only to fill real gaps.
- Every interactive control is keyboard-reachable and has an accessible name
  (`aria-label` on icon-only buttons).
- Respect touch-target size (~44px min) — this is a phone-first app.
- Maintain colour contrast (WCAG AA) across all themes, light and dark.
- Don't rely on colour alone to convey state.

### Performance
- Keep it fast on a mid-range phone on mobile data. Payload stays tiny — guard every byte.
- No layout thrash: batch DOM writes, build detached nodes then append once.
- Lazy nothing that's already small; don't add virtualization/pagination unless a list
  actually gets large enough to need it.

### PWA & offline
- The app must fully work offline from cache. Test with the network off.
- **Bump `CACHE_NAME` in `sw.js` whenever shipped assets change,** and keep `STATIC_ASSETS`
  in sync with the real file list (missing/renamed files break the install).
- Service worker stays simple: app-shell caching only. No background sync, no push.
- Keep `manifest.json`, icons and theme-color correct so install stays clean.

### Security & privacy
- Treat all stored/display data as untrusted: set text via `textContent`, never build
  HTML from user/item values. Reserve `innerHTML` for static, developer-authored markup.
- Everything stays on-device; don't add calls to third-party services or trackers.
- Before public launch: add a CSP `<meta>` and sensible security headers (deferred item).
- Least surprise: no silent destructive actions; confirm clears/resets.

### Data & storage
- Route all persistence through `storage.js`; don't touch `localStorage` directly elsewhere
  (the one allowed exception is the documented legacy-cleanup line in `main.js`).
- Key everything item-related through `itemKey()` — never by raw name.
- Changing stored shape or keys needs a migration/cleanup path for existing users.
- Keep `data.js` and `grocery-list.csv` in sync when the list changes.

### Testing
- Core logic (identity, merge, storage, session, share) stays unit-tested; add/adjust
  tests with the change, not after.
- Tests are deterministic (TZ pinned, no real clock/network/randomness).
- Don't claim "tests pass" unless they actually ran — note when they couldn't.

### Git & delivery
- Small, focused commits; imperative subject (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`).
- Never commit/push without being asked. Branch off `main`; don't commit straight to it.
- Don't commit secrets, caches, `node_modules`, or editor cruft.

## Files & folder structure

Keep the tree **flat and obvious**. This is a small app — resist premature foldering.

```
/                     repo root — app shell + core modules live here
  index.html          single entry HTML
  main.js             entry point (routing, init, SW registration)
  router.js           hash router + render + error boundary
  state.js            app state, list loading, master-list merge
  data.js             DEFAULT_LIST — the built-in item catalogue
  keys.js             itemKey() + STATUS (item identity)
  storage.js          localStorage wrappers (Storage)
  session.js          shopping session logic (Session)
  share.js            WhatsApp / print / dates (Share)
  ui.js               shared UI builders (form fields, etc.)
  icons.js            inline Lucide SVG icons (icon(name, size))
  dom.js              el(), $, toast, small helpers
  sw.js               service worker (app-shell cache)
  style.css           app styles
  print.css           print-only styles
  manifest.json       PWA manifest
  grocery-list.csv    human-readable mirror of data.js
  screens/            one module per screen (home, shop, summary, settings, history)
  icons/              PWA icons
  tests/              Vitest specs, one per source module (<module>.test.js)
  .github/workflows/  CI
```

**Naming rules**
- JS modules: **lowercase, one word** where possible (`storage.js`, `session.js`).
  Multi-word only when it genuinely reads better; prefer a single clear noun.
- A module's default/primary export mirrors the filename (`session.js` → `Session`).
- Screen modules live **only** in `screens/` and export a single `showX()` entry.
- Tests mirror the module name: `storage.js` → `tests/storage.test.js`.
- CSS: `style.css` for screen, `print.css` for print. Don't fragment into many files.
- Assets go in `icons/` (or a sibling asset folder) — never loose in root.

**When to add a folder:** only when a clear group reaches ~5+ files (as `screens/`
and `tests/` did). Don't pre-create `utils/`, `lib/`, `components/` etc. "just in case."
One new helper goes in `dom.js` or its own root module before it earns a folder.

## Agent behaviour

How Claude should operate in this repo:

- **Plan before non-trivial work.** Surface options + a clear recommendation with
  trade-offs and wait for a decision. Don't jump to code on anything beyond a small,
  obvious change.
- **Stay in scope.** Do what was asked; don't refactor adjacent code, rename things,
  or "improve" unrelated files in passing. Note follow-ups instead of doing them unasked.
- **Explore before editing.** Read the relevant files and existing patterns first; match
  them rather than inventing a new style.
- **Verify, don't assume.** After a change that's observable, actually check it (tests,
  or the browser preview). If it can't be verified (e.g. npm missing), say so plainly.
- **Keep the invariants.** No build step, no runtime deps, item identity via `itemKey()`,
  `data.js`/CSV in sync, bump `CACHE_NAME` on asset changes.
- **No surprise side effects.** Never commit, push, delete, or run destructive commands
  without being asked. Confirm anything irreversible.
- **Checkpoint long work.** For multi-step tasks, save progress so nothing is lost if
  the session is interrupted, and state clearly where things stand.
- **Honesty over optimism.** Report what actually happened — failures, skips, unknowns —
  not what was hoped.

## Communication rules

- **Be concise and direct.** Lead with the answer or the recommendation; keep prose tight.
  No filler, no flattery, no restating the question.
- **Recommend, don't just enumerate.** When there are options, say which one and why —
  a short trade-off table beats a wall of text.
- **Flag risks and costs up front** — data loss, irreversible actions, things that only
  work after a manual step (e.g. updating the live source, running CI).
- **Show, don't bury.** Use small tables/lists for comparisons and status; code or paths
  as clickable references.
- **State assumptions** you made, and what you did *not* do, so nothing is silently implied.
- **Ask when genuinely blocked** on a decision only the owner can make — but ask once,
  with a recommended default, not a barrage.
- **Match the altitude of the question.** A quick question gets a quick answer, not a
  redesign; a design question gets the trade-offs.
- **No overclaiming.** "Done and verified" only when it's both. Otherwise say what's left.
