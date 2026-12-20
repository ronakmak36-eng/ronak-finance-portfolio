/* Ronak portfolio — GSAP animations
   Needs: gsap.min.js, ScrollTrigger.min.js (load before this file) */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return; // keep the site fully static for people who ask for less motion

  var h1 = document.querySelector("h1");
  var ink = h1 ? getComputedStyle(h1).color : "#000";

  /* 1 ── Headline: words rise out of a mask, one time on load */
  if (h1) {
    var words = [];
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var mask = document.createElement("span");
            mask.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em";
            var w = document.createElement("span");
            w.style.display = "inline-block";
            w.textContent = part;
            mask.appendChild(w);
            frag.appendChild(mask);
            words.push(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) split(n);
      });
    })(h1);
    h1.setAttribute("aria-label", h1.textContent);

    gsap.from(words, { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.09, delay: 0.1 });
    var intro = document.querySelectorAll("h1 ~ p, h1 + p");
    gsap.from(intro, { opacity: 0, y: 12, duration: 0.8, ease: "power2.out", delay: 0.7, stagger: 0.1 });
  }

  /* 2 ── Signature piece: a compound-growth curve that draws as you scroll */
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:fixed;left:0;bottom:0;width:100vw;height:55vh;pointer-events:none;z-index:0;opacity:.9";

  // y = exponential growth, sampled
  var d = "";
  for (var i = 0; i <= 60; i++) {
    var x = (i / 60) * 100;
    var y = 96 - 88 * ((Math.exp(3.2 * (i / 60)) - 1) / (Math.exp(3.2) - 1));
    d += (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
  }
  var path = document.createElementNS(NS, "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", ink);
  path.setAttribute("stroke-opacity", "0.16");
  path.setAttribute("stroke-width", "1.5");
  path.setAttribute("vector-effect", "non-scaling-stroke");
  svg.appendChild(path);
  document.body.insertBefore(svg, document.body.firstChild);

  var len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  gsap.to(path, {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.6 }
  });

  /* 3 ── Project rows: a rule draws in as each row arrives */
  var rows = Array.prototype.slice.call(document.querySelectorAll("#work a[href$='.html']"));
  rows.forEach(function (row) {
    var rule = document.createElement("span");
    rule.setAttribute("aria-hidden", "true");
    rule.style.cssText = "position:absolute;left:0;right:0;top:0;height:1px;background:" + ink + ";opacity:.35;transform-origin:left center;pointer-events:none";
    if (getComputedStyle(row).position === "static") row.style.position = "relative";
    row.appendChild(rule);
    gsap.from(rule, {
      scaleX: 0, duration: 1.1, ease: "power3.out",
      scrollTrigger: { trigger: row, start: "top 88%", once: true }
    });
  });

  /* 4 ── Respond to the action: arrow nudges when a project is hovered */
  rows.forEach(function (row) {
    var arrow = Array.prototype.slice.call(row.querySelectorAll("*")).filter(function (el) {
      return el.children.length === 0 && /↗/.test(el.textContent);
    })[0];
    if (!arrow) return;
    arrow.style.display = "inline-block";
    var move = gsap.to(arrow, { x: 4, y: -4, duration: 0.25, ease: "power2.out", paused: true });
    row.addEventListener("mouseenter", function () { move.play(); });
    row.addEventListener("mouseleave", function () { move.reverse(); });
    row.addEventListener("focus", function () { move.play(); });
    row.addEventListener("blur", function () { move.reverse(); });
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
