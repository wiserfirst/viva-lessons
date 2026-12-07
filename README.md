# Shuttle Stars viva lessons

## What this is

These pages help a student prepare for a viva: a short oral exam where
teachers ask questions about a project the student built. The project is
Shuttle Stars, a Flask and SQLite progressive web app (PWA) for comparing
the top badminton singles players, made for a Year 12 Software Engineering
assessment task (Programming for the Web, 2026).

The 19 questions are copied word for word from the assessment notification,
which lists them as possible viva questions. So are the seven section titles
they are grouped under and the syllabus outcome codes (such as SE-12-02).
Two extra lessons cover likely follow-up questions, and the last one helps
with the 10 dot points (200 words at most) the student may bring in.

Every lesson is written around this one app, using its real code, data and
testing log. The app itself is in a separate private repository, so its
code is not included here.

The aim is understanding, not a script to learn by heart. Each lesson gives
the lines to say and explains how the app does it underneath, and quizzes
and a practise mode help the student explain their own work in their own
words. The pages speak to that student directly, which is why they say
"you" and count down to the viva date.

## How to use

Open `index.html` in a browser. No install or server is needed. Progress
ticks and your own dot points are saved in your browser.

The site is hosted on Netlify, linked to this repository: every push to
`main` deploys it. `netlify.toml` copies only the HTML pages and `assets/`
into `dist/`, so the Markdown files and the lesson template are not
published.

## How a lesson works

Every lesson page has the same parts, in this order:

- A short title (the same one used on the index, in the pager and in the
  lesson list), with the section title, the exact viva question and its
  outcome codes underneath. The meta line below it holds the lesson number,
  the time it takes and any note to the student.
- A court diagram: an inline SVG of a badminton court, with the browser on
  the left, the server on the right and the network as the net. Numbered
  markers match the steps.
- The Open all steps and Practise buttons, which work on both answers.
- Short answer: the student's whole answer in one go, following the steps
  in order. It is a fold, closed by default, because the step lines below
  hold the same sentences.
- Full answer: numbered steps. Each step's line is what to say out loud.
  The + button opens "How it works", with real code and real values from
  the app.
- New terms go in a yellow idea box inside the step where they are first
  needed, one or two per step at most. There is no separate background
  section.
- A general concept that several lessons rely on (for example key-value
  structures) goes in a green background idea box,
  `<aside class="idea background">`, with a "Recommended background" label
  in `<p class="idea-kind">`. Lessons 6, 12, 14 and 15 have one.
- They might also ask: other questions on the same topic, with links to the
  step that explains each one.
- Check yourself: a quiz with three options per question, shuffled on load.
  From lesson 2 on, one or two questions come from earlier lessons and are
  marked "From lesson N".
- Say it out loud: Practise mode blurs every answer line until you click
  it, delivery tips, and a tick box that adds a badge on the index page.
- A lesson list for moving between lessons: always open on the left on a
  wide screen, and opened with the Lessons button on a phone.

The lessons follow the sections and questions of the assessment
notification, with two changes so each lesson only builds on earlier ones:
the search walkthrough comes first in its section, and Core PWA
Considerations comes before Back-End Functionality. Later lessons link back
to earlier ones instead of teaching the same thing again.

## Files

- `index.html`: the lessons grouped by notification section, progress
  badges and a countdown to the viva.
- `NNNN-dash-case-name.html`: one lesson each. The number is the lesson's
  place in the course.
- `assets/lesson-template.html`: the starting point for a new lesson, with
  comments on what goes where.
- `assets/style.css`: the shared look for every page.
- `assets/lesson.js`: Open all steps, Practise mode, the quiz (shuffling and
  marking), progress ticks (saved in `localStorage` under
  `viva-lessons-done`, keyed by the four-digit lesson number) and the lesson
  list, built from the `LESSON_GROUPS` array.

## Rules for writing and editing lessons

These hold for people and for AI agents working on the lessons.

Voice:

- Short answer and Full answer are the student's own words, to say out loud
  in the first person. Nothing in them talks to the student. A general "you"
  as a speaker would use it is fine ("nothing remembers who you follow").
- Notes to the student go in the meta line, definitions in idea boxes, and
  delivery tips in "Say it out loud". The "How it works" panels may speak to
  the student.
- Write like a student's own notes: plain sentences, a basic level, every
  term explained. Answer only what the question asks, and link to the
  lesson that covers anything else.
- No em dashes, no all-caps labels and no arrow characters. Typed values and
  code names go in `<code>`.
- No real names of the student, school or teachers. Example people are
  called Sam.

Content:

- The questions, section titles and outcome codes are copied exactly from
  the assessment notification. Do not reword them.
- Check every claim against the app's code and testing log, and use real
  code and values. The app's own revision notes have known mistakes, so the
  code wins when they disagree.
- Where the student has written an answer, the short answer is his answer
  and each step line is one of its sentences, in order. Length is not a
  goal.
- Quiz questions have three options with the same number of words. The
  right one has `value="right"`, and each question has a `.why`
  explanation. A "From lesson N" question must come from an earlier lesson;
  lesson 1 has none.
- Every step has `id="step-N"`, so other pages can link to `#step-N`.

Structure:

- Keep the class names, because `assets/style.css` and `assets/lesson.js`
  depend on them. Put CSS that only one page needs in a small `<style>`
  block on that page, and change `assets/` only for things every lesson
  should share.
- A new lesson goes in `index.html` (with a `data-badge-for` badge), in
  `LESSON_GROUPS` in `assets/lesson.js`, and in the pager links of the
  lessons before and after it.
- Moving lessons means renaming files and updating every link, every
  "lesson N" mention (some are split across a line break), the "From lesson
  N" labels, the `data-done-lesson` and `data-badge-for` ids, the pagers,
  the index and `LESSON_GROUPS`. Moves often form a cycle (old 1 becomes 4,
  old 4 becomes 8, and so on), so renumber in one pass with a lookup table,
  not one find-and-replace at a time.

## Checking a change

- Look at each changed page at 375px and 1280px wide, in light and dark
  mode, with every step open: nothing scrolls sideways, the diagram is
  readable at 320px, the quiz marks answers and Practise mode blurs every
  answer line. Browser automation tools that refuse `file://` addresses can
  use `python3 -m http.server 8765` in this folder.
- Across all pages, check that every local link and `#step-N` anchor
  exists, that "lesson N" link text matches the lesson it points to, that
  every "From lesson N" is lower than its own lesson, that each quiz
  question has exactly one right answer, and that there are no em dashes or
  arrows.

## Status

- Lessons 1 to 21 have the current layout (buttons, Short answer, Full
  answer). Lessons 20 and 21 are follow-ups made of separate questions, so
  their Short answer has one box per topic.
- Lesson 22 (dot points) has its own layout and does not need a short
  answer.

## Web basics

`basics/` holds a second course, Web basics: short teaching lessons on
the ideas behind web apps like Shuttle Stars, grouped into units, with
their own index at `basics/index.html`. They do not use the viva
lesson layout described above. Their layout, diagram style, files and
the units still planned are in the Web basics section of `CLAUDE.md`.

## Credits

The lesson format is based on Matt Pocock's
[teach skill](https://github.com/mattpocock/skills).
