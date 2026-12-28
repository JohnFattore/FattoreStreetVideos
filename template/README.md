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
- Writes `videos/001-sqs-vs-sns/001-sqs-vs-sns.mp4`: 1080×1920, H.264.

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
| `hook-title` | `title`, `subtitle?` | Big title, subtitle in gold |
| `side-by-side` | `left`, `right`: `{ heading, points[] }` | Stacked vertically: two text columns don't fit a phone screen |
| `recap` | `points[]` | Numbered list |

Items enter one after another across the first two thirds of each scene. That's an approximation
of "appears when mentioned" until word-level timing exists.

The content stays inside a safe box (see `src/theme.ts`) clear of TikTok's tabs at the top and its
captions and buttons at the bottom and right.
