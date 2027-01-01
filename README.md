# FattoreStreetVideos

A code-driven pipeline for short AWS educational videos under the Fattore Street brand.

Start with [intent/](intent/README.md): it's the source of truth for why this exists and what each
part must do. The code follows from it.

To make a video, run `/make-video` in Claude Code, work out the idea, then say "make the video".

Validate the tree with
`python3 .claude/skills/intent/scripts/validate.py --summary`.
