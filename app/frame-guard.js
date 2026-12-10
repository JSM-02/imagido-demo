if (window.top !== window.self) {
  var same = false;
  try { same = window.top.location.origin === window.location.origin; } catch (e) {}
  if (!same) document.documentElement.style.display = "none";
}
