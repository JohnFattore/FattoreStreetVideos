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
| `audio/NN.wav`, `audio/NN.words.json` | script-reader | visual-creator, render |
| `scenes.json` | visual-creator | render |
| `NNN-slug.mp4`, `thumbnail.png` | render | the author |
| `post.md` | post-writer | the author |

The author settles the idea in conversation, then says "make the video". Every stage runs from there
without stopping, and the MP4 opens at the end. The [make-video](../.claude/skills/make-video/SKILL.md)
skill runs it. The author watches the MP4 and reads `post.md` before it's posted. Why each of these exists is in
[intent](../intent/README.md).

The videos made so far, and ideas for new ones, are listed in [IDEAS.md](IDEAS.md).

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
target_seconds: 75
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
  - `diagram`: `Title | what happens, in plain words`. The visual-creator turns it into nodes and
    messages.
  - `recap`: `Title | Situation → Answer | Situation → Answer`
- **Say** is exactly what the voice reads, written for the ear: acronyms spelled the way they're
  spoken ("S Q S"), numbers as words where it helps, no symbols, no parentheses.
- `[pause 0.4]` in a **Say** line adds that many seconds of silence. Without one, the voice takes its
  own natural break between sentences. It isn't spoken or captioned. Put it between sentences, or at the start
  of the line. Use it to set off a change of subject, such as the recap: "[pause 0.4] So, which one? ..."
  Don't put one between the recap's sentences: stopping after each one sounds choppy.
- `[take 6]` at the start of a line, or right after a pause, picks a different reading of that line.
  Use it when the words are right but the inflection is odd. See [voice/README.md](../voice/README.md).
- Scene types: `hook-title`, `diagram`, `side-by-side`, `recap`.
- The segments' **Say** lines add up to roughly 195 words for a 60-second video, and 305 for 95.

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
must be fixed or cut in `final-script.md`.

## post.md

What to paste when posting. The same text goes to every platform. Everything below the `# Post:` line
is one block: the title, the description, then the hashtags, separated by blank lines, with no
headings between them. Where a platform has its own title box, the first line goes there.

```markdown
# Post: SQS vs SNS

SQS vs SNS: which one should you use?

Two or three plain sentences that answer the question.

#aws #sqs #sns
```

- **Title:** 100 characters at most, with the searched phrase first.
- **Description:** plain text, because the apps don't render Markdown. No line saying who
  the video is for. Every claim is one `final-script.md` makes.
- **Hashtags:** three to five, on the last line.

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

- `hook-title`: `title`, `subtitle` (optional), `diagram` (optional), `cues` (optional: one, for the
  subtitle)
- `diagram`: `title`, `diagram`
- `side-by-side`: `left` and `right`, each `{ "heading": "...", "points": ["..."] }`, `cues` (optional)
- `recap`: `title` (optional, "Which one?" unless set) and `picks`, each `{ "when", "use", "icon" }`:
  the situation, the answer, and an optional diagram icon. `cues` (optional) has two per pick, for the
  situation and then the answer.
- `recap` in videos 001 to 006: `points` (short strings, or `{ "text", "icon" }` with icon `queue`, `topic` or
  `topic-to-queues`), `cues` (optional)

`durationSeconds` is the length of that segment's WAV, measured, never guessed. The template
defines the true schema. If they ever disagree, the template wins and this file gets fixed.

### Cues

A cue says when something happens. It's a phrase from that scene's narration, meaning the moment it's
spoken: `"crash"`. `"queue#2"` is the second mention, `"crash+0.4"` is 0.4 seconds after it, and a
plain number is seconds into the scene. Prefer phrases, because they survive a new recording. The
render stops if the narration never says the phrase.

### Diagrams

The canvas is 900 px wide and 880 tall unless `height` says otherwise.

```json
{
  "nodes": [
    { "id": "q", "kind": "queue", "x": 450, "y": 300, "label": "SQS queue", "slots": 5 },
    { "id": "w", "kind": "box", "x": 450, "y": 700, "label": "Consumer", "icon": "worker",
      "states": [{ "at": "crash", "state": "down" }] }
  ],
  "edges": [{ "from": "q", "to": "w" }],
  "messages": [
    { "from": "q", "slot": 0, "at": "pulls",
      "steps": [{ "at": "pulls", "to": "w" }, { "at": "crash", "look": "lost" }] }
  ],
  "notes": [{ "text": "timed out", "x": 450, "y": 400, "at": "crash+0.5" }]
}
```

- **Nodes** are a `box`, `queue` (gold), `topic` (teal) or `point` (a joint on a line). `x`, `y` is
  the center. `at` is when it enters. `tone: "problem"` marks a dead-letter queue.
  `renames` changes a node's name when its role changes: `[{ "at": "fails over", "label": "New primary" }]`.
- **Edges** are lines between nodes. `at` draws one, and `until` fades it out when a connection ends.
- **Messages** appear at `from` and follow their `steps`: `to` moves one, `look` makes it `hidden`,
  `gone`, `lost` or `normal`. Slot 0 is the front of a queue, on the right.
  They're drawn as envelopes. For anything else that moves, set `icon`, such as `"icon": "container"`.
- **Notes** are short labels that can leave again with `until`.
