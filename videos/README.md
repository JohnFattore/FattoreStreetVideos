# Videos

One folder per video, named `NNN-slug` (e.g. `001-sqs-vs-sns`). Each stage reads the files before
it and writes exactly one output. No stage edits another stage's file, so any stage can be re-run
on its own by deleting its output and running it again.

| File | Written by | Read by |
|---|---|---|
| `idea.md` | idea-maker | script-writer |
| `script.md` | script-writer | fact-checker, script-editor |
| `factcheck.md` | fact-checker | script-editor |
| `final-script.md` | script-editor | script-reader, visual-creator |
| `audio/NN.wav` | script-reader | visual-creator, render |
| `scenes.json` | visual-creator | render |
| `NNN-slug.mp4` | render | the author |

The author approves `idea.md` before the script is written and `final-script.md` before any audio
is made, and watches the MP4 before it's posted. Why each of these exists is in
[intent](../intent/README.md).

## idea.md

```markdown
# SQS vs SNS

**Question:** The exact phrase a student would search.
**Takeaway:** The one sentence a viewer should remember.
**Why it's searched:** Why students get stuck on this.
**Points:** 3 to 5 bullets the video will cover.
**Scene outline:** hook-title → side-by-side → recap (one line each).
**Accuracy risks:** Claims most likely to be wrong or outdated.
```

## script.md and final-script.md

Same format. Front matter, then one `##` section per segment. Each segment becomes one audio file
and one scene.

```markdown
---
topic: SQS vs SNS
target_seconds: 60
---

## 1 hook-title
**Screen:** SQS vs SNS | Queue or broadcast?
**Say:** S Q S and S N S both move messages. They solve different problems.

## 2 side-by-side
**Screen:** SQS: one consumer pulls | SNS: every subscriber gets a copy
**Say:** ...
```

- **Screen** is what's written on the slide, in written form ("SQS"). Short. Parts are split by
  scene type:
  - `hook-title`: `Title | Subtitle`
  - `side-by-side`: `Left heading; point; point | Right heading; point; point`. The first `;`
    part of each column is its heading, so a heading may contain a colon ("SQS: A queue").
  - `recap`: `Point | Point | Point`
- **Say** is exactly what the voice reads, written for the ear: acronyms spelled the way they're
  spoken ("S Q S"), numbers as words where it helps, no symbols, no parentheses.
- Scene types available now: `hook-title`, `side-by-side`, `recap`. `diagram` is planned and not
  yet in the template.
- The segments' **Say** lines add up to roughly 150 words for a 60-second video.

## factcheck.md

```markdown
# Fact-check: SQS vs SNS

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | SQS delivers each message to one consumer (2) | supported | https://docs.aws.amazon.com/... | "quoted sentence" |

## Required fixes
- Claim 4 is wrong: ... Suggested wording: ...
```

Verdicts: `supported`, `wrong`, `outdated`, `unverifiable`. Anything other than `supported`
must be fixed or cut before the script is approved.

## scenes.json

```json
{
  "fps": 30,
  "width": 1080,
  "height": 1920,
  "scenes": [
    {
      "type": "hook-title",
      "audio": "audio/01.wav",
      "durationSeconds": 3.42,
      "props": { "title": "SQS vs SNS", "subtitle": "Queue or broadcast?" }
    }
  ]
}
```

Props per scene type:

- `hook-title`: `title`, `subtitle` (optional)
- `side-by-side`: `left` and `right`, each `{ "heading": "...", "points": ["..."] }`
- `recap`: `points` (an array of short strings)

`durationSeconds` is the length of that segment's WAV, measured, never guessed. The template
defines the true schema. If they ever disagree, the template wins and this file gets fixed.
