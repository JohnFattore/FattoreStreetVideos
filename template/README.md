# Template

The one vertical Remotion template every video renders from. A video's differences live only in
its `scenes.json` (format in [videos/README.md](../videos/README.md)). Why one template and why
Remotion: see [design](../intent/design.md).

## Setup (once)

```bash
npm install --prefix template
```

The first render also downloads a headless Chrome. Remotion brings its own ffmpeg.

## Render

```bash
node template/render.mjs videos/001-sqs-vs-sns
```

- Checks every scene's `durationSeconds` against its WAV's real length (within 0.05 s), and stops
  if they disagree or a file is missing.
- Stops if a cue isn't in the narration or a diagram names a node that doesn't exist.
- Writes `videos/001-sqs-vs-sns/001-sqs-vs-sns.mp4`: 1080×1920, H.264.
- Writes `videos/001-sqs-vs-sns/thumbnail.png`: the opening scene with everything in place and no
  captions, 1080×1920. Add `--thumbnail` to write only this, in a few seconds.

To measure WAV lengths when filling in `scenes.json`:

```bash
python3 -c "import sys,wave;[print(f, round((w:=wave.open(f)).getnframes()/w.getframerate(),3)) for f in sys.argv[1:]]" videos/001-sqs-vs-sns/audio/*.wav
```

## Preview while working on the template

```bash
npm run studio --prefix template
```

This opens the Remotion studio with a placeholder scene list.

## Scene types

| Type | Props | Notes |
|---|---|---|
| `hook-title` | `title`, `subtitle?`, `diagram?` | Big title, subtitle in gold, small diagram below |
| `diagram` | `title`, `diagram` | Nodes, lines and messages that act out the narration |
| `side-by-side` | `left`, `right`: `{ heading, points[] }` | Stacked vertically: two text columns don't fit a phone screen |
| `recap` | `title?`, `picks[]`: `{ when, use, icon? }` | Each situation, then its answer in large type. Videos 001 to 006 use `points[]`, a numbered list |

Every scene except the diagrams takes optional `cues`, one per item, saying which spoken words bring
it in. Without them, items are spread evenly, which drifts from the voice. The cue and diagram
formats are in [videos/README.md](../videos/README.md#cues).

Captions are automatic: they come from the `.words.json` files the voice step writes.

The content stays inside a safe box (see `src/theme.ts`) clear of TikTok's tabs at the top and its
captions and buttons at the bottom and right.
