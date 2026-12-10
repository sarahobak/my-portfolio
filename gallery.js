/* ==========================================================
   GIFTÉ · 기프트 부티크 진열대 (3D 카드 캐러셀)
   - 상품 정보는 gifts.js 그대로, 사진·찜·공유 도구는 app.js(window.GIFTE)의 것을 그대로 씀
   - 진열 카드 7장은 서로 다른 사진과 정확히 맞는 선물만 골라 같은 사진이 반복되지 않게 함
   - 가운데 카드 + 왼쪽 3장 + 오른쪽 3장. 위치는 data-pos(-3 ~ 3)로만 정하고 모양은 CSS가 담당
   ========================================================== */
(function () {
  'use strict';

  var G = window.GIFTE;
  var stage = document.getElementById('carouselStage');
  if (!G || !stage) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var esc = G.escapeHTML;

  /* 진열할 선물 (gifts.js id) — 사진: 문구 · 뷰티 · 향초 · 머그 · 꽃 · 주얼리 · 홈 데코 */
  var SHOWCASE = [12, 3, 2, 30, 28, 49, 13].filter(function (id) {
    return G.GIFT_BY_ID[id] && G.IMAGES[G.GIFT_IMAGE[id]];
  });
  if (!SHOWCASE.length) return;

  var N = SHOWCASE.length;
  var SIDE = Math.min(3, Math.floor((N - 1) / 2));   // 한쪽에 보일 카드 수
  var current = 0;   // 아래 '시작'에서 무작위로 정함

  /* ---------- 표시용 글자 ---------- */
  function labelOf(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].title || list[i].label;
    return '';
  }
  function giftOf(i) { return G.GIFT_BY_ID[SHOWCASE[i]]; }
  function photoOf(g) { return G.IMAGES[G.GIFT_IMAGE[g.id]]; }
  function categoryOf(g) { return labelOf(G.OCC, g.occasion[0]); }
  function whoText(g) { return g.who.map(function (w) { return labelOf(G.WHO, w); }).join(' · '); }
  function occText(g) { return g.occasion.map(function (o) { return labelOf(G.OCC, o); }).join(' · '); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  var SVG = {
    expand: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
    more: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>'
  };

  /* ---------- 카드 그리기 ---------- */
  function cardHTML(g, i) {
    var im = photoOf(g);
    var on = G.isWished(g.id);
    return '<li class="showcase" data-index="' + i + '" aria-roledescription="slide" aria-label="' + (i + 1) + ' / ' + N + ', ' + esc(g.name) + '">' +
      '<article class="showcase-card">' +
        '<div class="showcase-media">' +
          '<img src="' + im.src + '" alt="' + esc(im.alt) + '" width="800" height="800" decoding="async"' + (i === current ? '' : ' loading="lazy"') + '>' +
          '<div class="showcase-controls">' +
            '<button class="glass-circle glass-circle--sm" type="button" data-carousel="prev" aria-label="이전 선물">' + G.icon('chevronDown', 16) + '</button>' +
            '<button class="glass-pill" type="button" data-carousel="expand" aria-haspopup="dialog">' + SVG.expand + '<span>Expand</span></button>' +
            '<button class="glass-circle glass-circle--sm" type="button" data-carousel="more" aria-haspopup="true" aria-expanded="false" aria-label="' + esc(g.name) + ' 더보기 메뉴">' + SVG.more + '</button>' +
          '</div>' +
          '<div class="showcase-menu" role="menu" hidden>' +
            '<button type="button" role="menuitem" data-menu="wish">찜 목록 열기</button>' +
            '<button type="button" role="menuitem" data-menu="share">이 선물 링크 복사</button>' +
            '<a role="menuitem" href="' + G.shopURL(g.name) + '" target="_blank" rel="noopener noreferrer">쇼핑몰에서 찾아보기<span class="sr-only">(새 창)</span></a>' +
          '</div>' +
        '</div>' +
        '<div class="showcase-body">' +
          '<p class="showcase-meta"><span lang="en">No. ' + pad2(g.id) + '</span><span>' + esc(categoryOf(g)) + '</span></p>' +
          '<h3 class="showcase-name">' + esc(g.name) + '</h3>' +
          '<p class="showcase-desc">' + esc(g.reason) + '</p>' +
          '<div class="showcase-foot">' +
            '<div><p class="showcase-price">' + esc(g.price) + '</p><p class="showcase-who">' + esc(whoText(g)) + '</p></div>' +
            '<button class="showcase-wish' + (on ? ' is-on' : '') + '" type="button" data-wish="' + g.id + '" aria-pressed="' + on + '" aria-label="' + esc(g.name) + ' 찜하기">' + G.icon('heart', 18) + '</button>' +
          '</div>' +
        '</div>' +
      '</article>' +
    '</li>';
  }

  stage.innerHTML = SHOWCASE.map(function (id, i) { return cardHTML(G.GIFT_BY_ID[id], i); }).join('');
  var slides = $$('.showcase', stage);

  var dotsEl = document.getElementById('galleryDots');
  dotsEl.setAttribute('role', 'group');
  dotsEl.innerHTML = SHOWCASE.map(function (id, i) {
    return '<button class="gallery-dot" type="button" data-go="' + i + '" aria-label="' + (i + 1) + '번째 선물: ' + esc(G.GIFT_BY_ID[id].name) + '"></button>';
  }).join('');
  var dots = $$('.gallery-dot', dotsEl);

  /* ---------- 위치 정하기 ---------- */
  // 가운데에서 몇 칸 떨어졌는지 (-N/2 ~ N/2, 고리처럼 이어짐)
  function offsetOf(i) {
    var d = (i - current) % N;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    return d;
  }

  function setFocusable(el, on) {
    $$('button, a', el).forEach(function (b) {
      if (on) b.removeAttribute('tabindex'); else b.setAttribute('tabindex', '-1');
    });
  }

  function layout(first) {
    slides.forEach(function (li, i) {
      var d = offsetOf(i);
      var prev = li.hasAttribute('data-pos') ? Number(li.getAttribute('data-pos')) : d;
      var hidden = Math.abs(d) > SIDE;
      // 한쪽 끝에서 반대쪽 끝으로 넘어가는 카드는 화면을 가로질러 날아가지 않게 그 자리에서 다시 나타나게 함
      if (!first && Math.abs(d - prev) > 1) {
        li.classList.add('is-jump');
        li.setAttribute('data-pos', d);
        void li.offsetWidth;
        li.classList.remove('is-jump');
      } else {
        li.setAttribute('data-pos', d);
      }
      li.classList.toggle('is-off', hidden);
      var active = d === 0;
      li.classList.toggle('is-active', active);
      li.setAttribute('aria-hidden', String(!active));
      setFocusable(li, active);
    });
    dots.forEach(function (b, i) {
      var on = i === current;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    updatePanel(first);
  }

  /* ---------- 아래 정보 패널 ---------- */
  var panelInfo = $('.gallery-panel-info');
  var panelTimer;
  function updatePanel(first) {
    var g = giftOf(current);
    var im = photoOf(g);
    function fill() {
      $('#panelThumb').innerHTML = '<img src="' + im.src + '" alt="" width="96" height="96" decoding="async">';
      $('#panelName').textContent = g.name;
      $('#panelMeta').textContent = categoryOf(g) + ' · ' + g.price + ' · ' + whoText(g);
    }
    clearTimeout(panelTimer);
    if (first || reduceMotion.matches) { fill(); return; }
    panelInfo.parentNode.classList.add('is-changing');
    panelTimer = setTimeout(function () {
      fill();
      panelInfo.parentNode.classList.remove('is-changing');
    }, 180);
  }

  function go(i) {
    var next = ((i % N) + N) % N;
    if (next === current) return;
    closeMenus();
    current = next;
    layout(false);
  }

  /* ---------- 더보기 메뉴 ---------- */
  function closeMenus() {
    $$('.showcase-menu', stage).forEach(function (m) { m.hidden = true; });
    $$('[data-carousel="more"]', stage).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }
  function toggleMenu(btn) {
    var menu = $('.showcase-menu', btn.closest('.showcase-media'));
    var open = menu.hidden;
    closeMenus();
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) $('button, a', menu).focus();
  }

  function giftLink(g) {
    return location.href.split(/[?#]/)[0] + '#gift-' + g.id;
  }

  /* ---------- 클릭 ---------- */
  document.addEventListener('click', function (e) {
    var ctl = e.target.closest('[data-carousel]');
    if (ctl) {
      var act = ctl.getAttribute('data-carousel');
      if (act === 'prev') go(current - 1);
      else if (act === 'next') go(current + 1);
      else if (act === 'expand') openModal(giftOf(current), ctl);
      else if (act === 'more') toggleMenu(ctl);
      return;
    }
    var item = e.target.closest('[data-menu]');
    if (item) {
      var g = giftOf(current);
      closeMenus();
      if (item.getAttribute('data-menu') === 'wish') document.getElementById('wishOpen').click();
      else G.copyText(giftLink(g)).then(function () { G.toast('링크를 복사했어요'); }, function () { G.toast('복사하지 못했어요. 주소창의 링크를 복사해 주세요'); });
      return;
    }
    var dot = e.target.closest('[data-go]');
    if (dot) { go(Number(dot.getAttribute('data-go'))); return; }

    // 옆 카드를 누르면 가운데로
    var li = e.target.closest('.showcase');
    if (li && !li.classList.contains('is-active')) { go(Number(li.getAttribute('data-index'))); return; }

    if (!e.target.closest('.showcase-menu')) closeMenus();
  });

  /* ---------- 키보드 · 스와이프 ---------- */
  var carousel = document.getElementById('carousel');
  carousel.addEventListener('keydown', function (e) {
    if (e.target.closest('.showcase-menu')) {
      if (e.key === 'Escape') { var b = $('.is-active [data-carousel="more"]', stage); closeMenus(); if (b) b.focus(); e.stopPropagation(); }
      return;
    }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
  });

  var startX = null, startY = 0;
  carousel.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    startX = e.clientX; startY = e.clientY;
  });
  carousel.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    startX = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
  });
  carousel.addEventListener('pointercancel', function () { startX = null; });

  /* ---------- 상세 보기 (Expand) ---------- */
  var modal = document.getElementById('giftModal');
  var modalCard = document.getElementById('giftModalCard');
  var modalReturn = null;

  function openModal(g, from) {
    var im = photoOf(g);
    var on = G.isWished(g.id);
    modalReturn = from || document.activeElement;
    modalCard.innerHTML =
      '<button class="glass-circle gift-modal-close" type="button" data-modal-close aria-label="상세 보기 닫기">' + G.icon('x', 18) + '</button>' +
      '<div class="gift-modal-media"><img src="' + im.src + '" alt="' + esc(im.alt) + '" width="800" height="800"></div>' +
      '<div class="gift-modal-body">' +
        '<p class="showcase-meta"><span lang="en">No. ' + pad2(g.id) + '</span><span>' + esc(categoryOf(g)) + '</span></p>' +
        '<h2 class="gift-modal-name" id="giftModalName">' + esc(g.name) + '</h2>' +
        '<p class="gift-modal-reason">' + esc(g.reason) + '</p>' +
        '<dl class="gift-modal-facts">' +
          '<div><dt>가격대</dt><dd>' + esc(g.price) + ' <span>(참고용)</span></dd></div>' +
          '<div><dt>추천 대상</dt><dd>' + esc(whoText(g)) + '</dd></div>' +
          '<div><dt>어울리는 날</dt><dd>' + esc(occText(g)) + '</dd></div>' +
        '</dl>' +
        '<p class="gift-modal-detail">' + esc(g.detail) + '</p>' +
        '<ul class="tags" aria-label="키워드">' + g.keywords.map(function (k) { return '<li>#' + esc(k) + '</li>'; }).join('') + '</ul>' +
        '<div class="gift-modal-actions">' +
          '<button class="btn btn-ghost btn-md gift-modal-wish' + (on ? ' is-on' : '') + '" type="button" data-wish="' + g.id + '" aria-pressed="' + on + '" aria-label="' + esc(g.name) + ' 찜하기">' + G.icon('heart', 18) + '<span>찜하기</span></button>' +
          '<a class="btn btn-primary btn-md" href="' + G.shopURL(g.name) + '" target="_blank" rel="noopener noreferrer">쇼핑몰에서 찾아보기' + G.icon('external', 16) + '<span class="sr-only">(새 창)</span></a>' +
        '</div>' +
      '</div>';
    modal.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
    $('.gift-modal-close', modal).focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(function () { modal.hidden = true; }, reduceMotion.matches ? 0 : 280);
    if (modalReturn && document.contains(modalReturn)) modalReturn.focus();
  }

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-modal-close]')) closeModal();
  });
  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.stopPropagation(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled])', modalCard);
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- 왼쪽 세로 메뉴 ---------- */
  var dockLinks = $$('[data-dock]');
  var dockWish = $('[data-dock-wish]');
  if (dockWish) dockWish.addEventListener('click', function () { document.getElementById('wishOpen').click(); });

  function updateDock() {
    var line = window.innerHeight * 0.4;
    var cur = 'finder';   // 맨 위 진열대도 '선물 탐색'
    ['dates'].forEach(function (id) {
      var el = document.getElementById(id);
      var r = el.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) cur = id;
    });
    dockLinks.forEach(function (a) {
      var on = a.getAttribute('data-dock') === cur;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var dockTick = false;
  window.addEventListener('scroll', function () {
    if (dockTick) return;
    dockTick = true;
    requestAnimationFrame(function () { updateDock(); dockTick = false; });
  }, { passive: true });

  /* ---------- 시작 ---------- */
  // 접속할 때마다 가운데(첫 화면) 선물을 무작위로 고름. 바로 전 접속과 같은 선물은 피함.
  // 첫 그림(layout(true)) 전에 정하므로 카드가 바뀌어 보이거나 튀지 않음
  var LAST_KEY = 'gifte.showcase.last';
  function randomStart() {
    var last = null;
    try { last = Number(localStorage.getItem(LAST_KEY)); } catch (e) {}
    var pool = SHOWCASE.filter(function (id) { return id !== last; });
    if (!pool.length) pool = SHOWCASE;
    return SHOWCASE.indexOf(pool[Math.floor(Math.random() * pool.length)]);
  }
  current = randomStart();
  // 공유 링크(#gift-번호)로 들어오면 그 선물을 가운데에
  var m = /^#gift-(\d+)$/.exec(location.hash);
  if (m && SHOWCASE.indexOf(Number(m[1])) >= 0) current = SHOWCASE.indexOf(Number(m[1]));
  try { localStorage.setItem(LAST_KEY, String(SHOWCASE[current])); } catch (e) {}

  layout(true);
  updateDock();
  document.documentElement.classList.add('gallery-ready');
})();
