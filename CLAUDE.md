# Working on the viva lessons

Read `README.md` first for page structure, rules and checks. This file
only adds what the README and code don't tell you.

## What matters most

- The viva is over (2 December 2026). The lessons are now for learning
  afterwards: his answer (short answer and step lines) and the "How it
  works" panels matter most. Update quiz and "Say it out loud" only
  where they'd be wrong.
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

## His answers

- The student's own written answers are in
  `~/Downloads/Software 1130.pdf` (newest; older copies have other
  names). Extract with `pdftotext -layout`.
- Where he answered, his answer is the short answer, and each step line
  is one of its sentences, in order. Keep his wording; fix only what is
  wrong. When the user pastes his wording for a step, do the same.
- Length is not a goal. A short answer may run to 250 words; that's why
  it is a closed `<details class="short-answer">` fold.
- Draft new or changed answers in chat first. The user edits them into
  his PDF, then asks for lesson updates.
- His style: short plain lines; define the thing, then say what it does
  in his app; walk through code one part at a time.
- Panel about 200 words plus one snippet of about 10 lines. Idea box
  about 80 words.

## Writing for him

- Plain words he would say himself. Define before use. Concrete
  pictures: phone contacts for key-value, name labels for the for loop,
  a paper worksheet for templates. He doesn't know "HTML forms" as a
  term.
- Describe CSS and code by what the user sees, not by property names.
- Spell out every step that matters ("goes straight to the server, and
  then what?"). He can't fill gaps himself.
- Keep browser and server apart. A server step has values, never
  "drop-downs" or other page parts.
- Avoid jargon he hasn't met: no "milestones" or "Git" in answers, no
  "Background Sync" (say what the service worker would do instead).
- One term per concept on every page, never synonyms: URL (not
  "address"), query string, dictionary, key, value, cache, saved page
  (not "saved copy"), fetch, function (never "method" for a Python
  function; "method" only for GET and POST), row, column (not "field" or
  "attribute"), list, template, server, browser, service worker, route,
  request.
- What `listPlayers()` returns is "players", never "list" (he doesn't
  yet see they're the same thing). In the template they're `content`.
- The cache key is "the request", and the cache finds it by its URL.
  Say that once per lesson where it comes up.
- Key-value structures are explained in a green "Recommended
  background" idea box (markup in README).

## Settled facts and choices

- Pressing Join offline: the service worker returns early for non-GET
  (`static/js/serviceworker.js`, fetch listener), so the browser sends
  the POST itself and shows its own page. For the installed app that is
  Chrome's "You're offline" page with the app's icon. The app's
  plain-text offline message is only for a GET with no saved page.
- Lesson 5 keeps his line "displayed in a column, row by row instead"
  on purpose.
- Lesson 8's main example is the template's for loop against a static
  page; the `listPlayers()` if-statements are the backup.
- Lesson 17 is his HTML validator story (a missing `<li>` on the About
  page). Lesson 18 is the menu at phone width. Lesson 19 is "Add me
  doesn't work offline".

## Sources

- App: `../AssignmentTask1`. Its `working_documents/viva_*.md` notes
  have known mistakes; ignore them.
- Testing log (`../AssignmentTask1/working_documents/testing_log.md`) is
  not complete. Where his story differs from it (the About page
  validator errors, for example), his story wins.
- "The tutorial" means the tutorial repo
  (`../Unit_1_Flask_PWA_Programming_For_The_Web`) plus the course
  handouts in `../material` (search, filter and sort, server-side
  rendering, and so on). Following them is expected. Don't credit what
  they supply as his own idea, but don't dig for credit either.

## Working with agents

- Never use Fable unless the user explicitly approves it. Writers and
  fixers run on Opus.
- Pilot one or two lessons before fanning out, unless the user says
  not to.
- One agent per lesson, editing only its own file. Brief it with:
  README, CLAUDE.md and the lesson to read; the app path; his answer
  verbatim; the term list; no em dashes; don't start a server, commit
  or write temp files. It reports changes, old to new step ids, incoming
  links (file:line, current, should be) and anything wrong against the
  app. The main session fixes links in other files.
- Lesson 22 summarises the other lessons, so update it last.
- Reviews: filter findings by "would this confuse him or make him say
  something wrong?" Drop credit, completeness and precision nitpicks.
  Bring the user a short list, not the full audit.

## Checks

- Cross-lesson check (no script file; run inline `python3 -I -c`):
  read every `*.html`, collect ids, and report any
  `href="NNNN-...#x"` with no such id, "lesson N, step M" text that
  doesn't match its href, "From lesson N" not lower than the page's own
  number, and em dashes.
- Browser checks need `python3 -m http.server 8765`, which the harness
  may block. Ask the user to run it rather than skipping the check
  silently. With `playwright-cli`, restart the browser after editing
  `assets/style.css`; it keeps the old stylesheet cached. Delete
  `.playwright-cli/` afterwards.

## Other decisions

- Lesson 22 (dot points) keeps its own layout.
- GitHub Pages is not wanted, despite the README's note on it.
