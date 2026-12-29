/* CineGlam Media prototype — site behaviour (multi-page) */
(function (global) {
  'use strict';

  var WORK = [
    { t: 'Asankhrang', k: 'Fashion / E-commerce / Content', l: 'A fashion content system that carries from the product frame to the feed.', img: 'p-asankhrang-fashion-hero.jpg', slug: 'asankhrang-fashion', tags: 'fashion photography social-media' },
    { t: 'BMW Z4', k: 'Automotive / Film / Social', l: 'A moving automotive story with the camera close enough to feel the drive.', img: 'p-bmw-z4-hero.jpg', slug: 'bmw-z4', tags: 'automotive reels' },
    { t: 'Shri Mangal Bhog', k: 'Food & Hospitality / Restaurant Film', l: 'A warm restaurant story built around the details people come back for.', img: 'p-shri-mangal-bhog-hero.jpg', slug: 'shri-mangal-bhog', tags: 'food reels' },
    { t: 'Rivaazz', k: 'Fashion / E-commerce / Product', l: 'Clean product storytelling with enough texture to feel like a real collection.', img: 'p-rivaazz-ecommerce-hero.jpg', slug: 'rivaazz-ecommerce', tags: 'fashion photography' },
    { t: 'Grah Shobha', k: 'Home Decor / Photography / Studio', l: 'A tactile home story built around pattern, material and the room as experience.', img: 'p-grah-shobha-home-decor-hero.jpg', slug: 'grah-shobha-home-decor', tags: 'photography architecture' },
    { t: 'Business Education Films', k: 'Education / Social Video / Reels', l: 'Short-form education with a clear point of view and a human face.', img: 'p-business-education-films-hero.jpg', slug: 'business-education-films', tags: 'reels creator-content' },
    { t: 'Podcast Vertical Series', k: 'Podcast / Vertical Video / Social', l: 'A repeatable vertical format that keeps the guest, the idea and the edit moving.', img: 'p-podcast-vertical-series-hero.jpg', slug: 'podcast-vertical-series', tags: 'podcast creator-content reels' },
    { t: 'Ehawkers Hospitality', k: 'Hospitality / Hotel / Vertical Video', l: 'A hospitality reel series that makes the place feel close before the visit.', img: 'p-ehawkers-hospitality-hero.jpg', slug: 'ehawkers-hospitality', tags: 'food reels' },
    { t: 'CineGlam Media Studio', k: 'Studio / Setup / Podcast', l: 'A flexible set built for podcasts, creators, product stories and repeatable content.', img: 'p-cine-glam-studio-hero.jpg', slug: 'cine-glam-studio', tags: 'studio podcast' },
    { t: 'Education Animation', k: 'Education / Animation / Motion', l: 'A visual explanation that gives a complex subject a clearer way in.', img: 'p-education-animation-hero.jpg', slug: 'education-animation', tags: 'commercials reels' },
    { t: 'Mudoven', k: 'Hospitality / Hotel / Film', l: 'Small details, warm light and a stay you can almost hear before you arrive.', img: 'p-mudoven-hotel-hero.jpg', slug: 'mudoven-hotel', tags: 'food reels' },
    { t: 'Fashion Brand Content', k: 'Fashion / Product / Social', l: 'A product-led fashion shoot with enough character for the campaign around it.', img: 'p-clothing-brand-shoot-hero.jpg', slug: 'clothing-brand-shoot', tags: 'fashion photography' },
    { t: 'CineGlam Media BTS', k: 'BTS / Lighting / Production', l: 'The light, the set and the small decisions that make the finished frame work.', img: 'p-behind-the-scenes-hero.jpg', slug: 'behind-the-scenes', tags: 'studio' }
  ];

  var SERVICES = [
    { n: '01', role: 'Digital Growth', name: 'Digital Marketing & Social Media', copy: 'A point of view, carried consistently from first post to last click.', img: 'svc-marketing.jpg', tags: ['Social Media Management', 'Content Strategy', 'Meta Ads', 'Google Ads', 'Analytics & Reporting', 'SEO', 'Brand Growth'] },
    { n: '02', role: 'Content', name: 'Content Creation', copy: 'Reels, campaigns, interviews and everyday brand language with a pulse.', img: 'svc-content.jpg', tags: ['Reels', 'Product Content', 'Food & Lifestyle', 'UGC', 'Interviews', 'BTS', 'Creative Direction'] },
    { n: '03', role: 'Production', name: 'Professional Production', copy: 'Films that make the brand feel clear, considered and alive.', img: 'svc-production.jpg', tags: ['Advertisement Films', 'Brand Films', 'Corporate Films', 'Music Videos', 'Fashion Films', 'Cinematography', 'Photography'] },
    { n: '04', role: 'Studio', name: 'CineGlam Media Studio', copy: 'A flexible space for product, fashion, creator, podcast and green-screen work.', img: 'svc-studio.jpg', tags: ['Product Setup', 'Fashion Setup', 'Creator Setup', 'Reels Setup', 'Podcast Setup', 'Green Screen', 'Hourly Rentals'] },
    { n: '05', role: 'Podcast', name: 'Podcast Production', copy: 'Good sound, thoughtful light and a finished edit people want to return to.', img: 'svc-podcast.jpg', tags: ['Multi-camera Setup', 'Audio', 'Lighting', 'Recording', 'Editing', 'Shorts', 'Thumbnails'] },
    { n: '06', role: 'Creator', name: 'Creator & Influencer Content', copy: 'Content that keeps the person in the frame and the idea moving.', img: 'svc-creator.jpg', tags: ['Creator Shoots', 'Reels', 'Photography', 'Editing', 'Podcast Production'] }
  ];

  var STEPS = [
    ['Strategy', 'Find the sharpest version of the idea.'],
    ['Branding', 'Give the idea a world people recognize.'],
    ['Content', 'Make the story easy to enter and share.'],
    ['Production', 'Put craft, people and light behind it.'],
    ['Editing', 'Shape the pace until it feels inevitable.'],
    ['Marketing', 'Put the work in front of the right eyes.'],
    ['Growth', 'Keep learning from what the audience does.']
  ];

  var SETUPS = ['Product setup', 'Fashion setup', 'Creator setup', 'Reels setup', 'Podcast setup', 'Green screen'];

  var WORLDS = [
    ['FH', 'Food & Hospitality'], ['JF', 'Jewellery & Fashion'], ['BS', 'Businesses & Startups'],
    ['RE', 'Real Estate'], ['FL', 'Fitness & Lifestyle'], ['EN', 'Entertainment'],
    ['CI', 'Creators & Influencers'], ['AU', 'Automotive'], ['EE', 'Events & Experiences']
  ];

  var currentRoot = null;
  var scrollBound = false;
  var tcTimer = null;

  function asset(path) {
    var g = global.__cgAssets;
    if (g) {
      var n = String(path).replace(/^\.\.\//, '').replace(/^assets\//, '');
      if (g[n]) return g[n];
    }
    return path;
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function card(w) {
    var a = el('a', 'cg-card');
    a.href = global.__cgAssets ? '#/project/' + w.slug : 'project/' + w.slug + '.html';
    a.setAttribute('data-reveal', '');
    a.setAttribute('data-tags', w.tags || '');
    a.innerHTML = '<span class="cg-card-media"><img class="cg-lazy" data-cg-src="' + asset('assets/' + w.img) + '" alt="' + esc(w.t) + ' project still" width="900" height="1125" decoding="async"></span>' +
      '<span class="cg-card-body"><span class="cg-card-kicker">' + esc(w.k) + '</span>' +
      '<span class="cg-card-title">' + esc(w.t) + '</span>' +
      '<span class="cg-card-line">' + esc(w.l) + '</span>' +
      '<span class="cg-card-go">View project <i aria-hidden="true">\u2197</i></span></span>';
    return a;
  }

  /* ---------------------------------------------------------------- lazy images
     The hosted preview forces every <img> back to loading="eager", so native lazy
     loading cannot be relied on there. Deferral is done in script instead: no src
     until the frame is near the viewport, a reserved box (width/height are always
     on the tag) and a tinted placeholder that is swapped for the photo on load. */
  var lazyIO = null;
  var LAZY_MARGIN = '320px 0px 320px 0px';

  function lazyLoad(img) {
    var src = img.getAttribute('data-cg-src');
    if (!src) return;
    img.removeAttribute('data-cg-src');
    var done = function () { img.classList.add('is-loaded'); };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    img.src = src;
    if (img.complete && img.naturalWidth) done();
  }

  function lazyUpgrade(scope) {
    var root = scope || document;
    var imgs = [].slice.call(root.querySelectorAll('img'));
    if (!imgs.length) return;
    imgs.forEach(function (img) {
      if (img.dataset.cgLazyBound) return;
      var deferred = img.hasAttribute('data-cg-src');
      if (!deferred && img.classList.contains('cg-lazy')) {
        var src = img.getAttribute('src');
        if (src && !(img.complete && img.naturalWidth)) {
          img.setAttribute('data-cg-src', src);
          img.removeAttribute('src');
          deferred = true;
        }
      }
      if (!deferred) return;
      img.dataset.cgLazyBound = '1';
      img.classList.add('cg-lazy');
      if (!('IntersectionObserver' in window)) { lazyLoad(img); return; }
      if (!lazyIO) {
        lazyIO = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            lazyIO.unobserve(e.target);
            lazyLoad(e.target);
          });
        }, { rootMargin: LAZY_MARGIN, threshold: 0.01 });
      }
      lazyIO.observe(img);
    });
  }

  /* the marquee track is wider than the viewport, so its off-screen frames never
     intersect on their own — load the whole set as soon as the band is near. */
  var marqueeIO = null;

  function lazyWatchMarquees(root) {
    var bands = [].slice.call(root.querySelectorAll('.cg-marquee:not([data-cg-marq])'));
    if (!bands.length) return;
    if (!('IntersectionObserver' in window)) { bands.forEach(lazyFlush); return; }
    if (!marqueeIO) {
      marqueeIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          marqueeIO.unobserve(e.target);
          lazyFlush(e.target);
        });
      }, { rootMargin: LAZY_MARGIN, threshold: 0.01 });
    }
    bands.forEach(function (b) { b.setAttribute('data-cg-marq', '1'); marqueeIO.observe(b); });
  }

  function lazyFlush(scope) {
    [].slice.call((scope || document).querySelectorAll('img[data-cg-src]')).forEach(function (img) {
      if (lazyIO) lazyIO.unobserve(img);
      lazyLoad(img);
    });
  }

  function initReveals(scope) {
    var reveals = [].slice.call(scope.querySelectorAll('[data-reveal]:not(.is-in)'));
    if (!reveals.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
      reveals.forEach(function (n) { io.observe(n); });
    } else {
      reveals.forEach(function (n) { n.classList.add('is-in'); });
    }
  }

  function bindMenu(scope) {
    var burger = scope.querySelector('.cg-burger');
    var menu = scope.querySelector('#cg-menu');
    if (!burger || !menu || burger.dataset.bound) return;
    burger.dataset.bound = '1';
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(function () { menu.classList.add('is-open'); });
      } else {
        menu.classList.remove('is-open');
        setTimeout(function () { menu.hidden = true; }, 380);
      }
    };
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    [].slice.call(menu.querySelectorAll('a')).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') setMenu(false);
    });
  }

  function bindFilters(scope) {
    var chips = [].slice.call(scope.querySelectorAll('.cg-chip'));
    var grid = scope.querySelector('.cg-allgrid');
    if (!chips.length || !grid || grid.dataset.bound) return;
    grid.dataset.bound = '1';
    var cards = [].slice.call(grid.querySelectorAll('.cg-card'));
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          c.classList.toggle('is-on', c === chip);
          c.setAttribute('aria-pressed', String(c === chip));
        });
        cards.forEach(function (card) {
          var tags = ' ' + (card.getAttribute('data-tags') || '') + ' ';
          card.hidden = !(f === 'all' || tags.indexOf(' ' + f + ' ') > -1);
        });
      });
    });
  }

  function bindForm(scope) {
    var form = scope.querySelector('form[data-netlify]');
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    var status = scope.querySelector('.cg-form-status');
    var btn = form.querySelector('button[type="submit"]');
    var busy = false;

    function show(html) {
      if (!status) return;
      status.innerHTML = html;
      status.classList.add('is-on');
      status.setAttribute('tabindex', '-1');
      status.focus();
    }

    function showFallback() {
      busy = false;
      if (btn) { btn.disabled = false; btn.innerHTML = 'Send enquiry <span aria-hidden="true">\u2197</span>'; }
      var lines = [];
      new FormData(form).forEach(function (v, k) {
        if (k !== 'bot-field' && k !== 'form-name' && String(v).trim()) lines.push(k + ': ' + v);
      });
      var mail = 'mailto:ajinkyamoghe2@gmail.com?subject=' + encodeURIComponent('Project brief') + '&body=' + encodeURIComponent(lines.join('\n'));
      show('<strong>Direct form delivery isn\u2019t active on static hosting.</strong> Nothing was sent automatically — <a href="' + mail + '">click here to send this pre-filled brief by email</a>.');
    }

    function send(e) {
      if (e) e.preventDefault();
      if (busy) return;
      if (form.checkValidity && !form.checkValidity()) {
        if (form.reportValidity) form.reportValidity();
        return;
      }
      var host = global.location ? global.location.hostname : '';
      var proto = global.location ? global.location.protocol : '';
      if (!global.fetch || proto === 'file:' || /\.github\.io$/i.test(host)) {
        showFallback();
        return;
      }
      busy = true;
      var data = new URLSearchParams(new FormData(form)).toString();
      if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
      fetch('./', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data })
        .then(function (res) {
          if (!res.ok) throw new Error('status ' + res.status);
          form.reset();
          form.hidden = true;
          show('<strong>Brief sent.</strong> We read every one and reply with a human, usually within two working days.');
        })
        .catch(showFallback);
    }

    if (btn) btn.addEventListener('click', send);
    form.addEventListener('submit', send);
  }

  function bindFilms(scope) {
    var btns = [].slice.call((scope || document).querySelectorAll('.cg-film-btn[data-film-src]'));
    btns.forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-film-src');
        if (!src || !btn.parentNode) return;
        var img = btn.querySelector('img');
        var video = document.createElement('video');
        video.className = 'cg-film-video';
        video.controls = true;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.setAttribute('preload', 'none');
        video.preload = 'none';
        var w = btn.getAttribute('data-film-w');
        var h = btn.getAttribute('data-film-h');
        if (w) video.setAttribute('width', w);
        if (h) video.setAttribute('height', h);
        var poster = img ? (img.getAttribute('src') || img.getAttribute('data-cg-src')) : '';
        if (poster) video.poster = poster;
        var label = btn.getAttribute('aria-label');
        if (label) video.setAttribute('aria-label', label.replace(/^Play\s+/i, ''));
        var source = document.createElement('source');
        source.src = src;
        source.type = 'video/mp4';
        video.appendChild(source);
        btn.parentNode.replaceChild(video, btn);
        video.focus();
        var p = video.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      });
    });
  }

  function init(scope) {
    currentRoot = scope || document;

    var grid = currentRoot.querySelector('#cg-grid');
    if (grid && !grid.children.length) WORK.forEach(function (w) { grid.appendChild(card(w)); });

    var allgrid = currentRoot.querySelector('.cg-allgrid');
    if (allgrid && !allgrid.children.length) WORK.forEach(function (w) { allgrid.appendChild(card(w)); });

    var acc = currentRoot.querySelector('#cg-acc');
    if (acc && !acc.children.length) {
      SERVICES.forEach(function (s, i) {
        var item = el('div', 'cg-acc-item');
        item.innerHTML =
          '<button class="cg-acc-btn" type="button" aria-expanded="false" aria-controls="cg-p' + i + '">' +
            '<span class="cg-acc-num">' + s.n + ' / ' + esc(s.role) + '</span>' +
            '<span class="cg-acc-name">' + esc(s.name) + '</span>' +
            '<span class="cg-acc-sign" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="cg-acc-panel" id="cg-p' + i + '" role="region"><div><div class="cg-acc-body">' +
            '<div class="cg-acc-copy"><p>' + esc(s.copy) + '</p>' +
            '<ul class="cg-acc-tags">' + s.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
            '<img class="cg-lazy" data-cg-src="' + asset('assets/' + s.img) + '" alt="' + esc(s.name) + ', CineGlam Media" width="800" height="500" decoding="async">' +
          '</div></div></div>';
        acc.appendChild(item);
      });
    }
    [].slice.call(currentRoot.querySelectorAll('.cg-acc-btn')).forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', function () {
        var item = btn.parentNode;
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        if (open) lazyFlush(item);
      });
    });

    var steps = currentRoot.querySelector('#cg-steps');
    if (steps && !steps.children.length) {
      STEPS.forEach(function (s, i) {
        var n = String(i + 1).padStart(2, '0');
        var li = el('li', 'cg-step');
        li.setAttribute('data-reveal', '');
        li.style.setProperty('--d', (i * 45) + 'ms');
        li.innerHTML = '<b>' + n + '</b><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p>';
        steps.appendChild(li);
      });
    }

    var setups = currentRoot.querySelector('#cg-setups');
    if (setups && !setups.children.length) {
      SETUPS.forEach(function (s, i) {
        var li = el('li');
        li.innerHTML = '<i>' + String(i + 1).padStart(2, '0') + '</i>' + esc(s);
        setups.appendChild(li);
      });
    }

    var worlds = currentRoot.querySelector('#cg-worlds');
    if (worlds && !worlds.children.length) {
      WORLDS.forEach(function (w) {
        var li = el('li');
        li.setAttribute('data-reveal', '');
        li.innerHTML = '<b>' + w[0] + '</b><span>' + esc(w[1]) + '</span>';
        worlds.appendChild(li);
      });
    }

    lazyUpgrade(currentRoot);
    lazyWatchMarquees(currentRoot);
    initReveals(currentRoot);
    bindMenu(currentRoot);
    bindFilters(currentRoot);
    bindForm(currentRoot);
    bindFilms(currentRoot);

    if (!scrollBound) {
      scrollBound = true;
      var onScroll = function () {
        var y = window.scrollY || document.documentElement.scrollTop;
        var nav = document.querySelector('.cg-nav');
        if (nav) nav.classList.toggle('is-stuck', y > 24);
        var bar = document.querySelector('.cg-progress i');
        if (bar) {
          var max = document.documentElement.scrollHeight - window.innerHeight;
          bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var tc = currentRoot.querySelector('#cg-tc');
    if (tcTimer) { clearInterval(tcTimer); tcTimer = null; }
    if (tc && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var t0 = Date.now();
      var pad = function (n) { return String(n).padStart(2, '0'); };
      tcTimer = setInterval(function () {
        var s = Math.floor((Date.now() - t0) / 1000);
        var f = Math.floor(((Date.now() - t0) % 1000) / (1000 / 24));
        tc.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(f);
      }, 42);
    }

    var canScroll = document.documentElement.scrollHeight > window.innerHeight + 60;
    if (!canScroll) document.documentElement.classList.add('cg-static');
  }

  global.CineGlamSite = { init: init };

  function kick() {
    if (document.body && document.body.hasAttribute('data-cg-standalone')) init(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kick);
  else kick();
})(window);
