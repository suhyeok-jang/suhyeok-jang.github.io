/* Highlights the menu link of the section currently on screen. */
document.addEventListener('DOMContentLoaded', function () {
  var links = [].slice.call(document.querySelectorAll('.snav a[href^="#"]'));
  var byId = {};
  links.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    (byId[id] = byId[id] || []).push(a);
  });
  var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if (!sections.length) return;
  function update() {
    var y = window.scrollY + 150, current = sections[0];
    sections.forEach(function (s) { if (s.getBoundingClientRect().top + window.scrollY <= y) current = s; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
    links.forEach(function (a) { a.classList.remove('active'); });
    byId[current.id].forEach(function (a) { a.classList.add('active'); });
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('load', update);
  update();
});
