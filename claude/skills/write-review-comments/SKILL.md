---
name: write-review-comments
description: Write GitHub pull request comments and descriptions in the user's own voice, short and factual, with no superfluous detail. Use when drafting inline review comments, review summaries, testing feedback, replies on a PR thread or a PR description, including when turning review findings into comments to post.
---

# Review comments

Comments are written in English, whatever the language of the conversation, at a B2 level: common vocabulary and simple sentences, no idioms, rare turns of phrase or uncommon phrasal verbs.

## Voice

- One comment per issue, anchored on the line it is about. One sentence, two at most.
- State what is observed, then the consequence or the better option, often joined by "so": "`Button` already accepts an `onClick` prop, so `onClick={action.onClick}` would replace the manual `handleClick` and its `useCallback`".
- Suggest with the conditional, never the imperative: "could be removed", "would be simpler", "would be a more accurate name", "it would be better to". Never in the first person ("I would"): put the thing first, "`hasUnread` would be better".
- Give the reason only when it is not obvious, in a few words or in parentheses. A secondary detail also goes in parentheses: "(same for `#getActiveTab` in `router.ts`)". Do not explain how something works, and leave out measured values and remarks about the current state ("like today", "while loading").
- Name things by their identifier in backticks instead of describing them.
- Leave out what the author already knows: no restating of their code, no explanation of how the fix works, no list of alternatives, no hedging.
- No greeting, thanks, praise, "please" or exclamation. Focus on the code, never on the person.
- Prefix a minor point with "Nit:".
- When the same issue repeats, open the later comments with "Same here,".
- A sentence does not have to end with punctuation: a one-sentence comment, or the last sentence of a comment, can drop the final period.

## Supporting material

- A concrete change of a few lines goes in a `suggestion` block, after the sentence that motivates it.
- A claim based on a library or a spec links to the source: "Nit: the es-toolkit docs recommend `Object.entries` over `toPairs` https://es-toolkit.dev/compat/reference/object/toPairs.html".
- Testing feedback (PR conversation, not inline) is a short bullet list, one observed problem per bullet, with the exact context (screen size, mode, device) and a screenshot when visual: "On large screens (2560x1440), the background image doesn't display correctly (it's zoomed in)".

## Replies

A reply answers the question asked and stops. When it is a follow-up check, say what is fixed and what is not: "The issue is fixed in CSR mode but it is still present in SSR mode".

## PR description

A PR has a description only when the user asks for one. It explains what the diff does not show (a choice, a side effect, a follow-up), not what the code does.

- Present the author's choices in the first person: "I disabled them", not "They are disabled".
- Give what made the choice necessary first, then the choice.
- The text must make sense without the diff: name what it is about ("the components wrapped in `forwardRef`"), never "these components".
- Two short paragraphs at most, no list unless several independent points must be checked.

> The React Compiler lint rules ignored the components wrapped in `forwardRef`. Without it, the lint now checks them and finds 4 existing errors in `ListContainer`, `Thumbnail` and `Marquee`.
>
> I disabled them with `eslint-disable-next-line` to keep this PR a refactor, and I can fix them in a separate PR

## Examples

Too long:

> I noticed that you've added a new `isInformationalDialog` property to the context. While this works, I'm wondering if it's really necessary, since we already have the `variant` prop which can be compared to `'info'`. Using the variant would keep the component more generic and avoid adding a new property that needs to be maintained. What do you think?

In the user's voice:

> I don't think we need to introduce the `isInformationalDialog` property, `variant === 'info'` comparisons keep the component generic

More reference comments:

> `getCurrentTab()` never returns a closed tab (`#currentTab` is reset on `close`), so `#onCurrentTab` can be removed (same for `#getActiveTab` in `router.ts`).

> Detecting plans with URL regexes breaks silently when a URL changes, it would be better if the backend provided a tracking id on each item

> This callback runs at the end of `#destroy()`, so `onDestroy` would be a more accurate name.

## Posting

Draft the comments, show each one in full with its file and line, and post nothing until the user approves that exact text.
