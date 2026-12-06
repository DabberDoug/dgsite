# Roadmap

Status legend: ✅ done · 🔄 in progress · ⏳ planned · 💡 idea / later

The milestones below are a **draft**. They will be firmed up once the design
direction and architecture are agreed (Milestone 0).

---

## Milestone 0 — Discovery & agreement 🔄

- ✅ Start fresh in a brand-new repository, `dgsite`
- ✅ Create project documents (README, ROADMAP, CHANGELOG, CLAUDE.md)
- ✅ Hosting: GitHub Pages on the free address; launch early with a coming-soon page
- 🔄 Interview: audience, visual direction, content, features
- ⏳ Agree design direction (moodboard + written art direction)
- ⏳ Agree architecture (tools, folder structure, where content lives, hosting)
- ⏳ Final milestone plan

## Milestone 1 — Design system ⏳

- Colour, typography, spacing and motion rules
- "Liquid glass" panel component, tested for readability and performance
- Rules for reduced-motion and accessibility
- A single prototype page to validate the look on iPhone and desktop

## Milestone 2 — Site skeleton & hosting ⏳

- Page structure and navigation (desktop and mobile)
- Editable content files kept separate from layout code
- Automatic publishing to GitHub Pages

## Milestone 3 — Home & hero video ⏳

- Background video (own gameplay footage), still image fallback, optional sound toggle
- Intro, social links

## Milestone 4 — Projects ⏳

- Project entries driven from a single content file
- Case-study layout for larger projects

## Milestone 5 — Logs & Parses archive ⏳

- Launch with placeholder entries; real logs linked later
- Characters: Wrath of the Lich King (WotLK) and other Classic-era characters
- One-time export of historical Warcraft Logs data into the project
- Presentation by expansion / character / boss

## Milestone 6 — Uber Azeroth (summoning service) page ⏳

- Service description: summons to Kargath, Badlands
- "Request a summon" box (approach under discussion; see open questions)

## Milestone 7 — "How this was built" ⏳

- Process write-up, decisions, prompting examples

## Later 💡

- Online summon sign-up form (needs a small backend for storing names + spam protection)
- Addon import: website generates a code the addon reads in-game
- Website import code, if still wanted, reuses Summon Ledger's `SLX1` export format
- Optional companion PC app that hands the queue to the addon
- Custom domain

---

## Decisions so far

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-06 | Start from an empty project in a new repository (`dgsite`), not the old forked `startbootstrap` repo | Clean name and history, unrelated to old work |
| 2026-12-06 | Personal site, primarily for myself, with gaming as the main content | From interview |
| 2026-12-06 | Visual style: minimal, inspired by iOS "Liquid Glass", over a background video | From interview |
| 2026-12-06 | Use own gameplay footage, not a third-party music video | Avoids copyright problems |
| 2026-12-06 | Historical logs are stored as files in the project, not fetched live | Old data never changes; faster, free, no API keys |
| 2026-12-06 | The website cannot talk to a WoW addon directly; any link goes through copy/paste or files | Blizzard blocks addons from internet access |
| 2026-12-06 | The summoning addon is **Summon Ledger**, self-built with Claude on the owner's PC. It will also be featured as a project | Owner's own work; strong portfolio piece |
| 2026-12-06 | Site identity is **Doug**; "DabberDoug" is retired. Summoning service is branded **Uber Azeroth** | From interview |
| 2026-12-06 | Brand mark is **dg**: custom SVG logo with a round-bottomed (closed loop) "g". Tagline leads with "Logs" instead of "Gaming" | Owner's direction; SVG looks identical on every device, unlike fonts |
| 2026-12-06 | Host on **GitHub Pages**, free github.io address for now; launch a coming-soon page first | Free, already on GitHub; proves publishing works before design work |
| 2026-12-06 | Pages publishes from the `main` branch (root folder) with `.nojekyll` | Simplest setup: what is on `main` is what is live |
| 2026-12-06 | Summon Ledger code now lives at DabberDoug/SummonLedger (private). Summons are paid in gold, tracked by the addon | Backup, portfolio, integration |
| 2026-12-06 | Website summon sign-up is lower priority: the addon already picks up requests from in-game chat and invites automatically | Avoids building a backend the addon makes unnecessary |

## Open questions


- Custom domain (later)
- Repository must be public for free GitHub Pages
- Which projects can be shown publicly?
- "Request a summon" box: how a website name entry reaches the warlock in-game (see discussion 2026-12-06)
- Warlock character name, realm and faction for Uber Azeroth
- Tooling: Bootstrap, plain modern CSS, or a lightweight site generator?
