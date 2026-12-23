/**
 * Drives the loading screen. This runs as an inline script, before React and
 * before the page's own JavaScript has arrived, so it is plain browser code in
 * a string and must not import anything.
 *
 * It waits for the typefaces, the first certificate scans (`[data-preload]`)
 * and the interface (`site:ready`, sent by components/Edge.tsx). Until then the
 * name stays scrambled on a plain ground. Once everything is in, the letters
 * settle and the edge moves in, and then the page is uncovered.
 */
const MIN = 1000; // long enough to see the scramble
const SETTLE = 1000; // the transition once loading is done
const MAX = 6000; // stop waiting and start the transition after this

export const loaderScript = `(function () {
  var root = document.documentElement;
  var box = document.querySelector(".loader");
  var h1 = document.querySelector(".hero h1");
  if (!box || !h1) return;
  root.dataset.loading = "on";

  var name = box.querySelector(".loader__name");
  var panel = box.querySelector(".panel");
  var what = box.querySelector(".loader__what");
  var count = box.querySelector(".loader__count");
  var letters = [].slice.call(box.querySelectorAll("i"));
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // stand-ins match the width of the letter they hide, so they never pile up
  var pools = { thin: "ijlt!|:;", wide: "DGOQCHN&%@#", mid: "aeoscnuxzvk?35" };
  function pick(from) {
    return from.charAt(Math.floor(Math.random() * from.length));
  }
  function noise(ch) {
    return pick(/[ilrtj]/.test(ch) ? pools.thin : /[A-Z]/.test(ch) ? pools.wide : pools.mid);
  }

  var tasks = [["Typefaces", 0], ["Certificates", 0], ["Interface", 0]];
  function finish(i) {
    return function () { tasks[i][1] = 1; };
  }
  var fonts = ["300", "400", "500"].map(function (w) {
    return document.fonts.load(w + " 1em " + getComputedStyle(document.body).fontFamily);
  });
  Promise.all(fonts).then(finish(0), finish(0));
  addEventListener("site:ready", finish(2), { once: true });
  function scans() {
    var imgs = [].slice.call(document.querySelectorAll("img[data-preload]"));
    var left = imgs.length;
    if (!left) return finish(1)();
    function one() {
      left--;
      tasks[1][1] = 1 - left / imgs.length;
    }
    imgs.forEach(function (img) {
      if (img.complete) return one();
      img.addEventListener("load", one, { once: true });
      img.addEventListener("error", one, { once: true });
    });
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", scans, { once: true });
  else scans();

  var start = performance.now();
  var last = start;
  var beat = 0;
  var p = 0; // how much has loaded
  var q = 0; // how far the transition has run
  var doneAt = 0;
  var label = "";
  var labelAt = 0;
  var over = false;

  // sit exactly on the real heading, which shifts when the typeface arrives
  function place() {
    var r = h1.getBoundingClientRect();
    name.style.left = r.left + "px";
    name.style.top = r.top + scrollY + "px";
  }
  function draw(now) {
    place();
    letters.forEach(function (el, i) {
      if (calm || q >= (i + 1) / (letters.length + 0.5)) el.removeAttribute("data-g");
      else el.setAttribute("data-g", noise(el.textContent));
    });
    // from cache everything is done at once: still name each part as it passes
    var next = p < 0.98 ? tasks[Math.floor(p * 3)][0] : "Ready";
    for (var i = 0; i < tasks.length; i++) if (tasks[i][1] < 1) { next = tasks[i][0]; break; }
    if (next !== label) {
      label = next;
      labelAt = now;
    }
    var shown = calm ? label.length : Math.floor((now - labelAt) / 35);
    // attributes, not text: React would reject text it did not render
    what.dataset.t = label.split("").map(function (ch, i) { return i < shown ? ch : noise(ch); }).join("");
    count.dataset.t = Math.round(p * 100) + "%";
  }
  function edge() {
    var rest = matchMedia("(min-width: 900px)").matches ? 55.5 : 80;
    var eased = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(2 - 2 * q, 3) / 2;
    var x = 100 - (100 - rest) * eased;
    panel.style.transform = "translate3d(" + x + "%,0,0)";
  }
  function end() {
    if (over) return;
    over = true;
    p = q = 1;
    label = "Ready";
    labelAt = -1e4;
    tasks.forEach(function (t) { t[1] = 1; });
    draw(performance.now());
    edge();
    root.dataset.loading = "out";
    setTimeout(function () { root.removeAttribute("data-loading"); }, calm ? 0 : 900);
  }
  function tick(now) {
    if (over) return;
    var real = (tasks[0][1] + tasks[1][1] + tasks[2][1]) / 3;
    var goal = calm ? real : Math.min(real, (now - start) / ${MIN});
    p += (goal - p) * (1 - Math.exp(-Math.max(0, now - last) / 130));
    last = now;
    if (!doneAt && ((goal >= 1 && (calm || p > 0.985)) || now - start > ${MAX})) {
      if (calm) return end();
      doneAt = now;
    }
    if (doneAt) {
      p = 1;
      q = Math.min(1, (now - doneAt) / ${SETTLE});
      if (q === 1) return end();
      edge();
    }
    if (now - beat > 55) {
      beat = now;
      draw(now);
    }
    requestAnimationFrame(tick);
  }
  draw(start);
  edge();
  requestAnimationFrame(tick);
  // frames stop in a background tab, so a timer has the last word
  setTimeout(end, ${MAX + SETTLE + 500});
})();`;
