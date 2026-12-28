# Node template

Copy this for a new node and remove the HTML comments.

```markdown
# Production

## Why

<!-- Why this node exists, in terms of its parent's why: the failure it prevents. -->
<!-- 1–3 short paragraphs. Who depends on it, and what goes wrong without it. -->
<!-- A branch README also lists its children, each with a link and a one-line role. -->

## Requirements

### Every visual appears when the narration mentions it
A diagram that's fully drawn before the voice reaches it gets read ahead of the explanation, and the
viewer stops listening. Each element enters on the word that introduces it.

### A video is rebuilt from its folder alone
Applies *Code over hand editing* from [principles](../principles.md). If a fix needs a manual step
in an editor, the next render loses it.

## Non-goals

- **Something it deliberately does not do.** Why not, so nobody adds it back.

## Open questions

- **Short label.** The question, with the options you can see. Which way is the code leaning today?
```

## Notes

- The heading is the requirement. The paragraph under it is the why.
- To point at a requirement elsewhere, use its name in italics and link to its file.
- `(inferred)` goes at the end of the sentence it qualifies.
