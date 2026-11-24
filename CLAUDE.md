# Working on the viva lessons

Read `README.md` first for page structure, rules and checks. This file
only adds what the README and code don't tell you.

## What matters most

- The goal is a beginner who understands his own app well enough to
  answer similar questions out loud. Plain, conversational, easy to
  picture beats complete, precise or perfectly credited.
- The lessons don't need to be perfect. Don't chase edge cases, exact
  credit or deep internals (he has little understanding of the service
  worker, for example).
- No theory he can't picture and nothing he'd have to compute. Round
  numbers to what a person would remember ("about a second", "the first
  few photos"), never "17 to 28 KB" or "1.2 seconds". Lesson 4 shows
  colour swatches instead of contrast ratios.

## Style target

- The student's own written answers are in `~/Downloads/Software.pdf`.
  Where he answered a question, follow his answer: keep his structure and
  points, fix only what is wrong, and smooth the wording. Don't replace
  it with ours.
- His style: short plain lines; define the thing, then say what it does
  in his app; walk through code one part at a time.
- Models: lessons 10 and 15 (PDF style), lesson 4 (made concrete after
  feedback).
- When the user pastes his wording for a step, keep it and only fix
  what is wrong.
- Size: 2 or 3 items per answer, about 5 to 7 steps, one idea per step.
  Short answer 75 to 100 words. Panel about 200 words plus one snippet
  of about 10 lines. Idea box about 80 words.

## Sources

- App: `../AssignmentTask1`. Its `working_documents/viva_*.md` notes
  have known mistakes; ignore them.
- Testing log (`../AssignmentTask1/working_documents/testing_log.md`) is
  not complete. A TODO row may be done but not logged yet (Lighthouse
  run by the student himself, for example), so don't add warnings
  that he hasn't done it.
- "The tutorial" means the tutorial repo
  (`../Unit_1_Flask_PWA_Programming_For_The_Web`) plus the course
  handouts in `../material` (search, filter and sort, server-side
  rendering, and so on). Following them is expected. Don't credit what
  they supply as his own idea, but don't dig for credit either.

## Working with agents

- Never use Fable unless the user explicitly approves it. Writers and
  fixers run on Opus.
- Pilot one or two lessons and get the user's verdict before fanning
  out.
- One agent per lesson, editing only its own file. It reports old to
  new step numbers and incoming links; the main session fixes links in
  other files and reruns the cross-lesson check.
- Reviews: filter findings by "would this confuse him or make him say
  something wrong?" Drop credit, completeness and precision nitpicks.
  Bring the user a short list, not the full audit.

## Other decisions

- Browser checks need `python3 -m http.server 8765`, which the harness
  may block. Ask the user to run it rather than skipping the check
  silently.
- Lesson 22 (dot points) keeps its own layout.
- GitHub Pages is not wanted, despite the README's note on it.
