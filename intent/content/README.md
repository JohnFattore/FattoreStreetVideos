# Content

## Why

The vision only works if the videos are worth watching: useful enough for the author to study from,
and specific enough that someone searching for the answer finds them. Production can make a bad
script look tidy but can't make it right or interesting. This branch covers what each video says,
from choosing the topic to the final script.

## Requirements

### The idea is settled with the author before anything is made
Everything after the idea runs without the author, so a wrong idea costs a whole video. The author and
the pipeline go back and forth on the question, the takeaway and the points until the author says to
make the video. (inferred: the flow is the author's, the reason is a guess)

### AWS Solutions Architect exam topics come first
The author is studying for that exam now, and a video the author needs is the surest test of
usefulness. Other subjects, finance included, wait until the AWS format works.

### Each topic is a specific question someone would search
A broad topic ("all about SQS") loses to a search for the exact comparison a student is stuck on.
Each video answers one question phrased the way it would be typed, such as "SQS vs SNS". (inferred)

### A video runs sixty to ninety-five seconds and answers one question
Short-form viewers leave long videos early, but holding the first video to a minute cut the details
a student needs to choose correctly. A video uses the extra time only to finish answering its one
question. A topic that needs more is split into several videos.

### The topic is clear within the first two seconds
A viewer who can't tell in two seconds what a video answers swipes past it. The script opens with
the question or the key contrast, not an introduction. (inferred)

### The recap answers the question in full sentences
Early recaps were lists of fragments ("Lambda? Short work, started by events.") with a pause after each,
and the author found them clunky and the narration awkward. The recap asks the video's question again,
then answers it the way a person would say it, naming the situation and then the choice. The sentences
run on from each other without added pauses, because a voice given one fragment at a time never settles
into a rhythm. (inferred: the author gave the complaint, the fix is a proposal)

### The scene before the recap adds something new
In video 005 the comparison just before the recap told viewers when to pick each service, and the
recap then said the same thing again. The viewer hears one answer twice, and the time could have gone
to something they still need, such as cost. Only the recap sums up which to choose; the scene before it
covers a point the video hasn't made yet.

### Every claim is checked against official AWS documentation
Applies *Accurate or it doesn't ship* from [principles](../principles.md). The check records which
documentation backs each claim, so the author can look up any claim that sounds wrong when watching
the video. (inferred)

### Scripts are written for the ear
The narration is read by a synthetic voice and heard once, at speed. Sentences are short, acronyms
are spelled the way they should be spoken, and nothing depends on reading text on screen to make
sense. (inferred)

### No line is worded in a way the voice reads awkwardly
Some wording makes an awkward reading likely, and the author spends more time criticizing awkward
narration than on anything else. In video 012 the opening asked "Multi-AZ, or read replicas?"
just before the real question, so a statement sounded like one. In video 013 one sentence ended on
"Kubernetes" and the next began with it. Each script is checked for the wording that has caused
trouble, and reworded before any audio exists.

### Search demand outranks the author's existing write-ups
A video nobody searches for finds no audience, however easy it was to write. Topics are picked for
how often students look for them, and the author's own write-ups for the Fattore Street blog may
supply examples but don't decide the topic. The first video follows this: a common comparison, not
the Fargate write-up.

## Non-goals

- **Covering the whole exam guide in order.** Topics are picked for usefulness and searchability,
  not to complete a syllabus. (inferred)

## Open questions

- **First topic.** The author chose a commonly searched comparison over a topic from their own
  write-ups. Which one? The leading candidate is "SQS vs SNS".
- **Script voice.** Should the editor reuse the voice guide from the Fattore Street blog, or does
  spoken short-form need its own?
