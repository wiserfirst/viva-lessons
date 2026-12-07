// Interactive parts of the basics lessons. Load it before a page's own
// script, after ../assets/lesson.js (which does the quizzes, the tick box
// and the lesson list). Every part is optional: a page only gets what its
// markup asks for.

(function () {
  var reduced = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function toArray(list) {
    return Array.prototype.slice.call(list);
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  // ---------- Animation helpers, used by each page's own script ----------

  // With reduced motion on, every wait and move finishes at once, so the
  // story still plays out but nothing slides across the screen.
  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, reduced ? 0 : ms);
    });
  }

  // Calls draw(t) with t going from 0 to 1 over ms milliseconds, eased so
  // it starts and stops gently.
  function animate(ms, draw) {
    return new Promise(function (resolve) {
      if (reduced || ms <= 0) {
        draw(1);
        resolve();
        return;
      }
      var start = null;
      function frame(now) {
        if (start === null) {
          start = now;
        }
        var t = Math.min((now - start) / ms, 1);
        var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        draw(eased);
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          resolve();
        }
      }
      requestAnimationFrame(frame);
    });
  }

  function place(el, x, y) {
    el.setAttribute("transform", "translate(" + x + " " + y + ")");
  }

  // Moves an SVG element in a straight line.
  function move(el, x1, y1, x2, y2, ms) {
    return animate(ms, function (t) {
      place(el, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
    });
  }

  // Moves an SVG element along a curve that bends towards (cx, cy).
  function moveCurve(el, x1, y1, cx, cy, x2, y2, ms) {
    return animate(ms, function (t) {
      var a = (1 - t) * (1 - t);
      var b = 2 * (1 - t) * t;
      var c = t * t;
      place(el, a * x1 + b * cx + c * x2, a * y1 + b * cy + c * y2);
    });
  }

  function show(el, on) {
    el.style.opacity = on ? "1" : "0";
  }

  // A button that plays an animation. It can't be pressed again until the
  // animation has finished.
  function playButton(button, play, againText) {
    button.addEventListener("click", function () {
      if (button.disabled) {
        return;
      }
      button.disabled = true;
      Promise.resolve(play()).then(function () {
        button.disabled = false;
        if (againText) {
          button.textContent = againText;
        }
      });
    });
  }

  window.Basics = {
    reduced: reduced,
    wait: wait,
    animate: animate,
    place: place,
    move: move,
    moveCurve: moveCurve,
    show: show,
    playButton: playButton
  };

  // ---------- Sorting game ----------
  // <div data-sort-game> holds a <ul class="sort-game">. Each <li> has
  // data-answer, a .sort-job, buttons with data-pick and a hidden .why.

  document.querySelectorAll("[data-sort-game]").forEach(function (game) {
    var list = game.querySelector(".sort-game");
    var items = toArray(list.children);
    var score = game.querySelector(".game-score");
    var retry = game.querySelector("[data-game-retry]");

    function setUp() {
      shuffle(items).forEach(function (item) {
        list.appendChild(item);
        item.classList.remove("right", "wrong");
        delete item.dataset.done;
        item.querySelectorAll("button").forEach(function (button) {
          button.disabled = false;
          button.classList.remove("picked");
        });
        item.querySelector(".why").hidden = true;
      });
      score.textContent = "";
      retry.hidden = true;
    }

    list.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-pick]");
      if (!button) {
        return;
      }
      var item = button.closest("li");
      if (item.dataset.done) {
        return;
      }
      var right = button.dataset.pick === item.dataset.answer;
      item.dataset.done = right ? "right" : "wrong";
      item.classList.add(right ? "right" : "wrong");
      button.classList.add("picked");
      item.querySelectorAll("button").forEach(function (b) {
        b.disabled = true;
      });
      item.querySelector(".why").hidden = false;

      var done = items.filter(function (i) {
        return i.dataset.done;
      });
      if (done.length === items.length) {
        var rightCount = done.filter(function (i) {
          return i.dataset.done === "right";
        }).length;
        score.textContent = "You sorted " + rightCount + " out of " + items.length + " right.";
        retry.hidden = false;
      }
    });

    retry.addEventListener("click", setUp);
    setUp();
  });

  // ---------- Order game ----------
  // <div data-order-game> holds an empty <ol class="order-done">, a
  // <ul class="order-pool"> of buttons with data-step (1, 2, 3...), a
  // .order-hint and a retry button. Tap the steps in order.

  document.querySelectorAll("[data-order-game]").forEach(function (game) {
    var doneList = game.querySelector(".order-done");
    var pool = game.querySelector(".order-pool");
    var hint = game.querySelector(".order-hint");
    var retry = game.querySelector("[data-game-retry]");
    var original = pool.innerHTML;
    var total = pool.querySelectorAll("button").length;
    var next = 1;
    var misses = 0;

    function setUp() {
      pool.innerHTML = original;
      shuffle(toArray(pool.children)).forEach(function (item) {
        pool.appendChild(item);
      });
      doneList.innerHTML = "";
      hint.textContent = "";
      retry.hidden = true;
      next = 1;
      misses = 0;
    }

    pool.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-step]");
      if (!button) {
        return;
      }
      if (Number(button.dataset.step) === next) {
        // Copy the step's own nodes, so code in it keeps its code font.
        var item = document.createElement("li");
        toArray(button.childNodes).forEach(function (node) {
          item.appendChild(node.cloneNode(true));
        });
        doneList.appendChild(item);
        button.closest("li").remove();
        next += 1;
        hint.textContent = "";
        if (next > total) {
          hint.textContent = misses === 0 ?
            "All in order, with no wrong taps. Nice work!" :
            "All in order. You had " + misses + " wrong " + (misses === 1 ? "tap" : "taps") + " on the way.";
          retry.hidden = false;
        }
      } else {
        misses += 1;
        button.classList.add("nope");
        hint.textContent = game.dataset.hint || "Not yet. What has to happen before that?";
        setTimeout(function () {
          button.classList.remove("nope");
        }, 700);
      }
    });

    retry.addEventListener("click", setUp);
    setUp();
  });

  // ---------- Phone contacts (DNS) ----------
  // <div data-phone> holds a .phone-list of buttons with data-ip (empty
  // for a name that isn't found) and a .phone-answer.

  document.querySelectorAll("[data-phone]").forEach(function (phone) {
    var answer = phone.querySelector(".phone-answer");
    var buttons = toArray(phone.querySelectorAll(".phone-list button"));

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () {
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === button));
        });
        var name = button.textContent.trim();
        var ip = button.dataset.ip;
        answer.textContent = "";
        if (ip) {
          answer.classList.remove("missing");
          answer.appendChild(document.createTextNode(name + " has the IP address "));
          var strong = document.createElement("strong");
          strong.textContent = ip;
          answer.appendChild(strong);
          answer.appendChild(document.createTextNode(". Now the browser knows where to send its request."));
        } else {
          answer.classList.add("missing");
          answer.textContent = "No IP address found for " + name + ". The browser has nowhere to send the request, so Chrome shows \"This site can't be reached\".";
        }
      });
    });
  });
})();
