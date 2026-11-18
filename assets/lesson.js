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
})();
