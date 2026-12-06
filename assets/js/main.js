(function () {
  var rootEl = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* theme */
  var themeBtn = document.getElementById("theme-toggle");
  var mqDark = window.matchMedia("(prefers-color-scheme: dark)");
  function effectiveTheme() {
    var a = rootEl.getAttribute("data-theme");
    if (a === "dark" || a === "light") return a;
    return mqDark.matches ? "dark" : "light";
  }
  function syncThemeBtn() {
    if (!themeBtn) return;
    var cur = effectiveTheme();
    var next = cur === "dark" ? "light" : "dark";
    var moon = themeBtn.querySelector(".icon-moon");
    var sun = themeBtn.querySelector(".icon-sun");
    var label = themeBtn.querySelector(".theme-toggle-text");
    if (moon) moon.style.display = cur === "dark" ? "none" : "";
    if (sun) sun.style.display = cur === "dark" ? "" : "none";
    if (label) label.textContent = next === "dark" ? "Dark" : "Light";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " mode");
    themeBtn.setAttribute("title", "Switch to " + next + " mode");
    themeBtn.setAttribute("aria-pressed", cur === "dark" ? "true" : "false");
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      rootEl.setAttribute(
        "data-theme",
        effectiveTheme() === "dark" ? "light" : "dark",
      );
      syncThemeBtn();
      burst(innerWidth / 2, 80);
    });
    var osc = function () {
      if (!rootEl.hasAttribute("data-theme")) syncThemeBtn();
    };
    if (mqDark.addEventListener) mqDark.addEventListener("change", osc);
    syncThemeBtn();
  }

  /* hero name letters */
  var h1 = document.getElementById("hero-name");
  if (h1) {
    var idx = 0;
    function wrapText(node) {
      var out = document.createDocumentFragment();
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split("").forEach(function (c) {
            if (c === " ") {
              out.appendChild(document.createTextNode(" "));
            } else {
              var s = document.createElement("span");
              s.className = "ch";
              s.style.setProperty("--i", idx++);
              s.textContent = c;
              out.appendChild(s);
            }
          });
        } else if (n.nodeType === 1) {
          var clone = n.cloneNode(false);
          clone.appendChild(wrapText(n));
          out.appendChild(clone);
        }
      });
      return out;
    }
    h1.innerHTML = "";
    h1.appendChild(wrapTextFromString());
    function wrapTextFromString() {
      var frag = document.createDocumentFragment();
      ["Chaitanya", "Muvvala"].forEach(function (word, wi) {
        var w = document.createElement("span");
        w.className = "word";
        word.split("").forEach(function (c) {
          var s = document.createElement("span");
          s.className = "ch";
          s.style.setProperty("--i", idx++);
          s.textContent = c;
          w.appendChild(s);
        });
        frag.appendChild(w);
        if (wi === 0) frag.appendChild(document.createElement("br"));
      });
      var dot = document.createElement("span");
      dot.className = "accent";
      dot.textContent = ".";
      frag.appendChild(dot);
      return frag;
    }
  }

  /* duplicate tickers */
  ["ticker", "marquee"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML += el.innerHTML;
  });

  /* reveal */
  var items = document.querySelectorAll(".rv");
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px 10% 0px" },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }
  document.querySelectorAll(".sec-head").forEach(function (h) {
    if (!reduced && "IntersectionObserver" in window) {
      var o = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) {
              h.classList.add("in");
              o.disconnect();
            }
          });
        },
        { threshold: 0.4 },
      );
      o.observe(h);
    } else h.classList.add("in");
  });

  /* counters */
  function countUp(el) {
    var t = parseInt(el.getAttribute("data-count"), 10);
    if (reduced) {
      el.textContent = t;
      return;
    }
    var st = null;
    function step(ts) {
      if (!st) st = ts;
      var p = Math.min((ts - st) / 1200, 1);
      el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          countUp(e.target);
          cio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll("[data-count]").forEach(function (el) {
    cio.observe(el);
  });

  /* rotating role: whole phrases fade-swap, so the text is never cut off mid-word */
  var roles = [
    "Software Engineer",
    "Front-End Developer",
    "Building AI-powered products",
  ];
  var typer = document.getElementById("typer");
  if (typer && !reduced) {
    var pill = typer.parentElement;
    var ri = 0;
    setInterval(function () {
      pill.classList.add("swap");
      setTimeout(function () {
        ri = (ri + 1) % roles.length;
        typer.textContent = roles[ri];
        pill.classList.remove("swap");
      }, 300);
    }, 3400);
  }

  /* score bars: start at 0 in JS only, grow when the flow scrolls into view */
  var fills = document.querySelectorAll(".score-fill");
  if (fills.length && !reduced && "IntersectionObserver" in window) {
    fills.forEach(function (f) {
      f.style.width = "0";
    });
    var flowEl = document.querySelector(".flow");
    if (flowEl) {
      var fio = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) {
              fills.forEach(function (f) {
                f.style.width = f.classList.contains("after")
                  ? "75%"
                  : "56.25%";
              });
              fio.disconnect();
            }
          });
        },
        { threshold: 0.3 },
      );
      fio.observe(flowEl);
    }
  }

  /* basketo video autoplay on view */
  var bvid = document.getElementById("basketo-video");
  if (bvid) {
    bvid.muted = true;
    bvid.defaultMuted = true;
    var tryPlay = function () {
      try {
        var p = bvid.play();
        if (p && p.catch) p.catch(function () { });
      } catch (e) { }
    };
    if (!reduced && "IntersectionObserver" in window) {
      var vio = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) tryPlay();
            else bvid.pause();
          });
        },
        { threshold: 0.35 },
      );
      vio.observe(bvid);
    }
    var bsrc = bvid.querySelector("source");
    var fail = function () {
      var cap = document.getElementById("basketo-cap");
      if (cap)
        cap.textContent =
          "Screen recording could not be loaded here · home → create → explore → detail → connect wallet";
    };
    if (bsrc) bsrc.addEventListener("error", fail);
    bvid.addEventListener("error", fail);
  }

  /* progress + toTop + glow */
  var prog = document.getElementById("progress"),
    toTop = document.getElementById("toTop"),
    glow = document.getElementById("glow");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  if (glow && !reduced) {
    addEventListener(
      "pointermove",
      function (e) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      },
      { passive: true },
    );
  }

  /* tilt + glow tracking */
  if (!reduced && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        card.style.transform =
          "perspective(900px) rotateY(" +
          (x - 0.5) * 5 +
          "deg) rotateX(" +
          (0.5 - y) * 5 +
          "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform =
          "translate(" +
          (e.clientX - r.left - r.width / 2) * 0.18 +
          "px," +
          (e.clientY - r.top - r.height / 2) * 0.28 +
          "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* confetti burst on hero button / theme click */
  function burst(x, y) {
    if (reduced) return;
    var colors = ["#ff4d2e", "#ffb020", "#2ee6b8", "#ff6a9d", "#a29bfe"];
    for (var i = 0; i < 22; i++) {
      var p = document.createElement("span");
      var s = 6 + Math.random() * 7;
      p.style.cssText =
        "position:fixed;z-index:99;pointer-events:none;width:" +
        s +
        "px;height:" +
        s +
        "px;border-radius:" +
        (Math.random() > 0.5 ? "50%" : "2px") +
        ";background:" +
        colors[i % colors.length] +
        ";left:" +
        x +
        "px;top:" +
        y +
        "px";
      document.body.appendChild(p);
      var a = Math.random() * Math.PI * 2,
        d = 70 + Math.random() * 130,
        dx = Math.cos(a) * d,
        dy = Math.sin(a) * d - 50;
      p.animate(
        [
          { transform: "translate(0,0) rotate(0)", opacity: 1 },
          {
            transform:
              "translate(" +
              dx +
              "px," +
              (dy + 150) +
              "px) rotate(" +
              Math.random() * 360 +
              "deg)",
            opacity: 0,
          },
        ],
        {
          duration: 800 + Math.random() * 400,
          easing: "cubic-bezier(.2,.8,.3,1)",
        },
      ).onfinish = (function (el) {
        return function () {
          el.remove();
        };
      })(p);
    }
  }
  document.querySelectorAll(".hero-cta .btn").forEach(function (b) {
    b.addEventListener("click", function (e) {
      burst(e.clientX, e.clientY);
    });
  });

  /* particles canvas */
  var cv = document.getElementById("particles");
  if (cv && !reduced) {
    var ctx = cv.getContext("2d");
    var W,
      H,
      ps = [];
    var cols = ["#ff4d2e", "#ffb020", "#009e7e", "#e8437a", "#6c5ce7"];
    function size() {
      W = cv.width = cv.offsetWidth;
      H = cv.height = cv.offsetHeight;
    }
    size();
    addEventListener("resize", size);
    for (var i = 0; i < 46; i++) {
      ps.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.5 + Math.random() * 3.2,
        vx: (Math.random() - 0.5) * 0.0007,
        vy: -0.0003 - Math.random() * 0.0007,
        c: cols[i % cols.length],
        o: 0.35 + Math.random() * 0.5,
      });
    }
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        ctx.globalAlpha = p.o;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, 7);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    })();
  }
})();
