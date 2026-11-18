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

  var quiz = document.querySelector(".quiz");
  if (quiz) {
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
  }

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
      ["0001-problem-and-users.html", "The problem and who it's for"],
      ["0002-why-a-pwa.html", "Why a PWA"]
    ]],
    ["Interface Design, Usability & Accessibility", [
      ["0003-layout-and-tasks.html", "The layout and main tasks"],
      ["0004-accessibility.html", "Accessibility guidelines"],
      ["0005-small-screens-offline.html", "Small screens and offline"]
    ]],
    ["Programming Structures & Code Organisation", [
      ["0006-search-click-to-screen.html", "One search, from click to screen"],
      ["0007-code-structure.html", "How the code is organised"],
      ["0008-algorithm-choice.html", "Building the query step by step"]
    ]],
    ["Data Model, Database & Queries", [
      ["0009-data-schema.html", "Your data schema"],
      ["0010-two-query-methods.html", "Two ways to query"]
    ]],
    ["Core PWA Considerations", [
      ["0011-manifest-install.html", "The manifest and installing"],
      ["0012-service-worker-caching.html", "How the service worker caches"],
      ["0013-performance.html", "Making it fast"]
    ]],
    ["Back-End Functionality & Data Connections", [
      ["0014-request-and-cache-data.html", "Requesting and caching data"],
      ["0015-fetch-fails-offline.html", "When a fetch fails offline"],
      ["0016-tools-and-libraries.html", "Tools and libraries"]
    ]],
    ["Testing & Evaluation", [
      ["0017-testing.html", "Testing and what it found"],
      ["0018-refining-after-testing.html", "Changes after testing"],
      ["0019-biggest-trade-off.html", "The biggest trade-off"]
    ]],
    ["Follow-up questions", [
      ["0020-security.html", "Keeping it safe"],
      ["0021-beyond-the-app.html", "Beyond the app"]
    ]],
    ["Before the viva", [
      ["0022-dot-points.html", "Your dot points"]
    ]]
  ];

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

  // Only lesson pages get the list: they have an "All lessons" link at the
  // top. The index page is the list itself.
  var back = document.querySelector(".lesson-head .back");
  if (back) {
    var here = location.pathname.split("/").pop();
    var doneLessons = loadDone();

    var nav = el("nav", "lesson-nav");
    nav.id = "lesson-nav";
    nav.setAttribute("aria-label", "Lessons");

    var navTop = el("div", "lesson-nav-top");
    var home = el("a", "lesson-nav-home", "All lessons");
    home.href = "index.html";
    var closeButton = el("button", "lesson-nav-close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close the lesson list");
    navTop.appendChild(home);
    navTop.appendChild(closeButton);
    nav.appendChild(navTop);

    var count = 0;
    var current = null;
    LESSON_GROUPS.forEach(function (group, groupIndex) {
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

    var toggle = el("button", "lesson-nav-toggle", "Lessons");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", "lesson-nav");
    toggle.setAttribute("aria-expanded", "false");
    back.insertAdjacentElement("afterend", toggle);

    var backdrop = el("div", "lesson-nav-backdrop");
    backdrop.hidden = true;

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
