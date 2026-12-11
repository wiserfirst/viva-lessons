# Programming for the Web Resources

## Knowledge

Course materials (in `../material`, relative to this repo):

- Slides: _Web Communication and Internet Infrastructure_
  Browser and server, IPv4, DNS, packets. Use for: the HTTP unit and
  anything about how data travels.
- Slides: _Inspecting Web Requests and Cookies_
  DevTools panels, status codes, stateless HTTP, cookie flow and
  attributes. Use for: requests, responses and cookies.
- Slides: _Securing the Web_
  Plain text, encryption, keys, HTTPS, certificates, hashes, digital
  signatures, authentication and authorisation. Use for: the Keeping
  the web safe unit.
- Slides: _Big Data & Web Architecture_
  Five Vs, three-layer architecture mapped to this PWA, CDNs, load
  balancers, data mining, metadata, streaming. Use for: the web at
  scale unit and the three layers of a web app.
- Homework sheets: _Task 1_ (web delivery steps and failures) and
  _Task 2_ (certificates, cookies, the canteen site security
  question). Past work, free to teach from.
- _Programming For Web - Student Booklet_
  Glossary, protocols and ports table, web design topics. Its PWA
  appendix uses Node and Express, not Flask: ignore that part.
- Handouts: _PWA Instruction Flask_, _SQLite3 Database (macOS)_,
  _Server-Side Rendering_, _Search, Filter and Sort_. The tutorial
  steps the app was built from.
- _HSC SWE AT1 2026 - Assessment Notification_ and _AT1 Project Clue
  Sheet_: what the assessment asked for.

HSC course documents and class work, in
`~/Dropbox/kenneth/Software Engineering/` (extract PDFs with
`pdftotext -layout`, Word files with `textutil -convert txt -stdout`):

- _HSC Software Engineering Scope and Sequence - 2027_: the school's
  week-by-week plan for Year 12. Use for: what he learns when.
- _NESA software engineering syllabus 11-12 (2022)_: the content for
  each Year 12 topic (Secure Software Architecture, Programming for
  the Web, Software Automation, Software Engineering Project). Use
  for: what a unit must cover.
- _software-engineering-HSC-course-specifications_: the exam's
  reference sheet. Exact notation for data flow diagrams, structure
  charts, data dictionaries, class diagrams, storyboards, decision
  trees, Gantt charts, process diaries, pseudocode and flowcharts,
  the SQL syntax (tables linked in WHERE, no JOIN), ORM, testing
  methods. Use for: exam-correct notation in any lesson.
- _Revision Question.docx_: the teacher's revision sheet of real 2025
  and 2026 HSC questions on Programming for the Web (networks, TLS,
  metadata, CSS, pseudocode, SQL with GROUP BY, ORM). Some answers
  are filled in. Use for: what the exam actually asks.
- _SQL_Questions.docx_ and _canteen.db_: the teacher's SQL worksheet
  and its database (five tables: Students, Suppliers, Items,
  Purchases, Purchase_Items), run in sqlime.org. He hasn't started
  it. Use for: SQL examples; never answer the worksheet in a lesson.

The app and the student's own words:

- `../AssignmentTask1`: the student's app. Real code for every
  example; the code wins over any notes. Its
  `working_documents/viva_*.md` notes have known mistakes.
- `../Unit_1_Flask_PWA_Programming_For_The_Web`: the tutorial repo.
- `~/Downloads/Software 1130.pdf`: the student's own viva answers
  (extract with `pdftotext -layout`). Use for: his level of language
  and what he does and doesn't understand.

Read-more pages used by the lessons:

- [MDN: How the web works](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works)
  Use for: request and response, for a beginner.
- [MDN: How does the internet work?](https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work)
  Use for: routers, networks, packets.
- [MDN: What is a URL?](https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL)
  Use for: the parts of a URL.
- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
  Use for: methods, headers, status codes.
- [MDN: Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)
  Use for: cookies and their attributes.
- [W3Schools: Python functions](https://www.w3schools.com/python/python_functions.asp),
  [lists](https://www.w3schools.com/python/python_lists.asp) and
  [dictionaries](https://www.w3schools.com/python/python_dictionaries.asp)
  Use for: beginner-level Python with small runnable examples.
- [Flask Quickstart](https://flask.palletsprojects.com/en/stable/quickstart/)
  Use for: routes, methods, `request`, rendering templates.
- [Python sqlite3 tutorial](https://docs.python.org/3/library/sqlite3.html#tutorial)
  Use for: connect, cursor, execute, fetchall, commit.

## Wisdom (Communities)

- His class and teacher. The learner is a school student, so no
  online communities are proposed.

## Gaps

- No beginner resource chosen yet for the Keeping the web safe,
  Writing secure code, front end and PWA, or web at scale units
  beyond the course slides and the syllabus.
