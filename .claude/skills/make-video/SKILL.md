---
name: make-video
description: Makes one Fattore Street AWS video from start to finish. Works out the idea with the author in conversation, then, once they say "make the video", runs every persona without stopping and opens the finished MP4. Use when the author wants a new video, wants to talk through a video idea, or says "make the video".
---

# Make a video

Two parts: a conversation, then an unattended run. The author's go-ahead ("make the video", or an
equally clear instruction) is the only thing between them. Why it's shaped this way:
[design](../../../intent/design.md).

## 1. Work out the idea together

Read `intent/principles.md`, `intent/content/README.md`, `videos/IDEAS.md` and the standards in
`.claude/agents/idea-maker.md`. Skim the existing ideas so a topic isn't repeated, including any in
other worktrees (`git worktree list`).

- Given a subject, propose the one question, the takeaway and three to five points. Given nothing,
  offer two or three candidates and say which you'd pick.
- Keep it short enough to react to. Revise as the author pushes back, and show what changed.
- Say so if an idea is too broad for ninety-five seconds, already made, or shaky on accuracy. This is
  the last time the author is asked anything, so raise doubts now.
- Write no files yet. "Looks good" about one point isn't the go-ahead. If the author's first message
  already gives a clear idea and says to make it, skip straight to part 2.

## 2. Make it, without stopping

Don't ask for approval or pause between stages. A one-line progress note per stage is enough.

Set up a worktree as `.claude/rules/worktree-per-pr.md` describes, with branch `video-NNN-slug`. NNN is
the next number not used in any worktree or on any `video-*` branch, local or remote. Install both
`template` and `voice`.

Run the personas in order, one at a time. Each starts in the main checkout with no memory of the
conversation, so give it the absolute path of the worktree and of the video folder, and tell it to
read and write only there.

| Stage | Agent | Before moving on |
|---|---|---|
| Idea | `idea-maker`, given the agreed idea in full | `idea.md` matches what was agreed |
| Draft | `script-writer` | |
| Fact-check | `fact-checker` | |
| Edit | `script-editor` | Read `final-script.md` against `factcheck.md` yourself: every required fix is in, and no claim is new. Then run `python3 "$wt/voice/check_script.py" "$wt/videos/NNN-slug"`: no errors, and every warning reworded or judged fine |
| Voice | `script-reader` | The total is 60 to 95 seconds |
| Visuals | `visual-creator` | The MP4 and thumbnail exist, and its frame checks passed |
| Post text | `post-writer` | |

Then tick the video off in the worktree's `videos/IDEAS.md`: add it under Made, and remove it from the
ideas if it was listed.

### When something goes wrong

Send it back to the stage that caused it, with the specific problem, and re-run the stages after it.

- **A new claim in the final script:** have `script-editor` remove it. If the script needs it, have
  `fact-checker` check it and add it to `factcheck.md`.
- **The script check finds awkward wording:** `script-editor`, with the check's output, then run the
  check again. Keep a warning only if every rewording is worse, and mention it in the final report.
- **Too long or too short, or a word is mispronounced:** `script-editor`, then the voice again.
- **The script asks for a scene the template can't draw:** `script-editor` rewrites that scene using a
  scene type that exists. Don't change the template mid-run.
- **Not enough memory for the voice:** another session may be using it. Wait for it to finish, and
  never stop a process this run didn't start.

Stop early only if the same problem survives two attempts, or the fact-check shows the agreed takeaway
itself is wrong. Say what's wrong, what's already made and what you'd do next. Never ship a claim that
failed its check to keep the run going.

## 3. Open the video

Once everything is done, open it:

```bash
open "$wt/videos/NNN-slug/NNN-slug.mp4"
```

Then report, briefly: the length, the title and description from `post.md`, and anything worth
watching for, such as claims cut by the fact-check, script-check warnings left in, wording shortened on screen or icons added.

Don't post it anywhere, and don't commit or open a PR until the author asks. They watch it first.
