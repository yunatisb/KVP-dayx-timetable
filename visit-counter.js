(function () {
  var script = document.currentScript;
  var key = script && script.getAttribute("data-counter-key");
  if (!key && script && script.src) {
    try { key = new URL(script.src).searchParams.get("key"); } catch (e) {}
  }
  if (!key) return;

  var namespace = "lamo-larrydingatcy-visits";
  var base = "https://abacus.jasoncameron.dev/";
  var sessionKey = "visit-counted:" + key;

  function alreadyCounted() {
    try {
      return sessionStorage.getItem(sessionKey) === "1";
    } catch (e) {
      return false;
    }
  }

  function markCounted() {
    try {
      sessionStorage.setItem(sessionKey, "1");
    } catch (e) {}
  }

  var badge = document.createElement("div");
  badge.id = "visit-counter";
  badge.setAttribute("aria-live", "polite");
  badge.style.cssText = [
    "position:fixed",
    "right:10px",
    "bottom:10px",
    "z-index:9999",
    "padding:4px 8px",
    "border-radius:999px",
    "background:rgba(255,255,255,0.88)",
    "color:#4b5563",
    "font:12px/1.3 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif",
    "box-shadow:0 1px 4px rgba(0,0,0,0.12)",
    "pointer-events:none"
  ].join(";");
  badge.textContent = "访问 …";
  document.body.appendChild(badge);

  var action = alreadyCounted() ? "get" : "hit";
  fetch(base + action + "/" + namespace + "/" + encodeURIComponent(key))
    .then(function (res) {
      if (!res.ok) throw new Error("counter " + res.status);
      return res.json();
    })
    .then(function (data) {
      if (action === "hit") markCounted();
      var n = Number(data && data.value);
      badge.textContent = "访问 " + (Number.isFinite(n) ? n : "—");
    })
    .catch(function () {
      badge.textContent = "访问 —";
    });
})();
