# Production

## Why

The vision promises video made in code with free tools, so the author never opens an editor. This
branch turns an approved script into a finished file: the voice, the visuals, the captions and the
final render. If production is manual or inconsistent, every video costs as much as the first, and
the pipeline has failed at its main job.

## Requirements

### The look is voice over simple slides with light animation
Flashy effects take time to build and pull attention from the explanation. Each scene is a clean
slide, and motion is used only to introduce things, connect them, or show how they behave.

### Behavior is shown moving, not listed as text
How a message waits, gets copied or gets lost is the thing being taught, and a card of words that
repeats the narration gives the viewer no reason to look. When the narration explains how something
works, the scene is a diagram that acts it out.

### The voice sounds pretty good, not perfect
A robotic voice loses viewers, but chasing studio quality means paid tools, which *Free tools only*
in [principles](../principles.md) rules out. The bar is a voice the author would listen to for a
minute without wincing.

### The voice says the script's words and nothing else
A natural-sounding voice can still add or drop a word, and one stray word can turn an approved,
fact-checked line into a wrong one. Every recording is checked against the script before it's used.
(inferred)

### Pauses fall where the meaning changes
Long gaps in the middle of an explanation, or none between ideas, sound unnatural even in a good
voice. Moving from one scene to the next sounds like the same person carrying on, and only a change
of subject, such as the recap, gets a clearly longer pause.

### The narrator sounds the same from start to finish
The narrator sometimes spoke normally in one scene and half-whispered the next, and the author found it
jarring. Evening out the volume wasn't enough, because a whisper turned up is still a whisper. Both the
way he speaks and how loud he is stay the same from the first line to the last. Normal emphasis on a
word is fine.

### Every video is read by the same voice
A narrator who changes from one video to the next makes the channel feel like unrelated clips. The
author picks the voice once, and a video uses another only when the author asks for it. (inferred)

### A symbol shows what the thing really is
Video 002 first drew containers as envelopes, which tells a student that ECS sends messages to
Fargate. Anything that moves in a diagram carries a symbol for what it is, so a container never looks
like a message.

### The set of symbols grows as videos need them
Making do with the nearest existing symbol, or a bare box, puts a wrong or vague picture on screen.
When a video needs a symbol that doesn't exist, a new one is added to the shared set, where every
later video can use it, without asking the author first. It's drawn in the same plain style as the
others. (inferred: the author said to add symbols when needed, the reason and the style are guesses)

### A diagram stays true as the story changes
In video 003 a standby took over from the failed primary but was still called "Standby", with the old
connections still drawn, so the picture contradicted the voice. When something changes role or a
connection ends, the diagram shows it: the name changes and the line goes away. (inferred: the author
approved the change, the reason is a guess)

### The recap pairs each situation with its answer
A numbered list that repeats the narration is a page of text to read, and the choice itself gets no more
weight than the words around it. The recap shows each situation, then its answer much larger, so a
viewer who remembers one thing remembers which to choose. (inferred: the author asked for a new recap,
the form is a proposal)

### Videos are vertical
TikTok, Reels and Shorts are all vertical, and *One file, every platform* in
[principles](../principles.md) needs one format they all accept. (inferred)

### Every visual appears when the narration mentions it
A diagram fully drawn before the voice reaches it gets read ahead of the explanation, and the viewer
stops listening. Each element enters on or near the word that introduces it.

### Spoken words are captioned as they're said
Many short-form viewers watch with the sound off. Captions show the narration word by word, in
time with the voice. (inferred)

### Every video carries the Fattore Street mark
A clip shared on its own needs to say where it came from. Each frame shows a small Fattore Street
logo that doesn't cover the content or the captions. (inferred)

### Every video uses the same template
Building visuals per video is hand editing under another name. All videos render from one shared
template, and a video's differences live only in its own scene list. (inferred)

### A video is rebuilt from its folder alone
Applies *Code over hand editing* from [principles](../principles.md). If a fix needs a manual step,
the next render loses it. Re-running production on a video's folder produces the same video.
(inferred)

## Open questions

- **Icons.** Official AWS architecture icons are proposed for diagrams. See *AWS icon terms* in
  [design](../design.md).
