# Review 2 — Plan — Group Business

Updated December 7, 2026 · [Planning issue #9](https://github.com/vvm3-IT/campus-marketplace/issues/9)

::: info Scope and status
**Build update:** the [Review 3 record](./build.md) links the implemented static A/B prototype and separates observed checks from pending team trials. Earlier future-tense statements below preserve the plan as written; see Build for current behavior.

Jovan selected the buyer task below after an AI suggestion. This is a plan, not implemented marketplace behavior. Team assignments are proposed for confirmation. No real peer explain-back, interviews, task results or teammate approval are claimed. Review this plan before requesting product code.
:::

## Customer, task and visible finish

**Customer:** Maya, the fictional commuter buyer in [P1](./personas.md#persona-hypothesis-p1-commuter-buyer). Her needs remain hypotheses.

**Goal:** find the available $25 used calculator within a $30 demo budget, understand its disclosed condition and seller-proposed pickup context, and save a fictional inquiry.

**Finish:** a confirmation and local history entry show the same inquiry reference, item ID/title, displayed $25 demo price, condition, pickup proposal and **Unconfirmed — demo inquiry only** status. After reloading in the same browser, the buyer can find that record. Saving does not contact a seller, reserve an item, agree a meeting, take payment or record a completed sale.

Research connection: [D2](./decisions.md) informs discovery controls; [Jovan's D3](./jovan.md) distinguishes proposed pickup from agreement; D4 informs explicit condition/details. These sources establish precedents, not demand or proof of safe pickup. Existing research remains the shared foundation; a new inquiry is a bounded prototype extension, not a promised contact service.

## Two routes to the same result

| | A — cards then detail | B — compact list then inline detail |
| --- | --- | --- |
| Steps | Filter cards → open calculator detail → review facts → save demo inquiry → confirmation/history | Filter compact rows → expand calculator row → review identical facts and inquiry form → save → confirmation/history |
| Design tradeoff | Larger image and separate review space; extra navigation | More items visible, fewer page transitions; expanded content may be harder to scan on a phone |
| Tools | VitePress static route, shared Vue cards, detail component, filter/model module and browser storage | VitePress static route, shared Vue rows with accessible disclosure buttons, same detail/form/model/storage |
| Keyboard plan | Named card link, logical detail heading, focus confirmation after save | Button exposes expanded state; expanded content follows its row; return focus on collapse |
| Working choice | A is the existing team's provisional card direction; compare before choosing a launch layout | Keep B comparable; do not claim it is faster without observation |

Both use the same six fictional fixtures, copy, prices, filters, validation, inquiry record and history. Only presentation/navigation differ. No backend or external service is needed. Use system fonts and repository SVG sample illustrations.

## Clickable GitHub Pages plan

Keep the current documentation homepage and add planned routes under this site's existing base:

- `/campus-marketplace/demo-a.html`: cards and filters.
- `/campus-marketplace/demo-detail.html?item=calc-01&from=a`: detail and inquiry; use an allowlisted item ID, never private values in a URL.
- `/campus-marketplace/demo-b.html`: compact list and expandable details.
- `/campus-marketplace/demo-history.html`: shared local inquiry history.
- `/campus-marketplace/plan.html`: this plan, checks and later build links.

These demo routes are planned and not linked as working pages. Navigation will include A, B, history and the plan, plus a clear sample-data banner. Existing GitHub Actions will build and publish VitePress to GitHub Pages. Retain dead-link checking and verify generated routes and assets before publishing. Setup remains `npm install`, `npm run docs:dev`, `npm run docs:build`.

## Small feature boundary and fixtures

Build only buyer discovery, detail, local inquiry save and shared history in A/B. Defer seller accounts, listing uploads/editing, real messages, payments, bookings, email verification, ratings and delivery. Existing seller work remains useful research and fixture/detail design; deferral is not rejection.

Fixture plan: six clearly fictional listings with immutable IDs and supplied facts. Include calc-01: used calculator, $25, Available, visible casing scratch and supplied functional limitation, generic seller-proposed public pickup area, no time so **Time to be agreed** appears. Also include a calculator above $30, a sold calculator, a cheaper book, a lamp and an available $28 calculator with no area. No invented campus-approved place. Prices and condition are demo facts only; validation does not verify an item's actual condition.

## Five user stories and acceptance steps

1. **As a buyer, I can narrow available listings to a relevant item.** Open either route, choose Calculators and maximum price 30, then search calculator. Expect only available fixtures matching all controls, with result count and clear/reset. Try a nonsense query: expect zero results and recovery, not a fabricated match. Sold and over-budget fixtures stay excluded.

2. **As a buyer, I can understand what is offered before inquiring.** Open/expand calc-01. Expect matching ID/title, $25 demo price, condition/defect details, Available text and seller-proposed pickup labels. Missing time says Time to be agreed; missing area says Area not supplied. Neither is presented as a confirmed meeting, inspected place or safety guarantee.

3. **As a buyer, I can review an inquiry before saving.** Open the preview for calc-01 and check the item, $25 price, pickup proposal and unconfirmed status. The preview shows a fixed Demo Buyer label and has no text fields. Cancel and check that history is unchanged. Reopen the preview and confirm once. An invalid or sold item ID should show a clear error and create no record.

4. **As a buyer, I can save and find the same inquiry after reload.** Save once in A, note reference and $25, reload in the same browser and open History. Expect exact reference, item snapshot, price and Unconfirmed status; B sees the same history. Repeat B's task with a new reference. Disable duplicate submission until a deliberate new inquiry action. If storage is blocked, corrupt or full, show a useful error and no success claim.

5. **As a buyer, I can complete the task on a phone and keyboard and control my demo data.** At 390 × 844 and 320px widths, use controls without horizontal page scrolling; inspect expanded B details and long reference wrapping. Use Tab/Shift+Tab, Enter/Space, visible focus, labeled inputs and disclosure states; confirmation receives focus. Open each nav/detail/history link. Cancel clearing history: records remain. Confirm Clear demo inquiries: only this demo's storage key is removed; after reload history is empty. Run removal tests only in a disposable test browser.

## JavaScript data and privacy plan

Use one shared localStorage key, `campus-marketplace:demo-inquiries:v1`, versioned JSON containing at most 20 records. Each record stores a generated reference (Web Crypto UUID), fixture ID plus title/price-cents/condition/pickup snapshot, and fixed status unconfirmed-demo. Omit timestamp and layout: neither is needed to find the same inquiry after reload; A/B observations can be noted separately without adding fields to every saved record. Totals are not computed because this is a single-item inquiry, not checkout; the displayed demo price must match the saved price snapshot exactly.

Read and validate schema/types/lengths on load; render text as text, not raw HTML. Catch read/write/quota errors. Preserve unreadable data instead of silently overwriting it; offer an explicit scoped clear confirmation. Reject additional saves at the limit with guidance. Render the fixed Demo Buyer label in the UI without storing it. Explain that browser data is user-editable, browser-only and not a reliable transaction ledger.

Use only supplied fictional data. The preview collects no name, email, phone, address, exact schedule, payment or other personal information. No server submission, analytics, accounts or third-party form service in this slice. Same-origin scripts may read localStorage, so minimization is essential; local storage is not a confidentiality guarantee. Clear only this key with confirmation. Private browsing/device changes/site-data removal can hide or remove history.

## Brand and honest persuasion

Carry [the existing direction](./design.md) into both routes: paper #f3f0e9, ink #253b37, muted #52645d, lavender #dce0ed, sage #d9e2df; Georgia headings, system sans-serif controls, calm spacing and clear text status. Keep contrast/focus checks in light/dark modes. Preserve the independent-campus notice and avoid NJIT endorsement.

Provide condition and pickup guidance before any inquiry as a proposed **reciprocity** application. Review/preview helps informed choice; it alone is not evidence of commitment and consistency. Do not add a forced pledge just to claim a second principle. No ratings, urgency, savings claims, verified badges or safety promises without evidence. This clarification is an AI recommendation for the team's review, not Varnit's confirmed theory explanation.

## Fair assignments — proposed, not accepted

| Task | Owner | Different reviewer | Review evidence |
| --- | --- | --- | --- |
| A/B browse layout, tokens, six-fixture dataset and filtering implementation; focused filter tests | Varnit | Chase | Both route results match fixtures; no-results/reset and phone scan check |
| Shared detail/condition and inquiry preview states, item eligibility validation; error/recovery tests | Chase | Jovan | Invalid and sold item handling, cancel behavior, disclosed defects and matching detail values |
| Pickup/status labels, shared save/history implementation; persistence and privacy tests | Jovan | Varnit | Proposed versus agreed explanation, exact reload reference/price, failure/clear controls and privacy review |
| Integrate docs/Pages routes and build artifact checks | Varnit | Jovan | Production build, all expected routes/assets and nav links |
| Coordinate a real peer explain-back; record own plan decisions | Jovan | Chase | Actual peer words/paraphrase, confusion and revision/retry |
| Run integrated keyboard/phone journey in A/B | Chase | Varnit | Actual device/browser, actions, observed outcomes and unresolved defects |

Each member has design, coding and focused test work plus cross-review. Owners should confirm availability and adjust workload in #9 before code; no teammate consent or completed contribution is inferred from this table. Shared tests supplement cross-review.

## AI review one decision at a time

1. **Task boundary:** AI suggested P1's calculator inquiry; Jovan selected this buyer task. Benefit: discovery and pickup uncertainty connect to existing research. Limit: demand remains untested.
2. **Route/design choice:** next review A's cards/detail versus B's list/inline with identical fixtures. Team should revise the comparison and choose a working build direction in #9 before requesting code.
3. **Data/privacy:** review the exact fields and unconfirmed meaning; remove anything unnecessary before implementation.
4. **Acceptance and work split:** confirm five stories, scope and owner/reviewer table. Then request the bounded build. Record actual choices and reasons; do not present this AI draft as teammates' decisions.

No product code is requested or implemented by this planning update.

## Real peer explain-back — pending

Give a real classmate this plan and ask: “Who is the customer, what do they want to do, and what will they see when finished? What is saved, and what still has not happened?” Let them explain before correcting or coaching. Record reviewer name with consent, date, their actual paraphrase, confusing point, team decision/reason and linked revision. Ask the same reviewer to explain again after revision; keep #9 open until actual evidence exists. A roleplayed critique may generate ideas but must be labeled simulation and cannot fill this section.

## Measurement plan — not collected

Measure **unassisted task completion**: participant finds the specified $25 calculator, saves a demo inquiry and locates its exact reference and $25 after reload. Record completion yes/no plus the step of first hesitation in a manual, de-identified observation sheet and use a stopwatch for optional elapsed time. Counterbalance A/B order when there are multiple consenting participants. No tracker or production analytics is needed. Small classroom observations cannot establish general preference or demand. Report counts with denominator, not unsupported conversion claims.

## Plan verification and open work

Documentation review should check both flows have the same endpoint, each story has steps/result, storage and failure semantics are explicit, all tasks have different reviewers, and build versus research evidence is separated. The documentation build verifies links/rendering only; it does not run the planned product stories.

Pending: teammate review of the provisional cards-first choice and reduced storage fields, assignment acceptance, actual peer explain-back and any resulting revision/retry, then product code and real checks. [Shared research](./research.md), [team tracker](./team.md), and [verification record](./verification.md) remain authoritative for prior work.

**Observed documentation check, December 4:** VitePress 1.6.4 production build passed locally using the repository's existing dependency installation. This verifies generation/dead-link checks, not the planned product journeys. Team and peer approvals remain pending.

## Team contributions and review evidence

| Member | Contribution to date | Review 2 follow-through |
| --- | --- | --- |
| Varnit Monga ([@vvm3-IT](https://github.com/vvm3-IT)) | [Positioning and Brand Studio adaptation](./varnit.md), shared VitePress record and AI-assisted plan revision | Own browse/filter and brand integration planning. Review Jovan’s pickup/history proposal. |
| Chase Carty ([@chaseac-cpu](https://github.com/chaseac-cpu)) | [eBay and condition disclosure research](https://github.com/vvm3-IT/campus-marketplace/pull/8), plus [two planning suggestions](https://github.com/vvm3-IT/campus-marketplace/issues/9#issuecomment-7444525295) | [#11](https://github.com/vvm3-IT/campus-marketplace/issues/11) · Compare the layouts, confirm detail/preview checks and recheck the revisions below. |
| Jovan Fernandez ([@Jovandon9](https://github.com/Jovandon9)) | [OfferUp pickup research](./jovan.md), buyer task choice and [initial planning draft](https://github.com/vvm3-IT/campus-marketplace/issues/9#issuecomment-7421192672) | [#10](https://github.com/vvm3-IT/campus-marketplace/issues/10) · Review pickup/history privacy and record a real classmate’s explain-back. |

### Decisions from Chase’s document review

1. **Accept the task clarification.** Both flows ask for the $25 calculator. Set the second available calculator at $28 so it stays a realistic distractor under the same $30 filter. The completion check now names the same $25 item as the task prompt.
2. **Accept the privacy change.** Use a fixed Demo Buyer label and omit free text. The saved item snapshot, pickup proposal, reference and unconfirmed status meet the task goal. Check preview/cancel and item eligibility in place of text validation.

Chase, please recheck the task, stories and privacy section and post the outcome in [#11](https://github.com/vvm3-IT/campus-marketplace/issues/11). The document review informed these changes. The real peer explain-back and any follow-up revision/retry will be recorded under [#10](https://github.com/vvm3-IT/campus-marketplace/issues/10). If the team is waiting on a reviewer, log the request in [#9](https://github.com/vvm3-IT/campus-marketplace/issues/9) and contact Professor Williams as directed.

[Shared repository](https://github.com/vvm3-IT/campus-marketplace) · [Published project record](./index.md)


## Jovan — pickup, privacy and history review (#10) {#jovan-pickup-privacy-and-history-review-10}

December 7, 2026 · Prepared with Codex at Jovan's request to address [#10](https://github.com/vvm3-IT/campus-marketplace/issues/10). This records an AI-assisted plan contribution, not an independent learner explanation, completed product work or peer acceptance.

**Assignment:** retain Jovan's pickup/status and shared history slice, with Varnit as different reviewer. Review Chase's detail/preview eligibility and cancel behavior as Jovan's cross-check. Chase's own confirmation and issue #11 contribution remain his to supply.

**Pickup language:** show item availability separately from inquiry state. Use **Available — sample listing**, **Seller-proposed general area**, **Time to be agreed** when no window is supplied, and **Unconfirmed — demo inquiry only**. If an area is absent, say **Area not supplied**. Saving never changes either item availability or pickup to confirmed, never notifies a seller, and never creates a reservation. Do not invent a campus-approved place or precise personal schedule. Present these same labels on detail, preview, confirmation and history.

**Necessary fields:** keep reference, item ID, title/price-cents/condition/general-area/optional proposed-window snapshot, and fixed unconfirmed status. No customer identifier, free-text note, timestamp or layout is necessary for retrieval; Demo Buyer is display-only. Require reference uniqueness; validate IDs against the fixture set at save time and store only known fields. Validate loaded records without requiring that their snapshots equal future fixture edits: history shows what was saved. Missing pickup fields stay null/absent and use the explicit labels above. Never treat a snapshot or localStorage as verified inventory or a real ledger.

**Reload acceptance:** save calc-01 once; record the exact reference and 2500 cents; reload and open History from A and B. The reference, $25, condition, proposal and unconfirmed state must match. Revisit through History rather than relying on the URL or an unsaved preview. A new successful explicit save gets a different reference. Repeated confirmation clicks while a save is pending must not duplicate it.

**Clear acceptance:** offer Clear demo inquiries with a separate confirmation. Cancel leaves records intact, including after reload. Confirm removes only campus-marketplace:demo-inquiries:v1; unrelated keys remain untouched. History becomes empty, any stale confirmation disappears, and focus returns to a useful control. Perform this check in a disposable test browser. Corrupt schema, blocked storage, quota errors or 20-record limit produce guidance and no false success; never overwrite unreadable history automatically.

**Chase preview/validation review:** accept the current fixed Demo Buyer/no-text design because buyer identity and notes are unnecessary for this demo. Validate selected fixture ID and available status before save; sold or invalid IDs create no record and show a clear error. Cancel preview creates none. Both routes must show the same supplied condition/defect information and $25 value. If storage fails, retain review context for retry and do not show a saved reference. This replaces the older alias/whitespace/length checks; those checks no longer apply when there is no text entry. Source validation does not establish real condition or trustworthiness.

**Planned keyboard/phone cross-check:** in A follow the named detail link; in B expand/collapse the correct row with Enter/Space and inspect expanded state/focus return. Tab through preview, cancel, save and History; check clear confirmation/cancel and error focus. At 320px and 390 × 844, inspect condition/pickup labels, long reference wrapping and all controls without horizontal page overflow. No product checks have run because the product is not implemented.

**Review decisions:** accept Chase's specific-$25 prompt and no-free-text suggestions already adopted by Varnit; remove unnecessary timestamp/layout fields; preserve proposed-versus-confirmed language; defer real contact, reservation, identity verification and syncing. Reason: the small task is retrieval of a fictional, unconfirmed inquiry, not an exchange of personal information or a transaction.

**Outstanding evidence:** a real classmate must explain the customer, task, visible finish and meaning of saving without coaching. Record only consented actual observations in #10; then decide how to handle confusion, link any revision, and ask the same person to retry. Varnit must review this contribution before closure. No explanation, consent, retry or approval is supplied on anyone's behalf.

**Documentation verification, December 7:** the current VitePress production build passed locally with the revised plan and tracker. This verifies documentation generation; product tests and human review remain unrun/pending.

## Chase — paper walkthrough and detail/preview checks (#11, #9)

December 7, 2026 · Codex-assisted planning contribution on Chase’s behalf. This section records a paper review and proposed acceptance criteria, not a personal demonstration, observed product result, teammate approval, or classmate explain-back. See the separate Review 3 record for implementation evidence.

**Same task for both routes.** Maya, the fictional commuter buyer, needs to find the available $25 Study calculator within a $30 budget, understand its condition and proposed pickup, save an unconfirmed demo inquiry, and find the same reference and price after reloading.

- **A (cards → detail):** Apply the calculator category, $30 maximum, and calculator query. Open the named $25 card. The card helps identify the item; the separate detail page gives the scratch, functional limitation, and seller’s pickup proposal room to sit together before the review button. Then preview, save, reload, and open history.
- **B (list → inline):** Apply the same filters, then expand the $25 row to read the same condition and pickup facts. Preview, save, and retrieve the same type of record. The shorter path preserves the result-list context, but the expanded row pushes other items down and can be harder to scan on a narrow screen.
- **Paper recommendation:** Use A as the provisional choice for finding condition and pickup. A predictable detail destination makes the disclosures easier to read together; the tradeoff is an extra page transition and a return trip to compare items. B may be faster, but that is a question for the trial, not an observed result.

**Cross-review of Varnit’s discovery plan.** Keep the same fictional data and combine category, maximum price, and query with AND logic on both pages. The planned result for Calculators + $30 + calculator is only `calc-01` ($25) and `calc-02` ($28), with a count of two. Keep the above-budget and sold fixtures out; name the exact $25 item in the task so the $28 distractor is fair. Check no-match copy and a keyboard-usable Reset that restores defaults and returns focus to Search. Treat a negative/invalid budget as a field error, not as zero matches; correcting it should recompute results without clearing the other filters.

**Assignment and expected states.** Confirm the proposed Chase slice as shared detail, condition/defect, preview, and item-eligibility/error checks, with Jovan as reviewer. Keep Varnit on discovery and Jovan on pickup/status and save/history. Keep Demo Buyer fixed and display-only; there is no name or note entry to validate.

| Situation | Planned result in A and B |
| --- | --- |
| No selection, unknown ID, or sold fixture | Do not allow saving. Explain the item is missing or unavailable and provide a way back to eligible results. Preserve inquiry history and show no success/reference. |
| Missing seller pickup area or time | Show an explicit missing-value label; do not invent a place, time, or agreement. Missing optional pickup context does not block an otherwise eligible inquiry. |
| Correct the invalid selection | Choose the available $25 item and reopen preview. The eligibility error clears, the new item and supplied disclosures appear, and cancellation still writes nothing. |
| Confirm the valid preview once | Show one unique reference and matching item snapshot, $25 demo price and unconfirmed status. On same-browser reload, find that exact record in history. Rapid repeat activation must not duplicate it. No message, reservation, agreed meeting, or payment. |
| Storage is blocked, unreadable, or full | Keep the preview or give a clear recovery path. Do not show success, invent a reference, or overwrite unreadable history. |

**Planned keyboard and phone checks.** In A, use visible focus and a clearly named card link; check that the detail heading and facts appear in useful order. In B, activate the named disclosure with Enter/Space, check whether expanded/collapsed state is announced, and check focus stays predictable when it closes. In both, traverse filters, reset, preview, Cancel/Save and History with Tab/Shift+Tab; Escape/Cancel returns to the opener, success moves focus to confirmation, and errors are perceivable. At 320px and 390 × 844, check label/readability, tap separation, expanded B rows, dialog buttons, reference wrapping and no horizontal overflow. Record browser, viewport or physical device, steps, and observed results under Review 3. These are planned checks in this paper record.

**Review gate.** Jovan should recheck the scope split, the invalid → corrected → saved path, and whether both routes describe the same disclosures and unconfirmed outcome. Record actual feedback and any linked change/retry in #11 before closing; a documentation build or assistant checks do not fulfill the real-peer requirement.
