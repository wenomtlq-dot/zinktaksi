(function () {
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll('.reveal').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('menu-open'); });
  });

  var q = document.getElementById('q');
  if (!q) return;
  var low = function (s) { return s.toLocaleLowerCase('tr-TR'); };
  var items = Array.prototype.slice.call(document.querySelectorAll('.ilce'));
  var none = document.getElementById('noresult');
  q.addEventListener('input', function () {
    var v = low(q.value.trim()), shown = 0;
    items.forEach(function (d) {
      var chips = d.querySelectorAll('.mh');
      if (!v) { d.hidden = false; d.open = false; chips.forEach(function (c) { c.classList.remove('hit'); }); shown++; return; }
      var inAd = low(d.dataset.ad).indexOf(v) > -1, hit = false;
      chips.forEach(function (c) {
        var m = low(c.textContent).indexOf(v) > -1;
        c.classList.toggle('hit', m); if (m) hit = true;
      });
      d.hidden = !(inAd || hit);
      d.open = hit && !inAd;
      if (!d.hidden) shown++;
    });
    none.style.display = shown ? 'none' : 'block';
  });
})();
