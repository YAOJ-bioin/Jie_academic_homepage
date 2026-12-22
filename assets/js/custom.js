/* Homepage enhancements. Plain JavaScript; every part is optional and the page
   reads fine without it. Loaded before main.min.js so that the theme lightbox
   picks up the figure links created below. */
(function () {
  'use strict';

  function each(sel, fn, root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn);
  }

  function safely(fn) {
    try { fn(); } catch (e) { if (window.console) { console.warn(e); } }
  }

  /* ---- publication figures open full size in the theme lightbox ---------- */
  safely(function () {
    each('.paper-box-image img', function (img) {
      if (img.parentNode.tagName === 'A') { return; }
      var a = document.createElement('a');
      var box = img.closest('.paper-box');
      var title = box && box.querySelector('.paper-box-text code');
      a.href = img.getAttribute('src');
      if (title) { a.title = title.textContent; }
      img.parentNode.insertBefore(a, img);
      a.appendChild(img);
    });
  });

  /* ---- long author lists: first three, me, last; the rest on demand ------ */
  safely(function () {
    each('.paper-box-text > ul:not(.gray-box) > li', function (li) {
      var html = li.innerHTML.trim();
      var m = html.match(/^([\s\S]*?)(\.?\s*\((?:19|20)\d\d\)[\s\S]*)$/);
      if (!m) { return; }
      var authors = m[1].split(/,\s+/);
      if (authors.length <= 10) { return; }

      var keep = { 0: true, 1: true, 2: true };
      keep[authors.length - 1] = true;
      authors.forEach(function (a, i) { if (a.indexOf('class="me"') > -1) { keep[i] = true; } });

      var shortList = [];
      var inGap = false;
      authors.forEach(function (a, i) {
        if (keep[i]) { shortList.push(a); inGap = false; }
        else if (!inGap) { shortList.push('\u2026'); inGap = true; }
      });

      var shortEl = document.createElement('span');
      shortEl.innerHTML = shortList.join(', ');
      var fullEl = document.createElement('span');
      fullEl.innerHTML = m[1];
      fullEl.hidden = true;
      /* the journal heading can sit inside the same list item: keep it after the button */
      var cut = m[2].search(/<h\d/);
      var rest = document.createElement('span');
      rest.innerHTML = cut > -1 ? m[2].slice(0, cut) : m[2];
      var tail = cut > -1 ? m[2].slice(cut) : '';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'authors-toggle';
      var more = 'all ' + authors.length + ' authors';
      btn.textContent = more;
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function () {
        var open = fullEl.hidden;
        fullEl.hidden = !open;
        shortEl.hidden = open;
        btn.textContent = open ? 'show fewer' : more;
        btn.setAttribute('aria-expanded', String(open));
      });

      li.innerHTML = '';
      li.appendChild(shortEl);
      li.appendChild(fullEl);
      li.appendChild(rest);
      li.appendChild(document.createTextNode(' '));
      li.appendChild(btn);
      if (tail) { li.insertAdjacentHTML('beforeend', tail); }
    });
  });

  /* ---- publication filter ------------------------------------------------ */
  safely(function () {
    var boxes = Array.prototype.slice.call(document.querySelectorAll('.paper-box'));
    var lead = boxes.filter(function (b) {
      return b.classList.contains('paper-first') || b.classList.contains('paper-cofirst');
    });
    if (!boxes.length || !lead.length) { return; }

    var bar = document.createElement('div');
    bar.className = 'pub-filter';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Filter publications');

    function button(label, count, list) {
      var b = document.createElement('button');
      b.type = 'button';
      b.appendChild(document.createTextNode(label));
      var n = document.createElement('span');
      n.textContent = count;
      b.appendChild(n);
      b.addEventListener('click', function () {
        each('button', function (x) {
          x.classList.toggle('is-active', x === b);
          x.setAttribute('aria-pressed', String(x === b));
        }, bar);
        boxes.forEach(function (box) {
          box.classList.toggle('is-hidden', list.indexOf(box) === -1);
        });
      });
      bar.appendChild(b);
      return b;
    }

    var all = button('All', boxes.length, boxes);
    button('First / co-first author', lead.length, lead);
    all.classList.add('is-active');
    all.setAttribute('aria-pressed', 'true');
    boxes[0].parentNode.insertBefore(bar, boxes[0]);
  });

  /* ---- highlight the current section in the top menu --------------------- */
  safely(function () {
    var links = [];
    each('.masthead__menu-item a', function (a) {
      var id = (a.getAttribute('href') || '').split('#')[1];
      var target = id && document.getElementById(id);
      if (target) { links.push({ a: a, target: target }); }
    });
    if (!links.length) { return; }

    var ticking = false;
    function update() {
      ticking = false;
      var current = links[0];
      links.forEach(function (l) {
        if (l.target.getBoundingClientRect().top <= 140) { current = l; }
      });
      if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
        current = links[links.length - 1];
      }
      links.forEach(function (l) { l.a.classList.toggle('is-active', l === current); });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  });
})();
