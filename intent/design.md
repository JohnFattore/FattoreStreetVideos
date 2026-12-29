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
  I[Idea] -->|author approves| S[Script]
  S --> F[Fact-check]
  F --> E[Script edit]
  E -->|author approves| V[Voice]
  V --> VI[Visuals and render]
  VI --> W[Post text]
  W -->|author watches and reads| P[Post]
```

- **Fact-check sits before the edit,** so the editor polishes only claims that survived. Editing
  first wastes work on sentences that get cut. (inferred)
- **Voice comes after the final script,** because regenerating audio for every wording change is
  the slowest loop in the pipeline. (inferred)
- **Visuals come after voice,** because visuals are timed to the spoken words, and the timing only
  exists once there's audio. (inferred)
- **Post text comes last,** because it describes the script the video was actually made from, and the
  author can check it against the video in one sitting. (inferred)
- **Timing comes from the voice step.** The voice tool knows when it speaks each word, so it records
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
| Idea maker | Proposes one topic as a specific search question | The idea |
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
| Kokoro | Voice, and the time of each spoken word | Sounds pretty good, runs locally on CPU, and the author already has a working setup in the Fattore Street repo. Paid voice was judged too pricey. (inferred) | Open weights (Apache 2.0). Check |
| Remotion | Rendering the video from code | React and TypeScript, which the author already writes, and outputs MP4 directly. Chosen by the author over Motion Canvas and Manim. | Not open source, but the free license covers individuals and teams of up to 3 people, commercial use included, with no feature limits and no attribution required in the videos. Checked against the Remotion 4.0 license and the upcoming 5.0 terms, late 2026 |
| Claude | Running the personas | Already the author's working tool, and skills keep each persona in the repo. (inferred) | Uses the author's existing subscription |

Fallbacks if Remotion's license ever stops fitting: Motion Canvas and Manim, both open source. The free license ends once 4 or more people are involved, collaborators on the code included, so bringing someone in means revisiting this choice.

The author's machine has a GTX 980 Ti with 6 GB, so the pipeline must run acceptably on CPU or on
that card. (inferred)

## The template

One reusable vertical template renders every video, driven by a per-video scene list. A template
per video would mean editing video code for each topic, which is hand editing under another name.
(inferred)

Scene types to start: hook title, diagram, side by side, recap. Every frame carries a small
Fattore Street logo at the top and word-by-word captions near the bottom. Diagrams use plain
shapes, with one color for queues and another for topics, until the AWS icon terms are settled.

## Key decisions

### The voice setup is copied into this repo
The working Kokoro setup lives in the Fattore Street repo. Calling it from there would make this
pipeline break whenever that repo moves or changes, and would mean this repo can't change how the
voice step works without changing that one too. This repo keeps its own copy and is free to adapt
it, for example to read the script from a file instead of a command-line argument.

### The narrator is Kokoro's Eric voice
The author chose Eric, an American male voice, after samples of every English Kokoro voice were made
reading the same line. It replaces Heart, the voice the pipeline started with. Videos made before
the change keep the old voice unless they're remade.

### Pauses are written in the script
The voice runs short sentences together, which buries a change of subject. The script marks where a
longer pause goes, and the voice step adds the silence, so the pause survives a new recording and
the captions and visuals stay in time. Adding silence to the audio by hand would be lost the next
time it's made. (inferred)

### The thumbnail is drawn by the template
A thumbnail designed per video is hand editing under another name. The template draws it from the
opening scene once everything in it has arrived, without captions, so it matches the video and costs
nothing extra to make. (inferred)

### Word timing comes from the voice tool, not a transcriber
Whisper was the first proposal. Transcribing audio the pipeline just made adds a second model that
can mishear the very acronyms the videos are about, and the voice tool already reports the timing.
(inferred)

### One rough video before the full system
Building the whole pipeline before anything renders risks a polished pipeline for a video format
that doesn't work. The first milestone is one rough video, script to MP4. The persona files are
written first, because they're cheap and they set the standards the first script is held to, and
the first video runs them one at a time by hand. The orchestrator is added once every stage has
worked at least once.

### The orchestrator is a skill, not another agent
A subagent can't start other subagents, and the two approval points have to stop and ask the
author, which only works in the main session. So the orchestrator runs in the main session as a
skill, starting each persona in turn and pausing at the approvals. The personas are the
specialists; the skill only sequences them.

### Code does the mechanical work, agents check it
Speaking and rendering are deterministic jobs. An agent doing them by judgment would make every
render slightly different, which breaks *Code over hand editing* in [principles](principles.md).
The script reader and visual creator run the voice tool and the template, and their judgment goes
into checking the output: lengths, counts, overflow.

## Open questions

- **AWS icon terms.** The official architecture icons have their own usage terms. Do they allow use
  in a branded, possibly monetized channel?
