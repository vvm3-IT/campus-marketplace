# Review 3 — Build A/B

[Continue to Review 4 — Improve](./improve.md)

December 7, 2026 · [Integration #12](https://github.com/vvm3-IT/campus-marketplace/issues/12)

<div class="build-links">
<a href="/campus-marketplace/demo-a.html" target="_self">Open A — cards and detail</a> ·
<a href="/campus-marketplace/demo-b.html" target="_self">Open B — list and inline detail</a> ·
<a href="/campus-marketplace/demo-history.html" target="_self">Inquiry history</a>
</div>

## Same customer, same task

Maya is a fictional commuter buyer. In both versions, find the available **$25 Study calculator** within a **$30 budget**, inspect the disclosed condition and proposed pickup, review and save an unconfirmed demo inquiry, then reload and find the same reference and $25 price in History.

All six listings, prices and item descriptions are fictional. No seller is contacted, no booking or reservation occurs, and no payment or sale is recorded. No live service, AI-generated seller reply or institutional verification is implied.

## What is built and shared

- **A:** illustrated cards lead to a separate detail page, then a preview and save.
- **B:** compact rows expand the same item details inline, then use the same preview and save.
- Shared data/filter/storage model: [model.mjs](https://github.com/vvm3-IT/campus-marketplace/blob/main/docs/public/demo/model.mjs).
- Shared rendered details, labels, preview, confirmation/history and behavior: [app.mjs](https://github.com/vvm3-IT/campus-marketplace/blob/main/docs/public/demo/app.mjs).
- Shared responsive styling and original simple SVG item illustrations carry paper, green ink, sage/lavender and Georgia/system typography from [the design direction](./design.md).

**Implementation choice:** standalone HTML/CSS/JavaScript modules are copied through VitePress's public directory. This replaces the plan's proposed Vue components with a smaller static app while preserving the route/task contract and shared logic. Explicit full-navigation links from this record avoid treating the standalone apps as documentation routes. No backend or new service is required.

The browser stores only reference, item ID, title/price-cents/condition/proposed-area/window snapshot and fixed unconfirmed status. The optional Version A buyer name, offer, pickup preference and note appear on the immediate confirmation screen only. History keeps the original listing price and reference. No form entries, timestamps or layout are stored. Read/write errors do not claim success; corrupt history is preserved until explicit scoped clearing. At most 20 records. A/B share the same origin/key; another browser/device will not show these records.

## Setup and publication

[Repository](https://github.com/vvm3-IT/campus-marketplace) · [Plan](./plan.md) · [Actions](https://github.com/vvm3-IT/campus-marketplace/actions)

Use Node 22 or newer:

```sh
npm install
npm run docs:dev
# use the printed /campus-marketplace/ URL, then /demo-a.html or /demo-b.html
npm run docs:build
npm test
npx playwright install chromium
npm run test:e2e
```

The GitHub workflow builds documentation, checks required pages/assets, runs model and Chromium/axe tests, and publishes only after checks pass. No custom credential or real customer database is part of the demo.

## Checks and actual results

| Check from plan | Verification and status |
| --- | --- |
| S1 discovery | Model checks passed locally: calculator + Calculators + $30 yields calc-01 and calc-02; sold/over-budget excluded; zero budget/no-results covered. Browser checks are added for each version. |
| S2 condition/pickup | Both use the same detail renderer and fictional condition/defect facts. Missing time/area labels and invalid/sold detail states are covered in browser tests. |
| S3 review/validation | Version A accepts an optional fictional buyer name, offer, pickup preference and message. Version B uses a fixed Demo Buyer. Browser tests cover cancel without mutation, invalid/sold IDs without save action, and storage failure retaining preview with no confirmation. |
| S4 history | Model checks passed for exact snapshot, unique references, necessary fields, corruption preservation and 20-record limit. Browser tests cover save/reload/cross-version history and matching $25. |
| S5 keyboard/phone/privacy | Tests cover 320/390px page overflow, skip link/focus, preview Escape/focus return, axe scans, and clear cancel/confirm with unrelated key preserved. Automated scans do not establish complete accessibility. |

**Observed December 7:** production documentation build, five model tests and all eight Chromium browser tests passed locally. The browser tests ran in isolated test contexts and covered both versions, including 320/390px overflow and axe checks. An initial test exposed a generic error for corrupt JSON; the model now reports unreadable history without overwriting it. Initial ambiguous test locators were scoped to the expanded item. Production CI/publication and live inquiry references will be recorded in #12. These results are assistant checks, not another team's observations.

## Published live check — December 7

[Production build, five model tests, eight browser tests and GitHub Pages deployment passed](https://github.com/vvm3-IT/campus-marketplace/actions/runs/47881618561).

Codex started at this Build record and opened A on the first click, filtered calculator / Calculators / $30, opened Study calculator, reviewed its condition/proposed pickup and saved. After reloading the detail page and opening Inquiry history, the exact reference and $25.00 remained. B repeated the same task using inline details at a 390 × 844 viewport. After reload, shared History displayed both records with the same item snapshot and unconfirmed labels. Existing records were not cleared.

| Live flow | Reference copied from confirmation and found after reload | Price |
| --- | --- | --- |
| A | `CM-8BAD1690-55FD-4F76-AB60-990828DCBEB1` | $25.00 |
| B | `CM-A9205104-68BD-4084-8724-3FA3D416C4B2` | $25.00 |

Desktop A and phone B/details/history were visually inspected. At the phone history check, document and scroll widths both measured 375 CSS pixels; no horizontal overflow was observed. References wrapped within the card. Build-record and A/B/history navigation opened the expected pages. These are assistant observations, not another team's trial or teammate demonstrations.

## Launch choice and rationale

**Assistant's provisional launch recommendation: A.** Dedicated detail space keeps condition, limitations and pickup proposals together and gives the buyer a deliberate review step. B reduces navigation and shows more items at once, but expanded details lengthen a dense list on a phone. These are design reasons, not measured preference. Jovan's final selection/reason and the other team's preference remain pending; do not attribute this choice to teammates.

## Who built and who checks

Codex implemented this initial integrated prototype and tests at Jovan's request, using the team's existing research and Jovan's selected task. This is AI-assisted work from Jovan's connected account. It is not proof that Chase or Varnit built, demonstrated or tested these modules.

| Member | Identifiable work and next demonstration | Different reviewer |
| --- | --- | --- |
| Jovan | Pickup/privacy/history plan and initial AI-assisted integration, model/storage checks; demonstrate exact reload and scoped clearing | Varnit, [#14](https://github.com/vvm3-IT/campus-marketplace/issues/14) |
| Chase | Review/own the shared detail and preview slice; contribute a justified change or keep decision; cross-check discovery in both routes | Jovan, [#13](https://github.com/vvm3-IT/campus-marketplace/issues/13) |
| Varnit | Review/own browse/filter and brand integration; contribute a justified change or keep decision; cross-check pickup/history | Chase, [#14](https://github.com/vvm3-IT/campus-marketplace/issues/14) |

Teammates must show their actual work and record another member's check, with steps, expected/observed result, device/browser and linked commit/issue. Initial AI code does not count as their demonstration. Prior [plan explanation](https://github.com/vvm3-IT/campus-marketplace/issues/10) is separate from product testing.

## Other-team trial — pending

Chase and Varnit have assigned requests to arrange a trial with another course team. No participant identity, consent, preference, hesitation or successful task is invented.

Give the same neutral task without coaching: “Find the available $25 calculator within a $30 budget. Explain its condition and proposed pickup, save a demo inquiry, note its reference/price, reload and find it again.” Ask the participant to repeat in the other layout. With multiple participants, alternate the starting layout. Record what they actually did, any pause/backtrack, exact reference/price match, A/B order, device and preferred launch version/reason. Obtain consent before publishing identifying details.

| Observation | A | B |
| --- | --- | --- |
| Other team / date / consented reviewer label | Pending | Pending |
| First click and hesitation | Pending | Pending |
| Completed task and reference/$25 after reload | Pending | Pending |
| Preferred version and reason | Pending | Pending |
| Finding → decision/reason → change → same reviewer retry | Pending | Pending |

Post actual findings in #12. Decide fix/investigate/defer/decline with reasons, link the issue number in changes, and invite retry before closing the review. Publishing and assistant checks do not satisfy the other-team requirement.
