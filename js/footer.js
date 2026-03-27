// safe: only set year if the element exists
var el = document.getElementById('year');
if (el) {
  el.textContent = new Date().getFullYear();
}