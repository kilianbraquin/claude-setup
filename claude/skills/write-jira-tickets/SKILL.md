---
name: write-jira-tickets
description: Write Jira tickets (bugs, tasks and build tasks split from an epic) in the user's own voice, concise and factual, with no superfluous detail. Use when drafting or creating a Jira ticket, rewriting a ticket title or description, or turning a bug report, Slack thread or review finding into a ticket.
---

# Jira tickets

Tickets are written in English, whatever the language of the conversation, at a B2 level: common vocabulary and simple sentences, no idioms, rare turns of phrase or uncommon phrasal verbs.

## Title

- No bracketed prefix such as `[Mobile]` or `[Web]`.
- Inside an epic whose tickets use a breadcrumb, follow it, in Title Case: `Shop > Checkout > Tracking > Analytics Migration`.
- A bug title states the observed symptom as a present tense sentence: "Pages with an invalid locale in the URL return a 200 status code".
- A task title starts with an imperative verb: "Remove the legacy session token migration".
- Sentence case outside breadcrumbs, no final period.

## Voice

- Open with the current situation, then its consequence, joined by "so", "which" or "and": "Every page is cached for one hour, so the homepage keeps serving outdated content for up to an hour after a change". Exception: a build task (see Structure) opens with what should exist, with no current situation.
- State the expected outcome with "should" or "must": "Preview deploys should no longer purge the CDN cache."
- Describe behavior, not implementation: no plan, no list of files, no code. The exception is a ticket that is technical by nature (dependency upgrade, refactor), where naming the pieces is the content.
- Prefer a concrete example (URL, value, identifier) that a reader can check on the product without context. Never quote internal values (log output, counts, state) that only make sense to whoever debugged the issue. Identifiers, parameters and values go in backticks.
- Write an example as a concrete case, not an abstract list: "with `10:00 to 12:00` selected, the first column shows the title `At 10:00`" rather than "(e.g. `At 10:00` and `10:00 to 12:00`, then `Next`)". In a table, a row label is short and names the case ("Time slot selected"), never a generic phrase like "Any page with a time slot".
- Describe what the user sees, in plain words ("invisible", "an empty area"), not the CSS or code that causes it. Never state a visual impact that was inferred from the code and not seen on screen: ask for it.
- Mention the user impact or a side effect only when it is not obvious, in one sentence: "Production is not affected."
- Leave out user stories ("As a user..."), history, root-cause speculation, alternatives, hedging, greetings, "please" and exclamations.
- Never invent a missing fact (reproduction step, expected value, environment): ask for it.
- A simple task is one to three short paragraphs with no section.

## Structure

For a task or a build task, a mock-up or spec the work builds on is the first line of the description (`Mock-up: <link>`), before the first sentence. Another ticket is linked with Jira's link tools, not named in the description.

Sections use bold labels (`**Acceptance criteria**`), not Markdown headings.

### Task

1. The situation and why it matters, in one paragraph.
2. The expected outcome: one sentence, or an `**Acceptance criteria**` (or `**Expected outcome**`) list when several outcomes must be checked. Each bullet is a verifiable result in the present tense.

### Build task

A task that builds a new part of a feature, usually one section of a page split from an epic, when nothing exists yet and the product tickets of the epic hold the values and the tests.

1. One sentence with what should exist, with "should" ("The catalog pages should show a navigation with links to the other catalog pages, as in the mock-up."). Add a second sentence only to map the ticket to a product ticket or a mock-up it differs from.
2. `**To implement**`: noun phrases, one per deliverable ("A redirect from `/a` to `/b`.", "The dates computed on the server in Paris time."). Each one describes behavior, never a file, a function or a component. When values differ per page or per case, a table points to the product ticket that holds them instead of copying them.
3. Optionally `**Out of scope**`, only when a reader could wrongly expect something here that is handled in another ticket: noun phrases, each with where it is handled ("The `Filtres` button, which belongs to the filters ticket."). A difference from a product ticket or a mock-up goes here as the excluded element, not as a note. Skip the section when nothing needs excluding.

No acceptance criteria and no notes section: the product tickets carry the tests, and the build ticket is done when it is merged.

### Bug

1. One paragraph: when what happens, and the consequence if not obvious. Add a `**Context**` section only when a term needs defining.
2. `**Steps to reproduce**`: numbered, imperative, no final period, with the exact setup (account state, location, language, URL).
3. `**Expected result**`: one sentence in the present tense.
4. `**Actual result**`: one sentence in the present tense.
5. A screenshot or Figma link when the bug is visual.

A bug that one paragraph fully describes skips the sections: "When the miniplayer is focused and the user presses the "F" key, the site enters fullscreen mode, the video is audible but not visible, and the page becomes unresponsive."

## Examples

Too long:

> Currently, as part of our deployment pipeline, we purge the CDN cache every time we deploy, which is needed for production. However, this also happens for preview deploys. After some investigation it turns out that previews are not cached at all, which means the purge doesn't do anything useful and just adds time to the pipeline. We should add a condition on the environment in `deploy.yml` so that the purge step is skipped for previews.

In the user's voice:

> Every deploy purges the CDN cache, including preview deploys.
>
> Previews are not cached, so the purge is useless for them.
>
> Preview deploys should no longer purge the CDN cache.

Internal values and an inferred impact:

> When the user clicks `Load more` on `/products`, the loaded products are displayed once while the loading state is still active, so skeleton cards for the following page are added after them (e.g. 104 products and 39 skeletons). The skeleton cards have no background today, so the issue is not visible on screen.

In the user's voice:

> When the user clicks `Load more` on `/products`, the loaded products are displayed once while the loading state is still active, so skeleton cards for the next page are briefly added below them. The skeleton cards are invisible, so they appear on screen as an empty area below the loaded products.

Task with acceptance criteria (`Shop > API > European APIs`):

> The European store relies on the same APIs as the US store, so European pages do not get the data intended for their market.
>
> **Expected outcome**
>
> * The European store uses the European APIs in every environment (dev, QA and production).
> * The US store is unchanged.

Build task (`Shop > Catalog > Redirects`):

> The old catalog URLs should keep redirecting once the pages are served by the new application.
>
> **To implement**
>
> * A redirect from `/catalog/today` to `/catalog`.
> * A redirect from `/catalog/future` to `/catalog/tomorrow`.
> * A redirect from a catalog URL with a trailing slash to the URL without it.
> * Each redirect answers `301` in a single hop, and its target answers `200`.
>
> **Out of scope**
>
> * The US store redirects, which are unchanged.

Bug (`Seeking forward in the last 15 seconds of a video started from a Mix shows an endless loader`):

> **Context**
>
> A Mix is a playlist generated from the videos the user has already watched.
>
> **Steps to reproduce**
>
> 1. Open a Mix and click on a video
> 2. Let the video play until fewer than 15 seconds remain
> 3. Seek forward with the right arrow key
>
> **Expected result**
>
> The seek reaches the end of the video and playback ends as it would naturally.
>
> **Actual result**
>
> The seek is not applied and a loader is displayed until the video ends naturally.

## Creating

Draft the project, type, title and description, show them in full, and create nothing until the user approves that exact text. Leave assignee, priority, labels and sprint unset unless the user gives them.
