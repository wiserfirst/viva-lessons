// Shared behaviour for every lesson page and the index page.
// Everything is optional: if a part is missing from a page, it is skipped.

(function () {
  var STORE_KEY = "viva-lessons-done";

  // Progress is a per-browser convenience, so storage errors (private
  // windows, blocked storage) are ignored and the page still works.
  function loadDone() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveDone(done) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(done));
    } catch (e) {
      // Ignore: progress just won't be remembered.
    }
  }

  // "Open all steps" button: opens or closes every How it works panel.
  var openAll = document.querySelector("[data-open-all]");
  if (openAll) {
    openAll.addEventListener("click", function () {
      var panels = document.querySelectorAll(".how");
      var shouldOpen = openAll.getAttribute("aria-pressed") !== "true";
      panels.forEach(function (panel) {
        panel.open = shouldOpen;
      });
      openAll.setAttribute("aria-pressed", String(shouldOpen));
      openAll.textContent = shouldOpen ? "Close all steps" : "Open all steps";
    });
  }

  // "Practise" button: blurs every answer line. Click a line to reveal it.
  var practise = document.querySelector("[data-practise]");
  if (practise) {
    practise.addEventListener("click", function () {
      var on = !document.body.classList.contains("practice");
      document.body.classList.toggle("practice", on);
      practise.setAttribute("aria-pressed", String(on));
      document.querySelectorAll(".say").forEach(function (line) {
        line.classList.remove("revealed");
        if (on) {
          line.setAttribute("tabindex", "0");
          line.setAttribute("role", "button");
          line.setAttribute("aria-label", "Hidden answer line, press to reveal");
        } else {
          line.removeAttribute("tabindex");
          line.removeAttribute("role");
          line.removeAttribute("aria-label");
        }
      });
    });

    function reveal(line) {
      if (document.body.classList.contains("practice")) {
        line.classList.add("revealed");
        line.removeAttribute("aria-label");
      }
    }

    document.querySelectorAll(".say").forEach(function (line) {
      line.addEventListener("click", function () {
        reveal(line);
      });
      line.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          reveal(line);
        }
      });
    });
  }

  // Quiz. Each <fieldset> holds one question. The right option's input has
  // value="right". Options are shuffled on load so the right answer is not
  // always in the same place. One try per question, then the right answer
  // and the explanation (.why) are shown.
  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  // A page can have more than one quiz: the basics lessons put a one-question
  // quiz after each part. Each quiz keeps its own score.
  document.querySelectorAll(".quiz").forEach(function (quiz) {
    var questions = Array.prototype.slice.call(quiz.querySelectorAll("fieldset"));
    var score = quiz.querySelector(".quiz-score");
    var retry = quiz.querySelector("[data-quiz-retry]");

    function setUp() {
      questions.forEach(function (question) {
        var labels = Array.prototype.slice.call(question.querySelectorAll("label"));
        var why = question.querySelector(".why");
        shuffle(labels).forEach(function (label) {
          question.insertBefore(label, why);
          label.classList.remove("right", "wrong");
          var input = label.querySelector("input");
          input.checked = false;
          input.disabled = false;
        });
        if (why) {
          why.hidden = true;
        }
        delete question.dataset.answered;
      });
      if (score) {
        score.textContent = "";
      }
      if (retry) {
        retry.hidden = true;
      }
    }

    function updateScore() {
      var answered = questions.filter(function (q) {
        return q.dataset.answered;
      });
      if (answered.length < questions.length || !score) {
        return;
      }
      var right = answered.filter(function (q) {
        return q.dataset.answered === "right";
      }).length;
      score.textContent = "You got " + right + " out of " + questions.length + ".";
      if (retry) {
        retry.hidden = false;
      }
    }

    questions.forEach(function (question) {
      question.addEventListener("change", function (event) {
        var chosen = event.target;
        if (question.dataset.answered) {
          return;
        }
        question.dataset.answered = chosen.value === "right" ? "right" : "wrong";
        question.querySelectorAll("input").forEach(function (input) {
          input.disabled = true;
          if (input.value === "right") {
            input.closest("label").classList.add("right");
          }
        });
        if (chosen.value !== "right") {
          chosen.closest("label").classList.add("wrong");
        }
        var why = question.querySelector(".why");
        if (why) {
          why.hidden = false;
        }
        updateScore();
      });
    });

    if (retry) {
      retry.addEventListener("click", setUp);
    }
    setUp();
  });

  // "I can say this answer" tick box, saved per lesson.
  var check = document.querySelector("[data-done-lesson]");
  if (check) {
    var id = check.getAttribute("data-done-lesson");
    var done = loadDone();
    check.checked = Boolean(done[id]);
    check.addEventListener("change", function () {
      var latest = loadDone();
      latest[id] = check.checked;
      saveDone(latest);
    });
  }

  // Index page: show a badge next to each lesson that is ticked off.
  var badges = document.querySelectorAll("[data-badge-for]");
  if (badges.length) {
    var doneNow = loadDone();
    badges.forEach(function (badge) {
      badge.hidden = !doneNow[badge.getAttribute("data-badge-for")];
    });
  }

  // Lesson list: a sidebar on wide screens, and a drawer opened by a
  // "Lessons" button on phones. Keep this list in step with index.html
  // when a lesson is added or moved.
  var LESSON_GROUPS = [
    ["Concept, Planning & Rationale", [
      ["0001-problem-and-users.html", "What problem it solves, and for whom"],
      ["0002-why-a-pwa.html", "Why a PWA over a native app or website"]
    ]],
    ["Interface Design, Usability & Accessibility", [
      ["0003-layout-and-tasks.html", "UI layout and the main user tasks"],
      ["0004-accessibility.html", "Accessibility guidelines"],
      ["0005-small-screens-offline.html", "Usable on small screens and offline"]
    ]],
    ["Programming Structures & Code Organisation", [
      ["0006-search-click-to-screen.html", "One action (search) from click to pixels"],
      ["0007-code-structure.html", "Code structure for maintainability"],
      ["0008-algorithm-choice.html", "An algorithmic approach over a simpler one"]
    ]],
    ["Data Model, Database & Queries", [
      ["0009-data-schema.html", "Data schema: tables, fields, relationships"],
      ["0010-two-query-methods.html", "Two query methods and their SQL"]
    ]],
    ["Core PWA Considerations", [
      ["0011-manifest-install.html", "manifest.json and installability"],
      ["0012-service-worker-caching.html", "Service worker caching"],
      ["0013-performance.html", "Performance metrics and techniques"]
    ]],
    ["Back-End Functionality & Data Connections", [
      ["0014-request-and-cache-data.html", "How the front-end requests and caches data"],
      ["0015-fetch-fails-offline.html", "Fetch fails offline, reconcile when online"],
      ["0016-tools-and-libraries.html", "Tools and libraries, and why over alternatives"]
    ]],
    ["Testing & Evaluation", [
      ["0017-testing.html", "Tests performed and issues uncovered"],
      ["0018-refining-after-testing.html", "Iterative refinement from testing and feedback"],
      ["0019-biggest-trade-off.html", "Biggest trade-off, and what you'd do differently"]
    ]],
    ["Follow-up questions", [
      ["0020-security.html", "Keeping users and their data safe"],
      ["0021-beyond-the-app.html", "Privacy, growing bigger, version control"]
    ]],
    ["Before the viva", [
      ["0022-dot-points.html", "Your 10 dot points"]
    ]]
  ];

  // The basics lessons live in basics/ and have their own list. Their file
  // names start with b001, b002 and so on, so the first four characters
  // stay a unique progress key.
  var BASICS_GROUPS = [
    ["How HTTP works", [
      ["b001-request-and-response.html", "Request and response"],
      ["b002-the-url.html", "The URL, part by part"],
      ["b003-across-the-net.html", "The journey across the net"],
      ["b004-inside-the-message.html", "Inside a request and a response"],
      ["b005-http-forgets-you.html", "HTTP forgets you: cookies"]
    ]],
    ["Inside the server", [
      ["b006-functions.html", "Functions"],
      ["b007-lists-and-tuples.html", "Lists and tuples"],
      ["b008-dictionaries.html", "Dictionaries"],
      ["b009-flask-routes.html", "Flask routes"],
      ["b010-templates.html", "Templates with Jinja"],
      ["b011-python-and-sqlite.html", "Python talks to SQLite"]
    ]],
    ["Asking the database", [
      ["b012-tables-and-keys.html", "Tables and keys"],
      ["b013-pick-columns-and-rows.html", "Pick the columns, pick the rows"],
      ["b014-sort-rename-calculate.html", "Sort, rename and calculate"],
      ["b015-two-tables.html", "Using two tables at once"],
      ["b016-counting-and-totals.html", "Counting and totals"],
      ["b017-building-a-query.html", "Building a query step by step"]
    ]]
  ];

  var inBasics = /\/basics\/[^\/]*$/.test(location.pathname);
  var groups = inBasics ? BASICS_GROUPS : LESSON_GROUPS;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  // Only lesson pages (files named in LESSON_GROUPS) get the list. The index
  // page is the list itself. Netlify serves pages without ".html", so add it
  // back before comparing.
  var here = location.pathname.split("/").pop().replace(/\.html$/, "") + ".html";
  var isLesson = groups.some(function (group) {
    return group[1].some(function (lesson) {
      return lesson[0] === here;
    });
  });
  if (isLesson) {
    var doneLessons = loadDone();

    var nav = el("nav", "lesson-nav");
    nav.id = "lesson-nav";
    nav.setAttribute("aria-label", "Lessons");

    var navTop = el("div", "lesson-nav-top");
    var home = el("a", "lesson-nav-home", inBasics ? "Back to Web basics" : "Back to index");
    // Basics lessons go back to their own index, basics/index.html.
    home.href = "index.html";
    var closeButton = el("button", "lesson-nav-close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close the lesson list");
    navTop.appendChild(home);
    navTop.appendChild(closeButton);
    nav.appendChild(navTop);

    var count = 0;
    var current = null;
    groups.forEach(function (group, groupIndex) {
      var label = el("p", "lesson-nav-group", group[0]);
      label.id = "lesson-nav-group-" + groupIndex;
      var list = el("ol", "lesson-nav-list");
      list.setAttribute("aria-labelledby", label.id);
      group[1].forEach(function (lesson) {
        count += 1;
        var link = el("a");
        link.href = lesson[0];
        link.appendChild(el("span", "lesson-nav-num", String(count)));
        link.appendChild(el("span", "lesson-nav-title", lesson[1]));
        if (doneLessons[lesson[0].slice(0, 4)]) {
          var mark = el("span", "lesson-nav-done");
          mark.appendChild(el("span", "visually-hidden", "(ticked off)"));
          link.appendChild(mark);
        }
        if (lesson[0] === here) {
          link.setAttribute("aria-current", "page");
          current = link;
        }
        var item = el("li");
        item.appendChild(link);
        list.appendChild(item);
      });
      nav.appendChild(label);
      nav.appendChild(list);
    });

    // A sidebar icon: a window with its left panel filled in.
    var toggle = el("button", "lesson-nav-toggle");
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Lesson list");
    toggle.setAttribute("aria-controls", "lesson-nav");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="4" y="5" width="6" height="14" rx="1" fill="currentColor"/>' +
      "</svg>";
    var backdrop = el("div", "lesson-nav-backdrop");
    backdrop.hidden = true;

    // Body order: nav, backdrop, toggle, then the page.
    document.body.insertBefore(toggle, document.body.firstChild);
    document.body.insertBefore(backdrop, document.body.firstChild);
    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add("has-lesson-nav");

    // Start with the current lesson in the middle of the list.
    if (current) {
      nav.scrollTop = current.offsetTop - nav.clientHeight / 2;
    }

    var setOpen = function (open) {
      document.body.classList.toggle("lesson-nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      backdrop.hidden = !open;
      if (open) {
        (current || home).focus();
      } else {
        toggle.focus();
      }
    };

    toggle.addEventListener("click", function () {
      setOpen(true);
    });
    closeButton.addEventListener("click", function () {
      setOpen(false);
    });
    backdrop.addEventListener("click", function () {
      setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.body.classList.contains("lesson-nav-open")) {
        setOpen(false);
      }
    });
  }
})();
