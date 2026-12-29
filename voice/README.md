# Voice

Kokoro text-to-speech, run locally on CPU. Copied from the FattoreStreet repo's `llm/` setup and
changed to read a video's `final-script.md` instead of a command-line argument. Why Kokoro and why
the copy: see [design](../intent/design.md).

## Setup (once)

Needs [uv](https://docs.astral.sh/uv/). It installs Python 3.12 (Kokoro doesn't support newer
versions yet) and the dependencies into `voice/.venv`:

```bash
uv sync --project voice
```

The first run also downloads the Kokoro model (~330 MB) from Hugging Face into the local cache.

## Run

```bash
uv run --project voice python voice/generate_speech.py videos/001-sqs-vs-sns
```

- Speaks only the `**Say:**` line of each `## N scene-type` segment (format in
  [videos/README.md](../videos/README.md)).
- Writes `audio/01.wav`, `02.wav`, ... (24 kHz mono, with a short silence at the end of each), and
  deletes any old WAVs first.
- Prints each file's length and word count, plus the total.
- Writes `01.words.json` beside each WAV: when each word is spoken, from Kokoro's own timing.
  Spelled-out acronyms are joined back up ("S Q S" becomes "SQS") because captions show them.
- `[pause 0.4]` in a Say line becomes 0.4 seconds of silence. The word times account for it.
- `--voice am_eric` is the default. Keep it, so every video sounds the same.

If a word comes out wrong, fix its spelling in the script's Say line (e.g. "S Q S"), not here.
