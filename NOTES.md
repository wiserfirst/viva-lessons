# Notes for /teach

## This workspace is laid out differently

- Read `CLAUDE.md` first, especially its Web basics section, and
  `README.md`. They describe the site, its rules and how lessons are
  built and checked.
- New lessons go in `basics/` as `bNNN-name.html` (Web basics),
  listed on `basics/index.html`. Never create a `lessons/` folder or
  use `0001-` numbering: the root `00NN-*.html` files are the finished
  viva lessons, a different course.
- Shared components live in `basics/basics.css` and `basics/basics.js`
  (plus `assets/style.css` and `assets/lesson.js`, shared with the
  viva lessons), not in a new `assets/` set.
- Each lesson's Key words section is the glossary for now. There are
  no separate reference documents yet.
- The learner's progress is ticked off in his browser, not recorded
  here. Learning records hold what is known about his understanding.

## Who is who

- The user running `/teach` builds the lessons. The learner is a Year
  12 student (call him "the student"; example person in lessons:
  Sam). Lessons talk to the student as "you".

## How the user likes to work

- Present a plan, or a unit's lesson list, in chat and wait for
  approval before building anything.
- Teach with whatever explanation works best for a beginner. Past
  homework sheets and course slides are fair game.
- Plain network diagrams, not themed backgrounds.
- Fun and hands-on: animations, small games, quick checks.
