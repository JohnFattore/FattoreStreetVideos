# Voice

Qwen3 text-to-speech, run locally on an Apple Silicon Mac or a Linux PC. It reads a video's
`final-script.md`. Why this voice: see [design](../intent/design.md).

## Setup (once)

Needs [uv](https://docs.astral.sh/uv/), and either an M-series Mac or Linux (x86_64):

```bash
uv sync --project voice
```

`uv` installs what the machine needs: mlx-audio on the Mac, PyTorch and the Qwen packages on Linux.
The first run also downloads the voice, the word aligner and Whisper from Hugging Face into the local
cache: a few GB on the Mac (8-bit copies), about 7 GB on Linux (the original models).

| | Mac | Linux |
|---|---|---|
| Runtime | MLX, on the GPU | PyTorch, on an NVIDIA card in half precision, or on the CPU (slow) |
| Memory | up to about 7.5 GB, so on an 8 GB Mac close other apps first | up to about 4.5 GB of the card's memory |
| Torch build | n/a | CUDA 12.6, which still supports Maxwell cards like the GTX 980 Ti (newer CUDA builds dropped them); needs an NVIDIA driver of 525 or newer |

Everything except running the models is shared (`backends.py` holds the two runtimes). The run prints
which one it used.

## Run

```bash
uv run --project voice python voice/generate_speech.py videos/001-sqs-vs-sns
```

- Speaks only the `**Say:**` line of each `## N scene-type` segment (format in
  [videos/README.md](../videos/README.md)).
- Writes `audio/01.wav`, `02.wav`, ... (24 kHz mono), replacing any old ones once all the new audio
  is made.
- Reads the whole script in one go, then cuts it into segments, so the delivery doesn't change between scenes.
- Listens back to every line with Whisper, and takes it from another full reading if the words don't match the script.
  Spacing doesn't count ("onto" matches "on to"). If a line never matches, it stops and leaves the old
  audio alone.
- Trims the silence the model adds around each clip, then ends each WAV with a short, fixed gap.
- Shortens any silence over 0.35 seconds inside a line. `[pause]` markers aren't affected.
- Speeds the speech up 1.5x without raising its pitch (`SPEED` in the script). `[pause]` markers and
  the gap between scenes keep their length.
- Evens out the volume, within each line and between scenes (`LEVEL_DB` and `LEVEL_SECONDS` in the
  script), so the voice doesn't drop toward a whisper.
- `[pause 0.4]` in a Say line becomes 0.4 seconds of silence. The word times account for it.
- `[take 6]` at the start of a line, or right after a pause, starts from that reading of it instead of
  the first. Use it when the words are right but the inflection is odd. The number isn't spoken.
  A take number picks the same reading again only on the machine it was chosen on: the Mac and Linux
  give different readings for the same take, so voicing a video on the other machine means choosing its
  takes again by ear.
- Prints each file's length and word count, plus the total.
- Writes `01.words.json` beside each WAV: when each word is spoken, found by the aligner from the
  script's own words.
- Turns spelled-out names back into written ones before speaking ("S Q S" to "SQS", "V P Cs" to "VPCs",
  "E C two" to "EC2", "Dynamo D B" to "DynamoDB", "My S Q L" to "MySQL", "D B two" to "Db2"). The voice reads those correctly, and captions show them.
- Says "cider" but captions it "CIDR" (`CAPTIONED` in the script). A cue in `scenes.json` uses the
  caption's spelling.
- The listen-back check treats "10.0.0.0/16" and "ten dot zero dot zero dot zero, slash sixteen" as the same.
  Numbers match either way too: "180" and "a hundred and eighty".
- Cuts a reading off if it runs well past the script's length, because the voice sometimes misses its
  stopping point and keeps going. That reading is thrown away and counts as one of the tries.
- `--voice ryan` is the default. Keep it, so every video sounds the same.

## Check the wording first

```bash
python3 voice/check_script.py videos/001-sqs-vs-sns
```

Takes no time and needs no setup. Finds wording the voice reads awkwardly. The voice tool runs the same
check and won't record until the errors are fixed.

- **Errors:** an "X, or Y?" question followed by another question, or a name that ends one sentence and
  starts the next.
- **Warnings:** the same repeat with a `[pause]` between, or with an ordinary word; a possessive before an
  S or Z ("the primary's zone"); a sentence ending on "AZ".

When a line sounds wrong because of how it's written, add a rule to `check_script.py` and a test for it. Run
it on the finished scripts too: one the author was happy with should never get an error.
Tests: `python3 -m unittest discover voice`.

If a word comes out wrong, fix its spelling in the script's Say line, not here.
