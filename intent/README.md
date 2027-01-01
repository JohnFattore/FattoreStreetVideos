# Fattore Street Videos

This tree is the source of truth for why Fattore Street Videos exists and what each part of it must
do. The pipeline code, persona files and video template are derived from it. Each folder is a
branch, and its README explains why that area exists in terms of this page. To understand any
requirement, read from here down to it. Constraints that apply everywhere are in
[principles](principles.md), and how the pipeline is shaped to meet them is in the
[high-level design](design.md).

## Who it is for

First, the author: a software engineer studying for the AWS Solutions Architect exam, who wants
short videos they'd actually use to study. A video the author wouldn't watch isn't worth
posting.

Second, a real audience: people studying for the same exam who search a short-form platform for a
specific question ("SQS vs SNS") and want a clear answer in a minute or so. (inferred: the audience
beyond the author hasn't been described)

Third, the author's own learning and reach. The channel is a way to learn how social media works
from the inside, and later a place to promote the author's own projects, starting with the
Fattore Street finance site.

## The problem

Making short educational video by hand means editing timelines, which is slow, doesn't repeat, and
isn't a skill the author wants to build. Paid AI voice and video tools cost more than a hobby
channel can justify.

Fattore Street Videos answers with a pipeline in code that is:

- **Repeatable.** Every video is built the same way from the same template, so making the tenth is
  no harder than making the second.
- **Free to run.** Every tool is free to use. See *Free tools only* in [principles](principles.md).
- **Under the Fattore Street brand.** One name across the finance site and the channel, so the
  audience built here can follow the author elsewhere.

## What success looks like

- One rough video exists end to end (script, voice, template, MP4) before the full system is built.
  (inferred: proposed as the first milestone, not yet agreed)
- The author can go from an agreed idea to a finished video without opening a video editor or
  being asked anything along the way.
- The videos are ones the author finds useful for their own exam study.
- A real audience watches, on TikTok first and on other platforms from the same file.

## Branches

| Branch | Role |
|------|------|
| [Content](content/README.md) | Choosing topics and writing scripts that are accurate, original and short |
| [Production](production/README.md) | Turning a final script into a finished vertical video: voice, visuals, captions |
| [Publishing](publishing/README.md) | The accounts, platforms and rules for putting a finished video in front of people |

## Non-goals

- **Not finance content, for now.** AWS exam topics come first. Finance may come later, and would
  need its own branch.
- **Not hand-edited video.** If a video needs a manual edit to be right, the pipeline is what gets
  fixed.
- **Not flashy.** Voice over simple slides with light animation. Effects that don't explain
  anything are out.
- **Not a copy of anyone else's channel.** Other creators are inspiration only. See *Original work
  only* in [principles](principles.md).
- **Not an exam dump.** No real exam questions, ever. See *No real exam questions* in
  [principles](principles.md).
- **Not paid tools.** A tool that's better but costs money needs the owner to change a principle,
  not a quiet exception.
