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

## Where things stand (11 December 2026)

- Built: Web basics lessons 1 to 17, in three units. The newest unit,
  Asking the database (b012 to b017), is SQL for the HSC, built
  because his class is revising SQL on `canteen.db` now.
- The viva (2 December 2026) is over. New lessons don't depend on the
  viva lessons at all.
- His class is in Term 4 of Year 12, finishing Programming for the
  Web (PWA test, then revision). The school's year plan is in
  `HSC Software Engineering Scope and Sequence - 2027.pdf` (see
  `RESOURCES.md`):
  - Term 1, 2027, weeks 1 to 9: Secure Software Architecture
    (designing, 2FA, security strategies, secure code, a project and
    topic test).
  - Term 1 weeks 10 and 11, into Term 2 week 4: the Software
    Engineering Project (assessed in Term 2 week 5).
  - Term 2: Software Automation (machine learning, regression in
    Python with classes), then an OOP recap.
  - Term 3: trials and HSC practice.

## Next up (drafts, need the user's approval)

1. Two units for Secure Software Architecture, lessons 18 to 28:
   - Keeping the web safe: b018 plain text and encryption (lock and
     unlock with a key); b019 HTTPS, TLS and certificates, plus each
     plain protocol and its locked version with ports (HTTP 80 and
     HTTPS 443, FTP 20/21 and SFTP 22, SMTP 25, POP3 110, IMAP 143,
     DNS 53); b020 hashing, salt, digital signatures; b021
     authentication (2FA), authorisation (roles, least access),
     accountability (logs); b022 confidentiality, integrity,
     availability, and why secure software matters.
   - Writing secure code: b023 security at each development step,
     users' skill levels, security by design (sandboxing) and privacy
     by design; b024 input validation, sanitisation, error handling,
     SQL injection and the `?` placeholder; b025 XSS (Jinja escapes
     it), CSRF (his Add me form has no token), unsafe redirects; b026
     sessions and stolen cookies, race conditions (two buyers, last
     ticket), exception handling; b027 code review, SAST and DAST in
     plain words, vulnerability assessment, penetration testing,
     hardening, breaches and disaster recovery, safe APIs, file and
     side-channel attacks; b028 teamwork, benefits to a business,
     social, ethical and legal issues.
2. A small fix to b003 (part 4 and Key words): TCP's acknowledgements
   ("got it") and checksums, which 2026 HSC question 21 asks for.
   Network basics are otherwise covered by b003; no new unit needed.
3. Maybe a short lesson on HSC pseudocode (BEGIN/END, IF/ENDIF,
   REPEAT/UNTIL, FOR/NEXT, subroutines). It's tested in the exams and
   no lesson covers it yet.
4. Later: a Planning a project unit for the Software Engineering
   Project (requirements, data types and data dictionaries, a warning
   that a data dictionary is not a Python dictionary, storyboards,
   data flow diagrams, structure charts, Waterfall, Agile and WAgile,
   Gantt charts, process diaries, testing types, rollout methods),
   using Shuttle Stars as the worked example. Classes and objects
   (class diagrams, Term 2 machine learning) would be its own unit.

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
