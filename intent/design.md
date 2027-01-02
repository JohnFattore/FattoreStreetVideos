# High-Level Design

## Why

The [vision](README.md) asks for videos made in code, with free tools, by one person, that are
accurate enough to study from. A generic "AI makes a video" script breaks most of that: it can't be
checked, can't be reviewed stage by stage, and can't be rebuilt. This page records how the pipeline
is shaped instead and why, so a later change can tell whether it's undoing a choice on purpose or by
accident. The rules every part must follow are in [principles](principles.md).

Anything below still marked (inferred) was suggested in conversation and hasn't been confirmed.
Treat it as the leading proposal, not the decision.

## The stages

A video moves through a fixed order, each stage reading the previous stage's output and writing its
own.

```mermaid
graph LR
  I[Idea] -->|author says make the video| S[Script]
  S --> F[Fact-check]
  F --> E[Script edit]
  E --> V[Voice]
  V --> VI[Visuals and render]
  VI --> W[Post text]
  W -->|author watches and reads| P[Post]
```

- **The author is needed at the two ends only.** The idea is worked out in conversation, and "make the
  video" starts everything else. The run ends by opening the finished video. The author removed the
  stops for approving the idea and the script.
- **Fact-check sits before the edit,** so the editor polishes only claims that survived. Editing
  first wastes work on sentences that get cut. (inferred)
- **Voice comes after the final script,** because regenerating audio for every wording change is
  the slowest loop in the pipeline. (inferred)
- **Visuals come after voice,** because visuals are timed to the spoken words, and the timing only
  exists once there's audio. (inferred)
- **Post text comes last,** because it describes the script the video was actually made from, and the
  author can check it against the video in one sitting. (inferred)
- **Timing comes from the voice step.** The voice step finds when each word is spoken and records
  that beside the audio, and captions and visuals follow it. Even spacing was tried first and put
  text on screen seconds before the voice reached it.

## Personas

Each stage is carried by a persona: a Claude Code subagent defined in one Markdown file that says
what that role reads, what it writes, its standards and what it must never do. A single
orchestrating skill runs them in order. Keeping each role in its own file lets one be tightened
without disturbing the others, keeps every role reviewable in the repo, and gives each agent only
the tools its job needs, so the fact-checker can't edit the script and the script reader can't
change the words.

| Persona | Stage | Writes |
|---|---|---|
| Idea maker | Writes down the idea agreed with the author, as a specific search question | The idea |
| Script writer | Writes the first draft: narration and screen text per segment | The draft script |
| Fact-checker | Checks every claim against official AWS docs, quoting the evidence. Never edits the script | The fact-check |
| Script editor | Applies the fact-check fixes and tightens for the ear. Adds no new facts | The final script |
| Script reader | Runs the voice tool on the final script and checks the audio. Never changes the words | One audio file per segment |
| Visual creator | Fills in the template's scene list from the final script and audio, then renders | The scene list, the MP4 and the thumbnail |
| Post writer | Writes the title and description from the final script. Adds no new facts | The post text |

The editor is called the script editor so it isn't confused with video editing, which the project
doesn't do.

## One folder per video

Each video gets its own folder holding every stage's output: the idea, the draft script, the
fact-check, the final script, the audio, the scene list, the render, the
thumbnail and the post text. Each stage writes exactly
one output and never edits another stage's, so any stage can be re-run alone, and the folder is the
complete record of how a video was made. The file formats are documented beside the videos, not
here, because they change with the code.

## Tools

| Tool | Carries | Why | Free? |
|---|---|---|---|
| Qwen3-TTS | Voice | The author picked it by ear over Kokoro, which sounded robotic and rushed. Runs locally on the author's own machines, so there's no per-video bill. | Open weights (Apache 2.0, checked on the model's page, December 2026) |
| Qwen3 forced aligner | The time of each spoken word | The voice doesn't report when it says each word, and captions and visuals depend on that. Runs locally beside it. (inferred) | Open weights (Apache 2.0, checked on the model's page, December 2026) |
| Remotion | Rendering the video from code | React and TypeScript, which the author already writes, and outputs MP4 directly. Chosen by the author over Motion Canvas and Manim. | Not open source, but the free license covers individuals and teams of up to 3 people, commercial use included, with no feature limits and no attribution required in the videos. Checked against the Remotion 4.0 license and the upcoming 5.0 terms, late 2026 |
| Claude | Running the personas | Already the author's working tool, and skills keep each persona in the repo. (inferred) | Uses the author's existing subscription |
| Whisper | Checking that the voice said the script's words | A smaller transcriber misheard the AWS names it was meant to check. Runs locally. (inferred) | Open source (MIT). Check |

Fallbacks if Remotion's license ever stops fitting: Motion Canvas and Manim, both open source. The free license ends once 4 or more people are involved, collaborators on the code included, so bringing someone in means revisiting this choice.

The voice runs on either of the author's machines: an M2 Mac with 8 GB of memory, and a Linux PC
with 15 GB of memory and an older NVIDIA card with 6 GB. Any model in the pipeline must fit on both.
A voice that runs on only one of them means a video can't be voiced when that machine isn't to hand.
(inferred: the author said the voice must run on the PC, the reason is a guess)

## The template

One reusable vertical template renders every video, driven by a per-video scene list. A template
per video would mean editing video code for each topic, which is hand editing under another name.
(inferred)

Scene types to start: hook title, diagram, side by side, recap. Every frame carries a small
Fattore Street logo at the top and word-by-word captions near the bottom. Diagrams use plain
shapes, with one color for queues and another for topics, until the AWS icon terms are settled.

## Key decisions

### The voice setup lives in this repo
Calling a voice setup kept in another project would make this pipeline break whenever that project
moves or changes. This repo keeps its own and is free to change it. (inferred)

### The narrator is Qwen's Ryan voice
The author chose Ryan after hearing the same lines read by Kokoro's Eric, two Qwen voices and
Chatterbox. It replaces Eric, which sounded robotic. Videos made before the change keep the old voice
unless they're remade.

### The narrator reads calmly and evenly
Asked for a friendly read with varied intonation, Ryan came out too expressive, with odd inflections
that pull attention from the explanation. The author compared four reads of the same lines and
preferred the calm, matter-of-fact ones.

### The narration is sped up after it's recorded
The calm read is slow for a short video, and the author asked for it about one and a half times as
fast. The voice model has no dependable speed control, so the recording is sped up afterwards without
raising its pitch. It's still checked against the script at the speed viewers hear. (inferred)

### Pauses are written in the script
Run-on sentences bury a change of subject. The script marks where a longer pause goes, and the voice
step adds the silence, so the pause survives a new recording and the captions and visuals stay in
time. Adding silence to the audio by hand would be lost the next time it's made. (inferred)

### A line that sounds wrong is retaken from the script
The transcript check catches wrong words, not odd inflection, which only a listener hears. In video 003
the closing line rose at the end like a question. On the same machine, the same script always gives the
same reading, so the script can name a different take for a line. The author's choice then survives the
next recording, where a clip swapped in by hand would be lost. The two machines run the voice differently
and don't give the same readings, so a take chosen on one means nothing on the other: a video voiced again
on the other machine has its takes picked again by ear. (inferred: the author asked for the re-record, the
approach is a suggestion)

### Awkward wording is caught by code before recording
A recording takes minutes and a bad line used to surface only once the author watched the finished
video. A quick check of the script's text comes first, and the voice step refuses a script that fails
it. Wording that reliably sounds wrong blocks the recording. Wording that only sometimes does is a
warning, because blocking it would reject scripts the author was happy with. A complaint about wording
becomes a new rule, so it's only made once. The check reads text, so a well-worded line read oddly still
gets past it. (inferred: the author asked for the check, what blocks and what warns is a proposal)

### The voice step controls the silence around each clip
A voice model pads what it makes with silence of its own. Stacked on the script's pauses, that left
the video stopping dead at every scene change. The padding is removed, and every gap between clips is
one the pipeline or the script chose. The calm read also stops for too long at nearly every comma,
which makes the opening drag, so long silences inside a line are shortened too. Pauses the script asks for are left
alone. (inferred)

### The whole script is read in one go
The voice model picks a new way of speaking each time it starts, so scenes recorded one by one went from
a normal voice to a half-whisper. The author compared scene-by-scene audio with continuous reads and
preferred the continuous ones. The script is read once from start to end, then cut into scenes. A line
that comes out wrong is taken from another full read, never recorded alone, because alone it would sound
different again. (inferred: how wrong lines are replaced is a proposal)

### One voice step for both machines
The Mac runs the voice models on Apple's MLX, which is what makes them fast and small enough for 8 GB,
and MLX doesn't run on the PC's card, so the PC runs the same models on PyTorch (BSD licensed; MLX is MIT).
Only loading and running the models differs. Everything else the voice step does is one piece of code
shared by both: the script check, cutting, trimming, speeding up, evening out the volume, the listen-back
check and the word times. Two separate voice steps would drift apart, and a video would sound different
depending on where it was made for reasons nobody chose. (inferred: the author asked to share as much as
possible, the split is a proposal)

### The voice step evens out the volume
Even within one read, the voice drifts louder and quieter. The voice step brings every stretch of speech to one level, slowly enough
that emphasis on single words survives. Matching only the average of each scene would leave the drift
inside it. (inferred: the author gave the complaint, the approach is a proposal)

### The thumbnail is drawn by the template
A thumbnail designed per video is hand editing under another name. The template draws it from the
opening scene once everything in it has arrived, without captions, so it matches the video and costs
nothing extra to make. (inferred)

### Word timing comes from the script's own words, not a transcriber
Transcribing audio the pipeline just made can mishear the very acronyms the videos are about, and put
the mistake in the captions. The aligner is given the script's words and only finds when each is
spoken. (inferred)

### Every recording is transcribed and compared with the script
The voice sometimes improvises: the first test added two words that weren't in the script. A second
model listens to each clip, and a clip that doesn't match is recorded again. The transcript is only
a check and never becomes the captions. (inferred)

### One rough video before the full system
Building the whole pipeline before anything renders risks a polished pipeline for a video format
that doesn't work. The first milestone is one rough video, script to MP4. The persona files are
written first, because they're cheap and they set the standards the first script is held to, and
the first video runs them one at a time by hand. The orchestrator is added once every stage has
worked at least once.

### The orchestrator is a skill, not another agent
A subagent can't start other subagents, and working out the idea is a conversation with the author,
which only works in the main session. So the orchestrator runs in the main session as a skill. It
settles the idea, then starts each persona in turn without stopping. The personas are the
specialists; the skill only sequences them.

### Problems go back to the stage that caused them
With nobody approving the script, a problem found midway has to be fixed by the pipeline rather than
handed to the author. A claim the fact-check never saw is checked, and a script that runs long is
tightened, before the run carries on. The run stops early only when it can't make a correct video of
the idea the author agreed to, because making a different one isn't its call. (inferred)

### Code does the mechanical work, agents check it
Speaking and rendering are deterministic jobs. An agent doing them by judgment would make every
render slightly different, which breaks *Code over hand editing* in [principles](principles.md).
The script reader and visual creator run the voice tool and the template, and their judgment goes
into checking the output: lengths, counts, overflow.

## Open questions

- **Which machine voices a video.** The Mac uses smaller, compressed copies of the models and the PC
  uses the full ones, so the same script may sound slightly different on each. Should one machine be
  the usual one, with the other a fallback, or is either fine? And should a video note which machine
  made its audio, so its takes are retaken on the right one?

- **AWS icon terms.** The official architecture icons have their own usage terms. Do they allow use
  in a branded, possibly monetized channel?
