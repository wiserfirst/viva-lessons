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

## Web basics (`basics/`)

A second course, separate from the viva lessons. Everything above
about voice, plain words and one term per concept still applies.
Everything above about viva questions, his answers and the lesson
layout does not.

### What it is for

- It teaches the ideas behind web apps like Shuttle Stars, from
  scratch, for a beginner with a short attention span. No lesson
  answers a viva question.
- Never use the viva layout here: no viva question, Short answer,
  Full answer, "They might also ask", Practise mode, `.say` lines or
  "How it works" folds. A first attempt copied it and was rejected.
- Pages talk to him as "you". Teach with the best explanation for a
  beginner, whatever it is. The slides and the past Task 1 and Task 2
  sheets in `../material` are fair game to teach from.
- `/teach` workspace files (`MISSION.md`, `NOTES.md`,
  `RESOURCES.md`, `learning-records/`) sit at this repo's root. His
  gaps are in `learning-records/`. Dictionaries were the hardest idea
  for him, so they get the most care.

### A lesson

- `basics/b001-request-and-response.html` and
  `basics/b003-across-the-net.html` are the models. Copy them.
- Header: `h1`, a one-line `.hook`, a `.meta` line ("Lesson N of Web
  basics, in the X unit. About 5 minutes, in N short parts."). Unit 1
  says "Lesson N of How HTTP works".
- Three to five numbered `.part` sections. Each has a few plain
  sentences, an `.in-app` box with real code from the app, sometimes a
  `.try` box (a task under a minute), an `.idea` box only for a new
  term, and a quick check (`<div class="quiz quick">` with one
  fieldset).
- Then Key words (`dl.keywords`), a 4-question end quiz with one or
  two "From lesson N" questions, the "I get this lesson" tick
  (`data-done-lesson="bNNN"`), and the footer: Read more, "Stuck on
  something?", the pager.
- One to three interactive bits per lesson. Shared widgets and
  animation helpers are in `basics/basics.js`. Anything used by one
  page only goes in that page's `<style>` and inline `<script>`.
- Quiz rules are the same as the viva lessons (three options, same
  word count, one `value="right"`, a `.why` each).

### Diagrams

- Plain network diagrams on a light panel (`figure.diagram`), like
  the course slides. The icon set is listed at the top of the Diagrams
  section in `basics/basics.css`: laptop browser, server box, Internet
  cloud, envelope with a gold flap, address book, database cylinder,
  code card.
- Colours only through the `d-*` paint classes, never hard-coded, so
  light and dark mode both work. A paint class on a group reaches the
  text inside it.
- No badminton court, net, rally or shuttle imagery. The user found
  it confusing for teaching.
- SVG text at least 16 in a 640-wide viewBox. On a phone that is
  about 9px. Accepted, so don't chase it.

### Files and numbering

- `basics/index.html` lists the units, with a done count per unit.
  The main `index.html` only links to it.
- Lessons are `basics/bNNN-name.html`, numbered across units (the
  sidebar keeps counting), so unit 2 starts at `b006`. The progress
  key is the first four characters, in the same `localStorage` entry
  as the viva lessons.
- Adding a lesson: add it to `BASICS_GROUPS` in `assets/lesson.js`,
  add a list item (with `data-badge-for`) inside its unit's
  `data-unit` list on `basics/index.html`, and update the pagers of
  the lessons before and after it. A new unit gets a new group in
  `BASICS_GROUPS` and a new `h2` plus list (with `data-unit` and a
  matching `data-unit-count`) on the index.
- `netlify.toml` copies `basics/` into the site.

### Units

- Done: How HTTP works (lessons 1 to 5), Inside the server (lessons
  6 to 11) and Asking the database (lessons 12 to 17).
- Asking the database: SQL in the HSC syntax only (SELECT, FROM,
  WHERE, GROUP BY, ORDER BY, AS, the five functions). Two tables are
  linked in `WHERE` ("the match"), never with `JOIN`, as in the course
  specifications; avoid the word "join" in prose too. Examples use
  the class's `canteen.db` (`~/Dropbox/kenneth/Software Engineering/`),
  in the main text or in boxes labelled "In canteen.db". Every query
  shown was run against the real data. Lessons never answer the
  teacher's `SQL_Questions.docx`; they point to its question numbers.
  HSC past questions show their answer in a closed "Check your answer"
  fold.
- Planned, in this order (the first two follow Secure Software
  Architecture, Term 1 2027; their lesson lists are drafts in
  `NOTES.md`, not yet approved):
  1. Keeping the web safe (lessons 18 to 22): plain text and
     encryption, symmetric and asymmetric, HTTPS and TLS,
     certificates and digital signatures, protocols and their ports,
     hashing and salting passwords, authentication, authorisation and
     accountability, confidentiality, integrity and availability.
  2. Writing secure code (lessons 23 to 28): the rest of Secure
     Software Architecture (see `NOTES.md`).
  3. The front end and PWAs: JavaScript in the browser; storing data
     in the browser (JavaScript arrays, JSON, localStorage, the cache
     as key-value); what makes a PWA; the three layers of a web app.
  4. The web at scale: big data and the five Vs; CDNs, load
     balancers, distributed databases and the cloud; metadata, data
     mining and streaming. HSC revision questions test this now, so
     it may move up.
- A "speed round" (quick-fire questions until the first wrong answer)
  per unit is planned but not built. Ask before building it.
- Left out on purpose: accessibility (viva lesson 4).
- New lessons stand on their own: no links to or reliance on the viva
  lessons.
- Present a unit's lesson plan in chat and get approval before
  writing any lesson.

### Building and checking

- Writers run on Opus, one per lesson, in parallel. Brief each with:
  the model lessons, `basics.css`, `basics.js`, `assets/lesson.js`;
  "don't use the README's viva layout"; the whole unit outline, so
  lessons don't re-teach each other (link to other lessons in the
  unit by file name only); the app path; his gaps; the writing rules;
  `node --check` on inline scripts; no server, commits or temp files.
  The app's code wins over the outline.
- Then check every page in a browser before committing. The harness
  blocks agents from starting a server, so ask the user to run
  `python3 -m http.server 8765 --directory <this repo>`. Checkers use
  `playwright-cli` with their own `-s=<name>` session: play every
  animation and game to the end, at 1280px light and 375px dark, and
  check that nothing scrolls sideways. They fix bugs in their own
  pages and report problems in shared files to the main session.
- Commit straight to `main`. Netlify deploys every push.
