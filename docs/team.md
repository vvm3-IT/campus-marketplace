# Team & contribution record

| Member | GitHub | Design ownership | Development ownership | QA ownership |
| --- | --- | --- | --- | --- |
| Varnit Monga | [@vvm3-IT](https://github.com/vvm3-IT) | Adapt Brand Studio tokens and documentation shell | Browse, search, and category/price filters | Build the docs; verify browse/filter results and no-results state |
| Chase Carty | [@chaseac-cpu](https://github.com/chaseac-cpu) | Listing card, detail, and form states | Listing create/edit form and item details | Check required condition, validation, retained values, and detail consistency |
| Jovan Fernandez | [@Jovandon9](https://github.com/Jovandon9) | Pickup guidance and available/sold states | Pickup information and available/sold status | Check status visibility, pickup privacy, keyboard access, and phone-width layout |

Each member owns one design/build slice and its focused checks. Cross-checking another member's work is also planned: Varnit checks Jovan's pickup/status slice, Chase checks Varnit's browsing/filtering, and Jovan checks Chase's listing validation. These cross-checks preserve the existing division of work. These are planned responsibilities, not claims that a marketplace has been implemented or tested.

## Varnit
[Prepared contribution and rationale](./varnit.md) · [Assignment #3](https://github.com/vvm3-IT/campus-marketplace/issues/3)

Complete: AI-assisted research synthesis, decisions, brand adaptation, and VitePress implementation were prepared at Varnit's request. Research task #3 is closed. This does not establish independent learner understanding or completed product testing.

## Chase
[Assignment #1](https://github.com/vvm3-IT/campus-marketplace/issues/1): inspect eBay's source, revise P2, record a decision and commit from your account. AI-assisted draft prepared; Chase's confirmation remains outstanding.

Prepared November 18, 2026: added an eBay source summary, a revised seller-persona hypothesis, and a reasoned D4 recommendation in [research](./research.md), [personas](./personas.md), and [decisions](./decisions.md). AI assisted with the draft; Chase must review, confirm or revise the recommendation, and be able to explain it before this is counted as independently understood work.

Chase's contribution is linked through [merged PR #8](https://github.com/vvm3-IT/campus-marketplace/pull/8) and [his own commit](https://github.com/vvm3-IT/campus-marketplace/commit/a4da520cb76666b9d4ee85e7e378440040e0196a). His confirmation remains pending; no confirmation is supplied on his behalf.

## Jovan
[Jovan Fernandez's AI-assisted research contribution](./jovan.md) · [Assignment #2](https://github.com/vvm3-IT/campus-marketplace/issues/2).

November 18, 2026: inspected OfferUp's original source, documented a finding and D3 revision, refined hypothetical P1, and separated planned product/QA checks from source observations. Full name and account confirmed: Jovan Fernandez / Jovandon9. Research edits are recorded; pickup/status implementation, QA of Chase's listing validation and teammate review remain future work.

[Original contribution commit](https://github.com/vvm3-IT/campus-marketplace/commit/7c4d24ed60a38119360456564078a29a9b5ff6ce) · [Source/decision discussion](https://github.com/vvm3-IT/campus-marketplace/issues/2) · [Successful build and deployment](https://github.com/vvm3-IT/campus-marketplace/actions/runs/44244971334).

## Cross-review and participation
Use this rotating review so every member reviews one other member's work:

| Reviewer | Reviews | Review issue and status |
| --- | --- | --- |
| Varnit | Chase's listing research and seller persona | [#4](https://github.com/vvm3-IT/campus-marketplace/issues/4) · Pending |
| Chase | Jovan's pickup research and buyer persona | [#5](https://github.com/vvm3-IT/campus-marketplace/issues/5) · Pending |
| Jovan | Varnit's Brand Studio and positioning rationale | [#6](https://github.com/vvm3-IT/campus-marketplace/issues/6) · Pending |

For each review, the reviewer should post a specific observation and evidence in a GitHub issue. The author should respond, revise the work or explain the decision, and request a recheck. The reviewer then checks the result and records whether the concern was resolved. Link the issue, revision, response, and recheck here; assignment issues #1-#3 track tasks and do not by themselves count as peer-review evidence.

| Member | Issue feedback exchanged | Response and revision/rationale | Recheck | Status |
| --- | --- | --- | --- | --- |
| Varnit | Not recorded | Not recorded | Not recorded | Pending |
| Chase | Review request for his contribution posted in #4; no substantive reviewer observation yet | Not recorded | Not recorded | Peer review pending |
| Jovan | No substantive review recorded in #6; research task #2 is separately documented above | Not recorded | Not recorded | Peer review pending |

Accept the collaborator invitation if still pending. Edit the relevant page under `docs/`, commit using your account with the task issue number, and link the change and reasoning in your assignment issue. GitHub Actions builds the documentation on pushes to main. Record class progress and participation only after it occurs. Attendance and submission remain the team's responsibility under course and university policies.

Research task completion, contribution confirmation, peer review, and product QA are distinct. Jovan's research contribution is documented; task #2 remains open. Chase's draft and commit are linked; his confirmation remains pending. The presence of issues #4–#6 does not establish a completed exchange.

Product QA must record actual checks once a product exists. The checks above are planned, not completed results.


## Review 2 planning draft — December 4, 2026

Jovan selected the proposed buyer task: find a qualifying calculator and save an explicitly unconfirmed browser-only demo inquiry. The [plan](./plan.md) compares two flows, limits the feature set, specifies five stories and assigns each design/coding/test task an owner and a different reviewer. These proposed assignments refine the later-build scope above; teammate acceptance and real-peer explain-back remain pending in [#9](https://github.com/vvm3-IT/campus-marketplace/issues/9). No product implementation or tests are claimed.
