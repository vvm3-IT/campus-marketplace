# Review 4 — Improve

**December 7, 2026**

<a href="/campus-marketplace/demo-a.html" target="_self">Open Version A — cards and detail</a> · <a href="/campus-marketplace/demo-b.html" target="_self">Open Version B — list and inline detail</a> · <a href="/campus-marketplace/demo-history.html" target="_self">Inquiry History</a>

[Build A/B and baseline checks](./build.md) · [Shared repository](https://github.com/vvm3-IT/campus-marketplace)

## Launch decision

**We would launch Version A for the next student trial.** Its dedicated listing page keeps price, condition and proposed pickup together before the inquiry preview. Version B lets shoppers scan more listings at once, and expanding a listing takes up more space in the results. This choice uses the existing design comparison and baseline checks. The classmate trial may change the decision.

## Classmate task

Give one classmate outside the team this prompt and observe without coaching:

> You have $30. Find the available $25 Study calculator, check its condition and proposed pickup, and save a demo inquiry. Reload the page and find your saved inquiry, including its reference and price.

Record the browser and device, whether the classmate completed the task, and the step and wording that caused any hesitation. All listings and inquiries are fictional. Inquiries are unconfirmed and stored in the same browser.

| Evidence | Status |
| --- | --- |
| Reviewer request | Chase was assigned to arrange the trial on December 7 in [#18](https://github.com/vvm3-IT/campus-marketplace/issues/18). Direct invitation to a classmate is pending. |
| Classmate’s issue and observation | Pending first trial. |
| Decision and meaningful change | Pending feedback. Explain the decision in the reviewer’s issue and reference that issue in the fix commit or PR. |
| Same classmate’s retry | Pending deployment of the fix. Ask the reviewer to post what happened on retry before closing their issue. |

## Chase’s Version A simulation and history cross-check

[Observed results in #18](https://github.com/vvm3-IT/campus-marketplace/issues/18#issuecomment-7502305341) · December 7, 2026 ET · assistant-run live check, desktop Chrome at 1348 × 936. This entry does not count as a classmate trial or retry.

The $30 calculator filter kept the $25 Study and $28 Compact listings. The Study detail and preview disclosed a casing scratch, broken solar assist, and a proposed campus area without an agreed time or location. The new record in Inquiry History kept the exact reference, $25 listing price, condition, pickup context, and unconfirmed status after a reload. The fictional name, $23 offer, pickup preference, and note appeared on the immediate confirmation only and were not shown in the history entry.

A real reviewer still needs to try the task without coaching. The simulation suggests checking whether a reviewer interprets the optional fields as a real message or the missing time as an arrangement. No peer findings, changes based on peer feedback, or retries have been logged. The team was asked on #18 to identify an outside-team reviewer or coordinate with Professor Williams.

## Team contributions and cross-checks

| Member | Documented contribution | Review 4 cross-check |
| --- | --- | --- |
| Varnit Monga · [@vvm3-IT](https://github.com/vvm3-IT) | [Research, positioning and Brand Studio adaptation](./varnit.md). Prepared the Improve checkpoint with Codex. | Check Chase’s listing detail and preview, including matching price and condition. Record actual result and browser here. Pending. |
| Chase Carty · [@chaseac-cpu](https://github.com/chaseac-cpu) | [Seller research and persona contribution](https://github.com/vvm3-IT/campus-marketplace/pull/8). [Assistant-assisted detail/preview follow-up (PR #15)](https://github.com/vvm3-IT/campus-marketplace/pull/15), separate from the initial integration and from this live build. | [Pickup/history cross-check on #18](https://github.com/vvm3-IT/campus-marketplace/issues/18#issuecomment-7502305341): reference and $25 listing price matched after reload in the simulation. Human review remains pending. |
| Jovan Fernandez · [@Jovandon9](https://github.com/Jovandon9) | [Pickup research and design decision](./jovan.md). The [Build record](./build.md) documents the AI-assisted prototype integration. | Verify Varnit’s browse/filter flow with calculator, Calculators and a $30 limit. Pending in [#17](https://github.com/vvm3-IT/campus-marketplace/issues/17). |

## Setup and AI help

Use Node 22 or newer. Run `npm install`, then `npm run docs:dev` and use the printed URL. Run `npm run docs:build` and `npm test` before publishing. The [Build record](./build.md#setup-and-publication) includes the Chromium setup and browser test command.

Codex helped integrate the original demo and tests and prepared this documentation and the Review 4 teammate issues. The [baseline checks](./build.md#checks-and-actual-results) cover the two demo flows. Review 4 still needs the real observation, a linked change, the same reviewer’s retry and each member’s cross-check. If the team is waiting on the classmate, record the invitation and contact Professor Williams.
